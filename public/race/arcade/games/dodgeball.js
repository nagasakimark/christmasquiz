// Dodgeball: two ball-throwing monsters. Get hit and you're out.
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, torus, capsule, grp, plane, eye, sfx, victims, rounds, disc, MULTI, PAL, jn, bunting, sign } from '../engine.js'
import { crowd } from '../lanerace.js'

export default {
	title: 'Dodgeball', emoji: '🏐',
	async run (S, teams, order) {
		const n = teams.length; const R = Math.max(6.2, Math.sqrt(n) * 2.1)
		S.sky('#ffe2b0', '#fff4dd', false)
		S.add(plane(200, 200, '#d99a55'))
		for (let x = -60; x < 60; x += 3) S.deco(box(0.08, 0.02, 120, '#c4843f', x, 0.01, 0, null, 0.01))
		S.add(plane(2 * R + 2, 2 * R + 2, '#3a8bff', 0, 0.02, 0)); S.add(plane(2 * R + 1.2, 2 * R + 1.2, '#2f74e0', 0, 0.025, 0))
		// court lines: border, centre circle
		;[[0, R + 0.5, 2 * R + 1.1, 0.14], [0, -R - 0.5, 2 * R + 1.1, 0.14]].forEach(([x, z, w, d]) => S.deco(box(w, 0.03, d, '#ffffff', x, 0.04, z, null, 0.01)))
		;[[R + 0.5, 0], [-R - 0.5, 0]].forEach(([x, z]) => S.deco(box(0.14, 0.03, 2 * R + 1.1, '#ffffff', x, 0.04, z, null, 0.01)))
		const ring = torus(1.6, 0.07, '#ffffff', 0, 0.04, 0, S.scene); ring.rotation.x = Math.PI / 2; ring.scale.z = 0.3
		// side walls with padded mats, and a festive garland
		;[-1, 1].forEach((sx) => { S.deco(box(0.6, 6, 2 * R + 22, '#f4e3c3', sx * (R + 9), 3, -4)); for (let z = -R - 2; z < R + 4; z += 2.2) S.deco(box(0.3, 1.8, 2, z % 4.4 < 2.2 ? '#ff4d6d' : '#3a8bff', sx * (R + 8.6), 0.9, z, null, 0.12)) })
		const bt = bunting(2 * R + 14); bt.position.set(0, 7.5, -R - 5.5); S.deco(bt)
		const sg = sign('DODGEBALL', { w: 7, h: 1.4, bg: '#ff4d6d', fg: '#ffffff' }); sg.position.set(0, 9.4, -R - 6.4); S.add(sg)
		box(2 * R, 0.05, 0.25, '#ff4d6d', 0, 0.04, 0, S.scene, 0.02)
		S.deco(box(90, 22, 1, '#6fb7f0', 0, 11, -R - 7))
		for (let x = -36; x <= 36; x += 12) { S.deco(box(6, 5, 0.3, '#ffffff', x, 13, -R - 6.4)); torus(1.1, 0.14, '#ff6f00', x, 11, -R - 5.4, S.scene).rotation.x = Math.PI / 2 }
		for (let k = 0; k < 3; k++) S.deco(box(2 * R + 16, 0.8 + k * 0.9, 1.6, '#c98b55', 0, 0.4 + k * 0.45, -R - 2 - k * 1.6))
		const fans = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.28, 0.25, 4, 10), new THREE.MeshStandardMaterial({ roughness: 0.5 }), 90); const fb = []
		for (let i = 0; i < 90; i++) { const k = i % 3; fb.push([rand(-R - 7, R + 7), 1.3 + k * 0.9, -R - 2 - k * 1.6, rand(6)]); fans.setColorAt(i, new THREE.Color(pick(PAL))) }
		S.add(fans); const m4 = new THREE.Matrix4(); S.tick((dt, t) => { fb.forEach(([x, y, z, ph], i) => { m4.makeTranslation(x, y + Math.max(0, Math.sin(t * 6 + ph)) * 0.3, z); fans.setMatrixAt(i, m4) }); fans.instanceMatrix.needsUpdate = true })
		// the throwers
		const throwers = [-1, 1].map((s) => { const g = grp(s * (R + 1.8), 0, 0, S.scene); const b = capsule(0.9, 1.4, '#565677', 0, 1.6, 0, g); eye(g, -s * 0.8, 2.4, 0.35, 2); eye(g, -s * 0.8, 2.4, -0.35, 2); [-1, 1].forEach((k) => { const a = capsule(0.25, 0.8, '#565677', -s * 0.4, 1.8, k * 0.95, g); a.rotation.x = k * 0.5 }); void b; return g })
		const pos = shuffle(disc(n, R - 1))
		const B = teams.map((team, i) => { const c = S.char(team); c.position.copy(pos[i]); return { team, c, out: false, busy: false } })
		const live = () => B.filter((b) => !b.out)
		// players wander around the court
		let wt = 0; S.tick((dt) => { if ((wt -= dt) > 0) return; wt = rand(0.2, 0.5); const a = live().filter((b) => !b.busy); if (!a.length) return; const b = pick(a); const p = pick(disc(30, R - 1.2)); b.busy = true; b.c.userData.mode = 'run'; b.c.rotation.y = Math.atan2(p.x - b.c.position.x, p.z - b.c.position.z); const from = b.c.position.clone(); const d = from.distanceTo(p); S.anim(d / 4, (k) => b.c.position.lerpVectors(from, p, k)).then(() => { b.busy = false; b.c.userData.mode = 'idle'; b.c.rotation.y = 0 }) })
		S.tick(() => S.jostle(live().map((b) => b.c)))
		S.fit([v3(-R - 2.2, 0, -R), v3(R + 2.2, 0, R), v3(0, 3, 0)], { pitch: 0.7, pad: 0.98, min: 9, snap: true })
		S.status('🏐 ボールに きをつけて！'); await S.wait(1.5)
		for (const group of rounds(victims(order), { multi: 0.35, max: 5 })) {
			await S.wait(rand(1, 1.8))
			const vs = group.map((tm) => B.find((b) => b.team === tm))
			if (!vs.length) {
				const v = pick(live()); const th = pick(throwers); S.status('🏐 ボールが くる！'); S.anim(0.4, (k) => { th.position.y = Math.sin(k * Math.PI) * 1.2 }); await S.wait(0.5)
				const b = grp(th.position.x, 3, 0, S.scene); sph(0.7, pick(['#ff4d6d', '#3a8bff', '#ffb703']), 0, 0, 0, b); torus(0.7, 0.07, '#ffffff', 0, 0, 0, b); sfx.whoosh(); v.busy = true; v.c.userData.mode = 'scared'
				const from = b.position.clone(); const aim = v.c.position.clone().add(v3(0, 1, 0)); const past = aim.clone().add(aim.clone().sub(from).setY(0).normalize().multiplyScalar(14)).setY(-1)
				S.hop(v.c, v.c.position.clone(), 3.4, 0.7)
				await S.anim(0.6, (q) => { b.position.lerpVectors(from, aim, q); b.position.y += Math.sin(q * Math.PI) * 4; b.rotation.z += 0.5 })
				S.banner('よけた！', '#4cd964'); S.status(`🍀 ${jn(v.team)}が ジャンプで よけた！`); sfx.boing()
				await S.anim(0.6, (q) => { b.position.lerpVectors(aim, past, q) }); S.scene.remove(b); v.busy = false; v.c.userData.mode = 'idle'; continue
			}
			S.status(vs.length > 1 ? `🏐 ボールが ${vs.length}こ くる！` : '🏐 ボールが くる！')
			throwers.forEach((th) => S.anim(0.4, (k) => { th.position.y = Math.sin(k * Math.PI) * 1.2 }))
			await S.wait(0.5)
			let hits = 0
			await Promise.all(vs.map(async (v, k) => {
				v.busy = true; v.c.userData.mode = 'scared'
				await S.wait(k * 0.18)
				const th = throwers[k % 2]; const b = grp(th.position.x, 3, (k - 1) * 0.8, S.scene); sph(0.7, ['#ff4d6d', '#3a8bff', '#ffb703', '#7ad0ff', '#fff27a'][k % 5], 0, 0, 0, b); torus(0.7, 0.07, '#ffffff', 0, 0, 0, b)
				sfx.whoosh(); const from = b.position.clone()
				await S.anim(0.6, (q) => { const to = v.c.position.clone().add(v3(0, 1, 0)); b.position.lerpVectors(from, to, q); b.position.y += Math.sin(q * Math.PI) * 4; b.rotation.z += 0.5 })
				hits++; S.banner(['ゴツン！', 'ダブル！', 'トリプル！', '4れんぞく！', 'メガ！'][hits - 1] || 'ゴツン！', '#ff4d6d'); sfx.splat(); sfx.boing(); S.shake = 0.4
				v.out = true; S.out(v.team)
				const dir = v.c.position.clone().sub(from).setY(0).normalize()
				await new Promise((res) => { S.ragdoll(v.c, dir.clone().multiplyScalar(11).setY(9), { life: 1.8, then: res }); const bv = v3(-dir.x * 4, 8, rand(-5, 5)); let life = 1.8; S.tick((dt) => { if ((life -= dt) < 0) { b.visible = false; return } bv.y -= 22 * dt; b.position.addScaledVector(bv, dt); if (b.position.y < 0.7 && bv.y < 0) { bv.y *= -0.7; sfx.thud() } }) })
			}))
		}
		const w = live()[0]; w.c.userData.mode = 'cheer'; S.confetti(w.c.position.clone().setY(2)); S.status(`🏆 ${jn(w.team)}が ぜんぶ よけた！`)
		await S.wait(2.2)
	}
}
