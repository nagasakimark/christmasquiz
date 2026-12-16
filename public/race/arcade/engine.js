// Shared engine for the arcade games: bright glossy look, bouncy beans, ragdolls, camera framing, HUD and results.
// Every game decides its finishing order first (weighted to keep things fair), then acts it out.
import * as THREE from 'three'
import { RoundedBoxGeometry } from './RoundedBoxGeometry.js'
import { mergeGeometries } from './BufferGeometryUtils.js'
import { RoomEnvironment } from './RoomEnvironment.js'
import { DUDE } from './beandude.js'
export { THREE }
// Christmas versions of the games set this (game.xmas): characters wear Christmas jumpers and the confetti turns festive
export const XMAS = { on: false }

// ---------- little helpers ----------
export const rand = (a = 1, b = 0) => Math.min(a, b) + Math.random() * Math.abs(b - a)
export const pick = (a) => a[Math.floor(Math.random() * a.length)]
export const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
export const lerp = (a, b, t) => a + (b - a) * t
export const smooth = (t) => t * t * (3 - 2 * t)
export const easeOut = (t) => 1 - (1 - t) * (1 - t)
export const easeIn = (t) => t * t
export const easeOutBack = (t) => { const c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2) }
export const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
const css = (c) => '#' + new THREE.Color(c).getHexString()
export const shade = (c, k) => { const col = new THREE.Color(c); return k > 0 ? col.lerp(new THREE.Color('#fff'), k) : col.multiplyScalar(1 + k) }
// bright, saturated props palette
export const PAL = ['#ff4d6d', '#ff9f1c', '#ffd23f', '#4cd964', '#1fd1c1', '#3a8bff', '#9b5cff', '#ff6fc4', '#a6e22e', '#19c3ff']

// ---------- teams ----------
const DEFAULT = [['Red', '#e0283f'], ['Blue', '#2b6fd6'], ['Green', '#1fa463'], ['Orange', '#f08a00'], ['Purple', '#8e3bd1'], ['Yellow', '#e6b400'], ['Pink', '#e83fb0'], ['Light Blue', '#12b5d6'], ['Brown', '#8a5a3c'], ['Gray', '#5f6f86']]
const teamIndex = (id) => (Number(id) + 9) % 10
export function readTeams () {
	const q = new URLSearchParams(location.search)
	let session = null; let ids = null; let luck = {}
	try {
		session = JSON.parse(localStorage.getItem('sceneItSession') || 'null')
		ids = JSON.parse(localStorage.getItem('sceneItTeamNames') || 'null')
		luck = JSON.parse(localStorage.getItem('cqRaceLuck') || '{}') || {}
	} catch (e) {}
	TEST = false
	if (q.get('n') || !session || !ids?.length) { // standalone test: hats are kept in this browser
		TEST = true; const n = clamp(Number(q.get('n') || 6), 2, 10); let th = {}; try { th = JSON.parse(localStorage.getItem('arcadeTestHats') || '{}') } catch (e) {}
		session = { teams: DEFAULT.slice(0, n).map(([nm, c], i) => ({ name: `Team ${nm}`, color: c, hat: th[String((i + 1) % 10)] || null })) }
		ids = session.teams.map((_, i) => String((i + 1) % 10)); luck = {}
	}
	OWNED = new Set(session.teams.map((t) => t.hat).filter(Boolean))
	return ids.map((id) => {
		const t = session.teams[teamIndex(id)] || { name: `Team ${id}`, color: '#888' }
		return { id, name: t.name.replace(/^Team\s+/i, ''), full: t.name, color: t.color, hat: HAT_NAMES[t.hat] ? t.hat : null, weight: Number(luck[id]) || 1 }
	})
}
let TEST = false; let OWNED = new Set()
// team names for the Japanese messages: colour names in hiragana/katakana, anything else as typed
const JCOL = { red: 'あか', blue: 'あお', green: 'みどり', yellow: 'きいろ', orange: 'オレンジ', purple: 'むらさき', pink: 'ピンク', brown: 'ちゃいろ', gray: 'はいいろ', grey: 'はいいろ', 'light blue': 'みずいろ', white: 'しろ', black: 'くろ', gold: 'きんいろ', silver: 'ぎんいろ' }
export function jn (team) { const k = String(team.name || '').trim().toLowerCase(); return JCOL[k] ? `${JCOL[k]}チーム` : team.name }
// hats are prizes: the first time a team wins a game, it unlocks one
export const HAT_JA = { santa: 'サンタぼうし 🎅', party: 'パーティーぼうし 🎉', crown: 'おうかん 👑', beanie: 'ニットぼう 🧶', top: 'シルクハット 🎩', bow: 'おおきな リボン 🎀', cap: 'キャップ 🧢', antlers: 'トナカイの ツノ 🦌', propeller: 'プロペラぼうし 🚁', flower: 'おはな 🌸', wizard: 'まほうつかいの ぼうし 🧙', cowboy: 'カウボーイハット 🤠', chef: 'コックさんの ぼうし 👨‍🍳', halo: 'てんしの わ 😇' }
export const HAT_NAMES = { santa: 'Santa Hat 🎅', party: 'Party Hat 🎉', crown: 'Crown 👑', beanie: 'Bobble Hat 🧶', top: 'Top Hat 🎩', bow: 'Big Bow 🎀', cap: 'Cap 🧢', antlers: 'Reindeer Antlers 🦌', propeller: 'Propeller Hat 🚁', flower: 'Flower 🌸', wizard: 'Wizard Hat 🧙', cowboy: 'Cowboy Hat 🤠', chef: 'Chef Hat 👨‍🍳', halo: 'Halo 😇' }
// finishing order, winner first: a weighted draw without replacement
export function drawOrder (teams) {
	const left = [...teams]; const out = []
	while (left.length) {
		const total = left.reduce((s, t) => s + t.weight, 0)
		let r = Math.random() * total; let k = 0
		while (k < left.length - 1 && (r -= left[k].weight) > 0) k++
		out.push(left.splice(k, 1)[0])
	}
	return out
}


// ---------- sounds (made on the fly, kept quiet to sit under the music) ----------
let ac = null; let master = null
const audio = () => {
	if (!ac) {
		try { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = Number(new URLSearchParams(location.search).get('vol') || 0.22); master.connect(ac.destination) } catch (e) { return null }
	}
	if (ac.state === 'suspended') ac.resume()
	return ac
}
function tone (f, dur, { type = 'sine', vol = 0.5, to = null, delay = 0, attack = 0.005 } = {}) {
	const a = audio(); if (!a) return
	const t0 = a.currentTime + delay; const o = a.createOscillator(); const g = a.createGain()
	o.type = type; o.frequency.setValueAtTime(f, t0); if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + dur)
	g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + attack); g.gain.exponentialRampToValueAtTime(0.001, t0 + dur)
	o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.05)
}
let noiseBuf = null
function noise (dur, { vol = 0.5, freq = 1000, to = null, q = 1, type = 'bandpass', delay = 0 } = {}) {
	const a = audio(); if (!a) return
	if (!noiseBuf) { noiseBuf = a.createBuffer(1, a.sampleRate, a.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 }
	const t0 = a.currentTime + delay; const s = a.createBufferSource(); s.buffer = noiseBuf; s.loop = true
	const f = a.createBiquadFilter(); f.type = type; f.Q.value = q; f.frequency.setValueAtTime(freq, t0); if (to) f.frequency.exponentialRampToValueAtTime(to, t0 + dur)
	const g = a.createGain(); g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + dur)
	s.connect(f); f.connect(g); g.connect(master); s.start(t0); s.stop(t0 + dur + 0.05)
}
let lastStep = 0
export const sfx = {
	pop: () => { tone(500 + Math.random() * 300, 0.12, { to: 1400, vol: 0.4 }) },
	boing: () => { tone(180, 0.35, { type: 'triangle', to: 520, vol: 0.45 }) },
	hop: () => { tone(320 + Math.random() * 80, 0.12, { type: 'triangle', to: 700, vol: 0.25 }) },
	step: () => { const n = performance.now(); if (n - lastStep < 70) return; lastStep = n; tone(140 + Math.random() * 60, 0.06, { type: 'triangle', vol: 0.18 }) },
	bonk: () => { tone(220, 0.18, { type: 'square', to: 90, vol: 0.25 }); noise(0.08, { freq: 900, vol: 0.4 }) },
	swat: () => { noise(0.25, { freq: 600, to: 3000, vol: 0.6 }); tone(160, 0.2, { type: 'triangle', to: 60, vol: 0.4, delay: 0.08 }) },
	whoosh: () => noise(0.45, { freq: 400, to: 2500, q: 2, vol: 0.45 }),
	splash: () => { noise(0.5, { freq: 1800, to: 300, type: 'lowpass', vol: 0.6 }); tone(700, 0.15, { to: 250, vol: 0.2 }) },
	crack: () => { noise(0.18, { freq: 2500, q: 0.7, vol: 0.7 }); tone(90, 0.25, { type: 'square', vol: 0.2 }) },
	thud: () => { tone(110, 0.3, { type: 'sine', to: 45, vol: 0.7 }); noise(0.12, { freq: 300, type: 'lowpass', vol: 0.4 }) },
	ding: () => { tone(1318, 0.5, { vol: 0.3 }); tone(1760, 0.6, { vol: 0.2, delay: 0.06 }) },
	beep: () => tone(660, 0.18, { type: 'square', vol: 0.18 }),
	go: () => { tone(990, 0.45, { type: 'square', vol: 0.2 }); tone(1320, 0.45, { type: 'square', vol: 0.12 }) },
	fall: () => tone(900, 0.7, { type: 'sine', to: 150, vol: 0.3 }),
	zap: () => { tone(1200, 0.25, { type: 'sawtooth', to: 200, vol: 0.15 }) },
	sizzle: () => noise(0.6, { freq: 4000, type: 'highpass', vol: 0.25 }),
	oink: () => { tone(300, 0.16, { type: 'square', to: 180, vol: 0.12 }); tone(280, 0.16, { type: 'square', to: 170, vol: 0.12, delay: 0.18 }) },
	quack: () => { tone(500, 0.12, { type: 'sawtooth', to: 380, vol: 0.12 }); tone(480, 0.12, { type: 'sawtooth', to: 360, vol: 0.1, delay: 0.14 }) },
	ribbit: () => { tone(240, 0.08, { type: 'square', vol: 0.12 }); tone(200, 0.1, { type: 'square', vol: 0.12, delay: 0.1 }) },
	horn: () => { tone(330, 0.5, { type: 'sawtooth', vol: 0.12 }); tone(415, 0.5, { type: 'sawtooth', vol: 0.1 }) },
	roar: () => { noise(1, { freq: 220, to: 120, q: 3, vol: 0.8 }); tone(90, 0.9, { type: 'sawtooth', to: 60, vol: 0.15 }) },
	meow: () => { tone(700, 0.35, { type: 'sawtooth', to: 500, vol: 0.08 }); tone(900, 0.2, { type: 'sine', to: 600, vol: 0.12 }) },
	snore: () => noise(0.9, { freq: 300, to: 500, q: 4, vol: 0.35 }),
	alarm: () => { [0, 0.18, 0.36].forEach((d) => tone(880, 0.12, { type: 'square', vol: 0.14, delay: d })) },
	rocket: () => noise(1.2, { freq: 200, to: 900, type: 'lowpass', vol: 0.5 }),
	claw: () => tone(260, 0.6, { type: 'sawtooth', to: 300, vol: 0.05 }),
	cheer: () => { noise(1.6, { freq: 1500, q: 0.4, vol: 0.25 }); [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, { type: 'triangle', vol: 0.22, delay: i * 0.11 })) },
	fanfare: () => { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i === 5 ? 0.8 : 0.2, { type: 'square', vol: 0.12, delay: i * 0.13 })) }
}

sfx.coin = () => { tone(988, 0.08, { type: 'square', vol: 0.12 }); tone(1319, 0.3, { type: 'square', vol: 0.12, delay: 0.08 }) }
sfx.boom = () => { noise(0.8, { freq: 400, to: 60, type: 'lowpass', vol: 0.9 }); tone(70, 0.6, { type: 'sine', to: 35, vol: 0.6 }) }
sfx.splat = () => { noise(0.25, { freq: 900, to: 200, type: 'lowpass', vol: 0.7 }); tone(180, 0.15, { type: 'triangle', to: 70, vol: 0.3 }) }
sfx.hoof = () => { noise(0.05, { freq: 1100, to: 350, type: 'lowpass', vol: 0.25 }) }
sfx.rooster = () => { tone(600, 0.15, { type: 'sawtooth', to: 900, vol: 0.06 }); tone(900, 0.45, { type: 'sawtooth', to: 700, vol: 0.06, delay: 0.16 }) }
sfx.purr = () => { for (let i = 0; i < 12; i++) noise(0.07, { freq: 300, to: 140, type: 'lowpass', vol: 0.25, delay: i * 0.085 }) }
// Christmas sounds
sfx.jingle = () => { for (let i = 0; i < 4; i++) { const f = [2637, 3136, 2793, 3520][i]; tone(f, 0.18, { type: 'triangle', vol: 0.07, delay: i * 0.06 + Math.random() * 0.02 }); tone(f * 1.5, 0.1, { type: 'sine', vol: 0.03, delay: i * 0.06 }) } noise(0.12, { freq: 7000, type: 'highpass', vol: 0.06 }) }
sfx.chime = () => { [1568, 1976, 2349, 3136].forEach((f, i) => tone(f, 0.5, { type: 'sine', vol: 0.1, delay: i * 0.09 })) }
sfx.bang = () => { noise(0.35, { freq: 2500, to: 300, type: 'lowpass', vol: 1 }); tone(140, 0.25, { type: 'square', to: 50, vol: 0.25 }) }
sfx.hoho = () => { [0, 0.32, 0.64].forEach((d) => { tone(150, 0.26, { type: 'sawtooth', to: 120, vol: 0.09, delay: d }); noise(0.2, { freq: 500, type: 'lowpass', vol: 0.12, delay: d }) }) }
sfx.icecrack = () => { for (let i = 0; i < 5; i++) noise(0.04, { freq: 3000 + i * 600, type: 'bandpass', q: 3, vol: 0.4, delay: i * 0.035 }); tone(1200, 0.2, { type: 'triangle', to: 300, vol: 0.08 }) }
sfx.chug = () => { noise(0.16, { freq: 700, to: 180, type: 'lowpass', vol: 0.22 }) }
sfx.whistle = () => { tone(880, 0.9, { type: 'sine', vol: 0.12 }); tone(1110, 0.9, { type: 'sine', vol: 0.1 }); tone(1320, 0.9, { type: 'triangle', vol: 0.05 }) }
sfx.tick = (k = 0) => tone(450 + k * 90, 0.07, { type: 'triangle', vol: 0.12 })
export function sfxVolume (v) { if (master) master.gain.value = v }

// ---------- materials & shapes (glossy candy plastic) ----------
const mats = new Map()
export function mat (c, o = {}) {
	const key = css(c) + JSON.stringify(o)
	if (!mats.has(key)) mats.set(key, new THREE.MeshStandardMaterial({ color: new THREE.Color(c), roughness: 0.45, metalness: 0, ...o }))
	return mats.get(key)
}
export function glow (c) { const key = 'g' + css(c); if (!mats.has(key)) mats.set(key, new THREE.MeshBasicMaterial({ color: new THREE.Color(c) })); return mats.get(key) }
const geos = new Map()
export const geo = (key, make) => { if (!geos.has(key)) geos.set(key, make()); return geos.get(key) }
function mesh (g, c, x, y, z, parent) { const m = new THREE.Mesh(g, typeof c === 'object' && c.isMaterial ? c : mat(c)); m.castShadow = m.receiveShadow = true; m.position.set(x, y, z); if (parent) parent.add(m); return m }
export function sph (r, c, x = 0, y = 0, z = 0, p) { const m = mesh(geo('s' + (r > 1 ? 'L' : ''), () => new THREE.SphereGeometry(1, r > 1 ? 32 : 18, r > 1 ? 20 : 12)), c, x, y, z, p); m.scale.setScalar(r); return m }
export function box (w, h, d, c, x = 0, y = 0, z = 0, p, round = 0.12) {
	const r = Math.min(round, w / 2.2, h / 2.2, d / 2.2)
	const g = r > 0.005 ? geo(`rb${w},${h},${d},${r}`, () => new RoundedBoxGeometry(w, h, d, 2, r)) : geo(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d))
	return mesh(g, c, x, y, z, p)
}
export const cyl = (rt, rb, h, c, x = 0, y = 0, z = 0, p, seg = 24) => mesh(geo(`c${rt},${rb},${h},${seg}`, () => new THREE.CylinderGeometry(rt, rb, h, seg)), c, x, y, z, p)
export const cone = (r, h, c, x = 0, y = 0, z = 0, p, seg = 18) => mesh(geo(`n${r},${h},${seg}`, () => new THREE.ConeGeometry(r, h, seg)), c, x, y, z, p)
export const capsule = (r, len, c, x = 0, y = 0, z = 0, p) => mesh(geo(`p${r},${len}`, () => new THREE.CapsuleGeometry(r, len, 6, 16)), c, x, y, z, p)
export const torus = (r, t, c, x = 0, y = 0, z = 0, p, arc = Math.PI * 2) => mesh(geo(`t${r},${t},${arc}`, () => new THREE.TorusGeometry(r, t, 10, 36, arc)), c, x, y, z, p)
export function grp (x = 0, y = 0, z = 0, p) { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g }
export function flatDisc (r, c, x = 0, y = 0.02, z = 0, p) { const m = new THREE.Mesh(geo('disc', () => new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2)), mat(c)); m.scale.setScalar(r); m.position.set(x, y, z); m.receiveShadow = true; if (p) p.add(m); return m }
export function plane (w, d, c, x = 0, y = 0, z = 0, p) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), typeof c === 'object' && c.isMaterial ? c : mat(c, { roughness: 0.8 })); m.position.set(x, y, z); m.receiveShadow = true; if (p) p.add(m); return m }
export function canvasTex (w, h, draw) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t }
export function stripeTex (a, b, n = 8, vertical = false) { const t = canvasTex(256, 256, (x) => { for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? b : a; vertical ? x.fillRect(i * 256 / n, 0, 256 / n + 1, 256) : x.fillRect(0, i * 256 / n, 256, 256 / n + 1) } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t }
export function texMat (t, o = {}) { return new THREE.MeshStandardMaterial({ map: t, roughness: 0.55, ...o }) }

// Preserve shared vertices through both model and scenery merges. All inputs
// to mergeGeometries need the same indexing mode, including triangle soups.
function indexedCopy (source) {
	const g = new THREE.BufferGeometry().copy(source)
	if (!g.index) {
		const count = g.attributes.position.count
		const indices = count > 65535 ? new Uint32Array(count) : new Uint16Array(count)
		for (let i = 0; i < count; i++) indices[i] = i
		g.setIndex(new THREE.BufferAttribute(indices, 1))
	}
	return g
}

// merge the still parts of a model into one mesh (vertex colours), so a crowd draws quickly
const vcMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45 })
export function fuse (root, skip = []) {
	root.updateMatrixWorld(true); const inv = root.matrixWorld.clone().invert()
	const skipSet = new Set(skip.filter(Boolean)); const geos2 = []; const done = []
	root.traverse((m) => {
		if (!m.isMesh || m.children.length || m.isInstancedMesh || m.isSkinnedMesh || Array.isArray(m.material) || m.material.map || m.material.transparent || m.material.vertexColors || !m.material.isMeshStandardMaterial || m === root) return
		for (let p = m; p && p !== root; p = p.parent) if (skipSet.has(p)) return
		const g = indexedCopy(m.geometry)
		for (const k of Object.keys(g.attributes)) if (!['position', 'normal'].includes(k)) g.deleteAttribute(k)
		g.applyMatrix4(inv.clone().multiply(m.matrixWorld))
		const c = m.material.color; const n = g.attributes.position.count; const col = new Float32Array(n * 3)
		for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b }
		g.setAttribute('color', new THREE.BufferAttribute(col, 3)); geos2.push(g); done.push(m)
	})
	if (geos2.length < 2) return root
	done.forEach((m) => m.removeFromParent())
	const merged = mergeGeometries(geos2, false); geos2.forEach((g) => g.dispose())
	const m = new THREE.Mesh(merged, vcMat); m.castShadow = m.receiveShadow = true; root.add(m); return root
}

// ---------- characters ----------
export const LEG = '#33265f'
// bright hat colours (no white or navy, so a hat never looks plain): the one that stands out most from the team colour
const HAT_COLORS = ['#ffd23f', '#ff4d6d', '#4cd964', '#3a8bff', '#9b5cff', '#ff9f1c', '#1fd1c1', '#ff6fd0']
const cdist = (a, b) => (a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2
export function hatColor (team, k = 0) { const tc = new THREE.Color(team.color); const list = HAT_COLORS.map((c) => new THREE.Color(c)).sort((a, b) => cdist(b, tc) - cdist(a, tc)); return '#' + list[k % 3].getHexString() }
// Hats are made to fit the Bean Dude's head. The hat's origin is the hat slot (just under the top of the head);
// in hat units the head's widest ring that a hat sits on is at y = HB, centred a little back (HZ), radius HR,
// a little narrower front to back (HS). Hats that go round the head wrap that ring, so they sit down on it
// instead of perching on top, and look right from the front, the side and above.
const HB = -0.17; const HZ = -0.085; const HR = 0.5; const HS = 0.9
// the head's ring at a given height above HB (for hats that sit higher up)
const headR = (y) => HR * Math.sqrt(Math.max(0, 1 - ((y - HB) / 0.27) ** 2))
// a cap that hugs the top of the head
function shell (g, c, grow = 1) { const m = sph(1, c, 0, HB, HZ, g); m.scale.set(HR * 1.04 * grow, 0.3 * grow, HR * HS * 1.04 * grow); return m }
// a flat ring round the head (cuff, band, fur trim)
function ring (g, c, y, r, t) { const m = torus(r, t, c, 0, y, HZ, g); m.rotation.x = Math.PI / 2; m.scale.y = HS; return m }
// a flat disc brim, oval like the head
function brim (g, c, y, rx, rz, h = 0.035) { const m = cyl(1, 1, h, c, 0, y, HZ, g, 40); m.scale.set(rx, 1, rz); return m }
function star5 (g, c, r, x, y, z) { const sh = new THREE.Shape(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * 0.45 : r; const a = k / 10 * Math.PI * 2 + Math.PI / 2; sh[k ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr) } const m = mesh(geo(`star${r}`, () => new THREE.ExtrudeGeometry(sh, { depth: r * 0.35, bevelEnabled: false }).translate(0, 0, -r * 0.17)), c, x, y, z, g); return m }
// a cone that curves over as it goes up (a floppy Santa or wizard hat): radius r0 at the bottom to r1 at the top,
// height h, turning through `bend` radians towards -z by the tip
function bentCone (r0, r1, h, bend, c, x, y, z, p) {
	const gm = geo(`bent${r0},${r1},${h},${bend}`, () => {
		const ge = new THREE.CylinderGeometry(1, 1, 1, 28, 14); const pos = ge.attributes.position
		for (let i = 0; i < pos.count; i++) {
			const t = pos.getY(i) + 0.5; const r = r0 + (r1 - r0) * t; const th = bend * t
			const cy = bend ? h * Math.sin(th) / bend : h * t; const cz = bend ? -h * (1 - Math.cos(th)) / bend : 0
			const px = pos.getX(i) * r; const pz = pos.getZ(i) * r
			pos.setXYZ(i, px, cy + pz * Math.sin(th), cz + pz * Math.cos(th))
		}
		ge.computeVertexNormals(); return ge
	})
	return mesh(gm, c, x, y, z, p)
}
export function hat (kind, team, k = 0) {
	const c = hatColor(team, k); const c2 = hatColor(team, k + 1); const g = new THREE.Group()
	if (kind === 'santa') {
		// fur trim round the head, a soft red hat that flops over to the back, a pompom on the end
		ring(g, '#ffffff', HB + 0.02, HR * 0.98, 0.1)
		const hb = grp(0, HB + 0.04, HZ, g); hb.scale.z = HS; hb.rotation.z = -0.12
		const L = 0.85; const BEND = 1.75; bentCone(HR * 0.97, 0.05, L, BEND, '#e3263a', 0, 0, 0, hb)
		sph(0.13, '#ffffff', 0, L * Math.sin(BEND) / BEND, -L * (1 - Math.cos(BEND)) / BEND, hb)
	} else if (kind === 'party') {
		// a striped cone on the crown, tipped a little, with a pompom and an elastic under the chin
		const p = grp(0.04, 0.02, HZ, g); p.rotation.z = -0.18; p.rotation.x = -0.12
		cone(0.25, 0.62, c, 0, 0.31, 0, p, 24)
		;[0.1, 0.27, 0.43].forEach((h) => { const rr = 0.25 * (1 - h / 0.62); const b = torus(rr + 0.004, 0.025, c2, 0, h, 0, p); b.rotation.x = Math.PI / 2 })
		sph(0.09, '#ffffff', 0, 0.64, 0, p); for (let i = 0; i < 3; i++) sph(0.03, '#ffffff', Math.sin(i * 2.1) * 0.05, 0.66 + Math.cos(i * 2.1) * 0.05, 0.05, p)
	} else if (kind === 'crown') {
		// a gold band resting round the top of the head, five points with jewels, red velvet inside
		const y0 = HB + 0.12; const r = headR(y0) + 0.025
		const band = cyl(r, r, 0.2, '#ffc928', 0, y0, HZ, g, 32); band.scale.z = HS
		sph(1, '#c8102e', 0, y0 + 0.02, HZ, g).scale.set(r * 0.95, 0.2, r * 0.95 * HS)
		for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const px = Math.sin(a) * r; const pz = HZ + Math.cos(a) * r * HS; cone(0.075, 0.2, '#ffc928', px, y0 + 0.2, pz, g, 8); sph(0.035, '#ffc928', px, y0 + 0.31, pz, g); sph(0.045, i % 2 ? '#ff4d6d' : '#3a8bff', Math.sin(a) * (r + 0.012), y0, HZ + Math.cos(a) * (r + 0.012) * HS, g) }
	} else if (kind === 'beanie') {
		// a knitted hat pulled down over the head: ribbed cuff, stripes, a big pompom
		const dome = sph(1, c, 0, HB - 0.02, HZ, g); dome.scale.set(HR * 1.05, 0.42, HR * HS * 1.05)
		ring(g, '#ffffff', HB + 0.2, headR(HB + 0.2) * 1.0 + 0.04 + 0.03, 0.035) // a white stripe round the middle
		const cuff = cyl(HR * 1.09, HR * 1.09, 0.17, c2, 0, HB + 0.02, HZ, g, 32); cuff.scale.z = HS
		for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const rb = box(0.035, 0.17, 0.03, c2, Math.sin(a) * HR * 1.1, HB + 0.02, HZ + Math.cos(a) * HR * 1.1 * HS, g, 0.012); rb.rotation.y = a }
		sph(0.16, '#ffffff', 0, HB + 0.42, HZ, g)
	} else if (kind === 'top') {
		// a tall black hat sitting on the crown (the head is narrower up there), with a coloured band
		const y0 = HB + 0.2; const r = 0.37
		brim(g, '#1f1840', y0, 0.58, 0.52, 0.04); const body = cyl(r, r * 0.95, 0.52, '#2a2150', 0, y0 + 0.28, HZ, g, 32); body.scale.z = HS
		const bd = cyl(r * 0.96 + 0.012, r * 0.96 + 0.012, 0.1, c, 0, y0 + 0.08, HZ, g, 32); bd.scale.z = HS
	} else if (kind === 'bow') {
		// a big bow clipped on the side of the head, following its curve
		const b = grp(0.26, HB + 0.23, HZ + 0.06, g); b.rotation.set(0, 0.3, -0.5); b.scale.setScalar(1.45)
		;[-1, 1].forEach((s) => { const l = sph(1, c, s * 0.17, 0, 0, b); l.scale.set(0.17, 0.12, 0.07); l.rotation.z = s * 0.25; const tl = box(0.07, 0.2, 0.03, c, s * 0.06, -0.16, 0.01, b, 0.015); tl.rotation.z = s * 0.35 })
		sph(0.075, c2, 0, 0, 0.02, b)
	} else if (kind === 'cap') {
		// a baseball cap: panels over the head, a curved peak at the front, a button on top
		shell(g, c, 1.03); ring(g, c, HB + 0.02, HR * 1.0, 0.035)
		const pk = sph(1, c2, 0, HB + 0.02, HZ + HR * HS * 0.98, g); pk.scale.set(0.36, 0.04, 0.3); pk.rotation.x = 0.18
		sph(0.05, c2, 0, HB + 0.31, HZ, g)
		for (let i = 0; i < 3; i++) { const l = torus(HR * 1.03, 0.008, c2, 0, HB, HZ, g, Math.PI); l.rotation.y = i / 3 * Math.PI; l.scale.set(1, 0.3 / (HR * 1.03), 1) }
	} else if (kind === 'antlers') {
		// a headband over the top of the head with two branching antlers and little bells
		const hb = torus(HR * 0.97, 0.03, '#5a3a24', 0, HB, HZ, g, Math.PI); hb.scale.y = 0.27 / (HR * 0.97); hb.rotation.y = Math.PI / 2 * 0
		;[-1, 1].forEach((s) => {
			const a = grp(s * 0.32, HB + 0.19, HZ, g); a.rotation.z = -s * 0.35
			cyl(0.035, 0.05, 0.42, '#8a5a2b', 0, 0.21, 0, a, 8); const t1 = cyl(0.025, 0.035, 0.2, '#8a5a2b', s * 0.07, 0.3, 0, a, 6); t1.rotation.z = -s * 0.8
			const t2 = cyl(0.02, 0.03, 0.16, '#8a5a2b', -s * 0.05, 0.36, 0, a, 6); t2.rotation.z = s * 0.6
			sph(0.045, '#ffd23f', s * 0.1, -0.02, 0.06, a)
		})
	} else if (kind === 'propeller') {
		// a beanie in two colours (alternating panels) with a little propeller on top
		for (let i = 0; i < 4; i++) { const m = mesh(geo('quarterDome', () => new THREE.SphereGeometry(1, 12, 8, 0, Math.PI / 2, 0, Math.PI / 2)), i % 2 ? c : c2, 0, HB, HZ, g); m.rotation.y = i * Math.PI / 2; m.scale.set(HR * 1.04, 0.3, HR * HS * 1.04) }
		ring(g, c, HB + 0.02, HR * 1.0, 0.04); const pk = sph(1, c2, 0, HB + 0.02, HZ + HR * HS * 0.98, g); pk.scale.set(0.24, 0.035, 0.2)
		cyl(0.025, 0.025, 0.12, '#444444', 0, HB + 0.34, HZ, g, 6); sph(0.04, '#ff4d6d', 0, HB + 0.4, HZ, g)
		const sp = grp(0, HB + 0.4, HZ, g); [0, 1].forEach((i) => { const bl = box(0.42, 0.03, 0.13, i ? '#ffd23f' : '#3a8bff', (i ? 1 : -1) * 0.21, 0, 0, sp, 0.012); bl.rotation.x = (i ? 1 : -1) * 0.3 }); g.userData.spin = sp
	} else if (kind === 'wizard') {
		// a wide floppy brim round the head and a tall cone with a bend near the tip, covered in stars
		const W = '#5b3cc4'; brim(g, W, HB + 0.02, 0.74, 0.68, 0.035)
		const wc = grp(0, HB + 0.03, HZ, g); wc.scale.z = HS; wc.rotation.y = Math.PI * 0.6; bentCone(HR * 0.98, 0.02, 0.95, 1.1, W, 0, 0, 0, wc)
		;[[0.2, 0.08, 0.3], [-0.18, 0.2, 0.26], [0.06, 0.38, 0.17]].forEach(([sx, sy, sz]) => star5(g, '#ffd23f', 0.1, sx, HB + sy, HZ + sz))
		ring(g, '#ffd23f', HB + 0.08, HR * 0.99, 0.03)
	} else if (kind === 'cowboy') {
		// a brim that curls up at the sides, a dented crown and a hat band
		const B = '#b5753a'; const y0 = HB + 0.04
		const bm = sph(1, B, 0, y0 + 0.01, HZ, g); bm.scale.set(0.82, 0.045, 0.72) // the brim, thicker in the middle
		;[-1, 1].forEach((s) => { const cu = sph(1, B, s * 0.66, y0 + 0.06, HZ, g); cu.scale.set(0.16, 0.05, 0.42); cu.rotation.z = s * 0.7 }) // curled up at the sides
		const cr = cyl(0.42, HR * 1.0, 0.36, B, 0, y0 + 0.18, HZ, g, 28); cr.scale.z = HS
		const top = sph(1, B, 0, y0 + 0.36, HZ, g); top.scale.set(0.42, 0.1, 0.42 * HS); box(0.08, 0.06, 0.5, '#8f5527', 0, y0 + 0.43, HZ, g, 0.02)
		const bd = cyl(HR * 0.97 + 0.01, HR * 0.99 + 0.012, 0.07, '#5a2f17', 0, y0 + 0.06, HZ, g, 28); bd.scale.z = HS
	} else if (kind === 'chef') {
		// a tall pleated band round the head with a big puffy top
		const W = '#fbfbf6'; const bd = cyl(HR * 1.02, HR * 1.0, 0.32, W, 0, HB + 0.14, HZ, g, 32); bd.scale.z = HS
		for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const pl = box(0.03, 0.3, 0.02, '#ecebe2', Math.sin(a) * HR * 1.02, HB + 0.14, HZ + Math.cos(a) * HR * 1.02 * HS, g, 0.01); pl.rotation.y = a }
		;[[0, 0.42, 0, 0.3], [-0.22, 0.38, 0.05, 0.24], [0.22, 0.38, 0.05, 0.24], [0, 0.38, -0.22, 0.24], [0, 0.36, 0.22, 0.22]].forEach(([x, y, z, r]) => sph(r, W, x, HB + y, HZ + z, g))
	} else if (kind === 'halo') {
		const r = torus(0.32, 0.055, '#ffd23f', 0, 0.38, HZ, g); r.rotation.x = Math.PI / 2 - 0.15; r.material = new THREE.MeshStandardMaterial({ color: '#ffd23f', emissive: '#ffb703', emissiveIntensity: 0.6 })
	} else if (kind === 'oldsanta') { // the big Santa hats worn by the cat, the bear and Santa himself
		const h = cone(0.36, 0.62, '#e8293b', 0.04, 0.33, 0, g); h.rotation.z = -0.3; cyl(0.38, 0.38, 0.14, '#ffffff', 0, 0.02, 0, g); sph(0.1, '#fff', 0.2, 0.62, 0, g)
	} else {
		// a flower clipped on the side of the head
		const f = grp(-0.27, HB + 0.22, HZ + 0.08, g); f.rotation.set(0, -0.4, 0.5); f.scale.setScalar(1.6)
		for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const pt = sph(1, c, Math.sin(a) * 0.11, Math.cos(a) * 0.11, 0, f); pt.scale.set(0.085, 0.085, 0.035) }
		sph(0.065, '#ffd23f', 0, 0, 0.03, f); [-1, 1].forEach((s) => { const lf = sph(1, '#4cd964', s * 0.15, -0.14, -0.01, f); lf.scale.set(0.09, 0.04, 0.02); lf.rotation.z = s * 0.6 })
	}
	fuse(g, [g.userData.spin])
	return g
}
function eye (p, x, y, z, s = 1) {
	const e = grp(x, y, z, p); const w = sph(0.17, '#ffffff', 0, 0, 0, e); w.castShadow = false
	sph(0.095, '#1b1b2a', 0, 0, 0.11, e); sph(0.035, '#ffffff', 0.04, 0.04, 0.19, e)
	e.scale.setScalar(s); fuse(e); e.userData.s = s; return e
}
export { eye }
// limb that swings from its top
function limb (p, x, y, z, len, c, r = 0.13) { const g = grp(x, y, z, p); capsule(r, len, c, 0, -len / 2, 0, g); return g }
export { limb }
// Mark's Bean Dude, built from the parts in beandude.js (decoded once, shared by every character)
const b64 = (str, T) => { const bin = atob(str); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new T(u.buffer) }
function dudeGeo (k) {
	return geo('dude:' + k, () => {
		const d = DUDE[k]; const g = new THREE.BufferGeometry()
		const p = b64(d.p, Int16Array); const pos = new Float32Array(p.length); for (let i = 0; i < p.length; i++) pos[i] = p[i] / 4096
		const n = b64(d.n, Int8Array); const nor = new Float32Array(n.length); for (let i = 0; i < n.length; i++) nor[i] = n[i] / 127
		g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setIndex(new THREE.BufferAttribute(b64(d.i, Uint16Array), 1))
		if (d.si) {
			const si = Uint16Array.from(b64(d.si, Uint8Array)); const sw = Float32Array.from(b64(d.sw, Uint8Array), (x) => x / 255)
			// the jelly bend: from the hips up, the body's weight moves over to the upper-body bone (bone 7), all of it by the
			// chest, so the head and shoulders sway while the feet stay put
			for (let v = 0; v < si.length / 4; v++) {
				const y = pos[v * 3 + 1]; const f = THREE.MathUtils.smoothstep(y, UPPER_Y, 1.05); if (f <= 0) continue
				let r = -1; let free = -1; for (let q = 0; q < 4; q++) { if (si[v * 4 + q] === 0 && sw[v * 4 + q] > 0) r = q; else if (sw[v * 4 + q] === 0 && free < 0) free = q }
				if (r < 0) continue
				if (f >= 1) si[v * 4 + r] = 7; else if (free >= 0) { si[v * 4 + free] = 7; sw[v * 4 + free] = sw[v * 4 + r] * f; sw[v * 4 + r] *= 1 - f }
			}
			g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4))
		}
		g.computeBoundingSphere(); return g
	})
}
const UPPER_Y = 0.42 // the upper-body bone's pivot (about the hips)
export const DUDE_FACE = '#fffbe6'; export const DUDE_EYE = '#2b1b26'
export const DUDE_TOP = 1.85 // top of the head
// an eye of the dude: a group at its centre (so it can blink)
function dudeJoint (p, k, c) { const [x, y, z] = DUDE[k].o; const g = grp(x, y, z, p); mesh(dudeGeo(k), c, 0, 0, 0, g); return g }
// The body, arms and legs are one skinned mesh (as in Mark's model), so nothing can come apart: the shoulders and hips
// are weighted between the body and the limb bones and stretch as the limbs swing.
// The animator turns each limb's `ctrl` (a plain object, like the old limb groups, measured from hanging straight down);
// bendLimbs() turns the bones to match. Each arm has a shoulder bone and an upper-arm bone that share the turn, which
// keeps the shoulder round instead of pinched.
const ARM_SHARE = [0.65, 0.35]
const HAND = 0.72 // from the upper-arm bone to the middle of the hand
function dudeSkin (body, color) {
	const B = DUDE.bones; const root = new THREE.Bone(); body.add(root); const bones = [root]; const chains = []
	const upper = new THREE.Bone(); upper.position.set(0, UPPER_Y, 0); body.add(upper) // bone 7: the upper body, for the jelly bend
	for (const k of ['armL', 'armR']) {
		const [p0, p1] = B[k]; const b0 = new THREE.Bone(); b0.position.set(p0[0], p0[1] - UPPER_Y, p0[2]); upper.add(b0)
		const b1 = new THREE.Bone(); b1.position.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]); b0.add(b1); bones.push(b0, b1)
		const hand = new THREE.Object3D(); hand.position.set(k === 'armL' ? -HAND : HAND, 0, 0); b1.add(hand)
		chains.push({ ctrl: new THREE.Object3D(), bones: [b0, b1], down: k === 'armL' ? Math.PI / 2 : -Math.PI / 2, hand })
	}
	for (const k of ['legL', 'legR']) { const b = new THREE.Bone(); b.position.set(...B[k]); body.add(b); bones.push(b); chains.push({ ctrl: new THREE.Object3D(), bones: [b], down: 0 }) }
	const m = new THREE.SkinnedMesh(dudeGeo('body'), XMAS.on ? jumperMat(color) : mat(color)); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; body.add(m)
	bones.push(upper); body.updateWorldMatrix(true, true); m.bind(new THREE.Skeleton(bones))
	chains.upper = upper; return chains
}
const _q = new THREE.Quaternion(); const _qz = new THREE.Quaternion(); const _zAxis = new THREE.Vector3(0, 0, 1)
// A Christmas jumper: the team colour with a white (or red, on light colours) zig-zag band, stripes and cuffs.
// Drawn in the shader from the body's own (rest pose) shape, so the pattern stays crisp and moves with the body.
function jumperMat (color) {
	const c = new THREE.Color(color); const light = c.r * 0.3 + c.g * 0.59 + c.b * 0.11 > 0.62
	const pc = new THREE.Color(light ? '#d92b3a' : '#ffffff'); const key = `jumper${css(color)}`
	if (mats.has(key)) return mats.get(key)
	const m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 })
	const v = (x) => x.toFixed(3)
	m.onBeforeCompile = (sh) => {
		sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vJ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvJ = position;')
		sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vJ;').replace('#include <color_fragment>', `#include <color_fragment>
		float a = atan(vJ.x, vJ.z) * 1.9099; float tri = abs(fract(a) - 0.5) * 2.0; float y = vJ.y; float ax = abs(vJ.x);
		float zig = 1.0 - smoothstep(0.024, 0.036, abs(y - (0.64 + tri * 0.13)));
		float band = max(1.0 - smoothstep(0.022, 0.034, abs(y - 0.535)), 1.0 - smoothstep(0.022, 0.034, abs(y - 0.905)));
		float dots = (1.0 - smoothstep(0.03, 0.045, length(vec2((fract(a + 0.5) - 0.5) * 0.33, y - 0.585)))) * step(ax, 0.6);
		float cuff = step(1.1, ax) * step(ax, 1.19);
		diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${v(pc.r)}, ${v(pc.g)}, ${v(pc.b)}), clamp(max(max(zig, band), max(dots, cuff)), 0.0, 1.0));`)
	}
	m.customProgramCacheKey = () => key
	mats.set(key, m); return m
}
export function bendLimbs (chains) {
	for (const ch of chains) {
		const r = ch.ctrl.rotation
		if (ch.bones.length === 1) { ch.bones[0].rotation.copy(r); ch.bones[0].scale.setScalar(ch.hide ? 0.01 : 1); continue }
		// the whole turn (the pose, after the arm comes down from the model's T-pose) as one rotation, shared between the bones
		_q.setFromEuler(r).multiply(_qz.setFromAxisAngle(_zAxis, ch.down)); ch.bones.forEach((b, i) => { b.quaternion.identity().slerp(_q, ARM_SHARE[i]) })
	}
}
// all the parts on `body`; returns the eyes, arms and legs for the animator (arms and legs are the bend controls).
// `arms` is the arms' resting pose [x, z] (left arm; the right one mirrors it). With legs: false the legs are tucked away.
export function dudeParts (body, color, { legs = true, arms: ap = [0, 0.45] } = {}) {
	const chains = dudeSkin(body, color); const up = chains.upper; mesh(dudeGeo('face'), DUDE_FACE, 0, -UPPER_Y, 0, up)
	const eyes = ['eyeL', 'eyeR'].map((k) => { const e = dudeJoint(up, k, DUDE_EYE); e.position.y -= UPPER_Y; e.userData.s = 1; return e })
	chains[0].ctrl.rotation.set(ap[0], 0, -ap[1]); chains[1].ctrl.rotation.set(ap[0], 0, ap[1])
	if (!legs) { chains[2].hide = chains[3].hide = true }
	bendLimbs(chains)
	const c = chains.map((ch) => ch.ctrl)
	return { eyes, arms: c.slice(0, 2), legs: legs ? c.slice(2) : [], chains, hands: [chains[0].hand, chains[1].hand], upper: up }
}
// a bean: root > body (bob, squash, lean). Faces +z. userData drives the animator.
export function bean (team, { hatKind = null, k = 0, scale = 1, legs = true } = {}) {
	const root = new THREE.Group(); const body = grp(0, 0, 0, root)
	const u = { team, name: team.name, color: team.color, body, legs: [], arms: [], eyes: [], mode: 'idle', seed: rand(9), kind: 'bean', wobX: 0, wobZ: 0 }
	const parts = dudeParts(body, team.color, { legs }); u.eyes = parts.eyes; u.arms = parts.arms; u.legs = parts.legs; u.chains = parts.chains; u.hands = parts.hands; u.upper = parts.upper
	const hk = hatKind || team.hat; const hy = DUDE_TOP - 0.07 - UPPER_Y; const hs = 0.9
	const h = hk ? hat(hk, team, k) : null; if (h) { h.position.y = hy; h.scale.setScalar(hs); u.upper.add(h) } u.hat = h; u.hatSlot = { p: u.upper, y: hy, s: hs }
	fuse(body, [...u.eyes, ...u.legs, ...u.arms, h, u.upper])
	root.scale.setScalar(scale); root.userData = u
	return root
}
// animate every character from its mode (called once a frame)
// Squash and jiggle: the body is on a soft spring. Speeding up, stopping, landing or being hit pushes on the
// spring (from how the character actually moves in the world), so the body leans, squashes and wobbles back,
// like a jelly bean. Games can also give it a kick: jiggle(c, strength, direction).
const _jp = new THREE.Vector3()
export function jiggle (c, k = 1, dir = null) {
	const j = c.userData.jig; if (!j) return
	if (dir) { const m = c.matrixWorld.elements; const yaw = Math.atan2(m[8], m[10]); const cs = Math.cos(yaw); const sn = Math.sin(yaw); j.vx -= (dir.x * cs - dir.z * sn) * 4 * k; j.vz -= (dir.x * sn + dir.z * cs) * 4 * k } else { j.vx += rand(-2, 2) * k; j.vz += rand(-2, 2) * k } // pushed one way, the body lags the other
	j.vy -= 2.2 * k
}
function jelly (c, t) {
	const u = c.userData; const b = u.body
	if (!b || u.rigid || u.kind === 'sled' || u.mode === 'rag') { if (u.upper) { u.upper.rotation.set(0, 0, 0); u.upper.scale.set(1, 1, 1) } return }
	const j = u.jig ||= { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, t, px: null }
	const dt = Math.min(0.05, t - j.t); j.t = t
	const m = c.matrixWorld.elements; _jp.set(m[12], m[13], m[14])
	if (dt <= 0) return apply(c, j)
	if (j.px === null || _jp.distanceToSquared(j.pv || _jp) > 9) { j.pv = _jp.clone(); j.px = 0; j.lv = v3(); return apply(c, j) } // first frame, or teleported
	const vel = _jp.clone().sub(j.pv).divideScalar(dt); j.pv.copy(_jp)
	const acc = vel.clone().sub(j.lv).divideScalar(dt); j.lv.lerp(vel, 0.6)
	if (acc.length() > 90) acc.setLength(90)
	// into the character's own frame (it can face any way)
	const yaw = Math.atan2(m[8], m[10]); const cs = Math.cos(yaw); const sn = Math.sin(yaw)
	const ax = acc.x * cs - acc.z * sn; const az = acc.x * sn + acc.z * cs
	const K = 170; const D = 7.5; const G = 0.012
	j.vx += (-K * j.x - D * j.vx - ax * G * 10) * dt; j.vz += (-K * j.z - D * j.vz - az * G * 10) * dt; j.vy += (-K * 1.3 * j.y - D * j.vy - acc.y * G * 6) * dt
	// running: a little squash on every footstep, and a sway from side to side
	if (u.mode === 'run' && u.kind === 'bean') { const ph = Math.sin((t + u.seed) * 13 * (u.pace || 1)); if (ph * (j.ls || 0) < 0) { j.vy -= 0.9; j.vx += ph > 0 ? 0.35 : -0.35 } j.ls = ph }
	j.x += j.vx * dt; j.z += j.vz * dt; j.y += j.vy * dt
	if (!Number.isFinite(j.x + j.y + j.z + j.vx + j.vy + j.vz)) { j.x = j.y = j.z = j.vx = j.vy = j.vz = 0; j.px = null } // never let a bad frame spread
	j.x = clamp(j.x, -0.3, 0.3); j.z = clamp(j.z, -0.3, 0.3); j.y = clamp(j.y, -0.12, 0.12)
	apply(c, j)
}
function apply (c, j) {
	const u = c.userData; const b = u.body
	// lean: the top lags behind when it speeds up and swings forward when it stops. Most of it bends at the hips
	// (the feet stay put, the head and shoulders sway), a little tips the whole body.
	if (!u.pose) { b.rotation.x += j.z * 0.25; b.rotation.z -= j.x * 0.25 }
	const sy = 1 + j.y; const sx = 1 / Math.sqrt(sy) // squash and stretch, keeping its size
	if (u.upper) { u.upper.rotation.set(j.z * 1.25, 0, -j.x * 1.25); u.upper.scale.set(sx, sy, sx) } else b.scale.set(b.scale.x * sx, b.scale.y * sy, b.scale.z * sx)
}
export function animate (c, t, direction) {
	pose(c, t); jelly(c, t); direction?.pose(c, t); const u = c.userData
	// a game can pose the arms directly: u.armPose = [[x, z] or null for each arm]
	if (u.armPose) u.armPose.forEach((p, i) => { if (p && u.arms[i]) u.arms[i].rotation.set(p[0], 0, p[1]) })
	const hs = u.holds ? (u.holds = u.holds.filter((h) => h.prop.parent === h.parent)).filter((h) => h.prop.visible && u.mode !== 'rag') : []
	for (const h of hs) { const [x, z] = h.pose(h.prop); u.arms[h.side].rotation.set(x, 0, z) }
	if (u.chains) bendLimbs(u.chains)
	if (hs.length) { u.body.updateWorldMatrix(true, true); for (const h of hs) { h.hand.getWorldPosition(_hand); h.prop.position.copy(h.parent.worldToLocal(_hand)) } }
}
// put a prop (a group on the character's body, its origin at the grip) in a hand: every frame the grip goes to the
// hand, and the arm is posed from the prop by pose(prop) -> [arm x, arm z] (measured as for the animator).
// side 1 is the arm on +x. The prop's own rotation is still the game's; removing the prop from the body lets go.
const _hand = new THREE.Vector3()
export function hold (c, prop, side, pose) { const u = c.userData; if (!u.hands) return; (u.holds ||= []).push({ prop, side, pose, hand: u.hands[side], parent: prop.parent }) }
function pose (c, t) {
	const u = c.userData; if (u.rigid || !u.body) return
	const n = t + u.seed; const b = u.body
	if (u.hat?.userData?.spin) u.hat.userData.spin.rotation.y += 0.35
	if (u.mode === 'rag') { [...u.legs, ...u.arms].forEach((l, i) => { l.rotation.x = Math.sin(n * 17 + i * 2) * 1.3; l.rotation.z = Math.sin(n * 13 + i * 3) * 1.5 }); return }
	const run = u.mode === 'run'; const cheer = u.mode === 'cheer' || u.mode === 'wave'; const fly = u.mode === 'fly'; const scared = u.mode === 'scared'
	const sw = run ? Math.sin(n * 13 * (u.pace || 1)) : fly ? Math.sin(n * 20) : 0
	u.legs.forEach((l, i) => { l.rotation.x = sw * (i % 2 ? -0.8 : 0.8) * (i > 1 ? -1 : 1); l.rotation.z = 0 })
	u.arms.forEach((a, i) => { const m = i % 2 ? 1 : -1; a.rotation.x = run ? -sw * m * 0.9 : 0; a.rotation.z = m * (cheer ? 2.5 + Math.sin(n * 12) * 0.4 : fly || scared ? 2.1 + Math.sin(n * 25) * 0.5 : 0.45 + Math.sin(n * 3) * 0.12) })
	if (u.kind === 'horse' || u.kind === 'pig') { if (run) u.legs.forEach((l, i) => { l.rotation.x = Math.sin(n * 14 * (u.pace || 1) + (i < 2 ? 0 : Math.PI) + (i % 2) * 0.5) * 0.95 }) }
	const bob = cheer ? Math.abs(Math.sin(n * 7)) * 0.7 : run ? (u.kind === 'frog' ? Math.abs(Math.sin(n * 5 * (u.pace || 1))) * 1.2 : u.kind === 'horse' ? Math.abs(Math.sin(n * 7)) * 0.32 : Math.abs(Math.sin(n * 13 * (u.pace || 1))) * 0.18) : u.kind === 'duck' ? Math.sin(n * 3) * 0.07 : 0
	const glide = u.kind === 'sled' // sleds slide along smoothly: no bobbing, squashing or swaying
	b.position.y = glide ? 0 : bob; b.position.x = scared && !glide ? Math.sin(n * 40) * 0.05 : 0
	// the winner's jump for joy: two hops, the second with a full spin
	if (u.party) { const p = u.party; if (p.t0 == null) p.t0 = t; const pt = t - p.t0; const k = pt % 0.7 / 0.7; const hopN = Math.floor(pt / 0.7); b.position.y += hopN < 2 ? Math.sin(k * Math.PI) * 0.9 : 0; b.rotation.y = hopN === 1 ? k * Math.PI * 2 : 0; if (hopN < 2 && k < 0.05 && !p['j' + hopN]) { p['j' + hopN] = true; jiggle(c, 1.2) } } else if (b.rotation.y) b.rotation.y = 0
	u.wobX *= 0.9; u.wobZ *= 0.9
	if (!u.pose && glide) { b.rotation.x = 0; b.rotation.z = u.wobZ * 0.3 } else if (!u.pose) { b.rotation.x = (run ? (u.kind === 'horse' ? Math.sin(n * 14) * 0.1 : 0.16) : 0) + u.wobX * Math.cos(n * 18); b.rotation.z = u.wobZ * Math.cos(n * 18) + (run ? Math.sin(n * 13) * 0.07 : 0) }
	const s = 1 + (u.mode === 'idle' ? Math.sin(n * 3) * 0.025 : cheer || run ? Math.sin(n * 14) * 0.05 : 0)
	if (glide) b.scale.set(1, 1, 1); else b.scale.set(2 - s, s, 2 - s)
	const blink = n % 3.7 < 0.12
	u.eyes.forEach((e) => { const k = e.userData.s || 1; e.scale.y = blink ? k * 0.12 : scared || fly ? k * 1.3 : k })
}

// ---------- scenery ----------
export function tree (s = 1, c = pick(['#4cd964', '#2fbf71', '#7ee06b', '#ff8fc8', '#ffc94d', '#36c98a'])) {
	const g = grp(); cyl(0.2, 0.28, 1.5, '#a0663f', 0, 0.75, 0, g, 10)
	sph(1.1, c, 0, 2.1, 0, g).scale.set(1.1, 1, 1.1); sph(0.75, shade(c, 0.15), 0.55, 2.6, 0.25, g); sph(0.7, shade(c, -0.1), -0.6, 2.4, -0.1, g)
	g.scale.setScalar(s); fuse(g); return g
}
export function pine (s = 1, snow = true) { const g = grp(); cyl(0.16, 0.22, 0.7, '#8a5a3b', 0, 0.35, 0, g, 8); [[1.2, 1.3, 1], [0.95, 1.1, 1.75], [0.65, 0.9, 2.4]].forEach(([r, h, y]) => { cone(r, h, '#2fae6a', 0, y, 0, g, 10); if (snow) cone(r * 0.55, h * 0.4, '#ffffff', 0, y + h * 0.33, 0, g, 10) }); g.scale.setScalar(s); fuse(g); return g }
export function cloud (s = 1) { const g = grp(); const m = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#dfe8ff', emissiveIntensity: 0.55, roughness: 1 }); [[1, 0, 0, 0], [0.75, 0.9, -0.15, 0], [0.7, -0.9, -0.2, 0], [0.6, 0.3, 0.5, 0]].forEach(([r, x, y, z]) => { const b = sph(r, m, x, y, z, g); b.castShadow = false }); g.scale.setScalar(s); return g }
export function bush (s = 1, c = '#4cd964') { const g = grp(0, 0.3, 0); sph(0.6, c, 0, 0, 0, g); sph(0.45, shade(c, 0.12), 0.5, -0.1, 0.1, g); sph(0.45, shade(c, -0.1), -0.5, -0.1, 0, g); g.scale.setScalar(s); fuse(g); return g }
export function rock (s = 1, c = '#9aa3b5') { const m = new THREE.Mesh(geo('rock', () => new THREE.DodecahedronGeometry(1, 0)), mat(c, { flatShading: true })); m.castShadow = m.receiveShadow = true; m.scale.set(s, s * 0.7, s); m.rotation.set(rand(3), rand(3), rand(3)); return m }
export function balloon (c = pick(PAL)) { const g = grp(); sph(1, c, 0, 0, 0, g).scale.set(0.8, 0.95, 0.8); cone(0.12, 0.18, c, 0, -0.95, 0, g, 8).rotation.x = Math.PI; const s = cyl(0.015, 0.015, 3, '#ffffff', 0, -2.5, 0, g, 4); s.castShadow = false; return g }
export function flowers (scene, n, xr, zr, y = 0.02, avoid = null) {
	const g = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshStandardMaterial({ roughness: 0.5 }), n); const m = new THREE.Matrix4(); const cols = ['#ff5a8a', '#ffd23f', '#ffffff', '#b06cff', '#ff9f1c', '#5ab8ff']
	for (let i = 0; i < n; i++) { let x, z; do { x = rand(xr[0], xr[1]); z = rand(zr[0], zr[1]) } while (avoid && avoid(x, z)); m.makeTranslation(x, y + 0.12, z); g.setMatrixAt(i, m); g.setColorAt(i, new THREE.Color(pick(cols))) }
	scene.add(g); return g
}
export function bunting (width, colors = PAL) {
	const g = new THREE.Group(); const n = Math.max(4, Math.round(width / 1.1))
	const line = cyl(0.025, 0.025, width, '#ffffff', 0, 0, 0, g, 4); line.rotation.z = Math.PI / 2
	const tri = geo('flag', () => { const s = new THREE.Shape(); s.moveTo(-0.35, 0); s.lineTo(0.35, 0); s.lineTo(0, -0.6); s.lineTo(-0.35, 0); return new THREE.ShapeGeometry(s) })
	for (let i = 0; i < n; i++) { const x = -width / 2 + (i + 0.5) * (width / n); const sag = -0.6 * Math.sin((i + 0.5) / n * Math.PI); const f = new THREE.Mesh(tri, mat(colors[i % colors.length], { side: THREE.DoubleSide })); f.position.set(x, sag, 0); g.add(f) }
	return g
}
// inflatable arch over a track
export function arch (width, c1 = '#ff4d6d', c2 = '#ffd23f', h = 6) {
	const g = grp()
	;[-1, 1].forEach((s) => { capsule(0.7, h - 1.4, c1, s * (width / 2 + 0.7), h / 2, 0, g); for (let y = 0.8; y < h; y += 1.2) torus(0.72, 0.1, '#ffffff', s * (width / 2 + 0.7), y, 0, g).rotation.x = Math.PI / 2 })
	const top = torus(width / 2 + 0.7, 0.62, c2, 0, h, 0, g, Math.PI); top.scale.y = 0.45
	return g
}
export function checker (width, depth = 1.2, y = 0.03) {
	const t = canvasTex(256, 32, (x) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? '#1b1b2a' : '#ffffff'; x.fillRect(i * 16, j * 16, 16, 16) } })
	t.wrapS = THREE.RepeatWrapping; t.repeat.x = width / 4
	return plane(width, depth, texMat(t), 0, y, 0)
}
export function sign (text, { w = 2, h = 0.8, bg = '#ffffff', fg = '#2a2150', font = 'Luckiest Guy' } = {}) {
	const t = canvasTex(256, Math.round(256 * h / w), (x, W, H) => { x.fillStyle = bg; x.fillRect(0, 0, W, H); x.fillStyle = fg; x.font = `${Math.round(H * 0.62)}px ${font}, Fredoka, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, W / 2, H * 0.56) })
	const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 })); return m
}

// ---------- HUD ----------
const ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th']
export const ordinal = (n) => ORD[n - 1] || n + 'th'
function hud () {
	const el = document.createElement('div'); el.id = 'hud'
	el.innerHTML = '<div class="title"></div><div class="board"></div><div class="roster"></div><div class="status"></div><div class="banner"></div><div class="count"></div><div class="tags"></div><button class="fast" title="Speed">⏩ ×1</button><div class="results" hidden></div>'
	document.body.appendChild(el); return el
}

// ---------- the stage ----------
export class Stage {
	constructor ({ title, emoji, teams }) {
		this.teams = teams; this.places = []; this.outs = []; this.time = 0; this.speed = 1; this.ticks = new Set(); this.waits = []; this.chars = []; this.rags = []; this.colliders = []
		const q = new URLSearchParams(location.search)
		this.lowQ = q.get('low') === '1'
		this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
		this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); this.renderer.outputColorSpace = THREE.SRGBColorSpace
		this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = this.lowQ ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap
		document.body.prepend(this.renderer.domElement)
		this.scene = new THREE.Scene()
		const pm = new THREE.PMREMGenerator(this.renderer); const room = new RoomEnvironment()
		this.scene.environment = pm.fromScene(room, 0.04).texture; this.scene.environmentIntensity = 0.38
		room.dispose(); pm.dispose()
		this.camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 900)
		this.hemi = new THREE.HemisphereLight('#ffffff', '#9a8f80', 1.25); this.scene.add(this.hemi)
		const sun = this.sun = new THREE.DirectionalLight('#fff3dc', 1.9); sun.castShadow = true
		sun.shadow.mapSize.set(this.lowQ ? 1024 : 2048, this.lowQ ? 1024 : 2048); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04
		Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, far: 120 }); this.scene.add(sun, sun.target)
		this.sky('#3aa8ff', '#d5f4ff')
		this.camPos = v3(0, 8, 14); this.camLook = v3(0, 0, 0); this.camRate = 3; this.look = v3(); this.shake = 0
		this.el = hud(); this.el.querySelector('.title').textContent = `${emoji} ${title}`
		this.tags = []; this.roster()
		const fast = this.el.querySelector('.fast')
		fast.onclick = () => { this.speed = this.speed === 1 ? 2 : this.speed === 2 ? 3 : 1; fast.textContent = `⏩ ×${this.speed}` }
		addEventListener('resize', () => this.resize()); this.resize()
		let last = performance.now(); let slow = 0
		const loop = (now) => {
			const real = (now - last) / 1000; last = now
			// slow computer: drop the soft shadows and some resolution
			if (!this.lowQ && this.time > 3) { slow = real > 0.045 ? slow + 1 : Math.max(0, slow - 1); if (slow > 45) this.lower() }
			this.step(this.hold ? 0 : Math.min(0.05, real) * this.speed); requestAnimationFrame(loop)
		}
		if (q.get('test')) this.manualStep = (sec) => { while (sec > 1e-6) { const d = Math.min(1 / 30, sec); sec -= d; this.step(d, sec > 1e-6) } }
		else requestAnimationFrame(loop)
		window.__stage = this
	}
	lower () { this.lowQ = true; this.renderer.shadowMap.type = THREE.PCFShadowMap; this.sun.shadow.mapSize.set(1024, 1024); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; this.scene.traverse((m) => { if (m.material) [].concat(m.material).forEach((x) => { x.needsUpdate = true }) }); this.renderer.setPixelRatio(Math.min(1, devicePixelRatio || 1) * 0.85); this.resize() }
	sky (top, bottom, fog = true) {
		this.scene.background = canvasTex(4, 256, (x) => { const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, top); g.addColorStop(1, bottom); x.fillStyle = g; x.fillRect(0, 0, 4, 256) })
		this.scene.fog = fog ? new THREE.Fog(bottom, 70, 230) : null
	}
	step (dt, skipRender = false) {
		this.time += dt
		if (this.decoDirty) this.bake()
		this.waits = this.waits.filter((w) => { if (this.time >= w.at) { w.done(); return false } return true })
		this.ticks.forEach((f) => f(dt, this.time))
		this.stepRags(dt)
		this.chars.forEach((c) => { if (c.visible !== false) animate(c, this.time, this.direction) })
		const k = 1 - Math.exp(-this.camRate * (this.hold ? 1 / 60 : dt)) // the camera can settle while the goal card shows
		this.camera.position.lerp(this.camPos, k); this.look.lerp(this.camLook, k)
		this.camera.lookAt(this.look)
		if (this.shake > 0) { this.shake = Math.max(0, this.shake - dt * 1.5); this.camera.position.x += rand(-1, 1) * this.shake * 0.5; this.camera.position.y += rand(-1, 1) * this.shake * 0.5 }
		this.sun.target.position.copy(this.look); this.sun.position.copy(this.look).add(v3(14, 30, 18))
		if (skipRender) return
		this.renderer.render(this.scene, this.camera)
		this.drawTags()
	}
	resize () { const w = innerWidth; const h = innerHeight; this.renderer.setSize(w, h); this.camera.aspect = w / h; this.camera.updateProjectionMatrix() }
	tick (f) { this.ticks.add(f); return () => this.ticks.delete(f) }
	wait (s) { return new Promise((r) => this.waits.push({ at: this.time + s, done: r })) }
	anim (s, f, ease = (t) => t) { if (!(s > 0)) { f(ease(1)); return Promise.resolve() } return new Promise((res) => { let a = 0; f(ease(0)); const off = this.tick((dt) => { a = Math.min(s, a + dt); f(ease(a / s)); if (a >= s) { off(); res() } }) }) }
	cam (pos, look, rate, force = false) { if (this.winCam && !force) return; this.camPos.copy(pos); this.camLook.copy(look); if (rate) this.camRate = rate }
	snapCam (pos, look, force = false) { if (this.winCam && !force) return; this.cam(pos, look, 0, force); this.camera.position.copy(pos); this.look.copy(look); this.camera.lookAt(look) }
	// frame a set of points: camera sits behind (+z) and above at `pitch` (radians)
	fit (pts, { pitch = 0.55, yaw = 0, pad = 1.12, min = 6, rate, snap = false, lift = 0, force = false, right = 0 } = {}) {
		if (!pts.length || (this.lockCam && !force)) return
		if (this.direction && !force) ({ pitch, yaw } = this.direction.frame(pitch, yaw))
		const bb = new THREE.Box3().setFromPoints(pts); const c = bb.getCenter(v3()); c.y += lift
		const dir = v3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
		const f = dir.clone().negate(); const r = v3().crossVectors(f, v3(0, 1, 0)).normalize(); const up = v3().crossVectors(r, f)
		const tv = Math.tan(this.camera.fov * Math.PI / 360); const th0 = tv * this.camera.aspect; const th = th0 * (1 - right) // right: share of the width kept clear (the team list)
		// keep the players in the clear band between the top bar and the message at the bottom
		const B = 0.14; const T = 0.07; const tvc = tv * (1 - B - T)
		let d = min
		for (const p of pts) { const q = p.clone().sub(c); const x = Math.abs(q.dot(r)) * pad; const y = Math.abs(q.dot(up)) * pad; const z = q.dot(f); d = Math.max(d, x / th - z, y / tvc - z) }
		const sh = up.clone().multiplyScalar(-d * tv * (B - T)) // aim a little low, so the group sits a little high
		if (right) sh.addScaledVector(r, d * th0 * right) // look a little right, so the players sit left of the team list
		const pos = c.clone().addScaledVector(dir, d).add(sh); const look = c.clone().add(sh)
		snap ? this.snapCam(pos, look, force) : this.cam(pos, look, rate, force)
	}
	add (...o) { o.forEach((x) => this.scene.add(x)); return o[0] }
	deco (...o) { if (!this.decoG) { this.decoG = new THREE.Group(); this.scene.add(this.decoG) } o.forEach((x) => this.decoG.add(x)); this.decoDirty = true; return o[0] }
	bake () {
		this.decoDirty = false; const g = this.decoG; if (!g) return
		g.updateMatrixWorld(true)
		const byMat = new Map(); const keep = []
		g.traverse((m) => {
			if (!m.isMesh) return
			if (m.isInstancedMesh || Array.isArray(m.material) || m.material.map || m.material.transparent || !m.visible) { keep.push(m); return }
			const geo2 = indexedCopy(m.geometry)
			for (const k of Object.keys(geo2.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) geo2.deleteAttribute(k)
			if (!geo2.attributes.uv) geo2.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(geo2.attributes.position.count * 2), 2))
			geo2.applyMatrix4(m.matrixWorld)
			const key = m.material; if (!byMat.has(key)) byMat.set(key, []); byMat.get(key).push(geo2)
		})
		const baked = new THREE.Group(); this.scene.add(baked)
		byMat.forEach((list, material) => {
			const withC = list.filter((x) => x.attributes.color); const noC = list.filter((x) => !x.attributes.color)
			;[withC, noC].forEach((L) => { if (!L.length) return; const merged = mergeGeometries(L, false); if (merged) { const mm = new THREE.Mesh(merged, material); mm.castShadow = mm.receiveShadow = true; mm.matrixAutoUpdate = false; baked.add(mm) } L.forEach((x) => x.dispose()) })
		})
		keep.forEach((m) => { const w = v3(); const qq = new THREE.Quaternion(); const sc = v3(); m.matrixWorld.decompose(w, qq, sc); m.removeFromParent(); m.position.copy(w); m.quaternion.copy(qq); m.scale.copy(sc); baked.add(m) })
		this.scene.remove(g); this.decoG = null
	}
	// characters
	char (team, opts = {}) { const c = (opts.make || bean)(team, opts); this.scene.add(c); this.chars.push(c); if (opts.tag !== false) this.tag(c, team, opts.tagY || 2.25); return c }
	addChar (c, team, tagY = 2.25) { this.chars.push(c); if (team) this.tag(c, team, tagY); return c }
	// jump in an arc to a point
	hop (c, to, h = 1.6, dur = 0.5) {
		const from = c.position.clone(); const u = c.userData; const was = u.mode; u.mode = 'fly'
		return this.anim(dur, (k) => { c.position.lerpVectors(from, to, k); c.position.y = lerp(from.y, to.y, k) + Math.sin(k * Math.PI) * h }).then(() => { if (u.mode === 'fly') u.mode = was === 'fly' ? 'idle' : was; sfx.step() })
	}
	// throw a character with a flailing ragdoll; `floor` is a height or a function of the character
	ragdoll (c, vel, { floor = 0, life = 2, then = null, hide = true, spin = 1 } = {}) {
		const u = c.userData; u.mode = 'rag'; u.pose = true
		this.rags.push({ c, v: vel.clone(), w: v3(rand(-6, 6) * spin, rand(-4, 4) * spin, rand(-6, 6) * spin), t: 0, floor, life, then, hide })
	}
	stepRags (dt) {
		for (let i = this.rags.length - 1; i >= 0; i--) {
			const r = this.rags[i]; const c = r.c; const b = c.userData.body
			r.t += dt; r.v.y -= 24 * dt; c.position.addScaledVector(r.v, dt)
			b.rotation.x += r.w.x * dt; b.rotation.y += r.w.y * dt; b.rotation.z += r.w.z * dt
			for (const k of this.colliders) { const d = c.position.clone().add(v3(0, 1, 0)).sub(k.p); const L = d.length(); const W = k.r + 0.7; if (L < W && L > 0) { d.divideScalar(L); c.position.addScaledVector(d, W - L); const vn = r.v.dot(d); if (vn < 0) { r.v.addScaledVector(d, -1.6 * vn); if (vn < -3) { sfx.thud(); this.burst(c.position.clone().add(v3(0, 1, 0)), '#ffffff', 6, 3, { size: 0.12, life: 0.35 }) } } } }
			const fl = typeof r.floor === 'function' ? r.floor(c) : r.floor
			if (c.position.y < fl && c.position.y > fl - 1.5 && r.v.y < 0) { c.position.y = fl; if (r.v.y < -4) { sfx.thud(); this.burst(c.position.clone(), '#ffffff', 5, 2, { size: 0.12, life: 0.4 }) } r.v.y *= -0.45; r.v.x *= 0.7; r.v.z *= 0.7; r.w.multiplyScalar(0.6) }
			for (const o of this.chars) { if (o === c || o.visible === false || o.userData.mode === 'rag') continue; const dx = o.position.x - c.position.x; const dz = o.position.z - c.position.z; const L = Math.hypot(dx, dz); if (L < 1.1 && L > 0 && Math.abs(o.position.y - c.position.y) < 1.4) { o.userData.wobX = dz / L * 0.7; o.userData.wobZ = -dx / L * 0.7; r.v.x -= dx / L * 2; r.v.z -= dz / L * 2; o.position.x += dx / L * 0.12; o.position.z += dz / L * 0.12 } }
			if (r.t > r.life) { this.rags.splice(i, 1); if (r.hide) c.visible = false; r.then?.() }
		}
	}
	// stand a ragdolled character back up
	standUp (c) { const u = c.userData; u.mode = 'idle'; u.pose = false; u.body.rotation.set(0, 0, 0); c.position.y = Math.max(0, c.position.y) }
	// keep characters from overlapping
	jostle (list, r = 1.15) { for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) { const a = list[i]; const b = list[j]; const dx = b.position.x - a.position.x; const dz = b.position.z - a.position.z; const d = Math.hypot(dx, dz); if (d < r && d > 0) { const k = (r - d) / 2 / d; a.position.x -= dx * k; a.position.z -= dz * k; b.position.x += dx * k; b.position.z += dz * k; a.userData.wobZ = clamp((a.userData.wobZ || 0) * 0.85 + dx * 0.03, -0.2, 0.2); b.userData.wobZ = clamp((b.userData.wobZ || 0) * 0.85 - dx * 0.03, -0.2, 0.2) } } }

	// particles: little glossy bits that fly and fall
	burst (pos, c = '#ffffff', n = 10, speed = 4, { size = 0.18, life = 0.6, up = 1, gravity = 14, cube = false } = {}) {
		const g = cube ? geo('pcube', () => new THREE.BoxGeometry(1, 1, 1)) : geo('pball', () => new THREE.SphereGeometry(1, 8, 6))
		const ps = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: Array.isArray(c) ? pick(c) : c, roughness: 0.5, transparent: true })); m.scale.setScalar(size * rand(0.6, 1.3)); m.position.copy(pos); this.scene.add(m); const a = rand(Math.PI * 2); const s = rand(0.4, 1) * speed; ps.push({ m, v: v3(Math.cos(a) * s, rand(0.5, 1.3) * speed * up, Math.sin(a) * s) }) }
		let age = 0; const off = this.tick((dt) => { age += dt; ps.forEach((p) => { p.v.y -= gravity * dt; p.m.position.addScaledVector(p.v, dt); p.m.rotation.x += dt * 6; p.m.material.opacity = clamp((life - age) / (life * 0.4), 0, 1) }); if (age > life) { ps.forEach((p) => { this.scene.remove(p.m); p.m.material.dispose() }); off() } })
	}
	puff (pos, c = '#ffffff', vel = v3(0, 1.5, 0), { size = 0.25, life = 0.6, grow = 1.2 } = {}) {
		const m = new THREE.Mesh(geo('pball', () => new THREE.SphereGeometry(1, 8, 6)), new THREE.MeshStandardMaterial({ color: c, roughness: 1, transparent: true, opacity: 0.85 })); m.position.copy(pos); m.scale.setScalar(size); this.scene.add(m)
		let age = 0; const off = this.tick((dt) => { age += dt; m.position.addScaledVector(vel, dt); m.scale.setScalar(size * (1 + age * grow)); m.material.opacity = 0.85 * clamp(1 - age / life, 0, 1); if (age > life) { this.scene.remove(m); m.material.dispose(); off() } })
	}
	confetti (pos, n = 70) {
		const g = geo('conf', () => new THREE.PlaneGeometry(0.18, 0.11)); const ps = []
		const star = geo('cstar', () => { const sh = new THREE.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 0.07 : 0.17; const a = k / 10 * Math.PI * 2 + Math.PI / 2; sh[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r) } return new THREE.ShapeGeometry(sh) }); const flake = geo('cflake', () => new THREE.CircleGeometry(0.09, 10))
		for (let i = 0; i < n; i++) { const xm = XMAS.on ? i % 3 : -1; const m = new THREE.Mesh(xm === 0 ? star : xm === 1 ? flake : g, new THREE.MeshBasicMaterial({ color: xm === 0 ? '#ffd23f' : xm === 1 ? '#ffffff' : XMAS.on ? pick(['#e8293b', '#1fa463', '#ffd23f', '#e8293b']) : pick(PAL), side: THREE.DoubleSide, transparent: true })); m.position.copy(pos); this.scene.add(m); ps.push({ m, v: v3(rand(-5, 5), rand(6, 12), rand(-5, 5)), r: v3(rand(-9, 9), rand(-9, 9), 0) }) }
		let age = 0; const off = this.tick((dt) => { age += dt; ps.forEach((p) => { p.v.y -= 9 * dt; p.v.multiplyScalar(0.98); p.m.position.addScaledVector(p.v, dt); p.m.rotation.x += p.r.x * dt; p.m.rotation.y += p.r.y * dt; p.m.material.opacity = clamp((3 - age) / 0.6, 0, 1) }); if (age > 3) { ps.forEach((p) => { this.scene.remove(p.m); p.m.material.dispose() }); off() } })
	}

	// name tags that follow characters
	tag (obj, team, y = 2.25) { const d = document.createElement('div'); d.className = 'tag'; d.style.setProperty('--c', team.color); d.textContent = team.name; if (!this.direction) this.el.querySelector('.tags').appendChild(d); const t = { obj, d, y, team }; this.tags.push(t); return t }
	tagOf (team) { return this.tags.find((t) => t.team === team) }
	untag (team) { this.tags = this.tags.filter((t) => { if (t.team === team) { t.d.remove(); return false } return true }) }
	drawTags () {
		// Christmas games retain tag objects for score updates but show only the standings.
		if (this.direction) return
		const p = v3(); const w = innerWidth; const h = innerHeight
		const show = []
		this.tags.forEach((t) => {
			let vis = t.obj.visible !== false; for (let o = t.obj.parent; o && vis; o = o.parent) if (o.visible === false) vis = false
			if (vis) { t.obj.getWorldPosition(p); p.y += t.y * (t.obj.userData.tagScale || t.obj.getWorldScale(v3()).y); p.project(this.camera); vis = p.z < 1 }
			t.d.style.display = vis ? '' : 'none'; if (!vis) t.sx = null
			if (vis) {
				if (t.screenWidth !== w || t.screenHeight !== h || t.text !== t.d.textContent || !t.w) { t.screenWidth = w; t.screenHeight = h; t.text = t.d.textContent; t.w = t.d.offsetWidth; t.h = t.d.offsetHeight }
				show.push({ t, x: ((p.x + 1) / 2) * w, y: ((1 - p.y) / 2) * h, z: p.z, pri: (t.d.classList.contains('gold') ? -2 : 0) + (t.d.classList.contains('out') ? 2 : 0), k: this.tags.indexOf(t) })
			}
		})
		// a steady order (not by depth, which keeps swapping while characters hop about)
		show.sort((a, b) => a.pri - b.pri || a.k - b.k)
		const placed = []
		for (const s of show) {
			const { t } = s; let dy = 0; let ok = false
			for (const step of [t.step || 0, 0, 1, 2]) {
				const y = s.y - step * (t.h + 2); const hit = placed.some((q) => Math.abs(q.x - s.x) < (q.w + t.w) / 2 + 2 && Math.abs(q.y - y) < (q.h + t.h) / 2 + 1)
				if (!hit) { dy = step * (t.h + 2); ok = true; t.step = step; break }
			}
			const y = s.y - dy; placed.push({ x: s.x, y, w: t.w, h: t.h })
			// glide to a new spot (a stacked tag moving up or down) instead of snapping there, and fade rather than blink
			if (t.sx == null || Math.hypot(t.sx - s.x, t.sy - y) > 260) { t.sx = s.x; t.sy = y } else { t.sx += (s.x - t.sx) * 0.5; t.sy += (y - t.sy) * 0.25 }
			t.fade = (t.fade ?? 1) + ((ok ? 1 : 0.35) - (t.fade ?? 1)) * 0.2
			t.d.style.transform = `translate(${t.sx.toFixed(1)}px, ${t.sy.toFixed(1)}px) translate(-50%, -100%) scale(${(0.8 + 0.2 * (t.fade - 0.35) / 0.65).toFixed(3)})`
			t.d.style.opacity = t.fade > 0.98 ? '' : t.fade.toFixed(2)
		}
	}
	roster () { const r = this.el.querySelector('.roster'); r.innerHTML = ''; this.teams.forEach((t) => { const d = document.createElement('div'); d.className = 'chip'; d.style.setProperty('--c', t.color); d.dataset.id = t.id; d.innerHTML = `<i></i><span data-number="${Number(t.id) || 10}">${t.name}</span>`; r.appendChild(d) }) }
	chip (team) { return this.el.querySelector(`.roster .chip[data-id="${team.id}"]`) }
	board (rows) {
		const live = rows.filter((r) => !this.places.includes(r.team) && !this.outs.includes(r.team))
		const key = live.map((r) => r.team.id + (r.note || '')).join('|'); if (key === this.boardKey) return; this.boardKey = key
		const ro = this.el.querySelector('.roster'); const before = new Map([...ro.children].map((c) => [c, c.getBoundingClientRect().top]))
		let at = this.places.length
		live.forEach((r, i) => {
			const c = this.chip(r.team); if (!c) return
			c.querySelector('i').textContent = String(this.places.length + i + 1); c.querySelector('small')?.remove()
			if (r.note) c.insertAdjacentHTML('beforeend', `<small>${r.note}</small>`)
			if (ro.children[at] !== c) ro.insertBefore(c, ro.children[at]); at++
		})
		// slide the chips to their new places
		for (const [c, top] of before) { const d = top - c.getBoundingClientRect().top; if (d) { c.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 280, easing: 'ease-out' }) } }
	}
	place (team) {
		if (this.places.includes(team) || this.outs.includes(team)) return
		this.places.push(team); const n = this.places.length; const c = this.chip(team)
		c.classList.add('done'); c.querySelector('i').textContent = n <= 3 ? ['🥇', '🥈', '🥉'][n - 1] : ORD[n - 1]
		c.parentNode.insertBefore(c, c.parentNode.children[n - 1]); sfx.ding()
	}
	out (team, msg) {
		if (this.places.includes(team) || this.outs.includes(team)) return
		this.outs.push(team); let pos = this.planned ? this.planned.indexOf(team) : this.teams.length - this.outs.length; const g = this.planned && GROUPS.find((x) => x.includes(team)); if (g) pos = Math.min(...g.map((t) => this.planned.indexOf(t))); const c = this.chip(team)
		c.classList.add('out'); c.querySelector('i').textContent = ORD[pos]; c.parentNode.appendChild(c)
		this.tagOf(team)?.d.classList.add('out')
		const left = this.teams.length - this.places.length - this.outs.length
		this.status(msg || `${jn(team)}が アウト！ のこり ${left}チーム`)
	}
	alive () { return this.teams.filter((t) => !this.places.includes(t) && !this.outs.includes(t)) }
	order () { const outs = this.planned ? [...this.outs].sort((a, b) => this.planned.indexOf(a) - this.planned.indexOf(b)) : [...this.outs].reverse(); return [...this.places, ...this.alive(), ...outs] }
	status (txt) { const s = this.el.querySelector('.status'); s.textContent = txt; s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop') }
	banner (txt, color = '#ffd23f') { const b = this.el.querySelector('.banner'); b.textContent = txt; b.style.setProperty('--c', color); b.classList.remove('show'); void b.offsetWidth; b.classList.add('show') }
	async countdown (msg = 'よーい…') {
		const c = this.el.querySelector('.count'); this.status(msg)
		if (!this.flown) { this.flown = true; this.flyIn() }
		for (const n of ['3', '2', '1']) { c.textContent = n; c.className = 'count show'; sfx.beep(); await this.wait(0.8) }
		c.textContent = 'ゴー！'; c.className = 'count show go'; sfx.go(); await this.wait(0.6); c.className = 'count'
	}
	// start of game: a sweeping camera move into the opening shot
	flyIn () {
		const endP = this.camPos.clone(); const endL = this.camLook.clone(); const off = endP.clone().sub(endL)
		const startOff = off.clone().multiplyScalar(1.7).applyAxisAngle(v3(0, 1, 0), pick([-0.6, 0.6])); startOff.y += off.length() * 0.35
		this.lockCam = true; const lp = v3()
		this.anim(2.3, (k) => {
			const o = startOff.clone().lerp(off, k); lp.copy(endL)
			this.camera.position.copy(lp).add(o); this.look.copy(lp); this.camera.lookAt(lp); this.camPos.copy(this.camera.position); this.camLook.copy(lp)
		}, (k) => 1 - Math.pow(1 - k, 3)).then(() => { this.lockCam = false; this.cam(endP, endL) })
	}
	// end of game: the camera swings in on the winner, cheering
	// the winner's moment, the same in every game: the camera swoops round to the winner's face, they turn to us,
	// jump for joy twice with a spin, gold sparkles and confetti burst round them and their name goes up in lights
	async focusWinner (win) {
		this.banner(`🏆 ${jn(win)}!`, win.color)
		const c = this.chars.find((x) => x.userData.team === win && x.visible !== false); if (!c) return this.wait(1.4)
		let vis = true; for (let o = c; o; o = o.parent) if (o.visible === false) vis = false
		const head = v3(); c.getWorldPosition(head); if (!vis || head.y < -5) return this.wait(1.4) // off screen (fallen off, flown away)
		const s = c.getWorldScale(v3()).y; const u = c.userData
		// from the side the camera is already on, so it doesn't cut across the scene
		const dir = this.camera.position.clone().sub(head).setY(0); if (dir.lengthSq() < 0.01) dir.set(0, 0, 1); dir.normalize()
		// the camera keeps following the winner (they may still be moving: a sleigh flying on, a player walking about)
		this.lockCam = true; this.winCam = true; this.winDir = dir; this.winShot = { back: 5.2, up: 1.4, look: 1.3, rate: 2.4 }
		if (!this.winTick) this.winTick = this.tick(() => { const w = this.winShot; if (!w) return; const h = v3(); c.getWorldPosition(h); const lk = h.add(v3(0, w.look * s, 0)); this.cam(lk.clone().addScaledVector(dir, w.back * s).add(v3(0, w.up * s, 0)), lk, w.rate, true) })
		// turn to face the camera (in the character's parent's frame)
		if (!u.rigid) { const pq = c.parent ? c.parent.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion(); const d = dir.clone().applyQuaternion(pq.invert()); const to = Math.atan2(d.x, d.z); const from = c.rotation.y; let dd = to - from; dd = Math.atan2(Math.sin(dd), Math.cos(dd)); this.anim(0.4, (k) => { c.rotation.y = from + dd * k }) }
		u.mode = 'cheer'; u.party = {}
		this.direction?.celebrate(c, dir)
		this.confetti(head.clone().add(v3(0, 3 * s, 0)), 60)
		this.wait(0.35).then(() => { this.burst(head.clone().add(v3(0, 1.2 * s, 0)), ['#ffd23f', '#fff3a0', '#ffffff', win.color], 26, 5, { size: 0.15 }); sfx.chime() })
		this.wait(1.05).then(() => { this.burst(head.clone().add(v3(0, 1.2 * s, 0)), ['#ffd23f', '#fff3a0', win.color], 20, 4, { size: 0.13 }); sfx.chime() })
		await this.wait(2.1)
		u.party = null // the camera stays with the winner (winCam) through the hat and the results
	}
	// first win: a new hat drops onto the winner's head
	async unlockHat (win) {
		if (win.hat) return null
		const free = Object.keys(HAT_NAMES).filter((k) => !OWNED.has(k)); if (!free.length) return null
		const kind = pick(free); win.hat = kind; OWNED.add(kind)
		if (TEST) { try { const th = JSON.parse(localStorage.getItem('arcadeTestHats') || '{}'); th[win.id] = kind; localStorage.setItem('arcadeTestHats', JSON.stringify(th)) } catch (e) {} }
		const c = this.chars.find((x) => x.userData.team === win && x.visible !== false && x.userData.hatSlot)
		this.banner('あたらしい ぼうし！', '#ffd23f'); this.status(`🎁 ${jn(win)}が「${HAT_JA[kind]}」を ゲット！`); sfx.coin()
		if (c) {
			const u = c.userData; const sl = u.hatSlot; const h = hat(kind, win); h.scale.setScalar(sl.s); sl.p.add(h); u.hat = h
			const head = v3(); c.getWorldPosition(head); this.lockCam = true
			if (this.winShot) this.winShot = { back: 5.5, up: 2.6, look: 1.7, rate: 3 }; else this.fit([head.clone().add(v3(-2, 0, -1)), head.clone().add(v3(2, 3, 1))], { pitch: 0.95, min: 8, rate: 3, force: true })
			u.mode = 'cheer'
			await this.anim(0.9, (k) => { h.position.y = sl.y + (1 - k) * 4 + Math.sin(k * Math.PI) * 0.6; h.rotation.y = (1 - k) * 8 }, (k) => 1 - Math.pow(1 - k, 3))
			h.position.y = sl.y; sfx.pop(); const w = v3(); h.getWorldPosition(w); this.burst(w, ['#ffd23f', '#ffffff', '#ff6fc4'], 24, 4, { size: 0.15 }); this.confetti(w.clone().add(v3(0, 1, 0)), 40)
			await this.wait(1.4)
		} else await this.wait(1.2)
		return kind
	}
	// places with ties: teams knocked out together share the better place
	ranks (order) {
		const rank = order.map((_, i) => i + 1)
		for (const g of GROUPS) { const idx = g.map((t) => order.indexOf(t)).filter((i) => i >= 0); const best = Math.min(...idx) + 1; idx.forEach((i) => { rank[i] = best }) }
		return rank
	}
	async finish (msg) {
		const order = this.order(); const win = order[0]; const rank = this.ranks(order)
		this.status(msg || `🏆 ${jn(win)}の かち！`)
		sfx.fanfare(); setTimeout(() => sfx.cheer(), 600)
		await this.focusWinner(win)
		const prize = await this.unlockHat(win)
		try { if (window.parent && window.parent !== window && window.parent.raceFinished) window.parent.raceFinished(order.map((t) => t.id), { hat: prize, team: win.id, ranks: Object.fromEntries(order.map((t, i) => [t.id, rank[i]])) }) } catch (e) {}
		await this.wait(1.6)
		const r = this.el.querySelector('.results')
		r.innerHTML = `<div class="rbox"><div class="rh">🏆 ${jn(win)}の かち！</div><ol>${order.map((t, i) => `<li style="--c:${t.color}"><b>${rank[i] <= 3 ? ['🥇', '🥈', '🥉'][rank[i] - 1] : ORD[rank[i] - 1]}</b><span>${t.full}${rank.filter((x) => x === rank[i]).length > 1 ? ' <small>(おなじ)</small>' : ''}</span></li>`).join('')}</ol></div>`
		r.hidden = false
	}
}

// ---------- knock-out plans: last place goes first; sometimes several at once ----------
// split the knock-outs into a set number of rounds (bigger groups go out together, sharing a place)
export function groupRounds (list, k) {
	const out = []; let i = 0; k = Math.max(1, Math.min(k, list.length))
	for (let j = 0; j < k; j++) { const size = Math.floor((list.length - i) / (k - j)); out.push(list.slice(i, i + size)); i += size }
	GROUPS.push(...out.filter((g) => g.length > 1)); return out
}
export function victims (order) { return [...order].reverse().slice(0, order.length - 1) }
export function rounds (list, { multi = 0.25, max = 3, minRounds = 4 } = {}) {
	const out = []; let i = 0
	while (i < list.length) { let k = 1; const left = list.length - i; if (left > 2 && Math.random() < multi) k = Math.random() < 0.3 && left > 3 && max >= 3 ? 3 : 2; out.push(list.slice(i, i + k)); i += k }
	GROUPS.push(...out.filter((g) => g.length > 1)) // knocked out in the same round = a shared place
	// few teams: add near-miss rounds (empty groups) so a game with 2 or 3 teams still builds up instead of ending at once.
	// The first round is always a near miss, the last is always a real one.
	const misses = Math.max(0, minRounds - out.length)
	for (let k = 0; k < misses; k++) out.splice(k === 0 ? 0 : 1 + Math.floor(Math.random() * (out.length - 1)), 0, [])
	return out
}
const GROUPS = []
export const MULTI = ['', '', 'ダブル', 'トリプル', '4れんぞく', 'メガ']
// points spread over a disc (sunflower)
export function disc (n, r) { return Array.from({ length: n }, (_, i) => { const d = r * Math.sqrt((i + 0.5) / n); const a = i * 2.39996; return v3(Math.cos(a) * d, 0, Math.sin(a) * d) }) }

// the goal of each game, shown for a moment before it starts: kana only, a few words, readable at a glance
const GOALS = {
	'Bean Run': ['🏁', 'ゴールまで はしろう！'], 'Toy Factory Run': ['🏁', 'ゴールまで はしろう！'],
	'Pig Derby': ['🏁', 'ゴールまで きょうそう！'], 'Duck River': ['🏁', 'ゴールまで きょうそう！'], 'Horse Race': ['🏁', 'ゴールまで きょうそう！'], 'Reindeer Race': ['🦌', 'ゴールまで きょうそう！'],
	'Penguin Slide': ['🐧', 'ゴールまで すべろう！'], 'Sledge Run': ['🛷', 'ゴールまで すべろう！'],
	'Rocket Launch': ['🚀', 'ゴールまで とぼう！'], 'Sleigh Flight': ['🛷', 'ゴールまで とぼう！'],
	'Frog Dash': ['🚗', 'くるまを よけて ゴールへ！'], 'Workshop Crossing': ['🚂', 'おもちゃを よけて ゴールへ！'],
	'Egg Hatch': ['🥚', 'さいしょに かえるのは どれ？'], 'Present Pop': ['🎁', 'さいしょに あくのは どれ？'],
	'Catapult': ['🏹', 'いちばん とおくへ とぼう！'], 'Snowy Catapult': ['☃️', 'いちばん とおくへ とぼう！'],
	'Piñata': ['🪅', 'いちばん つよく たたこう！'], 'Christmas Piñata': ['🪅', 'いちばん つよく たたこう！'],
	'Claw Machine': ['🕹️', 'クレーンが えらぶのは だれ？'], "Santa's Toy Grabber": ['🧸', 'クレーンが えらぶのは だれ？'],
	'Cat Pat Table': ['🐈', 'ネコに つかまらないで！'], 'Christmas Cat': ['🐈', 'ネコに つかまらないで！'],
	'Colosseum': ['⚔️', 'さいごまで のころう！'], 'Candy Cane Battle': ['🍭', 'さいごまで のころう！'],
	'Lava Tiles': ['🌋', 'ゆかから おちないで！'], 'Thin Ice': ['🧊', 'こおりから おちないで！'],
	'Snowball Escape': ['❄️', 'ゆきだまから にげて！'], 'Snowball Village': ['❄️', 'ゆきだまから にげて！'],
	'Dodgeball': ['🏐', 'ボールを よけよう！'], 'Snowball Fight': ['❄️', 'ゆきだまを よけよう！'],
	'Sleepy Bear': ['🐻', 'クマを おこさないで！'], "Don't Wake Santa": ['🎅', 'サンタを おこさないで！'],
	'Bumper Sumo': ['🚗', 'みんなを おとせ！'], 'Bumper Sleds': ['⛸️', 'みんなを おとせ！'],
	'Christmas Express': ['🚂', 'れっしゃから おちないで！']
}
// start a game module
export async function play (game) {
	const teams = readTeams()
	XMAS.on = !!game.xmas
	try { await Promise.all([document.fonts.load("20px 'Luckiest Guy'", 'あア'), document.fonts.load("700 20px 'Fredoka'", 'あア')]) } catch (e) {}
	await document.fonts?.ready
	const S = new Stage({ title: game.title, emoji: game.emoji, teams })
	const order = drawOrder(teams)
	S.planned = order; GROUPS.length = 0
	// the goal card: the game is built and waiting behind it (its clock held), then it starts
	const goal = game.goal || GOALS[game.title]
	if (goal) S.hold = true
	const running = game.run(S, teams, order)
	if (goal) {
		// wait for the first frames to be drawn (a slow computer can take a moment), then show the card for a couple of seconds
		for (let i = 0; i < 3; i++) await new Promise((r) => requestAnimationFrame(r))
		const el = document.createElement('div'); el.className = 'goal'; el.innerHTML = `<b>${goal[0]}</b><span>${goal[1]}</span>`; S.el.appendChild(el); sfx.ding()
		const secs = +(new URLSearchParams(location.search).get('goalsecs') || 2.4)
		await new Promise((r) => setTimeout(r, secs * 1000)); el.classList.add('bye'); S.hold = false; setTimeout(() => el.remove(), 400)
	}
	await running
	order.forEach((t) => { if (!S.places.includes(t) && !S.outs.includes(t)) S.places.push(t) })
	await S.finish(S.winMsg)
}

export const ball = sph
