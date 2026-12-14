import { court } from './paint.js'
// Christmas version of Dodgeball: Snowball Fight. Two snowmen throw snowballs. Get hit and you're out.
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, torus, capsule, grp, plane, eye, sfx, victims, rounds, disc, MULTI, PAL, jn, bunting, sign } from './shapes.js'
import { crowd } from '../lanerace.js'
import { RED, GREEN, GOLD, XBUNT, snowman, xtree, house, canePost, lights, snowfall, presentPile } from '../xmas.js'
import { cone } from './shapes.js'

// a lumpy snowball
function snowballAt (g) { sph(0.62, '#ffffff', 0, 0, 0, g); for (let k = 0; k < 5; k++) sph(0.22, k % 2 ? '#ffffff' : '#e6f0ff', Math.cos(k * 1.3) * 0.5, Math.sin(k * 2.1) * 0.4, Math.sin(k * 1.3) * 0.45, g) }
export default {
	title: 'Snowball Fight', emoji: '❄️', xmas: true,
	async run (S, teams, order) {
		const n = teams.length; const R = Math.max(6.2, Math.sqrt(n) * 2.1)
		S.sky('#5aa9e6', '#eef6ff', false)
		S.add(plane(200, 200, '#f3f8ff'))
		S.add(plane(2 * R + 2, 2 * R + 2, '#dcecff', 0, 0.02, 0)); S.add(plane(2 * R + 1.2, 2 * R + 1.2, '#e9f3ff', 0, 0.025, 0))
		;[[0, R + 0.5, 2 * R + 1.1, 0.14], [0, -R - 0.5, 2 * R + 1.1, 0.14]].forEach(([x, z, w, d]) => S.deco(box(w, 0.03, d, RED, x, 0.04, z, null, 0.01)))
		;[[R + 0.5, 0], [-R - 0.5, 0]].forEach(([x, z]) => S.deco(box(0.14, 0.03, 2 * R + 1.1, RED, x, 0.04, z, null, 0.01)))
		const ring = torus(1.6, 0.07, GREEN, 0, 0.04, 0, S.scene); ring.rotation.x = Math.PI / 2; ring.scale.z = 0.3
		court(S, R + 0.47)
		// snow walls along the sides with candy-cane posts and lights; trees, houses and snowy hills behind
		;[-1, 1].forEach((sx) => { for (let z = -R - 2; z < R + 4; z += 1.6) { const b = sph(0.9, '#ffffff', sx * (R + 8.6), 0.3, z); b.scale.set(0.8, 0.9, 1); S.deco(b) } const posts = []; for (let z = -R - 2; z < R + 5; z += 3.2) { const p = canePost(2.2, 0.12); p.position.set(sx * (R + 8.6), 0, z); S.deco(p); posts.push(v3(sx * (R + 8.6), 2.2, z)) } lights(S, posts, { sag: 0.4, gap: 0.5 }) })
		const bt = bunting(2 * R + 14, XBUNT); bt.position.set(0, 7.5, -R - 5.5); S.deco(bt)
		const sg = sign('SNOWBALL FIGHT', { w: 9, h: 1.4, bg: RED, fg: '#ffffff' }); sg.position.set(0, 9.4, -R - 6.4); S.add(sg)
		box(2 * R, 0.05, 0.25, RED, 0, 0.04, 0, S.scene, 0.02)
		for (let k = 0; k < 9; k++) { const m = cone(rand(10, 16), rand(8, 14), k % 2 ? '#e3eefb' : '#d3e3f7', (k - 4) * 12, 0, -R - 24 - rand(0, 6), S.scene, 7); m.position.y = m.geometry.parameters.height / 2 - 0.5 }
		for (let x = -30; x <= 30; x += 10) { const h = house(S, 5, 4, 4); h.position.set(x + rand(-2, 2), 0, -R - 14); S.deco(h) }
		for (let k = 0; k < 3; k++) S.deco(box(2 * R + 16, 0.8 + k * 0.9, 1.6, ['#ffffff', '#e3eefb', '#ffffff'][k], 0, 0.4 + k * 0.45, -R - 2 - k * 1.6))
		const fans = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.28, 0.25, 4, 10), new THREE.MeshStandardMaterial({ roughness: 0.5 }), 90); const fb = []
		for (let i = 0; i < 90; i++) { const k = i % 3; fb.push([rand(-R - 7, R + 7), 1.3 + k * 0.9, -R - 2 - k * 1.6, rand(6)]); fans.setColorAt(i, new THREE.Color(pick([RED, GREEN, GOLD, '#3a8bff', '#ffffff']))) }
		S.add(fans); const m4 = new THREE.Matrix4(); S.tick((dt, t) => { fb.forEach(([x, y, z, ph], i) => { m4.makeTranslation(x, y + Math.max(0, Math.sin(t * 6 + ph)) * 0.3, z); fans.setMatrixAt(i, m4) }); fans.instanceMatrix.needsUpdate = true })
		;[-1, 1].forEach((s) => { const t = xtree(2.2, S); t.position.set(s * (R + 5), 0, R + 3); S.add(t); const pp = presentPile(3, 0.9); pp.position.set(s * (R + 5), 0, R + 5.5); S.deco(pp) })
		snowfall(S)
		// the throwers
		const throwers = [-1, 1].map((s) => { const g = grp(s * (R + 1.8), 0, 0, S.scene); const m = snowman(1.25, s < 0 ? RED : GREEN); m.rotation.y = -s * Math.PI / 2; g.add(m); return g })
		const pos = shuffle(disc(n, R - 1))
		const B = teams.map((team, i) => { const c = S.char(team); c.position.copy(pos[i]); return { team, c, out: false, busy: false } })
		const live = () => B.filter((b) => !b.out)
		// players wander around the court
		let wt = 0; S.tick((dt) => { if ((wt -= dt) > 0) return; wt = rand(0.2, 0.5); const a = live().filter((b) => !b.busy); if (!a.length) return; const b = pick(a); const p = pick(disc(30, R - 1.2)); b.busy = true; b.c.userData.mode = 'run'; b.c.rotation.y = Math.atan2(p.x - b.c.position.x, p.z - b.c.position.z); const from = b.c.position.clone(); const d = Math.max(0.3, from.distanceTo(p)); S.anim(d / 4, (k) => b.c.position.lerpVectors(from, p, k)).then(() => { b.busy = false; b.c.userData.mode = 'idle'; b.c.rotation.y = 0 }) })
		S.tick(() => S.jostle(live().map((b) => b.c)))
		S.fit([v3(-R - 2.2, 0, -R), v3(R + 2.2, 0, R), v3(0, 3, 0)], { pitch: 0.7, pad: 0.98, min: 9, snap: true })
		S.status('❄️ ゆきだまに きをつけて！'); await S.wait(1.5)
		for (const group of rounds(victims(order), { multi: 0.35, max: 5 })) {
			await S.wait(rand(1, 1.8))
			const vs = group.map((tm) => B.find((b) => b.team === tm))
			if (!vs.length) {
				const v = pick(live()); const th = pick(throwers); S.status('❄️ ゆきだまが くる！'); S.anim(0.4, (k) => { th.position.y = Math.sin(k * Math.PI) * 1.2 }); await S.wait(0.5)
				const b = grp(th.position.x, 3, 0, S.scene); snowballAt(b); sfx.whoosh(); v.busy = true; v.c.userData.mode = 'scared'
				const from = b.position.clone(); const aim = v.c.position.clone().add(v3(0, 1, 0)); const past = aim.clone().add(aim.clone().sub(from).setY(0).normalize().multiplyScalar(14)).setY(-1)
				S.hop(v.c, v.c.position.clone(), 3.4, 0.7)
				await S.anim(0.6, (q) => { b.position.lerpVectors(from, aim, q); b.position.y += Math.sin(q * Math.PI) * 4; b.rotation.z += 0.5 })
				S.banner('よけた！', '#4cd964'); S.status(`🍀 ${jn(v.team)}が ジャンプで よけた！`); sfx.boing()
				await S.anim(0.6, (q) => { b.position.lerpVectors(aim, past, q) }); S.scene.remove(b); v.busy = false; v.c.userData.mode = 'idle'; continue
			}
			S.status(vs.length > 1 ? `❄️ ゆきだまが ${vs.length}こ くる！` : '❄️ ゆきだまが くる！')
			throwers.forEach((th) => S.anim(0.4, (k) => { th.position.y = Math.sin(k * Math.PI) * 1.2 }))
			await S.wait(0.5)
			let hits = 0
			await Promise.all(vs.map(async (v, k) => {
				v.busy = true; v.c.userData.mode = 'scared'
				await S.wait(k * 0.18)
				const th = throwers[k % 2]; const b = grp(th.position.x, 3, (k - 1) * 0.8, S.scene); snowballAt(b)
				sfx.whoosh(); const from = b.position.clone()
				await S.anim(0.6, (q) => { const to = v.c.position.clone().add(v3(0, 1, 0)); b.position.lerpVectors(from, to, q); b.position.y += Math.sin(q * Math.PI) * 4; b.rotation.z += 0.5 })
				hits++; S.banner(['ベチャッ！', 'ダブル！', 'トリプル！', '4れんぞく！', 'メガ！'][hits - 1] || 'ベチャッ！', '#3a8bff'); sfx.splat(); sfx.boing(); S.shake = 0.4; S.burst(v.c.position.clone().setY(1.2), '#ffffff', 22, 6, { size: 0.24 })
				v.out = true; S.out(v.team)
				const dir = v.c.position.clone().sub(from).setY(0).normalize()
				await new Promise((res) => { S.ragdoll(v.c, dir.clone().multiplyScalar(11).setY(9), { life: 1.8, then: res }); const bv = v3(-dir.x * 4, 8, rand(-5, 5)); let life = 1.8; S.tick((dt) => { if ((life -= dt) < 0) { b.visible = false; return } bv.y -= 22 * dt; b.position.addScaledVector(bv, dt); if (b.position.y < 0.7 && bv.y < 0) { bv.y *= -0.7; sfx.thud() } }) })
			}))
		}
		const w = live()[0]; w.c.userData.mode = 'cheer'; S.confetti(w.c.position.clone().setY(2)); S.status(`🏆 ${jn(w.team)}が ぜんぶ よけた！ ❄️`)
		await S.wait(2.2)
	}
}
