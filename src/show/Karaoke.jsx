import { useEffect, useRef, useState } from 'react'
import { wordProgress } from './lyrics'

// The line being sung and the next one. `time` returns the player's current time in seconds;
// `hidden(line, wordIndex)` says which words to keep wrapped up.
// `hold` is the start time of a line to keep on screen while teams answer.
export default function Karaoke ({ lines, time, hidden = () => false, hold }) {
	const [now, setNow] = useState(0)
	const frame = useRef(0)
	useEffect(() => {
		const tick = () => { setNow(time()); frame.current = requestAnimationFrame(tick) }
		tick()
		return () => cancelAnimationFrame(frame.current)
	}, [])

	let cur = -1
	// the next line comes up a little early, but never before the one being sung has finished
	lines.forEach((l, i) => { if (now >= Math.max(l.t - 0.6, i ? Math.min(lines[i - 1].e, l.t) : 0)) cur = i })
	const held = hold === undefined ? -1 : lines.findIndex((l) => Math.abs(l.t - hold) < 0.05)
	if (held >= 0) cur = held
	if (cur < 0 || (held < 0 && now > lines[cur].e + 3)) return null

	const row = (i, next) => {
		const l = lines[i]
		const prog = next ? l.words.map(() => 0) : wordProgress(l, held >= 0 ? l.e : now)
		const active = next || held >= 0 ? -1 : prog.findIndex((p) => p < 1) // the word the ball sits over
		return (
			<div key={i} className={`kline ${next ? 'next' : ''}`}>
				{l.words.map(([pre, w, post], k) => {
					const fill = { '--p': `${prog[k] * 100}%` }
					return (
						<span key={k} className="kword">
							{k === active && <i className="kball" />}
							{pre}
							{hidden(l, k)
								? <span className={`kgift ${prog[k] > 0 ? 'on' : ''}`} style={{ ...fill, minWidth: `${Math.max(2.4, w.length * 0.55)}em` }}>?</span>
								: <span className="kfill" data-text={w} style={fill}>{w}</span>}
							{post}
						</span>
					)
				})}
			</div>
		)
	}
	return (
		<div className="karaoke">
			{row(cur, false)}
			{cur + 1 < lines.length && row(cur + 1, true)}
		</div>
	)
}
