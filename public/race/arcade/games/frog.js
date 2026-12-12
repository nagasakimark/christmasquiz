import { THREE, pick, rand, box, cyl, ball, ground, mat, sfx, v3 } from '../engine.js'
import { frog } from '../mounts.js'
import { laneRace } from '../lanerace.js'

function car (c) {
	const g = new THREE.Group(); g.add(box(1.8, 0.55, 1, c, 0, 0.45, 0, 0.15), box(1, 0.45, 0.9, '#cfefff', -0.1, 0.9, 0, 0.12))
	;[[-0.6, 0.5], [0.6, 0.5], [-0.6, -0.5], [0.6, -0.5]].forEach(([x, z]) => { const w = cyl(0.22, 0.22, 0.15, '#222', x, 0.22, z, 12); w.rotation.x = Math.PI / 2; g.add(w) })
	return g
}
export default {
	title: 'Frog Dash', emoji: '🐸',
	async run (S, teams, order) {
		const roads = [24, 48, 72, 94]
		const cars = []
		await laneRace(S, teams, order, {
			length: 108, time: 17, tagY: 1.7, keepY: true, hopHeight: 2.2,
			track: { color: '#6dcf55', stripe: '#63c44c' },
			side: '#5ec04a',
			make: (t) => frog(t),
			gait: (o, t, sp, r) => {
				const ph = (t * (1.5 + sp * 0.32) + r.i * 0.37) % 1
				if (!r.hop) { o.position.y = sp > 0.5 ? Math.sin(ph * Math.PI) * 0.9 : 0; o.userData.body.scale.set(1, ph < 0.1 && sp > 0.5 ? 0.8 : 1, 1) }
				if (sp > 0.5 && ph < 0.05 && Math.random() < 0.15) sfx.ribbit()
			},
			decorate: (S, L, W) => {
				roads.forEach((z) => {
					const road = ground(400, 5, '#4b4f5c', 0, z); road.position.y = 0.02; S.add(road)
					for (let x = -60; x < 60; x += 3) { const d = box(1.4, 0.01, 0.18, '#ffd23f', x, 0.04, z); S.deco(d) }
					for (let k = 0; k < 4; k++) { const c = car(pick(['#ff4d6d', '#4d9dff', '#ffd23f', '#b06cff', '#ff9f1c', '#ffffff'])); const dir = k % 2 ? 1 : -1; c.position.set(rand(-40, 40), 0, z + dir * 1.1); c.rotation.y = dir > 0 ? 0 : Math.PI; c.userData = { dir, v: rand(6, 10) }; S.add(c); cars.push(c) }
				})
				for (let z = -10; z < L + 40; z += 6) [-1, 1].forEach((s) => { if (roads.some((r) => Math.abs(r - z) < 4)) return; const b = ball(rand(0.6, 1.2), pick(['#3aa655', '#4cc46a', '#2e8b47'])); b.position.set(s * (W / 2 + rand(2, 12)), 0.3, z); S.deco(b) })
				S.tick((dt) => cars.forEach((c) => { c.position.x += c.userData.dir * c.userData.v * dt; if (c.position.x > 45) c.position.x = -45; if (c.position.x < -45) c.position.x = 45 }))
			},
			obstacles: roads,
			onObstacle: (r, S) => { r.hop = 1; if (Math.random() < 0.12) { sfx.horn(); S.banner(pick(['BEEP BEEP!', 'HONK!', 'CLOSE ONE!']), '#ffd23f') } else sfx.boing() },
			intro: 'Frogs on the line…', during: 'Hop hop hop!'
		})
	}
}
