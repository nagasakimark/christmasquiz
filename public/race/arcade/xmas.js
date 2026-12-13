// Christmas pieces for the Christmas versions of the arcade games: snowy scenery, falling snow, fairy lights,
// candy canes, presents, snowmen, decorated trees, houses, and the Christmas rides (reindeer, penguin, sled,
// elf and sleigh). Nothing here is used by the original games.
import { THREE, rand, pick, v3, sph, box, cyl, cone, torus, capsule, grp, plane, canvasTex, pine, fuse, eye, limb, glow, shade, geo, mat, bean } from './engine.js'
import { base, rider, teamHat, put } from './mounts.js'

export const RED = '#e8293b'; export const GREEN = '#1fa463'; export const GOLD = '#ffd23f'; export const SNOW = '#f3f8ff'
export const XPAL = [RED, GREEN, GOLD, '#3a8bff', '#ffffff', '#9b5cff', '#ff8a3d']
const BULBS = ['#ff3b4f', '#ffd23f', '#3ddc6a', '#4aa8ff', '#ff8a3d', '#ff6fd0']

// ---------- skies, ground and weather ----------
export const daySky = (S) => S.sky('#5aa9e6', '#eef6ff')
export const duskSky = (S) => S.sky('#3b3f8f', '#ffc9a8')
export const nightSky = (S, fog = true) => S.sky('#081238', '#2c3f8c', fog)
export function snowGround (S, w = 400, d = 400, x = 0, y = 0, z = 0) { const m = plane(w, d, mat(SNOW, { roughness: 0.9 }), x, y, z); S.add(m); return m }
// a few soft snow drifts scattered about (keep clear of a rectangle if given)
export function drifts (S, n, xr, zr, avoid = () => false) { for (let i = 0; i < n; i++) { let x, z, k = 0; do { x = rand(xr[0], xr[1]); z = rand(zr[0], zr[1]) } while (avoid(x, z) && ++k < 20); const d = sph(rand(0.8, 2), '#ffffff', x, 0, z); d.scale.y = 0.35; S.deco(d) } }

const flakeTex = () => canvasTex(32, 32, (x) => { const g = x.createRadialGradient(16, 16, 0, 16, 16, 15); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32) })
// gentle falling snow that follows the camera
export function snowfall (S, { n = 900, w = 60, h = 30, speed = 2, size = 0.26 } = {}) {
	const pos = new Float32Array(n * 3); const ph = new Float32Array(n)
	for (let i = 0; i < n; i++) { pos[i * 3] = rand(-w / 2, w / 2); pos[i * 3 + 1] = rand(0, h); pos[i * 3 + 2] = rand(-w / 2, w / 2); ph[i] = rand(0, 1) }
	const g = new THREE.BufferGeometry(); const at = new THREE.BufferAttribute(pos, 3); g.setAttribute('position', at)
	const p = new THREE.Points(g, new THREE.PointsMaterial({ size, map: flakeTex(), transparent: true, depthWrite: false })); p.frustumCulled = false; S.add(p)
	S.tick((dt, t) => {
		p.position.set(S.look.x, S.look.y - h * 0.4, S.look.z)
		for (let i = 0; i < n; i++) { const k = i * 3; pos[k + 1] -= speed * dt * (0.6 + ph[i] * 0.8); pos[k] += Math.sin(t * 1.3 + ph[i] * 9) * dt * 0.35; if (pos[k + 1] < 0) pos[k + 1] += h }
		at.needsUpdate = true
	})
	return p
}

// ---------- lights ----------
// a string of twinkling bulbs hanging between points (a sagging wire between each pair)
export function lights (S, pts, { sag = 0.45, gap = 0.55, r = 0.11, cols = BULBS, wire = true } = {}) {
	const spots = []; const out = new THREE.Group(); S.add(out)
	for (let i = 0; i < pts.length - 1; i++) {
		const a = pts[i]; const b = pts[i + 1]; const d = a.distanceTo(b); const k = Math.max(2, Math.round(d / gap))
		for (let j = 0; j < k; j++) { const q = j / k; const p = a.clone().lerp(b, q); p.y -= Math.sin(q * Math.PI) * sag * Math.min(1, d / 4); spots.push(p) }
		if (wire) { const w = cyl(0.025, 0.025, d, '#2b3a2b', (a.x + b.x) / 2, (a.y + b.y) / 2 - sag * 0.5 * Math.min(1, d / 4), (a.z + b.z) / 2, out, 4); w.castShadow = false; w.quaternion.setFromUnitVectors(v3(0, 1, 0), b.clone().sub(a).normalize()) }
	}
	spots.push(pts[pts.length - 1].clone())
	const m = new THREE.InstancedMesh(geo('bulb', () => new THREE.SphereGeometry(1, 8, 6)), new THREE.MeshBasicMaterial({ color: '#ffffff' }), spots.length)
	const M = new THREE.Matrix4(); const base = spots.map((_, i) => new THREE.Color(cols[i % cols.length])); const dim = new THREE.Color()
	spots.forEach((p, i) => { M.makeScale(r, r * 1.3, r).setPosition(p); m.setMatrixAt(i, M); m.setColorAt(i, base[i]) })
	out.add(m); let next = 0
	S.tick((dt, t) => { if ((next -= dt) > 0) return; next = 0.28; base.forEach((c, i) => { const on = Math.sin(t * 2.2 + i * 1.7) > -0.55; m.setColorAt(i, on ? c : dim.copy(c).multiplyScalar(0.3)) }); m.instanceColor.needsUpdate = true })
	return out
}
// lights along a straight run, hung from posts every `step`
export function lightRun (S, a, b, step = 4, opts) { const d = a.distanceTo(b); const k = Math.max(1, Math.round(d / step)); const pts = []; for (let i = 0; i <= k; i++) pts.push(a.clone().lerp(b, i / k)); return lights(S, pts, opts) }

// ---------- decorations ----------
const caneTex = () => { const t = canvasTex(64, 64, (x) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, 64, 64); x.fillStyle = RED; for (let k = -2; k < 4; k++) { x.beginPath(); x.moveTo(k * 32, 0); x.lineTo(k * 32 + 16, 0); x.lineTo(k * 32 + 48, 64); x.lineTo(k * 32 + 32, 64); x.fill() } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t }
let caneMat = null
export function caneMaterial () { if (!caneMat) caneMat = new THREE.MeshStandardMaterial({ map: caneTex(), roughness: 0.3 }); return caneMat }
// a candy cane, hook at the top (h = height, r = thickness)
export function candyCane (h = 2.4, r = 0.13, hook = true) {
	const key = `cane${h},${r},${hook}`
	const g = geo(key, () => {
		const pts = [v3(0, 0, 0), v3(0, h * 0.5, 0), v3(0, h - (hook ? h * 0.18 : 0), 0)]
		if (hook) { const R = h * 0.16; for (let k = 1; k <= 8; k++) { const a = k / 8 * Math.PI; pts.push(v3(R - Math.cos(a) * R, h - h * 0.18 + Math.sin(a) * R, 0)) } pts.push(v3(R * 2, h - h * 0.3, 0)) }
		const curve = new THREE.CatmullRomCurve3(pts); const tg = new THREE.TubeGeometry(curve, 40, r, 10, false)
		const uv = tg.attributes.uv; const len = curve.getLength(); for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * len / (r * 7)); return tg
	})
	const m = new THREE.Mesh(g, caneMaterial()); m.castShadow = true; return m
}
// a straight candy-striped post
export function canePost (h = 3, r = 0.16) { const m = new THREE.Mesh(geo(`cpost${h},${r}`, () => { const c = new THREE.CylinderGeometry(r, r, h, 14, 1); const uv = c.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * h / (r * 7)); return c }), caneMaterial()); m.position.y = h / 2; m.castShadow = true; const g = grp(); g.add(m); return g }
// a straight candy-striped bar lying along x, centred
export function caneBar (len = 3, r = 0.2) { const m = new THREE.Mesh(geo(`cbar${len},${r}`, () => { const c = new THREE.CylinderGeometry(r, r, len, 14, 1); const uv = c.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * len / (r * 7)); c.rotateZ(Math.PI / 2); return c }), caneMaterial()); m.castShadow = true; return m }
// a wrapped present with ribbon and a bow
export function present (w = 1, h = 1, d = 1, paper = pick(XPAL.filter((c) => c !== '#ffffff')), ribbon = null) {
	const rb = ribbon || (paper === GOLD ? RED : paper === RED ? GOLD : '#ffffff')
	const g = grp(); box(w, h, d, paper, 0, h / 2, 0, g, Math.min(w, h, d) * 0.08)
	box(w * 0.18, h + 0.02, d + 0.02, rb, 0, h / 2, 0, g, 0.02); box(w + 0.02, h + 0.02, d * 0.18, rb, 0, h / 2, 0, g, 0.02)
	const s = Math.min(w, d) * 0.22; [-1, 1].forEach((k) => { const l = torus(s, s * 0.32, rb, k * s * 0.9, h + s * 0.55, 0, g); l.rotation.y = Math.PI / 2; l.rotation.z = k * 0.5 }); sph(s * 0.38, rb, 0, h + s * 0.25, 0, g)
	fuse(g); return g
}
export function presentPile (n = 3, s = 1) { const g = grp(); for (let k = 0; k < n; k++) { const w = rand(0.7, 1.2) * s; const p = present(w, rand(0.6, 1.1) * s, rand(0.7, 1.1) * s); p.position.set((k - (n - 1) / 2) * 1.05 * s + rand(-0.15, 0.15), 0, rand(-0.3, 0.3)); p.rotation.y = rand(-0.5, 0.5); g.add(p) } return g }
// a friendly snowman
export function snowman (s = 1, scarf = RED) {
	const g = grp(); sph(0.9, '#ffffff', 0, 0.8, 0, g); sph(0.65, '#ffffff', 0, 2, 0, g); sph(0.45, '#ffffff', 0, 2.9, 0, g)
	cone(0.1, 0.5, '#ff8a3d', 0, 2.9, 0.55, g, 8).rotation.x = Math.PI / 2
	;[-1, 1].forEach((k) => { sph(0.06, '#2a2150', k * 0.15, 3.02, 0.4, g); const a = cyl(0.04, 0.04, 1, '#7a4a2a', k * 0.95, 2.1, 0, g, 5); a.rotation.z = -k * 1.0 })
	for (let k = 0; k < 3; k++) sph(0.07, '#2a2150', 0, 1.75 + k * 0.25, 0.63 - Math.abs(k - 1) * 0.03, g)
	torus(0.45, 0.11, scarf, 0, 2.5, 0, g).rotation.x = Math.PI / 2; box(0.18, 0.55, 0.06, scarf, 0.25, 2.25, 0.42, g, 0.03)
	cyl(0.45, 0.45, 0.06, '#2a2150', 0, 3.27, 0, g, 16); cyl(0.3, 0.3, 0.45, '#2a2150', 0, 3.5, 0, g, 16); cyl(0.31, 0.31, 0.1, RED, 0, 3.33, 0, g, 16)
	g.scale.setScalar(s); fuse(g); return g
}
// a Christmas tree with baubles and a star (lit = add twinkling lights, needs S)
export function xtree (s = 1, S = null) {
	const g = pine(1, true); const tiers = [[1.2, 1], [0.95, 1.75], [0.65, 2.4]]
	tiers.forEach(([r, y], k) => { for (let i = 0; i < 6 - k; i++) { const a = i / (6 - k) * Math.PI * 2 + k; sph(0.11, pick([RED, GOLD, '#3a8bff', '#ff6fd0', '#ffffff']), Math.cos(a) * r * 0.62, y - 0.15, Math.sin(a) * r * 0.62, g) } })
	const st = new THREE.Mesh(geo('treestar', () => { const sh = new THREE.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 0.13 : 0.3; const a = k / 10 * Math.PI * 2 + Math.PI / 2; sh[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r) } return new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: false }) }), glow(GOLD)); st.position.set(0, 3.05, -0.04); g.add(st)
	g.scale.setScalar(s)
	if (S) { const pts = []; for (let k = 0; k <= 16; k++) { const q = k / 16; const y = 0.9 + q * 1.9; const r = (1.15 - q * 0.75); const a = q * Math.PI * 5; pts.push(v3(Math.cos(a) * r, y, Math.sin(a) * r)) } const l = lights(S, pts, { sag: 0, gap: 0.3, r: 0.06, wire: false }); g.add(l) }
	return g
}
// a snowy house with lit windows and a strip of lights under the roof
export function house (S, w = 5, h = 3.6, d = 4, wall = pick(['#e86a5a', '#f2c46b', '#8ec6e8', '#b98be0', '#f4efe6'])) {
	const g = grp(); box(w, h, d, wall, 0, h / 2, 0, g, 0.15)
	// a pitched roof: the gable (a triangle in the wall colour) under two snowy slopes that meet at the ridge
	const rh = d * 0.42; const slope = Math.atan2(rh, d / 2); const L = Math.hypot(d / 2, rh) + 0.55
	const gable = new THREE.Mesh(geo(`gable${w},${d},${rh}`, () => { const sh = new THREE.Shape(); sh.moveTo(-d / 2, 0); sh.lineTo(d / 2, 0); sh.lineTo(0, rh); sh.closePath(); const ge = new THREE.ExtrudeGeometry(sh, { depth: w, bevelEnabled: false }); ge.rotateY(Math.PI / 2); ge.translate(-w / 2, 0, 0); return ge }), mat(wall)); gable.position.y = h; gable.castShadow = gable.receiveShadow = true; g.add(gable)
	;[-1, 1].forEach((k) => { const r = box(w + 0.6, 0.3, L, '#ffffff', 0, h + rh / 2 + 0.16 * Math.cos(slope), k * (d / 4 + 0.16 * Math.sin(slope)), g, 0.1); r.rotation.x = k * slope })
	box(0.75, rh * 0.9, 0.75, '#8a4b3b', w * 0.28, h + rh * 0.75, -d * 0.2, g, 0.05); box(0.9, 0.25, 0.9, '#ffffff', w * 0.28, h + rh * 1.2 + 0.1, -d * 0.2, g, 0.08)
	box(1, 1.9, 0.1, '#6b3a1e', 0, 0.95, d / 2 + 0.02, g, 0.05); sph(0.07, GOLD, 0.3, 0.95, d / 2 + 0.1, g)
	;[-1, 1].forEach((k) => { const win = new THREE.Mesh(geo('win', () => new THREE.PlaneGeometry(0.9, 0.8)), glow('#ffe39a')); win.position.set(k * w * 0.3, h * 0.55, d / 2 + 0.03); g.add(win); box(1.05, 0.08, 0.06, '#ffffff', k * w * 0.3, h * 0.55, d / 2 + 0.06, g, 0.02); box(0.08, 0.95, 0.06, '#ffffff', k * w * 0.3, h * 0.55, d / 2 + 0.06, g, 0.02) })
	const wr = torus(0.32, 0.12, GREEN, 0, 2.25, d / 2 + 0.08, g); void wr; sph(0.08, RED, 0, 2.0, d / 2 + 0.15, g)
	fuse(g)
	if (S) { const l = lights(S, [v3(-w / 2 - 0.2, h + 0.05, d / 2 + 0.25), v3(w / 2 + 0.2, h + 0.05, d / 2 + 0.25)], { sag: 0.25, gap: 0.45, r: 0.09 }); g.add(l) }
	return g
}
// an arch of evergreen with bows and lights, on candy-cane posts (like the race arch)
export function wreathArch (S, width, h = 6) {
	const g = grp()
	;[-1, 1].forEach((s) => { const p = canePost(h, 0.45); p.position.x = s * (width / 2 + 0.7); g.add(p) })
	const top = torus(width / 2 + 0.7, 0.55, '#1c8a4a', 0, h, 0, g, Math.PI); top.scale.y = 0.45
	for (let k = 0; k <= 10; k++) { const a = k / 10 * Math.PI; const x = Math.cos(a) * (width / 2 + 0.7); const y = h + Math.sin(a) * (width / 2 + 0.7) * 0.45; sph(0.22, k % 2 ? RED : GOLD, x, y, 0.45, g) }
	const bow = grp(0, h + (width / 2 + 0.7) * 0.45, 0.55, g); [-1, 1].forEach((k) => { const l = torus(0.45, 0.16, RED, k * 0.42, 0, 0, bow); l.rotation.z = k * 0.4 }); sph(0.25, RED, 0, 0, 0.05, bow)
	return g
}
// a red and white stripe line across a track (instead of the chequered flag line)
export function candyLine (width, depth = 1.2, y = 0.03) {
	const t = canvasTex(256, 32, (x) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? RED : '#ffffff'; x.beginPath(); x.moveTo(i * 16, 0); x.lineTo(i * 16 + 16, 0); x.lineTo(i * 16 + 8, 32); x.lineTo(i * 16 - 8, 32); x.fill() } x.fillStyle = RED; x.beginPath(); x.moveTo(256, 0); x.lineTo(256 + 16, 0); x.lineTo(248, 32); x.lineTo(240, 32); x.fill() })
	t.wrapS = THREE.RepeatWrapping; t.repeat.x = width / 4
	return plane(width, depth, new THREE.MeshStandardMaterial({ map: t, roughness: 0.55 }), 0, y, 0)
}
export const XBUNT = [RED, GREEN, GOLD, '#ffffff']
// big wrapped-up rocks / snow boulders / fallen tree for tracks
export function snowLog (w) { const g = grp(); const l = cyl(0.38, 0.38, w, '#8a5a3b', 0, 0.38, 0, g, 16); l.rotation.z = Math.PI / 2; const s = sph(1, '#ffffff', 0, 0.68, 0, g); s.scale.set(w * 0.48, 0.14, 0.3); fuse(g); return g }
export function snowmanOb (w) { const g = snowman(0.62, pick([RED, GREEN, '#3a8bff'])); return g }
export function giftOb (w) { const g = grp(); const p = present(w * 0.9, 0.9, 0.9); g.add(p); return g }
export function driftOb (w) { const g = grp(); const d = sph(1, '#ffffff', 0, 0, 0, g); d.scale.set(w * 0.55, 0.75, 0.7); return g }
export function iceOb (w) { const g = grp(); const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, 1.6), new THREE.MeshStandardMaterial({ color: '#cdeeff', roughness: 0.05, metalness: 0.2 })); m.position.y = 0.04; g.add(m); for (let k = 0; k < 3; k++) { const c = box(0.05, 0.02, rand(0.6, 1.2), '#ffffff', rand(-w / 3, w / 3), 0.08, rand(-0.4, 0.4), g, 0.01); c.rotation.y = rand(-1, 1) } return g }

// ---------- the Christmas rides ----------
// a reindeer (moves like the horse); every fifth one has a shiny red nose
export function reindeer (team, i = 0) {
	const root = base(team, 'horse'); const u = root.userData; const b = u.body
	const [coat, dark, nose] = [['#a8693d', '#5a341c', '#3a2214'], ['#8d5a36', '#4a2c18', '#3a2214'], ['#b97c4b', '#6b4026', '#3a2214']][i % 3]
	const red = i % 5 === 0
	sph(1, coat, 0, 1, -0.12, b).scale.set(0.55, 0.52, 0.8); sph(1, '#f2e2c8', 0, 0.88, 0.1, b).scale.set(0.42, 0.36, 0.6)
	const neck = capsule(0.25, 0.4, coat, 0, 1.4, 0.55, b); neck.rotation.x = 0.5
	sph(0.4, coat, 0, 1.85, 0.82, b); const mz = sph(1, '#d9b48a', 0, 1.72, 1.15, b); mz.scale.set(0.27, 0.23, 0.27)
	const nz = sph(red ? 0.15 : 0.11, red ? '#ff2a2a' : nose, 0, 1.78, 1.42, b); if (red) nz.material = new THREE.MeshStandardMaterial({ color: '#ff2a2a', emissive: '#ff1a1a', emissiveIntensity: 0.9 })
	;[-1, 1].forEach((s) => {
		const e = cone(0.12, 0.3, coat, s * 0.3, 2.1, 0.72, b); e.rotation.z = -s * 1.1; u.eyes.push(eye(b, s * 0.2, 1.96, 1.13, 1))
		// antlers
		const a = grp(s * 0.17, 2.18, 0.7, b); a.rotation.z = -s * 0.35; cyl(0.05, 0.06, 0.6, '#c9a27a', 0, 0.3, 0, a, 6); const t1 = cyl(0.04, 0.05, 0.32, '#c9a27a', s * 0.1, 0.42, 0.06, a, 6); t1.rotation.z = -s * 0.9; const t2 = cyl(0.04, 0.05, 0.3, '#c9a27a', 0, 0.62, -0.1, a, 6); t2.rotation.x = -0.6; const t3 = cyl(0.035, 0.04, 0.26, '#c9a27a', s * 0.06, 0.62, 0.08, a, 6); t3.rotation.z = -s * 0.5
	})
	sph(0.16, '#ffffff', 0, 1.15, -0.95, b)
	// collar of jingle bells, saddle in the team colour
	const col = torus(0.3, 0.07, RED, 0, 1.5, 0.66, b); col.rotation.x = 1.1; for (let k = -2; k <= 2; k++) sph(0.08, GOLD, k * 0.12, 1.32, 0.86 - Math.abs(k) * 0.04, b)
	box(0.9, 0.12, 0.68, team.color, 0, 1.46, -0.15, b, 0.05); box(0.92, 0.05, 0.7, GOLD, 0, 1.4, -0.15, b, 0.02)
	;[[-0.27, 0.4], [0.27, 0.4], [-0.27, -0.55], [0.27, -0.55]].forEach(([x, z]) => { const l = limb(b, x, 0.72, z, 0.4, coat, 0.14); cyl(0.16, 0.18, 0.17, dark, 0, -0.62, 0, l); u.legs.push(l) })
	const rd = rider(team, b, 1.5, -0.2, 0.9); u.rider = rd; u.hat = rd.h; u.hatSlot = { p: rd.r, y: rd.hy, s: 0.62 }
	fuse(b, [...u.eyes, ...u.legs, rd.r, nz])
	return root
}
// a penguin to ride; its flippers flap and it can belly-slide (u.slide = 0..1)
export function penguin (team, i = 0) {
	const root = base(team, 'penguin'); const u = root.userData; const b = u.body
	const bodyC = ['#2a2d3e', '#33364a', '#252838'][i % 3]
	sph(1, bodyC, 0, 0.95, 0, b).scale.set(0.72, 0.9, 0.7); sph(1, '#ffffff', 0, 0.9, 0.22, b).scale.set(0.56, 0.74, 0.52)
	sph(0.48, bodyC, 0, 1.82, 0.12, b); const face = sph(1, '#ffffff', 0, 1.78, 0.4, b); face.scale.set(0.32, 0.27, 0.16)
	const bk = cone(0.11, 0.3, '#ff9f1c', 0, 1.72, 0.66, b, 8); bk.rotation.x = Math.PI / 2
	u.eyes.push(eye(b, -0.13, 1.88, 0.52, 0.7), eye(b, 0.13, 1.88, 0.52, 0.7))
	torus(0.4, 0.09, team.color, 0, 1.45, 0.08, b).rotation.x = Math.PI / 2 + 0.15; box(0.16, 0.45, 0.08, team.color, 0.22, 1.25, 0.45, b, 0.03)
	;[-1, 1].forEach((s) => { const w = grp(s * 0.66, 1.25, 0, b); const f = sph(1, bodyC, 0, -0.35, 0, w); f.scale.set(0.1, 0.42, 0.26); u.arms.push(w) })
	;[-1, 1].forEach((s) => { const l = grp(s * 0.26, 0.2, 0.1, b); const f = sph(1, '#ff9f1c', 0, -0.12, 0.15, l); f.scale.set(0.2, 0.07, 0.28); u.legs.push(l) })
	const rd = rider(team, b, 2.12, -0.22, 0.78); u.rider = rd; u.hat = rd.h; u.hatSlot = { p: rd.r, y: rd.hy, s: 0.62 }
	fuse(b, [...u.eyes, ...u.legs, ...u.arms, rd.r])
	return root
}
// a wooden toboggan with the rider sat on it
export function sled (team, i = 0) {
	const root = base(team, 'sled'); const u = root.userData; const b = u.body
	const wood = ['#c98b55', '#b5773f', '#d9a06a'][i % 3]
	for (let k = 0; k < 5; k++) box(0.95, 0.08, 0.3, k % 2 ? wood : shade(wood, -0.12), 0, 0.42, -0.85 + k * 0.33, b, 0.03)
	;[-1, 1].forEach((s) => {
		const run = grp(s * 0.4, 0, 0, b); box(0.07, 0.06, 1.9, team.color, 0, 0.08, -0.05, run, 0.02)
		const curl = torus(0.25, 0.05, team.color, 0, 0.33, 0.9, run, Math.PI * 1.2); curl.rotation.y = Math.PI / 2; curl.rotation.z = -0.4
		for (const z of [-0.6, 0.2]) box(0.06, 0.34, 0.06, team.color, 0, 0.25, z, run, 0.02)
	})
	const rope = torus(0.38, 0.03, '#f2e2c8', 0, 0.75, 0.8, b, Math.PI); rope.rotation.x = -0.6
	const rd = rider(team, b, 0.64, -0.15, 1.05); u.rider = rd; u.hat = rd.h; u.hatSlot = { p: rd.r, y: rd.hy, s: 0.62 }
	fuse(b, [...u.eyes, rd.r])
	return root
}
// an elf: the team's bean with pointy ears, a collar of bells and (if the team has no hat) a pointy elf hat
export function elf (team) {
	const c = bean(team, { hatKind: team.hat || null }); const u = c.userData; const b = u.body
	;[-1, 1].forEach((s) => { const e = cone(0.11, 0.42, '#ffd9b8', s * 0.52, 1.42, 0.05, b, 8); e.rotation.z = -s * 1.25 })
	for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; const tri = cone(0.12, 0.2, k % 2 ? RED : GREEN, Math.sin(a) * 0.5, 0.98, Math.cos(a) * 0.44, b, 4); tri.rotation.x = Math.PI }
	if (!team.hat) { const h = grp(0, DUDE_TOP_ELF, 0, b); const hc = cone(0.42, 0.95, team.color, 0, 0.45, 0, h); hc.rotation.z = -0.35; cyl(0.44, 0.44, 0.14, '#ffffff', 0, 0.02, 0, h); sph(0.11, GOLD, 0.32, 0.88, 0, h); u.hatSlot = { p: b, y: DUDE_TOP_ELF, s: 0.9 }; u.elfHat = h }
	return c
}
const DUDE_TOP_ELF = 1.75
// a flying sleigh pulled by a reindeer out in front (faces +z), with a sparkly trail behind (u.flame)
export function sleigh (team) {
	const root = base(team, 'sleigh'); const u = root.userData; const b = u.body
	const s = grp(0, 0, 0, b); s.rotation.x = -0.1
	box(1.1, 0.55, 1.5, team.color, 0, 0.45, 0, s, 0.2); box(1.12, 0.12, 1.52, GOLD, 0, 0.74, 0, s, 0.04); box(1.1, 0.9, 0.3, team.color, 0, 0.75, -0.7, s, 0.12); box(1.12, 0.1, 0.32, GOLD, 0, 1.22, -0.7, s, 0.04)
	;[-1, 1].forEach((k) => { box(0.06, 0.06, 1.8, GOLD, k * 0.45, 0, 0.05, s, 0.02); const curl = torus(0.22, 0.05, GOLD, k * 0.45, 0.22, 0.95, s, Math.PI * 1.3); curl.rotation.y = Math.PI / 2; curl.rotation.z = -0.5; for (const z of [-0.5, 0.4]) box(0.05, 0.3, 0.05, GOLD, k * 0.45, 0.15, z, s, 0.02) })
	const sack = sph(0.34, '#b5281f', 0.25, 1.3, -0.85, s); sack.scale.set(0.34, 0.4, 0.3); const pr = present(0.3, 0.26, 0.3, GREEN); pr.position.set(-0.3, 1.2, -0.75); s.add(pr)
	const rd = rider(team, s, 0.85, 0.15, 1); u.rider = rd; u.hat = rd.h; u.hatSlot = { p: rd.r, y: rd.hy, s: 0.62 }
	// the reindeer, galloping through the air in front
	const d = grp(0, 0.75, 2.5, b); const coat = '#a8693d'
	sph(1, coat, 0, 0, 0, d).scale.set(0.32, 0.32, 0.55); const nk = capsule(0.13, 0.3, coat, 0, 0.3, 0.42, d); nk.rotation.x = 0.7
	sph(0.2, coat, 0, 0.55, 0.62, d); sph(0.065, '#ff2a2a', 0, 0.52, 0.82, d)
	;[-1, 1].forEach((k) => { const a = cyl(0.03, 0.03, 0.35, '#c9a27a', k * 0.1, 0.82, 0.55, d, 5); a.rotation.z = -k * 0.4; const t = cyl(0.025, 0.025, 0.15, '#c9a27a', k * 0.16, 0.88, 0.62, d, 5); t.rotation.z = -k * 1.1; u.eyes.push(eye(d, k * 0.09, 0.6, 0.79, 0.45)) })
	u.deerLegs = [[-0.12, 0.3], [0.12, 0.3], [-0.12, -0.3], [0.12, -0.3]].map(([x, z]) => { const l = grp(x, -0.15, z, d); cyl(0.045, 0.04, 0.42, '#5a341c', 0, -0.2, 0, l, 5); return l })
	const harness = torus(0.28, 0.05, RED, 0, 0.05, 0.25, d); harness.rotation.x = 1.3; sph(0.06, GOLD, 0, -0.18, 0.32, d)
	;[-0.25, 0.25].forEach((x) => { const r = cyl(0.015, 0.015, 1.9, '#5a341c', x, 0.85, 1.45, b, 4); r.rotation.x = Math.PI / 2 - 0.08 })
	u.deer = d
	const flame = grp(0, 0.35, -1.05, root); const ms = [glow('#fff3a0'), glow('#ffd23f'), glow('#ffffff')]
	for (let k = 0; k < 6; k++) { const sp = new THREE.Mesh(geo('spark', () => new THREE.OctahedronGeometry(0.16, 0)), ms[k % 3]); sp.position.set(rand(-0.25, 0.25), rand(-0.2, 0.2), -k * 0.32); flame.add(sp) }
	u.flame = flame
	void put; void teamHat
	fuse(b, [...u.eyes, rd.r, d, s])
	return root
}
