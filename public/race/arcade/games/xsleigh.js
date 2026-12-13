// Christmas version of Rocket Launch: Sleigh Flight. Sleighs pulled by reindeer fly side-on across the night sky,
// one team at each height, over a snowy village, dodging snow clouds, to the finish gate in front of the moon.
import { THREE, rand, pick, clamp, lerp, v3, sph, box, cyl, grp, plane, sfx, jn } from '../engine.js'
import { finishTimes } from '../lanerace.js'
import { sleigh, house, xtree, snowfall, lights, canePost, RED, GOLD } from '../xmas.js'

const GAP = 2.3 // height between the teams' flying lanes
export default {
	title: 'Sleigh Flight', emoji: '🛷', xmas: true,
	async run (S, teams, order) {
		const n = teams.length; const H = 90; const Y0 = 7
		const laneY = (i) => Y0 + i * GAP; const top = laneY(n - 1)
		S.sky('#081238', '#2c3f8c', false)
		// stars
		const st = []; for (let i = 0; i < 900; i++) st.push(rand(-40, H + 60), rand(-2, top + 40), rand(-70, -25))
		const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(st, 3)); S.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: 0.3 })))
		// the snowy village below: ground, houses with lights, trees
		S.add(plane(400, 120, '#dfe9f7', H / 2, 0, -20))
		for (let x = -18; x < H + 30; x += rand(7, 10)) { const h = house(S, rand(4.5, 6.5), rand(3.5, 5), 4); h.position.set(x, 0, -8 - rand(0, 6)); S.deco(h) }
		for (let x = -14; x < H + 30; x += rand(6, 11)) { const t = xtree(rand(1.4, 2.2)); t.position.set(x, 0, -4 - rand(0, 3)); S.deco(t) }
		// the moon and a big Christmas star
		const moon = sph(12, '#f3efdf', H + 22, top + 8, -40); moon.material = new THREE.MeshBasicMaterial({ color: '#f3efdf' }); S.add(moon)
		const starG = grp(H * 0.45, top + 12, -35, S.scene); const sh = new THREE.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 1.8 : 4.2; const a = k / 10 * Math.PI * 2 + Math.PI / 2; sh[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r) }
		const bigStar = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.5, bevelEnabled: false }), new THREE.MeshBasicMaterial({ color: '#ffe58a' })); starG.add(bigStar); S.tick((dt, t) => { bigStar.rotation.z = Math.sin(t * 0.6) * 0.12 })
		snowfall(S, { n: 500, w: 60, h: 40 })
		// start: a candy-cane post with lights; finish: a tall gate of candy canes and lights, with a ribbon in every lane
		const sp = canePost(top + 3, 0.25); sp.position.set(-3, 0, -1.2); S.deco(sp)
		;[0, 1].forEach((k) => { const p = canePost(top + 4, 0.35); p.position.set(H + 1, 0, k ? 1.4 : -1.4); S.deco(p) })
		lights(S, [v3(H + 1, 1, 1.5), v3(H + 1, top + 3.5, 1.5)], { sag: 0, gap: 0.5, r: 0.14, wire: false })
		const ribbons = teams.map((_, i) => { const r = box(0.15, GAP * 0.8, 0.15, RED, H + 1, laneY(i), 0); S.add(r); [-0.3, 0, 0.3].forEach((e) => box(0.17, GAP * 0.1, 0.17, '#ffffff', 0, e * GAP, 0, r)); return r })
		// snow clouds drifting up and down across the lanes
		const clouds = []; for (let k = 0; k < Math.round(H / 8); k++) { const x = 12 + k * 7.5 + rand(-1.5, 1.5); const g = grp(x, rand(Y0, top), 0.2, S.scene); for (let q = 0; q < 4; q++) sph(rand(0.4, 0.6), '#ffffff', rand(-0.5, 0.5), rand(-0.25, 0.25), (q - 1.5) * 0.3, g); clouds.push({ g, x, v: rand(0.8, 1.8) * pick([-1, 1]) }) }
		S.tick((dt, t) => clouds.forEach((o) => { o.g.position.y += o.v * dt; if (o.g.position.y > top + 1 || o.g.position.y < Y0 - 1) o.v *= -1; o.g.rotation.x = Math.sin(t + o.x) * 0.15 }))

		const T0 = 17 + rand(-1, 1); const plan = finishTimes(order, T0); const avg = H / T0
		const R = teams.map((team, i) => { const c = S.char(team, { make: sleigh, tagY: 2.2 }); c.rotation.y = Math.PI / 2; c.position.set(0, laneY(i), 0); return { c, team, i, x: 0, y: laneY(i), T: plan[team.id], stun: 0, dur: 1, mod: 1, next: rand(1, 2), fx: 0, place: 0, hit: {}, dodge: 0, dy: 1 } })
		const fitCam = (snap) => { const live = R.filter((r) => !r.place); const xs = (live.length ? live : R).map((r) => r.x); const hi = Math.max(...xs); const lo = Math.max(Math.min(...xs), hi - 30); S.fit([v3(lo - 3.5, Y0 - 2, 0), v3(hi + 6, top + 2.5, 0)], { pitch: 0.05, pad: 1.05, min: 16, snap, rate: 3 }) }
		fitCam(true)
		const gallop = (r, now, speed) => { const u = r.c.userData; u.deerLegs.forEach((l, k) => { l.rotation.x = Math.sin(now * 14 * speed + (k < 2 ? 0 : Math.PI)) * 0.8 }); u.deer.position.y = 0.75 + Math.sin(now * 14 * speed) * 0.06 }
		S.tick((dt, now) => R.forEach((r) => { if (!r.launched) { r.c.userData.flame.scale.setScalar(rand(0.3, 0.5)); r.c.position.y = r.y + Math.sin(now * 2 + r.i) * 0.12; gallop(r, now, 0.3) } }))
		await S.countdown('🦌 そり、じゅんび…')
		R.forEach((r) => { r.launched = true }); sfx.jingle(); sfx.chime()
		S.status('シャンシャン！ とびたった！')
		const t0 = S.time; let finished = 0
		await new Promise((resolve) => {
			const off = S.tick((dt, now) => {
				const t = now - t0
				for (const r of R) {
					const u = r.c.userData
					if (!r.place) {
						if ((r.next -= dt) < 0) { r.next = rand(0.7, 2); r.mod = rand(0.6, 1.45); if (r.mod > 1.38 && t < r.T - 3) S.status(`${jn(r.team)}が トナカイ パワー！ ✨`) }
						if (r.stun > 0) { r.stun -= dt; const k = 1 - r.stun / r.dur; r.c.rotation.x = k * Math.PI * 2; r.x = Math.max(0, r.x - (r.stun > r.dur * 0.6 ? 3 * dt : 0)) }
						else {
							r.c.rotation.x = 0
							const left = Math.max(0.05, r.T - t); const need = (H - r.x) / left; const sp2 = clamp(need * lerp(r.mod, 1, clamp(1 - left / 6, 0, 1)), 0, avg * 2.6); r.x += sp2 * dt
							if (t >= r.T) r.x = H
							for (const o of clouds) { const id = clouds.indexOf(o); if (!r.hit[id] && Math.abs(o.g.position.x - (r.x + 1.2)) < 1 && Math.abs(o.g.position.y - r.y) < 1.1) { r.hit[id] = true; if (t < r.T - 4 && Math.random() < 0.5) { r.stun = r.dur = rand(0.9, 1.3); sfx.splat(); S.banner('ボフッ！', '#ffffff'); S.status(`${jn(r.team)}が ゆきぐもに つっこんだ！ ☁️`); S.burst(o.g.position.clone(), '#ffffff', 16, 4) } else { r.dodge = 0.5; r.dy = Math.sign(r.y - o.g.position.y) || 1 } } }
							u.flame.scale.set(1, 1, rand(0.8, 1.4) * r.mod)
							gallop(r, now, clamp(r.mod, 0.7, 1.5))
						}
						u.flame.visible = r.stun <= 0
						if ((r.fx -= dt) < 0) { r.fx = 0.1; S.puff(v3(r.x - 1.6, r.c.position.y + 0.3, -0.2), pick(['#fff3a0', '#ffffff', '#ffd23f']), v3(-1.5, rand(-0.3, 0.3), 0), { size: 0.13, life: 0.7, grow: 0.3 }) }
						if (r.x >= H) {
							r.x = H; finished++; r.place = finished; S.place(r.team); u.flame.visible = false; u.mode = 'cheer'
							const rb = ribbons[r.i]; S.burst(v3(H + 1, r.y, 0), [RED, '#ffffff', GOLD], 14, 5); S.anim(0.5, (k) => { rb.position.x = H + 1 + k * 3; rb.rotation.z = k * 2.5 }).then(() => { rb.visible = false })
							S.status(`${finished === 1 ? '🌕' : '🏁'} ${jn(r.team)}が ${finished}いで ゴール！`); if (finished === 1) { S.confetti(v3(H + 2, r.y + 1, 0)); S.banner(`${jn(r.team)}!`, r.team.color) }
							if (finished === n) S.wait(1.4).then(resolve)
						}
					} else gallop(r, now, 0.3)
					const dodge = r.dodge > 0 ? Math.sin((0.5 - (r.dodge -= dt)) / 0.5 * Math.PI) * r.dy * 0.9 : 0
					r.c.position.x = r.x + (r.place ? 1.5 + Math.sin(now * 2 + r.i) * 0.2 : 0)
					r.c.position.y = r.y + dodge + Math.sin(now * 2.2 + r.i) * 0.15
				}
				S.board([...R].sort((a, b) => (a.place || 99) - (b.place || 99) || b.x - a.x).map((r) => ({ team: r.team })))
				fitCam()
				if (finished === n) off()
			})
		})
	}
}
void cyl
