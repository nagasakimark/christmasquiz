import { useEffect, useRef, useState } from 'react'
import { PresentArt, newShape, newSeed, rectPoly } from '@/show/Present'

// ---------- CoverShapeEditor ----------
// Place any number of presents over the question picture. Each one is a polygon:
// drag it to move, drag a corner dot to reshape, drag a "+" on an edge to add a corner,
// double-click a corner to remove it. "Draw a shape" lets you click out your own outline.
const clamp = (v) => Math.max(0, Math.min(100, v))

export default function CoverShapeEditor ({ imageFile, shapes, onChange }) {
	const boxRef = useRef(null)
	const [imgUrl, setImgUrl] = useState(null)
	const [aspect, setAspect] = useState(16 / 9)
	const [sel, setSel] = useState(null)
	const [draft, setDraft] = useState(null) // points while drawing a custom outline
	const drag = useRef(null)
	const justDragged = useRef(false)
	const latest = useRef(shapes)
	latest.current = shapes

	useEffect(() => {
		if (!imageFile) return
		const url = URL.createObjectURL(imageFile)
		setImgUrl(url)
		return () => URL.revokeObjectURL(url)
	}, [imageFile])

	const pct = (e) => {
		const r = boxRef.current.getBoundingClientRect()
		return [clamp(((e.clientX - r.left) / r.width) * 100), clamp(((e.clientY - r.top) / r.height) * 100)]
	}
	const setPoints = (id, fn) => onChange(latest.current.map((s) => (s.id === id ? { ...s, points: fn(s.points) } : s)))

	const down = (e, kind, id, idx) => {
		e.preventDefault(); e.stopPropagation()
		boxRef.current.setPointerCapture?.(e.pointerId)
		justDragged.current = true // pointer capture sends the following click to the box: don't let it deselect
		setSel(id)
		const sh = latest.current.find((s) => s.id === id)
		if (kind === 'edge') { // insert a corner here and start dragging it
			const a = sh.points[idx]; const b = sh.points[(idx + 1) % sh.points.length]
			const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
			setPoints(id, (pts) => [...pts.slice(0, idx + 1), mid, ...pts.slice(idx + 1)])
			drag.current = { kind: 'vertex', id, idx: idx + 1 }
		} else drag.current = { kind, id, idx, last: pct(e) }
	}
	const move = (e) => {
		const d = drag.current
		if (!d) return
		const cur = pct(e)
		if (d.kind === 'vertex') setPoints(d.id, (pts) => pts.map((p, i) => (i === d.idx ? cur : p)))
		else {
			let dx = cur[0] - d.last[0]; let dy = cur[1] - d.last[1]
			const sh = latest.current.find((s) => s.id === d.id)
			const xs = sh.points.map((p) => p[0]); const ys = sh.points.map((p) => p[1])
			dx = Math.max(-Math.min(...xs), Math.min(100 - Math.max(...xs), dx))
			dy = Math.max(-Math.min(...ys), Math.min(100 - Math.max(...ys), dy))
			if (dx || dy) { setPoints(d.id, (pts) => pts.map((p) => [p[0] + dx, p[1] + dy])); d.last = [d.last[0] + dx, d.last[1] + dy] }
		}
	}
	const up = () => { drag.current = null; setTimeout(() => { justDragged.current = false }, 60) }

	const click = (e) => {
		if (justDragged.current) return
		if (!draft) { setSel(null); return }
		const p = pct(e)
		if (draft.length >= 3 && Math.hypot((p[0] - draft[0][0]) * aspect, p[1] - draft[0][1]) < 3.5) return finish()
		setDraft([...draft, p])
	}
	const finish = () => {
		if (draft && draft.length >= 3) { const s = newShape(draft); onChange([...shapes, s]); setSel(s.id) }
		setDraft(null)
	}
	const addBox = () => {
		const n = shapes.length
		const s = newShape(rectPoly(Math.min(60, 12 + n * 9), Math.min(55, 15 + n * 8), 36, 32))
		onChange([...shapes, s]); setSel(s.id)
	}
	const remove = () => { onChange(shapes.filter((s) => s.id !== sel)); setSel(null) }
	const reroll = () => onChange(shapes.map((s) => (s.id === sel ? { ...s, seed: newSeed() } : s)))
	const delVertex = (id, idx) => setPoints(id, (pts) => (pts.length > 3 ? pts.filter((_, i) => i !== idx) : pts))

	if (!imageFile) return null
	const sx = (p) => p[0] * aspect
	const selShape = shapes.find((s) => s.id === sel)
	return (
		<div>
			<div className="cs-bar">
				{draft
					? <>
						<button type="button" onClick={finish} disabled={draft.length < 3} className="q-btn on">✔ Finish shape</button>
						<button type="button" onClick={() => setDraft(null)} className="rr-link">Cancel</button>
						<span className="cs-tip">Click the picture to place each corner. Click the first dot to close the shape.</span>
					</>
					: <>
						<button type="button" onClick={addBox} className="q-btn on">＋ Add a present</button>
						<button type="button" onClick={() => { setDraft([]); setSel(null) }} className="q-btn">✏️ Draw my own shape</button>
						{selShape && <>
							<button type="button" onClick={reroll} className="rr-link">🎲 New wrapping</button>
							<button type="button" onClick={remove} className="rr-link !text-th-badl">Remove this present</button>
						</>}
						<span className="cs-tip">{selShape ? 'Drag it to move · drag a yellow dot to reshape · drag a ＋ to add a corner' : shapes.length ? 'Click a present to select it.' : 'No presents yet, so students will see the whole picture. Add a present, or draw your own shape.'}</span>
					</>}
			</div>
			<div ref={boxRef} className="relative w-full select-none rounded overflow-hidden border border-gray-600 bg-black touch-none" onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClick={click} style={{ cursor: draft ? 'crosshair' : 'default' }}>
				{imgUrl && <img src={imgUrl} className="w-full block pointer-events-none" alt="Preview" draggable={false} onLoad={(e) => e.target.naturalHeight && setAspect(e.target.naturalWidth / e.target.naturalHeight)} />}
				{!imgUrl && <div className="h-20 flex items-center justify-center text-gray-500 text-xs">Loading preview…</div>}
				<svg viewBox={`0 0 ${100 * aspect} 100`} preserveAspectRatio="none" className="absolute inset-0 w-full h-full" style={{ overflow: 'hidden' }}>
					{shapes.map((s) => <PresentArt key={s.id} shape={s} aspect={aspect} idPrefix="ed" />)}
					{!draft && shapes.map((s) => (
						<polygon key={s.id} points={s.points.map((p) => `${sx(p)},${p[1]}`).join(' ')} fill="transparent" stroke={s.id === sel ? '#ffe36b' : 'none'} strokeWidth="0.7" strokeDasharray="2 1.2" style={{ cursor: 'grab' }} onPointerDown={(e) => down(e, 'move', s.id)} onClick={(e) => e.stopPropagation()} />
					))}
					{!draft && selShape && selShape.points.map((p, i) => {
						const b = selShape.points[(i + 1) % selShape.points.length]
						return (
							<g key={i}>
								<g onPointerDown={(e) => down(e, 'edge', selShape.id, i)} style={{ cursor: 'copy' }}>
									<circle cx={sx([(p[0] + b[0]) / 2])} cy={(p[1] + b[1]) / 2} r="2" fill="#fff" stroke="#333" strokeWidth=".4" opacity=".85" />
									<path d={`M${sx([(p[0] + b[0]) / 2]) - 1},${(p[1] + b[1]) / 2} h2 M${sx([(p[0] + b[0]) / 2])},${(p[1] + b[1]) / 2 - 1} v2`} stroke="#333" strokeWidth=".45" />
								</g>
							</g>
						)
					})}
					{!draft && selShape && selShape.points.map((p, i) => (
						<circle key={`v${i}`} cx={sx(p)} cy={p[1]} r="2.3" fill="#ffd34e" stroke="#fff" strokeWidth=".6" style={{ cursor: 'move' }} onPointerDown={(e) => down(e, 'vertex', selShape.id, i)} onDoubleClick={() => delVertex(selShape.id, i)} onClick={(e) => e.stopPropagation()} />
					))}
					{draft && draft.length > 0 && (
						<g pointerEvents="none">
							<polyline points={draft.map((p) => `${sx(p)},${p[1]}`).join(' ')} fill="rgba(255,211,78,.25)" stroke="#ffd34e" strokeWidth=".7" />
							{draft.map((p, i) => <circle key={i} cx={sx(p)} cy={p[1]} r={i === 0 ? 2.6 : 1.6} fill={i === 0 ? '#fff' : '#ffd34e'} stroke="#333" strokeWidth=".4" />)}
						</g>
					)}
				</svg>
			</div>
		</div>
	)
}
