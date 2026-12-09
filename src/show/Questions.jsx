import { useEffect, useState } from 'react'
import { PresentsOverlay, shapesOf } from './Present'
import { sfx } from './sfx'
import { parseFuri } from './furi'

const LETTER_COLORS = ['#e0283f', '#1f9d63', '#2b6fd6', '#f2a516']

// "Frozen (アナと雪の女王)" or "[Merry Christmas](メリークリスマス)" → the Japanese shown small above the English
export function Furi ({ text }) {
	if (!text) return null
	const segs = parseFuri(text)
	return <>{segs.map((s, i) => (s.g
		? <ruby key={i} className="furi">{s.t}<rp>(</rp><rt>{s.g}</rt><rp>)</rp></ruby>
		: <span key={i}>{s.t}</span>))}</>
}

export function Answers ({ answers, correctAnswer, revealed, oneCol = false, delay = 0.5 }) {
	const ok = (a) => (a || '').trim() === (correctAnswer || '').trim()
	useEffect(() => {
		const ts = answers.map((_, i) => setTimeout(() => sfx.swoosh(), (delay + i * 0.14) * 1000))
		return () => ts.forEach(clearTimeout)
	}, [])
	return (
		<ul className={`answers ${oneCol ? 'one-col' : ''}`} style={{ margin: 0, padding: 0 }}>
			{answers.map((a, i) => {
				if (!a || !a.trim()) return null
				const cls = revealed ? (ok(a) ? 'win' : 'dim') : ''
				return (
					<li key={i} className={`ans ${cls} ${a.length > 28 ? 'long' : ''} ${i % 2 ? 'a-right' : 'a-left'}`} style={{ listStyle: 'none', animationDelay: `${delay + i * 0.14}s`, '--lc': LETTER_COLORS[i % 4] }}>
						<span className="edge" />
						<div className="bar"><span className="let">{'ABCD'[i]}</span><span className="txt"><Furi text={a} /></span></div>
					</li>
				)
			})}
		</ul>
	)
}

// Movie and trivia questions
export function QuestionView ({ q, imageUrl, revealed }) {
	const [aspect, setAspect] = useState(16 / 9)
	const long = (q.question || '').length > 60
	return (
		<div className={`qwrap ${imageUrl ? 'with-img' : ''}`}>
			{imageUrl && (
				<div className="qimg a-left" style={{ animationDelay: '.25s' }}>
					<div className="frame">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img src={imageUrl} alt="" onLoad={(e) => e.target.naturalHeight && setAspect(e.target.naturalWidth / e.target.naturalHeight)} />
						<PresentsOverlay shapes={shapesOf(q)} aspect={aspect} revealed={revealed} />
					</div>
				</div>
			)}
			<div className="qmain">
				<div className={`panel qcard a-flip ${long ? 'long' : ''}`} style={{ animationDelay: '.1s' }}><Furi text={q.question} /></div>
				<Answers answers={q.answers} correctAnswer={q.correctAnswer} revealed={revealed} />
			</div>
		</div>
	)
}
