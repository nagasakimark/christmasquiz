import { THREE, pick, rand, box, cyl, ball, torus, bean, animBean, idleBean, sfx, v3, puff, mat } from '../engine.js'
import { laneRace } from '../lanerace.js'

export default {
	title: 'Bean Run', emoji: '🫘',
	stage: { sky: '#ffd6f0' },
	async run (S, teams, order) {
		const spinners = []
		await laneRace(S, teams, order, {
			length: 105, time: 16, tagY: 1.65, hopHeight: 1.6,
			track: { color: '#c9b6ff', stripe: '#b9a2fb' },
			side: '#ffb3d9',
			make: (t) => bean(t, { scale: 1.15 }),
			idle: (o, t) => idleBean(o, t),
			gait: (o, t, sp) => animBean(o, t, 1.1, Math.min(1, sp / 3)),
			decorate: (S, L, W) => {
				const cols = ['#ff7eb6', '#7ee0ff', '#ffe066', '#9dff9d', '#ffb36b']
				for (let z = -10; z < L + 40; z += 4) [-1, 1].forEach((s) => { const c = cyl(0.6, 0.6, 3 + Math.sin(z) * 1.2, pick(cols), s * (W / 2 + 1.2), 1.5, z, 16); c.add(ball(0.6, '#fff', 0, 1.6 + Math.sin(z) * 0.6, 0)); S.deco(c) })
				for (let i = 0; i < 40; i++) { const l = ball(rand(0.8, 2), pick(cols), pick([-1, 1]) * rand(W / 2 + 6, 40), rand(0, 3), rand(-10, L + 40)); S.deco(l) }
			},
			obstacles: [24, 46, 68, 90],
			hurdle: (z, W) => {
				const g = new THREE.Group(); const post = cyl(0.3, 0.3, 1.2, '#ff7eb6', 0, 0.6, 0); g.add(post)
				const arm = cyl(0.18, 0.18, W - 0.4, '#ffe066', 0, 0.75, 0, 12); arm.rotation.z = Math.PI / 2
				const pivot = new THREE.Group(); pivot.position.y = 0; pivot.add(arm); g.add(pivot)
				;[-1, 1].forEach((s) => arm.add(ball(0.3, '#7ee0ff', 0, s * (W / 2 - 0.2), 0)))
				spinners.push(pivot); return g
			},
			onObstacle: (r, S) => { if (Math.random() < 0.14) { r.spin = 1; sfx.bonk(); puff(S, r.obj.position.clone().add(v3(0, 0.8, 0)), '#fff', 6, 0.3); S.banner(pick(['BONK!', 'WHAP!', 'OOF!']), r.team.color) } else { r.hop = 1; sfx.boing() } },
			onStart: () => S.tick((dt) => spinners.forEach((p, i) => { p.rotation.y += dt * (i % 2 ? 1.3 : -1.1) })),
			intro: 'Beans at the ready…', during: 'Run, beans, run!'
		})
	}
}
