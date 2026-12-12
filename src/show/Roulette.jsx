import { useEffect, useRef, useState } from 'react'
import { raceKey, raceThumb } from './races'
import { sfx } from './sfx'

// A prize wheel that picks the next mini game. The parent decides which game wins
// (so every game is played once before any game comes round again); the wheel just shows it.
const COLS = ['#d7263d', '#1b998b', '#f4a300', '#2e86de', '#8e44ad', '#2ecc71']
const ease = (k) => 1 - Math.pow(1 - k, 4)

export default function Roulette ({ games, left, choose, onPick, bp }) {
	const N = games.length; const step = 360 / N
	const rot = useRef(0); const disc = useRef(null)
	const [spinning, setSpinning] = useState(false)
	const [won, setWon] = useState(null)
	const [target, setTarget] = useState(null) // stays bright while the wheel lands on it
	const raf = useRef(0)
	useEffect(() => () => cancelAnimationFrame(raf.current), [])

	const spin = () => {
		if (spinning || won) return
		const g = choose(); const i = games.indexOf(g); if (i < 0) return
		const jitter = (Math.random() - 0.5) * step * 0.6
		const from = rot.current; const base = ((-i * step - from) % 360 + 360) % 360
		const to = from + 360 * 5 + base + jitter; const dur = 5200; const t0 = performance.now()
		let lastSlice = Math.floor(from / step)
		setSpinning(true); setTarget(g); sfx.whoosh()
		const frame = (now) => {
			const k = Math.min(1, (now - t0) / dur); const r = from + (to - from) * ease(k); rot.current = r; if (disc.current) disc.current.style.transform = `rotate(${r}deg)`
			const s = Math.floor((r + step / 2) / step); if (s !== lastSlice) { lastSlice = s; sfx.tick() }
			if (k < 1) raf.current = requestAnimationFrame(frame)
			else { setSpinning(false); setWon(g); sfx.fanfare(); setTimeout(() => onPick(g), 2200) }
		}
		raf.current = requestAnimationFrame(frame)
	}

	const spinRef = useRef(spin); spinRef.current = spin
	useEffect(() => {
		const h = (e) => { if (e.code === 'Space' && !e.repeat && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) { e.preventDefault(); spinRef.current() } }
		window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
	}, [])
	const R = 100
	const pt = (a, r) => [Math.sin(a * Math.PI / 180) * r, -Math.cos(a * Math.PI / 180) * r]
	return (
		<div className="roulette">
			<div className="wheel-wrap">
				{/* the disc turns as one GPU layer (no re-rendering while it spins), so it stays smooth on Chromebooks */}
				<div className="wheel-disc" ref={disc}>
					<svg viewBox="-106 -106 212 212" className="wheel">
						<circle r="105" fill="#ffd23f" />
						{games.map((g, i) => {
							const a0 = i * step - step / 2; const a1 = a0 + step
							const [x0, y0] = pt(a0, R); const [x1, y1] = pt(a1, R)
							const d = `M0 0 L${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1} Z`
							const played = !left.includes(raceKey(g)) && g !== target
							return (
								<g key={raceKey(g)}>
									<path d={d} fill={COLS[i % COLS.length]} stroke="#fff" strokeWidth="0.8" />
									<g transform={`rotate(${i * step})`} opacity={played ? 0.5 : 1}>
										<text x="0" y="-84" className="w-emoji" textAnchor="middle" dominantBaseline="central">{g.emoji}</text>
										<text x="0" y="-48" className="w-name" textAnchor="middle" dominantBaseline="central" transform="rotate(-90 0 -48)">{g.name}</text>
									</g>
									{played && <path d={d} fill="#1a1433" opacity="0.55" />}
								</g>
							)
						})}
						{Array.from({ length: N }, (_, i) => { const [x, y] = pt(i * step - step / 2, 102.5); return <circle key={i} cx={x} cy={y} r="1.8" fill="#fff" /> })}
					</svg>
				</div>
				<svg viewBox="-106 -106 212 212" className="wheel wheel-hub">
					<circle r="15" fill="#fff" stroke="#ffd23f" strokeWidth="3" />
					<text className="w-hub" textAnchor="middle" dominantBaseline="central">🎄</text>
				</svg>
				<div className="wheel-pointer" />
			</div>
			<div className="roulette-side">
				{won && (
					<div className="roulette-won a-zoom" key={raceKey(won)}>
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img src={bp(raceThumb(won))} alt="" />
						<div className="t-title">{won.emoji} {won.name}!</div>
					</div>
				)}
				{!won && (
					<>
						<div className="t-title roulette-title">{spinning ? 'Round and round…' : 'Spin the wheel!'}</div>
						<button className="btn big green spin-btn" disabled={spinning} onClick={spin}>🎡 SPIN!</button>
						<div className="roulette-left">{left.length} of {N} games still to play · Space = spin</div>
					</>
				)}
			</div>
		</div>
	)
}
