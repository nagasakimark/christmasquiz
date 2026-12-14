// Use the normal arcade API, with cheaper geometry for small decorations.
export * from '../engine.js'
import { THREE, geo, mat, sph as ball } from '../engine.js'
import { RoundedBoxGeometry } from '../RoundedBoxGeometry.js'

function part (geometry, color, x, y, z, parent) {
	const m = new THREE.Mesh(geometry, color?.isMaterial ? color : mat(color))
	m.position.set(x, y, z); m.castShadow = m.receiveShadow = true
	if (parent) parent.add(m)
	return m
}

export function box (w, h, d, c, x = 0, y = 0, z = 0, parent, round = 0.12) {
	const r = Math.min(round, w / 2.2, h / 2.2, d / 2.2)
	const geometry = geo(`trim-${w},${h},${d},${r}`, () => r < 0.024
		? new THREE.BoxGeometry(w, h, d)
		: new RoundedBoxGeometry(w, h, d, r < 0.13 ? 1 : 2, r))
	return part(geometry, c, x, y, z, parent)
}
export function sph (r, c, x = 0, y = 0, z = 0, parent) {
	if (r > 0.4) return ball(r, c, x, y, z, parent)
	const geometry = geo('small-berry', () => new THREE.SphereGeometry(1, 10, 7))
	const m = part(geometry, c, x, y, z, parent)
	m.scale.setScalar(r)
	return m
}
export function torus (r, t, c, x = 0, y = 0, z = 0, parent, arc = 2 * Math.PI) {
	const geometry = geo(`trim-ring-${r},${t},${arc}`, () => new THREE.TorusGeometry(r, t, 7, r < 0.5 ? 16 : r > 2 ? 56 : 28, arc))
	return part(geometry, c, x, y, z, parent)
}
