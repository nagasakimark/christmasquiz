import { useEffect, useMemo, useRef, useState } from 'react'
import { wordProgress } from './lyrics'

// Karaoke lyrics in the style of a Japanese karaoke machine (JOYSOUND / DAM):
// two lines at the bottom of the video, the top one to the left and the bottom one to the right.
// The words are white with a dark edge, and the colour wipes across them as they are sung.
// When a line has been sung, the next-but-one line takes its place, so there is always something to read ahead.
// Before the singing starts (and after a long instrumental) dots count down to the first word.

const GAP = 6 // seconds of no singing that clears the screen

// When each line is on screen, and in which of the two places.
export function schedule (lines) {
	const out = lines.map(() => ({ slot: 0, show: 0, hide: 0 }))
	let b = 0
	while (b < lines.length) {
		let end = b
		while (end + 1 < lines.length && lines[end + 1].t - lines[end].e < GAP) end++
		const before = b ? lines[b - 1].e : -Infinity
		const lead = Math.max(1.2, Math.min(3.6, lines[b].t - before - 1.5))
		const show = Math.max(0, lines[b].t - lead)
		const hide = lines[end].e + 1.2
		for (let i = b; i <= end; i++) {
			out[i].slot = (i - b) % 2
			out[i].show = i <= b + 1 ? show : Math.min(Math.max(lines[i - 1].t, lines[i - 2].e + 0.05), lines[i].t - 0.3)
			out[i].hide = hide
		}
		for (let i = b; i + 2 <= end; i++) out[i].hide = out[i + 2].show
		if (lead >= 2) out[b].count = [lines[b].t - Math.min(lead, 2.6), lines[b].t]
		b = end + 1
	}
	return out
}

const DOTS = 4

export default function Karaoke ({ lines, time, hidden = () => false, hold, title, artist, colour = 'blue' }) {
	const plan = useMemo(() => schedule(lines), [lines])
	const held = hold === undefined ? -1 : lines.findIndex((l) => Math.abs(l.t - hold) < 0.05)
	const [view, setView] = useState({ ids: [], dots: 0, card: false })
	const els = useRef({}) // line number -> { base, sung, words: [] }
	const heldRef = useRef(held)
	heldRef.current = held

	useEffect(() => {
		let raf = 0
		const first = lines[0]
		const paint = (i, now) => {
			const r = els.current[i]
			if (!r || !r.base || !r.sung) return
			const prog = heldRef.current >= 0 ? lines[i].words.map(() => 1) : wordProgress(lines[i], now)
			let x = 0
			prog.forEach((p, k) => {
				const w = r.words[k]
				if (w && p > 0) x = w.offsetLeft + p * w.offsetWidth
			})
			const W = r.base.offsetWidth
			if (x <= 0) { r.sung.style.visibility = 'hidden'; return }
			r.sung.style.visibility = 'visible'
			// a little room above, below and before the text so the outline is not cut off
			r.sung.style.clipPath = x >= W ? 'none' : `inset(-50% ${(W - x).toFixed(1)}px -50% -0.4em)`
		}
		const tick = () => {
			const now = time()
			const h = heldRef.current
			const ids = h >= 0 ? [h] : lines.map((_, i) => i).filter((i) => plan[i].show <= now && now < plan[i].hide)
			let dots = 0
			if (h < 0) {
				for (const i of ids) {
					const c = plan[i].count
					if (c && now >= c[0] && now < c[1]) dots = Math.ceil((DOTS * (c[1] - now)) / (c[1] - c[0]))
				}
			}
			const card = h < 0 && !!title && first && first.t > 5 && now > 0.3 && now < Math.min(9, first.t - 2.2)
			setView((v) => (v.dots === dots && v.card === card && v.ids.join() === ids.join() ? v : { ids, dots, card }))
			for (const i of ids) paint(i, now)
			raf = requestAnimationFrame(tick)
		}
		tick()
		return () => cancelAnimationFrame(raf)
	}, [lines, plan, title])

	const line = (i) => {
		const l = lines[i]
		const chars = l.words.reduce((n, w) => n + w[0].length + w[1].length + w[2].length + 1, 0)
		const size = Math.max(0.58, Math.min(1, 30 / chars))
		const r = (els.current[i] = els.current[i] || { words: [] })
		const words = (sung) => l.words.map(([pre, w, post], k) => (
			<span key={k} className="jk-w" ref={sung ? undefined : (el) => { r.words[k] = el }}>
				{pre}
				{hidden(l, k)
					? <span className="jk-gift" style={{ minWidth: `${Math.max(2.2, w.length * 0.62)}em` }}><b>?</b></span>
					: w}
				{post}
			</span>
		))
		const slot = held >= 0 ? 0 : plan[i].slot
		return (
			<div key={i} className={`jk-row ${slot ? 'low' : 'high'}`} style={{ '--s': size }}>
				{view.dots > 0 && plan[i].count && <div className="jk-dots">{Array.from({ length: DOTS }, (_, d) => <i key={d} className={d < view.dots ? '' : 'gone'} />)}</div>}
				<div className="jk-line">
					<div className="jk-base" ref={(el) => { r.base = el }}>{words(false)}</div>
					<div className="jk-sung" aria-hidden ref={(el) => { r.sung = el }} style={{ visibility: 'hidden' }}>{words(true)}</div>
				</div>
			</div>
		)
	}

	return (
		<div className={`jk ${colour}`}>
			{view.card && (
				<div className="jk-card">
					<div className="jk-title">{title}</div>
					{artist && <div className="jk-artist">{artist}</div>}
				</div>
			)}
			{view.ids.map(line)}
		</div>
	)
}
