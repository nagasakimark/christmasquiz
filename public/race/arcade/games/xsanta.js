// Christmas version of Sleepy Bear: Don't Wake Santa! Sneak up to his cookies and milk. Freeze when he wakes!
import { RED, GREEN, GOLD, xtree, present, presentPile, lights, canePost, house } from '../xmas.js'
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, cone, torus, capsule, grp, plane, tree, pine, cloud, flowers, eye, hat, sfx, victims, rounds, MULTI, disc, PAL, jn } from '../engine.js'

export default {
	title: "Don't Wake Santa", emoji: '🎅', xmas: true,
	async run (S, teams, order) {
		const n = teams.length; const W = Math.max(13, Math.sqrt(n) * 2.9); const L = 40; const bz = -L / 2
		S.sky('#4a2f4f', '#ffcf9a', false)
		// a cosy living room: wooden floor, a long rug, walls, the fireplace with stockings, the tree and a snowy window
		S.add(plane(400, 400, '#a8703f'))
		for (let x = -60; x < 60; x += 1.6) S.deco(box(0.05, 0.02, 120, '#8f5c30', x, 0.01, 0, null, 0.01))
		S.add(plane(W, L + 6, RED, 0, 0.02, 1)); S.add(plane(W - 1.2, L + 4.8, '#c41f30', 0, 0.025, 1))
		for (let z = -L / 2 + 1; z < L / 2 + 3; z += 2) S.deco(box(W - 1.6, 0.01, 0.18, GOLD, 0, 0.03, z, null, 0.01))
		const backZ = bz - 7
		S.deco(box(120, 30, 1, '#f3e2c8', 0, 15, backZ - 0.5)); for (let x = -58; x < 60; x += 4) S.deco(box(1.6, 30, 0.1, '#ead2b0', x, 15, backZ))
		;[-1, 1].forEach((s) => { S.deco(box(1, 30, 80, '#efd9bb', s * (W / 2 + 9), 15, bz + 30)) })
		// fireplace behind Santa
		const fp = grp(0, 0, backZ + 0.6, S.scene); box(11, 9, 2, '#b5513f', 0, 4.5, 0, fp, 0.2); for (let y = 0.6; y < 9; y += 0.9) for (let x = -5; x < 5.5; x += 1.6) box(1.45, 0.75, 0.1, '#a2412f', x + ((y * 10) % 2 ? 0.8 : 0), y, 1.02, fp, 0.05)
		box(12.5, 0.7, 2.8, '#f2efe6', 0, 9.2, 0.3, fp, 0.15); box(6, 4.5, 0.2, '#2a1a14', 0, 2.3, 1.05, fp, 0.1)
		const fire = []; for (let k = 0; k < 5; k++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.8, 10), new THREE.MeshBasicMaterial({ color: k % 2 ? '#ffb31a' : '#ff6a1a' })); f.position.set((k - 2) * 0.8, 1.2, 1.2); fp.add(f); fire.push(f) }
		S.tick((dt, t) => fire.forEach((f, k) => { f.scale.y = 0.8 + Math.sin(t * 9 + k * 2) * 0.25 }))
		for (let k = 0; k < 4; k++) { const st = grp((k - 1.5) * 2.6, 8.4, 2, fp); box(0.9, 1.5, 0.4, [RED, GREEN, RED, GREEN][k], 0, -0.4, 0, st, 0.15); box(1.2, 0.6, 0.45, '#ffffff', 0.15, 0.35, 0, st, 0.15); box(0.9, 0.5, 0.4, [RED, GREEN, RED, GREEN][k], 0.35, -1.2, 0, st, 0.15) }
		const gar = []; for (let k = 0; k <= 12; k++) gar.push(v3(-6 + k, 9.5 - Math.sin(k / 12 * Math.PI) * 0.8, backZ + 2.4)); lights(S, gar, { sag: 0, gap: 0.45, r: 0.12, wire: false })
		// tree, presents and a window with falling snow
		const tr = xtree(3.2, S); tr.position.set(W / 2 + 4, 0, bz + 1); S.add(tr)
		const pp = presentPile(4, 1.1); pp.position.set(W / 2 + 4, 0, bz + 5); S.deco(pp); const pp2 = presentPile(3, 0.9); pp2.position.set(-W / 2 - 3, 0, bz + 8); S.deco(pp2)
		const win = grp(-W / 2 - 4, 0, backZ + 0.2, S.scene); box(7, 6, 0.4, '#ffffff', 0, 8, 0, win); const glass = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 5.2), new THREE.MeshBasicMaterial({ color: '#2b3f8c' })); glass.position.set(0, 8, 0.25); win.add(glass); box(0.3, 5.4, 0.3, '#ffffff', 0, 8, 0.3, win); box(6.2, 0.3, 0.3, '#ffffff', 0, 8, 0.3, win)
		const flakes = []; for (let k = 0; k < 24; k++) { const f = sph(0.08, '#ffffff', rand(-2.9, 2.9), rand(5.6, 10.4), 0.3, win); f.castShadow = false; flakes.push(f) } S.tick((dt) => flakes.forEach((f) => { f.position.y -= dt * 0.7; if (f.position.y < 5.6) f.position.y = 10.4 }))
		// Santa, asleep in his armchair
		const SKIN = '#ffd2b4'
		const bear = grp(0, 0, bz, S.scene)
		// the armchair: seat with a cushion, a tall back and two armrests
		box(6.4, 2, 4.2, GREEN, 0, 1, -0.8, bear, 0.5); box(5, 0.4, 3.6, '#17804a', 0, 2.2, -0.6, bear, 0.2); box(6.4, 6, 1.2, GREEN, 0, 5, -2.6, bear, 0.5)
		;[-1, 1].forEach((s) => { box(1.2, 1.9, 4.2, '#17804a', s * 3.4, 2.95, -0.7, bear, 0.45); cyl(0.25, 0.3, 0.5, '#6b3a1e', s * 2.8, 0.25, 0.9, bear, 8) })
		// Santa sitting on the cushion: tummy, belt, coat trim
		sph(1, RED, 0, 4.1, -0.9, bear).scale.set(2, 1.9, 1.5)
		const belt = cyl(1.9, 1.9, 0.45, '#1b1b2a', 0, 3.4, -0.9, bear, 28); belt.scale.z = 0.76; box(0.8, 0.6, 0.2, GOLD, 0, 3.4, 0.55, bear, 0.08)
		box(0.45, 2.2, 0.3, '#ffffff', 0, 4.6, 0.45, bear, 0.12); cyl(1.75, 1.75, 0.3, '#ffffff', 0, 2.6, -0.9, bear, 28).scale.z = 0.7
		;[-1, 1].forEach((s) => {
			// thighs along the seat, shins and boots down in front of it
			// one even width all the way: thigh and shin meet in a round knee of the same size
			const th = capsule(0.6, 2.45, RED, s * 0.95, 2.95, 0.725, bear); th.rotation.x = Math.PI / 2
			sph(0.6, RED, s * 0.95, 2.95, 1.95, bear)
			capsule(0.6, 1.95, RED, s * 0.95, 1.975, 1.95, bear); cyl(0.66, 0.66, 0.3, '#ffffff', s * 0.95, 0.95, 1.95, bear, 16)
			box(1.2, 0.8, 1.8, '#1b1b2a', s * 0.95, 0.4, 2.3, bear, 0.35)
			// arms resting on the armrests, mittens on the ends
			const up = capsule(0.5, 1.1, RED, s * 2.45, 4.55, -0.7, bear); up.rotation.z = s * 0.75
			const fo = capsule(0.45, 1.3, RED, s * 3.2, 4.3, 0.35, bear); fo.rotation.x = Math.PI / 2
			torus(0.45, 0.14, '#ffffff', s * 3.2, 4.3, 1.35, bear); sph(0.5, '#1b1b2a', s * 3.2, 4.3, 1.75, bear)
		})
		const head = grp(0, 7.15, -0.65, bear)
		sph(1.55, SKIN, 0, 0, 0, head); sph(0.32, '#ff9a9a', 0, -0.1, 1.5, head)
		const beard = sph(1, '#ffffff', 0, -1.2, 0.8, head); beard.scale.set(1.5, 1.5, 0.95); ;[-1, 1].forEach((s) => { const m = sph(1, '#ffffff', s * 0.55, -0.45, 1.45, head); m.scale.set(0.6, 0.28, 0.3); m.rotation.z = s * 0.25; sph(0.4, '#ff9fa8', s * 0.95, -0.15, 1.2, head).scale.z = 0.3 })
		const closed = [-1, 1].map((s) => { const c = torus(0.28, 0.07, '#3a2316', s * 0.55, 0.35, 1.38, head, Math.PI); c.rotation.z = Math.PI; return c })
		const open = [-1, 1].map((s) => eye(head, s * 0.55, 0.35, 1.32, 2.2))
		;[-1, 1].forEach((s) => { const br = sph(1, '#ffffff', s * 0.6, 0.78, 1.25, head); br.scale.set(0.42, 0.14, 0.2) })
		const mouth = sph(0.4, '#6e2a1f', 0, -0.6, 1.75, head); mouth.scale.set(0.5, 0.35, 0.2)
		const sh = hat('oldsanta', { color: RED, id: '0' }); sh.scale.setScalar(3.6); sh.position.set(0.2, 1.1, -0.15); sh.rotation.z = -0.35; head.add(sh)
		let awake = false
		const setAwake = (on) => { awake = on; closed.forEach((c) => { c.visible = !on }); open.forEach((e) => { e.visible = on }); mouth.visible = on }
		setAwake(false)
		let zz = 0
		S.tick((dt, t) => {
			head.rotation.x = awake ? 0 : 0.3 + Math.sin(t * 1.6) * 0.04; head.rotation.z = awake ? 0 : 0.18; head.rotation.y = awake ? Math.sin(t * 5) * 0.1 : 0; head.position.y = 7.15 + (awake ? 0.4 : Math.sin(t * 1.6) * 0.1)
			bear.scale.setScalar(1.15 * (awake ? 1.05 : 1 + Math.sin(t * 1.6) * 0.012))
			if (!awake && (zz -= dt) < 0) { zz = 0.45; S.puff(v3(1.5, 10.2, bz + 0.6), '#ffffff', v3(-rand(0.6, 1.6), 1.6, 0), { size: 0.28, life: 1.8, grow: 0.25 }) }
		})
		// cookies and milk on a little table
		const pot = grp(5.2, 0, bz + 3.4, S.scene); cyl(1.2, 1.2, 0.2, '#8f5c30', 0, 1.6, 0, pot, 20); cyl(0.15, 0.25, 1.5, '#8f5c30', 0, 0.75, 0, pot, 8); cyl(0.9, 0.9, 0.08, '#ffffff', 0, 1.75, 0, pot, 20)
		for (let k = 0; k < 5; k++) { const c = cyl(0.3, 0.3, 0.1, '#c98b55', Math.cos(k * 1.3) * 0.45, 1.84 + (k > 2 ? 0.1 : 0), Math.sin(k * 1.3) * 0.45, pot, 14); c.rotation.x = rand(-0.2, 0.2); for (let q = 0; q < 3; q++) sph(0.05, '#3a2316', c.position.x + rand(-0.15, 0.15), c.position.y + 0.06, c.position.z + rand(-0.15, 0.15), pot) }
		cyl(0.25, 0.22, 0.75, '#ffffff', -0.65, 2.15, 0.3, pot, 14)
		// sneakers
		const start = L / 2 - 5; const stop = bz + 7
		const pos = disc(n, 1).map((p) => v3(p.x * (W / 2 - 1), 0, start + p.z * 3))
		const B = teams.map((team, i) => { const c = S.char(team); c.position.copy(pos[i]); c.rotation.y = Math.PI; return { team, c, out: false, frozen: true, limit: start, pace: 1 } })
		const live = () => B.filter((b) => !b.out)
		let sneaking = false
		S.tick((dt) => { if (!sneaking) return; for (const b of live()) { const u = b.c.userData; if (b.frozen) continue; u.mode = 'run'; u.pace = 0.6; b.c.rotation.y = Math.PI; if (b.c.position.z > b.limit) b.c.position.z = Math.max(b.limit, b.c.position.z - b.pace * dt); b.c.position.x = clamp(b.c.position.x + Math.sin(b.c.position.z * 1.3 + u.seed * 7) * dt * 0.9, -W / 2 + 0.6, W / 2 - 0.6) } S.jostle(live().map((b) => b.c)) })
		// camera: close behind the sneaking players, looking past them at Santa (big in the background), so the
		// players stay a good size all the way up the rug. It keeps far enough from Santa to show his hat.
		const frame = (snap) => {
			const L2 = live(); if (!L2.length) return
			let x0 = Infinity; let x1 = -Infinity; let zf = -Infinity; let zb = Infinity
			for (const b of L2) { const p = b.c.position; x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); zf = Math.max(zf, p.z); zb = Math.min(zb, p.z) }
			const cx = (x0 + x1) / 2; const wide = x1 - x0 + 2; const deep = zf - zb
			// low behind the pack: back off just enough that the players' feet sit above the message bar and
			// Santa's hat stays in shot (the vertical view is 42°: about 30° of it is usable between the two)
			const Y = 4.2; let D = Math.max(10, (wide / 2 + 1.2) / 0.62)
			const span = (d) => Math.atan(Y / d) + Math.atan((11.5 - Y) / (zf + d - bz))
			while (span(D) > 0.52 && D < 40) D += 0.5
			const feet = -Math.atan(Y / D); const pitch = feet + 0.23 // feet about 13° below the middle
			const pos = v3(cx * 0.6, Y, zf + D + deep * 0.15); const look = pos.clone().add(v3(-cx * 0.3, Math.tan(pitch) * 10, -10))
			snap === true ? S.snapCam(pos, look) : S.cam(pos, look, 1.6)
		}
		frame(true); S.tick(frame)
		const acts = [[5, 'が まだ あるいてた', (b) => { b.frozen = false }], [2, 'が てを ふってた', (b) => { b.c.userData.mode = 'wave'; b.c.rotation.y = 0 }], [2, 'が ころんだ', (b) => { b.c.userData.mode = 'idle'; b.c.userData.pose = true; sfx.thud(); S.anim(0.4, (k) => { b.c.userData.body.rotation.x = k * k * 1.45 }) }], [1, 'が おどってた', (b) => { b.c.userData.mode = 'cheer'; S.anim(0.9, (k) => { b.c.rotation.y = Math.PI + k * Math.PI * 4 }) }], [1, 'が ジャンプした', (b) => { b.c.userData.mode = 'cheer'; S.hop(b.c, b.c.position.clone(), 2.2, 0.6) }], [1, 'が くしゃみした', (b) => { b.c.userData.mode = 'scared'; S.burst(b.c.position.clone().setY(1.4), '#bfe9ff', 18, 4); sfx.zap() }]]
		const act = () => { let r = Math.random() * acts.reduce((a, x) => a + x[0], 0); return acts.find((x) => (r -= x[0]) < 0) || acts[0] }
		const plan = rounds(victims(order), { multi: 0.25, max: 3 })
		S.status('🤫 シーッ… そーっと クッキーへ…'); sfx.snore(); await S.wait(1.2)
		for (let r = 0; r < plan.length; r++) {
			const vs = plan[r].map((tm) => B.find((b) => b.team === tm))
			const h = rand(1.2, 2.2); const left = plan.length - r; const front = Math.min(...live().map((b) => b.c.position.z)); const J = Math.max(0, front - stop - 1) / (left + 0.6)
			live().forEach((b) => { b.frozen = false; const step = J * rand(0.65, 1.25) + (b.c.position.z - front) * 0.3; b.limit = Math.max(stop + 0.6, b.c.position.z - step); b.pace = step / (h + 0.4) })
			setAwake(false); S.status('🤫 シーッ… そーっと クッキーへ…'); sneaking = true
			await S.wait(h)
			setAwake(true); sfx.hoho(); S.banner('ストップ！', '#ff4d6d'); S.status('🎅 サンタが おきた！')
			live().forEach((b) => { if (!vs.includes(b)) { b.frozen = true; b.c.userData.mode = 'idle' } })
			if (!vs.length) { await S.wait(1.2); S.banner('セーフ！', '#4cd964'); S.status('😮‍💨 みんな ピタッと とまった！'); sfx.boing(); await S.wait(1.2); setAwake(false); sneaking = true; continue }
			const lines = vs.map((b) => { b.frozen = true; const a = act(); a[2](b); return `${jn(b.team)}${a[1]}` })
			await S.wait(0.8)
			S.status(`👀 ${lines.length > 3 ? lines.slice(0, 3).join('、') + ' など' : lines.join('、')}！`)
			await S.wait(1.2)
			sneaking = false; S.banner(vs.length > 1 ? `${vs.length}チーム みつかった！` : 'みつかった！', '#ffd23f'); sfx.hoho(); S.shake = 0.5
			for (let k = 0; k < 40; k++) S.puff(v3(0, 6, bz + 3), pick(['#ffffff', '#cfe8ff']), v3(rand(-5, 5), rand(-3, 3), rand(10, 26)), { size: 0.16, life: 0.8, grow: 0.5 })
			await Promise.all(vs.map((b) => { b.out = true; S.out(b.team); b.c.userData.pose = false; return new Promise((res) => S.ragdoll(b.c, v3(rand(-5, 5), rand(8, 13), rand(8, 14)), { life: 1.4, then: res })) }))
			setAwake(false); sneaking = true
		}
		sneaking = false
		const w = live()[0]; const u = w.c.userData; const from = w.c.position.clone(); const to = v3(pot.position.x - 1.6, 0, pot.position.z + 0.6)
		u.mode = 'run'; u.pose = false; u.body.rotation.x = 0; w.c.rotation.y = Math.atan2(to.x - from.x, to.z - from.z); S.status(`🍪 ${jn(w.team)}が クッキーに とうちゃく…`)
		await S.anim(Math.min(2.6, 0.6 + from.distanceTo(to) / 12), (k) => w.c.position.lerpVectors(from, to, k))
		w.c.rotation.y = 0; u.mode = 'cheer'; S.banner('クッキー！', '#ffd23f'); sfx.coin(); S.confetti(w.c.position.clone().setY(2))
		await S.wait(2.2)
	}
}
