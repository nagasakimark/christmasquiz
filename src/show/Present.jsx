// Christmas presents that hide part of a picture clue.
// A cover is a polygon (points in % of the picture) so it can be any shape. Each one gets a
// random Christmassy wrapping paper (kept stable by `seed`), a pattern, a ribbon colour that is
// never the paper colour, a bow, and paper printed with question marks in a shade of its own colour
// (scattered marks of different sizes, or marks in bubbles), so it still looks like wrapping paper.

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
const PATTERNS = ['scatter', 'bubbles']

function rng (seed) { // mulberry32
	let a = seed >>> 0
	return () => { a += 0x6D2B79F5; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
function shade (hex, k) { // k < 1 darker, k > 1 lighter
	const n = parseInt(hex.slice(1), 16)
	const f = (v) => Math.max(0, Math.min(255, Math.round(k < 1 ? v * k : v + (255 - v) * (k - 1))))
	return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`
}
const rgbOf = (c) => c.startsWith('#') ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : c.match(/\d+/g).map(Number)
function mix (a, b, t) { const A = rgbOf(a); const B = rgbOf(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})` }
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

// A question mark, about 1 unit wide and 1.5 tall, centred on 0,0: a hooked stroke and a dot
const Q_HOOK = 'M-0.36,-0.34 C-0.38,-0.78 0.38,-0.86 0.4,-0.4 C0.42,-0.06 0,-0.02 0,0.26'
function QMark ({ x, y, size, rot, color, hollow, paper }) {
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${size})`}>
			<path d={Q_HOOK} fill="none" stroke={color} strokeWidth={hollow ? 0.3 : 0.26} strokeLinecap="round" strokeLinejoin="round" />
			<circle cx="0" cy="0.6" r={hollow ? 0.17 : 0.15} fill={color} />
			{hollow && <><path d={Q_HOOK} fill="none" stroke={paper} strokeWidth="0.16" strokeLinecap="round" strokeLinejoin="round" /><circle cx="0" cy="0.6" r="0.09" fill={paper} /></>}
		</g>
	)
}
// Where the marks go: scattered over the present's box without touching (sizes in picture units, so every
// present gets the same print size whatever its size), each with its own size and tilt; some upside down (¿)
function printSpots (seed, x0, y0, x1, y1, bubbles) {
	const r = rng((seed || 1) * 7 + 3); const spots = []
	const area = (x1 - x0) * (y1 - y0); const tries = Math.min(2500, 60 + area * 2.5)
	for (let t = 0; t < tries; t++) {
		const sz = bubbles ? 2.6 + r() * r() * 6.5 : 3 + r() * r() * 7
		const rad = bubbles ? sz : sz * 0.75
		const x = x0 - 2 + r() * (x1 - x0 + 4); const y = y0 - 2 + r() * (y1 - y0 + 4)
		if (spots.some((o) => Math.hypot(o.x - x, o.y - y) < o.rad + rad + (bubbles ? 0.5 : 0.5))) continue
		spots.push({ x, y, sz, rad, rot: (r() - 0.5) * 70 + (r() < 0.3 ? 180 : 0), hollow: !bubbles && r() < 0.4 })
	}
	return spots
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
	const pat = look.pattern; const bubbles = pat === 'bubbles'
	// the print: a shade of the paper (light marks on dark paper, darker ones on light paper)
	const lightPaper = look.tint !== '#fff'
	const ink = lightPaper ? shade(look.paper, 0.8) : shade(look.paper, 1.34); const ink2 = lightPaper ? shade(look.paper, 0.92) : shade(look.paper, 1.13)
	const spots = printSpots(shape.seed, x0, y0, x1, y1, bubbles)
	// the paper's colour at a point (it has a gentle light-to-dark gradient): the inside of the hollow marks
	const gA = shade(look.paper, 1.22); const gB = shade(look.paper, 0.82)
	const paperAt = (x, y) => { const dx = x1 - x0; const dy = y1 - y0; const t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy || 1))); return mix(gA, gB, t) }
	return (
		<g style={{ transformOrigin: `${c[0]}px ${c[1]}px`, transition: 'opacity .8s ease, transform .8s ease', opacity: revealed ? 0 : 1, transform: revealed ? `scale(1.35) rotate(${look.tilt}deg)` : 'none' }}>
			<defs>
				<clipPath id={`${id}-c`}><polygon points={pts} /></clipPath>
				<linearGradient id={`${id}-g`} gradientUnits="userSpaceOnUse" x1={x0} y1={y0} x2={x1} y2={y1}><stop offset="0" stopColor={shade(look.paper, 1.22)} /><stop offset="1" stopColor={shade(look.paper, 0.82)} /></linearGradient>
			</defs>
			<polygon points={pts} fill={`url(#${id}-g)`} style={{ filter: 'drop-shadow(0 0.6px 0.9px rgba(0,0,0,.55))' }} />
			<g clipPath={`url(#${id}-c)`}>
				{spots.map((o, i) => bubbles
					? <g key={i}><circle cx={o.x} cy={o.y} r={o.rad} fill={ink2} /><QMark x={o.x} y={o.y - o.sz * 0.05} size={o.sz * 0.7} rot={o.rot * 0.5} color={ink} paper={ink2} /></g>
					: <QMark key={i} x={o.x} y={o.y} size={o.sz * 0.78} rot={o.rot} color={ink} hollow={o.hollow} paper={paperAt(o.x, o.y)} />)}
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
