import { THREE, rand, pick, shuffle, v3, ball, box, cyl, bean, sfx, puff, mat, ground, stripeTexture } from '../engine.js'
import { victims, rounds, walker, fling, MULTI } from '../knock.js'

export default {
	title: 'Dodgeball', emoji: '🏐',
	stage: { sky: '#cfe8ff' },
	async run (S, teams, order) {
		const n = teams.length
		S.add(ground(200, 200, '#d6a46b'))
		const court = ground(16, 18, '#4d9dff', 0, 0); court.position.y = 0.01; S.add(court)
		S.add(box(16, 0.02, 0.2, '#fff', 0, 0.03, 0), box(0.2, 0.02, 18, '#fff', -8, 0.03, 0), box(0.2, 0.02, 18, '#fff', 8, 0.03, 0))
		const circle = new THREE.Mesh(new THREE.RingGeometry(1.8, 2, 40), mat('#ffffff')); circle.rotation.x = -Math.PI / 2; circle.position.y = 0.03; S.add(circle)
		S.add(box(40, 8, 0.5, '#ffe0b3', 0, 4, -12), box(20, 1.2, 0.2, '#ff4d6d', 0, 6, -11.7))
		// ball machines on the far side
		const cannons = [-5, 0, 5].map((x) => { const g = new THREE.Group(); g.add(box(1.6, 1.2, 1.6, '#3b2f6b', 0, 0.6, 0, 0.2)); const barrel = cyl(0.45, 0.55, 1.4, '#ff4d6d', 0, 1.5, 0.3, 14); barrel.rotation.x = 0.9; g.add(barrel); g.position.set(x, 0, -7.5); S.add(g); return g })
		const spot = () => v3(rand(-7, 7), 0, rand(1, 8))
		const beans = teams.map((team, i) => { const b = bean(team); const p = spot(); b.position.copy(p); b.rotation.y = Math.PI; S.add(b); S.tag(b, team, 1.8); return { team, b, w: walker(S, b, { speed: 3.5 }) } })
		S.snapCam(v3(0, 6, 18), v3(0, 0, 0)); S.cam(v3(0, 9, 15), v3(0, 0, 2), 1.2)
		S.status('Watch out for incoming balls!')
		let alive = [...beans]
		const balls = []
		for (const group of rounds(victims(order), { multi: 0.3, max: 3 })) {
			await Promise.all(alive.map((x) => { const p = spot(); return x.w.to(p.x, p.z, rand(3, 4.5)) }))
			alive.forEach((x) => { x.b.rotation.y = Math.PI })
			await S.wait(0.4)
			const vs = group.map((tm) => beans.find((x) => x.team === tm))
			const extra = shuffle(alive.filter((x) => !vs.includes(x))).slice(0, Math.min(2, alive.length - vs.length))
			const targets = shuffle([...vs, ...extra])
			S.status('Incoming!'); sfx.alarm()
			await Promise.all(targets.map(async (x, k) => {
				await S.wait(k * 0.35)
				const cn = pick(cannons); const from = cn.position.clone().add(v3(0, 2, 0.8)); const to = x.b.position.clone().add(v3(0, 0.8, 0))
				const b = ball(0.35, pick(['#ff4d6d', '#ffd23f', '#3ddc97', '#b06cff'])); b.position.copy(from); S.add(b); balls.push(b); sfx.whoosh()
				const hitMe = vs.includes(x)
				let dodged = false
				const end = hitMe ? to : to.clone().add(to.clone().sub(from).setY(0).normalize().multiplyScalar(10)).setY(0.3)
				const T = hitMe ? 0.8 : 1.6
				await S.anim(T, (u) => {
					const p = from.clone().lerp(end, u); p.y += Math.sin(u * Math.PI) * (hitMe ? 1.2 : 1.8); b.position.copy(p)
					if (!hitMe && !dodged && u > 0.38) { dodged = true; const side = rand() < 0.5 ? -1 : 1; const s0 = x.b.position.clone(); S.anim(0.35, (k2) => { x.b.position.x = s0.x + side * 1.3 * k2; x.b.position.y = Math.sin(k2 * Math.PI) * 0.9 }) }
				})
				if (hitMe) { x.w.lock = true; sfx.bonk(); S.shake = 0.3; puff(S, to, '#fff', 6, 0.3); fling(S, x.b, v3(rand(-0.5, 0.5), 0, 1), { up: 7, speed: 7 }); S.out(x.team); S.anim(0.8, (u) => { b.position.y = Math.max(0.35, to.y - u * 2); b.position.z += 0.05 }) } else { S.wait(0.5).then(() => { b.visible = false }) }
			}))
			if (vs.length > 1) S.banner(`${MULTI[vs.length]} HIT!`, '#ff4d6d'); else S.banner(pick(['DODGE!', 'OUCH!', 'POW!']), vs[0].team.color)
			alive = alive.filter((x) => !vs.includes(x))
			await S.wait(1)
		}
		const win = alive[0]; S.cam(v3(win.b.position.x, 3.5, win.b.position.z + 5), win.b.position.clone().setY(1), 1.5)
		await S.anim(1, (k) => { win.b.position.y = Math.abs(Math.sin(k * Math.PI * 2)) * 0.8 })
	}
}
