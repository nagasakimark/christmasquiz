// Christmas version of Bumper Sumo: Bumper Sleds. Snow tubes bump each other off a shrinking ice rink.
import { RED, GREEN, GOLD, canePost, lights, snowfall, xtree, snowman, present } from '../xmas.js'
import { eye, jiggle } from '../engine.js'
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, torus, capsule, grp, plane, cloud, bean, sfx, victims, rounds, disc, PAL, jn, cone } from '../engine.js'

export default {
	title: 'Bumper Sleds', emoji: '⛸️', xmas: true,
	async run (S, teams, order) {
		const n = teams.length; const R0 = Math.max(7, Math.sqrt(n) * 2.6)
		S.sky('#5aa9e6', '#eef6ff')
		const water = plane(400, 400, new THREE.MeshStandardMaterial({ color: '#2a6fb8', roughness: 0.12, metalness: 0.1 }), 0, -1.6, 0); S.add(water)
		S.add(plane(400, 400, '#174a85', 0, -3, 0))
		// icebergs and snowy islands with trees around the rink
		for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + rand(0.2); const d = R0 + rand(18, 30); const g = grp(Math.cos(a) * d, -1.6, Math.sin(a) * d, S.scene); const h = rand(3, 7); cone(rand(3, 5), h, '#eef8ff', 0, h / 2, 0, g, 6); if (i % 3 === 0) { const t = xtree(1.6); t.position.y = h * 0.4; g.add(t) } }
		for (let i = 0; i < 9; i++) { const c = cloud(rand(1.8, 3)); c.position.set(rand(-40, 40), rand(12, 18), rand(-50, -18)); S.deco(c) }
		snowfall(S)
		// bobbing buoys and a few rubber ducks around the ring
		const floaters = []
		for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const d = R0 + 3.2; const g = grp(Math.cos(a) * d, -1.6, Math.sin(a) * d, S.scene); if (i % 4 === 0) { const p = present(0.8, 0.7, 0.8); p.position.y = -0.2; g.add(p) } else sph(0.45, i % 2 ? RED : '#ffffff', 0, 0.1, 0, g); floaters.push([g, rand(6)]) }
		for (let i = 0; i < 5; i++) { const a = rand(Math.PI * 2); const d = rand(R0 + 6, R0 + 14); const g = grp(Math.cos(a) * d, -1.6, Math.sin(a) * d, S.scene); cyl(1.1, 1.2, 0.3, '#eef8ff', 0, 0.05, 0, g, 7); sph(1, '#2a2d3e', 0, 0.75, 0, g).scale.set(0.4, 0.55, 0.38); sph(1, '#ffffff', 0, 0.7, 0.18, g).scale.set(0.3, 0.42, 0.25); cone(0.08, 0.2, '#ff9f1c', 0, 1.05, 0.4, g, 8).rotation.x = Math.PI / 2; eye(g, -0.1, 1.15, 0.3, 0.5); eye(g, 0.1, 1.15, 0.3, 0.5); g.rotation.y = rand(6); floaters.push([g, rand(6)]) }
		S.tick((dt, t) => { for (const [g, ph] of floaters) { g.position.y = -1.6 + Math.sin(t * 1.8 + ph) * 0.12; g.rotation.z = Math.sin(t * 1.3 + ph) * 0.12 } })
		const ring = grp(0, 0, 0, S.scene)
		// a clay sumo ring (dohyō) rising out of the water, with a straw rim and the two white starting lines
		cyl(1, 1.08, 2.2, '#dff3ff', 0, -1.1, 0, ring, 48); cyl(1.001, 1.001, 0.25, '#ffffff', 0, -0.2, 0, ring, 48)
		const ice = cyl(0.99, 0.99, 0.02, '#cdeeff', 0, 0.01, 0, ring, 48); ice.material = new THREE.MeshStandardMaterial({ color: '#cdeeff', roughness: 0.05, metalness: 0.15 })
		const rim = torus(0.97, 0.035, RED, 0, 0.03, 0, ring); rim.rotation.x = Math.PI / 2
		const mid = torus(0.35, 0.012, RED, 0, 0.03, 0, ring); mid.rotation.x = Math.PI / 2
		const flake = grp(0, 0.03, 0, ring); for (let k = 0; k < 6; k++) { const a = box(0.012, 0.012, 0.5, '#ffffff', 0, 0, 0, flake, 0.002); a.rotation.y = k * Math.PI / 3 }
		let R = R0; ring.scale.set(R, 1, R)
		// bumper cars: a ring around each bean
		const pos = shuffle(disc(n, R0 * 0.6))
		const C = teams.map((team, i) => {
			const c = grp(pos[i].x, 0, pos[i].z, S.scene); const b = bean(team, { scale: 0.75 }); b.position.y = 0.25; c.add(b); S.addChar(b, team, 2.4)
			const tube = torus(0.85, 0.28, team.color, 0, 0.45, 0, c); tube.rotation.x = Math.PI / 2; cyl(0.9, 0.95, 0.3, '#2a2150', 0, 0.25, 0, c, 20)
			c.rotation.y = Math.atan2(-c.position.x, -c.position.z)
			return { team, c, b, vx: 0, vz: 0, foe: null, think: rand(1.2), boost: 0, hit: 0, out: false }
		})
		const live = () => C.filter((x) => !x.out)
		let go = false; let t = 0; let victimsNow = []
		S.fit([v3(-R0, 0, -R0), v3(R0, 2.5, R0)], { pitch: 0.75, pad: 1.0, min: 10, snap: true })
		await S.countdown('⛸️ そり じゅんび…'); go = true; S.banner('ドン！', '#ffd23f'); sfx.jingle(); S.status('みんなを こおりから おとせ！')
		const plan = rounds(victims(order), { multi: 0.2, max: 2, minRounds: 0 })
		const extra = Math.max(0, 6 - n) // few cars: longer bumping between falls
		const nextVictims = () => { victimsNow = (plan.shift() || []).map((tm) => C.find((x) => x.team === tm)); victimsNow.forEach((v) => { const hunters = shuffle(live().filter((x) => !victimsNow.includes(x))).slice(0, 2); hunters.forEach((h) => { h.foe = v; h.think = rand(3, 5); h.boost = 0.6; sfx.whoosh() }) }) }
		let roundT = rand(2.5, 4) + extra * 1.8
		await new Promise((resolve) => {
			const off = S.tick((dt) => {
				if (!go) return
				t += dt; const a = live()
				R = Math.max(R0 * 0.45, R0 - Math.max(0, t - 6) * R0 * 0.012); ring.scale.set(R, 1, R)
				if (!victimsNow.length && (roundT -= dt) < 0 && a.length > 1) { nextVictims(); roundT = rand(2, 3.5) + extra * 1.2 }
				const P = 1 + t / 30
				for (const m of a) {
					const p = m.c.position; m.hit -= dt; m.boost -= dt
					if (!m.foe || m.foe.out || (m.think -= dt) < 0) { m.foe = victimsNow.length && !victimsNow.includes(m) && Math.random() < 0.7 ? pick(victimsNow) : pick(a.filter((o) => o !== m)) || null; m.think = rand(1, 2.4); if (Math.random() < 0.4) { m.boost = 0.6; sfx.whoosh() } }
					let ax = 0; let az = 0
					if (m.foe) { const dx = m.foe.c.position.x - p.x; const dz = m.foe.c.position.z - p.z; const d = Math.hypot(dx, dz) || 1; const k = m.boost > 0 ? 17 : 9; ax = dx / d * k; az = dz / d * k }
					const r = Math.hypot(p.x, p.z); const isVictim = victimsNow.includes(m)
					if (r > R - 2.2 && !isVictim) { const k = Math.max(3, 15 - t * 0.3); ax -= p.x / r * k * 1.6; az -= p.z / r * k * 1.6 }
					m.vx += ax * dt; m.vz += az * dt; const damp = Math.max(0, 1 - dt * 1.1); m.vx *= damp; m.vz *= damp
					p.x += m.vx * dt; p.z += m.vz * dt
					if (!isVictim && Math.hypot(p.x, p.z) > R - 0.9) { const k = (R - 0.9) / Math.hypot(p.x, p.z); p.x *= k; p.z *= k; m.vx *= -0.3; m.vz *= -0.3 }
					if (Math.hypot(m.vx, m.vz) > 0.5) { const want = Math.atan2(m.vx, m.vz); const d = Math.atan2(Math.sin(want - m.c.rotation.y), Math.cos(want - m.c.rotation.y)); m.c.rotation.y += d * Math.min(1, dt * 6) }
					m.b.userData.mode = m.boost > 0 ? 'scared' : 'idle'
				}
				// bumps
				for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) {
					const A = a[i]; const Bc = a[j]; const pa = A.c.position; const pb = Bc.c.position; const dx = pb.x - pa.x; const dz = pb.z - pa.z; const d = Math.hypot(dx, dz)
					if (d < 2.1 && d > 0) {
						const nx = dx / d; const nz = dz / d; const o = (2.1 - d) / 2; pa.x -= nx * o; pa.z -= nz * o; pb.x += nx * o; pb.z += nz * o
						const rel = (A.vx - Bc.vx) * nx + (A.vz - Bc.vz) * nz
						if (rel > 0) {
							let imp = rel * 0.95 + (rel > 2 ? 2.2 * P : 0); const sa = victimsNow.includes(A) ? 1.9 : 0.7; const sb = victimsNow.includes(Bc) ? 1.9 : 0.7
							A.vx -= nx * imp * sa; A.vz -= nz * imp * sa; Bc.vx += nx * imp * sb; Bc.vz += nz * imp * sb
							A.b.userData.wobZ = nx * 0.4; Bc.b.userData.wobZ = -nx * 0.4; jiggle(A.b, 1.2); jiggle(Bc.b, 1.2)
							if (rel > 3 && A.hit <= 0) { A.hit = Bc.hit = 0.4; S.burst(pa.clone().lerp(pb, 0.5).setY(0.8), '#fff6a8', 8, 4, { size: 0.17, life: 0.35 }); sfx.boing(); sfx.thud(); if (rel > 8) { S.shake = 0.25; if (Math.random() < 0.3) S.banner('ボヨーン！', '#7af6ff') } }
							imp = 0
						}
					}
				}
				// falling off
				for (const m of [...a]) {
					const p = m.c.position; const r = Math.hypot(p.x, p.z)
					if (r > R + 0.25 && victimsNow.includes(m)) {
						m.out = true; victimsNow = victimsNow.filter((x) => x !== m); S.out(m.team, `🥶 ${jn(m.team)}が つめたい みずに おちた！ のこり ${live().length}チーム`); S.banner('ザブーン！', '#3a8bff'); S.shake = 0.3; m.b.userData.mode = 'scared'; sfx.whoosh()
						const spin = pick([-1, 1]); const from = p.clone(); const to = v3(p.x + p.x / r * 2.5 + m.vx * 0.2, -1.75, p.z + p.z / r * 2.5 + m.vz * 0.2)
						S.anim(0.85, (k) => { m.c.position.lerpVectors(from, to, k); m.c.position.y = from.y + (to.y - from.y) * k + Math.sin(k * Math.PI) * 2.4; m.c.rotation.z = k * spin * 2 }).then(() => { sfx.splash(); S.burst(v3(m.c.position.x, -1.5, m.c.position.z), '#bfe6ff', 30, 7, { size: 0.3 }); m.c.rotation.z = 0; m.b.userData.mode = 'scared'; const ph = rand(6); const out = v3(m.c.position.x, 0, m.c.position.z).normalize(); S.tick((dt, tt) => { m.c.position.y = -1.75 + Math.sin(tt * 2 + ph) * 0.1; m.c.position.addScaledVector(out, dt * 0.25); m.c.rotation.y += dt * 0.4 }) })
					}
				}
				const pts = []; for (const m of live()) pts.push(m.c.position.clone().add(v3(-1.4, 0, 1.4)), m.c.position.clone().add(v3(1.4, 2.2, -1))); S.fit(pts, { pitch: 0.74, pad: 1.0, min: 12, rate: 1.5 })
				if (live().length < 2) { off(); resolve() }
			})
		})
		const w = live()[0]; w.b.userData.mode = 'cheer'; S.confetti(w.c.position.clone().setY(2)); S.status(`🏆 ${jn(w.team)}が スケートリンクの チャンピオン！`)
		await S.wait(2.4)
	}
}
