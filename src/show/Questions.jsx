import { useEffect, useRef, useState } from 'react'
import { createPlayer } from './yt'
import { createFilePlayer } from './filePlayer'
import Karaoke from './Karaoke'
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
		<div className="qwrap">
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
				<Answers answers={q.answers} correctAnswer={q.correctAnswer} revealed={revealed} oneCol={!!imageUrl} />
			</div>
		</div>
	)
}

// Music: play the clip, the song stops after the line, students pick the missing word(s).
export function MusicQuestion ({ item, q, videoUrl, revealed, onPlayed }) {
	const mount = useRef(null)
	const player = useRef(null)
	const [status, setStatus] = useState('loading') // loading | ready | playing | waiting | done | error
	const [now, setNow] = useState(0)
	const [msg, setMsg] = useState('')
	const [played, setPlayed] = useState(false)

	useEffect(() => {
		let dead = false
		setStatus('loading')
		const make = (el, opts) => (videoUrl ? createFilePlayer(el, videoUrl, opts) : createPlayer(el, item.yt, opts))
		make(mount.current, {
			onState: (s) => { if (!dead && s === 1) setStatus((st) => (st === 'waiting' ? 'playing' : st)) },
			onError: (m) => { if (!dead) { setMsg(m); setStatus('error') } }
		}).then((p) => {
			if (dead) { p.destroy(); return }
			player.current = p
			p.volume(100)
			setStatus('ready')
		}).catch((e) => { if (!dead) { setMsg(e.message); setStatus('error') } })
		const tick = setInterval(() => { if (player.current) setNow(player.current.time()) }, 120)
		return () => { dead = true; clearInterval(tick); if (player.current) player.current.destroy(); player.current = null }
	}, [item.yt, videoUrl, q.id])

	const play = () => {
		const p = player.current; if (!p) return
		setStatus('waiting')
		p.playSegment(q.from, q.to, () => { setStatus('done'); if (!played) { setPlayed(true); onPlayed && onPlayed() } })
	}
	// Start by itself when the player is ready
	useEffect(() => { if (status === 'ready' && !played) play() }, [status])
	// After the reveal, play the line again so everyone hears the answer
	useEffect(() => { if (revealed && player.current) { const tl = q.lines[q.target]; setStatus('waiting'); player.current.playSegment(Math.max(q.from, tl.t - 1.2), q.to, () => setStatus('done')) } }, [revealed])

	const active = (() => { let k = -1; q.lines.forEach((l, i) => { if (now >= l.t - 0.15) k = i }); return k })()
	const isPlaying = status === 'playing' || status === 'waiting'

	const controls = (
		<div className="mcontrols a-up" style={{ animationDelay: '.5s' }}>
			<button className="btn green sm" disabled={status === 'loading' || status === 'error'} onClick={play}>{played ? '↺ Play again' : '▶ Play'}</button>
			{isPlaying && <button className="btn ghost sm" onClick={() => { player.current?.stopSegment(); player.current?.pause(); setStatus('done') }}>⏸ Stop</button>}
		</div>
	)
	const choices = (played || revealed || status === 'error') && <Answers answers={q.answers} correctAnswer={q.correctAnswer} revealed={revealed} delay={0.1} />

	// Uploaded video: big picture with karaoke lyrics on top
	if (videoUrl) {
		return (
			<div className={`mfile ${choices ? 'asking' : ''}`}>
				<div className="stage a-zoom">
					<div ref={mount} style={{ width: '100%', height: '100%' }} />
					<Karaoke q={q} revealed={revealed} time={() => (player.current ? player.current.time() : 0)} />
					{status === 'loading' && <div className="tv-msg">🎵 Getting the song ready…</div>}
					{status === 'error' && <div className="tv-msg">⚠️ {msg}</div>}
				</div>
				{controls}
				{choices && <Answers answers={q.answers} correctAnswer={q.correctAnswer} revealed={revealed} delay={0.1} oneCol />}
			</div>
		)
	}

	return (
		<div className="mwrap">
			<div style={{ display: 'flex', flexDirection: 'column', gap: '2vh' }}>
				<div className={`tv a-left ${status === 'playing' ? 'playing' : ''}`} style={{ animationDelay: '.15s' }}>
					<div ref={mount} />
					<div className="eq">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ animationDelay: `${(i * 0.13) % 0.5}s` }} />)}</div>
					{status === 'loading' && <div className="tv-msg">🎵 Getting the song ready…</div>}
					{status === 'error' && <div className="tv-msg">⚠️ {msg}</div>}
				</div>
				{controls}
				{status === 'waiting' && <div className="small" style={{ textAlign: 'center' }}>If an advert starts, press “Skip” on the video.</div>}
			</div>
			<div className="lyr">
				{q.lines.map((l, i) => {
					const isT = i === q.target
					const cls = isT ? 'panel target' : (i === active ? 'now' : '')
					return (
						<div key={i} className={`ln ${cls} ${isT ? 'a-flip' : 'a-up'}`} style={{ animationDelay: `${0.25 + i * 0.12}s` }}>
							{l.words.map(([pre, w, post], k) => {
								const hole = isT && q.blanks.includes(k)
								return (
									<span key={k}>
										{pre}{hole ? <span className={`hole ${revealed ? 'filled' : ''}`} style={{ minWidth: `${Math.max(2.2, w.length * 0.62)}em`, animationDelay: `${k * 0.08}s` }}>{revealed ? w : '\u00a0'}</span> : w}{post}{' '}
									</span>
								)
							})}
						</div>
					)
				})}
				{choices}
			</div>
		</div>
	)
}
