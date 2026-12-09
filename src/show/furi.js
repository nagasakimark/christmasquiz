// Japanese helpers written next to English words, shown small above them in the show (like furigana).
//   word (日本語)            → one word
//   [two words](日本語)       → a whole phrase
// Brackets that contain no Japanese (e.g. "(optional)") are left as normal text.
const JP = /[^\t\n\r -~]/
const RE = /\[([^\]]+)\]\s*\(([^)]+)\)|([^\s([\]]+)\s*\(([^)]+)\)/g

export function parseFuri (text) {
	const out = []
	if (!text) return out
	let last = 0; let m
	RE.lastIndex = 0
	while ((m = RE.exec(text)) !== null) {
		const base = m[1] !== undefined ? m[1] : m[3]
		const gloss = (m[2] !== undefined ? m[2] : m[4]).trim()
		if (!JP.test(gloss)) continue
		if (m.index > last) out.push({ t: text.slice(last, m.index) })
		out.push({ t: base, g: gloss })
		last = m.index + m[0].length
	}
	if (last < text.length) out.push({ t: text.slice(last) })
	return out
}

export const hasFuri = (text) => parseFuri(text).some((s) => s.g)

// Back to text
export function writeFuri (segs) {
	return segs.map((s) => (s.g ? (/\s/.test(s.t) ? `[${s.t}](${s.g})` : `${s.t} (${s.g})`) : s.t)).join('')
}

// Flat list for the editor: every word is an item; spaces and punctuation ride along but can't be picked.
export function furiItems (text) {
	const items = []
	parseFuri(text).forEach((seg) => {
		if (seg.g) { items.push({ t: seg.t, g: seg.g, word: true }); return }
		seg.t.split(/(\s+)/).forEach((p) => {
			if (!p) return
			if (/^\s+$/.test(p)) { items.push({ t: p }); return }
			const m = p.match(/^([^A-Za-z0-9\u0080-￿]*)(.*?)([^A-Za-z0-9\u0080-￿]*)$/)
			if (m[1]) items.push({ t: m[1] })
			if (m[2]) items.push({ t: m[2], word: true })
			if (m[3]) items.push({ t: m[3] })
		})
	})
	return items
}
export function itemsToText (items) {
	return writeFuri(items.map((i) => ({ t: i.t, g: i.g })))
}
