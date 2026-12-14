// Colosseum: silly weapons, health bars, potions, and sometimes a lion.
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, cone, torus, capsule, grp, plane, flatDisc, eye, sfx, victims, rounds, disc, PAL, jn, hold, jiggle } from '../engine.js'
import { crowd } from '../lanerace.js'

export default {
	title: 'Colosseum', emoji: '⚔️',
	async run (S, teams, order) {
		const n = teams.length; const R = Math.max(7.5, Math.sqrt(n) * 2.3)
		S.sky('#ff9d5c', '#ffe6ad')
		S.add(plane(300, 300, '#d9b877'))
		S.add(flatDisc(R + 0.6, '#f6dd94', 0, 0.02, 0))
		for (let i = 0; i < 90; i++) { const p = disc(90, R - 0.5)[i]; const d = sph(0.09, '#e0b872', p.x, 0.03, p.z); d.castShadow = false; S.deco(d) }
		// stands with a crowd
		for (let k = 0; k <= 30; k++) {
			const a = Math.PI * 0.8 + k / 30 * Math.PI * 1.4; const s = Math.sin(a); const c = Math.cos(a); const w = (R + 1) * Math.PI * 1.4 / 30
			const put = (m, d) => { m.position.x = c * d; m.position.z = s * d; m.rotation.y = -a + Math.PI / 2; S.deco(m) }
			if (Math.abs(a - Math.PI * 1.5) > 1.6 / R) put(box(w + 0.1, 2, 0.8, '#f0dcb8', 0, 1, 0), R + 0.4)
			for (let j = 0; j < 2; j++) put(box(w * ((R + 2 + j * 1.9) / R) + 0.2, 2.2 + j * 1.4, 1.9, j ? '#c4a377' : '#d9bd8e', 0, (2.2 + j * 1.4) / 2, 0), R + 2 + j * 1.9)
			if (k % 3 === 1) put(box(1.4, 2.6, 0.12, k % 2 ? '#d62f45' : '#3a5fd6', 0, 3.4, 0), R + 5.2)
		}
		// the lion's gate at the back: a dark doorway with a portcullis that lifts
		const gate = grp(0, 0, -R - 0.45, S.scene); box(3.4, 3.2, 0.9, '#8a6a48', 0, 1.6, 0.15, gate, 0.15); box(2.4, 2.5, 0.95, '#2a1a10', 0, 1.25, 0.2, gate, 0.05)
		const bars = grp(0, 0, 0.75, gate); for (let i = -2; i <= 2; i++) cyl(0.06, 0.06, 2.5, '#5a5a66', i * 0.48, 1.25, 0, bars, 6); box(2.4, 0.12, 0.12, '#5a5a66', 0, 2.35, 0, bars, 0.03); box(2.4, 0.12, 0.12, '#5a5a66', 0, 1.1, 0, bars, 0.03)
		const fans = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.28, 0.25, 4, 10), new THREE.MeshStandardMaterial({ roughness: 0.5 }), 120); const fb = []
		for (let i = 0; i < 120; i++) { const a = Math.PI * 0.8 + rand(Math.PI * 1.4); const j = i % 2; const d = R + 2 + j * 1.9; fb.push([Math.cos(a) * d, 2.7 + j * 1.4, Math.sin(a) * d, rand(6)]); fans.setColorAt(i, new THREE.Color(pick(PAL))) }
		S.add(fans); const mm = new THREE.Matrix4(); S.tick((dt, t) => { fb.forEach(([x, y, z, ph], i) => { mm.makeTranslation(x, y + Math.max(0, Math.sin(t * 6 + ph)) * 0.3, z); fans.setMatrixAt(i, mm) }); fans.instanceMatrix.needsUpdate = true })
		// fighters with sticks and health bars
		const pos = shuffle(disc(n, R - 1.5))
		const F = teams.map((team, i) => {
			const c = S.char(team); c.position.copy(pos[i]); c.rotation.y = Math.atan2(-c.position.x, -c.position.z)
			const stick = grp(0.65, 0.9, 0.15, c.userData.body); capsule(0.12, 1.4, '#a97142', 0, 0.5, 0, stick); sph(0.26, PAL[(i + 3) % PAL.length], 0, 1.35, 0, stick); stick.rotation.x = -0.35; stick.rotation.z = -0.2
			// held in the hand: the arm lifts for the wind-up and comes down with the hit
			hold(c, stick, 1, (st) => { const sx = st.rotation.x; return [sx < -0.35 ? -0.6 + (sx + 0.35) * 1.33 : -0.6 - (sx + 0.35) * 0.28, 0.25] })
			const tg = S.tagOf(team); const bar = document.createElement('i'); bar.className = 'hp'; bar.innerHTML = '<b></b>'; tg.d.appendChild(bar)
			return { team, c, stick, bar, hp: 100, cool: rand(0.5, 1.5), swing: 0, k: v3(), foe: null, mind: 0, out: false, floor: 12 }
		})
		const draw = (f) => { const b = f.bar.firstChild; b.style.width = Math.max(0, f.hp) + '%'; b.style.background = f.hp > 50 ? '#4cd964' : f.hp > 25 ? '#ffd60a' : '#ff3b30' }
		F.forEach(draw)
		const live = () => F.filter((f) => !f.out)
		const plan = rounds(victims(order), { multi: 0.15, max: 2, minRounds: 0 }); let targets = []
		const extra = Math.max(0, 6 - n); let waitT = 0 // few fighters: a longer fight before each knock-out
		const nextRound = () => { targets = (plan.shift() || []).map((tm) => F.find((f) => f.team === tm)); targets.forEach((v) => { v.floor = 0; const atk = shuffle(live().filter((f) => !targets.includes(f))).slice(0, 2); atk.forEach((a) => { a.foe = v; a.mind = rand(5, 8) }) }) }
		waitT = 1 + extra * 2.2
		const potions = []; let potT = 3; let lion = null; const lionAt = n > 2 && Math.random() < 0.5 ? rand(6, 12) : 1e9
		let t = 0; let fight = false; let done = false
		const hit = (v, dmg, from) => {
			v.hp = Math.max(v.floor, v.hp - dmg); draw(v)
			const d = v.c.position.clone().sub(from).setY(0).normalize(); v.k.addScaledVector(d, 7); v.c.userData.wobX = -1; jiggle(v.c, 1.6, d)
			S.burst(v.c.position.clone().setY(1.2), '#fff6a8', 9, 4, { size: 0.17, life: 0.35 }); sfx.bonk()
			if (v.hp <= 0 && !v.out) {
				v.out = true; v.bar.style.visibility = 'hidden'; v.stick.visible = false
				S.out(v.team, `💫 ${jn(v.team)}が ダウン！ のこり ${live().length}チーム`); S.banner('K.O.!', '#ff4d6d'); S.shake = 0.35; sfx.boing()
				S.ragdoll(v.c, d.multiplyScalar(10).setY(11), { life: 2.2 })
				targets = targets.filter((x) => x !== v); if (!targets.length && live().length > 1) waitT = extra * 1.2
			}
		}
		S.fit(F.map((f) => f.c.position), { pitch: 0.75, pad: 1.25, min: 14, snap: true })
		S.status('⚔️ みんなで バトル！'); sfx.horn()
		await S.wait(1.6); S.banner('ファイト！', '#ffd23f'); sfx.boing(); fight = true
		await new Promise((resolve) => {
			const off = S.tick((dt) => {
				if (!fight || done) return
				t += dt; const alive = live()
				if (!targets.length && (waitT -= dt) <= 0 && alive.length > 1) nextRound()
				// potions now and then
				if (potions.length < Math.max(1, Math.ceil(n / 12)) && (potT -= dt) < 0) {
					potT = rand(3.5, 6); const a = rand(Math.PI * 2); const r = Math.sqrt(Math.random()) * (R - 2); const g = grp(Math.cos(a) * r, 0, Math.sin(a) * r, S.scene)
					sph(0.5, '#ff4d8a', 0, 0.55, 0, g); cyl(0.18, 0.18, 0.4, '#cfe8ff', 0, 1.1, 0, g); cyl(0.22, 0.22, 0.18, '#a0663f', 0, 1.38, 0, g); box(0.5, 0.16, 0.1, '#ffffff', 0, 0.55, 0.47, g, 0.03); box(0.16, 0.5, 0.1, '#ffffff', 0, 0.55, 0.47, g, 0.03); const ring = torus(0.9, 0.08, '#4cd964', 0, 0.1, 0, g); ring.rotation.x = Math.PI / 2
					potions.push(g); S.status('🧪 かいふくの くすりが でた！'); sfx.coin()
				}
				potions.forEach((p) => { p.rotation.y += dt * 2; p.scale.setScalar(1.1 + Math.sin(t * 5) * 0.08) })
				// the lion visits once
				if (t > lionAt && !lion && alive.length > 1 && targets.length) {
					lion = { g: grp(0, 0, -R - 1.5, S.scene), time: 0, done: false }; S.anim(0.6, (k) => { bars.position.y = k * 2.3 })
					const L = lion.g; const body = capsule(0.9, 1.5, '#f0b44c', 0, 1.3, -0.4, L); body.rotation.x = Math.PI / 2
					const h = grp(0, 2, 0.9, L); for (let k = 0; k < 12; k++) sph(0.5, '#b5651d', Math.cos(k * 0.524), Math.sin(k * 0.524), -0.25, h); sph(1, '#ffd166', 0, 0, 0, h); eye(h, -0.35, 0.2, 0.85, 1.6); eye(h, 0.35, 0.2, 0.85, 1.6); sph(0.18, '#5a2d14', 0, -0.15, 1, h)
					lion.legs = [[-0.55, 0.4], [0.55, 0.4], [-0.55, -1.2], [0.55, -1.2]].map(([x, z]) => { const l = grp(x, 1, z, L); capsule(0.26, 0.6, '#f0b44c', 0, -0.55, 0, l); return l })
					L.scale.setScalar(1.25); S.banner('ライオン!?', '#ff9f1c'); sfx.roar(); S.status('🦁 ライオンが きた！'); S.shake = 0.6
				}
				if (lion) {
					lion.time += dt; lion.legs.forEach((l, i) => { l.rotation.x = Math.sin(t * 14 + i * 2) * 0.8 })
					const prey = targets[0]; const leave = lion.done || lion.time > 10 || !prey
					const goal = leave ? v3(0, 0, -R - 1.5) : prey.c.position; const d = goal.clone().sub(lion.g.position).setY(0); const L = d.length()
					if (L > 0.1) { lion.g.position.addScaledVector(d.normalize(), Math.min(L, dt * 6)); lion.g.rotation.y = Math.atan2(d.x, d.z) }
					if (!leave && L < 2.2) { lion.done = true; S.banner('ガブッ！', '#ff9f1c'); sfx.roar(); hit(prey, prey.hp, lion.g.position) }
					if (leave && L < 0.5) { S.anim(0.6, (k) => { bars.position.y = (1 - k) * 2.3 }); S.scene.remove(lion.g); lion = { done: true, legs: [], g: { position: v3(0, -99, 0) }, time: 0, gone: true } }
					if (lion.gone) lion = null
				}
				for (const f of alive) {
					const c = f.c; const p = c.position; f.cool -= dt; p.addScaledVector(f.k, dt); f.k.multiplyScalar(Math.max(0, 1 - dt * 6))
					if (!f.foe || f.foe.out || (f.mind -= dt) < 0) { const others = alive.filter((o) => o !== f); f.foe = targets.length && !targets.includes(f) && Math.random() < 0.6 ? pick(targets) : pick(others); f.mind = rand(4, 8) }
					let goal = f.foe?.c.position; let pot = null
					if (f.hp < 55 && !(targets.includes(f) && f.drank >= 1)) for (const q of potions) if (!pot || q.position.distanceTo(p) < pot.position.distanceTo(p)) pot = q
					if (pot) goal = pot.position
					// steady movement: smoothed velocity, a gap between stop and start distances, and gentle turning (no snapping back and forth)
					f.v = f.v || v3(); let want = 0; let wx = 0; let wz = 0
					if (goal) {
						const dx = goal.x - p.x; const dz = goal.z - p.z; const L = Math.hypot(dx, dz) || 1
						const stop = pot ? 0.05 : 1.9; const go = pot ? 0.3 : 2.6
						if (f.moving ? L > stop : L > go) { f.moving = true; want = pot ? 4.2 : 3.5; wx = dx / L; wz = dz / L } else f.moving = false
						if (L > 0.6) f.face = Math.atan2(dx, dz)
					}
					f.v.x += (wx * want - f.v.x) * Math.min(1, dt * 7); f.v.z += (wz * want - f.v.z) * Math.min(1, dt * 7)
					p.x += f.v.x * dt; p.z += f.v.z * dt
					const sp = Math.hypot(f.v.x, f.v.z); c.userData.mode = sp > (c.userData.mode === 'run' ? 0.8 : 1.6) ? 'run' : 'idle'
					if (f.face !== undefined) { let da = f.face - c.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da)); c.rotation.y += da * Math.min(1, dt * 8) }
					for (const q of potions) if (Math.hypot(q.position.x - p.x, q.position.z - p.z) < 1.1 && f.hp < 90) { if (targets.includes(f)) f.drank = (f.drank || 0) + 1; f.hp = Math.min(targets.includes(f) ? 60 : 100, f.hp + 45); draw(f); S.scene.remove(q); potions.splice(potions.indexOf(q), 1); S.banner('かいふく！', '#4cd964'); sfx.coin(); S.burst(p.clone().setY(1), '#4cd964', 14, 4); break }
					if (f.foe && !f.swing && f.cool <= 0 && f.foe.c.position.distanceTo(p) < 2.75) { f.swing = 0.001; f.pending = f.foe; f.cool = rand(0.7, 1.3); sfx.whoosh() }
					if (f.swing) { f.swing += dt * 2.6; if (f.pending && f.swing > 0.6) { if (!f.pending.out && f.pending.c.position.distanceTo(p) < 3.1) hit(f.pending, (5 + rand(5)) * (1 + t / 40) * (targets.includes(f.pending) ? 1.6 : 1), p); f.pending = null } if (f.swing >= 1) f.swing = 0 }
					const s = f.swing; f.stick.rotation.x = s ? (s < 0.4 ? -0.35 - s * 3.4 : s < 0.65 ? -1.7 + (s - 0.4) * 14 : 1.8 - (s - 0.65) * 6) : -0.35
					const h = Math.hypot(p.x, p.z); if (h > R - 0.9) { p.x *= (R - 0.9) / h; p.z *= (R - 0.9) / h }
				}
				S.jostle(alive.map((f) => f.c))
				const pts = alive.map((f) => f.c.position.clone()); if (lion?.g) pts.push(lion.g.position.clone()); pts.push(...alive.map((f) => f.c.position.clone().setY(2.6)))
				S.fit(pts, { pitch: 0.72, pad: 1.3, min: 13, rate: 1.5 })
				if (alive.length < 2) { done = true; off(); resolve() }
			})
		})
		const w = live()[0]; w.c.userData.mode = 'cheer'; w.c.rotation.y = 0; S.confetti(w.c.position.clone().setY(2)); S.status(`🏆 ${jn(w.team)}が バトルに かった！`)
		await S.wait(2.4)
	}
}
