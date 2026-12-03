// Reads lyrics from subtitle files (.srt .vtt .ass .ssa .lrc) and from soft subtitle
// tracks inside .mp4 / .mkv / .webm files.
// A line is { t, e, words:[[pre, word, post]], k?:[[start, end], ...] } with times in seconds.
// `k` holds per-word times when the file has them (ASS \k, or <00:01.00> / LRC word tags).

const clock = (s) => s.trim().replace(',', '.').split(':').reduce((a, b) => a * 60 + parseFloat(b), 0)

// "Let it go," -> [['', 'Let', ''], ['', 'it', ''], ['', 'go', ',']]
function splitWord (token) {
	const m = token.match(/^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u)
	return m && m[2] ? [m[1], m[2], m[3]] : null
}

// parts: [{ text, at? }] – `at` is the time the text starts being sung
function makeLine (t, e, parts) {
	const words = []
	const starts = []
	for (const p of parts) {
		const tokens = p.text.split(/\s+/).filter(Boolean)
		tokens.forEach((tok, i) => {
			const w = splitWord(tok)
			if (!w) { if (words.length) words[words.length - 1][2] += ` ${tok}`; return }
			words.push(w)
			starts.push(i === 0 && p.at !== undefined ? p.at : null)
		})
	}
	if (!words.length || !(e > t)) return null
	const line = { t, e, words }
	if (starts.some((s, i) => i > 0 && s !== null)) {
		// fill any gaps evenly, then each word ends where the next begins
		if (starts[0] === null) starts[0] = t
		for (let i = 1; i < starts.length; i++) {
			if (starts[i] !== null) continue
			let j = i; while (j < starts.length && starts[j] === null) j++
			const end = j < starts.length ? starts[j] : e
			const step = (end - starts[i - 1]) / (j - i + 1)
			for (let n = i; n < j; n++) starts[n] = starts[n - 1] + step
		}
		line.k = starts.map((s, i) => [s, i + 1 < starts.length ? starts[i + 1] : e])
	}
	return line
}

// Bilingual cues: keep the English rows, drop rows with no Latin letters.
const englishRows = (text) => {
	const rows = text.split('\n')
	const latin = rows.filter((r) => /[A-Za-z]/.test(r))
	return (latin.length ? latin : rows).join(' ')
}

// Text with optional inline timestamps (<00:01.20>) -> timed parts
function inlineParts (text, t) {
	const bits = englishRows(text.replace(/<(?!\d)[^>]*>/g, '').replace(/\{[^}]*\}/g, '').replace(/[♪♫]/g, ' ')).split(/<([\d:.,]+)>/)
	const parts = [{ text: bits[0], at: bits.length > 1 ? t : undefined }]
	for (let i = 1; i < bits.length; i += 2) parts.push({ text: bits[i + 1], at: clock(bits[i]) })
	return parts
}

function assLine (t, e, raw) {
	const text = raw.replace(/\\[Nn]/g, '\n').replace(/\\h/g, ' ')
	if (/\{[^}]*\\p[1-9]/.test(text)) return null // drawing commands
	if (!/\\(k|K|kf|ko)\d/.test(text)) return makeLine(t, e, inlineParts(text, t))
	const parts = []
	let at = t; let dur = 0; let glued = ''; let gluedAt = t
	const flush = () => { if (glued.trim()) parts.push({ text: glued, at: gluedAt }); glued = '' }
	for (const bit of text.split(/(\{[^}]*\})/)) {
		if (bit.startsWith('{')) {
			for (const m of bit.matchAll(/\\(?:kf|ko|k|K)(\d+)/g)) { at += dur; dur = Number(m[1]) / 100 }
		} else if (bit) {
			// syllables without a space between them belong to one word
			if (!glued || /\s$/.test(glued) || /^\s/.test(bit)) { flush(); gluedAt = at }
			glued += bit
		}
	}
	flush()
	return makeLine(t, e, parts)
}

const tidy = (lines) => {
	const seen = new Set()
	return lines.filter(Boolean).sort((a, b) => a.t - b.t).filter((l) => {
		const key = `${l.t.toFixed(2)}|${l.words.map((w) => w[1]).join(' ')}`
		if (seen.has(key)) return false
		seen.add(key)
		return true
	})
}

export function parseSubtitles (input) {
	const text = input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
	if (/^Dialogue:/m.test(text)) {
		return tidy(text.split('\n').filter((l) => l.startsWith('Dialogue:')).map((l) => {
			const f = l.slice(9).split(',')
			return assLine(clock(f[1]), clock(f[2]), f.slice(9).join(','))
		}))
	}
	if (/-->/.test(text)) {
		return tidy(text.split(/\n{2,}/).map((block) => {
			const rows = block.split('\n')
			const i = rows.findIndex((r) => r.includes('-->'))
			if (i < 0) return null
			const [a, b] = rows[i].split('-->')
			const t = clock(a)
			return makeLine(t, clock(b.trim().split(/\s+/)[0]), inlineParts(rows.slice(i + 1).join('\n'), t))
		}))
	}
	// LRC
	const rows = []
	for (const r of text.split('\n')) {
		const stamps = [...r.matchAll(/\[(\d+:\d+(?:[.:]\d+)?)\]/g)]
		const body = r.replace(/\[[^\]]*\]/g, '')
		for (const s of stamps) rows.push({ t: clock(s[1]), body })
	}
	rows.sort((a, b) => a.t - b.t)
	return tidy(rows.map((r, i) => {
		const e = Math.min(i + 1 < rows.length ? rows[i + 1].t : r.t + 5, r.t + 12)
		return makeLine(r.t, e, inlineParts(r.body, r.t))
	}))
}

export async function readSubtitleFile (file) {
	const buf = await file.arrayBuffer()
	let text
	if (new Uint8Array(buf)[0] === 0xff) text = new TextDecoder('utf-16le').decode(buf)
	else {
		try { text = new TextDecoder('utf-8', { fatal: true }).decode(buf) } catch (e) { text = new TextDecoder('windows-1252').decode(buf) }
	}
	return parseSubtitles(text)
}

// ---------- soft subtitles inside MP4 ----------
async function mp4Tracks (file) {
	const mb = await import('mp4box')
	const MP4Box = mb.default || mb
	const mp4 = MP4Box.createFile()
	let info = null
	mp4.onReady = (i) => { info = i }
	// read the top-level boxes and hand over everything except the media data
	let pos = 0
	const pieces = []
	while (pos + 8 <= file.size) {
		const head = new DataView(await file.slice(pos, pos + 16).arrayBuffer())
		let size = head.getUint32(0)
		const type = String.fromCharCode(...[4, 5, 6, 7].map((i) => head.getUint8(i)))
		if (size === 1) size = Number(head.getBigUint64(8)); else if (size === 0) size = file.size - pos
		if (size < 8) break
		if (type === 'ftyp' || type === 'moov') pieces.push(new Uint8Array(await file.slice(pos, pos + size).arrayBuffer()))
		pos += size
	}
	const header = new Uint8Array(pieces.reduce((n, p) => n + p.length, 0))
	pieces.reduce((at, p) => { header.set(p, at); return at + p.length }, 0)
	header.buffer.fileStart = 0
	mp4.appendBuffer(header.buffer)
	mp4.flush()
	if (!info) return []

	const out = []
	for (const tr of info.tracks) {
		const codec = (tr.codec || '').split('.')[0]
		if (codec !== 'tx3g' && codec !== 'wvtt') continue
		const lines = []
		for (const s of mp4.getTrackById(tr.id).samples) {
			const data = new Uint8Array(await file.slice(s.offset, s.offset + s.size).arrayBuffer())
			const dv = new DataView(data.buffer)
			let text = ''
			if (codec === 'tx3g') {
				if (data.length > 2) text = new TextDecoder().decode(data.subarray(2, 2 + dv.getUint16(0)))
			} else {
				// walk the boxes: vttc { payl }
				const walk = (from, to) => {
					for (let p = from; p + 8 <= to;) {
						const size = dv.getUint32(p)
						const type = new TextDecoder().decode(data.subarray(p + 4, p + 8))
						if (size < 8) break
						if (type === 'vttc') walk(p + 8, p + size)
						if (type === 'payl') text += `${new TextDecoder().decode(data.subarray(p + 8, p + size))}\n`
						p += size
					}
				}
				walk(0, data.length)
			}
			const t = s.cts / s.timescale
			if (text.trim()) lines.push(makeLine(t, t + s.duration / s.timescale, inlineParts(text, t)))
		}
		out.push({ label: tr.language && tr.language !== 'und' ? tr.language : `track ${out.length + 1}`, lines: tidy(lines) })
	}
	return out
}

// ---------- soft subtitles inside MKV / WebM ----------
const SEGMENT = 0x18538067; const INFO = 0x1549a966; const TRACKS = 0x1654ae6b; const CLUSTER = 0x1f43b675
const BLOCKGROUP = 0xa0; const TRACKENTRY = 0xae

async function mkvTracks (file) {
	let winStart = 0
	let win = new Uint8Array(0)
	const bytes = async (pos, n) => {
		if (pos < winStart || pos + n > winStart + win.length) {
			winStart = pos
			win = new Uint8Array(await file.slice(pos, pos + Math.max(n, 1 << 20)).arrayBuffer())
		}
		return win.subarray(pos - winStart, pos - winStart + n)
	}
	const vint = (b, at, keepMarker) => {
		let len = 1
		while (len <= 8 && !(b[at] & (0x80 >> (len - 1)))) len++
		let v = keepMarker ? b[at] : b[at] & (0xff >> len)
		let unknown = !keepMarker && v === (0xff >> len)
		for (let i = 1; i < len; i++) { v = v * 256 + b[at + i]; if (b[at + i] !== 0xff) unknown = false }
		return { v, len, unknown }
	}
	const element = async (pos) => {
		const h = await bytes(pos, 12)
		const id = vint(h, 0, true)
		const size = vint(h, id.len, false)
		return { id: id.v, data: pos + id.len + size.len, size: size.unknown ? null : size.v }
	}
	const uint = (b) => b.reduce((a, x) => a * 256 + x, 0)
	const str = (b) => new TextDecoder().decode(b).replace(/\0+$/, '')

	let scale = 1000000
	const tracks = new Map()
	const readBlock = async (el, clusterTime, duration) => {
		const head = await bytes(el.data, 12)
		const no = vint(head, 0, false)
		const track = tracks.get(no.v)
		if (!track) return
		const block = await bytes(el.data, el.size)
		const rel = new DataView(block.buffer, block.byteOffset + no.len, 2).getInt16(0)
		let payload = block.slice(no.len + 3)
		if (track.strip) payload = Uint8Array.from([...track.strip, ...payload])
		track.cues.push({ t: (clusterTime + rel) * scale / 1e9, d: duration === null ? null : duration * scale / 1e9, text: str(payload) })
	}

	let pos = 0
	let clusterTime = 0
	// Flat walk: master elements are entered, everything else is skipped over.
	while (pos < file.size - 2) {
		const el = await element(pos)
		if (el.id === SEGMENT || el.id === CLUSTER || el.id === INFO || el.id === TRACKS) { pos = el.data; continue }
		if (el.size === null) { pos = el.data; continue }
		if (el.id === 0x2ad7b1) scale = uint(await bytes(el.data, el.size))
		else if (el.id === TRACKENTRY) {
			const t = { cues: [] }
			let no = 0; let type = 0
			for (let p = el.data; p < el.data + el.size;) {
				const c = await element(p)
				if (c.id === 0xd7) no = uint(await bytes(c.data, c.size))
				else if (c.id === 0x83) type = uint(await bytes(c.data, c.size))
				else if (c.id === 0x86) t.codec = str(await bytes(c.data, c.size))
				else if (c.id === 0x22b59c) t.lang = str(await bytes(c.data, c.size))
				else if (c.id === 0x536e) t.name = str(await bytes(c.data, c.size))
				else if (c.id === 0x6d80) { // header stripping
					const raw = await bytes(c.data, c.size)
					for (let i = 0; i + 3 < raw.length; i++) if (raw[i] === 0x42 && raw[i + 1] === 0x55) { const n = vint(raw, i + 2, false); t.strip = Array.from(raw.slice(i + 2 + n.len, i + 2 + n.len + n.v)) }
				}
				p = c.data + c.size
			}
			// S_TEXT/* in MKV; WebM calls its WebVTT tracks D_WEBVTT/*
			if (/^(S_TEXT\/|D_WEBVTT)/.test(t.codec || '') && (type === 0x11 || type === 0x21 || /^D_/.test(t.codec))) tracks.set(no, t)
		} else if (el.id === 0xe7) clusterTime = uint(await bytes(el.data, el.size))
		else if (el.id === 0xa3) await readBlock(el, clusterTime, null)
		else if (el.id === BLOCKGROUP) {
			let blk = null; let dur = null
			for (let p = el.data; p < el.data + el.size;) {
				const c = await element(p)
				if (c.id === 0xa1) blk = c
				else if (c.id === 0x9b) dur = uint(await bytes(c.data, c.size))
				p = c.data + c.size
			}
			if (blk) await readBlock(blk, clusterTime, dur)
		}
		pos = el.data + el.size
	}

	return [...tracks.values()].map((t, i) => {
		const ass = /ASS|SSA/.test(t.codec)
		// WebM WebVTT blocks start with a cue id row and a settings row
		if (/^D_WEBVTT/.test(t.codec)) t.cues.forEach((c) => { c.text = c.text.split('\n').slice(2).join('\n') })
		const cues = t.cues.sort((a, b) => a.t - b.t)
		const lines = cues.map((c, n) => {
			const e = c.t + (c.d !== null ? c.d : Math.min(5, (cues[n + 1]?.t ?? c.t + 5) - c.t))
			// ASS block: ReadOrder,Layer,Style,Name,MarginL,MarginR,MarginV,Effect,Text
			return ass ? assLine(c.t, e, c.text.split(',').slice(8).join(',')) : makeLine(c.t, e, inlineParts(c.text, c.t))
		})
		return { label: t.name || t.lang || `track ${i + 1}`, lines: tidy(lines) }
	})
}

// Every text subtitle track in a video file: [{ label, lines }]
export async function embeddedSubtitles (file) {
	try {
		const magic = new Uint8Array(await file.slice(0, 4).arrayBuffer())
		const tracks = magic[0] === 0x1a && magic[1] === 0x45 ? await mkvTracks(file) : await mp4Tracks(file)
		return tracks.filter((t) => t.lines.length)
	} catch (e) {
		console.warn('Could not read subtitles from the video', e)
		return []
	}
}
