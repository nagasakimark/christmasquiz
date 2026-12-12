import { THREE, rand, pick, shuffle, clamp, v3, ball, box, cyl, ground, pine, cloud, bean, animBean, sfx, puff, burst, mat, lerp } from '../engine.js'
import { victims } from '../knock.js'

export default {
	title: 'Snowball Escape', emoji: '☃️',
	stage: { sky: '#cfe9ff', fog: ['#e6f3ff', 40, 120] },
	async run (S, teams, order) {
		const n = teams.length; const W = 12
		S.add(ground(300, 600, '#f4f9ff', 0, 150))
		for (let z = -20; z < 300; z += 5) [-1, 1].forEach((s) => { const p = pine(rand(1.2, 2)); p.position.set(s * (W / 2 + rand(2, 16)), 0, z + rand(-2, 2)); S.deco(p) })
		for (let i = 0; i < 80; i++) { const m = ball(rand(0.3, 0.7), '#ffffff', rand(-30, 30), 0, rand(-10, 300)); m.scale.y *= 0.4; S.deco(m) }
		const ballG = new THREE.Group(); S.add(ballG); const roll = new THREE.Group(); ballG.add(roll)
		const snow = ball(1, '#ffffff'); roll.add(snow); for (let i = 0; i < 25; i++) { const a = rand(Math.PI * 2); const b = rand(-1.4, 1.4); const lump = ball(0.25, '#eef6ff', Math.cos(b) * Math.sin(a), Math.sin(b), Math.cos(b) * Math.cos(a)); roll.add(lump) }
		let R = 1.6; const setR = () => { roll.scale.setScalar(R); ballG.position.y = R }
		setR()
		const runners = teams.map((team, i) => { const b = bean(team); b.position.set((i - (n - 1) / 2) * (W / n), 0, 9 + rand(-1, 1)); S.add(b); S.tag(b, team, 1.8); return { team, b, gap0: rand(7, 10), x: b.position.x, wob: rand(6), caught: false } })
		// when each victim gets caught
		const vic = victims(order); const catchAt = {}; let t = rand(5, 6.5); vic.forEach((tm) => { catchAt[tm.id] = t; t += rand(1.2, 2.4) })
		const endT = t + 0.6
		const v = 6.5
		ballG.position.z = -4
		S.snapCam(v3(0, 5, 20), v3(0, 1, 5)); S.status('Uh oh… what’s that rumbling?'); sfx.thud()
		await S.wait(1.4); S.banner('RUN!', '#4d9dff'); sfx.roar()
		const t0 = S.time; let caught = 0
		await new Promise((done) => {
			const off = S.tick((dt, now) => {
				const tt = now - t0
				const zb = -4 + tt * v; ballG.position.z = zb; roll.rotation.x += (v / R) * dt
				runners.forEach((r) => {
					if (r.caught) return
					const c = catchAt[r.team.id]
					let gap = r.gap0 + Math.sin(tt * 1.3 + r.wob) * 1.2
					if (c !== undefined) { const left = c - tt; if (left < 3) gap = lerp(R + 0.6, gap, clamp(left / 3, 0, 1)) }
					r.b.position.z = zb + gap; r.b.position.x = r.x + Math.sin(tt * 2 + r.wob) * 0.6
					r.b.rotation.y = 0; animBean(r.b, now, 1.3, 1)
					if (c !== undefined && tt >= c) {
						r.caught = true; caught++; S.out(r.team); sfx.thud(); S.shake = 0.3; puff(S, r.b.position.clone().setY(1), '#ffffff', 8, 0.4)
						// stick to the snowball
						const a = rand(-0.8, 0.8); r.b.parent.remove(r.b); roll.add(r.b)
						const local = v3(Math.sin(a), 0.2, Math.cos(a)).normalize(); const q = roll.quaternion.clone().invert(); local.applyQuaternion(q)
						r.b.position.copy(local).multiplyScalar(1); r.b.scale.setScalar(1 / R * 1.0); r.b.lookAt(local.clone().multiplyScalar(3))
						S.untag(r.team)
						R += 0.3; setR(); S.banner(pick(['SPLAT!', 'GOTCHA!', 'ROLLED UP!']), r.team.color)
						runners.filter((x) => x.caught).forEach((x) => x.b.scale.setScalar(1 / R))
					}
				})
				const front = Math.max(...runners.filter((r) => !r.caught).map((r) => r.b.position.z))
				S.cam(v3(0, 5.5 + R * 0.8, front + 9), v3(0, 1.2, zb + 4), 3)
				if (tt > endT) { off(); done() }
			})
		})
		// the snowball veers off and smashes into a tree
		const win = runners.find((r) => !r.caught)
		S.status(`${win.team.name} escapes!`)
		const z0 = ballG.position.z; const x0 = ballG.position.x
		await S.anim(1, (k) => { ballG.position.x = x0 + k * k * (W / 2 + 6); ballG.position.z = z0 + k * 6; roll.rotation.x += 0.1; win.b.position.z += 0.08; animBean(win.b, S.time, 1, 1) })
		sfx.thud(); sfx.crack(); S.shake = 0.8; puff(S, ballG.position.clone(), '#ffffff', 20, 1.2)
		roll.children.forEach((c) => { if (c.userData.team) { const p = new THREE.Vector3(); c.getWorldPosition(p); c.visible = false } })
		ballG.visible = false
		burst(S, win.b.position.clone().setY(2), { n: 40 })
		S.cam(v3(win.b.position.x, 3.5, win.b.position.z + 5), win.b.position.clone().setY(1), 1.5)
		await S.anim(1.2, (k) => { win.b.position.y = Math.abs(Math.sin(k * Math.PI * 3)) * 0.8 })
	}
}
