// Christmas version of Pig Derby: penguins on an icy track. When a penguin speeds up it flops onto its tummy and slides.
import { laneRace } from '../lanerace.js'
import { penguin } from '../xmas.js'
import { XTHEMES, XOB, XCRASH, xdress } from '../xlanes.js'
import { v3, rand, sfx } from '../engine.js'
export default {
	title: 'Penguin Slide', emoji: '🐧', xmas: true,
	run: (S, teams, order) => laneRace(S, teams, order, {
		kind: 'penguin', length: 78, time: 18, make: penguin, theme: XTHEMES.ice, obstacles: ['drift', 'snowman', 'gifts'], ob: XOB, crash: XCRASH, dress: xdress, call: sfx.jingle,
		boost: 'が おなかで スーッ！ 🐧', intro: 'ペンギン、ならんで…', during: 'ペタペタ！ いけ いけ！', tagY: 2.9,
		// belly-slide during a speed burst
		each (r, dt) {
			const u = r.c.userData; const want = !r.place && r.stun <= 0 && !r.jump && r.mod > 1.2 ? 1 : 0
			u.slide = (u.slide || 0) + (want - (u.slide || 0)) * Math.min(1, dt * 7)
			if (r.place || r.stun > 0 || r.jump) return
			if (u.slide > 0.03) {
				u.pose = true; u.body.rotation.x = u.slide * 1.2; u.body.rotation.z = 0; u.body.position.y = u.slide * 0.25
				u.arms.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * u.slide * 1.2 }); u.legs.forEach((l) => { l.rotation.x = -u.slide * 1.3 })
				if (u.slide > 0.6 && Math.random() < 0.3) S.puff(v3(r.x + rand(-0.3, 0.3), 0.1, -r.d + 0.6), '#e6f6ff', v3(rand(-1.5, 1.5), rand(0.3, 1), 1.5), { size: 0.18, life: 0.4 })
			} else { u.pose = false; u.body.position.y = 0 }
		}
	})
}
