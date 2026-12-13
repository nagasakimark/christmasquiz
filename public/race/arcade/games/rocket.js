// Rocket Launch: race straight up to the moon, dodging asteroids.
import { THREE, rand, pick, clamp, lerp, v3, sph, box, cyl, torus, grp, plane, rock, sfx, ordinal, PAL, canvasTex, texMat, jn } from '../engine.js'
import { rocket } from '../mounts.js'
import { finishTimes, LANE } from '../lanerace.js'

export default {
	title: 'Rocket Launch', emoji: '🚀',
	async run (S, teams, order) {
		const n = teams.length; const H = 70; const W = Math.max(n * LANE + 1.5, 10); const laneX = (i) => (i - (n - 1) / 2) * LANE
		S.sky('#04021a', '#2b1d6e', false)
		S.add(plane(70, 40, '#3fbf5f', 0, -2, 0)); S.deco(box(W + 5, 2, 7, '#8b93ad', 0, -1, 0, null, 0.3))
		;[-1, 1].forEach((s) => { const x = s * (W / 2 + 4); for (let y = 0; y < 14; y += 2) { S.deco(box(2, 0.25, 2, '#ff4d6d', x, y - 1, -2)); [-0.9, 0.9].forEach((dx) => S.deco(box(0.2, 2, 0.2, '#d94a6b', x + dx, y, -2))) } })
		const stars = []; for (let i = 0; i < 700; i++) stars.push(rand(-90, 90), rand(-5, H + 80), rand(-80, -25))
		const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(stars, 3)); S.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: 0.35 })))
		const p1 = grp(-W / 2 - 9, H * 0.42, -18, S.scene); sph(5, '#ffa36b', 0, 0, 0, p1); torus(8, 0.55, '#ffe08a', 0, 0, 0, p1).rotation.x = 1.25
		const p2 = grp(W / 2 + 11, H * 0.7, -22, S.scene)
		// a little Earth: painted oceans, land and clouds on one smooth ball
		const earthTex = canvasTex(512, 256, (x, w, h) => {
			const sea = x.createLinearGradient(0, 0, 0, h); sea.addColorStop(0, '#5ec8ff'); sea.addColorStop(0.5, '#2f7fe0'); sea.addColorStop(1, '#5ec8ff'); x.fillStyle = sea; x.fillRect(0, 0, w, h)
			const blob = (cx, cy, r, col) => { x.fillStyle = col; x.beginPath(); for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI * 2; const rr = r * (0.75 + 0.25 * Math.sin(a * 3 + cx) + 0.12 * Math.cos(a * 5 + cy)); x.lineTo(cx + Math.cos(a) * rr * 1.3, cy + Math.sin(a) * rr) } x.fill() }
			;[[90, 90, 40], [130, 150, 28], [250, 80, 46], [280, 150, 36], [390, 110, 34], [430, 170, 22], [200, 200, 18]].forEach(([cx, cy, r]) => { blob(cx, cy, r, '#3fbf5a'); blob(cx + 6, cy - 4, r * 0.55, '#7ad957') })
			x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, 16); x.fillRect(0, h - 16, w, 16)
			x.globalAlpha = 0.75; for (let i = 0; i < 14; i++) { const cx = (i * 97) % w; const cy = 40 + ((i * 53) % 170); x.beginPath(); x.ellipse(cx, cy, 34, 8, 0, 0, Math.PI * 2); x.fill() }
		})
		const earth = new THREE.Mesh(new THREE.SphereGeometry(4, 40, 24), texMat(earthTex, { roughness: 0.6 })); earth.rotation.z = 0.35; p2.add(earth)
		const glowE = sph(4.35, '#9fdcff', 0, 0, 0, p2); glowE.material = new THREE.MeshBasicMaterial({ color: '#9fdcff', transparent: true, opacity: 0.25, side: THREE.BackSide })
		S.tick((dt) => { earth.rotation.y += dt * 0.15 })
		const moon = sph(11, '#e9e6d8', 0, H + 15, -14); S.add(moon); for (let i = 0; i < 12; i++) sph(rand(0.6, 1.8), '#cfcabb', rand(-7, 7), H + 15 + rand(-7, 7), -4.5)
		// finish ribbons, one per lane
		const ribbons = teams.map((_, i) => { const r = box(LANE * 0.92, 0.3, 0.15, '#ff3355', laneX(i), H + 1.6, 0); S.add(r); [-0.3, 0.3].forEach((e) => box(LANE * 0.18, 0.31, 0.17, '#ffffff', e * LANE, 0, 0, r)); return r })
		;[-1, 1].forEach((s) => { S.deco(cyl(0.35, 0.35, 5, '#ffd23f', s * (W / 2 + 0.5), H + 1.5, 0), sph(0.7, '#ffffff', s * (W / 2 + 0.5), H + 4.3, 0)) })
		// asteroids drifting across the lanes
		const ast = []; for (let k = 0; k < Math.round(H / 7); k++) { const y = 10 + k * 6.5 + rand(-1.5, 1.5); const a = rock(rand(0.6, 0.9), '#8d8577'); a.position.set(rand(-W / 2, W / 2), y, 0); S.add(a); ast.push({ a, y, v: rand(0.8, 2) * pick([-1, 1]) }) }
		S.tick((dt) => ast.forEach((o) => { o.a.position.x += o.v * dt; o.a.rotation.x += dt; o.a.rotation.y += dt * 0.7; if (Math.abs(o.a.position.x) > W / 2) o.v *= -1 }))

		const T0 = 16 + rand(-1, 1); const plan = finishTimes(order, T0); const avg = H / T0
		const R = teams.map((team, i) => { const c = S.char(team, { make: rocket, tagY: 2.7 }); c.position.set(laneX(i), 0, 0); return { c, team, i, x: laneX(i), y: 0, T: plan[team.id], stun: 0, dur: 1, mod: 1, next: rand(1, 2), fx: 0, place: 0, hit: {} } })
		const fitCam = (snap) => { const live = R.filter((r) => !r.place); const ys = (live.length ? live : R).map((r) => r.y); const lo = Math.max(Math.min(...ys), Math.max(...ys) - 26); const hi = Math.max(...ys); const pts = [v3(-W / 2 - 0.6, lo - 2.5, 0), v3(W / 2 + 0.6, hi + 5.5, 0)]; S.fit(pts, { pitch: 0.06, pad: 1.05, min: 16, snap, rate: 3 }) }
		fitCam(true)
		S.tick(() => R.forEach((r) => { if (!r.launched) r.c.userData.flame.scale.setScalar(rand(0.2, 0.5)) }))
		await S.countdown('はっしゃ じゅんび…')
		R.forEach((r) => { r.launched = true }); sfx.rocket(); S.shake = 0.6; for (let i = 0; i < 16; i++) S.puff(v3(rand(-W / 2, W / 2), 0.3, rand(-1, 1)), '#dcdcf0', v3(rand(-3, 3), rand(0.5, 2), rand(0, 2)), { size: 0.6, life: 1.4, grow: 1.5 })
		S.status('はっしゃ！')
		const t0 = S.time; let finished = 0
		await new Promise((resolve) => {
			const off = S.tick((dt, now) => {
				const t = now - t0
				for (const r of R) {
					const u = r.c.userData
					if (!r.place) {
						if ((r.next -= dt) < 0) { r.next = rand(0.7, 2); r.mod = rand(0.6, 1.45); if (r.mod > 1.38 && t < r.T - 3) S.status(`${jn(r.team)}が ブースター！ 🔥`) }
						if (r.stun > 0) { r.stun -= dt; const k = 1 - r.stun / r.dur; r.c.rotation.z = k * Math.PI * 4; r.y = Math.max(0, r.y - (r.stun > r.dur * 0.6 ? 4 * dt : 0)) }
						else {
							r.c.rotation.z = 0
							const left = Math.max(0.05, r.T - t); const need = (H - r.y) / left; const sp = clamp(need * lerp(r.mod, 1, clamp(1 - left / 6, 0, 1)), 0, avg * 2.6); r.y += sp * dt
							if (t >= r.T) r.y = H
							for (const o of ast) { const id = ast.indexOf(o); if (!r.hit[id] && Math.abs(o.a.position.y - (r.y + 1)) < 1 && Math.abs(o.a.position.x - r.x) < 1.1) { r.hit[id] = true; if (t < r.T - 4 && Math.random() < 0.5) { r.stun = r.dur = rand(0.9, 1.3); sfx.crack(); S.banner('ドカーン！', '#9aa3b5'); S.status(`${jn(r.team)}が いんせきに ぶつかった！ ☄️`); S.burst(o.a.position.clone(), '#9aa3b5', 14, 4) } else { r.dodge = 0.5; r.dx = Math.sign(r.x - o.a.position.x) || 1 } } }
							u.flame.scale.set(1, rand(0.8, 1.4) * r.mod, 1)
						}
						if (r.dodge > 0) { r.dodge -= dt; r.c.position.x = r.x + Math.sin((0.5 - r.dodge) / 0.5 * Math.PI) * r.dx * 0.9 } else r.c.position.x = r.x
						u.flame.visible = r.stun <= 0
						if ((r.fx -= dt) < 0) { r.fx = 0.12; S.puff(v3(r.c.position.x + rand(-0.4, 0.4), r.y - 1.4, -0.2), '#dcdcf0', v3(rand(-0.6, 0.6), -2, 0), { size: 0.22, life: 0.7, grow: 0.6 }) }
						if (r.y >= H) {
							r.y = H; finished++; r.place = finished; S.place(r.team); u.flame.visible = false; u.mode = 'cheer'
							const rb = ribbons[r.i]; S.burst(v3(rb.position.x, H + 1.6, 0), '#ff3355', 14, 5); S.anim(0.5, (k) => { rb.position.y = H + 1.6 - k * 5; rb.rotation.z = k * 2.5 }).then(() => { rb.visible = false })
							S.status(`${finished === 1 ? '🌕' : '🏁'} ${jn(r.team)}が ${finished}いで つきに ついた！`); if (finished === 1) { S.confetti(v3(r.x, H + 2, 0)); S.banner(`${jn(r.team)}!`, r.team.color) }
							if (finished === n) S.wait(1.4).then(resolve)
						}
					}
					r.c.position.y = r.y + (r.place ? Math.sin(now * 3 + r.i) * 0.2 : 0)
				}
				S.board([...R].sort((a, b) => (a.place || 99) - (b.place || 99) || b.y - a.y).map((r) => ({ team: r.team })))
				fitCam()
				if (finished === n) off()
			})
		})
	}
}
