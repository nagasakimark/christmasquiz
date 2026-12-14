// The Christmas launcher redirects imports here. Reuse the original exports unless overridden below.
export * from '../xmas.js?original'
import { lights, RED, GOLD, GREEN } from '../xmas.js?original'
import { THREE, v3, grp, geo, glow, fuse, cyl, sph, torus, box, pick, rand } from './shapes.js'
import { form } from './models.js'

const spruce = '#087961'
const cream = '#fff7dc'
const berry = '#df2143'
const mint = '#35d8b2'
const colors = [berry, GOLD, mint, '#6890ff', '#fa7899']

// Share a single baked model across the entire course, including distant trees.
let tree
function fir () {
	const g = grp()
	cyl(0.15, 0.22, 0.78, '#874534', 0, 0.39, 0, g, 9)
	const bead = geo('preview-bauble', () => new THREE.SphereGeometry(0.116, 7, 5))
	for (const [i, r, y, h, color] of [[0, 1.16, 0.44, 1.42, '#086457'], [1, 0.91, 1.1, 1.28, spruce], [2, 0.66, 1.77, 1.21, '#12a578']]) {
		const tier = grp(0, y, 0, g)
		tier.scale.set(r, h, r)
		form(tier, color, [[0, 0, 0], [0, 0.86, 0.86], [0.06, 1, 1], [0.14, 0.97, 0.97], [0.56, 0.47, 0.47], [1, 0, 0]], 14)
		form(tier, '#f5fdff', [[0.3, 0, 0], [0.32, 0.76, 0.76], [0.37, 0.8, 0.8], [0.47, 0.69, 0.69], [0.97, 0.1, 0.1], [1.02, 0, 0]], 14)
		for (let j = 0; j < 8 - i; j++) {
			const a = j * Math.PI * 2 / (8 - i) + i * 0.47
			const b = sph(1, colors[(j + 2 * i) % colors.length], Math.sin(a) * r * 0.9, y + 0.21 * h, Math.cos(a) * r * 0.9, g)
			b.geometry = bead
		}
	}
	fuse(g)
	const star = new THREE.Shape()
	for (let k = 0; k < 10; k++) {
		const r = k % 2 ? 0.163 : 0.33; const a = k * Math.PI / 5
		star[k ? 'lineTo' : 'moveTo'](r * Math.sin(a), r * Math.cos(a))
	}
	const topper = new THREE.Mesh(new THREE.ExtrudeGeometry(star, { depth: 0.08, bevelThickness: 0.03, bevelSize: 0.018, bevelSegments: 1 }), glow('#ffdf53'))
	topper.position.set(0, 3.05, -0.04); g.add(topper)
	return g
}

export function xtree (scale = 1, S = null) {
	tree ??= fir()
	const g = tree.clone()
	g.scale.setScalar(scale)
	if (S) {
		const points = []
		for (let i = 0; i <= 24; i++) {
			const a = i * Math.PI / 4; const r = 1.19 - i * 0.032
			points.push(v3(r * Math.sin(a), 0.67 + i * 0.078, r * Math.cos(a)))
		}
		g.add(lights(S, points, { sag: 0, gap: 0.29, r: 0.052, wire: false, cols: ['#fff4ac', '#ff8071', '#fff7d1'] }))
	}
	return g
}

export function present (w = 1, h = 1, d = 1, paper = pick(colors), ribbon = null) {
	const rb = ribbon || (paper === GOLD ? berry : paper === RED || paper === berry ? GOLD : cream)
	const g = grp(); const s = Math.min(w, d); const bevel = Math.min(s, h) * 0.055
	box(w, h * 0.86, d, paper, 0, h * 0.43, 0, g, bevel)
	box(w * 1.055, h * 0.19, d * 1.055, paper, 0, h * 0.905, 0, g, bevel)
	for (const [a, b, c] of [[w * 1.06, h + 0.012, s * 0.16], [s * 0.16, h + 0.016, d * 1.06]]) box(a, b, c, rb, 0, h / 2, 0, g, bevel * 0.5)
	const bow = grp(0, h, 0, g); bow.scale.setScalar(s); bow.rotation.y = 0.36
	for (const k of [-1, 1]) {
		const loop = torus(0.15, 0.047, rb, k * 0.155, 0.105, 0, bow)
		loop.scale.set(1.14, 0.56, 1.45); loop.rotation.z = k * 0.42
	}
	sph(0.092, rb, 0, 0.093, 0, bow)
	return fuse(g)
}

export function presentPile (n = 3, s = 1) {
	const g = grp()
	for (let k = 0; k < n; k++) {
		const w = rand(0.7, 1.2) * s
		const p = present(w, rand(0.6, 1.1) * s, rand(0.7, 1.1) * s, colors[k % colors.length])
		p.position.set((k - (n - 1) / 2) * 1.05 * s, 0, rand(-0.3, 0.3)); p.rotation.y = rand(-0.5, 0.5); g.add(p)
	}
	return g
}

// Round two-ball snowman with a bobble hat and matching scarf.
const snowmen = new Map()
export function snowman (scale = 1, scarf = RED) {
	if (!snowmen.has(scarf)) {
		const g = grp()
		sph(1.01, '#f3fbff', 0, 0.98, 0, g).scale.y = 1.14
		sph(0.85, '#ffffff', 0, 2.38, 0, g)
		for (const s of [-1, 1]) {
			sph(0.082, '#312545', s * 0.29, 2.44, 0.79, g)
			sph(0.12, '#ff9296', s * 0.49, 2.26, 0.68, g).scale.set(0.14, 0.075, 0.06)
			cyl(0.05, 0.063, 1.03, '#804631', s * 1.08, 1.56, 0, g, 7).rotation.z = -s * 0.88
			cyl(0.035, 0.046, 0.35, '#804631', s * 1.31, 1.89, 0, g, 7).rotation.z = -s * 0.12
		}
		for (let i = -2; i <= 2; i++) sph(0.037, '#312545', 0.113 * i, 2.06 + i * i * 0.026, 0.79, g)
		cyl(0.018, 0.111, 0.37, '#ff7b13', 0, 2.3, 0.98, g, 12).rotation.x = 1.65
		for (const y of [0.63, 1.02, 1.41]) sph(0.085, '#253255', 0, y, 1 - (y - 1) ** 2 * 0.4, g)
		torus(0.71, 0.154, scarf, 0, 1.8, 0, g).rotation.x = Math.PI / 2
		box(0.25, 0.73, 0.13, scarf, 0.39, 1.49, 0.84, g, 0.05).rotation.x = -0.28
		const hat = grp(0, 2.86, 0, g); hat.rotation.z = -0.17
		sph(0.74, scarf, 0, 0, 0, hat)
		torus(0.717, 0.114, scarf, 0, 0, 0, hat).rotation.x = Math.PI / 2
		torus(0.638, 0.042, cream, 0, 0.354, 0, hat).rotation.x = Math.PI / 2
		sph(0.207, cream, 0, 0.78, 0, hat)
		snowmen.set(scarf, fuse(g))
	}
	const g = snowmen.get(scarf).clone()
	g.scale.setScalar(scale)
	return g
}
export function snowmanOb () { return snowman(0.62, pick([RED, GREEN, '#3a8bff'])) }
export function giftOb (w) { return present(w, 0.9, 0.9) }
export { reindeer, penguin, sled, sleigh } from './rides.js'

// Little gingerbread chalets. Build each size once, then scale to the requested lot.
// Keep the chimney coordinates used for delivery targets in Sleigh Flight.
const cottages = new Map()
export function house (S, w = 5, h = 3.6, d = 4, wall = pick(['#ba5543', '#e29752', '#428d99', '#d36c64', '#745789'])) {
	if (!cottages.has(wall)) {
		const house = grp()
		const timber = '#703741'
		const pane = '#ffcf67'
		const block = (w, h, d, color, x, y, z) => box(w, h, d, color, x, y, z, house, 0)
		block(5, 4, 4, wall, 0, 2, 0)
		block(5.16, 0.26, 4.16, cream, 0, 0.13, 0)
		const gable = geo('chalet-gable', () => {
			const triangle = new THREE.Shape()
			triangle.moveTo(-2, 0); triangle.lineTo(2, 0); triangle.lineTo(0, 1.68); triangle.closePath()
			return new THREE.ExtrudeGeometry(triangle, { depth: 5, bevelEnabled: false }).rotateY(Math.PI / 2).translate(-2.5, 4, 0)
		})
		house.add(new THREE.Mesh(gable, new THREE.MeshStandardMaterial({ color: wall })))
		for (const s of [-1, 1]) {
			block(5.61, 0.26, 3.19, timber, 0, 4.73, s * 1.124).rotation.x = s * 0.699
			box(5.7, 0.34, 3.24, '#fffaff', 0, 4.99, s * 1.195, house, 0.11).rotation.x = s * 0.699
			block(0.16, 3.71, 0.16, cream, s * 2.44, 2, 1.98)
			const x = s * 1.54
			block(1.21, 1.47, 0.12, timber, x, 2.07, 2.01)
			block(1.01, 1.26, 0.065, pane, x, 2.07, 2.09)
			block(0.085, 1.33, 0.07, cream, x, 2.07, 2.134)
			block(1.1, 0.086, 0.07, cream, x, 2.18, 2.134)
			block(1.36, 0.144, 0.35, '#ffffff', x, 1.38, 2.13)
			block(0.064, 1.22, 1.12, pane, s * 2.51, 2.12, 0)
			block(0.078, 1.25, 0.099, timber, s * 2.55, 2.12, 0)
			block(0.078, 0.092, 1.15, timber, s * 2.55, 2.19, 0)
		}
		block(1.34, 2.5, 0.2, cream, 0, 1.25, 2.043)
		block(1.09, 2.36, 0.14, spruce, 0, 1.18, 2.139)
		sph(0.085, GOLD, 0.34, 1.02, 2.24, house)
		torus(0.296, 0.08, berry, 0, 1.78, 2.24, house)
		block(0.77, 1.57, 0.76, '#a44837', 1.4, 5.23, -0.8)
		block(1, 0.2, 1, cream, 1.4, 6.07, -0.8)
		cottages.set(wall, fuse(house))
	}
	const g = cottages.get(wall).clone()
	S?.direction?.cottage?.(g)
	// Separate eave and roof scaling would distort the silhouette. Align the
	// chimney top to the delivery point, allowing the eaves to vary slightly.
	g.scale.set(w / 5, (h + d * 0.504 + 0.18) / 6.17, d / 4)
	if (S) g.add(lights(S, [v3(-2.58, 3.61, 2.35), v3(2.58, 3.61, 2.35)], { wire: false, sag: 0.26, r: 0.098, gap: 0.43, cols: ['#ffe9a9', '#ff6974', '#ffeca8', '#71ffd9'] }))
	return g
}
