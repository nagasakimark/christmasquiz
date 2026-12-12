// Pieces shared by the knock-out games: who goes out when, walking beans, flinging beans.
import { THREE, rand, pick, clamp, v3, animBean, idleBean, sfx, puff } from './engine.js'

// knock-out sequence: last place first; the winner is never in it
export function victims (order) { return [...order].reverse().slice(0, order.length - 1) }
// split victims into rounds; now and then two or three go at once
export function rounds (list, { multi = 0.25, max = 3 } = {}) {
	const out = []; let i = 0
	while (i < list.length) {
		let k = 1; const left = list.length - i
		if (left > 2 && Math.random() < multi) k = Math.random() < 0.3 && left > 3 && max >= 3 ? 3 : 2
		out.push(list.slice(i, i + k)); i += k
	}
	return out
}
export const MULTI = ['', '', 'DOUBLE', 'TRIPLE', 'QUAD']

// a bean that walks to targets
export function walker (S, b, { speed = 3.2, face = true } = {}) {
	const w = { b, target: null, speed, moving: false, res: null, lock: false }
	w.to = (x, z, sp) => new Promise((res) => { w.target = v3(x, b.position.y, z); if (sp) w.speed = sp; w.res = res; w.moving = true })
	w.off = S.tick((dt, t) => {
		if (w.lock) return
		if (w.moving && w.target) {
			const d = w.target.clone().sub(b.position); d.y = 0; const dist = d.length()
			if (dist < 0.05) { w.moving = false; w.res?.(); return }
			d.normalize(); b.position.addScaledVector(d, Math.min(dist, w.speed * dt))
			if (face) b.rotation.y = Math.atan2(d.x, d.z)
			if (b.userData.inner) animBean(b, t, w.speed / 3, 1)
		} else if (b.userData.inner) idleBean(b, t)
	})
	return w
}
// throw a bean out of the scene with a spin
export function fling (S, b, dir, { up = 7, speed = 7, gravity = 18, spin = 10, life = 1.6, sound = true } = {}) {
	const v = dir.clone().setY(0).normalize().multiplyScalar(speed); v.y = up
	const axis = v3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize()
	if (sound) sfx.fall()
	return new Promise((res) => {
		let age = 0
		const off = S.tick((dt) => {
			age += dt; v.y -= gravity * dt; b.position.addScaledVector(v, dt); b.rotateOnAxis(axis, spin * dt)
			if (age > life) { b.visible = false; off(); res() }
		})
	})
}
export { puff }
