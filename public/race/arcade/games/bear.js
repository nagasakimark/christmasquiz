import { THREE, rand, pick, shuffle, clamp, v3, ball, box, cyl, cone, torus, ground, tree, flowers, cloud, bean, animBean, idleBean, sfx, puff, burst, mat, smooth } from '../engine.js'
import { victims, rounds, fling, MULTI } from '../knock.js'

function makeBear () {
	const g = new THREE.Group(); const fur = '#9a6235'; const light = '#d9a86c'
	const body = ball(1.6, fur, 0, 1.4, 0); body.scale.set(1.5, 1.4, 1.3); g.add(body)
	const belly = ball(1, light, 0, 1.3, 0.75); belly.scale.set(1, 1, 0.5); g.add(belly)
	const head = new THREE.Group(); head.position.set(0, 3, 0.4); g.add(head)
	head.add(ball(1.05, fur)); const m = ball(0.5, light, 0, -0.25, 0.85); m.scale.set(0.55, 0.4, 0.4); head.add(m, ball(0.16, '#2a1a10', 0, -0.05, 1.05))
	;[-1, 1].forEach((s) => head.add(ball(0.35, fur, s * 0.8, 0.8, 0), ball(0.2, light, s * 0.8, 0.8, 0.15)))
	const lids = []; const eyes = []
	;[-1, 1].forEach((s) => { const e = ball(0.16, '#fff', s * 0.38, 0.22, 0.92); e.scale.z = 0.08; head.add(e); eyes.push(e); const p = ball(0.08, '#111', s * 0.38, 0.22, 1.0); head.add(p); eyes.push(p); const l = box(0.34, 0.05, 0.05, '#2a1a10', s * 0.38, 0.22, 1.0); head.add(l); lids.push(l) })
	;[-1, 1].forEach((s) => { const a = ball(0.5, fur, s * 1.45, 1.6, 0.4); a.scale.set(0.45, 0.8, 0.45); g.add(a); const f = ball(0.5, fur, s * 0.9, 0.35, 1.2); f.scale.set(0.5, 0.4, 0.7); g.add(f) })
	g.userData = { head, lids, eyes, setAwake: (on) => { lids.forEach((l) => { l.visible = !on }); eyes.forEach((e) => { e.visible = on }) } }
	g.userData.setAwake(false)
	return g
}
export default {
	title: 'Sleepy Bear', emoji: '🐻',
	async run (S, teams, order) {
		const n = teams.length
		S.add(ground(300, 300, '#8fdc6a'))
		for (let i = 0; i < 30; i++) { const t = tree(rand(1.1, 1.8)); const a = rand(Math.PI * 2); const r = rand(18, 40); t.position.set(Math.sin(a) * r, 0, Math.cos(a) * r); S.deco(t) }
		flowers(S.scene, 350, [-25, 25], [-25, 25])
		const bigTree = tree(2.4, '#3fbf5f'); bigTree.position.set(-3.5, 0, -9.5); S.add(bigTree)
		const bear = makeBear(); bear.position.set(0, 0, -8); S.add(bear)
		const pot = new THREE.Group(); pot.add(cyl(0.5, 0.4, 0.8, '#e0a43a', 0, 0.4, 0, 14), cyl(0.55, 0.55, 0.12, '#c8822a', 0, 0.82, 0, 14), box(0.5, 0.3, 0.02, '#fff3c4', 0, 0.45, 0.47)); pot.position.set(2.6, 0, -6.5); S.add(pot)
		const z0 = 9; const zH = -5.6
		const beans = teams.map((team, i) => { const b = bean(team, { scale: 0.95 }); b.position.set((i - (n - 1) / 2) * 1.3, 0, z0); b.rotation.y = Math.PI; S.add(b); S.tag(b, team, 1.8); return { team, b, z: z0, moving: false, out: false } })
		// sneaking: everyone creeps towards the bear; the winner is never far behind
		let zzz = 0
		S.tick((dt, t) => {
			beans.forEach((x) => { if (x.out) return; if (x.moving) { x.b.position.z = Math.max(zH + 1.2, x.b.position.z - x.sp * dt); animBean(x.b, t * 0.7, 0.7, 0.6); x.b.rotation.y = Math.PI } else idleBean(x.b, t) })
			if (!awake && t > zzz) { zzz = t + 1.1; const z = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.06, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true })); z.position.set(0.6, 4.4, -7.4); S.add(z); S.anim(2, (k) => { z.position.y = 4.4 + k * 2; z.position.x = 0.6 + Math.sin(k * 6) * 0.4; z.material.opacity = 1 - k }).then(() => S.scene.remove(z)) }
		})
		let awake = false
		S.snapCam(v3(0, 6, 17), v3(0, 1, 0)); S.cam(v3(0, 6.2, 12), v3(0, 1.4, -2), 1.2)
		S.status('Sneak to the honey… shhh!'); sfx.snore()
		await S.wait(1.5)
		const sneak = (on) => beans.forEach((x) => { if (!x.out) { x.moving = on; x.sp = rand(0.6, 1.25) } })
		const wake = async (vs) => {
			sfx.alarm(); S.banner('!', '#ff4d6d'); awake = true; bear.userData.setAwake(true)
			await S.anim(0.35, (k) => { bear.userData.head.rotation.x = -0.25 * k; bear.position.y = k * 0.3 })
			// the careful ones freeze straight away, the victims a moment too late
			beans.forEach((x) => { if (!vs.includes(x)) x.moving = false })
			S.status('FREEZE!')
			await S.wait(0.45)
			vs.forEach((x) => { x.moving = false })
			await S.wait(0.4)
			if (vs.length) {
				sfx.roar(); S.shake = 0.6; S.banner(vs.length > 1 ? `${MULTI[vs.length]} GROWL!` : 'GRRR!', '#9a6235')
				vs.forEach((x) => { x.out = true; S.out(x.team); fling(S, x.b, v3(rand(-0.5, 0.5), 0, 1), { up: 9, speed: 9 }) })
			} else { S.status('Phew… nobody moved!') }
			await S.wait(1.2)
			await S.anim(0.5, (k) => { bear.userData.head.rotation.x = -0.25 * (1 - k); bear.position.y = 0.3 * (1 - k) })
			bear.userData.setAwake(false); awake = false; sfx.snore(); S.status('He’s asleep again… sneak!')
		}
		const plan = rounds(victims(order), { multi: 0.25, max: 2 })
		if (plan.length > 1) plan.splice(1 + Math.floor(rand(plan.length - 1)), 0, []) // a false alarm
		for (const group of plan) {
			sneak(true); await S.wait(rand(1.6, 2.6))
			const vs = group.map((tm) => beans.find((x) => x.team === tm))
			await wake(vs)
		}
		const win = beans.find((x) => !x.out)
		S.status(`${win.team.name} goes for the honey!`)
		const from = win.b.position.clone(); const to = v3(pot.position.x, 0, pot.position.z + 0.9)
		await S.anim(Math.max(0.8, from.distanceTo(to) / 4), (k) => { win.b.position.lerpVectors(from, to, k); win.b.rotation.y = Math.atan2(to.x - from.x, to.z - from.z); animBean(win.b, S.time, 1.3, 1) })
		pot.parent.remove(pot); win.b.userData.inner.add(pot); pot.position.set(0, 1.6, 0.3); pot.scale.setScalar(0.6)
		sfx.ding(); burst(S, win.b.position.clone().setY(2), { n: 40, colors: ['#ffd23f', '#ffb703', '#fff3b0', '#ff9f1c'] })
		S.cam(v3(win.b.position.x + 2, 3.5, win.b.position.z + 5), win.b.position.clone().setY(1), 1.5)
		await S.anim(1.2, (k) => { win.b.position.y = Math.abs(Math.sin(k * Math.PI * 3)) * 0.6; win.b.rotation.y = k * Math.PI * 2 })
	}
}
