import { THREE, rand, pick, shuffle, v3, ball, box, cyl, cone, torus, bean, sfx, burst, mat, smooth, ground } from '../engine.js'

export default {
	title: 'Claw Machine', emoji: '🕹️',
	stage: { sky: '#ffe3f1' },
	async run (S, teams, order) {
		const n = teams.length; const W = 9; const D = 6; const H = 7
		S.add(ground(200, 200, '#f6d6ff'))
		const glass = new THREE.MeshLambertMaterial({ color: '#cfefff', transparent: true, opacity: 0.18, depthWrite: false })
		S.add(box(W + 1, 1.6, D + 1, '#ff6fa8', 0, 0.8, 0, 0.2)) // base
		const floorY = 1.6
		;[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => S.add(cyl(0.18, 0.18, H, '#ffd23f', a * W / 2, floorY + H / 2, b * D / 2, 10)))
		const back = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.1), glass); back.position.set(0, floorY + H / 2, -D / 2); S.add(back)
		;[-1, 1].forEach((s) => { const side = new THREE.Mesh(new THREE.BoxGeometry(0.1, H, D), glass); side.position.set(s * W / 2, floorY + H / 2, 0); S.add(side) })
		S.add(box(W + 1, 1, D + 1, '#ff6fa8', 0, floorY + H + 0.5, 0, 0.2))
		S.add(box(W + 1.4, 0.5, D + 1.4, '#ffd23f', 0, floorY + H + 1.2, 0, 0.2))
		// prize chute at front right
		const chute = v3(W / 2 - 1.3, floorY, D / 2 - 1.3)
		const hole = cyl(0.95, 0.95, 0.05, '#222', chute.x, floorY + 0.03, chute.z, 24); S.add(hole); const rim = torus(0.95, 0.12, '#ffd23f'); rim.rotation.x = Math.PI / 2; rim.position.set(chute.x, floorY + 0.1, chute.z); S.add(rim)
		// the claw
		const claw = new THREE.Group(); S.add(claw)
		const rod = cyl(0.06, 0.06, 1, '#c0c4cc', 0, 0.5, 0, 8); claw.add(rod)
		const head = ball(0.45, '#c0c4cc'); claw.add(head); head.add(ball(0.2, '#ff4d6d', 0, -0.15, 0.4))
		const fingers = [0, 1, 2].map((k) => { const p = new THREE.Group(); p.rotation.y = (k / 3) * Math.PI * 2; const f = new THREE.Group(); f.position.set(0, -0.3, 0.3); p.add(f); const seg = cyl(0.06, 0.06, 0.9, '#c0c4cc', 0, -0.4, 0.15, 6); seg.rotation.x = -0.3; f.add(seg); claw.add(p); return f })
		const setOpen = (o) => fingers.forEach((f) => { f.rotation.x = -0.2 - o * 0.6 })
		const topY = floorY + H - 0.8
		const setClaw = (x, y, z) => { claw.position.set(x, y, z); rod.scale.y = Math.max(0.1, floorY + H - y); rod.position.y = rod.scale.y / 2 }
		setClaw(0, topY, 0); setOpen(1)
		// prizes piled in the machine
		const spots = []; for (let i = 0; i < n; i++) { let p; let tries = 0; do { p = v3(rand(-W / 2 + 0.9, W / 2 - 2.4), floorY, rand(-D / 2 + 0.9, D / 2 - 0.9)); tries++ } while (tries < 60 && (spots.some((q) => q.distanceTo(p) < 1.35) || p.distanceTo(chute) < 2)); spots.push(p) }
		const prizes = teams.map((team, i) => { const b = bean(team, { scale: 0.95 }); b.position.copy(spots[i]); b.rotation.y = rand(-0.6, 0.6); S.add(b); S.tag(b, team, 1.8); return { team, b } })
		S.tick((dt, t) => prizes.forEach((p) => { if (!p.held && !p.done) p.b.userData.inner.rotation.z = Math.sin(t * 2 + Number(p.team.id)) * 0.05 }))
		S.snapCam(v3(0, 9, 16), v3(0, 4, 0)); S.cam(v3(0, 8.2, 15), v3(0, 4.6, 0), 1.2)
		S.status('The claw is hunting…'); await S.wait(1)
		let fast = 1; let slips = 0
		for (let k = 0; k < n - 1; k++) {
			const target = prizes.find((p) => p.team === order[k])
			if (k >= 3) fast = 1.7
			const tz = target.b.position.clone()
			// wander a bit first
			const from = claw.position.clone(); const decoy = v3(rand(-W / 2 + 1, W / 2 - 1), topY, rand(-D / 2 + 1, D / 2 - 1))
			sfx.claw(); await S.anim(1.0 / fast, (u) => setClaw(from.x + (decoy.x - from.x) * u, topY, from.z + (decoy.z - from.z) * u), smooth)
			sfx.claw(); await S.anim(0.9 / fast, (u) => setClaw(decoy.x + (tz.x - decoy.x) * u, topY, decoy.z + (tz.z - decoy.z) * u), smooth)
			await S.wait(0.25 / fast)
			const grabY = floorY + 1.55
			await S.anim(0.8 / fast, (u) => setClaw(tz.x, topY + (grabY - topY) * u, tz.z), smooth)
			await S.anim(0.3, (u) => setOpen(1 - u)); sfx.bonk()
			target.held = true; target.b.parent.remove(target.b); claw.add(target.b); target.b.position.set(0, -1.75, 0); target.b.rotation.set(0, 0, 0)
			// sometimes it slips!
			const slip = k < 3 && slips < 1 && Math.random() < 0.35
			if (slip) {
				await S.anim(0.6, (u) => setClaw(tz.x, grabY + (topY - grabY) * u * 0.6, tz.z), smooth)
				slips++; S.banner('SLIPPED!', '#ff4d6d'); sfx.fall(); await S.anim(0.15, (u) => setOpen(u))
				claw.remove(target.b); S.add(target.b); target.b.position.set(tz.x, claw.position.y - 1.75, tz.z)
				const y0 = target.b.position.y; await S.anim(0.4, (u) => { target.b.position.y = y0 + (floorY - y0) * u * u })
				sfx.thud(); target.held = false
				await S.anim(0.4, (u) => setClaw(tz.x, claw.position.y + (grabY - claw.position.y) * u, tz.z)); await S.anim(0.3, (u) => setOpen(1 - u))
				target.held = true; S.scene.remove(target.b); claw.add(target.b); target.b.position.set(0, -1.75, 0); S.status('Second try…')
			}
			const y1 = claw.position.y
			await S.anim(0.8 / fast, (u) => setClaw(tz.x, y1 + (topY - y1) * u, tz.z), smooth)
			sfx.claw(); await S.anim(1 / fast, (u) => setClaw(tz.x + (chute.x - tz.x) * u, topY, tz.z + (chute.z - tz.z) * u), smooth)
			await S.anim(0.2, (u) => setOpen(u))
			claw.remove(target.b); S.add(target.b); target.b.position.set(chute.x, topY - 1.75, chute.z)
			const y2 = target.b.position.y
			await S.anim(0.55, (u) => { target.b.position.y = y2 + (floorY - 2 - y2) * u * u }); target.b.visible = false; target.done = true
			S.place(target.team); sfx.pop(); burst(S, v3(chute.x, floorY + 1, chute.z + 1), { n: 25, up: 5, speed: 2.5 })
			S.status(k === 0 ? `🏆 The claw picked ${target.team.name}!` : `${target.team.name} is picked ${['', '2nd', '3rd'][k] || (k + 1) + 'th'}`)
			if (k === 0) S.banner('WINNER!', target.team.color)
		}
		const last = prizes.find((p) => !p.done); S.status(`${last.team.name} is left in the machine…`)
		S.cam(v3(last.b.position.x, 5, last.b.position.z + 6), last.b.position.clone().setY(floorY + 0.8), 1.5)
		await S.wait(1.2)
	}
}
