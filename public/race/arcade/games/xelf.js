// Christmas version of Frog Dash: everyone hops across Santa's workshop: toy conveyor belts, a toy train track and an icy pond.
// Every frog paces itself towards its planned finish time and waits at the kerb for gaps in the traffic.
// The last belts or rails lead straight onto the goal, and frogs start that final crossing in the planned
// order, so the result is always the fair draw. A frog that has got ahead of one planned to beat it waits
// at the kerb, and sometimes loses patience, dashes out and is sent back by a toy car or the train (or
// falls in the pond).
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, grp, plane, flatDisc, tree, bush, cloud, arch, checker, fuse, sfx, PAL, jn, torus, canvasTex } from '../engine.js'
import { RED, GREEN, GOLD, SNOW, present, xtree, snowman, candyLine, wreathArch, lights, canePost, presentPile, snowfall } from '../xmas.js'
import { finishTimes } from '../lanerace.js'

const D = 2.2 // depth of one row
const HOP = 0.36
const FS = 0.78 // frog size

export default {
	title: 'Workshop Crossing', emoji: '🚂', xmas: true,
	async run (S, teams, order) {
		const n = teams.length; const COL = 2.1; const W = Math.max(10, n * COL + 2); const HALF = W / 2 + 16
		S.sky('#3b3f8f', '#ffd9c2', false)

		// ---- the course: grass strips between roads, a railway and a lily-pad pond ----
		const blocks = shuffle(['road2', 'road3', 'rail', 'pond', 'road3']).slice(0, 4)
		if (!blocks.includes('rail')) blocks[2] = 'rail'
		// the last thing before the goal is always traffic (a belt or the railway): frogs that are too far ahead
		// get sent back there, so the finish sorts itself out with bumps instead of waiting
		if (blocks[3] === 'pond' || blocks[3] === 'road2') { const k = blocks.findIndex((b, i) => i < 3 && (b === 'road3' || b === 'rail')); if (k >= 0) [blocks[k], blocks[3]] = [blocks[3], blocks[k]]; else blocks[3] = 'road3' }
		const rows = [{ k: 'grass' }, { k: 'grass' }]
		for (const b of blocks) {
			if (b.startsWith('road')) { const m = Number(b[4]); let dir = pick([-1, 1]); for (let i = 0; i < m; i++) { rows.push({ k: 'road', dir, edge: i === 0 ? 'near' : i === m - 1 ? 'far' : '' }); dir = -dir } }
			else if (b === 'rail') rows.push({ k: 'rail', dir: pick([-1, 1]) })
			else rows.push({ k: 'pond' }, { k: 'pond' })
			rows.push({ k: 'grass' })
		}
		rows.pop() // the last belts or rails lead straight onto the goal: there's nowhere to stand about before the line
		rows.push({ k: 'goal' })
		const NR = rows.length - 1; const zOf = (r) => -r * D; const L = NR * D
		const colX = (i) => (i - (n - 1) / 2) * COL

		S.add(plane(600, 600, SNOW, 0, -0.02, -L / 2))
		const lanes = []
		rows.forEach((row, r) => {
			const z = zOf(r)
			if (row.k === 'grass' || row.k === 'goal') {
				S.add(plane(HALF * 2, D, r % 2 ? '#f4f8ff' : '#e8f0fb', 0, 0, z))
				for (let k = 0; k < 4; k++) { const s = pick([-1, 1]); const x = s * rand(W / 2 + 1.5, HALF - 2); const p = Math.random(); S.deco(p < 0.4 ? xtree(rand(0.6, 0.85)).translateX(x).translateZ(z) : p < 0.75 ? presentPile(2, 0.6).translateX(x).translateZ(z) : snowman(0.55).translateX(x).translateZ(z)) }
			} else if (row.k === 'road') {
				// a toy conveyor belt, its chevrons sliding the way the toys go
				const bt = beltTex(); bt.repeat.set(HALF * 2 / 2, 1); S.add(plane(HALF * 2, D * 0.94, new THREE.MeshStandardMaterial({ map: bt, roughness: 0.6 }), 0, 0.01, z)); S.tick((dt) => { bt.offset.x -= dt * 0.6 * row.dir })
				;[-1, 1].forEach((e) => S.deco(box(HALF * 2, 0.16, 0.14, GOLD, 0, 0.08, z + e * D * 0.47, null, 0.04)))
				lanes[r] = makeLane(S, row, z, HALF, W)
			} else if (row.k === 'rail') {
				S.add(plane(HALF * 2, D, '#c9e3f5', 0, 0.01, z))
				for (let x = -HALF; x < HALF; x += 1.2) S.deco(box(0.35, 0.1, 1.8, x % 2.4 < 1.2 ? RED : '#ffffff', x, 0.05, z, null, 0.03))
				;[-0.55, 0.55].forEach((dz) => S.deco(box(HALF * 2, 0.12, 0.12, '#9aa3b5', 0, 0.14, z + dz, null, 0.02)))
				lanes[r] = makeTrain(S, row, z, HALF, W)
			} else if (row.k === 'pond') {
				const water = plane(HALF * 2, D, new THREE.MeshStandardMaterial({ color: '#2f78c4', roughness: 0.15 }), 0, 0.005, z); S.add(water)
				for (let i = 0; i < n; i++) { const p = flatDisc(0.85, '#e6f6ff', colX(i), 0.06, z); S.add(p); const sn = sph(0.22, '#ffffff', colX(i) + 0.45, 0.08, z - 0.35, S.scene); sn.scale.y = 0.4 }
				for (let x = -HALF + 2; x < HALF; x += rand(3, 6)) if (Math.abs(x) > W / 2) { const p = flatDisc(rand(0.5, 0.9), '#e6f6ff', x, 0.06, z + rand(-0.6, 0.6)); S.add(p) }
			}
		})
		// start and goal
		const st = candyLine(W, 1); st.position.z = zOf(0) + 1.1; S.add(st)
		const gl = candyLine(W, 1); gl.position.z = zOf(NR) + 0.6; S.add(gl)
		const a1 = wreathArch(S, W + 1, 5); a1.position.z = zOf(NR) + 0.6; S.deco(a1)
		// Santa's workshop behind the goal, with lights along its roof
		const shop = grp(0, 0, zOf(NR) - 9, S.scene); box(W + 14, 7, 6, '#c0392b', 0, 3.5, 0, shop, 0.3); box(W + 15, 0.6, 7, '#ffffff', 0, 7.2, 0, shop, 0.2); box(4, 4.5, 0.3, '#6b3a1e', 0, 2.25, 3.05, shop, 0.1)
		for (let k = -2; k <= 2; k++) if (k) { const w = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.6), new THREE.MeshBasicMaterial({ color: '#ffe39a' })); w.position.set(k * (W + 8) / 5, 4.2, 3.06); shop.add(w) }
		lights(S, [v3(-W / 2 - 7, 6.8, zOf(NR) - 5.8), v3(W / 2 + 7, 6.8, zOf(NR) - 5.8)], { sag: 0.4, gap: 0.5, r: 0.14 })
		snowfall(S)
		for (let i = 0; i < 8; i++) { const c = cloud(rand(1.6, 2.6)); c.position.set(pick([-1, 1]) * rand(W / 2 + 10, 40), rand(16, 24), rand(-L - 20, 0)); S.deco(c) }
		S.bake()

		// ---- the frogs ----
		const T0 = 17 + NR * 0.2 + rand(-1, 1); const plan = finishTimes(order, T0)
		{ let prev = -9; order.forEach((tm) => { plan[tm.id] = Math.max(plan[tm.id], prev + 0.8); prev = plan[tm.id] }) } // finishes at least 0.8 s apart: room to hop in one by one
		const ix = shuffle([...Array(n).keys()])
		const F = teams.map((team, i) => {
			const c = S.char(team, { tagY: 2.6 }); const x = colX(ix[i]); c.position.set(x, 0, zOf(0)); c.rotation.y = Math.PI; c.scale.setScalar(FS)
			return { team, c, x, r: 0, T: plan[team.id], next: 0, hopping: false, done: false, flat: 0, rank: order.indexOf(team) }
		})
		const fitCam = (snap) => {
			const live = F.filter((f) => !f.done); const pts = []
			for (const f of (live.length ? live : F)) pts.push(v3(f.x - 1, 0, f.c.position.z + 1.2), v3(f.x + 1, 2, f.c.position.z - D * 2.5))
			S.fit(pts, { pitch: 0.72, yaw: 0.32, pad: 1.02, min: 12, snap, rate: 2 })
		}
		fitCam(true)
		await S.countdown('みんな ならんで…')
		S.status('🚂 おもちゃに きをつけて！ ピョン ピョン！')

		let t = 0; let finished = 0; let cheekies = 0
		const safeAt = (r, x, t0, t1) => { const ln = lanes[r]; return !ln || ln.free(x, t0, t1) }
		const hop = (f, to) => {
			f.hopping = true; const z = zOf(to)
			S.hop(f.c, v3(f.x, 0, z), 0.9, HOP).then(() => {
				f.hopping = false; f.r = to; S.puff(v3(f.x, 0.1, z), rows[to].k === 'pond' ? '#e6f6ff' : '#ffffff', v3(0, 1, 0), { size: 0.18, life: 0.35 })
				if (rows[to].k === 'pond') sfx.splash()
				if (to === NR) { f.done = true; finished++; S.place(f.team); f.c.userData.mode = 'cheer'; f.c.rotation.y = 0; S.confetti(v3(f.x, 1.5, zOf(NR)), 20); if (finished === 1) { S.banner('ゴール！', '#4cd964'); S.status(`🏆 ${jn(f.team)}が いちばん！`) } }
			})
		}
		const bonk = (f, by) => {
			f.bonks = (f.bonks || 0) + 1; f.flat = 0.9; f.hopping = true; S.banner(by === 'rail' ? 'ポッポー！' : 'ぺちゃんこ！', '#ff6fa2'); sfx.splat(); S.shake = 0.25
			S.status(`😵 ${jn(f.team)}が おもちゃに ぶつかった！ もどって やりなおし！`)
			const c = f.c; S.anim(0.12, (k) => { c.scale.set(FS * (1 + k * 0.5), FS * (1 - k * 0.8), FS * (1 + k * 0.5)) }).then(() => S.wait(0.55)).then(() => {
				let back = f.r; while (back > 0 && rows[back].k !== 'grass') back--
				S.anim(0.2, (k) => { c.scale.set(FS * (1.5 - k * 0.5), FS * (0.2 + k * 0.8), FS * (1.5 - k * 0.5)) })
				return S.hop(c, v3(f.x, 0, zOf(back)), 1.8, 0.45).then(() => { f.r = back; f.hopping = false; f.chain = 0; f.stuck = 0; f.next = t + 0.2 })
			})
		}

		// a splash into the pond: swim back to the bank
		const dunk = (f, to) => {
			f.hopping = true; f.mishap = t; const c = f.c
			S.hop(c, v3(f.x + rand(-0.6, 0.6), 0, zOf(to) + rand(-0.5, 0.5)), 0.9, HOP).then(() => {
				sfx.splash(); S.banner('ドボン！', '#3a8bff'); S.status(`💦 ${jn(f.team)}が いけに おちた！`); S.burst(c.position.clone().setY(0.3), '#bfe9ff', 18, 4, { size: 0.18 })
				return S.anim(0.3, (k) => { c.position.y = -k * 0.9 })
			}).then(() => S.wait(0.6)).then(() => {
				let back = f.r; while (back > 0 && rows[back].k !== 'grass') back--
				c.position.y = 0; return S.hop(c, v3(f.x, 0, zOf(back)), 1.6, 0.45).then(() => { f.r = back; f.hopping = false; f.next = t + 0.2 })
			})
		}
		// should this frog be held back? Someone planned to finish before it isn't ahead of it
		// (well ahead of them anywhere, or level with them near the end)
		const tooFast = (f) => F.some((o) => !o.done && o.rank < f.rank && (o.r <= f.r - 1 - (f.r < NR - 4 ? 1 : 0) || (f.r >= NR - 1 && o.r <= f.r)))

		await new Promise((resolve) => {
			const off = S.tick((dt) => {
				t += dt
				for (const ln of lanes) if (ln) ln.step(t)
				for (const f of F) {
					if (f.done || f.hopping) continue
					// a car or train arriving while the frog sits on its lane
					const here = lanes[f.r]
					if (here && !f.finalGo && !here.free(f.x, t, t + 0.02, false)) { bonk(f, rows[f.r].k); continue } // (a frog on its final crossing timed it to miss everything)
					if (f.stuck && !f.chain) { if (t > f.stuck) bonk(f, rows[f.r].k); continue } // dashed out: waits there for the car or train to arrive
					if (t < f.next) continue
					const to = f.r + 1; const left = NR - f.r; const slack = f.T - t - left * 0.45
					// ahead of someone who should beat it: on the pond it may fall in
					const hold = tooFast(f)
					if (hold && rows[to].k === 'pond' && t - (f.mishap || -9) > 2.2 && Math.random() < 0.5) { dunk(f, to); continue }
					// roads and rails: look along the whole crossing and only go when every lane will be clear,
					// then cross in one quick chain of hops (a cheeky frog sometimes doesn't look properly…)
					if (lanes[to] && !f.chain) {
						let k = 0; while (lanes[to + k]) k++
						const step = HOP + 0.05; let ok = true
						const m = to + k === NR ? 0.2 : 0 // a little extra room on the final crossing
						let bad = -1; for (let i = 0; i < k && ok; i++) { ok = lanes[to + i].free(f.x, t + i * step + HOP * 0.4 - m, t + (i + 1) * step + HOP * 0.7 + m); if (!ok) bad = i }
						const last = to + k === NR // this crossing ends on the goal
						const wait = hold || (last && F.some((o) => !o.done && o.rank < f.rank && !o.finalGo))
						const cheeky = !ok && !last && !wait && slack > 5 && cheekies < (n > 5 ? 2 : 1) && !f.cheeky && Math.random() < 0.004
						// a frog that mustn't go yet waits at the kerb like everyone else; now and then it loses
						// patience, dashes out at the wrong moment and is sent back by a car or the train
						const rash = !ok && wait && t - (f.mishap || -9) > (last ? 3.5 : 2) && Math.random() < 0.05
						if (wait && !rash) { f.next = t + 0.06; f.c.userData.mode = 'scared'; continue }
						if (!ok && !cheeky && !rash) { f.next = t + 0.06; f.c.userData.mode = 'scared'; continue }
						if (last && !rash) f.finalGo = true
						if (rash) f.mishap = t
						if (cheeky) { f.cheeky = true; cheekies++ }
						f.chain = rash ? bad + 1 : last ? k + 1 : k // the final crossing carries straight on over the line; a dash stops in the traffic's path
						if (rash) f.stuck = t + 2.5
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

function beltTex () { const t = canvasTex(128, 64, (x) => { x.fillStyle = '#3d4356'; x.fillRect(0, 0, 128, 64); x.strokeStyle = '#5b6380'; x.lineWidth = 10; for (let k = -1; k < 3; k++) { x.beginPath(); x.moveTo(k * 64 + 20, 6); x.lineTo(k * 64 + 44, 32); x.lineTo(k * 64 + 20, 58); x.stroke() } }); t.wrapS = THREE.RepeatWrapping; return t }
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
	for (let i = 0; i < cars; i++) {
		const x = (i - (cars - 1) / 2) * cl * -row.dir; const c = [RED, GREEN, '#3a8bff', GOLD][i % 4]
		box(cl - 0.35, 1.3, 1.5, c, x, 0.95, 0, train, 0.25); box(cl - 0.3, 0.2, 1.55, GOLD, x, 0.38, 0, train, 0.05)
		;[-1, 1].forEach((k) => [-1, 1].forEach((s) => { const w = cyl(0.36, 0.36, 0.2, '#2a2150', x + k * (cl / 2 - 1.2), 0.38, s * 0.8, train, 12); w.rotation.x = Math.PI / 2 }))
		if (i === 0) { cyl(0.35, 0.45, 1.2, '#2a2150', x + row.dir * (cl / 2 - 1.5), 2.1, 0, train, 12); sph(0.5, '#ffffff', x + row.dir * (cl / 2 - 1.5), 2.95, 0, train) } else for (let q = 0; q < 3; q++) { const p = present(1.2, 0.9, 1, [GOLD, RED, '#ffffff'][q % 3]); p.position.set(x + (q - 1) * 1.6, 1.6, 0); train.add(p) }
	}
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
	const g = grp(); const c = pick([RED, GOLD, GREEN, '#9b5cff', '#5aa9ff', '#ff6fc4'])
	// a wind-up key on top
	const key = grp(-len * 0.1, 1.45, 0, g); cyl(0.07, 0.07, 0.4, GOLD, 0, 0.1, 0, key, 6); [-1, 1].forEach((s) => { const l = torus(0.2, 0.06, GOLD, s * 0.22, 0.35, 0, key); l.rotation.y = 0 })
	box(len, 0.6, 1.3, c, 0, 0.55, 0, g, 0.22); box(len * 0.55, 0.5, 1.15, c, -0.1, 1.05, 0, g, 0.2); box(len * 0.5, 0.36, 1.18, '#cfefff', -0.1, 1.08, 0, g, 0.12)
	;[-1, 1].forEach((sx) => [-1, 1].forEach((sz) => { const w = cyl(0.27, 0.27, 0.24, '#2a2150', sx * len * 0.3, 0.28, sz * 0.62, g, 12); w.rotation.x = Math.PI / 2 }))
	box(0.08, 0.18, 0.3, '#fff6a8', len / 2, 0.6, 0.38, g, 0.03); box(0.08, 0.18, 0.3, '#fff6a8', len / 2, 0.6, -0.38, g, 0.03)
	fuse(g); return g
}
function truckModel (len) {
	const g = grp(); const c = pick([RED, GREEN, '#3a8bff'])
	box(len * 0.68, 0.5, 1.4, '#c98b55', -len * 0.16, 0.55, 0, g, 0.1); for (let q = 0; q < 2; q++) { const p = present(len * 0.28, 0.9, 1.1, [GOLD, '#ffffff', '#ff6fc4'][q]); p.position.set(-len * 0.32 + q * len * 0.33, 0.8, 0); g.add(p) } box(len * 0.3, 1.1, 1.35, c, len * 0.34, 0.85, 0, g, 0.2); box(len * 0.12, 0.45, 1.2, '#cfefff', len * 0.44, 1.1, 0, g, 0.08)
	;[-0.38, 0.05, 0.36].forEach((k) => [-1, 1].forEach((sz) => { const w = cyl(0.3, 0.3, 0.24, '#2a2150', k * len, 0.3, sz * 0.66, g, 12); w.rotation.x = Math.PI / 2 }))
	fuse(g); return g
}
