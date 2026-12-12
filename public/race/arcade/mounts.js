// Animals and vehicles, each with the team colour where it shows most.
import { THREE, ball, box, cyl, cone, torus, capsule, group, bean, shade, blobShadow, mat, pick, fuse } from './engine.js'

// every mount: root > body (bobs) ; userData.legs for gait ; faces +z
function rider (team, body, y, z = 0, s = 0.62) {
	const r = bean(team, { scale: s }); r.children[1].visible = false // no shadow on a rider
	r.position.set(0, y, z); body.add(r); return r
}
export function pig (team) {
	const root = new THREE.Group(); const body = new THREE.Group(); root.add(body)
	const pink = '#ffadc6'; const dark = '#f48fb1'
	const torso = ball(0.62, pink, 0, 0.75, 0); torso.scale.set(0.62, 0.55, 0.8); body.add(torso)
	const head = ball(0.42, pink, 0, 0.95, 0.68); body.add(head)
	const snout = cyl(0.18, 0.18, 0.12, dark, 0, 0.9, 1.06); snout.rotation.x = Math.PI / 2; body.add(snout, ball(0.035, '#a0476a', -0.06, 0.9, 1.13), ball(0.035, '#a0476a', 0.06, 0.9, 1.13))
	;[-1, 1].forEach((s) => { body.add(ball(0.07, '#fff', s * 0.17, 1.08, 1.0), ball(0.04, '#222', s * 0.17, 1.08, 1.06)); const e = cone(0.12, 0.22, dark, s * 0.26, 1.33, 0.6, 6); e.rotation.z = -s * 0.5; body.add(e) })
	const tail = torus(0.08, 0.025, dark); tail.position.set(0, 0.85, -0.82); body.add(tail)
	const blanket = box(0.9, 0.1, 0.7, team.color, 0, 1.13, -0.05, 0.04); body.add(blanket); body.add(box(0.92, 0.05, 0.72, '#fff', 0, 1.08, -0.05))
	const legs = [[-0.3, 0.4], [0.3, 0.4], [-0.3, -0.4], [0.3, -0.4]].map(([x, z]) => { const l = cyl(0.11, 0.09, 0.45, dark, x, 0.22, z, 8); body.add(l); return l })
	const rd = rider(team, body, 1.12, -0.05); fuse(body, [...legs, rd])
	root.add(blobShadow(0.8)); root.userData = { body, legs, kind: 'pig' }; return root
}
export function horse (team) {
	const root = new THREE.Group(); const body = new THREE.Group(); root.add(body)
	const coat = pick(['#a86b3c', '#f3e6d0', '#6b4a32', '#c9c9cf', '#d9a066']); const mane = shade(coat, -0.45)
	const torso = capsule(0.42, 0.9, coat); torso.rotation.x = Math.PI / 2; torso.position.y = 1.15; body.add(torso)
	const neck = cyl(0.22, 0.3, 0.8, coat, 0, 1.6, 0.68); neck.rotation.x = 0.6; body.add(neck)
	const head = box(0.36, 0.38, 0.7, coat, 0, 1.95, 1.05, 0.15); head.rotation.x = 0.35; body.add(head)
	const nose = box(0.34, 0.3, 0.25, shade(coat, 0.3), 0, 1.82, 1.38, 0.1); body.add(nose)
	;[-1, 1].forEach((s) => { body.add(ball(0.07, '#fff', s * 0.19, 2.03, 1.12), ball(0.04, '#222', s * 0.2, 2.03, 1.17)); const e = cone(0.07, 0.2, coat, s * 0.13, 2.25, 0.86, 5); body.add(e) })
	const m = box(0.1, 0.5, 0.7, mane, 0, 1.85, 0.55, 0.05); m.rotation.x = 0.6; body.add(m)
	const tail = cyl(0.08, 0.16, 0.7, mane, 0, 1.05, -0.95); tail.rotation.x = -0.7; body.add(tail)
	const cloth = box(0.95, 0.06, 0.8, team.color, 0, 1.55, -0.05, 0.03); body.add(cloth, box(0.97, 0.03, 0.82, '#fff', 0, 1.52, -0.05))
	body.add(box(0.5, 0.12, 0.5, '#5b3a22', 0, 1.6, -0.05, 0.05))
	const legs = [[-0.24, 0.55], [0.24, 0.55], [-0.24, -0.55], [0.24, -0.55]].map(([x, z]) => { const l = new THREE.Group(); l.position.set(x, 0.95, z); const c = cyl(0.1, 0.08, 0.85, coat, 0, -0.45, 0, 8); l.add(c, cyl(0.11, 0.11, 0.12, '#333', 0, -0.88, 0, 8)); body.add(l); return l })
	const rd = rider(team, body, 1.6, -0.1, 0.6); legs.forEach((l) => fuse(l)); fuse(body, [...legs, rd])
	root.add(blobShadow(0.9)); root.userData = { body, legs, kind: 'horse' }; return root
}
export function duck (team) {
	const root = new THREE.Group(); const body = new THREE.Group(); root.add(body)
	const torso = ball(0.55, team.color, 0, 0.35, 0); torso.scale.set(0.55, 0.42, 0.7); body.add(torso)
	const head = ball(0.36, team.color, 0, 0.95, 0.32); body.add(head)
	const beak = ball(0.2, '#ff9f1c', 0, 0.88, 0.64); beak.scale.set(0.2, 0.08, 0.2); body.add(beak)
	;[-1, 1].forEach((s) => { body.add(ball(0.08, '#fff', s * 0.15, 1.04, 0.6), ball(0.045, '#222', s * 0.15, 1.04, 0.66)); const w = ball(0.3, shade(team.color, -0.2), s * 0.48, 0.45, -0.05); w.scale.set(0.12, 0.22, 0.4); body.add(w) })
	const tail = cone(0.18, 0.3, team.color, 0, 0.55, -0.65, 8); tail.rotation.x = -1.1; body.add(tail)
	const ring = torus(0.62, 0.05, '#ffffff'); ring.rotation.x = Math.PI / 2; ring.position.y = 0.06; ring.scale.set(1, 1.25, 1); body.add(ring)
	const h = bean(team).userData.hat; h.position.set(0, 1.25, 0.32); h.scale.setScalar(0.85); body.add(h); fuse(body, [h])
	root.userData = { body, legs: [], kind: 'duck', tagScale: 0.75 }; return root
}
export function frog (team) {
	const root = new THREE.Group(); const body = new THREE.Group(); root.add(body)
	const torso = ball(0.55, team.color, 0, 0.45, 0); torso.scale.set(0.6, 0.45, 0.55); body.add(torso)
	const belly = ball(0.4, shade(team.color, 0.5), 0, 0.38, 0.2); belly.scale.set(0.42, 0.3, 0.38); body.add(belly)
	;[-1, 1].forEach((s) => {
		body.add(ball(0.2, team.color, s * 0.25, 0.85, 0.18), ball(0.15, '#fff', s * 0.25, 0.9, 0.26), ball(0.08, '#222', s * 0.25, 0.91, 0.38))
		const leg = ball(0.25, shade(team.color, -0.15), s * 0.5, 0.2, -0.2); leg.scale.set(0.22, 0.18, 0.4); body.add(leg)
		const foot = ball(0.15, shade(team.color, -0.15), s * 0.3, 0.06, 0.38); foot.scale.set(0.16, 0.05, 0.12); body.add(foot)
	})
	const mouth = torus(0.22, 0.025, '#5a1d2b', Math.PI); mouth.rotation.z = Math.PI; mouth.position.set(0, 0.55, 0.5); body.add(mouth)
	const h = bean(team).userData.hat; h.position.set(0, 1.0, 0.05); h.scale.setScalar(0.8); body.add(h); fuse(body, [h])
	root.add(blobShadow(0.65)); root.userData = { body, legs: [], kind: 'frog' }; return root
}
export function rocket (team) {
	const root = new THREE.Group(); const body = new THREE.Group(); root.add(body)
	body.add(cyl(0.5, 0.55, 1.6, '#f4f4f8', 0, 1.3, 0, 20), cone(0.5, 0.8, team.color, 0, 2.5, 0, 20), cyl(0.56, 0.56, 0.18, team.color, 0, 0.6, 0, 20))
	;[0, 1, 2].forEach((i) => { const a = (i / 3) * Math.PI * 2 + Math.PI / 6; const f = box(0.08, 0.7, 0.55, team.color, Math.sin(a) * 0.55, 0.65, Math.cos(a) * 0.55); f.rotation.y = a; body.add(f) })
	const win = cyl(0.3, 0.3, 0.1, '#bfe6ff', 0, 1.55, 0.48, 20); win.rotation.x = Math.PI / 2; const rim = torus(0.3, 0.05, '#c0c4cc'); rim.position.set(0, 1.55, 0.53); body.add(win, rim)
	const face = bean(team, { scale: 0.55 }); face.children[1].visible = false; face.position.set(0, 1.08, 0.15); body.add(face)
	const flame = new THREE.Group(); flame.position.y = 0.45; const f1 = cone(0.35, 0.9, '#ffb703', 0, -0.45, 0, 12); f1.rotation.x = Math.PI; const f2 = cone(0.2, 0.6, '#fff3b0', 0, -0.3, 0, 12); f2.rotation.x = Math.PI; f1.material = new THREE.MeshBasicMaterial({ color: '#ff8c1a' }); f2.material = new THREE.MeshBasicMaterial({ color: '#fff3b0' }); flame.add(f1, f2); body.add(flame); flame.visible = false
	fuse(body, [face, flame, win])
	root.userData = { body, legs: [], flame, kind: 'rocket' }; return root
}
export function egg (team) {
	const root = new THREE.Group(); const body = new THREE.Group(); root.add(body)
	const shell = ball(0.62, '#fff8ec', 0, 0.85, 0); shell.scale.set(0.62, 0.82, 0.62); body.add(shell)
	for (let i = 0; i < 9; i++) { const a = i * 2.4; const y = 0.45 + (i % 3) * 0.33; const r = 0.6 * Math.sqrt(1 - ((y - 0.85) / 0.82) ** 2); const s = ball(0.1, team.color, Math.sin(a) * r, y, Math.cos(a) * r); s.scale.set(0.11, 0.11, 0.05); s.lookAt(0, y, 0); body.add(s) }
	const nest = torus(0.65, 0.22, '#c8914f'); nest.rotation.x = Math.PI / 2; nest.position.y = 0.18; nest.scale.z = 0.6; root.add(nest)
	fuse(body)
	root.add(blobShadow(0.9)); root.userData = { body, shell, legs: [], kind: 'egg' }; return root
}
export { mat }
