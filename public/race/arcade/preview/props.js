import { THREE, grp, sph, box, cyl, torus, fuse, glow, geo, mat } from './shapes.js'
import { fawn } from './rides.js'

const pine = '#007968'
const red = '#ea2447'
const white = '#fff6de'
const gold = '#ffbe32'
const ink = '#27203e'
const sides = [-1, 1]

export function wheelTrim (cart, arm) {
	for (const s of sides) {
		const z = s * 2.69
		for (const x of [-1.8, 1.8]) {
			torus(0.778, 0.067, white, x, 0.9, z, cart)
			for (let i = 0; i < 3; i++) box(1.34, 0.1, 0.082, '#1db796', x, 0.9, z, cart, 0.038).rotation.z = i * Math.PI / 3
		}
		box(4.92, 0.105, 0.085, gold, 0, 1.07, s * 2.1, cart, 0.038)
		torus(0.28, 0.075, red, 0.6, 3, s * 1.76, cart)
	}
	torus(0.998, 0.08, red, -4.2, 0.487, 0, arm).rotation.x = Math.PI / 2
	box(0.26, 1.54, 1.54, gold, 1.4, -0.5, 0, arm, 0.037)
	box(1.54, 0.26, 1.54, gold, 1.4, -0.5, 0, arm, 0.037)
	fuse(cart)
}

export function toyMachine (S, claw, hw, hd, h) {
	const shell = grp(0, 0, 0, S.scene)
	for (const y of [-1.06, h + 1.86]) {
		box(hw * 2 + 2.82, 0.139, 0.13, gold, 0, y, hd + 1.515, shell, 0.055)
	}
	for (let i = -6; i <= 6; i++) {
		const x = i * ((hw + 0.72) / 6.5)
		const scallop = sph(1, i % 2 ? red : white, x, h + 0.96, hd + 1.51, shell)
		scallop.scale.set((hw + 0.72) / 13, 0.55, 0.15)
	}
	for (const s of sides) {
		for (const t of sides) {
			for (const y of [0.52, h - 0.21]) cyl(0.4, 0.4, 0.32, gold, s * (hw + 0.9), y, t * (hd + 0.9), shell)
		}
	}
	const cap = grp(0, 0.61, 0, claw)
	sph(0.786, red, 0, 0, 0, cap)
	torus(0.766, 0.089, white, 0, -0.11, 0, cap).rotation.x = Math.PI / 2
	cyl(0.284, 0.34, 0.37, gold, 0, 0.843, 0, cap)
	sph(0.139, glow('#fff39c'), 0, 0.173, 0.779, cap)
	fuse(cap); fuse(shell)
}

export function pinata (pin) {
	const head = grp(1.26, 1.86, 0.085, pin)
	head.scale.setScalar(1.99); head.rotation.y = 0.28
	fawn(head, '#bf693e', red)
	// Fringed paper bands along the back and both sides.
	for (let i = 0; i < 5; i++) {
		const g = grp(0.72 - i * 0.41, -0.18, 0, pin)
		const color = [red, gold, pine, white, red][i]
		cyl(1.172, 1.172, 0.42, color, 0, 0, 0, g, 24).rotation.z = Math.PI / 2
		for (let j = 0; j < 18; j++) {
			const a = j * Math.PI / 9
			const piece = box(0.45, 0.104, 0.344, color, -0.046, 1.184 * Math.cos(a), 1.184 * Math.sin(a), g, 0.047)
			piece.rotation.x = a
		}
	}
	fuse(pin)
}

export function snowbeast (ball, roll, r) {
	// The face stays upright while the packed snow beneath it rolls.
	fuse(roll)
	const face = grp(0, r, 0, ball)
	face.scale.setScalar(r)
	for (const s of sides) {
		const g = grp(s * 0.306, 0.165, 0.965, face)
		g.rotation.y = s * 0.28
		sph(1, ink, 0, 0, 0, g).scale.set(0.099, 0.143, 0.054)
		sph(0.03, '#ffffff', -0.027, 0.051, 0.05, g)
		box(0.333, 0.076, 0.089, ink, 0, 0.206, -0.034, g, 0.037).rotation.z = s * 0.34
		sph(1, '#ff9494', s * 0.135, -0.173, -0.014, g).scale.set(0.106, 0.051, 0.04)
	}
	cyl(0.019, 0.114, 0.361, '#ff8e22', 0, 0.04, 1.174, face).rotation.x = 1.56
	for (let k = -2; k <= 2; k++) sph(0.038, ink, k * 0.122, -0.252 + 0.026 * k * k, 1.007 - k * k * 0.006, face)
	fuse(face)
}

let wreath
export function flightRing (parent) {
	if (!wreath) {
		wreath = grp()
		torus(1.477, 0.12, pine, 0, 0, 0, wreath)
		for (let i = 0; i < 12; i++) {
			const a = i * Math.PI / 6
			const m = new THREE.Mesh(geo('flight-bead', () => new THREE.SphereGeometry(0.105, 8, 6)), mat(i % 2 ? '#ff455a' : '#fff8ad'))
			m.position.set(1.48 * Math.cos(a), 1.48 * Math.sin(a), -0.114); wreath.add(m)
		}
		for (const s of sides) {
			const loop = torus(0.22, 0.079, red, s * 0.204, 1.48, -0.18, wreath)
			loop.scale.y = 0.68; loop.rotation.z = s * 0.39
		}
		sph(0.124, gold, 0, 1.46, -0.25, wreath)
		fuse(wreath)
	}
	parent.add(wreath.clone())
}
