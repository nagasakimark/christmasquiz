// Christmas version of Rocket Launch: Sleigh Flight. The sleighs fly side by side over a snowy village at night,
// seen from just behind the pack: they swoop through giant wreath rings (a sparkly burst of speed), drop presents
// down the chimneys below, sometimes plough into a snow cloud and spin, and race through a candy-cane arch at the
// end, with the camera waiting on the far side of it. Who finishes when is planned (finishTimes); the flying shows it.
import { THREE, rand, pick, clamp, lerp, v3, sph, box, grp, plane, torus, sfx, jn, glow } from '../engine.js'
import { finishTimes } from '../lanerace.js'
import { sleigh, house, xtree, snowfall, lights, present, wreathArch, RED, GREEN, GOLD } from '../xmas.js'

const LANE = 2.7 // side-by-side gap between sleighs
const YB = 9 // cruising height
const H = 210 // length of the flight
export default {
	title: 'Sleigh Flight', emoji: '🛷', xmas: true,
	async run (S, teams, order) {
		const n = teams.length
		// up to 5 side by side; more teams fly in two rows, the upper row set half a lane over so nobody hides anybody
		const rows = n > 5 ? 2 : 1; const cols = Math.ceil(n / rows)
		const laneX = (i) => (i % cols - (cols - 1) / 2 + (Math.floor(i / cols) ? 0.5 : 0) - (rows > 1 ? 0.25 : 0)) * LANE; const laneY = (i) => YB + Math.floor(i / cols) * 2.6
		const half = ((cols - 1) / 2 + (rows > 1 ? 0.25 : 0)) * LANE
		S.sky('#060d2e', '#2a3c86', false)
		// the night sky: stars on a big dome, the moon straight ahead
		const st = []; for (let i = 0; i < 1400; i++) { const a = rand(-Math.PI, Math.PI); const e = rand(0.05, 1.3); const r = 380; st.push(Math.sin(a) * Math.cos(e) * r, Math.sin(e) * r, H / 2 + Math.cos(a) * Math.cos(e) * r) }
		const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(st, 3)); const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: 1.6, sizeAttenuation: false })); stars.frustumCulled = false; S.add(stars)
		const moon = new THREE.Mesh(new THREE.SphereGeometry(26, 32, 16), new THREE.MeshBasicMaterial({ color: '#f6f0d6' })); moon.position.set(-25, 70, H + 260); S.add(moon)
		const halo = new THREE.Mesh(new THREE.SphereGeometry(34, 24, 12), new THREE.MeshBasicMaterial({ color: '#3a4f9a', transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })); halo.position.copy(moon.position); S.add(halo)

		// the village below: snow, streets of houses with chimneys, Christmas trees, a big tree in the square
		S.add(plane(260, H + 320, '#dfe8f8', 0, 0, H / 2 + 40))
		const chimneys = []
		const addHouse = (x, z, lit) => {
			const w = rand(4.2, 6); const hh = rand(3.2, 4.6); const d = 4; const hs = house(lit ? S : null, w, hh, d); hs.position.set(x, 0, z); hs.rotation.y = Math.PI; S.deco(hs)
			const rh = d * 0.42; chimneys.push(v3(x - w * 0.28, hh + rh * 1.2 + 0.25, z + d * 0.2))
		}
		for (let z = -16; z < H + 70; z += rand(8, 11)) [-1, 1].forEach((s) => { if (Math.random() < 0.85) addHouse(s * rand(4, 8) + rand(-1, 1), z + rand(-2, 2), Math.random() < 0.3) })
		for (let z = -10; z < H + 70; z += rand(13, 18)) [-1, 1].forEach((s) => addHouse(s * rand(15, 24), z, false))
		for (let z = -16; z < H + 90; z += rand(4, 7)) [-1, 1].forEach((s) => { const t = xtree(rand(1.1, 2)); t.position.set(s * rand(10, 40), 0, z + rand(-2, 2)); S.deco(t) })
		const bigTree = xtree(4.5, S); bigTree.position.set(-16, 0, H * 0.45); S.add(bigTree)
		snowfall(S, { n: 600, w: 70, h: 30, size: 0.3 })

		// giant wreath rings to fly through, and snow clouds to avoid, at the sleighs' heights
		const ringMat = glow('#ffe58a')
		const rings = []; const clouds = []
		for (let z = 24; z < H - 20; z += rand(18, 24)) {
			const lanes = [...Array(n).keys()].sort(() => Math.random() - 0.5)
			const k = Math.max(1, Math.round(n * rand(0.3, 0.5)))
			lanes.slice(0, k).forEach((i) => {
				const g = grp(laneX(i), laneY(i) + rand(-1, 1.4), z, S.scene)
				torus(1.35, 0.32, '#1c8a4a', 0, 0, 0, g); for (let q = 0; q < 8; q++) { const a = q / 8 * Math.PI * 2; sph(0.17, q % 2 ? RED : GOLD, Math.cos(a) * 1.35, Math.sin(a) * 1.35, 0.25, g) }
				const glowRing = torus(1.35, 0.06, '#ffffff', 0, 0, -0.05, g); glowRing.material = ringMat
				const bow = grp(0, -1.4, 0.3, g); [-1, 1].forEach((s) => { const l = torus(0.3, 0.1, RED, s * 0.28, 0, 0, bow); l.rotation.z = s * 0.4 }); sph(0.15, RED, 0, 0, 0.05, bow)
				rings.push({ g, i, z, y: g.position.y, used: {} })
			})
			lanes.slice(k, k + (Math.random() < 0.6 ? 1 : 0)).forEach((i) => {
				const g = grp(laneX(i), laneY(i) + rand(-0.4, 0.6), z + rand(7, 10), S.scene); for (let q = 0; q < 6; q++) sph(rand(0.55, 0.85), '#f4f7ff', rand(-0.9, 0.9), rand(-0.3, 0.4), rand(-0.4, 0.4), g)
				clouds.push({ g, i, z: g.position.z, y: g.position.y, hit: false })
			})
		}
		S.tick((dt, t) => { rings.forEach((o) => { o.g.rotation.z = Math.sin(t * 1.5 + o.z) * 0.15 }); clouds.forEach((o) => { o.g.position.y = o.y + Math.sin(t * 1.2 + o.z) * 0.25 }) })

		// start: a row of lights on posts; finish: a giant candy-cane arch the sleighs fly through
		lights(S, [v3(-half - 3, YB - 2, -1.5), v3(half + 3, YB - 2, -1.5)], { sag: 0.6, gap: 0.5, r: 0.13 })
		const archW = half * 2 + 6; const arch = wreathArch(S, archW, YB + rows * 2.6 + 1); arch.position.set(0, 0, H); S.add(arch)
		lights(S, [v3(-archW / 2 - 0.7, YB + rows * 2.6 + 1, H + 0.4), v3(archW / 2 + 0.7, YB + rows * 2.6 + 1, H + 0.4)], { sag: 1.2, gap: 0.5, r: 0.15 })

		// the sleighs
		const T0 = 17 + rand(-1, 1); const plan = finishTimes(order, T0); const avg = H / T0
		const R = teams.map((team, i) => {
			const c = S.char(team, { make: sleigh, tagY: 2.3 }); const y = laneY(i) + Math.sin(i * 1.7) * 0.4; c.position.set(laneX(i), y, 0)
			return { c, team, i, x: laneX(i), y, z: 0, ty: y, T: plan[team.id], stun: 0, dur: 1, mod: 1, next: rand(1, 2), fx: 0, drop: rand(1.5, 3), place: 0, boost: 0, vy: 0, wob: rand(0, 6) }
		})
		const gallop = (r, now, speed) => { const u = r.c.userData; u.deerLegs.forEach((l, k) => { l.rotation.x = Math.sin(now * 14 * speed + (k < 2 ? 0 : Math.PI)) * 0.8 }); u.deer.position.y = 0.75 + Math.sin(now * 14 * speed) * 0.06 }

		// camera: low and just behind the pack, looking ahead; at the end it waits past the arch, looking back
		let finishCam = false
		const chase = (snap) => {
			const live = R.filter((r) => !r.place); const L = live.length ? live : R
			const zs = L.map((r) => r.z); const zmax = Math.max(...zs); const zmin = Math.max(Math.min(...zs), zmax - 24)
			const cy = L.reduce((a, r) => a + r.y, 0) / L.length
			if (finishCam) { S.cam(v3(half * 0.25 + 2, YB + 1.5 + rows * 1.2, H + 9 + half * 1.1), v3(0, YB + rows * 1.2 - 0.6, H - 8), 4); return }
			const back = Math.max(7.5, (half + 2.6) / 0.62) + (zmax - zmin) * 0.12
			const pos = v3(-1.5, cy + 3.2 + half * 0.12 + (zmax - zmin) * 0.1, zmin - back); const look = v3(0, cy + 0.6, zmax + 7)
			snap ? S.snapCam(pos, look) : S.cam(pos, look, 3.2)
		}
		// before the start: a look at the reindeer from the front, then swing round behind
		S.snapCam(v3(4, YB + 2.2 + (rows - 1) * 1.3, 9 + half * 1.2), v3(0, YB + (rows - 1) * 1.3, 0))
		S.tick((dt, now) => R.forEach((r) => { if (!r.launched) { r.c.userData.flame.scale.setScalar(rand(0.3, 0.5)); r.c.position.y = r.y + Math.sin(now * 2 + r.i) * 0.12; gallop(r, now, 0.35) } }))
		S.wait(1.6).then(() => { if (!R[0].launched) chase(false) })
		await S.countdown('🦌 そり、じゅんび…')
		R.forEach((r) => { r.launched = true }); sfx.jingle(); sfx.chime()
		S.status('シャンシャン！ とびたった！')

		// a present falls from a sleigh into a chimney ahead and below
		const dropPresent = (r) => {
			const c = chimneys.filter((p) => p.z > r.z + 6 && p.z < r.z + 16 && Math.abs(p.x - r.x) < 7).sort((a, b) => Math.abs(a.x - r.x) - Math.abs(b.x - r.x))[0]
			if (!c) return
			const p = present(0.45, 0.4, 0.45); const a = r.c.position.clone().add(v3(0, 0.6, -0.6)); p.position.copy(a); S.add(p); sfx.pop()
			const spin = v3(rand(2, 5), rand(2, 5), 0)
			S.anim(0.9, (k) => { p.position.set(lerp(a.x, c.x, k), lerp(a.y, c.y, k) + Math.sin(k * Math.PI) * 1.2, lerp(a.z, c.z, k)); p.rotation.set(spin.x * k, spin.y * k, 0) }).then(() => {
				S.scene.remove(p); S.puff(c.clone().add(v3(0, 0.4, 0)), '#ffffff', v3(0, 1.4, 0), { size: 0.4, life: 0.8, grow: 0.8 }); S.burst(c.clone().add(v3(0, 0.5, 0)), [RED, GOLD, '#ffffff'], 8, 2.5); sfx.ding()
			})
		}

		const t0 = S.time; let finished = 0; let lastStatus = 0
		const say = (msg, now) => { if (now - lastStatus > 1.2) { lastStatus = now; S.status(msg) } }
		await new Promise((resolve) => {
			const off = S.tick((dt, now) => {
				const t = now - t0
				for (const r of R) {
					const u = r.c.userData
					if (!r.place) {
						if ((r.next -= dt) < 0) { r.next = rand(0.7, 1.8); r.mod = rand(0.7, 1.35) }
						if (r.boost > 0) r.boost -= dt
						const mod = r.boost > 0 ? 1.5 : r.mod
						// steering: up or down to the next ring in this lane, over the next cloud, else a gentle swoop
						const ring = rings.find((o) => o.i === r.i && o.z > r.z && o.z - r.z < 16)
						const cloud = clouds.find((o) => o.i === r.i && o.z > r.z - 1 && o.z - r.z < 7)
						r.ty = ring ? ring.y : cloud ? cloud.y + 1.9 : laneY(r.i) + Math.sin(now * 0.8 + r.wob) * 0.8
						if (r.stun > 0) {
							r.stun -= dt; const k = 1 - r.stun / r.dur; r.c.rotation.z = k * Math.PI * 2; r.z += avg * 0.25 * dt
						} else {
							r.c.rotation.z = lerp(r.c.rotation.z, 0, 0.2)
							const left = Math.max(0.05, r.T - t); const need = (H - r.z) / left; const sp = clamp(need * lerp(mod, 1, clamp(1 - left / 6, 0, 1)), 0, avg * 2.6); r.z += sp * dt
							if (t >= r.T) r.z = H
							gallop(r, now, clamp(mod, 0.7, 1.6))
						}
						const ay = (r.ty - r.y) * 9 - r.vy * 4.5; r.vy += ay * dt; r.y += r.vy * dt
						r.c.rotation.x = clamp(-r.vy * 0.09, -0.35, 0.35) // nose up when climbing
						u.flame.visible = r.stun <= 0; u.flame.scale.set(1, 1, (r.boost > 0 ? 2.2 : 1) * rand(0.8, 1.3))
						// rings: a sparkly boost
						for (const o of rings) {
							if (o.i === r.i && !o.used[r.i] && r.z >= o.z) {
								o.used[r.i] = true
								if (Math.abs(r.y - o.y) < 1.4) {
									r.boost = 0.9; sfx.chime(); S.burst(v3(o.g.position.x, o.y, o.z), ['#ffe58a', '#ffffff', GOLD], 16, 4, { size: 0.16 })
									S.anim(0.4, (k) => o.g.scale.setScalar(1 + Math.sin(k * Math.PI) * 0.35))
									if (Math.random() < 0.6) say(`✨ ${jn(r.team)}が リースを くぐった！ スピードアップ！`, now)
								}
							}
						}
						// clouds: half the time the sleigh ploughs into it and spins (not right at the end)
						for (const o of clouds) {
							if (o.i === r.i && !o.hit && Math.abs(o.z - r.z) < 1) {
								o.hit = true
								if (t < r.T - 4 && Math.random() < 0.55) { r.stun = r.dur = rand(0.9, 1.2); sfx.splat(); S.banner('ボフッ！', '#ffffff'); say(`☁️ ${jn(r.team)}が ゆきぐもに つっこんだ！`, now); S.burst(o.g.position.clone(), '#ffffff', 18, 4); S.anim(0.5, (k) => o.g.scale.setScalar(1 - k * 0.7)).then(() => { o.g.visible = false }) }
							}
						}
						if ((r.drop -= dt) < 0 && r.stun <= 0) { r.drop = rand(2.2, 4); dropPresent(r) }
						if ((r.fx -= dt) < 0) { r.fx = 0.07; S.puff(v3(r.x, r.y + 0.3, r.z - 1.4), pick(['#fff3a0', '#ffffff', '#ffd23f']), v3(rand(-0.3, 0.3), rand(-0.2, 0.3), -1.5), { size: 0.12, life: 0.55, grow: 0.2 }) }
						if (r.z >= H) {
							r.z = H; finished++; r.place = finished; S.place(r.team); u.mode = 'cheer'
							S.burst(v3(r.x, r.y, H), [RED, '#ffffff', GOLD, GREEN], 18, 5); sfx.ding()
							S.status(`${finished === 1 ? '🌕' : '🏁'} ${jn(r.team)}が ${finished}いで ゴール！`); if (finished === 1) { S.confetti(v3(r.x, r.y + 1, H + 1)); S.banner(`${jn(r.team)}!`, r.team.color); sfx.jingle() }
							if (finished === n) S.wait(1.8).then(resolve)
						}
					} else {
						// over the line: sweep up and away past the camera, towards the moon
						r.z += avg * 0.8 * dt; r.y += 4 * dt; r.c.rotation.x = lerp(r.c.rotation.x, -0.35, 0.05); gallop(r, now, 0.8)
					}
					r.c.position.set(r.x + Math.sin(now * 1.3 + r.wob) * 0.2, r.y + Math.sin(now * 2.2 + r.i) * 0.08, r.z)
				}
				const lead = Math.max(...R.map((r) => r.z))
				// rings and clouds everyone has passed pop away, so they don't fill the camera
				const last = Math.min(...R.map((r) => r.z))
				for (const o of [...rings, ...clouds]) if (!o.gone && (o.g.position.z < last - 0.8 || o.g.position.z < S.camera.position.z + 10)) { o.gone = true; S.anim(0.3, (k) => o.g.scale.setScalar(Math.max(0.001, 1 - k))).then(() => { o.g.visible = false }) }
				if (!finishCam && lead > H - 26) finishCam = true
				S.board([...R].sort((a, b) => (a.place || 99) - (b.place || 99) || b.z - a.z).map((r) => ({ team: r.team })))
				chase()
				if (finished === n) off()
			})
		})
	}
}
void box
