// Christmas background music for the quiet moments of the show (transitions, waiting for answers).
// Tracks are listed in public/bgm/tracks.json (an array of file names in the same folder).
// Every track is measured when it is first played and its volume is levelled to the same quiet
// loudness, so any mix of files sits at one gentle background level. No tracks -> silence.

const TARGET_RMS = 0.045 // about -27 dBFS: clearly background
const FADE = 1.2

let state = null // { ctx, out, tracks, list, i, el, node, playing, want, sound }

function boot (base) {
	if (state || typeof window === 'undefined') return state
	const C = window.AudioContext || window.webkitAudioContext
	if (!C) return null
	const ctx = new C()
	const fade = ctx.createGain(); fade.gain.value = 0
	const comp = ctx.createDynamicsCompressor()
	fade.connect(comp); comp.connect(ctx.destination)
	state = { ctx, fade, base, list: null, order: [], i: -1, el: null, want: false, level: new Map(), loading: false }
	fetch(`${base}/tracks.json`).then((r) => (r.ok ? r.json() : [])).then((l) => {
		state.list = Array.isArray(l) ? l.filter((n) => typeof n === 'string') : []
		state.order = shuffle(state.list.map((_, k) => k))
		if (state.want) next(true)
	}).catch(() => { state.list = [] })
	return state
}
function shuffle (a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }

async function measure (url) {
	try {
		const buf = await (await fetch(url)).arrayBuffer()
		const dec = await state.ctx.decodeAudioData(buf)
		let sum = 0; let n = 0
		for (let c = 0; c < dec.numberOfChannels; c++) {
			const d = dec.getChannelData(c)
			for (let k = 0; k < d.length; k += 7) { sum += d[k] * d[k]; n++ }
		}
		const rms = Math.sqrt(sum / Math.max(1, n))
		return rms > 0.0005 ? Math.max(0.1, Math.min(4, TARGET_RMS / rms)) : 1
	} catch (e) { return 1 }
}

async function next (autoplay) {
	const s = state
	if (!s || !s.list || !s.list.length || s.loading) return
	s.loading = true
	s.i = (s.i + 1) % s.order.length
	const name = s.list[s.order[s.i]]
	const url = `${s.base}/${encodeURIComponent(name)}`
	if (!s.level.has(url)) s.level.set(url, await measure(url))
	const el = new Audio(url)
	el.crossOrigin = 'anonymous'
	const src = s.ctx.createMediaElementSource(el)
	const g = s.ctx.createGain(); g.gain.value = s.level.get(url)
	src.connect(g); g.connect(s.fade)
	el.addEventListener('ended', () => { try { src.disconnect() } catch (e) {} s.el = null; next(true) })
	s.el = el; s.loading = false
	if (autoplay && s.want) el.play().catch(() => {})
}

// Call whenever the screen changes. play = this moment should have music; sound = the show's sound switch;
// level = how loud, 1 normal (the game wheel uses less, so its ticks and fanfare come through).
export function bgm (play, sound, base = '', level = 1) {
	const s = boot(base)
	if (!s) return
	const want = Boolean(play && sound)
	s.want = want
	const t = s.ctx.currentTime
	s.fade.gain.cancelScheduledValues(t)
	s.fade.gain.setValueAtTime(s.fade.gain.value, t)
	if (want) {
		if (s.ctx.state === 'suspended') s.ctx.resume()
		s.fade.gain.linearRampToValueAtTime(level, t + FADE)
		if (s.el) s.el.play().catch(() => {})
		else if (s.list && s.list.length) next(true)
	} else {
		s.fade.gain.linearRampToValueAtTime(0, t + 0.6)
		const el = s.el
		setTimeout(() => { if (!s.want && el) el.pause() }, 700)
	}
}
