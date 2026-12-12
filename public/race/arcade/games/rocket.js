import { THREE, rand, pick, clamp, lerp, v3, ball, box, cyl, rock, ground, sfx, burst, puff, mat } from '../engine.js'
import { rocket } from '../mounts.js'
import { finishTimes, curve, LANE, laneX } from '../lanerace.js'

export default {
	title: 'Rocket Launch', emoji: '🚀',
	stage: { sky: '#1b1446' },
	async run (S, teams, order) {
		const n = teams.length; const H = 120; const W = n * LANE + 1
		S.add(ground(300, 300, '#5ec04a'))
		S.add(box(W + 3, 0.5, 4, '#9aa3b5', 0, 0.25, 0))
		;[-1, 1].forEach((s) => { const tw = new THREE.Group(); for (let y = 0; y < 8; y++) { tw.add(box(0.15, 1, 0.15, '#ff4d6d', -0.6, y + 0.5, -0.6), box(0.15, 1, 0.15, '#ff4d6d', 0.6, y + 0.5, -0.6), box(1.3, 0.12, 0.12, '#ff4d6d', 0, y + 1, -0.6)) } tw.position.set(s * (W / 2 + 1.5), 0, -0.4); S.deco(tw) })
		// stars and the moon
		const starG = new THREE.BufferGeometry(); const pts = []; for (let i = 0; i < 900; i++) pts.push(rand(-120, 120), rand(10, 260), rand(-120, -20)); starG.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); S.add(new THREE.Points(starG, new THREE.PointsMaterial({ color: '#ffffff', size: 0.5 })))
		const moon = ball(30, '#e9e6d8', 0, H + 31, -12); S.add(moon); for (let i = 0; i < 12; i++) { const c = ball(rand(2, 5), '#cfcabb', rand(-22, 22), H + 31 + rand(-10, 25), -12 + 26); c.scale.z = 0.4; S.add(c) }
		const asteroids = []; for (let i = 0; i < 26; i++) { const a = rock(rand(0.6, 1.5), '#8d8577'); a.position.set(rand(-W, W), rand(20, H - 10), rand(-5, 3)); a.userData.v = rand(-1.5, 1.5); S.add(a); asteroids.push(a) }
		S.tick((dt) => asteroids.forEach((a) => { a.position.x += a.userData.v * dt; a.rotation.x += dt; a.rotation.y += dt * 0.7; if (Math.abs(a.position.x) > W + 4) a.userData.v *= -1 }))
		const T0 = 15 + rand(-1, 1); const fin = finishTimes(order, T0)
		const rs = teams.map((team, i) => { const r = rocket(team); r.position.set(laneX(i, n), 0.5, 0); S.add(r); S.tag(r, team, 3.4); return { team, r, i, T: fin[team.id], f: curve(rand(0.8, 1.5), rand(6), rand(0.03, 0.06)), y: 0, done: false, wob: 0 } })
		S.snapCam(v3(0, 4, 18), v3(0, 2, 0)); S.cam(v3(0, 3 + n * 0.3, 9 + n * 0.9), v3(0, 2.5, 0), 1.2)
		await S.countdown('T-minus 3…')
		rs.forEach((x) => { x.r.userData.flame.visible = true }); sfx.rocket(); S.shake = 0.5; puff(S, v3(0, 0.5, 1), '#dddddd', 20, 1)
		S.status('Blast off!')
		const t0 = S.time; let done = 0; let lead = null
		await new Promise((res) => {
			const off = S.tick((dt, now) => {
				const t = now - t0; let maxY = 0; let minY = 1e9
				rs.forEach((x) => {
					if (!x.done) { const u = t / x.T; x.y = u >= 1 ? H : H * x.f(u) * (u < 0.15 ? u / 0.15 * 0.5 + 0.5 : 1) * 1; if (u >= 1) { x.done = true; done++; S.place(x.team); burst(S, v3(x.r.position.x, H + 1, 0), { n: 20, up: 4, speed: 3 }); S.status(done === 1 ? `🌕 ${x.team.name} reaches the moon first!` : `${x.team.name} lands on the moon`); if (done === n) S.wait(1).then(res) } }
					x.r.position.y = 0.5 + x.y
					x.r.userData.flame.scale.y = x.done ? 0.01 : 0.8 + Math.random() * 0.5; x.r.userData.flame.visible = !x.done
					// asteroid bonks now and then
					if (!x.done && x.wob <= 0 && Math.random() < 0.0025) { x.wob = 1; sfx.bonk(); S.banner(pick(['BONK!', 'SPACE ROCK!', 'WOBBLE!']), x.team.color) }
					if (x.wob > 0) { x.wob -= dt * 1.2; x.r.rotation.z = Math.sin(x.wob * 20) * 0.4 * x.wob } else x.r.rotation.z = 0
					maxY = Math.max(maxY, x.y); minY = Math.min(minY, x.y)
				})
				const now2 = [...rs].sort((a, b) => b.y - a.y)[0]
				if (t > 3 && !done && now2 !== lead) { lead = now2; S.status(`${now2.team.name} is in front!`) }
				const spread = Math.min(maxY - minY, 30); const focus = Math.max(maxY - spread * 0.55, 0)
				S.cam(v3(0, focus + 2, 10 + n * 0.9 + spread * 0.9), v3(0, focus + 1.5, 0), 3)
			})
		})
	}
}
