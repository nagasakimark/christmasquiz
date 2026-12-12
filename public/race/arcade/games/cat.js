import { THREE, rand, pick, shuffle, v3, ball, box, cyl, cone, torus, group, bean, sfx, mat, ground, easeOut, easeIn, smooth } from '../engine.js'
import { victims, rounds, walker, fling, MULTI } from '../knock.js'

function makeCat () {
	const g = new THREE.Group(); const fur = '#f2a64b'; const light = '#ffd9a0'
	const head = ball(3.2, fur, 0, 5.2, -6); head.scale.set(3.4, 2.9, 2.6); g.add(head)
	;[-1, 1].forEach((s) => { const e = cone(1.2, 1.8, fur, s * 2.3, 8, -6, 4); e.rotation.z = -s * 0.35; g.add(e); const ie = cone(0.7, 1.1, '#ffb3c6', s * 2.25, 7.8, -5.6, 4); ie.rotation.z = -s * 0.35; g.add(ie) })
	const pupils = []
	;[-1, 1].forEach((s) => { const w = ball(0.75, '#fffbe6', s * 1.3, 6, -3.7); w.scale.set(0.75, 0.85, 0.4); g.add(w); const p = ball(0.38, '#1b1b2a', s * 1.3, 6, -3.35); p.scale.set(0.3, 0.6, 0.2); g.add(p); pupils.push(p) })
	const muzzle = ball(1.3, light, 0, 4.5, -3.8); muzzle.scale.set(1.5, 0.95, 0.6); g.add(muzzle, ball(0.25, '#ff7a9c', 0, 4.95, -3.2))
	;[-1, 1].forEach((s) => [0, 1].forEach((k) => { const w = cyl(0.025, 0.025, 2.2, '#fff', s * 2.2, 4.6 + k * 0.3, -3.3, 4); w.rotation.z = Math.PI / 2 + s * (k ? 0.15 : -0.1); g.add(w) }))
	for (let i = 0; i < 3; i++) g.add(box(0.2, 0.9, 0.2, '#d4822f', -0.6 + i * 0.6, 7.6, -3.9))
	const paws = [-1, 1].map((s) => { const p = new THREE.Group(); const pad = ball(1.2, fur); pad.scale.set(1.2, 0.8, 1.2); p.add(pad); for (let k = 0; k < 4; k++) p.add(ball(0.22, '#ff9fbf', -0.6 + k * 0.4, -0.55, 0.5)); p.add(ball(0.45, '#ff9fbf', 0, -0.6, -0.1)); p.position.set(s * 4, 4, -3); g.add(p); return p })
	const arms = paws.map(() => { const a = cyl(0.85, 0.95, 1, fur, 0, 0, 0, 14); g.add(a); return a })
	const up = new THREE.Vector3(0, 1, 0)
	g.userData = { pupils, paws, update: () => paws.forEach((p, k) => { const sh = new THREE.Vector3(k ? 2.4 : -2.4, 3.6, -4.6); const d = p.position.clone().sub(sh); const len = d.length(); const a = arms[k]; a.position.copy(sh).addScaledVector(d, 0.5); a.scale.set(1, len, 1); a.quaternion.setFromUnitVectors(up, d.normalize()) }) }
	return g
}
export default {
	title: 'Cat Pat Table', emoji: '🐈',
	stage: { sky: '#ffe9c7' },
	async run (S, teams, order) {
		const n = teams.length
		S.add(ground(200, 200, '#e9c89a'), box(60, 30, 1, '#ffd7a8', 0, 15, -14))
		S.add(box(4, 3, 0.2, '#a8e0ff', -9, 10, -13.4), box(4, 3, 0.2, '#a8e0ff', 9, 10, -13.4)) // windows
		const top = box(14, 0.5, 8, '#fff6e6', 0, 3, 0, 0.25); S.add(top)
		;[[-6, -3], [6, -3], [-6, 3], [6, 3]].forEach(([x, z]) => S.add(cyl(0.35, 0.3, 3, '#b07a4a', x, 1.5, z, 10)))
		const cat = makeCat(); S.add(cat); S.tick(() => cat.userData.update())
		const Y = 3.25
		const beans = teams.map((team, i) => { const b = bean(team, { scale: 0.9 }); const a = (i / n) * Math.PI * 2; b.position.set(Math.sin(a) * 3.8, Y, Math.cos(a) * 2) ; S.add(b); S.tag(b, team, 1.75); return { team, b, w: walker(S, b, { speed: 2.2 }) } })
		S.snapCam(v3(0, 9, 16), v3(0, 4, 0)); S.cam(v3(0, 7.4, 10.5), v3(0, 3.9, -1.2), 1.2)
		S.status('The cat is watching…'); sfx.meow()
		let alive = [...beans]
		const wander = () => alive.forEach((x) => { if (!x.w.lock) x.w.to(rand(-5.8, 5.8), rand(-2.6, 3.2), rand(1.5, 2.6)) })
		const look = (pos) => cat.userData.pupils.forEach((p, k) => { p.position.x = (k ? 1.3 : -1.3) + clamp(pos.x / 8, -0.3, 0.3); p.position.y = 6 - 0.15 })
		function clamp (v, a, b) { return Math.max(a, Math.min(b, v)) }
		const home = cat.userData.paws.map((p) => p.position.clone())
		async function swat (paw, k, target) {
			const p = cat.userData.paws[paw]; const from = p.position.clone(); const over = v3(target.b.position.x, 7.5, target.b.position.z)
			await S.anim(0.7, (u) => p.position.lerpVectors(from, over, u), smooth)
			await S.wait(0.35)
			target.w.lock = true
			await S.anim(0.14, (u) => { p.position.y = 7.5 - u * (7.5 - (Y + 0.9)) }, easeIn)
			sfx.swat(); S.shake = 0.6
			const hit = target.b.position.clone().setY(Y + 0.9)
			const dir = v3(target.b.position.x >= 0 ? 1 : -1, 0, rand(0.2, 0.8))
			fling(S, target.b, dir, { up: 6, speed: 9 })
			S.out(target.team)
			await S.wait(0.25)
			await S.anim(0.6, (u) => p.position.lerpVectors(hit, home[paw], u), smooth)
		}
		await S.wait(1.4)
		const plan = rounds(victims(order), { multi: 0.3, max: 2 })
		let fakeDone = false
		for (const group2 of plan) {
			wander(); await S.wait(rand(1.4, 2.4))
			if (!fakeDone && Math.random() < 0.3 && alive.length > 2) { // a fake-out
				fakeDone = true; const t = pick(alive); look(t.b.position); const p = cat.userData.paws[0]; const from = p.position.clone()
				await S.anim(0.6, (u) => p.position.lerpVectors(from, v3(t.b.position.x, 7, t.b.position.z), u), smooth); await S.wait(0.5)
				S.banner('JUST KIDDING!', '#f2a64b'); sfx.meow(); await S.anim(0.6, (u) => p.position.lerpVectors(v3(t.b.position.x, 7, t.b.position.z), home[0], u), smooth); wander(); await S.wait(1)
			}
			const targets = group2.map((tm) => beans.find((x) => x.team === tm))
			targets.forEach((t) => { t.w.moving = false })
			look(targets[0].b.position)
			if (targets.length > 1) S.banner(`${MULTI[targets.length]} SWAT!`, '#ff4d6d')
			// the left paw takes the one on the left
			targets.sort((a, b) => a.b.position.x - b.b.position.x)
			await Promise.all(targets.map((t, k) => S.wait(k * 0.15).then(() => swat(targets.length === 1 ? (t.b.position.x < 0 ? 0 : 1) : k, k, t))))
			alive = alive.filter((x) => !targets.includes(x))
			await S.wait(0.6)
		}
		alive.forEach((x) => { x.w.lock = true }); sfx.meow()
		S.cam(v3(alive[0].b.position.x * 0.5, 6.5, 8), alive[0].b.position.clone(), 1.5)
		await S.wait(1)
	}
}
