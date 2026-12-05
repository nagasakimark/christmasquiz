import { useEffect } from 'react'
import { sfx } from './sfx'

const LETTER_COLORS = ['#e0283f', '#1f9d63', '#2b6fd6', '#f2a516']

// "Frozen (アナと雪の女王)" → the bracketed Japanese shown small above the word (like furigana)
export function Furi ({ text }) {
	if (!text) return null
	const parts = []
	const re = /([^\s(]+)\s*\(([^)]+)\)/g
	let last = 0; let m
	while ((m = re.exec(text)) !== null) {
		if (m.index > last) parts.push(<span key={`t${last}`}>{text.slice(last, m.index)}</span>)
		parts.push(<ruby key={`r${m.index}`} style={{ rubyPosition: 'over' }}>{m[1]}<rt style={{ fontSize: '.42em', fontWeight: 500 }}>{m[2]}</rt></ruby>)
		last = m.index + m[0].length
	}
	if (last < text.length) parts.push(<span key={`t${last}`}>{text.slice(last)}</span>)
	return <>{parts}</>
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
	const long = (q.question || '').length > 60
	return (
		<div className={`qwrap ${imageUrl ? 'with-img' : ''}`}>
			{imageUrl && (
				<div className="qimg a-left" style={{ animationDelay: '.25s' }}>
					<div className="frame">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img src={imageUrl} alt="" />
						{q.coverShape && (
							<div style={{ position: 'absolute', left: `${q.coverShape.x}%`, top: `${q.coverShape.y}%`, width: `${q.coverShape.width}%`, height: `${q.coverShape.height}%`, background: 'linear-gradient(135deg,#e0283f,#9c1029)', boxShadow: '0 0 0 .4vh #ffcf4a, 0 0 2vh rgba(0,0,0,.5)', display: 'grid', placeItems: 'center', transition: 'opacity .8s, transform .8s', opacity: revealed ? 0 : 1, transform: revealed ? 'scale(1.3)' : 'none' }}>
								<span className="t-title" style={{ fontSize: '6vmin', color: '#ffcf4a' }}>?</span>
							</div>
						)}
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
