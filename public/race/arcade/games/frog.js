// Frog Dash: a Crossy Road / Frogger crossing. Frogs hop row by row over roads, a railway and a pond.
// Every frog paces itself towards its planned finish time, waits for gaps in the traffic, and the
// last hop onto the goal waits for the frogs planned ahead of it, so the result is always the fair draw.
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, grp, plane, flatDisc, tree, bush, cloud, arch, checker, fuse, sfx, PAL, jn } from '../engine.js'
import { frog } from '../mounts.js'
import { finishTimes } from '../lanerace.js'

const D = 2.2 // depth of one row
const HOP = 0.36
const FS = 0.78 // frog size

export default {
	title: 'Frog Dash', emoji: '🐸',
	async run (S, teams, order) {
		const n = teams.length; const COL = 2.1; const W = Math.max(10, n * COL + 2); const HALF = W / 2 + 16
		S.sky('#56c2ff', '#dff6ff', false)

		// ---- the course: grass strips between roads, a railway and a lily-pad pond ----
		const blocks = shuffle(['road2', 'road3', 'rail', 'pond', 'road3']).slice(0, 4)
		if (!blocks.includes('rail')) blocks[2] = 'rail'
		const rows = [{ k: 'grass' }, { k: 'grass' }]
		for (const b of blocks) {
			if (b.startsWith('road')) { const m = Number(b[4]); let dir = pick([-1, 1]); for (let i = 0; i < m; i++) { rows.push({ k: 'road', dir, edge: i === 0 ? 'near' : i === m - 1 ? 'far' : '' }); dir = -dir } }
			else if (b === 'rail') rows.push({ k: 'rail', dir: pick([-1, 1]) })
			else rows.push({ k: 'pond' }, { k: 'pond' })
			rows.push({ k: 'grass' })
		}
		rows.push({ k: 'goal' })
		const NR = rows.length - 1; const zOf = (r) => -r * D; const L = NR * D
		const colX = (i) => (i - (n - 1) / 2) * COL

		S.add(plane(600, 600, '#6fd35a', 0, -0.02, -L / 2))
		const lanes = []
		rows.forEach((row, r) => {
			const z = zOf(r)
			if (row.k === 'grass' || row.k === 'goal') {
				S.add(plane(HALF * 2, D, r % 2 ? '#7fe06a' : '#74d660', 0, 0, z))
				for (let k = 0; k < 4; k++) { const s = pick([-1, 1]); const x = s * rand(W / 2 + 1.5, HALF - 2); S.deco(Math.random() < 0.55 ? tree(rand(0.7, 1)).translateX(x).translateZ(z) : bush(rand(0.8, 1.1)).translateX(x).translateZ(z)) }
			} else if (row.k === 'road') {
				S.add(plane(HALF * 2, D, '#4a4e69', 0, 0.01, z))
				if (row.edge !== 'near') for (let x = -HALF; x < HALF; x += 3) S.deco(box(1.4, 0.03, 0.14, '#ffffff', x, 0.03, z + D / 2, null, 0.01))
				if (row.edge === 'near') S.deco(box(HALF * 2, 0.12, 0.25, '#d7d9e8', 0, 0.06, z + D / 2, null, 0.02))
				if (row.edge === 'far') S.deco(box(HALF * 2, 0.12, 0.25, '#d7d9e8', 0, 0.06, z - D / 2, null, 0.02))
				// a zebra crossing where the frogs cross
				for (let x = -W / 2 + 0.4; x < W / 2; x += 1.15) S.deco(box(0.6, 0.025, D * 0.86, '#f6f6f6', x, 0.035, z, null, 0.01))
				lanes[r] = makeLane(S, row, z, HALF, W)
			} else if (row.k === 'rail') {
				S.add(plane(HALF * 2, D, '#a58b6f', 0, 0.01, z))
				for (let x = -HALF; x < HALF; x += 1.2) S.deco(box(0.35, 0.1, 1.8, '#7a5a3c', x, 0.05, z, null, 0.03))
				;[-0.55, 0.55].forEach((dz) => S.deco(box(HALF * 2, 0.12, 0.12, '#c9ced8', 0, 0.14, z + dz, null, 0.02)))
				lanes[r] = makeTrain(S, row, z, HALF, W)
			} else if (row.k === 'pond') {
				const water = plane(HALF * 2, D, new THREE.MeshStandardMaterial({ color: '#3aa8ff', roughness: 0.25 }), 0, 0.005, z); S.add(water)
				for (let i = 0; i < n; i++) { const p = flatDisc(0.85, '#3fbf5f', colX(i), 0.06, z); S.add(p); flatDisc(0.25, '#ff8fc8', colX(i) + 0.45, 0.08, z - 0.35, S.scene) }
				for (let x = -HALF + 2; x < HALF; x += rand(3, 6)) if (Math.abs(x) > W / 2) { const p = flatDisc(rand(0.5, 0.9), '#3fbf5f', x, 0.06, z + rand(-0.6, 0.6)); S.add(p) }
			}
		})
		// start and goal
		const st = checker(W, 1); st.position.z = zOf(0) + 1.1; S.add(st)
		const gl = checker(W, 1); gl.position.z = zOf(NR) + 0.6; S.add(gl)
		const a1 = arch(W + 1, '#ff4d6d', '#ffd23f', 5); a1.position.z = zOf(NR) + 0.6; S.deco(a1)
		for (let i = 0; i < 8; i++) { const c = cloud(rand(1.6, 2.6)); c.position.set(pick([-1, 1]) * rand(W / 2 + 10, 40), rand(16, 24), rand(-L - 20, 0)); S.deco(c) }
		S.bake()

		// ---- the frogs ----
		const T0 = 17 + NR * 0.2 + rand(-1, 1); const plan = finishTimes(order, T0)
		const ix = shuffle([...Array(n).keys()])
		const F = teams.map((team, i) => {
			const c = S.char(team, { make: frog, tagY: 2 }); const x = colX(ix[i]); c.position.set(x, 0, zOf(0)); c.rotation.y = Math.PI; c.scale.setScalar(FS)
			return { team, c, x, r: 0, T: plan[team.id], next: 0, hopping: false, done: false, flat: 0, rank: order.indexOf(team) }
		})
		const fitCam = (snap) => {
			const live = F.filter((f) => !f.done); const pts = []
			for (const f of (live.length ? live : F)) pts.push(v3(f.x - 1, 0, f.c.position.z + 1.2), v3(f.x + 1, 2, f.c.position.z - D * 2.5))
			S.fit(pts, { pitch: 0.72, yaw: 0.32, pad: 1.02, min: 12, snap, rate: 2 })
		}
		fitCam(true)
		await S.countdown('🐸 みんな ならんで…')
		S.status('🚗 くるまに きをつけて！ ピョン ピョン！')

		let t = 0; let finished = 0; let cheekies = 0
		const safeAt = (r, x, t0, t1) => { const ln = lanes[r]; return !ln || ln.free(x, t0, t1) }
		const hop = (f, to) => {
			f.hopping = true; const z = zOf(to)
			S.hop(f.c, v3(f.x, 0, z), 0.9, HOP).then(() => {
				f.hopping = false; f.r = to; S.puff(v3(f.x, 0.1, z), rows[to].k === 'pond' ? '#bfe6ff' : '#ffffff', v3(0, 1, 0), { size: 0.18, life: 0.35 })
				if (rows[to].k === 'pond') sfx.splash()
				if (to === NR) { f.done = true; finished++; S.place(f.team); f.c.userData.mode = 'cheer'; f.c.rotation.y = 0; S.confetti(v3(f.x, 1.5, zOf(NR)), 20); if (finished === 1) { S.banner('ゴール！', '#4cd964'); S.status(`🏆 ${jn(f.team)}が いちばん！`) } }
			})
		}
		const bonk = (f, by) => {
			f.bonks = (f.bonks || 0) + 1; f.flat = 0.9; f.hopping = true; S.banner(by === 'rail' ? 'ガタンゴトン！' : 'ぺちゃんこ！', '#ff6fa2'); sfx.splat(); S.shake = 0.25
			S.status(`😵 ${jn(f.team)}が ぶつかった！ もどって やりなおし！`)
			const c = f.c; S.anim(0.12, (k) => { c.scale.set(FS * (1 + k * 0.5), FS * (1 - k * 0.8), FS * (1 + k * 0.5)) }).then(() => S.wait(0.55)).then(() => {
				let back = f.r; while (back > 0 && rows[back].k !== 'grass') back--
				S.anim(0.2, (k) => { c.scale.set(FS * (1.5 - k * 0.5), FS * (0.2 + k * 0.8), FS * (1.5 - k * 0.5)) })
				return S.hop(c, v3(f.x, 0, zOf(back)), 1.8, 0.45).then(() => { f.r = back; f.hopping = false; f.chain = 0; f.next = t + 0.2 })
			})
		}

		await new Promise((resolve) => {
			const off = S.tick((dt) => {
				t += dt
				for (const ln of lanes) if (ln) ln.step(t)
				for (const f of F) {
					if (f.done || f.hopping) continue
					// a car or train arriving while the frog sits on its lane
					const here = lanes[f.r]
					if (here && !here.free(f.x, t, t + 0.02, false)) { bonk(f, rows[f.r].k); continue }
					if (t < f.next) continue
					const to = f.r + 1; const left = NR - f.r; const slack = f.T - t - left * 0.45
					if (to === NR && F.some((o) => !o.done && o.rank < f.rank)) { f.next = t + 0.1; continue } // wait at the goal for the frogs planned ahead
					// roads and rails: look along the whole crossing and only go when every lane will be clear,
					// then cross in one quick chain of hops (a cheeky frog sometimes doesn't look properly…)
					if (lanes[to] && !f.chain) {
						let k = 0; while (lanes[to + k]) k++
						const step = HOP + 0.05; let ok = true
						for (let i = 0; i < k && ok; i++) ok = lanes[to + i].free(f.x, t + i * step + HOP * 0.4, t + (i + 1) * step + HOP * 0.7)
						const cheeky = !ok && slack > 5 && cheekies < (n > 5 ? 2 : 1) && !f.cheeky && Math.random() < 0.004
						if (!ok && !cheeky) { f.next = t + 0.06; f.c.userData.mode = 'scared'; continue }
						if (cheeky) { f.cheeky = true; cheekies++ }
						f.chain = k
					}
					f.c.userData.mode = 'idle'
					hop(f, to)
					if (f.chain) { f.chain--; f.next = t + HOP + 0.05; continue }
					// pace: dawdle only on grass and lily pads (roads and rails are crossed without stopping)
					const busyRows = rows.slice(to, NR).filter((x) => x.k === 'road' || x.k === 'rail').length
					const restRows = left - 1 - busyRows
					const per = Math.max(0, (f.T - t - busyRows * 0.4 - left * HOP - 1.5) / Math.max(1, restRows))
					f.next = t + HOP + (slack > 0 ? per * rand(0.4, 1.3) : 0.02)
					if (Math.random() < 0.03) sfx.boing()
				}
				const ranked = [...F].sort((a, b) => (b.done - a.done) || (a.done && b.done ? 0 : b.r - a.r))
				S.board(ranked.map((f) => ({ team: f.team })))
				fitCam()
				if (finished === n) { off(); resolve() }
			})
		})
		await S.wait(1.2)
	}
}

// a road lane: cars and trucks driving one way at one speed, wrapping round
function makeLane (S, row, z, HALF, W) {
	const speed = rand(3.8, 6.5) * row.dir; const span = HALF * 2; const cars = []
	let x = -HALF + rand(0, 4)
	while (x < HALF - 2) {
		const truck = Math.random() < 0.25; const len = truck ? 3.6 : 2.2
		const g = truck ? truckModel(len) : carModel(len); g.rotation.y = row.dir > 0 ? 0 : Math.PI; g.position.z = z; S.add(g)
		cars.push({ g, x0: x + len / 2, len }); x += len + rand(9, 16)
	}
	const pos = (c, t) => { let p = c.x0 + speed * t + HALF; p = ((p % span) + span) % span; return p - HALF }
	return {
		step (t) { for (const c of cars) c.g.position.x = pos(c, t) },
		free (fx, t0, t1) { for (let tt = t0; tt <= t1 + 1e-6; tt += 0.05) for (const c of cars) if (Math.abs(pos(c, tt) - fx) < c.len / 2 + 0.6) return false; return true }
	}
}
// a railway: a long train every few seconds, with a flashing warning light first
function makeTrain (S, row, z, HALF, W) {
	const speed = 26 * row.dir; const len = 26; const period = rand(6.5, 8.5); const ph = rand(1.5, 3)
	const train = grp(0, 0, z, S.scene); const cars = 4; const cl = len / cars
	for (let i = 0; i < cars; i++) { const x = (i - (cars - 1) / 2) * cl * -row.dir; box(cl - 0.35, 1.6, 1.5, i === 0 ? '#ff4d6d' : '#3a8bff', x, 1.05, 0, train, 0.25); box(cl - 0.7, 0.45, 1.52, '#cfefff', x, 1.35, 0, train, 0.1); box(cl - 0.3, 0.2, 1.55, '#ffffff', x, 0.62, 0, train, 0.05) }
	fuse(train)
	const lights = [-1, 1].map((s) => { const p = grp(s * (W / 2 + 1.2), 0, z + D / 2 - 0.1, S.scene); cyl(0.1, 0.1, 2.2, '#ffffff', 0, 1.1, 0, p, 8); box(0.9, 0.5, 0.25, '#2a2150', 0, 2.2, 0, p, 0.08); return [-0.22, 0.22].map((dx) => { const m = sph(0.15, '#5a1020', dx, 2.2, 0.15, p); m.material = m.material.clone(); return m }) })
	const runAt = (t) => { const k = ((t - ph) % period + period) % period; return k } // time since the train started its pass
	const xAt = (t) => { const k = runAt(t); return -row.dir * (HALF + len / 2) + speed * k }
	let warned = -1
	return {
		step (t) {
			const x = xAt(t); train.position.x = x; train.visible = Math.abs(x) < HALF + len / 2
			const until = period - runAt(t); const warn = until < 1.6 || (Math.abs(x) < HALF + len / 2 && runAt(t) < 2.5)
			lights.forEach((pair) => pair.forEach((m, i) => { const on = warn && Math.floor(t * 6) % 2 === i; m.material.color.set(on ? '#ff3b3b' : '#5a1020'); m.material.emissive = new THREE.Color(on ? '#ff2020' : '#000000') }))
			const cyc = Math.floor((t - ph) / period); if (until < 1.6 && warned !== cyc) { warned = cyc; sfx.tick() }
		},
		free (fx, t0, t1, warn = true) { for (let tt = t0; tt <= t1 + 1e-6; tt += 0.04) { const x = xAt(tt); if (Math.abs(x - fx) < len / 2 + 0.8) return false; if (warn && period - runAt(tt) < 0.9) return false } return true }
	}
}
function carModel (len) {
	const g = grp(); const c = pick(['#ff4d6d', '#ffd23f', '#36c98a', '#9b5cff', '#ff8a3d', '#5aa9ff', '#ff6fc4'])
	box(len, 0.6, 1.3, c, 0, 0.55, 0, g, 0.22); box(len * 0.55, 0.5, 1.15, c, -0.1, 1.05, 0, g, 0.2); box(len * 0.5, 0.36, 1.18, '#cfefff', -0.1, 1.08, 0, g, 0.12)
	;[-1, 1].forEach((sx) => [-1, 1].forEach((sz) => { const w = cyl(0.27, 0.27, 0.24, '#2a2150', sx * len * 0.3, 0.28, sz * 0.62, g, 12); w.rotation.x = Math.PI / 2 }))
	box(0.08, 0.18, 0.3, '#fff6a8', len / 2, 0.6, 0.38, g, 0.03); box(0.08, 0.18, 0.3, '#fff6a8', len / 2, 0.6, -0.38, g, 0.03)
	fuse(g); return g
}
function truckModel (len) {
	const g = grp(); const c = pick(['#3a8bff', '#ff4d6d', '#36c98a'])
	box(len * 0.68, 1.5, 1.4, '#f4f1ea', -len * 0.16, 1.05, 0, g, 0.15); box(len * 0.3, 1.1, 1.35, c, len * 0.34, 0.85, 0, g, 0.2); box(len * 0.12, 0.45, 1.2, '#cfefff', len * 0.44, 1.1, 0, g, 0.08)
	;[-0.38, 0.05, 0.36].forEach((k) => [-1, 1].forEach((sz) => { const w = cyl(0.3, 0.3, 0.24, '#2a2150', k * len, 0.3, sz * 0.66, g, 12); w.rotation.x = Math.PI / 2 }))
	fuse(g); return g
}
