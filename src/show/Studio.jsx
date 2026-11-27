import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react'
import { withBasePath as bp } from '@/helpers/basePath'

const BOKEH = Array.from({ length: 14 }, (_, i) => {
	const r = (n) => ((i * 9301 + n * 49297) % 233280) / 233280
	const cols = ['rgba(255,207,74,.55)', 'rgba(255,90,110,.45)', 'rgba(120,170,255,.45)', 'rgba(80,220,150,.4)']
	const s = 4 + r(3) * 9
	return { left: `${r(1) * 100}%`, top: `${15 + r(2) * 70}%`, w: `${s}vmin`, c: cols[i % 4], d: `${-r(4) * 14}s` }
})

// Gently falling snow on a canvas (cheap enough for a classroom laptop / TV stick).
function Snow ({ count = 90 }) {
	const ref = useRef(null)
	useEffect(() => {
		const cv = ref.current; const ctx = cv.getContext('2d')
		let W = 0; let H = 0; let raf = 0; let last = performance.now(); let wind = 0; let t = 0
		const flakes = []
		const resize = () => { const d = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0) }
		const mk = (f, top) => { const z = Math.random(); f.z = z; f.r = 0.8 + z * 2.6; f.vy = 16 + z * 40; f.x = Math.random() * W; f.y = top ? -8 : Math.random() * H; f.ph = Math.random() * 6; f.a = 0.35 + z * 0.55; return f }
		resize()
		for (let i = 0; i < count; i++) flakes.push(mk({}, false))
		const frame = (ts) => {
			const dt = Math.min(0.05, (ts - last) / 1000); last = ts; t += dt
			wind = Math.sin(t * 0.15) * 12
			ctx.clearRect(0, 0, W, H)
			ctx.fillStyle = '#fff'
			for (const f of flakes) {
				f.y += f.vy * dt; f.ph += dt; f.x += (wind * (0.4 + f.z)) * dt
				if (f.y > H + 6) mk(f, true)
				if (f.x > W + 10) f.x -= W + 20; else if (f.x < -10) f.x += W + 20
				ctx.globalAlpha = f.a
				ctx.beginPath(); ctx.arc(f.x + Math.sin(f.ph) * 10, f.y, f.r, 0, 6.3); ctx.fill()
			}
			raf = requestAnimationFrame(frame)
		}
		raf = requestAnimationFrame(frame)
		window.addEventListener('resize', resize)
		return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
	}, [count])
	return <canvas ref={ref} className="snowfx" aria-hidden="true" />
}

// The TV studio: the snowy town (いらすとや) far behind, sweeping lights, bokeh and snow.
export function Studio ({ snow = true }) {
	return (
		<div className="studio" aria-hidden="true">
			<div className="studio-bg" style={{ backgroundImage: `url(${bp('/img/bg-town.jpg')})` }} />
			<div className="studio-tint" />
			<div className="studio-beams"><i className="beam b1" /><i className="beam b2" /><i className="beam b3" /><i className="beam b4" /></div>
			{BOKEH.map((b, i) => <i key={i} className="bokeh" style={{ left: b.left, top: b.top, width: b.w, height: b.w, background: `radial-gradient(circle, ${b.c}, transparent 70%)`, animationDelay: b.d }} />)}
			<div className="studio-vig" />
			{snow && <Snow />}
			<div className="holly-top" style={{ backgroundImage: `url(${bp('/img/holly.webp')})` }} />
		</div>
	)
}

// Confetti cannon: ref.current.fire()
export const Confetti = forwardRef(function Confetti (_, ref) {
	const cv = useRef(null)
	const parts = useRef([])
	const raf = useRef(0)
	useImperativeHandle(ref, () => ({
		fire (n = 160) {
			const c = cv.current; if (!c) return
			const W = c.clientWidth; const H = c.clientHeight
			const cols = ['#ffcf4a', '#e0283f', '#1fa463', '#ffffff', '#5aa9ff', '#ff8fb1']
			for (let i = 0; i < n; i++) {
				const side = i % 2
				parts.current.push({ x: side ? W + 10 : -10, y: H * (0.55 + Math.random() * 0.3), vx: (side ? -1 : 1) * (300 + Math.random() * 600), vy: -(500 + Math.random() * 700), s: 6 + Math.random() * 8, c: cols[i % cols.length], r: Math.random() * 6, vr: (Math.random() - 0.5) * 14, life: 3.5 + Math.random() })
			}
			if (!raf.current) loop()
		}
	}))
	const loop = () => {
		const c = cv.current; if (!c) return
		const d = Math.min(2, window.devicePixelRatio || 1)
		if (c.width !== c.clientWidth * d) { c.width = c.clientWidth * d; c.height = c.clientHeight * d }
		const ctx = c.getContext('2d'); ctx.setTransform(d, 0, 0, d, 0, 0)
		let last = performance.now()
		const step = (ts) => {
			const dt = Math.min(0.04, (ts - last) / 1000); last = ts
			ctx.clearRect(0, 0, c.width, c.height)
			parts.current = parts.current.filter((p) => (p.life -= dt) > 0)
			for (const p of parts.current) {
				p.vy += 900 * dt; p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt
				ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.min(1, p.life)
				ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore()
			}
			if (parts.current.length) raf.current = requestAnimationFrame(step)
			else { raf.current = 0; ctx.clearRect(0, 0, c.width, c.height) }
		}
		raf.current = requestAnimationFrame(step)
	}
	useEffect(() => () => cancelAnimationFrame(raf.current), [])
	return <canvas ref={cv} aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 40 }} />
})
