// Painted details are static canvas textures. A whole court or train roof costs one plane.
import { THREE, canvasTex, plane, grp, box, sph, torus, fuse, cyl } from './shapes.js'

const tau = Math.PI * 2
const ivory = '#fff5d7'
const red = '#ce2845'
const gold = '#ffc14d'
const sides = [-1, 1]

function path (c, points, fill) {
	c.beginPath()
	for (const [x, y] of points) c.lineTo(x, y)
	if (fill) { c.closePath(); c.fill() } else c.stroke()
}
function circle (c, x, y, r, fill = false) {
	c.beginPath(); c.arc(x, y, r, 0, tau)
	if (fill) c.fill()
	else c.stroke()
}
function repeat (c, n, draw) {
	c.save()
	for (let i = 0; i < n; i++) { draw(i); c.rotate(tau / n) }
	c.restore()
}
function flake (c, x, y, size, color) {
	c.save(); c.translate(x, y); c.scale(size, size)
	c.strokeStyle = color; c.lineWidth = 0.105; c.lineCap = 'round'
	repeat(c, 6, () => {
		path(c, [[0, 0], [0, -1]])
		path(c, [[-0.22, -0.75], [0, -0.55], [0.22, -0.75]])
	})
	c.restore()
}
function print (parent, w, d, y, draw, px = 512, py = px) {
	const map = canvasTex(px, py, (c) => {
		c.translate(px / 2, py / 2); c.scale(px / w, py / d)
		draw(c)
	})
	const m = plane(w, d, new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false }), 0, y, 0, parent)
	m.castShadow = m.receiveShadow = false
	return m
}

export function crest (g, r, y, theme) {
	const warm = theme === 'party'
	const ink = warm ? '#ffd784' : '#82c6eb'
	const paper = warm ? ivory : '#ffffff'
	return print(g, 2 * r, 2 * r, y, c => {
		c.scale(r, r)
		c.strokeStyle = ink; c.lineWidth = 0.015
		circle(c, 0, 0, 0.964); circle(c, 0, 0, 0.83)
		c.strokeStyle = paper; c.lineWidth = 0.009
		circle(c, 0, 0, 0.806)
		repeat(c, 32, i => {
			c.fillStyle = i % 2 ? ink : paper
			path(c, [[0, 0.94], [-0.031, 0.895], [0, 0.853], [0.031, 0.895]], true)
			circle(c, 0.085, 0.89, 0.011, true)
		})
		if (theme === 'canes') {
			c.lineWidth = 0.012; c.strokeStyle = ink
			circle(c, 0, 0, 0.37)
			for (const s of sides) {
				c.save(); c.scale(s, 1); c.rotate(0.61)
				c.lineCap = 'round'; c.lineWidth = 0.056
				c.beginPath(); c.moveTo(0, 0.29); c.lineTo(0, -0.17); c.arc(-0.07, -0.17, 0.07, 0, -Math.PI, true)
				c.strokeStyle = paper; c.stroke()
				c.setLineDash([0.054, 0.054]); c.strokeStyle = '#f48f98'; c.stroke(); c.restore()
			}
		} else flake(c, 0, 0, 0.264, warm ? '#ed5160' : paper)
	})
}

export function embroidery (g, w, d, y, color = ivory) {
	print(g, w, d, y, c => {
		c.strokeStyle = color; c.lineWidth = 0.049
		c.strokeRect(-w / 2 + 0.18, -d / 2 + 0.18, w - 0.36, d - 0.36)
		for (const s of sides) {
			for (let x = 0; x < w / 2 - 0.6; x += 1.15) {
				flake(c, x, s * (d / 2 - 0.59), 0.29, color)
				if (x) flake(c, -x, s * (d / 2 - 0.59), 0.29, color)
			}
			for (let z = -d / 2 + 1.5; z < d / 2 - 1; z += 0.64) {
				c.fillStyle = color
				path(c, [[0, -0.19], [0.12, 0], [0, 0.19], [-0.12, 0]].map(([x, dz]) => [s * (w / 2 - 0.51) + x, dz + z]), true)
			}
		}
	})
}

export function course (S, w, length, color, laneCount) {
	const strip = print(S.scene, w, length, 0.044, c => {
		for (const s of sides) {
			c.fillStyle = color; c.fillRect(s * (w / 2 - 0.3) - 0.14, -length / 2, 0.28, length)
			for (let z = -length / 2; z < length / 2; z += 1.4) {
				c.fillStyle = ivory; c.fillRect(s * (w / 2 - 0.3) - 0.14, z, 0.28, 0.58)
			}
		}
		for (let i = 0; i < laneCount; i++) {
			const x = (i - (laneCount - 1) / 2) * 1.8
			c.lineWidth = 0.118; c.strokeStyle = color; c.globalAlpha = 0.42
			for (let z = -length / 2 + 5; z < length / 2; z += 10) {
				for (const d of [0, 0.51]) path(c, [[x - 0.39, z + d], [x, z + d - 0.35], [x + 0.39, z + d]])
			}
		}
	}, 256, 2048)
	strip.position.z = -length / 2
}

export function court (S, r) {
	print(S.scene, r * 2, r * 2, 0.046, c => {
		c.lineWidth = 0.082; c.strokeStyle = '#8fc7e6'
		for (const s of sides) {
			c.beginPath(); c.arc(s * r, 0, r * 0.47, s > 0 ? tau / 4 : -tau / 4, s > 0 ? 3 * tau / 4 : tau / 4); c.stroke()
			path(c, [[0, s * 1.67], [0, s * r]])
			for (const t of sides) flake(c, s * (r - 0.88), t * (r - 0.88), 0.72, '#a9d9ee')
		}
		flake(c, 0, 0, 1.16, '#65b4ce')
	})
}

let icePrint
export function floe (g) {
	if (!icePrint) {
		icePrint = print(g, 2.16, 2.16, 0.008, c => {
			c.lineJoin = 'round'; c.lineWidth = 0.095; c.strokeStyle = '#eefcff'
			c.beginPath(); c.roundRect(-0.97, -0.97, 1.94, 1.94, 0.265); c.stroke()
			c.fillStyle = '#ffffff99'
			for (const x of [-0.35, 0.04]) path(c, [[x, -0.87], [x + 0.18, -0.87], [-0.87, x + 0.18], [-0.87, x]], true)
			flake(c, 0.53, 0.53, 0.28, '#ffffff')
		}, 128)
	} else g.add(icePrint.clone())
}

let fracture
export function crack (g) {
	if (fracture) { const m = fracture.clone(); g.add(m); return m }
	fracture = print(g, 2.2, 2.2, 0.028, c => {
		c.lineJoin = 'round'
		repeat(c, 5, i => {
			const pts = [[0, 0], [0.22, 0.33], [0.06, 0.42], [0.29, 0.65], [i % 2 ? 0.06 : 0.42, 1]]
			c.lineWidth = 0.115; c.strokeStyle = '#fff'; path(c, pts)
			c.lineWidth = 0.061; c.strokeStyle = '#235292'; path(c, pts)
		})
	}, 128)
	return fracture
}

// Evergreen enamel coach roof, brass seams, snow on the outside lip.
export function coach (train, cx, len, width, roof, side) {
	const deck = grp(cx, roof, 0, train)
	const enamel = print(deck, len, width, 0.016, c => {
		c.fillStyle = side > 0 ? '#285873' : '#25516b'
		c.fillRect(-len / 2, -width / 2, len, width)
		for (let x = 0.75 - len / 2; x < len / 2; x += 0.75) {
			c.fillStyle = '#183e59'; c.fillRect(x, -width / 2, 0.033, width)
			c.fillStyle = '#39708a'; c.fillRect(x + 0.036, -width / 2, 0.029, width)
		}
		for (const s of sides) {
			c.fillStyle = gold; c.fillRect(-len / 2, s * (width / 2 - 0.28) - 0.042, len, 0.084)
			c.fillStyle = ivory; c.fillRect(-len / 2, s * (width / 2 - 0.122) - 0.083, len, 0.166)
			for (let x = 0.5; x < len; x += 0.68) {
				c.fillStyle = red; c.fillRect(x - len / 2, s * (width / 2 - 0.122) - 0.083, 0.32, 0.166)
			}
		}
		c.strokeStyle = '#51809b'; c.lineWidth = 0.054
		circle(c, 0, 0, 1.13); flake(c, 0, 0, 0.88, '#598ca5')
	}, 512, 256)
	enamel.material = new THREE.MeshStandardMaterial({ map: enamel.material.map, roughness: 0.74 })
	enamel.receiveShadow = true
	for (const s of sides) {
		const z = s * (width / 2 - 0.029)
		box(len, 0.13, 0.12, gold, 0, -2.34, z, deck, 0.035)
		for (let x = -len / 2 + 1.1; x < len / 2 - 0.8; x += 1.5) {
			box(1.14, 1.12, 0.07, '#382433', x, 2.9 - roof, z - s * 0.106, deck, 0.03)
			box(0.055, 0.93, 0.045, '#9d5942', x, 2.9 - roof, z, deck, 0.015)
			box(1.15, 0.104, 0.18, ivory, x, 3.414 - roof, z, deck, 0.04)
			sph(0.057, gold, x, 1.75 - roof, z, deck)
		}
	}
	fuse(deck)
}

export function bumper (c) {
	const trim = grp(0, 0.45, 0, c)
	for (let i = 0; i < 8; i++) {
		const g = grp(0, 0, 0, trim); g.rotation.y = tau * i / 8
		torus(0.28, 0.037, ivory, 0, 0, 0.85, g).rotation.y = Math.PI / 2
		if (i % 4 === 2) {
			box(0.36, 0.084, 0.11, '#30223e', 0, 0.319, 0.85, g, 0.04)
			for (const s of sides) cyl(0.052, 0.06, 0.128, '#30223e', s * 0.139, 0.265, 0.85, g, 8)
		}
	}
	fuse(trim)
}
