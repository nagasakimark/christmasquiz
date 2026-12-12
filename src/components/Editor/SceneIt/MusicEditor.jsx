import RoundShell from './RoundShell'
import { useEffect, useMemo, useRef, useState } from 'react'
import { newFileMusic, newMusicQuestion, musicAnswer, musicTimes, titleFromFilename } from './model'
import { embeddedSubtitles, readSubtitleFile } from '@/helpers/subtitles'
import { createFilePlayer } from '@/show/filePlayer'
import { autoWords, firstTimes, normWord } from '@/show/lyrics'
import { createPlayer, ytThumb } from '@/show/yt'
import Karaoke from '@/show/Karaoke'
import { timeWords } from '@/helpers/wordSync'

const card = 'ed-card'
const label = 'block text-xs font-black uppercase tracking-wide text-th-soft mb-1'
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

const SUB_TYPES = '.srt,.vtt,.ass,.ssa,.lrc'
const text = (l) => l.words.map((w) => `${w[0]}${w[1]}${w[2]}`).join(' ')

// ---------- upload a video + subtitles ----------
function UploadSong ({ onPick }) {
	const [video, setVideo] = useState(null)
	const [tracks, setTracks] = useState([]) // [{ label, lines }] from the video and any subtitle file
	const [pick, setPick] = useState(0)
	const [msg, setMsg] = useState('')
	const [busy, setBusy] = useState(false)

	const onVideo = async (f) => {
		if (!f) return
		setVideo(f); setBusy(true); setMsg('')
		const found = (await embeddedSubtitles(f)).map((t) => ({ ...t, label: `In the video: ${t.label}`, inside: true }))
		setTracks((old) => [...old.filter((t) => !t.inside), ...found])
		setPick(0); setBusy(false)
		if (!found.length) setMsg('No subtitles found inside this video. Add a subtitle file.')
	}
	const onSubs = async (f) => {
		if (!f) return
		const lines = await readSubtitleFile(f)
		if (!lines.length) { setMsg('No lyrics could be read from that file. Use .srt, .vtt, .ass or .lrc.'); return }
		setMsg('')
		setTracks((old) => [{ label: f.name, lines }, ...old])
		setPick(0)
	}
	const chosen = tracks[pick]
	const box = 'block rounded-xl border-2 border-dashed border-white/30 p-4 cursor-pointer hover:border-th-accent'

	return (
		<div className="grid gap-3 overflow-auto">
			<div className="grid sm:grid-cols-2 gap-3">
				<label className={box}><span className="font-black">1. Video file</span><span className="block text-sm text-white/60 break-all">{video ? video.name : 'MP4 works best. MKV and WebM can be tried.'}</span><input type="file" accept="video/*,.mkv" className="hidden" onChange={(e) => onVideo(e.target.files[0])} /></label>
				<label className={box}><span className="font-black">2. Subtitle file (optional)</span><span className="block text-sm text-white/60">Only needed if the video has no subtitles inside. .srt .vtt .ass .lrc</span><input type="file" accept={SUB_TYPES} className="hidden" onChange={(e) => onSubs(e.target.files[0])} /></label>
			</div>
			{busy && <p>Looking for subtitles inside the video…</p>}
			{msg && !chosen && <p className="text-th-badl font-bold">{msg}</p>}
			{tracks.length > 1 && <div className="flex flex-wrap gap-2">{tracks.map((t, i) => <button key={i} type="button" onClick={() => setPick(i)} className={`px-3 py-1 rounded-full text-sm font-bold border-2 ${i === pick ? 'bg-th-accent text-th-onaccent border-white' : 'border-white/20'}`}>{t.label}</button>)}</div>}
			{chosen && (
				<div className="rounded-lg bg-black/30 p-3 text-sm">
					<b>{chosen.lines.length} lines of lyrics</b> ({chosen.label})
					{chosen.lines.slice(0, 4).map((l, i) => <div key={i} className="text-white/70">{text(l)}</div>)}
				</div>
			)}
			<div><button type="button" disabled={!video || !chosen || busy} onClick={() => onPick(newFileMusic(video, chosen.lines, titleFromFilename(video.name)))} className="px-5 py-2 rounded-lg bg-th-ok text-white font-black disabled:opacity-40">Use this song</button></div>
		</div>
	)
}

// ---------- add a song: your own video file + its subtitles ----------
export function SongPicker ({ onPick, onClose }) {
	return (
		<div className="fixed inset-0 z-50 bg-black/80 grid place-items-center p-4" onClick={onClose}>
			<div className={`${card} w-full max-w-3xl max-h-[90vh] overflow-auto flex flex-col gap-3`} onClick={(e) => e.stopPropagation()}>
				<div className="flex items-center gap-2">
					<h2 className="text-2xl font-black flex-1">🎵 Add a song</h2>
					<button type="button" onClick={onClose} className="px-3 py-1 rounded bg-black/30 font-bold">✕</button>
				</div>
				<UploadSong onPick={onPick} />
			</div>
		</div>
	)
}

function useFileUrl (file) {
	const [url, setUrl] = useState(null)
	useEffect(() => {
		if (!file) { setUrl(null); return }
		const u = URL.createObjectURL(file)
		setUrl(u)
		return () => URL.revokeObjectURL(u)
	}, [file])
	return url
}

// ---------- the card in the Rounds list ----------
export function MusicCard ({ m, i, count, problems, onChangeSong, move, remove, drag }) {
	const url = useFileUrl(m.video)
	const n = m.kind === 'standing' ? m.words.length : m.questions.length
	return (
		<RoundShell
			kind={m.kind === 'standing' ? 'standing' : 'music'} i={i} count={count} move={move} drag={drag}
			remove={() => window.confirm(`Delete the song round "${m.title}"?`) && remove()}
			status={problems.map((p) => p.text)}
			chips={<span className="rr-chip info">{m.kind === 'standing' ? `${n} word${n === 1 ? '' : 's'}` : `${n} question${n === 1 ? '' : 's'}`}</span>}
			title={<span className="flex-1 min-w-0 truncate font-bold text-lg">{m.title}{m.artist ? <span className="font-normal text-white/60"> · {m.artist}</span> : null}</span>}
		>
			<div className="rr-thumb">
				<div className="pic">
					{m.video
						? <video src={url ? `${url}#t=5` : undefined} muted preload="metadata" />
						// eslint-disable-next-line @next/next/no-img-element
						: <img src={ytThumb(m.yt, 'mqdefault')} alt="" />}
				</div>
				<button type="button" className="rr-link" onClick={onChangeSong}>🔄 Change song</button>
			</div>
			<div className="rr-fields">
				<p className="rr-note">{m.kind === 'standing' ? 'Each team picks a word and sits down when they hear it. Check the words in the next step.' : 'The song plays and stops after each line with missing words. Each correct answer wins a present, opened at the end. Make the questions in the next step.'}</p>
			</div>
		</RoundShell>
	)
}

// ---------- the word list for "Last one standing" ----------
function StandingWords ({ m, issues, patch }) {
	const times = useMemo(() => firstTimes(m.lyrics), [m.lyrics])
	const off = m.offset || 0
	const sorted = [...m.words].sort((a, b) => (times.get(a)?.at || 0) - (times.get(b)?.at || 0))
	const toggle = (key) => patch({ words: m.words.includes(key) ? m.words.filter((w) => w !== key) : [...m.words, key] })
	return (
		<div className={card}>
			<div className="flex flex-wrap items-center gap-2 mb-2">
				<span className="font-black text-lg flex-1">The words ({m.words.length})</span>
				<button type="button" onClick={() => patch({ words: autoWords(m.lyrics) })} className="px-3 py-1 rounded bg-th-ok text-white text-sm font-black">🎲 Pick words for me</button>
			</div>
			<p className="text-sm text-white/60 mb-3">Listed in the order they are first sung. The last one wins. Click a word to remove it.</p>
			<div className="flex flex-wrap gap-2 mb-4">
				{sorted.map((w) => <button key={w} type="button" onClick={() => toggle(w)} className="px-3 py-1 rounded-lg bg-th-accent text-th-onaccent font-black">{times.get(w)?.text || w} <span className="opacity-60 text-xs">{times.has(w) ? fmt(times.get(w).at + off) : '?'}</span> ✕</button>)}
			</div>
			{issues.map((p, k) => <div key={k} className="text-sm font-bold text-th-badl mb-2">{p.text}</div>)}
			<span className={label}>Add or remove words by clicking the lyrics</span>
			<div className="max-h-[45vh] overflow-auto grid gap-1">
				{m.lyrics.map((l, i) => (
					<div key={i} className="flex flex-wrap gap-1">
						{l.words.map((w, k) => <button key={k} type="button" onClick={() => toggle(normWord(w[1]))} className={`px-1.5 rounded ${m.words.includes(normWord(w[1])) ? 'bg-th-ok text-white font-black' : 'bg-black/20 hover:bg-white/15'}`}>{w[0]}{w[1]}{w[2]}</button>)}
					</div>
				))}
			</div>
		</div>
	)
}

// subtitle time -> video time, for the karaoke preview
const toVideo = (lyrics, off) => lyrics.map((l) => ({ ...l, t: l.t + off, e: l.e + off, ...(l.k ? { k: l.k.map(([a, b]) => [a + off, b + off]) } : {}) }))

const COLOURS = [['blue', '#2b62ff', 'Blue'], ['pink', '#ff3f8e', 'Pink'], ['red', '#e8203a', 'Red'], ['green', '#12a150', 'Green']]

// ---------- automatic word timing ----------
function WordTiming ({ m, patch, onTap }) {
	const [busy, setBusy] = useState(null) // { text, p }
	const [err, setErr] = useState('')
	const timed = m.lyrics.filter((l) => l.k).length
	const weak = m.lyrics.filter((l) => l.weak).length
	const go = async () => {
		if (timed && !window.confirm('Time all the words again? Any timing you tapped in by hand will be replaced.')) return
		setErr(''); setBusy({ text: 'Starting…', p: 0 })
		try {
			const { lyrics } = await timeWords(m.video, m.lyrics, m.offset || 0, (text, p) => setBusy({ text, p }))
			patch({ lyrics })
		} catch (e) {
			setErr(e.message || 'Something went wrong.')
		}
		setBusy(null)
	}
	return (
		<div className="rounded-lg bg-black/20 p-3 mb-3 text-sm grid gap-2">
			<div className="flex flex-wrap items-center gap-2">
				<span className="font-black">🎤 Karaoke word timing</span>
				<span className="flex-1" />
				{m.video && <button type="button" disabled={!!busy} onClick={go} className="px-3 py-1 rounded bg-th-ok text-white font-black disabled:opacity-40">✨ {timed ? 'Time again' : 'Time the words automatically'}</button>}
				<button type="button" disabled={!!busy} onClick={() => onTap(0)} className="px-3 py-1 rounded bg-black/30 font-bold disabled:opacity-40">✋ Tap it in</button>
			</div>
			{busy && (
				<div>
					<div className="h-2 rounded bg-black/40 overflow-hidden"><div className="h-full bg-th-ok transition-all" style={{ width: `${Math.round(busy.p * 100)}%` }} /></div>
					<div className="text-white/70 mt-1">{busy.text}</div>
				</div>
			)}
			{!busy && (
				<div className="text-white/70">
					{timed === 0 && 'The words are only roughly timed. Time them automatically so each word lights up exactly as it is sung.'}
					{timed > 0 && weak === 0 && <span className="text-th-okl font-bold">✓ Every word is timed. Press ▶ on a line to check it.</span>}
					{timed > 0 && weak > 0 && <span><b className="text-th-okl">✓ Timed.</b> <b className="text-yellow-300">⚠ {weak} line{weak > 1 ? 's' : ''}</b> could not be heard clearly. Check {weak > 1 ? 'them' : 'it'} with ▶, and fix with ✋ if needed.</span>}
				</div>
			)}
			{err && <div className="text-th-badl font-bold">{err}</div>}
			<div className="flex flex-wrap items-center gap-2">
				<span className="font-bold">Lyric colour</span>
				{COLOURS.map(([id, c, name]) => (
					<button key={id} type="button" title={name} onClick={() => patch({ colour: id })} className={`w-7 h-7 rounded-full border-2 ${(m.colour || 'blue') === id ? 'border-white scale-110' : 'border-transparent opacity-70'}`} style={{ background: c }} />
				))}
			</div>
		</div>
	)
}

// ---------- tap the timing in by hand: hold SPACE while each word is sung ----------
function TapTimer ({ m, patch, player, start, onClose }) {
	const off = m.offset || 0
	const work = useRef(m.lyrics.map((l) => ({ ...l })))
	const [line, setLine] = useState(start)
	const [word, setWord] = useState(0)
	const [down, setDown] = useState(false)
	const marks = useRef([])
	const at = () => (player.current ? player.current.time() - off : 0)

	useEffect(() => {
		const l = work.current[start]
		if (!player.current || !l) return
		const before = start ? work.current[start - 1].e : 0
		player.current.playSegment(Math.max(0, Math.min(l.t - 1.5, Math.max(before, l.t - 3)) + off), Infinity)
		return () => { player.current?.stopSegment(); player.current?.pause() }
	}, [])

	const press = () => {
		if (down || line >= work.current.length) return
		setDown(true)
		marks.current[word] = [at(), null]
		// the previous word can't run on past this one
		if (word && marks.current[word - 1][1] > marks.current[word][0]) marks.current[word - 1][1] = marks.current[word][0]
	}
	const release = () => {
		if (!down) return
		setDown(false)
		const l = work.current[line]
		marks.current[word][1] = Math.max(at(), marks.current[word][0] + 0.08)
		if (word + 1 < l.words.length) { setWord(word + 1); return }
		const k = marks.current.map(([a, b]) => [+a.toFixed(2), +b.toFixed(2)])
		const done = { ...l, k, t: k[0][0], e: k[k.length - 1][1] }
		delete done.weak
		work.current[line] = done
		patch({ lyrics: [...work.current] })
		marks.current = []
		setWord(0)
		setLine(line + 1)
	}
	useEffect(() => {
		const kd = (e) => { if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) press() } if (e.key === 'Escape') onClose() }
		const ku = (e) => { if (e.code === 'Space') { e.preventDefault(); release() } }
		window.addEventListener('keydown', kd)
		window.addEventListener('keyup', ku)
		return () => { window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku) }
	})

	const l = work.current[line]
	return (
		<div className="rounded-lg bg-th-panel2 border-2 border-th-accent p-3 mb-3 text-sm grid gap-2">
			<div className="flex items-center gap-2">
				<span className="font-black flex-1">✋ Tap it in — line {Math.min(line, work.current.length - 1) + 1} of {work.current.length}</span>
				<button type="button" onClick={onClose} className="px-3 py-1 rounded bg-th-ok text-white font-black">✓ Done</button>
			</div>
			<p className="text-white/70">Hold <kbd className="px-1 rounded bg-black/40">SPACE</kbd> (or the big button) down while each word is sung, and let go when it ends. Each finished line is saved. Press Esc or Done to stop.</p>
			{l
				? <div className="text-xl font-black flex flex-wrap gap-x-2">{l.words.map((w, k) => <span key={k} className={k < word ? 'text-th-okl' : k === word ? (down ? 'text-th-accent underline' : 'underline') : 'opacity-40'}>{w[0]}{w[1]}{w[2]}</span>)}</div>
				: <div className="font-black text-th-okl">All lines done!</div>}
			{l && <button type="button" onPointerDown={(e) => { e.preventDefault(); press() }} onPointerUp={release} onPointerLeave={release} className={`py-3 rounded-lg font-black text-lg select-none ${down ? 'bg-th-accent text-th-onaccent' : 'bg-black/20'}`}>{down ? 'singing…' : 'hold while sung'}</button>}
		</div>
	)
}

// ---------- making the questions for one song ----------
export function MusicQuestions ({ m, issues, patch }) {
	const url = useFileUrl(m.video)
	const subsInput = useRef(null)
	const player = useRef(null)
	const mount = useRef(null)
	const [ready, setReady] = useState(false)
	const [playing, setPlaying] = useState(null) // question id being previewed
	const [now, setNow] = useState(0)
	const [tapFrom, setTapFrom] = useState(null) // line number the hand-timing starts at
	const showLines = useMemo(() => toVideo(m.lyrics, m.offset || 0), [m.lyrics, m.offset])
	const used = useMemo(() => new Set(m.questions.map((q) => q.line)), [m.questions])

	useEffect(() => {
		let dead = false
		setReady(false)
		if (m.video && !url) return
		;(m.video ? createFilePlayer(mount.current, url) : createPlayer(mount.current, m.yt)).then((p) => { if (dead) p.destroy(); else { player.current = p; setReady(true) } }).catch(() => {})
		const t = setInterval(() => player.current && setNow(player.current.time()), 200)
		return () => { dead = true; clearInterval(t); player.current && player.current.destroy(); player.current = null }
	}, [m.yt, url])

	const setQ = (qi, p) => patch({ questions: m.questions.map((q, k) => (k === qi ? { ...q, ...p } : q)) })
	// keep the correct answer in step with the words chosen
	const toggleWord = (qi, w) => {
		const q = m.questions[qi]
		const blanks = q.blanks.includes(w) ? q.blanks.filter((x) => x !== w) : [...q.blanks, w].sort((a, b) => a - b)
		const nq = { ...q, blanks }
		const ans = [...q.answers]; ans[q.correct] = musicAnswer(m, nq)
		setQ(qi, { blanks, answers: ans })
	}
	const addLine = (line) => patch({ questions: [...m.questions, newMusicQuestion(line)].sort((a, b) => a.line - b.line) })
	const preview = (q) => {
		if (!player.current) return
		const { from, to } = musicTimes(m, q)
		setPlaying(q.id)
		player.current.playSegment(from, to, () => setPlaying(null))
	}
	const off = m.offset || 0

	return (
		<div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 items-start">
			<div className={`${card} lg:sticky lg:top-4`}>
				<div className="rounded-lg overflow-hidden bg-black aspect-video relative mb-3 [container-type:inline-size]"><div ref={mount} className="absolute inset-0 [&>iframe]:w-full [&>iframe]:h-full [&>video]:w-full [&>video]:h-full" />{ready && <Karaoke lines={showLines} time={() => (player.current ? player.current.time() : 0)} title={m.title} artist={m.artist} colour={m.colour} />}{!ready && <div className="absolute inset-0 grid place-items-center text-sm text-white/60">Loading the video…</div>}</div>
				<div className="flex flex-wrap items-center gap-2 mb-3 text-sm">
					<label className="font-bold" htmlFor={`title-${m.id}`}>Song name</label>
					<input id={`title-${m.id}`} className="flex-1 min-w-0 bg-th-panel2 border-2 border-white/10 rounded px-2 py-1" value={m.title} onChange={(e) => patch({ title: e.target.value })} />
					<label className="font-bold" htmlFor={`artist-${m.id}`}>Singer</label>
					<input id={`artist-${m.id}`} className="w-36 min-w-0 bg-th-panel2 border-2 border-white/10 rounded px-2 py-1" value={m.artist || ''} placeholder="optional" onChange={(e) => patch({ artist: e.target.value })} />
				</div>
				{tapFrom === null
					? <WordTiming m={m} patch={patch} onTap={(i) => setTapFrom(i)} />
					: <TapTimer m={m} patch={patch} player={player} start={tapFrom} onClose={() => setTapFrom(null)} />}
				{m.video && (
					<div className="flex flex-wrap items-center gap-2 mb-3 text-sm">
						<span className="font-bold">Subtitle timing: {off > 0 ? '+' : ''}{off.toFixed(1)}s</span>
						{[-0.5, -0.1, 0.1, 0.5].map((d) => <button key={d} type="button" onClick={() => patch({ offset: Math.round((off + d) * 10) / 10 })} className="px-2 py-0.5 rounded bg-black/30 font-bold">{d > 0 ? '+' : ''}{d}</button>)}
						<button type="button" onClick={() => subsInput.current.click()} className="text-th-soft font-bold hover:underline">Replace subtitles</button>
						<input ref={subsInput} type="file" accept={SUB_TYPES} className="hidden" onChange={async (e) => {
							const f = e.target.files[0]
							e.target.value = ''
							if (!f) return
							const lines = await readSubtitleFile(f)
							if (!lines.length) { window.alert('No lyrics could be read from that file.'); return }
							if (!m.questions.length || window.confirm('New subtitles will remove the questions for this song. Continue?')) patch({ lyrics: lines, questions: [], offset: 0, ...(m.kind === 'standing' ? { words: autoWords(lines) } : {}) })
						}} />
					</div>
				)}
				<span className={label}>Lyrics — {m.kind === 'standing' ? 'press ▶ to listen' : 'click ＋ to make a question from a line'}</span>
				<ol className="max-h-[50vh] overflow-auto grid gap-1 pr-1">
					{m.lyrics.map((l, i) => {
						const isNow = now >= l.t + off && now < l.e + off
						return (
							<li key={i} className={`flex items-center gap-2 rounded px-2 py-1 text-sm ${used.has(i) ? 'bg-th-ok/25' : isNow ? 'bg-white/15' : 'bg-black/20'}`}>
								<span className="text-white/40 text-xs w-9 shrink-0">{fmt(l.t)}</span>
								<span className="flex-1">{l.weak && <span title="The timing for this line may be wrong. Check it with ▶." className="mr-1">⚠</span>}{l.words.map((w) => `${w[0]}${w[1]}${w[2]}`).join(' ')}</span>
								{ready && tapFrom === null && <button type="button" title="Tap the timing in by hand from this line" onClick={() => setTapFrom(i)} className="px-1.5 rounded bg-black/30 text-xs">✋</button>}
								<button type="button" title="Play this line" onClick={() => player.current && player.current.playSegment(l.t + off - 0.3, l.e + off + 0.2)} className="px-1.5 rounded bg-black/30 text-xs">▶</button>
								{m.kind !== 'standing' && !used.has(i) && <button type="button" onClick={() => addLine(i)} className="px-2 rounded bg-th-ok text-white font-black">＋</button>}
							</li>
						)
					})}
				</ol>
			</div>

			<div className="grid gap-4">
				{m.kind === 'standing' && <StandingWords m={m} issues={issues} patch={patch} />}
				{m.kind !== 'standing' && m.questions.length === 0 && <div className={`${card} text-center text-white/70`}>Pick a line on the left with ＋ to make the first question.</div>}
				{m.questions.map((q, qi) => {
					const line = m.lyrics[q.line]
					const probs = issues.filter((x) => x.question === qi)
					const { from, to } = musicTimes(m, q)
					return (
						<div key={q.id} className={`${card} ${probs.some((p) => p.level === 'error') ? 'border-th-bad/60' : ''}`}>
							<div className="flex flex-wrap items-center gap-2 mb-3">
								<span className="px-3 py-1 rounded-full bg-th-accent text-th-onaccent font-black text-sm">Question {qi + 1}</span>
								<span className="text-xs text-white/60">plays {fmt(from)} → {fmt(to)}</span>
								<span className="flex-1" />
								<button type="button" disabled={!ready} onClick={() => preview(q)} className="text-sm font-black px-3 py-1 rounded bg-th-ok text-white disabled:opacity-40">{playing === q.id ? '♪ Playing…' : '▶ Preview'}</button>
								<button type="button" onClick={() => window.confirm('Delete this question?') && patch({ questions: m.questions.filter((_, k) => k !== qi) })} className="text-sm text-th-badl font-bold hover:underline">Delete</button>
							</div>

							<span className={label}>1. Click the word(s) students must fill in</span>
							<div className="flex flex-wrap gap-1.5 mb-3">
								{line.words.map((w, k) => {
									const on = q.blanks.includes(k)
									return <button key={k} type="button" onClick={() => toggleWord(qi, k)} className={`px-2 py-1 rounded-lg font-black text-lg border-2 transition-colors ${on ? 'bg-th-accent text-th-onaccent border-white' : 'bg-black/30 border-white/10 hover:border-white/40'}`}>{w[0]}{w[1]}{w[2]}</button>
								})}
							</div>

							<div className="flex flex-wrap items-center gap-3 mb-3 text-sm">
								<span className="font-bold">Start the music</span>
								{[0, 1, 2, 3].map((n) => <label key={n} className="flex items-center gap-1 cursor-pointer"><input type="radio" checked={q.ctx === n} onChange={() => setQ(qi, { ctx: n })} disabled={q.line - n < 0} />{n === 0 ? 'at this line' : `${n} line${n > 1 ? 's' : ''} before`}</label>)}
							</div>

							<div className="flex items-baseline justify-between"><span className={label}>2. Write the wrong answers</span><span className="text-xs text-white/60">The correct one fills itself in</span></div>
							<div className="grid sm:grid-cols-2 gap-2">
								{q.answers.map((a, k) => {
									const right = q.correct === k
									return (
										<label key={k} className={`flex items-center gap-2 rounded-lg border-2 px-2 py-1 ${right ? 'border-th-okl bg-th-ok/25' : 'border-white/10 bg-th-panel2'}`}>
											<span className="w-6 h-6 grid place-items-center rounded-full bg-black/30 text-xs font-black shrink-0">{'ABCD'[k]}</span>
											<input className="flex-1 min-w-0 bg-transparent outline-none py-1 placeholder-white/40" value={a} readOnly={right} onChange={(e) => setQ(qi, { answers: q.answers.map((x, n) => (n === k ? e.target.value : x)) })} placeholder={right ? 'click words above' : 'wrong answer'} />
											{right
												? <span className="text-xs font-black text-th-okl shrink-0">✓ CORRECT</span>
												: <button type="button" title="Put the correct answer here instead" onClick={() => { const ans = [...q.answers]; [ans[k], ans[q.correct]] = [ans[q.correct], ans[k]]; setQ(qi, { answers: ans, correct: k }) }} className="text-xs text-white/50 hover:text-white shrink-0">move ✓ here</button>}
										</label>
									)
								})}
							</div>
							{probs.length > 0 && <div className="flex flex-wrap gap-2 mt-3">{probs.map((p, k) => <span key={k} className={`px-3 py-1 rounded-full text-xs font-bold ${p.level === 'error' ? 'bg-th-bad/25 border border-th-bad' : 'bg-th-accent/20 border border-th-accent'}`}>{p.text}</span>)}</div>}
						</div>
					)
				})}
			</div>
		</div>
	)
}
