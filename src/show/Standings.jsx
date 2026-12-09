import { useEffect, useMemo, useState } from 'react'
import { sfx } from './sfx'

const MEDALS = ['🥇', '🥈', '🥉']

// Animated leaderboard. teams = current scores (before bonus).
// bonus = { [teamIndex]: points } shown as +N, counted up, then the rows re-sort.
// startOrder = team indexes in the order the rows first appear (e.g. race finish order).
export default function Standings ({ teams, bonus = {}, startOrder, title, subtitle, children }) {
	const n = teams.length
	const first = useMemo(() => startOrder || teams.map((t, i) => i).sort((a, b) => teams[b].score - teams[a].score || a - b), [])
	const finalScore = (i) => teams[i].score + (bonus[i] || 0)
	const finalOrder = useMemo(() => teams.map((_, i) => i).sort((a, b) => finalScore(b) - finalScore(a) || first.indexOf(a) - first.indexOf(b)), [])
	const hasBonus = Object.values(bonus).some((v) => v > 0)
	const [phase, setPhase] = useState(0)
	const [shown, setShown] = useState(() => teams.map((t) => t.score))

	useEffect(() => {
		const T = []
		if (!hasBonus) { T.push(setTimeout(() => setPhase(3), 300 + n * 120)); return () => T.forEach(clearTimeout) }
		T.push(setTimeout(() => { setPhase(1); sfx.correct() }, 700 + n * 120))
		T.push(setTimeout(() => {
			setPhase(2)
			// count up one point at a time
			const steps = Math.max(...Object.values(bonus))
			for (let s = 1; s <= steps; s++) {
				T.push(setTimeout(() => { setShown(teams.map((t, i) => t.score + Math.min(s, bonus[i] || 0))); sfx.tick() }, s * 160))
			}
		}, 1500 + n * 120))
		T.push(setTimeout(() => { setPhase(3); sfx.whoosh() }, 2600 + n * 120 + Math.max(...Object.values(bonus)) * 160))
		return () => T.forEach(clearTimeout)
	}, [])

	const order = phase >= 3 ? finalOrder : first
	const rowH = Math.min(9.5, 62 / Math.max(1, n)) // vh
	const font = Math.min(3.6, rowH * 0.42)
	return (
		<div className="stand">
			{title && <div className="final-title t-title a-drop" style={{ fontSize: 'calc(var(--u) * 5.4)' }}>{title}</div>}
			{subtitle && <div className="small a-up">{subtitle}</div>}
			<div className="rows" style={{ height: `${rowH * n}vh` }}>
				{teams.map((t, i) => {
					const pos = order.indexOf(i)
					const move = first.indexOf(i) - finalOrder.indexOf(i) // > 0 = climbs the table
					// the rows slide by their `top` (the entry animation owns `transform`, so a transform change would just snap)
					return (
						<div key={i} className={`row a-left ${phase >= 3 && move > 0 ? 'climb' : ''} ${phase >= 3 && move < 0 ? 'slip' : ''}`} style={{ '--c': t.color, height: `${rowH - 0.8}vh`, fontSize: `${font}vh`, top: `${pos * rowH}vh`, '--lag': `${Math.max(0, finalOrder.indexOf(i)) * 0.07}s`, animationDelay: `${first.indexOf(i) * 0.12}s` }}>
							<span className="pos">{phase >= 3 && pos < 3 && finalScore(i) > 0 ? MEDALS[pos] : pos + 1}</span>
							<span className="nm">{t.name}</span>
							{phase >= 1 && bonus[i] > 0 && <span className="plus">+{bonus[i]}</span>}
							<span className="sc">{phase >= 2 ? shown[i] : t.score}</span>
						</div>
					)
				})}
			</div>
			{phase >= 3 && <div className="a-up" style={{ display: 'flex', gap: '2vh' }}>{children}</div>}
		</div>
	)
}

export { finalScoreOrder }
function finalScoreOrder (teams) { return teams.map((_, i) => i).sort((a, b) => teams[b].score - teams[a].score || a - b) }
