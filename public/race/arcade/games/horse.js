import { pick, rand, box, cyl, sfx } from '../engine.js'
import { horse } from '../mounts.js'
import { laneRace, legGait } from '../lanerace.js'

export default {
	title: 'Horse Race', emoji: '🏇',
	async run (S, teams, order) {
		await laneRace(S, teams, order, {
			length: 125, time: 16, tagY: 2.9, hopHeight: 1.5,
			track: { color: '#c98b55', stripe: '#bd7f4b' },
			make: (t) => horse(t),
			gait: (o, t, sp, r) => { legGait(o, t, sp, r, 0.9); if (sp > 1) sfx.step() },
			obstacles: [28, 52, 76, 100],
			hurdle: (z, W) => {
				const g = box(W, 0.14, 0.14, '#ffffff', 0, 0.95, 0)
				g.add(box(W, 0.14, 0.14, '#ff4d6d', 0, -0.4, 0))
				for (let x = -W / 2; x <= W / 2 + 0.01; x += W / 6) g.add(cyl(0.07, 0.07, 1, '#fff', x, -0.45, 0, 6))
				return g
			},
			onObstacle: (r, S) => { if (Math.random() < 0.1) { r.spin = 0.6; sfx.bonk(); S.banner(pick(['CLONK!', 'OOPS!']), r.team.color) } else { r.hop = 1; sfx.whoosh() } },
			intro: 'The horses are at the gate…', during: 'And they’re off!'
		})
	}
}
