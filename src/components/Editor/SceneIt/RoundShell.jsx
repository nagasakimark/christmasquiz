// The frame every round card in the "Rounds" step shares:
// grip (drag to reorder) · number · kind badge + title · body · status chips · ↑ ↓ delete
export const KIND = {
	movie: { icon: '🎬', name: 'Movie clip', color: '#d62839' },
	music: { icon: '🎵', name: 'Song', color: '#1fa463' },
	standing: { icon: '🧍', name: 'Last one standing', color: '#0e8a8a' },
	trivia: { icon: '❓', name: 'Trivia', color: '#2b6fd6' },
	tf: { icon: '⭕', name: 'True or False', color: '#8a3fb0' }
}

export default function RoundShell ({ kind, i, count, title, status, chips, children, move, remove, drag }) {
	const k = KIND[kind] || KIND.movie
	const bad = status && status.length > 0
	return (
		<div
			className={`ed-round ${drag.over === i && drag.from !== null && drag.from !== i ? (drag.from < i ? 'over-below' : 'over-above') : ''} ${drag.from === i ? 'dragging' : ''}`}
			style={{ '--k': k.color }}
			draggable={drag.armed === i}
			onDragStart={(e) => { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(i)); drag.start(i) }}
			onDragEnd={drag.end}
			onDragOver={(e) => { if (drag.from !== null) { e.preventDefault(); drag.hover(i) } }}
			onDrop={(e) => { e.preventDefault(); drag.drop(i) }}
		>
			<div className="rr-grip" title="Drag to change the order" onMouseDown={() => drag.arm(i)} onMouseUp={() => drag.arm(null)} aria-hidden="true">⋮⋮</div>
			<div className="rr-main">
				<div className="rr-head">
					<span className="rr-num">{i + 1}</span>
					<span className="rr-kind">{k.icon} {k.name}</span>
					{title}
				</div>
				<div className="rr-body">{children}</div>
				<div className="rr-foot">
					{chips}
					{bad
						? status.map((p, n) => <span key={n} className="rr-chip bad">⚠ {p}</span>)
						: <span className="rr-chip ok">✓ Ready</span>}
				</div>
			</div>
			<div className="rr-side">
				<button type="button" className="ed-iconbtn" disabled={i === 0} onClick={() => move(-1)} aria-label="Move up" title="Move up">↑</button>
				<button type="button" className="ed-iconbtn" disabled={i === count - 1} onClick={() => move(1)} aria-label="Move down" title="Move down">↓</button>
				<button type="button" className="ed-iconbtn del" onClick={remove} aria-label="Delete round" title="Delete round">🗑</button>
			</div>
		</div>
	)
}
