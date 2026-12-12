import { THREE, rand, pick, shuffle, v3, ball, box, cyl, bean, sfx, puff, mat, ground, stripeTexture, easeIn } from '../engine.js'
import { victims, rounds, walker, fling, MULTI } from '../knock.js'

export default {
	title: 'Bowling', emoji: '🎳',
	stage: { sky: '#2b2350' },
	async run (S, teams, order) {
		const W = 8; const tex = stripeTexture('#e9b97a', '#dca86a', 12, true); tex.repeat.set(1, 1)
		const lane = new THREE.Mesh(new THREE.PlaneGeometry(W, 50), new THREE.MeshLambertMaterial({ map: tex })); lane.rotation.x = -Math.PI / 2; lane.position.z = 8; S.add(lane)
		S.add(ground(200, 200, '#3b2f6b'))
		;[-1, 1].forEach((s) => { S.add(box(0.8, 0.3, 50, '#1f1840', s * (W / 2 + 0.4), -0.1, 8)); for (let z = -15; z < 30; z += 5) S.add(box(0.2, 0.2, 0.2, '#ffd23f', s * (W / 2 + 1.2), 0.2, z)) })
		S.add(box(W + 4, 5, 0.5, '#4a3b8f', 0, 2.5, -10))
		for (let i = 0; i < 12; i++) S.add(ball(0.25, pick(['#ff4d6d', '#ffd23f', '#3ddc97', '#4d9dff']), -6 + i * 1.1, 4.4, -9.7))
		for (let i = 0; i < 4; i++) S.add(box(0.15, 0.02, 0.6, '#5b3a22', -1.5 + i, 0.02, 6))
		const spot = () => v3(rand(-W / 2 + 0.8, W / 2 - 0.8), 0, rand(-7, -1))
		const beans = teams.map((team, i) => { const b = bean(team); const p = v3((i % 5 - 2) * 1.3, 0, -1 - Math.floor(i / 5) * 2 - (i % 2) * 0.6); b.position.copy(p); S.add(b); S.tag(b, team, 1.8); return { team, b, w: walker(S, b, { speed: 3 }) } })
		const bb = ball(0.9, '#ff3355', 0, 0.9, 22); S.add(bb); bb.add(ball(0.12, '#222', 0.3, 0.45, 0.75), ball(0.12, '#222', -0.15, 0.55, 0.75), ball(0.12, '#222', 0.08, 0.15, 0.85))
		S.snapCam(v3(0, 4, 26), v3(0, 1, 0)); S.cam(v3(0, 6, 9), v3(0, 0.5, -3), 1.2)
		S.status("Don't get in the ball's way!")
		let alive = [...beans]
		for (const group of rounds(victims(order), { multi: 0.3, max: 3 })) {
			await S.wait(1)
			// choose where the ball will go; victims end up in its path, the rest out of it
			const px = rand(-W / 2 + 1.2, W / 2 - 1.2)
			const vs = group.map((tm) => beans.find((x) => x.team === tm))
			const zs = shuffle([-1.5, -3, -4.5, -6]).slice(0, vs.length)
			S.status('Everybody move!')
			await Promise.all(alive.map((x) => {
				if (vs.includes(x)) { const k = vs.indexOf(x); return x.w.to(px + rand(-0.3, 0.3), zs[k], rand(2.5, 4)) }
				let p; do { p = spot() } while (Math.abs(p.x - px) < 1.6)
				return x.w.to(p.x, p.z, rand(2.5, 4))
			}))
			alive.forEach((x) => { x.b.rotation.y = 0 })
			await S.wait(0.5)
			S.status('Here comes the ball!'); sfx.rocket()
			bb.position.set(px, 0.9, 22); bb.visible = true
			S.cam(v3(px * 0.5, 4, 8), v3(px, 0.5, -3), 1.5)
			const hit = new Set()
			await S.anim(2.2, (k) => {
				bb.position.z = 22 - k * 34; bb.rotation.x -= 0.25
				vs.forEach((v) => { if (!hit.has(v) && bb.position.z < v.b.position.z + 1) { hit.add(v); v.w.lock = true; sfx.thud(); S.shake = 0.4; fling(S, v.b, v3(rand(-1, 1), 0, -1.5), { up: 9, speed: 8 }); S.out(v.team) } })
				alive.forEach((x) => { if (!vs.includes(x) && !x.dodged && Math.abs(bb.position.z - x.b.position.z) < 2) { x.dodged = true; S.anim(0.4, (u) => { x.b.position.y = Math.sin(u * Math.PI) * 0.8 }) } })
			}, easeIn)
			alive.forEach((x) => { x.dodged = false })
			bb.visible = false
			S.banner(vs.length > 1 ? `${MULTI[vs.length]} STRIKE!` : pick(['STRIKE!', 'BOWLED!', 'SPLAT!']), '#ff3355')
			alive = alive.filter((x) => !vs.includes(x))
			S.cam(v3(0, 6, 9), v3(0, 0.5, -3), 1.2)
			await S.wait(1)
		}
		const win = alive[0]; S.cam(v3(win.b.position.x, 3.5, win.b.position.z + 5), win.b.position.clone().setY(1), 1.5)
		await S.anim(1, (k) => { win.b.position.y = Math.abs(Math.sin(k * Math.PI * 2)) * 0.8 })
	}
}
