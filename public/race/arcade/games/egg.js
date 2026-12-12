import { THREE, rand, pick, shuffle, clamp, v3, ball, box, cyl, ground, tree, cloud, flowers, bean, idleBean, sfx, burst, mat, easeOut } from '../engine.js'
import { egg } from '../mounts.js'

const halfGeo = (top) => new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, top ? 0 : Math.PI / 2, Math.PI / 2)
export default {
	title: 'Egg Hatch', emoji: '🥚',
	async run (S, teams, order) {
		const n = teams.length; const cols = n <= 4 ? n : Math.ceil(n / 2); const rows = Math.ceil(n / cols)
		S.add(ground(300, 300, '#8fdc6a'))
		for (let i = 0; i < 26; i++) { const t = tree(rand(1, 1.6)); let x, z; do { x = rand(-40, 40); z = rand(-40, 6) } while (x * x + z * z < 196); t.position.set(x, 0, z); S.deco(t) }
		for (let i = 0; i < 6; i++) { const c = cloud(rand(1.5, 2.5)); c.position.set(rand(-30, 30), rand(12, 18), rand(-40, -10)); S.deco(c) }
		flowers(S.scene, 300, [-30, 30], [-30, 15])
		const shellMat = mat('#fff8ec')
		const eggs = teams.map((team, i) => {
			const r = Math.floor(i / cols); const c = i % cols; const inRow = Math.min(cols, n - r * cols)
			const o = egg(team); o.position.set((c - (inRow - 1) / 2) * 2.6, 0, (r - (rows - 1) / 2) * 2.8 + (r % 2) * 0.2); S.add(o); S.tag(o, team, 2.1)
			return { team, o, cracks: [] }
		})
		S.snapCam(v3(0, 9, 16), v3(0, 0.5, 0)); S.cam(v3(0, 3.6 + rows * 1.3, 4.5 + rows * 1.6 + cols * 1.0), v3(0, 0.9, 0), 1.2)
		S.status('Which egg hatches first?')
		// hatch times: the winner first, then the rest
		const at = {}; let t = rand(6, 8.5); order.forEach((tm) => { at[tm.id] = t; t += rand(0.8, 1.8) })
		const t0 = S.time; let hatched = 0
		const tease = shuffle(eggs).slice(0, 3).map((e, k) => ({ e, at: 1.5 + k * 1.6 }))
		await new Promise((done) => {
			const off = S.tick((dt, now) => {
				const tt = now - t0
				eggs.forEach((e) => {
					if (e.out) return
					const left = at[e.team.id] - tt; const near = clamp(1 - left / 6, 0, 1)
					const teaser = tease.find((x) => x.e === e && Math.abs(tt - x.at) < 0.6)
					const amp = 0.03 + near * near * 0.22 + (teaser ? 0.2 : 0)
					e.o.userData.body.rotation.z = Math.sin(tt * (8 + near * 10) + e.team.id * 1.3) * amp
					e.o.userData.body.rotation.x = Math.cos(tt * (6 + near * 7) + e.team.id) * amp * 0.5
					if (near > 0.55 && e.cracks.length < 1 + Math.floor((near - 0.55) * 8)) { // cracks appear
						const k = e.cracks.length; const cr = box(0.04, 0.22, 0.04, '#7a5a3a', rand(-0.2, 0.2), 1.0 + k * 0.08, 0.6); cr.rotation.z = rand(-1, 1); e.o.userData.body.add(cr); e.cracks.push(cr); sfx.crack()
					}
					if (left <= 0) {
						e.out = true; hatched++
						const body = e.o.userData.body; body.visible = false
						const bot = new THREE.Mesh(halfGeo(false), shellMat); bot.scale.set(0.62, 0.82, 0.62); bot.position.y = 0.85; e.o.add(bot)
						const top = new THREE.Mesh(halfGeo(true), shellMat); top.scale.set(0.62, 0.82, 0.62); top.position.y = 0.85; e.o.add(top)
						const chick = bean(e.team, { scale: 0.85 }); chick.children[1].visible = false; chick.position.y = 0.3; e.o.add(chick)
						const tv = v3(rand(-2, 2), 6, rand(-1, 1)); const spin = rand(-8, 8)
						S.anim(1.2, (k) => { top.position.set(tv.x * k, 0.85 + tv.y * k - 9 * k * k, tv.z * k); top.rotation.z = spin * k; if (k >= 1) top.visible = false })
						S.anim(0.6, (k) => { chick.position.y = 0.3 + Math.sin(k * Math.PI) * 1.6 + k * 0.5 }, easeOut)
						S.tick((d, n2) => { if (chick.position.y > 0.75) idleBean(chick, n2) })
						S.place(e.team); sfx.pop(); if (hatched === 1) sfx.cheer()
						burst(S, e.o.position.clone().setY(1.5), { n: 30, up: 6, speed: 3 })
						S.status(hatched === 1 ? `🐣 ${e.team.name} hatched first!` : `${e.team.name} hatched!`)
						if (hatched === 1) S.banner('HATCHED!', e.team.color)
						if (hatched === n) { off(); S.wait(1.2).then(done) }
					}
				})
			})
		})
	}
}
