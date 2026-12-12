import { THREE, pick, rand, box, cyl, cone, ball, ground, rock, tree, bush, mat, sfx, puff, v3, stripeTexture } from '../engine.js'
import { duck } from '../mounts.js'
import { laneRace } from '../lanerace.js'

function croc () {
	const g = new THREE.Group(); const c = '#3f9b4c'
	const b = ball(1, c, 0, 0.15, 0); b.scale.set(0.45, 0.25, 1.2); g.add(b)
	const jaw = box(0.5, 0.18, 0.9, c, 0, 0.25, 1.3, 0.08); g.add(jaw)
	;[-1, 1].forEach((s) => g.add(ball(0.13, c, s * 0.16, 0.45, 0.65), ball(0.08, '#fff', s * 0.16, 0.5, 0.72), ball(0.04, '#222', s * 0.16, 0.52, 0.78)))
	for (let i = 0; i < 4; i++) g.add(cone(0.05, 0.1, '#fff', -0.2 + i * 0.13, 0.15, 1.65, 4))
	g.userData.jaw = jaw; return g
}
export default {
	title: 'Duck River', emoji: '🦆',
	stage: { sky: '#a8e4ff' },
	async run (S, teams, order) {
		let q = 0
		const crocs = []
		await laneRace(S, teams, order, {
			length: 110, time: 18, tagY: 2.3, keepY: true, hopHeight: 1.2,
			track: { color: '#3fa9f5', stripe: '#52b6fa' },
			side: '#6fcf5d',
			make: (t) => duck(t),
			idle: (o, t, r) => { o.position.y = Math.sin(t * 2 + r.i) * 0.06 },
			gait: (o, t, sp, r) => {
				const u = o.userData; u.body.rotation.z = Math.sin(t * 5 + r.i) * 0.12; u.body.rotation.x = -0.08 - Math.min(0.15, sp * 0.02)
				if (!r.hop) o.position.y = Math.sin(t * 4 + r.i) * 0.08
				if (sp > 1 && t > q) { q = t + rand(1.2, 2.5); sfx.quack() }
			},
			decorate: (S, L, W) => {
				;[-1, 1].forEach((s) => {
					S.add(box(2, 0.6, L + 80, '#d9c08a', s * (W / 2 + 1), 0.1, L / 2 + 10))
					for (let z = -10; z < L + 40; z += 5) {
						const tr = Math.random() < 0.5 ? tree(rand(0.9, 1.4)) : bush(rand(0.8, 1.3)); tr.position.set(s * (W / 2 + rand(3.5, 14)), 0, z + rand(-2, 2)); S.deco(tr)
						if (Math.random() < 0.5) { const reed = cyl(0.04, 0.04, rand(1, 1.8), '#5b8f3a', s * (W / 2 + 0.3 + rand(0.5)), 0.6, z, 4); reed.add(ball(0.08, '#7a4b2a', 0, 0.8, 0)); S.deco(reed) }
					}
				})
				// rocks dotted on the water edges
				for (let z = 8; z < L; z += 9) { const r = rock(rand(0.4, 0.8)); r.position.set(pick([-1, 1]) * (W / 2 - 0.2), 0.1, z); S.deco(r) }
			},
			obstacles: [26, 50, 74, 96],
			hurdle: (z, W) => {
				if (z === 50 || z === 96) { const g = new THREE.Group(); for (let x = -W / 2 + 2; x < W / 2; x += 4.5) { const c = croc(); c.position.set(x, 0, 0); c.rotation.y = Math.PI / 2 * (x > 0 ? -1 : 1); g.add(c); crocs.push(c) } return g }
				const log = cyl(0.35, 0.35, W, '#8a5a3b', 0, 0.15, 0, 12); log.rotation.z = Math.PI / 2; [-1, 1].forEach((s) => { const e = cyl(0.3, 0.3, 0.02, '#d9b38c', s * W / 2, 0, 0, 12); e.rotation.z = Math.PI / 2; log.add(e) }); log.rotation.x = 0; return log
			},
			onObstacle: (r, S, ob) => {
				if (ob.z === 50 || ob.z === 96) {
					if (Math.random() < 0.18) { r.spin = 0.8; sfx.crack(); puff(S, r.obj.position.clone().add(v3(0, 0.5, 0)), '#bfe6ff', 8, 0.35); S.banner(pick(['SNAP!', 'CHOMP!']), '#3f9b4c') } else { r.hop = 1; sfx.splash() }
				} else { r.hop = 1; sfx.hop() }
			},
			intro: 'Ducks in a row…', during: 'Paddle, paddle, paddle!'
		})
		void crocs
	}
}
