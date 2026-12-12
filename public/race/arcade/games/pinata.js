import { THREE, rand, pick, shuffle, v3, ball, box, cyl, cone, ground, tree, cloud, flowers, bean, animBean, idleBean, sfx, burst, puff, mat, smooth, bunting } from '../engine.js'

function makePinata () {
	const g = new THREE.Group(); const cols = ['#ff5d8f', '#ffd23f', '#3ddc97', '#4d9dff', '#b06cff', '#ff9f1c']
	for (let i = 0; i < 9; i++) { const r = cyl(0.62, 0.62, 0.22, cols[i % cols.length], 0, 0, -1 + i * 0.24, 16); r.rotation.x = Math.PI / 2; g.add(r) }
	const neck = new THREE.Group(); neck.position.set(0, 0.3, 1.1); g.add(neck)
	for (let i = 0; i < 5; i++) neck.add(cyl(0.38, 0.38, 0.2, cols[(i + 2) % cols.length], 0, i * 0.2, 0, 14))
	const head = ball(0.55, '#fff', 0, 1.3, 0.2); neck.add(head); neck.add(ball(0.08, '#222', -0.2, 1.4, 0.65), ball(0.08, '#222', 0.2, 1.4, 0.65), cone(0.14, 0.45, '#ffd23f', -0.28, 1.85, 0.1, 6), cone(0.14, 0.45, '#ffd23f', 0.28, 1.85, 0.1, 6))
	;[[-0.35, 0.7], [0.35, 0.7], [-0.35, -0.7], [0.35, -0.7]].forEach(([x, z]) => g.add(cyl(0.16, 0.16, 0.9, cols[(Math.abs(x * 10) + z * 10) % 6 | 0], x, -0.9, z, 10)))
	g.rotation.y = Math.PI / 2
	return g
}
export default {
	title: 'Piñata', emoji: '🪅',
	stage: { sky: '#bfe8ff' },
	async run (S, teams, order) {
		const n = teams.length
		S.add(ground(300, 300, '#8fdc6a'))
		const yard = new THREE.Mesh(new THREE.CircleGeometry(7, 40), mat('#f3dba8')); yard.rotation.x = -Math.PI / 2; yard.position.y = 0.02; S.add(yard)
		for (let i = 0; i < 26; i++) { const t = tree(rand(1, 1.6)); let x, z; do { x = rand(-40, 40); z = rand(-40, 6) } while (x * x + z * z < 196); t.position.set(x, 0, z); S.deco(t) }
		flowers(S.scene, 250, [-25, 25], [-25, 10], 0, (x, z) => x * x + z * z < 50)
		;[-1, 1].forEach((s) => S.add(cyl(0.25, 0.3, 7, '#ff7eb6', s * 5, 3.5, -1, 12)))
		const bar = cyl(0.12, 0.12, 10.5, '#ff7eb6', 0, 7, -1, 8); bar.rotation.z = Math.PI / 2; S.add(bar)
		const b1 = bunting(10); b1.position.set(0, 6.8, -1.05); S.add(b1)
		const swing = new THREE.Group(); swing.position.set(0, 7, -1); S.add(swing)
		const rope = cyl(0.03, 0.03, 2.6, '#f4e6c8', 0, -1.3, 0, 5); swing.add(rope)
		const pin = makePinata(); pin.position.y = -3.4; swing.add(pin)
		let sway = 0; let swayV = 0
		S.tick((dt) => { swayV += (-sway * 14 - swayV * 1.2) * dt; sway += swayV * dt; swing.rotation.z = sway; swing.rotation.x = sway * 0.3 })
		// the line of hitters waiting at the side
		const turns = shuffle(teams)
		const queue = turns.map((team, i) => { const b = bean(team, { scale: 0.9 }); b.position.set(-5.2 - (i % 2) * 1.1, 0, 2.2 - i * 0.75); b.rotation.y = Math.PI / 2; S.add(b); S.tag(b, team, 1.75); return { team, b } })
		S.tick((dt, t) => queue.forEach((q) => { if (!q.busy) idleBean(q.b, t) }))
		// scores: the winner hits hardest
		const score = {}; let top = Math.floor(rand(88, 99)); order.forEach((tm) => { score[tm.id] = top; top -= Math.floor(rand(2, 9)) })
		S.snapCam(v3(0, 6, 16), v3(0, 3, 0)); S.cam(v3(0, 4.2, 10), v3(0, 3, 0), 1.2)
		S.status('Hardest hit wins the candy!'); await S.wait(1.2)
		const bat = new THREE.Group(); bat.add(cyl(0.07, 0.12, 1.4, '#c98b55', 0, 0.7, 0, 8))
		let best = null
		for (let k = 0; k < turns.length; k++) {
			const q = queue[k]; q.busy = true
			S.status(`${q.team.name} steps up…`)
			const from = q.b.position.clone(); const to = v3(-1.3, 0, 0.2)
			await S.anim(0.7, (u) => { q.b.position.lerpVectors(from, to, u); animBean(q.b, S.time, 1.2, 1) })
			q.b.rotation.y = Math.PI / 2; q.b.userData.inner.add(bat); bat.position.set(0.45, 0.7, 0.1); bat.rotation.set(0, 0, 1.2)
			await S.anim(0.35, (u) => { bat.rotation.z = 1.2 + u * 0.9 })
			await S.anim(0.12, (u) => { bat.rotation.z = 2.1 - u * 3 })
			const sc = score[q.team.id]; const pow = sc / 100
			sfx.thud(); sfx.bonk(); swayV += 3 + pow * 5; S.shake = 0.2 + pow * 0.4
			burst(S, v3(0, 3.6, 0), { n: 10 + Math.round(pow * 15), speed: 3, up: 3 })
			const lbl = S.tag(pin, { ...q.team, name: `${sc}` }, 1.2); lbl.d.classList.add('score')
			S.banner(`${sc}!`, q.team.color)
			const isBest = !best || sc > best.sc
			if (isBest) { best = { q, sc }; S.status(`${q.team.name} takes the lead with ${sc}!`) } else S.status(`${q.team.name} hits ${sc}`)
			q.score = sc; q.b.userData.team = q.team
			const qt = S.tagOf(q.team); qt.d.textContent = `${q.team.name} ${sc}`
			await S.wait(0.9); lbl.d.remove(); S.tags = S.tags.filter((t) => t !== lbl)
			q.b.userData.inner.remove(bat)
			const back = v3(4.3 + (k % 3) * 1.1, 0, 1.8 - Math.floor(k / 3) * 1.3)
			const f2 = q.b.position.clone()
			S.anim(0.8, (u) => { q.b.position.lerpVectors(f2, back, u); animBean(q.b, S.time, 1.2, 1) }).then(() => { q.b.rotation.y = -Math.PI / 2; q.busy = false })
		}
		// the piñata bursts for the champion
		await S.wait(0.8)
		const win = queue.find((q) => q.team === order[0])
		S.banner('CANDY!', '#ff5d8f'); sfx.crack(); sfx.cheer(); puff(S, v3(0, 3.6, 0), '#ffffff', 10, 0.5)
		pin.visible = false; burst(S, v3(0, 3.6, 0), { n: 80, speed: 7, up: 7, size: 2, colors: ['#ff5d8f', '#ffd23f', '#3ddc97', '#4d9dff', '#b06cff', '#ffffff'] })
		const wf = win.b.position.clone()
		S.cam(v3(0, 3.5, 7), v3(0, 1.5, 0), 1.5)
		await S.anim(0.8, (u) => { win.b.position.lerpVectors(wf, v3(0, 0, 0.5), u); animBean(win.b, S.time, 1.2, 1) })
		win.b.rotation.y = 0
		await S.anim(1, (u) => { win.b.position.y = Math.abs(Math.sin(u * Math.PI * 3)) * 0.7 })
	}
}
