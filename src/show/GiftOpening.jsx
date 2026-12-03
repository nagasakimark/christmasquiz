import { useEffect, useRef, useState } from 'react'
import { sfx } from './sfx'

// Each team opens the presents it won; every present holds 1–3 points.
// counts[i] = presents for team i. onDone gets { [teamIndex]: total points }.
export default function GiftOpening ({ teams, counts, onDone }) {
	const values = useRef(teams.map((_, i) => Array.from({ length: counts[i] || 0 }, () => 1 + Math.floor(Math.random() * 3)))).current
	const most = Math.max(0, ...values.map((v) => v.length))
	const [started, setStarted] = useState(false)
	const [open, setOpen] = useState(0) // how many presents each team has opened
	const finished = most === 0 || open >= most

	useEffect(() => {
		if (!started || open >= most) return
		const t = setTimeout(() => { setOpen(open + 1); sfx.reveal(); if (open + 1 >= most) setTimeout(sfx.fanfare, 700) }, open ? 1300 : 600)
		return () => clearTimeout(t)
	}, [started, open])

	const total = (i, upTo) => values[i].slice(0, upTo).reduce((a, b) => a + b, 0)
	const next = () => {
		if (finished) onDone(Object.fromEntries(teams.map((_, i) => [i, total(i, most)])))
		else if (!started) { setStarted(true); sfx.drumroll(0.6) }
	}
	useEffect(() => {
		const h = (e) => { if (e.code === 'Space') { e.preventDefault(); next() } }
		window.addEventListener('keydown', h)
		return () => window.removeEventListener('keydown', h)
	})

	return (
		<div className="opening">
			<div className="t-title a-drop opening-title">🎁 Open the presents!</div>
			<div className="orows" style={{ '--n': teams.length, '--m': Math.max(6, most) }}>
				{teams.map((t, i) => (
					<div key={i} className="orow a-left" style={{ '--c': t.color, animationDelay: `${i * 0.08}s` }}>
						<span className="onm">{t.name}</span>
						<span className="oboxes">
							{values[i].map((v, k) => (
								<span key={k} className={`obox ${k < open ? 'open' : started && k === open ? 'wobble' : ''}`}>
									{k < open ? <><em className="lid">🎁</em><b>+{v}</b></> : '🎁'}
								</span>
							))}
							{!values[i].length && <span className="onone">No presents this time</span>}
						</span>
						<span className="osum" key={total(i, open)}>{total(i, open)}</span>
					</div>
				))}
			</div>
			{(!started || finished) && <button className={`btn big ${finished ? 'green' : 'red'} a-zoom`} onClick={next}>{finished ? 'Add the points ▶' : '✨ Open them!'}</button>}
		</div>
	)
}
