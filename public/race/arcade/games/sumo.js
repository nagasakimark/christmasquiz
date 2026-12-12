import { THREE, rand, pick, shuffle, v3, ball, box, cyl, torus, bean, sfx, puff, mat, ground, smooth, shade, cloud } from '../engine.js'
import { victims, rounds, MULTI } from '../knock.js'

function car (team) {
	const g = new THREE.Group(); const body = new THREE.Group(); g.add(body)
	body.add(cyl(0.95, 1.05, 0.5, team.color, 0, 0.45, 0, 24))
	const bump = torus(1.05, 0.2, '#2a2a3a'); bump.rotation.x = Math.PI / 2; bump.position.y = 0.35; body.add(bump)
	body.add(cyl(0.55, 0.6, 0.35, shade(team.color, 0.4), 0, 0.85, -0.2, 18))
	const pole = cyl(0.03, 0.03, 1.6, '#555', 0, 1.6, -0.75, 6); body.add(pole, ball(0.1, '#ffd23f', 0, 2.4, -0.75))
	const d = bean(team, { scale: 0.62 }); d.children[1].visible = false; d.position.set(0, 0.75, 0.05); body.add(d)
	return g
}
export default {
	title: 'Bumper Sumo', emoji: '🚗',
	stage: { sky: '#9fdcff' },
	async run (S, teams, order) {
		const n = teams.length; let R = 5.5 + n * 0.35; const R0 = R
		const water = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), mat('#3fa9f5')); water.rotation.x = -Math.PI / 2; water.position.y = -1.5; S.add(water)
		for (let i = 0; i < 8; i++) { const c = cloud(rand(1.5, 2.5)); c.position.set(rand(-40, 40), rand(10, 16), rand(-40, -15)); S.deco(c) }
		const ring = new THREE.Group(); S.add(ring)
		const disk = cyl(1, 1, 1.2, '#fff3d6', 0, -0.6, 0, 48); ring.add(disk)
		const edge = torus(1, 0.04, '#ff4d6d'); edge.rotation.x = Math.PI / 2; edge.position.y = 0.01; ring.add(edge)
		const inner = torus(0.35, 0.03, '#ff4d6d'); inner.rotation.x = Math.PI / 2; inner.position.y = 0.01; ring.add(inner)
		const setR = (r) => { disk.scale.set(r, 1, r); edge.scale.set(r, r, 1); edge.material = mat('#ff4d6d') }
		setR(R)
		const cars = teams.map((team, i) => { const c = car(team); const a = (i / n) * Math.PI * 2; c.position.set(Math.sin(a) * R * 0.6, 0, Math.cos(a) * R * 0.6); c.rotation.y = a + Math.PI; S.add(c); S.tag(c, team, 2.2); return { team, c, v: v3(), target: v3(), sp: rand(2.5, 3.5), busy: false, out: false } })
		const pickTarget = (x) => { const a = rand(Math.PI * 2); const r = rand(R * 0.2, R * 0.8); x.target.set(Math.sin(a) * r, 0, Math.cos(a) * r) }
		cars.forEach(pickTarget)
		let driving = false
		S.tick((dt, t) => {
			cars.forEach((x) => {
				if (x.out) return
				x.c.children[0].position.y = Math.sin(t * 8 + x.team.id) * 0.03
				if (!driving || x.busy) return
				const d = x.target.clone().sub(x.c.position); d.y = 0
				if (d.length() < 0.5 || x.c.position.length() > R * 0.85) pickTarget(x)
				const want = Math.atan2(d.x, d.z); let diff = want - x.c.rotation.y; diff = Math.atan2(Math.sin(diff), Math.cos(diff))
				x.c.rotation.y += Math.max(-2.5 * dt, Math.min(2.5 * dt, diff))
				x.c.position.x += Math.sin(x.c.rotation.y) * x.sp * dt; x.c.position.z += Math.cos(x.c.rotation.y) * x.sp * dt
			})
			// soft bumps between cars
			for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) {
				const a = cars[i]; const b = cars[j]; if (a.out || b.out || a.busy || b.busy) continue
				const d = b.c.position.clone().sub(a.c.position); d.y = 0; const L = d.length()
				if (L < 2.2 && L > 0.01) { d.multiplyScalar((2.2 - L) / L / 2); a.c.position.sub(d); b.c.position.add(d); if (Math.random() < 0.05) sfx.bonk() }
			}
		})
		S.snapCam(v3(0, 14, 16), v3(0, 0, 0)); S.cam(v3(0, 6.5 + n * 0.35, 7 + n * 0.5), v3(0, 0, 0.3), 1.2)
		await S.countdown('Start your engines…'); driving = true; S.status('Bump bump bump!')
		let alive = [...cars]
		for (const group of rounds(victims(order), { multi: 0.2, max: 2 })) {
			await S.wait(rand(2, 3))
			const vs = group.map((tm) => cars.find((x) => x.team === tm))
			await Promise.all(vs.map(async (v, k) => {
				await S.wait(k * 0.4)
				const atk = pick(alive.filter((x) => !vs.includes(x) && !x.busy)) || pick(alive.filter((x) => !vs.includes(x)))
				atk.busy = true; v.busy = true
				S.status(`${atk.team.name} rams ${v.team.name}!`)
				const start = atk.c.position.clone(); const hitAt = v.c.position.clone().sub(start).setY(0).normalize()
				atk.c.rotation.y = Math.atan2(hitAt.x, hitAt.z)
				const stop = v.c.position.clone().addScaledVector(hitAt, -1.9)
				await S.anim(0.55, (k2) => atk.c.position.lerpVectors(start, stop, k2), (u) => u * u)
				sfx.bonk(); sfx.thud(); S.shake = 0.4; puff(S, v.c.position.clone().setY(0.8), '#ffffff', 6, 0.3)
				// push out past the edge, then fall
				const out = v.c.position.clone().setY(0); const dir = out.clone().normalize().lerp(hitAt, 0.6).normalize()
				const from = v.c.position.clone(); const to = dir.clone().multiplyScalar(R + 2.5)
				await S.anim(0.7, (k2) => { v.c.position.lerpVectors(from, to, k2); v.c.rotation.y += 0.3 }, (u) => 1 - (1 - u) * (1 - u))
				v.out = true; S.out(v.team); sfx.fall()
				await S.anim(0.8, (k2) => { v.c.position.y = -k2 * k2 * 3; v.c.rotation.x = k2 * 1.5 })
				sfx.splash(); puff(S, v.c.position.clone().setY(-1.3), '#d6f0ff', 10, 0.5); v.c.visible = false
				atk.busy = false
			}))
			if (group.length > 1) S.banner(`${MULTI[group.length]} BUMP!`, '#ff4d6d')
			alive = alive.filter((x) => !vs.includes(x))
			// the ring shrinks
			const r0 = R; R = R0 * (0.55 + 0.45 * alive.length / n); S.status('The ring is shrinking!'); sfx.zap()
			await S.anim(0.8, (k) => setR(r0 + (R - r0) * k))
			alive.forEach((x) => { if (x.c.position.length() > R * 0.8) x.c.position.setLength(R * 0.6) })
		}
		driving = false
		const win = alive[0]; S.cam(v3(win.c.position.x, 5, win.c.position.z + 7), win.c.position.clone().setY(1), 1.5)
		await S.anim(1.2, (k) => { win.c.rotation.y += 0.15 })
	}
}
