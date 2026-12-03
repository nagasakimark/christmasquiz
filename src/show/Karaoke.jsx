import { useEffect, useRef, useState } from 'react'

// How far each word has been sung (0–1). Uses the file's word times if it has them,
// otherwise shares the line's time out by word length.
function wordProgress (line, now) {
	if (line.k) return line.k.map(([a, b]) => Math.min(1, Math.max(0, (now - a) / Math.max(0.05, b - a))))
	const lens = line.words.map((w) => w[1].length + 1.5)
	const total = lens.reduce((a, b) => a + b, 0)
	const done = Math.min(1, Math.max(0, (now - line.t) / ((line.e - line.t) * 0.95))) * total
	let at = 0
	return lens.map((n) => { const p = Math.min(1, Math.max(0, (done - at) / n)); at += n; return p })
}

const norm = (w) => w.toLowerCase()

// Lyrics drawn over the video. `time` returns the player's current time in seconds.
export default function Karaoke ({ q, time, revealed }) {
	const [now, setNow] = useState(0)
	const frame = useRef(0)
	useEffect(() => {
		const tick = () => { setNow(time()); frame.current = requestAnimationFrame(tick) }
		tick()
		return () => cancelAnimationFrame(frame.current)
	}, [])

	let cur = -1
	q.lines.forEach((l, i) => { if (now >= l.t - 0.6) cur = i })
	if (cur < 0 || now > q.lines[cur].e + 3) return null
	// hidden words stay hidden wherever else they appear in this question
	const secret = new Set(q.blanks.map((i) => norm(q.lines[q.target].words[i][1])))

	const row = (i, next) => {
		const l = q.lines[i]
		const prog = next ? l.words.map(() => 0) : wordProgress(l, now)
		return (
			<div key={i} className={`kline ${next ? 'next' : ''}`}>
				{l.words.map(([pre, w, post], k) => {
					const hidden = i === q.target ? q.blanks.includes(k) : secret.has(norm(w))
					const fill = { '--p': `${prog[k] * 100}%` }
					return (
						<span key={k} className="kword">
							{pre}
							{hidden && !revealed
								? <span className={`kgift ${prog[k] > 0 ? 'on' : ''}`} style={{ ...fill, minWidth: `${Math.max(2.4, w.length * 0.55)}em` }}>?</span>
								: <span className={`kfill ${hidden ? 'answer' : ''}`} data-text={w} style={fill}>{w}</span>}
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
			{cur + 1 < q.lines.length && row(cur + 1, true)}
		</div>
	)
}
