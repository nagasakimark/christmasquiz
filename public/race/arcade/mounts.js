// Animals and vehicles for the races. Each is a character for the animator (body, legs, arms, eyes), with the team colour where it shows most.
import { THREE, sph, box, cyl, cone, torus, capsule, grp, shade, rand, fuse, eye, limb, hat, bean, dudeParts, DUDE_TOP } from './engine.js'

function base (team, kind) { const root = new THREE.Group(); const body = grp(0, 0, 0, root); root.userData = { team, name: team.name, color: team.color, body, legs: [], arms: [], eyes: [], mode: 'idle', seed: rand(9), kind, wobX: 0, wobZ: 0 }; return root }
const teamHat = (team) => (team.hat ? hat(team.hat, team) : null)
const put = (h, p, y, s = 1) => { if (h) { h.position.y = y; h.scale.setScalar(s); p.add(h) } return h }
// a little team-coloured rider: Mark's Bean Dude sitting down (no legs), arms out to the reins, and a hat
const RIDER = 0.56 // dude size inside the rider group
function rider (team, body, y, z, s = 1) {
	const r = grp(0, y - 0.2, z, body); r.scale.setScalar(s)
	const d = grp(0, 0, 0, r); d.scale.setScalar(RIDER)
	const { eyes: e, arms } = dudeParts(d, team.color, { legs: false })
	arms.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * 0.35; a.rotation.x = -1.1 })
	const hy = (DUDE_TOP - 0.07) * RIDER
	const h = put(teamHat(team), r, hy, 0.62)
	fuse(d, [...e, ...arms])
	return { r, e, arms, h, hy }
}
export function pig (team, i = 0) {
	const root = base(team, 'pig'); const u = root.userData; const b = u.body
	const pink = ['#ffadc4', '#ff9ab5', '#ffc1d3'][i % 3]; const dark = '#ff7fa3'
	sph(1, pink, 0, 0.78, -0.1, b).scale.set(0.7, 0.64, 0.91)
	sph(0.5, pink, 0, 1.05, 0.8, b)
	const sn = sph(1, dark, 0, 0.95, 1.25, b); sn.scale.set(0.29, 0.2, 0.14); sph(0.05, '#7a2b45', -0.09, 0.96, 1.39, b); sph(0.05, '#7a2b45', 0.09, 0.96, 1.39, b)
	u.eyes.push(eye(b, -0.2, 1.22, 1.2, 0.8), eye(b, 0.2, 1.22, 1.2, 0.8))
	;[-1, 1].forEach((s) => { const e = cone(0.18, 0.34, dark, s * 0.32, 1.52, 0.72, b); e.rotation.z = -s * 0.32 })
	torus(0.16, 0.05, dark, 0, 1, -1.02, b, 5)
	box(0.95, 0.12, 0.85, team.color, 0, 1.38, -0.15, b, 0.05); box(0.97, 0.05, 0.87, '#ffffff', 0, 1.31, -0.15, b, 0.02)
	;[[-0.35, 0.4], [0.35, 0.4], [-0.35, -0.55], [0.35, -0.55]].forEach(([x, z]) => u.legs.push(limb(b, x, 0.55, z, 0.22, pink, 0.17)))
	const rd = rider(team, b, 1.42, -0.15, 0.95); u.rider = rd; u.hat = rd.h; u.hatSlot = { p: rd.r, y: rd.hy, s: 0.62 }
	fuse(b, [...u.eyes, ...u.legs, rd.r])
	return root
}
export function horse (team, i = 0) {
	const root = base(team, 'horse'); const u = root.userData; const b = u.body
	const [coat, mane, nose] = [['#d18b4e', '#6b3a1e', '#f3c9a0'], ['#a46136', '#33261a', '#e6b38a'], ['#f4c46e', '#fff1d6', '#ffe5c0'], ['#f0eee8', '#ffb0c4', '#ffd8e2'], ['#a7a7bd', '#55556e', '#d6d6e6']][i % 5]
	sph(1, coat, 0, 1, -0.12, b).scale.set(0.55, 0.52, 0.8)
	const neck = capsule(0.27, 0.4, coat, 0, 1.4, 0.55, b); neck.rotation.x = 0.5
	sph(0.43, coat, 0, 1.85, 0.82, b); const mz = sph(1, nose, 0, 1.7, 1.17, b); mz.scale.set(0.31, 0.26, 0.29)
	sph(0.045, '#5a2d1b', -0.1, 1.73, 1.45, b); sph(0.045, '#5a2d1b', 0.1, 1.73, 1.45, b)
	;[-1, 1].forEach((s) => { const e = cone(0.13, 0.34, coat, s * 0.24, 2.27, 0.72, b); e.rotation.z = -s * 0.25; u.eyes.push(eye(b, s * 0.22, 1.96, 1.17, 1.05)) })
	for (let k = 0; k < 4; k++) sph(0.17 - k * 0.012, mane, 0, 2.22 - k * 0.27, 0.62 - k * 0.14, b)
	for (let k = 0; k < 4; k++) sph(0.2 - k * 0.025, mane, 0, 1.12 - k * 0.2, -0.92 - k * 0.14, b)
	box(0.9, 0.12, 0.68, team.color, 0, 1.46, -0.15, b, 0.05); box(0.92, 0.05, 0.7, '#ffffff', 0, 1.4, -0.15, b, 0.02)
	;[[-0.27, 0.4], [0.27, 0.4], [-0.27, -0.55], [0.27, -0.55]].forEach(([x, z]) => { const l = limb(b, x, 0.72, z, 0.4, coat, 0.15); cyl(0.17, 0.19, 0.17, '#5a3a22', 0, -0.62, 0, l); u.legs.push(l) })
	const rd = rider(team, b, 1.5, -0.2, 0.9); u.rider = rd; u.hat = rd.h; u.hatSlot = { p: rd.r, y: rd.hy, s: 0.62 }
	fuse(b, [...u.eyes, ...u.legs, rd.r])
	return root
}
export function duck (team) {
	const root = base(team, 'duck'); const u = root.userData; const b = u.body
	sph(1, team.color, 0, 0.5, -0.05, b).scale.set(0.62, 0.5, 0.8)
	sph(0.45, team.color, 0, 1.22, 0.38, b)
	const beak = sph(1, '#ff9f1c', 0, 1.12, 0.86, b); beak.scale.set(0.26, 0.11, 0.26)
	u.eyes.push(eye(b, -0.17, 1.38, 0.72, 0.8), eye(b, 0.17, 1.38, 0.72, 0.8))
	const tail = cone(0.28, 0.55, team.color, 0, 0.72, -0.9, b); tail.rotation.x = -1.1
	;[-1, 1].forEach((s) => { const w = grp(s * 0.58, 0.7, 0, b); const f = sph(1, shade(team.color, -0.15), 0, -0.1, -0.1, w); f.scale.set(0.11, 0.21, 0.36); u.arms.push(w) })
	const h = put(teamHat(team), b, 1.66); u.hat = h; u.hatSlot = { p: b, y: 1.66, s: 1 }
	const ring = torus(0.72, 0.08, '#ffffff', 0, 0.12, 0, b); ring.rotation.x = Math.PI / 2; ring.scale.set(1, 1.25, 1)
	fuse(b, [...u.eyes, ...u.arms, h])
	return root
}
export function frog (team) {
	const root = base(team, 'frog'); const u = root.userData; const b = u.body; const g = team.color; const gd = shade(team.color, -0.25)
	sph(1, g, 0, 0.66, 0, b).scale.set(0.76, 0.65, 0.68)
	sph(1, '#f2fbc4', 0, 0.5, 0.33, b).scale.set(0.48, 0.41, 0.38)
	;[-0.45, 0.45].forEach((x) => { const c = sph(1, '#ff9fb0', x, 0.82, 0.57, b); c.scale.set(0.13, 0.09, 0.05) })
	;[-0.34, 0.34].forEach((x) => { sph(0.33, g, x, 1.2, 0.18, b); u.eyes.push(eye(b, x, 1.24, 0.41, 1.55)) })
	torus(0.2, 0.035, '#3a1626', 0, 0.86, 0.61, b, Math.PI).rotation.z = Math.PI
	;[-1, 1].forEach((s) => { u.legs.push(limb(b, s * 0.6, 0.5, -0.1, 0.38, gd, 0.17)); u.arms.push(limb(b, s * 0.4, 0.55, 0.45, 0.3, gd, 0.11)) })
	const belt = cyl(0.5, 0.56, 0.16, '#ffd23f', 0, 0.8, -0.05, b); belt.scale.set(1.05, 1, 0.95)
	const h = put(teamHat(team), b, 1.42); u.hat = h; u.hatSlot = { p: b, y: 1.42, s: 1 }
	fuse(b, [...u.eyes, ...u.legs, ...u.arms, h])
	return root
}
export function rocket (team) {
	const root = base(team, 'rocket'); const u = root.userData; const b = u.body
	sph(1, '#fffbfb', 0, 0.7, 0, b).scale.set(0.72, 1.05, 0.68)
	sph(1, team.color, 0, 1.55, 0, b).scale.set(0.5, 0.55, 0.48); sph(0.14, '#ffd23f', 0, 2.14, 0, b)
	torus(0.7, 0.09, team.color, 0, 0.12, 0, b).rotation.x = Math.PI / 2
	torus(0.47, 0.1, team.color, 0, 0.85, 0.62, b)
	const win = sph(1, '#bfe6ff', 0, 0.85, 0.45, b); win.scale.set(0.43, 0.43, 0.24)
	sph(1, team.color, 0, 0.8, 0.62, b).scale.set(0.3, 0.3, 0.15)
	u.eyes.push(eye(b, -0.12, 0.88, 0.76, 0.75), eye(b, 0.12, 0.88, 0.76, 0.75))
	;[-1, 1].forEach((s) => { const f = capsule(0.19, 0.5, team.color, s * 0.7, 0.05, 0, b); f.rotation.z = s * 0.55; f.scale.z = 0.7 })
	cyl(0.3, 0.4, 0.3, '#888ea8', 0, -0.4, 0, b)
	const flame = grp(0, -0.7, 0, root); const f1 = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.3, 12), new THREE.MeshBasicMaterial({ color: '#ff8c1a' })); f1.position.y = -0.5; f1.rotation.x = Math.PI; const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.7, 10), new THREE.MeshBasicMaterial({ color: '#fff3b0' })); f2.position.set(0, -0.25, 0.12); f2.rotation.x = Math.PI; flame.add(f1, f2)
	u.flame = flame
	const h = put(teamHat(team), b, 2.18, 0.8); u.hat = h; u.hatSlot = { p: b, y: 2.18, s: 0.8 }
	fuse(b, [...u.eyes, h])
	return root
}
export function egg (team) {
	const root = new THREE.Group(); const shell = grp(0, 0.2, 0, root)
	const e = sph(1, '#fff7e6', 0, 1, 0, shell); e.scale.set(0.85, 1.09, 0.85)
	for (let k = 0; k < 7; k++) { const a = k * 1.9; const y = 0.55 + (k % 4) * 0.28; const r = 0.85 * Math.sqrt(Math.max(0, 1 - ((y - 1) / 1.09) ** 2)); const s = sph(0.16, team.color, Math.sin(a) * r * 0.97, y, Math.cos(a) * r * 0.97, shell); s.scale.set(0.17, 0.17, 0.06); s.lookAt(0, y, 0) }
	const nest = torus(0.9, 0.28, '#c9a35a', 0, 0.18, 0, root); nest.rotation.x = Math.PI / 2
	for (let k = 0; k < 10; k++) { const st = cyl(0.03, 0.03, 0.7, '#a77b3a', Math.cos(k * 0.63) * 0.9, 0.3, Math.sin(k * 0.63) * 0.9, root, 4); st.rotation.set(rand(-1, 1), k * 0.63, Math.PI / 2 + rand(-0.4, 0.4)) }
	fuse(shell); return { root, shell }
}
export { bean }
