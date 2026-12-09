import { useEffect, useState } from 'react'

// Teacher buttons that are there for the whole show: fix the scores, or stop and go to the winners.
export default function Controls ({ teams, onScore, onClose, onFinish, canFinish, warning, extra }) {
	const [open, setOpen] = useState(null) // null | scores | finish
	const close = () => { setOpen(null); onClose() }
	// while a box is open, the game's keys do nothing
	useEffect(() => {
		if (!open) return
		const block = (e) => {
			e.stopPropagation()
			if (e.code === 'Space') e.preventDefault()
			if (e.key === 'Escape') close()
		}
		window.addEventListener('keydown', block, true)
		return () => window.removeEventListener('keydown', block, true)
	})

	return (
		<>
			<div className="teacher">
				{extra}
				<button onClick={() => setOpen('scores')}>✏️ Scores</button>
				{canFinish && <button onClick={() => setOpen('finish')}>🏁 Finish now</button>}
			</div>
			{open === 'scores' && (
				<div className="overlay tbox">
					<div className="panel drop a-zoom">
						<div className="h">✏️ Fix the scores</div>
						<div className="fix">
							{teams.map((t, i) => (
								<div key={i} className="fixrow" style={{ '--c': t.color }}>
									<span>{t.name}</span>
									<button aria-label={`Take a point from ${t.name}`} disabled={t.score <= 0} onClick={() => onScore(i, -1)}>−</button>
									<b>{t.score}</b>
									<button aria-label={`Give ${t.name} a point`} onClick={() => onScore(i, 1)}>+</button>
								</div>
							))}
						</div>
						<button className="btn green" onClick={close}>Done</button>
					</div>
				</div>
			)}
			{open === 'finish' && (
				<div className="overlay tbox">
					<div className="panel drop a-zoom">
						<div className="h">🏁 Finish now and show the winners?</div>
						<div>{warning}</div>
						<div style={{ display: 'flex', gap: '2vh' }}>
							<button className="btn ghost" onClick={close}>Keep playing</button>
							<button className="btn red" onClick={() => { setOpen(null); onFinish() }}>Show the winners</button>
						</div>
					</div>
				</div>
			)}
		</>
	)
}
