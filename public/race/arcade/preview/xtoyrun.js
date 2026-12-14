import { course } from './paint.js'
// Christmas version of Bean Run: Santa's toy factory course. Same obstacles in Christmas colours, candy canes and presents.
import { THREE, rand, pick, shuffle, clamp, lerp, v3, sph, box, cyl, cone, torus, capsule, grp, plane, arch, checker, balloon, cloud, eye, sfx, ordinal, PAL, jn } from './shapes.js'
import { finishTimes } from '../lanerace.js'
import { RED, GREEN, GOLD, SNOW, candyLine, wreathArch, present, presentPile, xtree, snowfall, lights, candyCane, caneBar } from '../xmas.js'

const XP = [RED, GREEN, GOLD, '#3a8bff', '#ffffff']
const SECTIONS = ['spin', 'bumpers', 'hammers', 'sliders', 'punchers', 'clubs', 'balls', 'goo']
export default {
	title: 'Toy Factory Run', emoji: '🎁', xmas: true,
	async run (S, teams, order) {
		const n = teams.length; const W = clamp(n * 0.9 + 6, 13, 22); const L = 112
		S.sky('#2e3a87', '#ffd3e3')
		S.add(plane(800, 800, SNOW, 0, -10, -L / 2))
		course(S, W, L, '#e3546b', 3)
		// the course: inflatable segments with bumper rails
		for (let z = 0; z > -L - 14; z -= 5) { const k = Math.round(-z / 5); S.deco(box(W, 1.4, 5, k % 2 ? '#ffffff' : '#ffe3e6', 0, -0.72, z - 2.5, null, 0.5)); [-1, 1].forEach((s) => { const r = capsule(0.75, 3.6, k % 2 ? RED : GREEN, s * (W / 2 + 0.6), 0.2, z - 2.5); r.rotation.x = Math.PI / 2; S.deco(r) }) }
		S.deco(box(W, 1.4, 9, '#c9f0d6', 0, -0.72, 4, null, 0.5))
		const startArch = wreathArch(S, W + 1); startArch.position.z = -4.5; S.deco(startArch)
		const gate = caneBar(W + 1, 0.25); gate.position.set(0, 1, -4.5); S.add(gate)
		const finArch = wreathArch(S, W + 1); finArch.position.z = -L; S.deco(finArch)
		const fl = candyLine(W, 1.6); fl.position.z = -L; S.add(fl)
		lights(S, [v3(-W / 2 - 0.6, 1.1, 2), v3(-W / 2 - 0.6, 1.1, -L)], { sag: 0, gap: 0.6, r: 0.1, wire: false }); lights(S, [v3(W / 2 + 0.6, 1.1, 2), v3(W / 2 + 0.6, 1.1, -L)], { sag: 0, gap: 0.6, r: 0.1, wire: false })
		const crown = grp(0, 8, -L - 4); S.add(crown); const gp = present(3, 2.6, 3, RED, GOLD); gp.position.y = -1.3; crown.add(gp)
		S.tick((dt, t) => { crown.rotation.y = t; crown.position.y = 8 + Math.sin(t * 2) * 0.4 })
		for (let z = -8; z > -L; z -= 13) [-1, 1].forEach((s) => { const b = grp(); sph(1, pick([RED, GOLD, GREEN, '#3a8bff', '#c0c8d8']), 0, 0, 0, b); cyl(0.3, 0.3, 0.35, GOLD, 0, 1.05, 0, b, 10); torus(0.18, 0.05, GOLD, 0, 1.3, 0, b); const y0 = rand(1, 5); b.position.set(s * (W / 2 + rand(5, 9)), y0, z); b.scale.setScalar(1.3); S.add(b); const ph = rand(6); S.tick((dt, t) => { b.position.y = y0 + Math.sin(t * 1.5 + ph) * 0.6 }) })
		for (let i = 0; i < 18; i++) { const t = i % 3 ? xtree(rand(2, 3.4)) : presentPile(3, rand(1.6, 2.6)); t.position.set(pick([-1, 1]) * rand(W / 2 + 12, 46), -10, rand(-L - 20, 10)); S.deco(t) }
		for (let i = 0; i < 10; i++) { const c = candyCane(rand(6, 10), 0.45); c.position.set(pick([-1, 1]) * rand(W / 2 + 10, 40), -10, rand(-L - 20, 0)); c.rotation.y = rand(6); S.deco(c) }
		snowfall(S)

		// racers and their plan
		const T0 = 22 + rand(-1, 1); const plan = finishTimes(order, T0); const avg = (L + 2) / T0
		const per = Math.max(1, Math.floor((W - 2) / 1.4))
		const R = teams.map((team, i) => { const c = S.char(team); const x = (i % per - (Math.min(per, n) - 1) / 2) * 1.4; const z = 2 + Math.floor(i / per) * 1.4; c.position.set(x, 0, z); return { c, team, i, x, z, y: 0, vx: 0, vz: 0, vy: 0, kx: 0, kz: 0, T: plan[team.id], goal: x, think: 0, stun: 0, safe: 0, slow: 0, door: {}, place: 0, t: 0 } })
		let t = 0
		// knocked by an obstacle: fly up and back, then catch up
		const knock = (r, dx, dz, k, word) => {
			if (r.stun > 0 || r.safe > 0 || r.place) return
			if (r.T - t < 4.5) { r.vy = Math.max(r.vy, 5); r.c.userData.wobX = 0.8; return } // too close to their finish: a near miss
			r.stun = rand(0.6, 0.9); r.safe = r.stun + 0.7; r.kx = dx * k; r.kz = dz * k; r.vy = 6
			sfx.boing(); S.burst(v3(r.x, 1, r.z), '#ffffff', 6, 3, { size: 0.15, life: 0.4 })
			if (Math.random() < 0.45) { S.banner(word, pick(['#ffd23f', '#ff6fb5', '#7af6ff'])); S.status(`${jn(r.team)}: ${word}`) }
		}
		const hits = []; const doors = []
		// pick the sections
		const count = 4 + Math.floor(rand(2)); const list = shuffle(SECTIONS).slice(0, count - 1); list.splice(Math.floor(rand(count)), 0, 'doors')
		const gap = (L - 22) / list.length
		list.forEach((kind, k) => {
			const z0 = -12 - k * gap - gap * 0.4 + rand(-2, 2)
			if (kind === 'spin') {
				const m = 1 + Math.floor(rand(Math.max(1, Math.floor(W / 6.5))))
				for (let j = 0; j < m; j++) {
					const x = (j - (m - 1) / 2) * (W / m); const len = Math.min(11, W / m * rand(0.6, 0.85)); const piv = grp(x, 0.55, z0, S.scene); const spd = pick([-1, 1]) * rand(1.4, 2.1)
					cyl(0.8, 0.9, 1.2, '#ffffff', x, 0.4, z0, S.scene); sph(0.6, '#ffd23f', x, 1.2, z0, S.scene)
					;[-1, 1].forEach((s) => { const a = capsule(0.32, len / 2 - 0.6, RED, s * len / 4, 0, 0, piv); a.rotation.z = Math.PI / 2; for (let i = 1; i < len / 2 - 0.2; i += 1.1) cyl(0.328, 0.328, 0.38, '#fff9ea', s * i, 0, 0, piv, 12).rotation.z = Math.PI / 2 })
					let ang = rand(6); S.tick((dt) => { ang += spd * dt; piv.rotation.y = ang })
					hits.push((r) => { const dx = r.x - x; const dz = r.z - z0; const c = Math.cos(ang); const s = -Math.sin(ang); const p = clamp(dx * c + dz * s, -len / 2, len / 2); const ex = dx - c * p; const ez = dz - s * p; const d = Math.hypot(ex, ez); if (d < 0.85 && r.y < 0.9) knock(r, ex / (d || 1) * 1.5, ez / (d || 1) * 1.5 + 0.6, 5, 'シュッ！') })
				}
			} else if (kind === 'bumpers') {
				const rows = 2 + Math.floor(rand(3)); const sp = rand(3.3, 4.8); const off = rand(2.5)
				for (let j = 0; j < rows; j++) for (let x = -W / 2 + 1.2 + (off + j * 1.7) % sp; x < W / 2 - 1; x += sp) {
					const z = z0 - j * 2.6 + (rows - 1) * 1.3 + rand(-0.7, 0.7); const bx = x + rand(-0.8, 0.8)
					cyl(0.35, 0.5, 0.9, '#fff3d0', bx, 0.45, z, S.scene); const cap = sph(0.95, pick([RED, GREEN, GOLD]), bx, 1.05, z, S.scene); cap.scale.y = 0.65 * 0.95
					for (let q = 0; q < 4; q++) sph(0.15, '#ffffff', bx + Math.cos(q * 1.57) * 0.6, 1.42, z + Math.sin(q * 1.57) * 0.6, S.scene)
					let sq = 0; S.tick(() => { sq *= 0.9; cap.scale.set(0.95 * (1 + sq), 0.95 * (0.65 - sq * 0.5), 0.95 * (1 + sq)) })
					hits.push((r) => { const dx = r.x - bx; const dz = r.z - z; const d = Math.hypot(dx, dz); if (d < 1.35 && d > 0) { r.x = bx + dx / d * 1.35; r.z = z + dz / d * 1.35; sq = 0.35; if (Math.random() < 0.5) knock(r, dx / d, dz / d, 5, 'ボヨーン！'); else r.goal = r.x + Math.sign(dx || 1) * 2 } })
				}
			} else if (kind === 'hammers') {
				const m = 1 + Math.floor(rand(3)); const sp = rand(4.4, 6.2); const f = rand(1.8, 2.7)
				for (let j = 0; j < m; j++) {
					const z = z0 + (m - 1) * 2.2 - j * 4.4
					box(W + 2, 0.5, 0.5, GREEN, 0, 6.2, z, S.scene); [-1, 1].forEach((s) => box(0.5, 6.2, 0.5, RED, s * (W / 2 + 0.8), 3.1, z, S.scene))
					for (let x = -W / 2 + rand(1.8, 3.2); x < W / 2 - 1; x += sp) {
						const h = grp(x, 6.2, z, S.scene); const ph = rand(6); box(0.28, 4.6, 0.28, '#ffffff', 0, -2.3, 0, h); const head = cyl(1, 1, 1.9, RED, 0, -4.9, 0, h); head.rotation.x = Math.PI / 2
						;[-0.7, 0.7].forEach((zz) => { const r2 = torus(1.01, 0.08, '#ffffff', 0, -4.9, zz, h) })
						let a = 0; S.tick((dt, tt) => { a = Math.sin(tt * f + ph) * 1.15; h.rotation.z = a })
						hits.push((r) => { const hx = x + Math.sin(a) * 4.9; const hy = 6.2 - Math.cos(a) * 4.9; if (Math.abs(r.z - z) < 1.3 && Math.hypot(r.x - hx, r.y + 1 - hy) < 1.5) knock(r, Math.sign(r.x - hx) || 1, 0.5, 7, 'ゴツン！') })
					}
				}
			} else if (kind === 'sliders') {
				const m = 2 + Math.floor(rand(3))
				for (let j = 0; j < m; j++) {
					const z = z0 + (m - 1) * 1.7 - j * 3.4; const hw = rand(1.3, 2.3); const blk = box(hw * 2, 1.5, 1.1, pick(XP), 0, 0.75, z, S.scene, 0.5); eye(blk, -0.6, 0.2, 0.6, 1.4); eye(blk, 0.6, 0.2, 0.6, 1.4)
					const ph = rand(6); const f = rand(1.1, 2.1); S.tick((dt, tt) => { blk.position.x = Math.sin(tt * f + ph) * (W / 2 - 2) })
					hits.push((r) => { const dx = r.x - blk.position.x; const dz = r.z - z; if (Math.abs(dx) < hw + 0.5 && Math.abs(dz) < 1.05 && r.y < 1.4) { r.z = z + (dz < 0 ? -1.05 : 1.05); knock(r, Math.sign(dx) || 1, dz < 0 ? -0.2 : 1, 5, 'ドン！') } })
				}
			} else if (kind === 'punchers') {
				const m = 2 + Math.floor(rand(3)); let side = pick([-1, 1])
				for (let j = 0; j < m; j++) {
					const s = side; side = -side; const z = z0 + (m - 1) * 1.7 - j * 3.4; const reach = W * rand(0.4, 0.62); const ph = rand(6); const f = rand(1.8, 3); const wx = s * (W / 2 + 0.4)
					box(1.2, 2.2, 1.6, GREEN, wx + s * 0.5, 1.1, z, S.scene, 0.3); const arm = box(1, 0.35, 0.35, '#ffffff', wx, 1, z, S.scene); const glove = sph(1, '#ff4d6d', wx, 1, z, S.scene)
					torus(0.716, 0.18, '#ffefcf', s * 0.64, 0, 0, glove).rotation.y = Math.PI / 2
					sph(0.36, '#ff4d6d', 0, 0.65, 0.48, glove)
					let gx = wx; S.tick((dt, tt) => { const e = Math.pow(Math.max(0, Math.sin(tt * f + ph)), 2) * reach; gx = wx - s * e; glove.position.x = gx; arm.position.x = wx - s * e / 2; arm.scale.x = Math.max(0.1, e) })
					hits.push((r) => { if (r.y < 1.6 && Math.hypot(r.x - gx, r.z - z) < 1.35) knock(r, -s, 0.3, 7, 'バーン！') })
				}
			} else if (kind === 'clubs') {
				const m = 2 + Math.floor(rand(3)); let side = pick([-1, 1])
				for (let j = 0; j < m; j++) {
					const s = side; side = -side; const z = z0 + (m - 1) * 2 - j * 4; const bx = s * (W / 2 + 0.2); const len = Math.min(W * rand(0.55, 0.75), 12); const ph = rand(6); const f = rand(1.5, 2.4)
					const piv = grp(bx, 0.8, z, S.scene); cyl(0.5, 0.7, 2, GREEN, bx, 0.6, z, S.scene); sph(0.55, '#ffd23f', bx, 1.75, z, S.scene)
					const handle = capsule(0.24, len - 2, '#ffffff', (len - 2) / 2, 0, 0, piv); handle.rotation.z = Math.PI / 2; const head = capsule(0.75, 1.2, RED, len - 1, 0, 0, piv); head.rotation.z = Math.PI / 2
					let a = 0; S.tick((dt, tt) => { a = Math.sin(tt * f + ph) * 1.25; piv.rotation.y = Math.atan2(-Math.sin(a), -s * Math.cos(a)) })
					hits.push((r) => { const ux = -s * Math.cos(a); const uz = Math.sin(a); const dx = r.x - bx; const dz = r.z - z; const p = clamp(dx * ux + dz * uz, 0, len); const ex = dx - ux * p; const ez = dz - uz * p; const d = Math.hypot(ex, ez); if (d < (p > len - 2 ? 1.15 : 0.65) && r.y < 1.2) knock(r, ex / (d || 1), ez / (d || 1) + 0.3, 7, 'バシッ！') })
				}
			} else if (kind === 'balls') {
				const m = 2 + Math.floor(rand(3))
				for (let j = 0; j < m; j++) {
					const R2 = rand(0.85, 1.4); const sp = rand(4, 7); const g = grp(0, R2, 0, S.scene); const inner = grp(0, 0, 0, g); const c = pick(XP); sph(R2, c, 0, 0, 0, inner); torus(R2 * 0.99, R2 * 0.1, '#ffffff', 0, 0, 0, inner); torus(R2 * 0.99, R2 * 0.1, '#ffffff', 0, 0, 0, inner).rotation.y = Math.PI / 2
					let bz = z0 + 7 - j / m * 14; let bx = rand(-W / 2 + R2, W / 2 - R2); let vx = rand(-2, 2)
					S.tick((dt) => { bz -= sp * dt; bx += vx * dt; if (Math.abs(bx) > W / 2 - R2) { bx = Math.sign(bx) * (W / 2 - R2); vx = -vx } if (bz < z0 - 7) { bz = z0 + 7; bx = rand(-W / 2 + R2, W / 2 - R2) } g.position.set(bx, R2, bz); inner.rotation.x -= sp / R2 * dt; g.scale.setScalar(clamp(Math.min(z0 + 7.2 - bz, bz - z0 + 7.2) * 0.8, 0, 1)) })
					hits.push((r) => { const dx = r.x - bx; const dz = r.z - bz; const d = Math.hypot(dx, dz); if (d < R2 + 0.45 && r.y < R2) knock(r, dx / (d || 1), dz / (d || 1) - 0.5, 7, 'ゴロゴロ！') })
				}
			} else if (kind === 'goo') {
				const m = 4 + Math.floor(rand(4))
				for (let j = 0; j < m; j++) {
					const x = rand(-W / 2 + 1.6, W / 2 - 1.6); const z = z0 + rand(-5, 5); const r2 = rand(1.2, 2)
					cyl(r2, r2 * 1.05, 0.12, '#e6f6ff', x, 0.04, z, S.scene); sph(0.3, '#ffffff', x + r2 * 0.4, 0.1, z - r2 * 0.2, S.scene).scale.y = 0.15
					hits.push((r) => { if (r.y < 0.2 && Math.hypot(r.x - x, r.z - z) < r2) { r.slow = Math.max(r.slow, 0.25); if (Math.random() < 0.006) knock(r, Math.sign(r.vx) || 1, -0.2, 4, 'ツルッ！') } })
				}
			} else {
				// door dash: a wall of coloured doors; only some break open
				const f = Math.max(3, Math.floor(W / 2.8)); const dw = W / f; const real = shuffle([...Array(f).keys()]).slice(0, Math.max(2, Math.floor(f * rand(0.3, 0.55))))
				for (let j = 0; j <= f; j++) box(0.45, 3.6, 0.9, '#ffffff', -W / 2 + j * dw, 1.8, z0, S.scene)
				box(W, 0.8, 0.9, GREEN, 0, 3.8, z0, S.scene)
				const ds = []; for (let j = 0; j < f; j++) { const x = -W / 2 + (j + 0.5) * dw; const m = box(dw - 0.5, 3, 0.4, [RED, GOLD, GREEN, '#3a8bff'][j % 4], x, 1.5, z0, S.scene, 0.2); box(0.32, 3, 0.045, '#fff2c8', 0, 0, 0.213, m, 0.021)
					box(dw - 0.51, 0.32, 0.054, '#fff2c8', 0, 0.55, 0.218, m, 0.022)
					for (const side of [-1, 1]) {
						const loop = torus(0.28, 0.084, '#fff2c8', side * 0.295, 0.69, 0.323, m)
						loop.scale.y = 0.54; loop.rotation.z = side * 0.46
					}
					sph(0.166, GOLD, 0, 0.55, 0.335, m); ds.push({ x, m, real: real.includes(j), broken: false, shake: 0 }) }
				S.tick((dt, tt) => ds.forEach((d) => { d.shake = Math.max(0, d.shake - dt); if (!d.broken) d.m.position.x = d.x + Math.sin(tt * 50) * d.shake * 0.3 }))
				doors.push({ z: z0, dw, ds })
			}
		})

		// start
		const fitCam = (snap) => { const live0 = R.filter((r) => !r.place); const lead = Math.min(...live0.map((r) => r.z)); const live = live0.filter((r) => r.z < lead + 20); const pts = []; if (live.length) { for (const r of live) pts.push(v3(r.x - 0.9, 0, r.z + 1), v3(r.x + 0.9, 2.8, r.z), v3(r.x, 0, r.z - 4)) } else pts.push(v3(-W / 2, 0, -L), v3(W / 2, 2, -L - 8)); S.fit(pts, { pitch: 0.62, pad: 1.1, min: 10, snap, rate: 2.5 }) }
		fitCam(true)
		await S.countdown('ビーンズ、じゅんびは いい？')
		S.anim(0.7, (k) => { gate.position.y = 1 + k * k * 22 }).then(() => { gate.visible = false })
		R.forEach((r) => { r.c.rotation.y = Math.PI; r.c.userData.mode = 'run' }); S.status('はしれ！ はしれ！')
		let finished = 0; let grab = null
		const arm = capsule(0.14, 1, '#ffd6a8', 0, -20, 0); S.add(arm)
		await new Promise((resolve) => {
			const off = S.tick((dt) => {
				t += dt
				for (const r of R) {
					const u = r.c.userData; r.safe -= dt; r.slow -= dt
					if (r.place) continue
					const wall = doors.find((w) => r.z > w.z && r.z - w.z < 7 && !r.door[w.z + 'ok'])
					if (r.stun > 0) { r.stun -= dt; r.kx *= 0.96; r.kz *= 0.96; r.x += r.kx * dt; r.z += r.kz * dt }
					else {
						if ((r.think -= dt) < 0) { r.think = rand(0.6, 1.6); r.goal = clamp(r.x + rand(-4, 4), -W / 2 + 1, W / 2 - 1) }
						if (wall) {
							let d = r.door[wall.z]
							if (d === undefined || (!wall.ds[d].broken && r.door[wall.z + 'no' + d])) {
								const late = r.T - t < 6
								const opts2 = wall.ds.map((_, j) => j).filter((j) => !r.door[wall.z + 'no' + j] && (!late || wall.ds[j].real || wall.ds[j].broken))
								const open = opts2.filter((j) => wall.ds[j].broken); const pool = open.length && Math.random() < 0.7 ? open : opts2
								pool.sort((a, b) => Math.abs(wall.ds[a].x - r.x) - Math.abs(wall.ds[b].x - r.x)); d = r.door[wall.z] = pool[Math.floor(Math.random() * Math.min(3, pool.length))]
							}
							r.goal = wall.ds[d].x
						}
						const left = Math.max(0.05, r.T - t); const need = (r.z + L + 1) / left
						const sp = clamp(need, 0, avg * 2.8) * (r.slow > 0 ? 0.55 : 1) * (wall && Math.abs(r.goal - r.x) > wall.dw * 0.35 && r.z - wall.z < 2 ? 0.2 : 1)
						r.vx += (clamp((r.goal - r.x) * 0.9, -1, 1) * 4 - r.vx) * Math.min(1, dt * 6); r.vz += (-sp - r.vz) * Math.min(1, dt * 4)
						r.x += r.vx * dt; r.z += r.vz * dt; u.pace = clamp(sp / avg, 0.6, 1.5)
						if (t >= r.T) r.z = Math.min(r.z, -L - 0.01)
					}
					r.vy -= 22 * dt; r.y = Math.max(0, r.y + r.vy * dt)
					// doors
					for (const w of doors) {
						if (r.z < w.z + 0.55 && r.z > w.z - 0.3 && !r.door[w.z + 'ok']) {
							const j = clamp(Math.floor((r.x + W / 2) / w.dw), 0, w.ds.length - 1); const d = w.ds[j]
							if (!d.broken && d.real) { d.broken = true; d.m.visible = false; sfx.splat(); S.burst(v3(d.x, 1.5, w.z), XP, 18, 6, { size: 0.25, cube: true }); S.banner('ガシャーン！', '#4cd964') }
							if (!d.broken) { r.z = w.z + 0.6; r.door[w.z + 'no' + j] = true; delete r.door[w.z]; d.shake = 0.5; r.safe = 0; r.stun = 0; knock(r, 0, 1, 4, 'あかない！') }
						}
						if (r.z < w.z - 1) r.door[w.z + 'ok'] = true
					}
					for (const h of hits) h(r)
					r.x = clamp(r.x, -W / 2 + 0.6, W / 2 - 0.6)
					if (r.z <= -L) {
						finished++; r.place = finished; S.place(r.team); r.z = -L - 2 - Math.floor((finished - 1) / 6) * 1.4; r.x = ((finished - 1) % 6 - 2.5) * 1.6; r.stun = 0; r.y = 0
						u.mode = 'cheer'; u.pose = false; u.body.rotation.set(0, 0, 0); r.c.rotation.y = 0; r.c.position.set(r.x, 0, r.z)
						S.status(`${finished === 1 ? '👑' : '🏁'} ${jn(r.team)}が ${finished}いで ゴール！`); if (finished === 1) { S.confetti(v3(r.x, 2, -L)); S.banner(`${jn(r.team)}!`, r.team.color) }
						if (finished === n) S.wait(1.8).then(resolve)
						continue
					}
					r.c.position.set(r.x, r.y, r.z); u.pose = r.stun > 0; u.mode = r.stun > 0 ? 'scared' : 'run'
					if (r.stun > 0) u.body.rotation.x += ((r.stun > 0.25 ? -1.5 : 0) - u.body.rotation.x) * Math.min(1, dt * 12); else { u.body.rotation.x = 0; r.c.rotation.y = Math.atan2(r.vx, r.vz) }
				}
				S.jostle(R.filter((r) => !r.place).map((r) => r.c), 1.1); R.forEach((r) => { if (!r.place) { r.x = r.c.position.x; r.z = r.c.position.z } })
				// one bean grabs another
				if (grab) {
					grab.t -= dt; const a = v3(grab.a.x, 1.1, grab.a.z); const b = v3(grab.b.x, 1.1, grab.b.z); const d = b.clone().sub(a); const len = d.length()
					arm.position.copy(a).addScaledVector(d, 0.5); arm.scale.set(1, len / 1.3, 1); arm.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize())
					if (grab.t < 0 || len > 3.5) { grab = null; arm.position.y = -20 }
				} else if (t > 3 && Math.random() < dt * 0.18) {
					const a = pick(R); const b = R.find((o) => o !== a && !o.place && !a.place && o.z < a.z && Math.hypot(o.x - a.x, o.z - a.z) < 2.4 && o.T - t > 5)
					if (b) { grab = { a, b, t: 1 }; b.slow = 1.1; S.status(`✋ ${jn(a.team)}が ${jn(b.team)}を つかんだ！`); S.banner('ガシッ！', '#ffb300'); sfx.whoosh() }
				}
				const ranked = [...R].sort((a, b) => (a.place || 99) - (b.place || 99) || a.z - b.z); S.board(ranked.map((r) => ({ team: r.team })))
				fitCam()
				if (finished === n) off()
			})
		})
	}
}
