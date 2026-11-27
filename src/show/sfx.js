// Quiz-show sound effects, made in the browser with Web Audio (no sound files needed).
// sfx.sting() round intro · sfx.whoosh() transitions · sfx.reveal() answer · sfx.bells() sleigh bells
// sfx.drumroll(seconds) · sfx.tick() · sfx.pop() · sfx.correct() · sfx.fanfare()

let ctx = null
let master = null
const KEY = 'cq.sound'

export function soundOn () { try { return localStorage.getItem(KEY) !== '0' } catch (e) { return true } }
export function setSoundOn (v) { try { localStorage.setItem(KEY, v ? '1' : '0') } catch (e) {} }

function ac () {
	if (typeof window === 'undefined') return null
	if (!ctx) {
		const C = window.AudioContext || window.webkitAudioContext
		if (!C) return null
		ctx = new C()
		master = ctx.createGain()
		master.gain.value = 0.55
		const comp = ctx.createDynamicsCompressor()
		master.connect(comp); comp.connect(ctx.destination)
	}
	if (ctx.state === 'suspended') ctx.resume()
	return ctx
}

function noiseBuffer (c, secs = 1) {
	const b = c.createBuffer(1, c.sampleRate * secs, c.sampleRate)
	const d = b.getChannelData(0)
	for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
	return b
}

function tone (c, { f = 440, type = 'sine', t = 0, dur = 0.3, vol = 0.3, attack = 0.005, glide = null, filter = null, dest = master }) {
	const o = c.createOscillator(); const g = c.createGain()
	o.type = type; o.frequency.setValueAtTime(f, c.currentTime + t)
	if (glide) o.frequency.exponentialRampToValueAtTime(glide, c.currentTime + t + dur)
	g.gain.setValueAtTime(0.0001, c.currentTime + t)
	g.gain.exponentialRampToValueAtTime(vol, c.currentTime + t + attack)
	g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + t + dur)
	let node = o
	if (filter) { const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = filter; o.connect(fl); node = fl }
	node.connect(g); g.connect(dest)
	o.start(c.currentTime + t); o.stop(c.currentTime + t + dur + 0.05)
}

function noise (c, { t = 0, dur = 0.4, vol = 0.3, type = 'bandpass', from = 400, to = 4000, q = 1 }) {
	const s = c.createBufferSource(); s.buffer = noiseBuffer(c, dur + 0.1)
	const f = c.createBiquadFilter(); f.type = type; f.Q.value = q
	f.frequency.setValueAtTime(from, c.currentTime + t)
	f.frequency.exponentialRampToValueAtTime(to, c.currentTime + t + dur)
	const g = c.createGain()
	g.gain.setValueAtTime(0.0001, c.currentTime + t)
	g.gain.exponentialRampToValueAtTime(vol, c.currentTime + t + dur * 0.4)
	g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + t + dur)
	s.connect(f); f.connect(g); g.connect(master)
	s.start(c.currentTime + t); s.stop(c.currentTime + t + dur + 0.05)
}

const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12) // MIDI → Hz

function bell (c, n, t, vol = 0.12, dur = 1.2) {
	const f = NOTE(n)
	tone(c, { f, t, dur, vol, attack: 0.003 })
	tone(c, { f: f * 2.76, t, dur: dur * 0.4, vol: vol * 0.35, attack: 0.002 })
	tone(c, { f: f * 5.4, t, dur: dur * 0.2, vol: vol * 0.15, attack: 0.001 })
}

function run (fn) { if (!soundOn()) return; const c = ac(); if (c) fn(c) }

export const sfx = {
	unlock () { ac() },
	pop () { run((c) => tone(c, { f: 660, glide: 990, type: 'triangle', dur: 0.09, vol: 0.18 })) },
	tick () { run((c) => tone(c, { f: 1800, type: 'square', dur: 0.03, vol: 0.05 })) },
	whoosh () { run((c) => noise(c, { dur: 0.55, vol: 0.35, from: 300, to: 6000, q: 0.8 })) },
	swoosh () { run((c) => noise(c, { dur: 0.35, vol: 0.25, from: 5000, to: 500, q: 0.8 })) },
	bells () {
		run((c) => {
			for (let i = 0; i < 10; i++) noise(c, { t: i * 0.12 + (i % 2) * 0.02, dur: 0.12, vol: 0.18, type: 'highpass', from: 7000, to: 9000 })
		})
	},
	// Round intro: brass stab + sparkle bells + sleigh bells
	sting () {
		run((c) => {
			noise(c, { dur: 0.6, vol: 0.3, from: 200, to: 5000 })
			const chord = [55, 59, 62, 67]
			chord.forEach((n) => tone(c, { f: NOTE(n), type: 'sawtooth', t: 0.35, dur: 0.9, vol: 0.09, attack: 0.02, filter: 2400 }))
			chord.forEach((n) => tone(c, { f: NOTE(n + 12), type: 'sawtooth', t: 0.35, dur: 0.5, vol: 0.04, attack: 0.02, filter: 3000 }))
			tone(c, { f: NOTE(43), type: 'triangle', t: 0.35, dur: 0.9, vol: 0.25 })
			;[79, 83, 86, 91].forEach((n, i) => bell(c, n, 0.4 + i * 0.07, 0.07))
			for (let i = 0; i < 6; i++) noise(c, { t: 0.4 + i * 0.1, dur: 0.1, vol: 0.12, type: 'highpass', from: 7000, to: 9000 })
		})
	},
	// Answer reveal: rising "ta-daa!"
	reveal () {
		run((c) => {
			[[60, 64, 67], [65, 69, 72], [67, 71, 74, 79]].forEach((ch, k) => ch.forEach((n) => tone(c, { f: NOTE(n), type: 'sawtooth', t: k * 0.13, dur: k === 2 ? 0.9 : 0.14, vol: 0.06, attack: 0.01, filter: 3200 })))
			;[84, 88, 91].forEach((n, i) => bell(c, n, 0.3 + i * 0.06, 0.06))
		})
	},
	correct () { run((c) => [72, 76, 79, 84].forEach((n, i) => bell(c, n, i * 0.08, 0.1, 0.8))) },
	fanfare () {
		run((c) => {
			const seq = [[67, 0], [67, 0.15], [67, 0.3], [72, 0.45]]
			seq.forEach(([n, t]) => [0, 4, 7].forEach((d) => tone(c, { f: NOTE(n + d), type: 'sawtooth', t, dur: n === 72 ? 1.2 : 0.13, vol: 0.06, filter: 3000 })))
			;[84, 88, 91, 96].forEach((n, i) => bell(c, n, 0.5 + i * 0.08, 0.08))
		})
	},
	// Snare roll that builds; returns a stop() function
	drumroll (secs = 2.5) {
		if (!soundOn()) return () => {}
		const c = ac(); if (!c) return () => {}
		const g = c.createGain(); g.gain.value = 0.0001; g.connect(master)
		g.gain.exponentialRampToValueAtTime(0.35, c.currentTime + secs)
		const hits = Math.floor(secs * 22)
		for (let i = 0; i < hits; i++) {
			const s = c.createBufferSource(); s.buffer = noiseBuffer(c, 0.06)
			const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2500; f.Q.value = 0.7
			const e = c.createGain(); const t = c.currentTime + i / 22
			e.gain.setValueAtTime(0.9, t); e.gain.exponentialRampToValueAtTime(0.01, t + 0.05)
			s.connect(f); f.connect(e); e.connect(g); s.start(t); s.stop(t + 0.06)
		}
		return () => { try { g.gain.cancelScheduledValues(c.currentTime); g.gain.setValueAtTime(0.0001, c.currentTime) } catch (e) {} }
	},
	cymbal () { run((c) => noise(c, { dur: 1.6, vol: 0.4, type: 'highpass', from: 6000, to: 7000 })) }
}
