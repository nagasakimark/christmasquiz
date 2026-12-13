// Straight races away from the camera: pigs, horses, ducks and frogs.
// Each racer has a planned finish time (the fair order). A pace controller keeps them on plan,
// so crashes, jumps, dodges and speed bursts all happen for real and the racers catch up afterwards.
import { THREE, rand, pick, shuffle, clamp, lerp, v3, sph, box, cyl, cone, torus, capsule, grp, plane, flatDisc, arch, checker, bunting, sfx, ordinal, PAL, tree, bush, cloud, canvasTex, stripeTex, jn } from './engine.js'

export const LANE = 1.8
export function finishTimes (order, T0) { const out = {}; let t = T0; order.forEach((tm, k) => { out[tm.id] = t; t += k === 0 && Math.random() < 0.35 ? rand(0.1, 0.25) : rand(0.3, 0.9) }); return out }

// obstacle pieces (about one lane wide)
const OB = {
	fence: (w) => { const g = grp(); [-1, 1].forEach((s) => box(0.14, 1.2, 0.14, '#ffffff', s * w / 2, 0.6, 0, g)); box(w, 0.2, 0.14, '#ff4d6d', 0, 1.05, 0, g); box(w, 0.16, 0.12, '#ffffff', 0, 0.6, 0, g); return g },
	log: (w) => { const g = grp(); const l = cyl(0.38, 0.38, w, '#a0663f', 0, 0.38, 0, g, 16); l.rotation.z = Math.PI / 2; [-1, 1].forEach((s) => { const e = cyl(0.33, 0.33, 0.02, '#e8c08a', s * w / 2 + s * 0.005, 0.38, 0, g, 16); e.rotation.z = Math.PI / 2 }); return g },
	rock: () => { const g = grp(); const r = sph(0.65, '#a3a9bd', 0, 0.35, 0, g); r.scale.set(0.7, 0.5, 0.6); sph(0.3, '#b9bfd1', 0.3, 0.3, 0.2, g); return g },
	hay: (w) => { const g = grp(); const h = cyl(0.6, 0.6, w, '#f2c94c', 0, 0.6, 0, g); h.rotation.z = Math.PI / 2; [-0.3, 0.3].forEach((x) => { const t = torus(0.61, 0.04, '#d9a521', x * w, 0.6, 0, g); t.rotation.y = Math.PI / 2 }); return g },
	water: (w) => { const g = grp(); box(w, 0.08, 1.6, '#3aa8ff', 0, 0.06, 0, g, 0.03); box(w, 0.5, 0.2, '#2f9e55', 0, 0.25, 1, g, 0.05); return g },
	croc: (w) => { const g = grp(); box(w, 0.45, 0.8, '#2f9e44', 0, 0.2, 0, g, 0.2); const head = grp(0, 0.45, 0, g); box(w, 0.2, 0.6, '#37b354', 0, 0, 0, head); [-0.3, 0.3].forEach((x) => { sph(0.16, '#ffffff', x, 0.22, 0, head); sph(0.08, '#1b1b2a', x, 0.24, 0.14, head) }); for (let k = -2; k < 3; k++) cone(0.07, 0.18, '#ffffff', k * w / 6, -0.15, 0.32, head, 6).rotation.x = Math.PI; g.userData.jaw = head; return g },
	car: (w) => { const g = grp(); const c = pick(['#ff4d6d', '#ffd23f', '#3a8bff', '#9b5cff', '#1fd1c1']); box(w, 0.55, 0.9, c, 0, 0.5, 0, g, 0.2); box(w * 0.6, 0.4, 0.7, c, 0, 0.95, 0, g, 0.18); box(w * 0.58, 0.3, 0.72, '#cfefff', 0, 0.98, 0, g, 0.1); [-1, 1].forEach((a) => [-1, 1].forEach((b) => sph(0.2, '#1b1b2a', a * w * 0.38, 0.2, b * 0.42, g))); return g }
}
const CRASH = {
	croc: ['が ワニに ぶつかった！ 🐊', 'ガブッ！', '#4cd964'], log: ['が まるたで ころんだ！ 🪵', 'ゴツン！', '#a0663f'], rock: ['が いわに ぶつかった！', 'ゴン！', '#9aa3b5'],
	fence: ['が さくに ぶつかった！', 'バキッ！', '#ffffff'], hay: ['が わらに つっこんだ！', 'ボフッ！', '#f2c94c'], water: ['が みずに おちた！ 💦', 'バシャーン！', '#7ad0ff'], car: ['が くるまに ぶつかった！ 🚗', 'ブッブー！', '#ffd23f']
}

// opts: kind, length, time, make(team,i), theme, obstacles[], boost, jumpH, bob(r,t)
// Christmas versions add: ob (more obstacle builders), crash (their messages), dress(S, L, W) (own start and finish),
// call (a sound now and then), each(r, dt, now) (extra per-racer animation), dustAt (puff height)
export async function laneRace (S, teams, order, opts) {
	const OBS = { ...OB, ...(opts.ob || {}) }; const CRASHES = { ...CRASH, ...(opts.crash || {}) }
	const n = teams.length; const L = opts.length || 90; const W = Math.max(n * LANE + 1.5, 10)
	const laneX = (i) => (i - (n - 1) / 2) * LANE
	const T0 = (opts.time || 18) + rand(-1, 1); const plan = finishTimes(order, T0)
	opts.theme.decorate(S, L, W)
	// start line and finish line with posts, arches and bunting
	if (opts.dress) opts.dress(S, L, W); else {
	const st = checker(W, 1.3); st.position.z = 0.6; S.add(st)
	const fl = checker(W, 1.3); fl.position.z = -L; S.add(fl)
	;[-1, 1].forEach((s) => { S.deco(cyl(0.3, 0.3, 6, '#ffffff', s * (W / 2 + 0.4), 3, 0.6), sph(0.55, '#ffd23f', s * (W / 2 + 0.4), 6.2, 0.6)) })
	const a1 = arch(W, '#ff4d6d', '#ffd23f'); a1.position.z = -L; S.deco(a1)
	for (let z = -12; z > -L; z -= 22) { const b = bunting(W + 1.4); b.position.set(0, 5.2, z); S.deco(b); [-1, 1].forEach((s) => S.deco(cyl(0.12, 0.12, 5.4, '#ffffff', s * (W / 2 + 0.7), 2.7, z, null, 8))) }
	}

	// obstacles: rows across the track, some lanes left free
	const kinds = opts.obstacles; let bag = []
	const rows = Math.max(4, Math.round(L / 12) + Math.floor(rand(-1, 2))); const step = 0.77 / (rows - 1); const obs = []
	for (let r = 0; r < rows; r++) {
		if (!bag.length) bag = shuffle(kinds); const k = bag.pop()
		const at = L * (0.13 + r * step + (r && r < rows - 1 ? rand(-step * 0.35, step * 0.35) : 0))
		const nb = Math.max(2, Math.round(W / 4.2)); const cell = (W - 1.5) / nb
		const used = shuffle([...Array(nb).keys()]).slice(0, Math.max(1, nb - Math.floor(Math.random() * Math.ceil(nb * 0.5))))
		for (const c of used) {
			const x = -W / 2 + 0.75 + cell * (c + 0.5) + rand(-cell * 0.3, cell * 0.3); const z = -(at + rand(-2.4, 2.4))
			const w = Math.min(1.45, LANE * 0.86); const g = OBS[k](w); g.position.set(x, 0, z); S.add(g)
			const o = { id: obs.length, kind: k, x, at: -z, g, wob: 0 }
			if (k === 'car') { const ph = rand(6.28); const sp = rand(0.7, 1.5); const A = Math.max(1, W / 2 - 1.1); S.tick((dt, t) => { o.x = Math.sin(t * sp + ph) * A; g.position.x = o.x; g.rotation.y = Math.cos(t * sp + ph) > 0 ? Math.PI / 2 : -Math.PI / 2 }) }
			if (k === 'croc') { const ph = rand(6); S.tick((dt, t) => { g.userData.jaw.rotation.x = -Math.max(0, Math.sin(t * 4 + ph)) * 0.5 }) }
			S.tick((dt) => { o.wob = Math.max(0, o.wob - dt); g.rotation.x = Math.sin(o.wob * 22) * o.wob * 0.5 })
			obs.push(o)
		}
	}

	// racers
	const R = teams.map((team, i) => {
		const c = S.char(team, { make: (t) => opts.make(t, i), tagY: opts.tagY || 2.6 }); c.position.set(laneX(i), 0, 1.6)
		return { c, team, i, x: laneX(i), goal: laneX(i), d: -1.6, T: plan[team.id], stun: 0, dur: 1, jump: null, plan: {}, mod: 1, next: rand(1, 2.5), think: rand(1), fx: 0, place: 0 }
	})
	window.__R = R
	const fitCam = (snap) => {
		const live = R.filter((r) => !r.place); const pts = []
		for (const r of (live.length ? live : R)) { const z = -Math.min(r.d, L); pts.push(v3(r.x - 0.9, 0, z + 1.4), v3(r.x + 0.9, 2.9, z), v3(r.x, 1, z - 2.5)) }
		S.fit(pts, { pitch: 0.5, pad: 1.08, min: 9, snap, rate: 2.5 })
	}
	fitCam(true)
	await S.countdown(opts.intro || 'いちに ついて…')
	R.forEach((r) => { r.c.userData.mode = 'run'; const c = r.c; S.anim(0.3, (k) => { c.rotation.y = k * Math.PI }) })
	S.status(opts.during || 'いけ いけ！')
	if (opts.kind === 'pig' || opts.kind === 'horse') { let hb = 0; S.tick((dt) => { if (R.some((r) => !r.place) && (hb -= dt) < 0) { hb = 0.27; sfx.hoof() } }) }
	let animalT = 0
	const avg = L / T0
	const t0 = S.time; let finished = 0
	await new Promise((resolve) => {
		const off = S.tick((dt, now) => {
			const t = now - t0
			if ((animalT -= dt) < 0) { animalT = rand(1.5, 3.5); (opts.call || ({ pig: sfx.oink, duck: sfx.quack, frog: sfx.ribbit })[opts.kind])?.() }
			for (const r of R) {
				const u = r.c.userData
				if (!r.place) {
					// bursts of speed (the controller pays them back later)
					if ((r.next -= dt) < 0 && !r.jump) { r.next = rand(0.6, 2); r.mod = rand(0.6, 1.45); if (r.mod > 1.38 && opts.boost && t < r.T - 3) S.status(`${jn(r.team)}${opts.boost}`) }
					if (r.stun > 0) { r.stun -= dt; u.mode = 'scared'; u.pose = true; const k = 1 - r.stun / r.dur; u.body.rotation.x = -Math.sin(Math.min(1, k * 2.5) * Math.PI / 2) * 1.5 * (k < 0.65 ? 1 : (1 - k) / 0.35); u.body.rotation.z = 0 }
					else {
						u.mode = 'run'; u.pose = !!r.jump
						const left = Math.max(0.25, r.T - t); const need = (L - r.d) / left
						const sp = clamp(need * lerp(r.mod, 1, clamp(1 - left / 6, 0, 1)), 0, avg * 2.6)
						r.d += sp * dt; u.pace = clamp(sp / avg, 0.6, 1.6); if (t >= r.T) r.d = L
						if ((r.think -= dt) < 0) { r.think = rand(0.5, 1.8); r.goal = r.x + rand(-3.5, 3.5) }
						for (const o of obs) {
							const ahead = o.at - r.d; if (ahead > 7 || ahead < -1 || r.plan[o.id] === 'done') continue
							const dx = r.x - o.x; const inLane = Math.abs(dx) < 1.35
							if (!r.plan[o.id] && Math.abs(dx) < 1.9 && ahead > 0) { const p = Math.random(); const canCrash = t < r.T - 5; r.plan[o.id] = p < 0.55 ? 'steer' : p < 0.8 || !canCrash ? 'jump' : 'crash' }
							const pl = r.plan[o.id]
							if (pl === 'steer' && ahead > -0.5) { let s = Math.sign(dx) || 1; if (Math.abs(o.x + s * 2) > W / 2 - 0.6) s = -s; r.goal = o.x + s * 2.1 }
							const jl = opts.kind === 'horse' || opts.kind === 'pig' ? 3 : 2.6
							if (!r.jump && inLane && ((pl === 'jump' && ahead <= jl) || (pl === 'steer' && ahead <= 1.6 && Math.abs(dx) < 1))) { r.jump = { a: r.d, b: o.at + jl }; r.plan[o.id] = 'done'; if (r.i % 3 === 0) sfx.boing() }
							else if (!r.jump && inLane && ahead <= 1 && ahead > -0.2) {
								r.plan[o.id] = 'done'; r.d = Math.max(0, o.at - 1); r.stun = r.dur = rand(0.9, 1.4); r.after = o; o.wob = 0.8
								const [txt, word, col] = CRASHES[o.kind]; S.status(`${jn(r.team)}${txt}`); S.banner(word, col); sfx.splat(); S.burst(v3(r.x, 0.8, -r.d - 0.6), col, 14, 4)
								break
							}
						}
						if (r.after && r.stun <= 0) { r.jump = { a: r.d, b: r.after.at + 2.6 }; r.after = null; sfx.boing() }
						if (r.jump && r.d >= r.jump.b) { r.jump = null; S.burst(v3(r.x, 0.1, -r.d), '#ffffff', 4, 2, { size: 0.12, life: 0.35 }) }
					}
					if (r.d >= L) {
						r.d = L; finished++; r.place = finished; S.place(r.team); u.mode = 'cheer'; u.pose = false; u.body.rotation.set(0, 0, 0); r.c.rotation.y = 0; r.jump = null
						S.status(`${finished === 1 ? '🥇' : '🏁'} ${jn(r.team)}が ${finished}いで ゴール！`)
						if (finished === 1) { S.confetti(v3(r.x, 2, -L)); S.banner(`${jn(r.team)}!`, r.team.color) }
						if (finished === n) S.wait(1.6).then(resolve)
					}
				}
				// sideways: steer, keep apart, stay on the track; finished racers line up
				r.goal = clamp(r.place ? laneX(r.place - 1) : r.goal, -W / 2 + 0.6, W / 2 - 0.6)
				const vx = r.stun > 0 ? 0 : clamp((r.goal - r.x) * 2.2, -3.6, 3.6); r.x += vx * dt
				for (const o of R) if (o !== r && !o.place && !r.place && Math.abs(o.d - r.d) < 1.2) { const dx = r.x - o.x; if (Math.abs(dx) < 1.05) { const k = (1.05 - Math.abs(dx)) * 0.5 * (Math.sign(dx) || (r.i > o.i ? 1 : -1)); r.x += k * Math.min(1, dt * 10); o.x -= k * Math.min(1, dt * 10); u.wobZ = -k * 0.4 } }
				r.x = clamp(r.x, -W / 2 + 0.6, W / 2 - 0.6)
				if (!r.place && r.stun <= 0) r.c.rotation.y = Math.PI - vx * 0.14
				const jy = r.jump ? Math.sin(Math.PI * clamp((r.d - r.jump.a) / (r.jump.b - r.jump.a), 0, 1)) : 0
				if (r.jump) { u.body.rotation.x = (r.d - (r.jump.a + r.jump.b) / 2) * 0.14; u.legs.forEach((l) => { l.rotation.x = -1.1 }) }
				r.c.position.x = r.x; r.c.position.z = -r.d - (r.place ? 1.4 + ((n - r.place) % 3) * 0.9 : 0)
				r.c.position.y = jy * (opts.jumpH || (opts.kind === 'horse' ? 2.6 : 2.3)) + (opts.bob ? opts.bob(r, now) : 0)
				if (opts.each) opts.each(r, dt, now)
				if (!r.place && !r.jump && r.stun <= 0 && (r.fx -= dt) < 0) { r.fx = 0.16; S.puff(v3(r.x + rand(-0.3, 0.3), 0.2, -r.d + 0.8), opts.theme.dust || '#ffffff', v3(rand(-1, 1), rand(0.5, 2), 1), { size: 0.14, life: 0.45 }) }
			}
			const ranked = [...R].sort((a, b) => (a.place || 99) - (b.place || 99) || b.d - a.d)
			S.board(ranked.map((r) => ({ team: r.team })))
			fitCam()
			if (finished === n) off()
		})
	})
	return R
}

// themes
const treeAt = (x, z) => { const t = tree(rand(1, 1.5)); t.position.set(x, 0, z); return t }
const bushAt = (x, z) => { const b = bush(rand(0.9, 1.4), pick(['#4cd964', '#36c98a', '#7ee06b'])); b.position.set(x, 0.3, z); return b }
const cloudAt = (x, y, z) => { const c = cloud(rand(1.6, 3)); c.position.set(x, y, z); return c }
function waterTex () { const t = canvasTex(128, 128, (x) => { x.fillStyle = '#35a9f5'; x.fillRect(0, 0, 128, 128); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 5; x.lineCap = 'round'; for (let i = 0; i < 6; i++) { const y = 10 + i * 21; const o = (i % 2) * 40; x.beginPath(); x.moveTo(10 + o, y); x.quadraticCurveTo(30 + o, y - 6, 50 + o, y); x.stroke() } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t }
function barn () { const g = grp(); box(6, 4, 5, '#e8453c', 0, 2, 0, g, 0.2); const r = box(6.6, 0.4, 3.6, '#7a3b2e', 0, 4.6, -1.2, g, 0.1); r.rotation.x = 0.6; const r2 = box(6.6, 0.4, 3.6, '#7a3b2e', 0, 4.6, 1.2, g, 0.1); r2.rotation.x = -0.6; box(2, 2.6, 0.1, '#ffffff', 0, 1.3, 2.52, g, 0.05); return g }
// a crowd of little round fans that bounce
export function crowd (S, x, z, len, dir = 1, rows = 3) {
	const n = Math.round(len / 0.9); const g = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.28, 0.25, 4, 10), new THREE.MeshStandardMaterial({ roughness: 0.5 }), n * rows)
	const m = new THREE.Matrix4(); const base = []
	for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const k = r * n + i; base.push([x - dir * r * 1.6, 0.9 + r * 0.7 + 0.35, z - len / 2 + i * 0.9 + rand(-0.2, 0.2), rand(6)]); g.setColorAt(k, new THREE.Color(pick(PAL))) }
	S.add(g)
	S.tick((dt, t) => { base.forEach(([bx, by, bz, ph], k) => { m.makeTranslation(bx, by + Math.max(0, Math.sin(t * 6 + ph)) * 0.25, bz); g.setMatrixAt(k, m) }); g.instanceMatrix.needsUpdate = true })
	return g
}
export const THEMES = {
	farm: {
		dust: '#e0b07a',
		decorate (S, L, W) {
			S.sky('#3aa8ff', '#d5f4ff')
			S.add(plane(600, 600, '#7fd66a', 0, 0, -L / 2))
			S.add(plane(W, L + 30, '#d99a5b', 0, 0.01, -L / 2 + 4))
			for (let k = 1; k < Math.round(W / LANE); k++) S.deco(box(0.06, 0.02, L + 20, '#e8b27a', -W / 2 + k * LANE, 0.02, -L / 2 + 4, null, 0.01))
			;[-1, 1].forEach((s) => { for (let z = 8; z > -L - 20; z -= 2.2) S.deco(box(0.18, 1.1, 0.18, '#ffffff', s * (W / 2 + 0.4), 0.55, z, null, 0.04)); S.deco(box(0.12, 0.14, L + 30, '#ffffff', s * (W / 2 + 0.4), 0.95, -L / 2 - 6, null, 0.04), box(0.12, 0.14, L + 30, '#ffffff', s * (W / 2 + 0.4), 0.5, -L / 2 - 6, null, 0.04)) })
			const gs = W / 2 + 4
			for (let r = 0; r < 3; r++) S.deco(box(1.6, 0.9 + r * 0.7, L + 10, ['#ff4d6d', '#ffffff', '#ff4d6d'][r], -(gs + r * 1.6), 0.45 + r * 0.35, -L / 2))
			crowd(S, -gs, -L / 2, L + 6)
			for (let z = 4; z > -L - 20; z -= 7) S.deco(treeAt(gs + rand(3, 14), z + rand(-2, 2)))
			for (let z = -10; z > -L; z -= 34) { const b = barn(); b.position.set(gs + 20, 0, z); b.rotation.y = -Math.PI / 2; S.deco(b) }
			for (let i = 0; i < 8; i++) S.deco(cloudAt(pick([-1, 1]) * rand(W / 2 + 12, 60), rand(20, 30), rand(-L - 40, -10)))
		}
	},
	river: {
		dust: '#ffffff',
		decorate (S, L, W) {
			S.sky('#4fc3ff', '#e2f7ff')
			S.add(plane(600, 600, '#7fd66a', 0, -0.3, -L / 2))
			const t = waterTex(); t.repeat.set(W / 4, (L + 30) / 4)
			S.add(plane(W + 2, L + 30, new THREE.MeshStandardMaterial({ map: t, roughness: 0.15, metalness: 0.05 }), 0, 0.01, -L / 2 + 4))
			S.tick((dt) => { t.offset.y += dt * 0.25 })
			;[-1, 1].forEach((s) => { const bank = capsule(0.7, L + 28, '#e9cf93', s * (W / 2 + 1), 0, -L / 2 + 4); bank.rotation.x = Math.PI / 2; S.deco(bank); for (let z = 6; z > -L - 20; z -= 3.2) { if (Math.random() < 0.6) { const re = grp(s * (W / 2 + 1.9 + rand(0.6)), 0, z); cyl(0.04, 0.04, rand(1.2, 2), '#5b8f3a', 0, 0.8, 0, re, 4); capsule(0.09, 0.25, '#8a5a3b', 0, 1.7, 0, re); S.deco(re) } } })
			for (let z = 4; z > -L - 20; z -= 6) [-1, 1].forEach((s) => S.deco(Math.random() < 0.6 ? treeAt(s * (W / 2 + rand(4, 16)), z + rand(-2, 2)) : bushAt(s * (W / 2 + rand(3, 10)), z)))
			for (let i = 0; i < 14; i++) S.add(flatDisc(rand(0.4, 0.7), '#3fbf5f', pick([-1, 1]) * (W / 2 - rand(0.2, 0.6)), 0.03, -rand(0, L)))
			for (let i = 0; i < 8; i++) S.deco(cloudAt(pick([-1, 1]) * rand(W / 2 + 12, 60), rand(20, 30), rand(-L - 40, -10)))
		}
	},
	frog: {
		dust: '#ffffff',
		decorate (S, L, W) {
			S.sky('#3aa8ff', '#d9f6ff')
			S.add(plane(600, 600, '#6fd35a', 0, 0, -L / 2))
			const t = stripeTex('#7fe06a', '#74d660', 2); t.repeat.set(1, (L + 30) / 4)
			S.add(plane(W, L + 30, new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 }), 0, 0.01, -L / 2 + 4))
			;[-1, 1].forEach((s) => { const rail = capsule(0.35, L + 28, '#ffd23f', s * (W / 2 + 0.4), 0.2, -L / 2 + 4); rail.rotation.x = Math.PI / 2; S.deco(rail) })
			for (let z = 4; z > -L - 20; z -= 5) [-1, 1].forEach((s) => S.deco(Math.random() < 0.5 ? treeAt(s * (W / 2 + rand(3, 14)), z) : bushAt(s * (W / 2 + rand(2, 8)), z)))
			for (let i = 0; i < 10; i++) { const p = grp(pick([-1, 1]) * (W / 2 + rand(3, 12)), 0, -rand(0, L)); flatDisc(1.6, '#3aa8ff', 0, 0.02, 0, p); flatDisc(0.5, '#3fbf5f', 0.5, 0.04, 0.3, p); S.add(p) }
			for (let i = 0; i < 8; i++) S.deco(cloudAt(pick([-1, 1]) * rand(W / 2 + 12, 60), rand(20, 30), rand(-L - 40, -10)))
		}
	}
}
