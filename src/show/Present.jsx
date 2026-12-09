// Christmas presents that hide part of a picture clue.
// A cover is a polygon (points in % of the picture) so it can be any shape. Each one gets a
// random Christmassy wrapping paper (kept stable by `seed`), a pattern, a ribbon colour that is
// never the paper colour, a bow, and "?" marks on the paper.

const PAPERS = [
	{ c: '#d62839', ribbons: ['#ffd34e', '#ffffff', '#2fa35b'], tint: '#fff' },
	{ c: '#1f8a4c', ribbons: ['#e8394a', '#ffd34e', '#ffffff'], tint: '#fff' },
	{ c: '#2b6cb0', ribbons: ['#ffd34e', '#ffffff', '#e8394a'], tint: '#fff' },
	{ c: '#7b3fa0', ribbons: ['#ffd34e', '#ffffff', '#ff9ec4'], tint: '#fff' },
	{ c: '#10a3a3', ribbons: ['#e8394a', '#ffffff', '#ffd34e'], tint: '#fff' },
	{ c: '#e0508a', ribbons: ['#ffffff', '#ffd34e', '#1f8a4c'], tint: '#fff' },
	{ c: '#e8832a', ribbons: ['#ffffff', '#2b6cb0', '#1f8a4c'], tint: '#fff' },
	{ c: '#eef2f8', ribbons: ['#d62839', '#1f8a4c', '#2b6cb0'], tint: '#5a6a8a' }
]
const PATTERNS = ['stripes', 'dots', 'diagonal', 'checks', 'plain']

function rng (seed) { // mulberry32
	let a = seed >>> 0
	return () => { a += 0x6D2B79F5; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
function shade (hex, k) { // k < 1 darker, k > 1 lighter
	const n = parseInt(hex.slice(1), 16)
	const f = (v) => Math.max(0, Math.min(255, Math.round(k < 1 ? v * k : v + (255 - v) * (k - 1))))
	return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`
}
// Everything about a present's look comes from its seed
export function lookOf (seed) {
	const r = rng(seed || 1)
	const paper = PAPERS[Math.floor(r() * PAPERS.length)]
	const ribbon = paper.ribbons[Math.floor(r() * paper.ribbons.length)]
	const pattern = PATTERNS[Math.floor(r() * PATTERNS.length)]
	return { paper: paper.c, tint: paper.tint, ribbon, pattern, tilt: (r() - 0.5) * 24 }
}

export const rectPoly = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]
export const newSeed = () => 1 + Math.floor(Math.random() * 1e9)
export const newShape = (points) => ({ id: Math.random().toString(36).slice(2, 9), points, seed: newSeed() })
// Quizzes saved before shapes existed have a single rectangle in `coverShape`
export function shapesOf (q) {
	if (q?.coverShapes?.length) return q.coverShapes
	const c = q?.coverShape
	return c ? [{ id: 'legacy', points: rectPoly(c.x, c.y, c.width, c.height), seed: 7 }] : []
}

function inside (p, poly) {
	let c = false
	for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
		const [xi, yi] = poly[i]; const [xj, yj] = poly[j]
		if ((yi > p[1]) !== (yj > p[1]) && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c
	}
	return c
}
function edgeDist (p, poly) {
	let m = Infinity
	for (let i = 0; i < poly.length; i++) {
		const a = poly[i]; const b = poly[(i + 1) % poly.length]
		const dx = b[0] - a[0]; const dy = b[1] - a[1]
		const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)))
		m = Math.min(m, Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy)))
	}
	return m
}
// The roomiest spot inside the polygon: where the bow goes
function pole (poly) {
	const xs = poly.map((p) => p[0]); const ys = poly.map((p) => p[1])
	const x0 = Math.min(...xs); const x1 = Math.max(...xs); const y0 = Math.min(...ys); const y1 = Math.max(...ys)
	let best = { p: [(x0 + x1) / 2, (y0 + y1) / 2], d: 0 }
	for (let i = 0; i <= 24; i++) {
		for (let j = 0; j <= 24; j++) {
			const p = [x0 + ((x1 - x0) * i) / 24, y0 + ((y1 - y0) * j) / 24]
			if (!inside(p, poly)) continue
			const d = edgeDist(p, poly)
			if (d > best.d) best = { p, d }
		}
	}
	return { ...best, x0, x1, y0, y1 }
}

function Bow ({ cx, cy, s, color }) {
	const pale = color === '#ffffff'
	const dark = pale ? '#b9c6dc' : shade(color, 0.72); const light = pale ? '#ffffff' : shade(color, 1.35)
	const loop = 'M0,0 C-0.3,-1.0 -1.4,-1.05 -1.35,-0.2 C-1.3,0.4 -0.5,0.25 0,0Z'
	const inner = 'M-0.1,-0.05 C-0.35,-0.7 -1.0,-0.75 -0.98,-0.22 C-0.95,0.15 -0.45,0.15 -0.1,-0.05Z'
	return (
		<g transform={`translate(${cx} ${cy}) scale(${s})`} style={{ filter: 'drop-shadow(0 0.06px 0.05px rgba(0,0,0,.45))' }}>
			<path d="M-0.05,0.1 L-0.95,1.3 L-0.5,1.35 L0.1,0.45Z" fill={dark} />
			<path d="M0.05,0.1 L0.95,1.3 L0.5,1.35 L-0.1,0.45Z" fill={color} />
			<g><path d={loop} fill={color} stroke={dark} strokeWidth="0.05" /><path d={inner} fill={pale ? '#dfe7f4' : dark} /><path d="M-0.5,-0.7 C-0.8,-0.85 -1.1,-0.7 -1.15,-0.4" fill="none" stroke={light} strokeWidth="0.08" strokeLinecap="round" /></g>
			<g transform="scale(-1 1)"><path d={loop} fill={color} stroke={dark} strokeWidth="0.05" /><path d={inner} fill={pale ? '#dfe7f4' : dark} /><path d="M-0.5,-0.7 C-0.8,-0.85 -1.1,-0.7 -1.15,-0.4" fill="none" stroke={light} strokeWidth="0.08" strokeLinecap="round" /></g>
			<circle r="0.33" fill={color} stroke={dark} strokeWidth="0.05" />
			<circle cx="-0.09" cy="-0.1" r="0.1" fill={light} opacity=".8" />
		</g>
	)
}

// One present, drawn in picture units: x is % of width times `aspect`, y is % of height.
export function PresentArt ({ shape, aspect = 16 / 9, revealed = false, idPrefix = 'pr' }) {
	const look = lookOf(shape.seed)
	const poly = shape.points.map(([x, y]) => [x * aspect, y])
	const { p: c, d: r, x0, x1, y0, y1 } = pole(poly)
	const id = `${idPrefix}-${shape.id}`
	const pts = poly.map((p) => p.join(',')).join(' ')
	const band = Math.max(1.2, Math.min(r * 0.5, 7))
	const s = Math.max(1.5, Math.min(r * 0.62, 11))
	const dark = shade(look.paper, 0.7)
	const qs = []
	const step = Math.max(8, r * 1.15)
	let k = 0
	for (let y = y0 + step / 2; y < y1; y += step) {
		for (let x = x0 + step / 2 + ((k++ % 2) * step) / 2; x < x1; x += step) {
			const near = Math.abs(x - c[0]) < band * 1.1 || Math.abs(y - c[1]) < band * 1.1
			if (!near && Math.hypot(x - c[0], y - c[1]) > s * 2.1 && edgeDist([x, y], poly) > step * 0.32 && inside([x, y], poly)) qs.push([x, y])
		}
	}
	if (!qs.length && r > 3) qs.push([c[0] + r * 0.6, c[1] - r * 0.55])
	const fs = Math.max(5, Math.min(step * 0.62, 22))
	const pat = look.pattern
	return (
		<g style={{ transformOrigin: `${c[0]}px ${c[1]}px`, transition: 'opacity .8s ease, transform .8s ease', opacity: revealed ? 0 : 1, transform: revealed ? `scale(1.35) rotate(${look.tilt}deg)` : 'none' }}>
			<defs>
				<clipPath id={`${id}-c`}><polygon points={pts} /></clipPath>
				<linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={shade(look.paper, 1.22)} /><stop offset="1" stopColor={shade(look.paper, 0.82)} /></linearGradient>
				<pattern id={`${id}-p`} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform={pat === 'diagonal' ? 'rotate(45)' : undefined}>
					{(pat === 'stripes' || pat === 'diagonal') && <rect width="4.5" height="9" fill={look.tint} opacity=".26" />}
					{pat === 'dots' && <circle cx="4.5" cy="4.5" r="1.7" fill={look.tint} opacity=".42" />}
					{pat === 'checks' && <><rect width="4.5" height="4.5" fill={look.tint} opacity=".24" /><rect x="4.5" y="4.5" width="4.5" height="4.5" fill={look.tint} opacity=".24" /></>}
				</pattern>
			</defs>
			<polygon points={pts} fill={`url(#${id}-g)`} style={{ filter: 'drop-shadow(0 0.6px 0.9px rgba(0,0,0,.55))' }} />
			<g clipPath={`url(#${id}-c)`}>
				{pat !== 'plain' && <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`url(#${id}-p)`} />}
				{qs.map(([x, y], i) => (
					<text key={i} x={x} y={y} fontSize={fs} textAnchor="middle" dominantBaseline="central" transform={`rotate(${i % 2 ? 11 : -11} ${x} ${y})`} fill="#fff" stroke={dark} strokeWidth={fs * 0.09} paintOrder="stroke" fontFamily="'Chewy', 'Baloo 2', 'Comic Sans MS', sans-serif" fontWeight="900" opacity=".92">?</text>
				))}
				<rect x={x0 - 1} y={c[1] - band / 2} width={x1 - x0 + 2} height={band} fill={look.ribbon} />
				<rect x={c[0] - band / 2} y={y0 - 1} width={band} height={y1 - y0 + 2} fill={look.ribbon} />
				<rect x={x0 - 1} y={c[1] - band / 2} width={x1 - x0 + 2} height={band * 0.22} fill="#fff" opacity=".35" />
				<rect x={c[0] - band / 2} y={y0 - 1} width={band * 0.22} height={y1 - y0 + 2} fill="#fff" opacity=".35" />
			</g>
			<polygon points={pts} fill="none" stroke={dark} strokeWidth="0.45" strokeLinejoin="round" />
			<Bow cx={c[0]} cy={c[1]} s={s} color={look.ribbon} />
		</g>
	)
}

// Over a picture: fills the picture's frame exactly
export function PresentsOverlay ({ shapes, aspect = 16 / 9, revealed }) {
	if (!shapes.length) return null
	return (
		<svg viewBox={`0 0 ${100 * aspect} 100`} preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible', pointerEvents: 'none' }}>
			{shapes.map((sh) => <PresentArt key={sh.id} shape={sh} aspect={aspect} revealed={revealed} idPrefix="pv" />)}
		</svg>
	)
}
