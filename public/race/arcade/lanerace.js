// A straight race in lanes towards the camera. Used by the pig, horse, duck, frog and bean races.
import { THREE, rand, pick, clamp, lerp, v3, box, cyl, ground, bunting, finishLine, finishArch, tree, cloud, fence, flowers, animBean, idleBean, sfx, burst, puff, stripeTexture, mat } from './engine.js'

export const LANE = 1.75
// finish times in the planned order, with small, uneven gaps; sometimes a photo finish
export function finishTimes (order, T0) { const out = {}; let t = T0; order.forEach((tm, k) => { out[tm.id] = t; t += k === 0 && Math.random() < 0.35 ? rand(0.08, 0.2) : rand(0.25, 0.85) }); return out }
export function laneX (i, n) { return (i - (n - 1) / 2) * LANE }

// progress 0..1 of a racer at time u (0..1 of their own finish time): moves forward always, but surges and fades
export function curve (k, ph, amp) { return (u) => clamp(u + amp * Math.sin(Math.PI * u) * Math.sin(2 * Math.PI * k * u + ph), 0, 1) }

// opts: length, make(team,i) -> object, gait(obj, t, speed, racer), track:{color, stripe}, side, decorate(S, L, W), obstacles:[z], hurdle(z, W) -> object, onObstacle(racer, S)
export async function laneRace (S, teams, order, opts) {
	const n = teams.length; const L = opts.length || 110; const W = n * LANE + 1.2
	const T0 = (opts.time || 17) + rand(-1, 1)
	const finishT = finishTimes(order, T0)

	// ----- track -----
	const trackTex = opts.track?.stripe ? stripeTexture(opts.track.color, opts.track.stripe, 2, true) : null
	if (trackTex) trackTex.repeat.set(n, 1)
	const track = new THREE.Mesh(new THREE.PlaneGeometry(W, L + 60), trackTex ? new THREE.MeshLambertMaterial({ map: trackTex }) : mat(opts.track?.color || '#d98a4e'))
	track.rotation.x = -Math.PI / 2; track.position.set(0, 0.01, L / 2 + 10); S.add(track)
	S.deco(ground(400, 400, opts.side || '#7fd66a', 0, L / 2))
	const start = finishLine(W); start.position.z = 0; S.add(start)
	const fin = finishLine(W); fin.position.z = L; S.add(fin)
	const arch = finishArch(W + 0.6); arch.position.z = L; S.deco(arch)
	for (let z = 12; z < L; z += 22) { const b = bunting(W + 1); b.position.set(0, 4.2, z); S.deco(b); S.deco(cyl(0.08, 0.08, 4.4, '#ddd', -W / 2 - 0.5, 2.2, z, 6), cyl(0.08, 0.08, 4.4, '#ddd', W / 2 + 0.5, 2.2, z, 6)) }
	if (opts.decorate) opts.decorate(S, L, W)
	else {
		;[-1, 1].forEach((s) => { const f = fence(L + 40); f.position.set(s * (W / 2 + 0.4), 0, L / 2 + 10); S.deco(f) })
		for (let z = -10; z < L + 40; z += 7) { [-1, 1].forEach((s) => { const tr = tree(rand(0.9, 1.4)); tr.position.set(s * (W / 2 + rand(4, 14)), 0, z + rand(-2, 2)); S.deco(tr) }) }
		flowers(S.scene, 400, [-40, 40], [-10, L + 40], 0, (x) => Math.abs(x) < W / 2 + 1)
	}
	for (let i = 0; i < 6; i++) { const c = cloud(rand(1.5, 3)); c.position.set(rand(-40, 40), rand(14, 22), rand(0, L + 40)); S.deco(c) }
	const obstacles = (opts.obstacles || []).map((z) => { const o = opts.hurdle ? opts.hurdle(z, W) : null; if (o) { o.position.z = z; S.add(o) } return { z, o } })

	// ----- racers -----
	const racers = teams.map((team, i) => {
		const obj = opts.make(team, i); obj.position.set(laneX(i, n), 0, 0); S.add(obj); S.tag(obj, team, opts.tagY || 1.9)
		const r = { team, obj, i, T: finishT[team.id], f: curve(rand(0.8, 1.6), rand(Math.PI * 2), rand(0.03, 0.065)), z: 0, done: false, nextOb: 0, spin: 0, hop: 0 }
		return r
	})
	racers.forEach((r) => opts.gait?.(r.obj, 0, 0, r))
	S.snapCam(v3(0, 6, -9), v3(0, 1, 4))
	const idle = S.tick((dt, t) => racers.forEach((r) => opts.idle ? opts.idle(r.obj, t, r) : r.obj.userData.body.position.y = Math.abs(Math.sin(t * 3 + r.i)) * 0.05))
	S.status(opts.intro || 'On your marks…')
	await S.wait(1.2)
	S.cam(v3(0, 7, 12), v3(0, 0.5, 0), 1.5)
	await S.countdown(opts.intro || 'Get set…')
	idle()
	opts.onStart?.(racers, S)
	S.status(opts.during || 'Go go go!')

	// ----- run -----
	let t0 = S.time; let finished = 0; let lead = null
	await new Promise((resolve) => {
		const off = S.tick((dt) => {
			const t = S.time - t0
			let maxZ = -1; let minZ = 1e9
			racers.forEach((r) => {
				const prevZ = r.z
				if (!r.done) {
					const u = t / r.T
					r.z = u >= 1 ? L + (t - r.T) * (L / r.T) : L * r.f(u)
					if (u >= 1) { r.done = true; S.place(r.team); finished++; S.status(finished === 1 ? `🏆 ${r.team.name} wins the race!` : `${r.team.name} finishes ${['', '1st', '2nd', '3rd'][finished] || finished + 'th'}`); burst(S, v3(r.obj.position.x, 1.5, L), { n: 18, up: 5, speed: 3 }); if (finished === n) S.wait(0.9).then(resolve) }
				} else {
					const v = Math.max(0, (L / r.T) * (1 - (r.z - L) / 6)); r.z += v * dt
				}
				const speed = (r.z - prevZ) / Math.max(dt, 1e-4)
				r.obj.position.z = r.z
				// obstacles: jump over, or now and then crash through
				const ob = obstacles[r.nextOb]
				if (ob && r.z > ob.z - 1.2) { r.nextOb++; if (opts.onObstacle) opts.onObstacle(r, S, ob); else r.hop = 1 }
				if (r.hop > 0) { r.hop = Math.max(0, r.hop - dt * 2.2); r.obj.position.y = Math.sin((1 - r.hop) * Math.PI) * (opts.hopHeight || 1.1) } else if (!opts.keepY) r.obj.position.y = 0
				if (r.spin > 0) { r.spin = Math.max(0, r.spin - dt * 1.6); r.obj.rotation.y = r.spin * Math.PI * 4 } else r.obj.rotation.y = 0
				opts.gait?.(r.obj, S.time, r.done && r.z > L + 4 ? speed * 0.3 : speed, r)
				maxZ = Math.max(maxZ, r.z); minZ = Math.min(minZ, r.z)
			})
			// commentary when the leader changes
			const now = [...racers].sort((a, b) => b.z - a.z)[0]
			if (t > 3 && now !== lead && !now.done && !finished) { lead = now; S.status(`${now.team.name} takes the lead!`) } else if (t <= 3) lead = now
			// camera: ahead of the leader, looking back over the pack
			const front = finished < n ? Math.min(maxZ, L + 1) : L + 3
			const back = finished < n ? Math.max(minZ, front - 26) : L
			const spread = front - back
			S.cam(v3(0, 5.5 + spread * 0.3 + n * 0.3, front + 8.5 + n * 0.45 + spread * 0.2), v3(0, 0.8, lerp(back, front, 0.55)), 2.5)
		})
	})
	await S.wait(0.6)
	return racers
}

// standard gaits
export function legGait (obj, t, speed, r, rate = 1.4) {
	const u = obj.userData; const ph = t * (4 + speed * 1.1) * rate + r.i
	const a = Math.min(1, speed / 3)
	u.legs.forEach((l, k) => { l.rotation.x = Math.sin(ph + (k % 2 ? Math.PI : 0) + (k > 1 ? Math.PI / 2 : 0)) * 0.7 * a })
	u.body.position.y = Math.abs(Math.sin(ph)) * 0.18 * a
	u.body.rotation.x = Math.sin(ph * 2) * 0.05 * a
	u.body.traverse((c) => { if (c.userData.inner) animBean(c, t, 1, a * 0.4) })
}
export { idleBean }
