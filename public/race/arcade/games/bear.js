// Sleepy Bear: sneak to the honey. Freeze when he wakes!
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, cone, torus, capsule, grp, plane, tree, pine, cloud, flowers, eye, hat, sfx, victims, rounds, MULTI, disc, PAL, jn } from '../engine.js'

export default {
	title: 'Sleepy Bear', emoji: '🐻',
	async run (S, teams, order) {
		const n = teams.length; const W = Math.max(13, Math.sqrt(n) * 2.9); const L = 40; const bz = -L / 2
		S.sky('#ffb36b', '#ffe7b8', false)
		S.add(plane(400, 400, '#7fd06a'))
		S.add(plane(W, L + 6, '#e8c98a', 0, 0.01, 1))
		for (let k = 0; k < 44; k++) { const s = k % 2 ? 1 : -1; const t = k % 3 ? pine(rand(1, 2), false) : tree(rand(1.2, 2)); t.position.set(s * rand(W / 2 + 3, W / 2 + 16), 0, rand(bz - 6, L / 2 - 4)); S.deco(t) }
		for (let k = 0; k < 16; k++) { const t = k % 3 ? pine(rand(1.2, 2.2), false) : tree(rand(1.4, 2.2)); t.position.set(rand(-30, 30), 0, bz - rand(7, 16)); S.deco(t) }
		flowers(S.scene, 300, [-30, 30], [bz - 8, L / 2 + 8], 0, (x) => Math.abs(x) < W / 2 + 0.5)
		// the bear
		const FUR = '#9a6b44'; const LIGHT = '#f3d1a8'
		const bear = grp(0, 0, bz, S.scene)
		sph(1, FUR, 0, 2.2, -0.3, bear).scale.set(2.76, 2.4, 2.4); sph(1, LIGHT, 0, 1.9, 1.2, bear).scale.set(1.6, 1.6, 1.12)
		;[-1, 1].forEach((s) => { sph(1, FUR, s * 2, 0.7, 1.2, bear).scale.set(0.85, 0.68, 1.1); sph(1, LIGHT, s * 2, 0.75, 2.25, bear).scale.set(0.45, 0.45, 0.18); const a = capsule(0.55, 1.2, FUR, s * 2.2, 2.4, 0.7, bear); a.rotation.z = s * 0.7 })
		const head = grp(0, 5, 0.3, bear)
		sph(1, FUR, 0, 0, 0, head).scale.set(2.1, 1.9, 1.8); sph(1, LIGHT, 0, -0.5, 1.5, head).scale.set(1.1, 0.81, 0.76); sph(1, '#3a2316', 0, -0.15, 2.3, head).scale.set(0.42, 0.3, 0.28)
		;[-1, 1].forEach((s) => { sph(0.7, FUR, s * 1.55, 1.55, 0, head); sph(0.4, '#ffb0a0', s * 1.55, 1.55, 0.45, head) })
		const closed = [-1, 1].map((s) => { const c = torus(0.35, 0.09, '#3a2316', s * 0.75, 0.4, 1.75, head, Math.PI); c.rotation.z = Math.PI; return c })
		const open = [-1, 1].map((s) => eye(head, s * 0.75, 0.4, 1.7, 2.8))
		const mouth = sph(0.4, '#6e2a1f', 0, -0.95, 2.05, head); mouth.scale.set(0.4, 0.3, 0.2)
		const sh = hat('oldsanta', { color: FUR, id: '0' }); sh.scale.setScalar(4); sh.position.set(0.3, 1.5, -0.2); sh.rotation.z = -0.3; head.add(sh)
		let awake = false
		const setAwake = (on) => { awake = on; closed.forEach((c) => { c.visible = !on }); open.forEach((e) => { e.visible = on }); mouth.visible = on }
		setAwake(false)
		let zz = 0
		S.tick((dt, t) => {
			head.rotation.x = awake ? 0 : 0.22 + Math.sin(t * 1.6) * 0.04; head.rotation.y = awake ? Math.sin(t * 5) * 0.1 : 0; head.position.y = 5 + (awake ? 0.4 : Math.sin(t * 1.6) * 0.12)
			bear.scale.setScalar(1.25 * (awake ? 1.07 : 1 + Math.sin(t * 1.6) * 0.015))
			if (!awake && (zz -= dt) < 0) { zz = 0.45; S.puff(v3(1, 7.5, bz + 1), '#ffffff', v3(-rand(0.6, 1.6), 1.6, 0), { size: 0.28, life: 1.8, grow: 0.25 }) }
		})
		const pot = grp(4.8, 0, bz + 3.2, S.scene); sph(1, '#ffb703', 0, 0.9, 0, pot).scale.y = 0.95; cyl(0.7, 0.7, 0.35, '#d97706', 0, 1.8, 0, pot); sph(0.5, '#ffd23f', 0, 2.05, 0, pot).scale.y = 0.4; box(1.3, 0.55, 0.1, '#fff3d0', 0, 0.9, 0.98, pot, 0.1)
		// sneakers
		const start = L / 2 - 5; const stop = bz + 7
		const pos = disc(n, 1).map((p) => v3(p.x * (W / 2 - 1), 0, start + p.z * 3))
		const B = teams.map((team, i) => { const c = S.char(team); c.position.copy(pos[i]); c.rotation.y = Math.PI; return { team, c, out: false, frozen: true, limit: start, pace: 1 } })
		const live = () => B.filter((b) => !b.out)
		let sneaking = false
		S.tick((dt) => { if (!sneaking) return; for (const b of live()) { const u = b.c.userData; if (b.frozen) continue; u.mode = 'run'; u.pace = 0.6; b.c.rotation.y = Math.PI; if (b.c.position.z > b.limit) b.c.position.z = Math.max(b.limit, b.c.position.z - b.pace * dt); b.c.position.x = clamp(b.c.position.x + Math.sin(b.c.position.z * 1.3 + u.seed * 7) * dt * 0.9, -W / 2 + 0.6, W / 2 - 0.6) } S.jostle(live().map((b) => b.c)) })
		const frame = () => { const pts = [v3(-2.6, 0.5, bz + 2), v3(2.6, 0.5, bz + 2), v3(-3, 8.2, bz), v3(3, 8.2, bz)]; for (const b of live()) pts.push(b.c.position.clone().add(v3(-0.8, 0, 0.8)), b.c.position.clone().add(v3(0.8, 2.6, 0))); S.fit(pts, { pitch: 0.2, pad: 1.0, min: 10, rate: 1.5 }) }
		frame(); S.snapCam(S.camPos.clone(), S.camLook.clone()); S.tick(frame)
		const acts = [[5, 'が まだ あるいてた', (b) => { b.frozen = false }], [2, 'が てを ふってた', (b) => { b.c.userData.mode = 'wave'; b.c.rotation.y = 0 }], [2, 'が ころんだ', (b) => { b.c.userData.mode = 'idle'; b.c.userData.pose = true; sfx.thud(); S.anim(0.4, (k) => { b.c.userData.body.rotation.x = k * k * 1.45 }) }], [1, 'が おどってた', (b) => { b.c.userData.mode = 'cheer'; S.anim(0.9, (k) => { b.c.rotation.y = Math.PI + k * Math.PI * 4 }) }], [1, 'が ジャンプした', (b) => { b.c.userData.mode = 'cheer'; S.hop(b.c, b.c.position.clone(), 2.2, 0.6) }], [1, 'が くしゃみした', (b) => { b.c.userData.mode = 'scared'; S.burst(b.c.position.clone().setY(1.4), '#bfe9ff', 18, 4); sfx.zap() }]]
		const act = () => { let r = Math.random() * acts.reduce((a, x) => a + x[0], 0); return acts.find((x) => (r -= x[0]) < 0) || acts[0] }
		const plan = rounds(victims(order), { multi: 0.25, max: 3 })
		S.status('🤫 シーッ… そーっと ハチミツへ…'); sfx.snore(); await S.wait(1.2)
		for (let r = 0; r < plan.length; r++) {
			const vs = plan[r].map((tm) => B.find((b) => b.team === tm))
			const h = rand(1.2, 2.2); const left = plan.length - r; const front = Math.min(...live().map((b) => b.c.position.z)); const J = Math.max(0, front - stop - 1) / (left + 0.6)
			live().forEach((b) => { b.frozen = false; const step = J * rand(0.65, 1.25) + (b.c.position.z - front) * 0.3; b.limit = Math.max(stop + 0.6, b.c.position.z - step); b.pace = step / (h + 0.4) })
			setAwake(false); S.status('🤫 シーッ… そーっと ハチミツへ…'); sneaking = true
			await S.wait(h)
			setAwake(true); sfx.roar(); S.banner('ストップ！', '#ff4d6d'); S.status('🐻 クマが おきた！')
			live().forEach((b) => { if (!vs.includes(b)) { b.frozen = true; b.c.userData.mode = 'idle' } })
			if (!vs.length) { await S.wait(1.2); S.banner('セーフ！', '#4cd964'); S.status('😮‍💨 みんな ピタッと とまった！'); sfx.boing(); await S.wait(1.2); setAwake(false); sneaking = true; continue }
			const lines = vs.map((b) => { b.frozen = true; const a = act(); a[2](b); return `${jn(b.team)}${a[1]}` })
			await S.wait(0.8)
			S.status(`👀 ${lines.length > 3 ? lines.slice(0, 3).join('、') + ' など' : lines.join('、')}！`)
			await S.wait(1.2)
			sneaking = false; S.banner(vs.length > 1 ? `${vs.length}チーム みつかった！` : 'みつかった！', '#ffd23f'); sfx.roar(); S.shake = 0.7
			for (let k = 0; k < 40; k++) S.puff(v3(0, 4, bz + 3), '#ffffff', v3(rand(-5, 5), rand(-3, 3), rand(10, 26)), { size: 0.16, life: 0.8, grow: 0.5 })
			await Promise.all(vs.map((b) => { b.out = true; S.out(b.team); b.c.userData.pose = false; return new Promise((res) => S.ragdoll(b.c, v3(rand(-5, 5), rand(8, 13), rand(8, 14)), { life: 1.4, then: res })) }))
			setAwake(false); sneaking = true
		}
		sneaking = false
		const w = live()[0]; const u = w.c.userData; const from = w.c.position.clone(); const to = v3(pot.position.x - 1.6, 0, pot.position.z + 0.6)
		u.mode = 'run'; u.pose = false; u.body.rotation.x = 0; w.c.rotation.y = Math.atan2(to.x - from.x, to.z - from.z); S.status(`🍯 ${jn(w.team)}が ハチミツに とうちゃく…`)
		await S.anim(Math.min(2.6, 0.6 + from.distanceTo(to) / 12), (k) => w.c.position.lerpVectors(from, to, k))
		w.c.rotation.y = 0; u.mode = 'cheer'; S.banner('ハチミツ！', '#ffd23f'); sfx.coin(); S.confetti(w.c.position.clone().setY(2))
		await S.wait(2.2)
	}
}
