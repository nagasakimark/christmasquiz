// Sculpted cross sections, bottom to top. Each ring has its own centre and depth.
// The shared seam keeps the shading continuous around the back of the silhouette.
import { THREE, grp, sph, torus, box, mat, fuse, v3 } from '../engine.js'
const ink = '#302039'
const milk = '#fff6df'
const red = '#e52140'
const pine = '#007965'
const gold = '#ffb72e'
const sides = [-1, 1]

export function form (parent, color, rings, steps = 28) {
	const vertices = []; const indices = []
	rings.forEach(([y, w, d, x = 0, z = 0], row) => {
		for (let i = 0; i < steps; i++) {
			const a = i * Math.PI * 2 / steps
			vertices.push(x + Math.sin(a) * w, y, z + Math.cos(a) * d)
			if (!row) continue
			const u = row * steps + i; const v = row * steps + (i + 1) % steps
			indices.push(u - steps, v - steps, u, u, v - steps, v)
		}
	})
	const geo = new THREE.BufferGeometry()
	geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
	geo.setIndex(indices); geo.computeVertexNormals()
	const m = new THREE.Mesh(geo, mat(color))
	m.castShadow = m.receiveShadow = true
	parent.add(m)
	return m
}

function oval (g, color, x, y, z, w, h, d, tilt = 0) {
	const m = sph(1, color, x, y, z, g)
	m.scale.set(w, h, d); m.rotation.z = tilt
	return m
}

function stroke (g, color, r, points) {
	const path = new THREE.CatmullRomCurve3(points.map(p => v3(...p)))
	g.add(new THREE.Mesh(new THREE.TubeGeometry(path, 12, r, 6), mat(color)))
	for (const p of [points[0], points.at(-1)]) sph(r, color, ...p, g)
}

// A soft stocking cap with a folded tip, rolled cuff and holly pin.
function cap (parent, x, y, z, scale, tilt) {
	const g = grp(x, y, z, parent)
	g.scale.setScalar(scale); g.rotation.z = tilt
	form(g, red, [
		[-0.1, 0, 0], [0, 0.96, 0.92], [0.38, 0.93, 0.88, 0.04],
		[0.68, 0.84, 0.76, 0.16], [0.93, 0.69, 0.57, 0.38],
		[1.08, 0.48, 0.41, 0.59], [1.15, 0.27, 0.23, 0.7], [1.18, 0, 0, 0.73]
	])
	oval(g, red, 1, 0.82, 0, 0.24, 0.46, 0.25, 0.6)
	sph(0.29, milk, 1.25, 0.49, 0.07, g)
	form(g, milk, [[-0.16, 0, 0], [-0.15, 0.94, 0.92], [-0.1, 1.05, 1], [0, 1.09, 1.04], [0.14, 1.08, 1.03], [0.22, 1.01, 0.98], [0.24, 0, 0]])
	const pin = grp(-0.59, 0.06, 0.88, g)
	pin.rotation.y = -0.56
	oval(pin, pine, -0.14, 0.08, 0, 0.19, 0.085, 0.055, -0.45)
	oval(pin, pine, 0.04, 0.15, 0, 0.08, 0.17, 0.06, -0.35)
	sph(0.092, red, 0, 0, 0.07, pin); sph(0.074, red, 0.12, 0.05, 0.06, pin)
}

export function kitten (head, fur, stripe) {
	const eyes = []; const lids = []; const pupils = []
	const face = grp(0, 0, 0, head)
	face.rotation.x = -0.22
	form(face, fur, [
		[-3.08, 0, 0], [-3, 1.6, 1.3], [-2.73, 2.8, 2.1], [-2.22, 3.72, 2.68],
		[-1.52, 4.22, 3], [-0.63, 4.4, 3.14], [0.3, 4.28, 3.09], [1.25, 3.98, 2.82],
		[2.1, 3.41, 2.36], [2.78, 2.52, 1.87], [3.18, 1.42, 1.13], [3.34, 0, 0]
	], 40)
	for (const s of sides) {
		const ear = grp(s * 2.83, 1.64, 0, face)
		ear.rotation.z = -s * 0.27
		form(ear, fur, [[-0.8, 0, 0], [0, 1.52, 1.24], [1, 1.15, 0.94], [2.35, 0.5, 0.47], [2.7, 0.27, 0.27], [2.81, 0, 0]], 18)
		form(ear, '#ff8076', [[0.12, 0, 0, 0, 1], [0.45, 0.9, 0.25, 0, 1.03], [1.82, 0.3, 0.16, 0, 0.63], [2.22, 0, 0, 0, 0.54]], 16)
		const e = grp(s * 1.63, -0.22, 2.88, face)
		e.rotation.y = s * 0.27
		const pupil = oval(e, ink, 0, 0, 0, 0.57, 0.72, 0.21)
		oval(e, '#ffffff', -0.16, 0.26, 0.19, 0.155, 0.16, 0.055)
		oval(e, '#ffca84', 0.18, -0.38, 0.16, 0.087, 0.08, 0.04)
		eyes.push(e); pupils.push(pupil)
		const lid = grp(s * 1.63, 0, 2.99, face)
		stroke(lid, ink, 0.095, [[-0.48, 0, 0.14 * s], [-0.24, 0.2, 0.07 * s], [0, 0.25, 0], [0.24, 0.2, -0.07 * s], [0.48, 0, -0.14 * s]])
		fuse(lid); lids.push(lid)
		oval(face, '#ff8174', s * 2.53, -0.98, 2.53, 0.57, 0.29, 0.105).rotation.y = s * 0.51
		oval(face, milk, s * 0.56, -1.11, 3, 0.91, 0.74, 0.32)
		stroke(face, ink, 0.068, [[0, -1.01, 3.36], [s * 0.16, -1.25, 3.36], [s * 0.44, -1.31, 3.35], [s * 0.68, -1.16, 3.34]])
		for (const k of [-1, 1]) stroke(face, '#7e402f', 0.059, [
			[s * 3.11, -1.13 + k * 0.24, 2.27], [s * 4, -1.17 + k * 0.44, 2.28], [s * 4.86, -1.25 + k * 0.68, 2.07]
		])
	}
	for (const k of [-1, 0, 1]) {
		const mark = grp(k * 0.8, 1.98 + Math.abs(k) * 0.21, 2.48 - Math.abs(k) * 0.23, face)
		mark.rotation.set(-0.56, k * 0.16, -k * 0.13)
		oval(mark, stripe, 0, 0, 0, 0.23, 0.94, 0.15)
	}
	oval(face, '#713338', 0, -0.85, 3.33, 0.29, 0.19, 0.14)
	const tongue = oval(face, '#ff5879', 0, -1.95, 3.15, 0.32, 0.61, 0.14)
	cap(face, -0.57, 3.04, -0.17, 2.04, 0.14)
	fuse(face, [...eyes, ...lids, tongue])
	return { eyes, lids, pupils, tongue }
}

export function santa (head) {
	const closed = []; const open = []
	const skin = '#ffb183'
	const face = grp(0, 0.04, 0.23, head)
	face.scale.setScalar(1.19)
	oval(face, skin, 0, 0, 0, 1.62, 1.52, 1.38)
	form(face, milk, [
		[-2.26, 0, 0, 0, 1.02], [-2.14, 0.63, 0.48, 0, 0.95],
		[-1.77, 1.24, 0.86, 0, 0.8], [-1.19, 1.61, 1.16, 0, 0.57],
		[-0.62, 1.73, 1.24, 0, 0.35], [-0.35, 1.52, 1, 0, 0.1], [-0.14, 0, 0]
	])
	for (const s of sides) {
		sph(0.36, skin, s * 1.58, -0.01, 0, face)
		oval(face, milk, s * 1.37, -0.04, 0.38, 0.39, 1.09, 0.49, -s * 0.04)
		oval(face, '#ff746a', s * 1.01, -0.16, 1.06, 0.39, 0.26, 0.135).rotation.y = s * 0.61
		const eye = grp(s * 0.66, 0.23, 1.25, face)
		eye.rotation.y = s * 0.33
		oval(eye, ink, 0, 0, 0.04, 0.205, 0.292, 0.1)
		sph(0.061, '#ffffff', -0.05, 0.1, 0.13, eye)
		oval(eye, milk, 0, 0.47, -0.12, 0.34, 0.125, 0.16, -s * 0.24)
		open.push(fuse(eye))
		const lid = grp(s * 0.66, 0.24, 1.28, face)
		lid.rotation.y = s * 0.33
		stroke(lid, ink, 0.061, [[-0.22, 0.025, 0.03], [-0.12, -0.065, 0.04], [0, -0.095, 0.04], [0.12, -0.065, 0.04], [0.22, 0.025, 0.03]])
		oval(lid, milk, 0, 0.33, -0.07, 0.32, 0.119, 0.15, s * 0.14)
		closed.push(fuse(lid))
		// Swept whiskers curling up at the tips
		oval(face, '#ffffff', s * 0.53, -0.52, 1.58, 0.68, 0.32, 0.28, -s * 0.25)
		oval(face, '#ffffff', s * 0.99, -0.54, 1.43, 0.39, 0.19, 0.21, s * 0.48)
	}
	oval(face, '#ff7960', 0, -0.16, 1.62, 0.38, 0.31, 0.33)
	const mouth = oval(face, '#71203a', 0, -0.92, 1.73, 0.23, 0.29, 0.09)
	cap(face, -0.04, 1.12, -0.09, 1.59, -0.09)
	fuse(face, [...closed, ...open, mouth])
	return { closed, open, mouth }
}

export function trimChair (bear, head) {
	for (const s of sides) {
		oval(bear, '#00564e', s * 2.98, 6.41, -2, 0.82, 2.21, 1.13, -s * 0.13)
		oval(bear, '#00876c', s * 3.32, 3.72, -0.58, 0.76, 0.48, 2.21)
		sph(0.16, gold, s * 3.32, 3.71, 1.59, bear)
		oval(bear, pine, s * 3.18, 4.27, 1.76, 0.56, 0.45, 0.62)
		sph(0.25, pine, s * 2.75, 4.34, 1.65, bear)
		oval(bear, ink, s * 0.95, 0.42, 2.73, 0.7, 0.49, 0.8)
		box(1.37, 0.21, 2.16, '#553246', s * 0.95, 0.12, 2.39, bear, 0.09)
	}
	box(0.49, 0.31, 0.1, ink, 0, 3.4, 0.68, bear, 0.04)
	fuse(bear, [head])
}

export function collar (cat) {
	const band = torus(2.26, 0.49, red, 0, 2.26, -0.06, cat)
	band.rotation.x = Math.PI / 2
	const bell = grp(0, 1.77, 2.52, cat)
	sph(0.62, gold, 0, 0, 0, bell)
	torus(0.6, 0.062, '#ffdb55', 0, 0, 0, bell).rotation.x = Math.PI / 2
	sph(0.1, ink, 0, -0.23, 0.58, bell)
	box(0.057, 0.28, 0.05, ink, 0, -0.34, 0.51, bell).rotation.x = 0.54
	return fuse(bell)
}
