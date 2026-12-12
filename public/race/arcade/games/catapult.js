import { THREE, rand, pick, shuffle, v3, ball, box, cyl, cone, ground, tree, cloud, flowers, bean, animBean, idleBean, sfx, burst, puff, mat, smooth, easeOut, fence } from '../engine.js'

const FIELD = 70
function makeCatapult () {
	const g = new THREE.Group()
	g.add(box(2.6, 0.4, 1.8, '#8a5a3b', 0, 0.5, 0, 0.08))
	;[[-1, -0.8], [1, -0.8], [-1, 0.8], [1, 0.8]].forEach(([x, z]) => { const w = cyl(0.45, 0.45, 0.2, '#5b3a22', x, 0.45, z, 14); w.rotation.x = Math.PI / 2; g.add(w) })
	;[-0.7, 0.7].forEach((z) => g.add(box(0.25, 1.8, 0.25, '#a8743f', 0.2, 1.5, z)))
	const arm = new THREE.Group(); arm.position.set(0.2, 2.2, 0); g.add(arm)
	const beam = box(3.2, 0.2, 0.25, '#c98b55', -1.1, 0, 0); arm.add(beam)
	const cup = cyl(0.55, 0.35, 0.35, '#c98b55', -2.6, 0.2, 0, 14); arm.add(cup)
	g.userData.arm = arm; return g
}
export default {
	title: 'Catapult', emoji: '🏹',
	async run (S, teams, order) {
		S.add(ground(600, 300, '#8fdc6a', FIELD / 2, 0))
		const strip = ground(FIELD + 20, 6, '#a6e57f', FIELD / 2 + 5, 0); strip.position.y = 0.01; S.add(strip)
		for (let x = 10; x <= FIELD; x += 10) { const l = box(0.15, 0.02, 6, '#ffffff', x, 0.03, 0); S.add(l); const sign = box(1.2, 0.7, 0.1, '#fff', x, 1.2, -3.6); S.add(sign, cyl(0.05, 0.05, 1, '#fff', x, 0.5, -3.6, 5)); const cv = document.createElement('canvas'); cv.width = 128; cv.height = 64; const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, 128, 64); c.fillStyle = '#2a2150'; c.font = 'bold 44px Fredoka, sans-serif'; c.textAlign = 'center'; c.fillText(`${x}m`, 64, 48); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; sign.material = [mat('#fff'), mat('#fff'), mat('#fff'), mat('#fff'), new THREE.MeshLambertMaterial({ map: t }), mat('#fff')] }
		for (let i = 0; i < 40; i++) { const tr = tree(rand(1.1, 1.8)); tr.position.set(rand(-20, FIELD + 30), 0, -rand(9, 30)); S.deco(tr) }
		for (let i = 0; i < 10; i++) { const c = cloud(rand(1.5, 2.6)); c.position.set(rand(-10, FIELD + 20), rand(12, 18), rand(-30, -12)); S.deco(c) }
		const fz = fence(FIELD + 30); fz.rotation.y = Math.PI / 2; fz.position.set(FIELD / 2 + 5, 0, -4.5); S.add(fz)
		flowers(S.scene, 400, [-15, FIELD + 25], [-25, 15], 0, (x, z) => Math.abs(z) < 3.2)
		const cat = makeCatapult(); cat.position.set(0, 0, 0); cat.rotation.y = Math.PI; S.add(cat)
		const arm = cat.userData.arm
		const turns = shuffle(teams)
		const waiting = turns.map((team, i) => { const b = bean(team, { scale: 0.9 }); b.position.set(-3 - (i % 5) * 1.1, 0, 2.2 + Math.floor(i / 5) * 1.1); S.add(b); S.tag(b, team, 1.75); return { team, b } })
		S.tick((dt, t) => waiting.forEach((w) => { if (!w.busy) idleBean(w.b, t) }))
		// distances: the winner flies the farthest
		const dist = {}; let d = rand(FIELD - 8, FIELD - 2); order.forEach((tm) => { dist[tm.id] = Math.round(d * 10) / 10; d -= rand(2, 6) })
		S.snapCam(v3(2, 5, 13), v3(0, 1.5, 0)); S.status('Who can fly the farthest?'); await S.wait(1.2)
		let best = 0; const markers = []
		for (let k = 0; k < turns.length; k++) {
			const w = waiting[k]; w.busy = true
			S.status(`${w.team.name} is loading…`)
			S.cam(v3(2, 4.5, 11), v3(0, 1.8, 0), 2)
			const cupPos = new THREE.Vector3(); arm.children[1].getWorldPosition(cupPos)
			const from = w.b.position.clone()
			await S.anim(0.7, (u) => { w.b.position.lerpVectors(from, v3(cupPos.x, 0, cupPos.z + 1.2), u); animBean(w.b, S.time, 1.2, 1) })
			await S.anim(0.4, (u) => { w.b.position.set(cupPos.x, Math.sin(u * Math.PI) * 1.5 + u * (cupPos.y + 0.1), cupPos.z + 1.2 * (1 - u)) })
			// wind up, then fling!
			await S.anim(0.5, (u) => { arm.rotation.z = -0.25 * u; w.b.position.y = cupPos.y + 0.1 - u * 0.2 })
			sfx.whoosh(); sfx.boing()
			const D = dist[w.team.id]
			await S.anim(0.18, (u) => { arm.rotation.z = -0.25 + u * 1.6 })
			const start = v3(-0.5, 4, 0); const T = 1.5 + D / 50; const peak = 7 + D * 0.12
			S.anim(0.6, (u) => { arm.rotation.z = 1.35 * (1 - u) })
			await S.anim(T, (u) => {
				const x = start.x + (D - start.x) * u; const y = start.y * (1 - u) + 4 * peak * u * (1 - u)
				w.b.position.set(x, Math.max(0, y), 0); w.b.rotation.z = -u * Math.PI * 4; w.b.rotation.y = 0
				S.cam(v3(x - 3, Math.max(3.5, y * 0.75 + 2), 10), v3(x + 1.5, Math.max(1, y * 0.85), 0), 4)
			})
			w.b.rotation.set(0, 0, 0); sfx.thud(); puff(S, w.b.position.clone(), '#c9a46a', 10, 0.4); S.shake = 0.3
			const flag = new THREE.Group(); flag.add(cyl(0.04, 0.04, 1.6, '#fff', 0, 0.8, 0, 5), box(0.6, 0.4, 0.04, w.team.color, 0.3, 1.35, 0)); flag.position.set(D, 0, 1.2 + (k % 3) * 0.5); S.add(flag); markers.push(flag)
			if (D > best) { best = D; S.banner(k ? 'NEW BEST!' : `${D}m!`, w.team.color); S.status(`${w.team.name}: ${D}m — in the lead!`) } else S.status(`${w.team.name}: ${D}m`)
			S.tagOf(w.team).d.textContent = `${w.team.name} ${D}m`
			await S.anim(0.6, (u) => { w.b.position.y = Math.sin(u * Math.PI) * 0.6 })
			w.b.position.z = -1.4 - (k % 2) * 0.6
			await S.wait(0.6)
		}
		const win = waiting.find((w) => w.team === order[0])
		S.cam(v3(win.b.position.x - 1, 3.5, 7), win.b.position.clone().setY(1), 1.5)
		burst(S, win.b.position.clone().setY(2), { n: 40 })
		await S.anim(1.2, (u) => { win.b.position.y = Math.abs(Math.sin(u * Math.PI * 3)) * 0.7 })
	}
}
