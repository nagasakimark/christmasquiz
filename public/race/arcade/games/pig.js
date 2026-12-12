import { pick, rand, box, sfx } from '../engine.js'
import { pig } from '../mounts.js'
import { laneRace, legGait } from '../lanerace.js'

export default {
	title: 'Pig Derby', emoji: '🐷',
	async run (S, teams, order) {
		let oink = 0
		await laneRace(S, teams, order, {
			length: 105, time: 17,
			track: { color: '#d98a4e', stripe: '#cf7f43' },
			make: (t) => pig(t),
			gait: (o, t, sp, r) => { legGait(o, t, sp, r, 1.3); if (sp > 1 && t > oink) { oink = t + rand(1.5, 3); sfx.oink() } },
			obstacles: [30, 58, 84],
			hurdle: (z, W) => { const g = box(W, 0.12, 0.12, '#ffffff', 0, 0.6, 0); g.add(box(0.12, 0.6, 0.12, '#ff4d6d', -W / 2, -0.3, 0), box(0.12, 0.6, 0.12, '#ff4d6d', W / 2, -0.3, 0)); return g },
			onObstacle: (r, S) => { if (Math.random() < 0.12) { r.spin = 1; sfx.bonk(); S.banner(pick(['OOPS!', 'BONK!', 'WHOOPS!']), r.team.color) } else { r.hop = 1; sfx.hop() } },
			intro: 'Saddle up, piggies…', during: 'Oink oink! Run, piggies!'
		})
	}
}
