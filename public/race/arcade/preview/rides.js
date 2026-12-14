// Shared plush faces for the racing mounts, airborne team and party piñata.
import { grp, sph, capsule, box, torus, fuse, limb, cyl, geo, glow, rand, THREE } from './shapes.js'
import { base, rider } from '../mounts.js'
import { sled as basicSled, RED, GOLD, GREEN } from '../xmas.js?original'

import { present } from './art.js'
const dark = '#322038'
const oat = '#fff0cf'
const gold = '#ffbe35'
const sides = [-1, 1]
function oval (p, c, x, y, z, w, h, d, angle = 0) {
	const m = sph(1, c, x, y, z, p)
	m.scale.set(w, h, d); m.rotation.z = angle
	return m
}
function bead (p, x, y, z, size, eyes) {
	const g = grp(x, y, z, p)
	oval(g, dark, 0, 0, 0, size, size * 1.26, size * 0.56)
	sph(size * 0.29, '#ffffff', -size * 0.25, size * 0.4, size * 0.5, g)
	if (eyes) eyes.push(fuse(g))
}

export function fawn (parent, coat, nose, eyes) {
	oval(parent, coat, 0, 0, 0, 0.47, 0.42, 0.41)
	oval(parent, oat, 0, -0.13, 0.33, 0.3, 0.21, 0.19)
	oval(parent, nose, 0, -0.04, 0.51, 0.144, 0.125, 0.105)
	sph(0.032, '#fff2d2', -0.052, 0.011, 0.6, parent)
	for (const s of sides) {
		oval(parent, coat, s * 0.45, 0.21, -0.03, 0.104, 0.235, 0.107, -s * 1.07)
		oval(parent, '#f59279', s * 0.47, 0.22, 0.047, 0.057, 0.131, 0.044, -s * 1.07)
		oval(parent, '#ff8973', s * 0.336, -0.086, 0.277, 0.083, 0.049, 0.035).rotation.y = s * 0.74
		bead(parent, s * 0.214, 0.056, 0.36, 0.069, eyes)
		const a = grp(s * 0.225, 0.32, -0.08, parent)
		a.rotation.z = -s * 0.32
		capsule(0.066, 0.44, '#754033', 0, 0.21, 0, a)
		capsule(0.054, 0.23, '#754033', s * 0.088, 0.25, 0, a).rotation.z = -s * 0.94
		capsule(0.047, 0.19, '#754033', -s * 0.067, 0.357, 0, a).rotation.z = s * 0.79
	}
	for (const i of [-1, 0, 1]) sph(0.03, oat, i * 0.09, 0.28 - Math.abs(i) * 0.04, 0.306, parent)
}

function saddle (root, team, y, z, scale) {
	const u = root.userData
	const rd = rider(team, u.body, y, z, scale)
	u.rider = rd; u.hat = rd.h; u.hatSlot = { p: rd.r, y: rd.hy, s: 0.62 }
	fuse(u.body, [...u.eyes, ...u.legs, ...u.arms, rd.r])
	return root
}

export function reindeer (team, i = 0) {
	const root = base(team, 'horse'); const u = root.userData; const b = u.body
	const coat = ['#c77741', '#995037', '#de9451'][i % 3]
	oval(b, coat, 0, 0.99, -0.11, 0.55, 0.54, 0.84)
	oval(b, oat, 0, 0.87, 0.23, 0.45, 0.4, 0.58)
	oval(b, oat, 0, 1.23, -0.93, 0.147, 0.19, 0.14)
	capsule(0.294, 0.49, coat, 0, 1.42, 0.57, b).rotation.x = 0.51
	fawn(grp(0, 1.88, 0.85, b), coat, i % 5 ? dark : '#fc2143', u.eyes)
	torus(0.307, 0.076, '#d12145', 0, 1.47, 0.598, b).rotation.x = 1.07
	sph(0.112, gold, 0, 1.24, 0.92, b)
	for (const s of sides) {
		box(0.12, 0.52, 0.76, gold, s * 0.49, 1.16, -0.14, b, 0.055)
		box(0.12, 0.46, 0.68, team.color, s * 0.515, 1.19, -0.14, b, 0.055)
		for (const z of [-0.54, 0.39]) {
			const foot = limb(b, s * 0.274, 0.72, z, 0.4, coat, 0.14)
			oval(foot, dark, 0, -0.594, 0.025, 0.164, 0.136, 0.18)
			u.legs[(z > 0 ? 0 : 2) + (s > 0 ? 1 : 0)] = foot
		}
	}
	return saddle(root, team, 1.54, -0.2, 0.9)
}

export function penguin (team, i = 0) {
	const root = base(team, 'penguin'); const u = root.userData; const b = u.body
	const navy = ['#22345a', '#26365f', '#302e57'][i % 3]
	oval(b, navy, 0, 0.93, 0, 0.7, 0.87, 0.7)
	oval(b, '#fffdf2', 0, 0.88, 0.285, 0.56, 0.73, 0.494)
	oval(b, navy, 0, 1.75, 0.18, 0.61, 0.556, 0.549)
	for (const s of sides) {
		oval(b, '#fffdf2', s * 0.193, 1.72, 0.56, 0.289, 0.368, 0.192, s * -0.15)
		bead(b, s * 0.197, 1.78, 0.748, 0.066, u.eyes)
		oval(b, '#ff9381', s * 0.335, 1.653, 0.723, 0.087, 0.045, 0.024)
		const wing = grp(s * 0.63, 1.23, 0, b)
		oval(wing, navy, 0, -0.31, 0, 0.119, 0.483, 0.27, s * 0.23)
		u.arms.push(wing)
		const foot = grp(s * 0.275, 0.2, 0.1, b)
		oval(foot, '#ff9c22', 0, -0.099, 0.147, 0.224, 0.112, 0.32)
		u.legs.push(foot)
	}
	oval(b, '#ff9826', 0, 1.648, 0.763, 0.139, 0.079, 0.116)
	torus(0.517, 0.116, team.color, 0, 1.385, 0.13, b).rotation.x = 1.7
	box(0.196, 0.47, 0.094, team.color, 0.27, 1.182, 0.7, b, 0.045).rotation.z = 0.22
	box(0.204, 0.066, 0.1, oat, 0.297, 1.07, 0.704, b, 0.03).rotation.z = 0.22
	return saddle(root, team, 2.27, -0.17, 0.78)
}

export function sled (team, i) {
	const root = basicSled(team, i)
	const trim = grp(0, 0, 0, root.userData.body)
	box(0.99, 0.14, 1.14, team.color, 0, 0.51, -0.27, trim, 0.069)
	for (const s of sides) {
		box(0.114, 0.165, 1.72, '#943e2d', s * 0.45, 0.356, -0.16, trim, 0.05)
		box(0.094, 0.064, 1.84, '#a2dbe7', s * 0.4, 0.044, -0.06, trim, 0.028)
		for (const z of [-0.81, 0.48]) sph(0.056, gold, s * 0.5, 0.358, z, trim)
	}
	box(1.02, 0.13, 0.154, team.color, 0, 0.487, 0.571, trim, 0.052)
	fuse(trim)
	return root
}

export function sleigh (team) {
	const root = base(team, 'sleigh'); const u = root.userData; const b = u.body
	const s = grp(0, 0, 0, b); s.rotation.x = -0.1
	box(1.1, 0.55, 1.5, team.color, 0, 0.45, 0, s, 0.2); box(1.12, 0.12, 1.52, GOLD, 0, 0.74, 0, s, 0.04); box(1.1, 0.9, 0.3, team.color, 0, 0.75, -0.7, s, 0.12); box(1.12, 0.1, 0.32, GOLD, 0, 1.22, -0.7, s, 0.04)
	;[-1, 1].forEach((k) => { box(0.096, 0.089, 1.8, GOLD, k * 0.45, 0, 0.05, s, 0.02); const curl = torus(0.245, 0.058, GOLD, k * 0.45, 0.245, 0.95, s, Math.PI * 1.22); curl.rotation.y = -Math.PI / 2; curl.rotation.z = -Math.PI / 2; for (const z of [-0.5, 0.4]) box(0.088, 0.3, 0.088, GOLD, k * 0.45, 0.15, z, s, 0.02) })
	const sack = sph(0.34, '#b5281f', 0.25, 1.3, -0.85, s); sack.scale.set(0.34, 0.4, 0.3); torus(0.133, 0.045, GOLD, 0.25, 1.66, -0.85, s).rotation.x = Math.PI / 2; sph(0.136, RED, 0.25, 1.735, -0.85, s); const pr = present(0.3, 0.26, 0.3, GREEN); pr.position.set(-0.3, 1.2, -0.75); s.add(pr)
	const rd = rider(team, s, 0.85, 0.15, 1); u.rider = rd; u.hat = rd.h; u.hatSlot = { p: rd.r, y: rd.hy, s: 0.62 }
	// the reindeer, galloping through the air in front
	const d = grp(0, 0.75, 2.5, b); const coat = '#a8693d'
	sph(1, coat, 0, 0, 0, d).scale.set(0.32, 0.32, 0.55); const nk = capsule(0.13, 0.3, coat, 0, 0.3, 0.42, d); nk.rotation.x = 0.7
	const face = grp(0, 0.6, 0.64, d)
	face.scale.setScalar(0.65)
	fawn(face, coat, '#fc2143', u.eyes)
	for (const side of sides) {
		box(0.09, 0.08, 1.54, oat, side * 0.55, 0.63, 0, s, 0.038)
		sph(0.08, gold, side * 0.47, 1.27, -0.73, s)
	}
	torus(0.226, 0.052, '#027054', 0, 0.742, -0.876, s)
	for (const side of sides) oval(s, RED, side * 0.088, 0.93, -0.94, 0.11, 0.065, 0.057, side * 0.31)
	u.deerLegs = [[-0.12, 0.3], [0.12, 0.3], [-0.12, -0.3], [0.12, -0.3]].map(([x, z]) => { const l = grp(x, -0.15, z, d); cyl(0.073, 0.062, 0.39, coat, 0, -0.18, 0, l, 9); oval(l, dark, 0, -0.37, 0.01, 0.083, 0.083, 0.098); return fuse(l) })
	oval(d, oat, 0, 0.095, -0.539, 0.094, 0.108, 0.114)
	oval(d, oat, 0, -0.086, 0.16, 0.276, 0.264, 0.35)
	const harness = torus(0.28, 0.05, RED, 0, 0.05, 0.25, d); harness.rotation.x = 1.3; sph(0.06, GOLD, 0, -0.18, 0.32, d)
	;[-0.25, 0.25].forEach((x) => { const r = cyl(0.022, 0.022, 2.15, '#93432d', x, 0.82, 1.643, b, 4); r.rotation.x = Math.PI / 2 - 0.08 })
	u.deer = d
	const flame = grp(0, 0.35, -1.05, root); const ms = [glow('#fff3a0'), glow('#ffd23f'), glow('#ffffff')]
	for (let k = 0; k < 6; k++) { const sp = new THREE.Mesh(geo('spark', () => new THREE.OctahedronGeometry(0.16, 0)), ms[k % 3]); sp.position.set(rand(-0.25, 0.25), rand(-0.2, 0.2), -k * 0.32); flame.add(sp) }
	u.flame = flame
	fuse(s, [rd.r]); fuse(d, [...u.eyes, ...u.deerLegs])
	fuse(b, [...u.eyes, rd.r, d, s])
	return root
}
