// Christmas version of Snowball Escape: the same chase through a Christmas village with lit-up houses, trees and falling snow.
import { house, xtree, snowfall, presentPile } from '../xmas.js'
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, grp, plane, pine, rock, eye, sfx, victims, rounds, MULTI, PAL, jn, cone, torus } from '../engine.js'

const TRIPS = ['が えだで ころんだ', 'が いしに つまずいた', 'が こおりで すべった', 'が てを ふってた', 'が ゆっくり すぎた']
export default {
	title: 'Snowball Village', emoji: '🏘️', xmas: true,
	async run (S, teams, order) {
		const n = teams.length; const W = Math.max(14, Math.sqrt(n) * 3.6)
		S.sky('#3b3f8f', '#ffd0b5')
		S.add(plane(300, 300, '#f2f8ff', 0, 0, -20))
		S.add(plane(W + 2, 200, '#d8ebff', 0, 0.01, -20))
		const scroll = []
		for (let k = 0; k < 34; k++) { const s = k % 2 ? 1 : -1; const p = pine(rand(1, 1.8)); p.position.set(s * (W / 2 + rand(1.5, 9)), 0, -60 + k * 2.4); S.add(p); scroll.push({ m: p, wrap: 82 }) }
		for (let k = 0; k < 30; k++) { const m = sph(rand(0.4, 1), '#ffffff', pick([-1, 1]) * rand(W / 2 + 2, 30), 0, rand(-60, 20)); m.scale.y *= 0.4; S.add(m); scroll.push({ m, wrap: 82 }) }
		// colour and depth: candy-cane posts with fairy lights along the path, snowmen and presents, mountains far away
		for (let k = 0; k < 22; k++) [-1, 1].forEach((sd) => {
			const g = grp(sd * (W / 2 + 0.6), 0, -60 + k * 3.75, S.scene); const p = cyl(0.12, 0.12, 1.6, '#ffffff', 0, 0.8, 0, g, 8)
			for (let q = 0; q < 4; q++) { const st = torus(0.13, 0.04, '#ff3b5c', 0, 0.25 + q * 0.4, 0, g); st.rotation.x = Math.PI / 2 + 0.4 }
			const bulb = sph(0.13, PAL[(k * 2 + (sd > 0)) % PAL.length], 0, 1.68, 0, g); bulb.material = new THREE.MeshStandardMaterial({ color: bulb.material.color, emissive: bulb.material.color, emissiveIntensity: 0.7 }); void p
			scroll.push({ m: g, wrap: 82.5 })
		})
		for (let k = 0; k < 8; k++) {
			const g = grp(pick([-1, 1]) * rand(W / 2 + 3, W / 2 + 12), 0, rand(-60, 20), S.scene)
			if (k % 2) { sph(0.9, '#ffffff', 0, 0.8, 0, g); sph(0.62, '#ffffff', 0, 2, 0, g); sph(0.42, '#ffffff', 0, 2.9, 0, g); cone(0.1, 0.45, '#ff8a3d', 0, 2.9, 0.5, g, 8).rotation.x = Math.PI / 2; cyl(0.45, 0.45, 0.08, '#2a2150', 0, 3.25, 0, g, 16); cyl(0.3, 0.3, 0.45, '#2a2150', 0, 3.5, 0, g, 16); torus(0.45, 0.1, '#ff4d6d', 0, 2.45, 0, g).rotation.x = Math.PI / 2 }
			else for (let q = 0; q < 3; q++) { const c = pick(PAL); box(0.8, 0.7, 0.8, c, q * 0.9 - 0.9, 0.35, rand(-0.3, 0.3), g, 0.08); box(0.82, 0.12, 0.2, '#ffffff', q * 0.9 - 0.9, 0.36, 0, g, 0.02) }
			scroll.push({ m: g, wrap: 82 })
		}
		for (let k = 0; k < 9; k++) { const m = cone(rand(8, 14), rand(10, 18), k % 2 ? '#cfe3f7' : '#b9d2ee', (k - 4) * 14 + rand(-4, 4), 0, -75 - rand(0, 10), S.scene, 6); m.position.y = m.geometry.parameters.height / 2 - 1; const cap = cone(m.geometry.parameters.radius * 0.38, m.geometry.parameters.height * 0.38, '#ffffff', m.position.x, m.position.y + m.geometry.parameters.height * 0.31, m.position.z, S.scene, 6); void cap }
		// a Christmas village scrolling past on both sides
		for (let k = 0; k < 6; k++) [-1, 1].forEach((sd) => { const h = house(S, rand(4.5, 6), rand(3.5, 5), 4.5); h.position.set(sd * (W / 2 + rand(11, 14)), 0, -60 + k * 13.7 + (sd > 0 ? 6 : 0)); h.rotation.y = -sd * Math.PI / 2; S.add(h); scroll.push({ m: h, wrap: 82.2 }) })
		for (let k = 0; k < 8; k++) { const t = k % 2 ? xtree(rand(1.4, 1.9)) : presentPile(3, 0.9); t.position.set(pick([-1, 1]) * (W / 2 + rand(4, 8)), 0, -60 + k * 10.3); S.add(t); scroll.push({ m: t, wrap: 82.4 }) }
		snowfall(S)
		const obstacles = []
		for (let k = 0; k < 6; k++) { const g = grp(rand(-W / 2 + 1, W / 2 - 1), 0, -50 + k * 10 + rand(-3.5, 3.5), S.scene); if (Math.random() < 0.5) { const l = cyl(0.3, 0.3, 2.6, '#8a5a3b', 0, 0.3, 0, g, 10); l.rotation.z = Math.PI / 2; l.rotation.y = rand(-0.6, 0.6); cyl(0.12, 0.12, 0.9, '#8a5a3b', 0.4, 0.6, 0, g, 6).rotation.z = -0.6 } else { const r = rock(0.8, '#9aa3bd'); r.position.y = 0.35; g.add(r); sph(0.4, '#ffffff', 0, 0.75, 0, g).scale.y = 0.4 } obstacles.push(g) }
		S.tick((dt) => { for (const s of scroll) { s.m.position.z -= dt * 10; if (s.m.position.z < -60) s.m.position.z += s.wrap } for (const g of obstacles) { g.position.z -= dt * 10; if (g.position.z < -45) { g.position.z += 62 + rand(-5, 5); g.position.x = rand(-W / 2 + 1, W / 2 - 1) } } })
		// the giant snowball, with angry eyes
		const r0 = Math.min(5.5, W * 0.32); const ball = grp(0, 0, -14, S.scene); const roll = grp(0, r0, 0, ball)
		sph(r0, '#eef6ff', 0, 0, 0, roll); for (let k = 0; k < 40; k++) { const a = Math.acos(1 - 2 * (k + 0.5) / 40); const b = k * 2.4; sph(r0 * rand(0.1, 0.2), k % 3 ? '#ffffff' : '#c4dcf7', Math.sin(a) * Math.cos(b) * r0 * 0.97, Math.cos(a) * r0 * 0.97, Math.sin(a) * Math.sin(b) * r0 * 0.97, roll) }
		;[-1, 1].forEach((s) => { const e = eye(ball, s * r0 * 0.3, r0 * 1.2, r0 * 1.02, r0 * 0.9); const brow = box(r0 * 0.4, r0 * 0.08, 0.1, '#5a6a8a', s * r0 * 0.3, r0 * 1.45, r0 * 1.0, ball, 0.02); brow.rotation.z = s * 0.35; void e })
		let spin = 0; let fx = 0
		S.tick((dt, t) => { spin += dt * 3; roll.rotation.x = spin; ball.position.x = Math.sin(t * 0.8) * 2.5; if ((fx -= dt) < 0) { fx = 0.05; S.puff(v3(ball.position.x + rand(-r0, r0), 0.3, ball.position.z + r0 * 0.6), '#ffffff', v3(rand(-4, 4), rand(2, 6), rand(-3, 1)), { size: 0.35, life: 0.6 }) } })
		// runners
		const per = Math.max(2, Math.floor(W / 2.1))
		const home = teams.map((_, i) => v3((i % per - (Math.min(per, n) - 1) / 2) * 2.1 + rand(-0.4, 0.4), 0, 5 - Math.floor(i / per) * 2.3))
		const B = teams.map((team, i) => { const c = S.char(team); c.position.copy(home[i]); c.userData.mode = 'run'; return { team, c, h: home[i], ph: rand(6), out: false, busy: false, jump: 0 } })
		const backZ = Math.min(-0.5, Math.min(...home.map((h) => h.z)) - 2.4)
		S.tick((dt, t) => {
			for (const b of B) {
				if (b.out || b.busy) continue
				let x = b.h.x + Math.sin(t * 1.1 + b.ph) * 1.6; const z = b.h.z + Math.sin(t * 0.8 + b.ph * 2) * 1.2
				for (const g of obstacles) { const dz = g.position.z - b.c.position.z; const dx = b.c.position.x - g.position.x; if (dz > -1 && dz < 4 && Math.abs(dx) < 1.8) { x += (Math.sign(dx) || 1) * 2; if (dz < 1.2 && Math.abs(dx) < 1.2 && !b.jump) { b.jump = 0.55; sfx.boing() } } }
				const k = Math.min(1, dt * 3); const px = b.c.position.x; b.c.position.x += (x - px) * k; b.c.position.z += (z - b.c.position.z) * k
				b.c.rotation.y = clamp((x - px) * 0.5, -0.7, 0.7)
				if (b.jump > 0) { b.jump -= dt; b.c.position.y = Math.sin(Math.PI * (1 - b.jump / 0.55)) * 1.5 } else { b.jump = 0; b.c.position.y = 0 }
				b.c.userData.mode = 'run'
			}
			S.jostle(B.filter((b) => !b.out && !b.busy).map((b) => b.c))
		})
		const live = () => B.filter((b) => !b.out)
		const frame = () => { const pts = [v3(ball.position.x - r0 * 0.8, r0 * 1.6, -14), v3(ball.position.x + r0 * 0.8, r0 * 1.6, -14)]; for (const b of live()) if (!b.busy) pts.push(b.c.position.clone().add(v3(-1, 0, 1.2)), b.c.position.clone().add(v3(1, 2.8, 0))); S.fit(pts, { pitch: 0.3, pad: 1.0, min: 10, rate: 2 }) }
		frame(); S.snapCam(S.camPos.clone(), S.camLook.clone())
		S.tick(frame)
		S.status('❄️ にげて！'); sfx.thud(); await S.wait(1.5)
		let phew = false
		for (const group of rounds(victims(order), { multi: 0.25, max: 3 })) {
			S.status('❄️ にげて！ ゆきだまが ちかづいてる！'); sfx.thud()
			await S.wait(rand(1.6, 2.4))
			if (!group.length) {
				const o = pick(live()); o.busy = true; o.c.userData.mode = 'scared'; S.status(`😅 ${jn(o.team)}が ${pick(['ふらふら', 'ツルッ', 'よろよろ'])}…`); sfx.thud()
				const z0 = ball.position.z; await Promise.all([S.anim(0.45, (k) => { o.c.rotation.x = Math.sin(k * Math.PI) * 1.1 }), S.anim(0.5, (k) => { ball.position.z = z0 + (backZ - r0 * 1.6 - z0) * Math.sin(k * Math.PI / 2) })]); o.c.rotation.x = 0
				S.banner('セーフ！', '#4cd964'); S.status(`🍀 ${jn(o.team)}は にげきった！`); sfx.boing(); await S.hop(o.c, o.c.position.clone(), 2.4, 0.55); o.busy = false; o.c.userData.mode = 'run'
				const z1 = ball.position.z; await S.anim(0.7, (k) => { ball.position.z = z1 + (z0 - z1) * k }); continue
			}
			if (!phew && Math.random() < 0.3 && live().length > 2) {
				phew = true; const o = pick(live().filter((b) => !group.includes(b.team))); o.busy = true; o.c.userData.mode = 'scared'; S.status(`😅 ${jn(o.team)}が ${pick(['ふらふら', 'ツルッ', 'よろよろ'])}…`); sfx.thud()
				await S.anim(0.45, (k) => { o.c.rotation.x = Math.sin(k * Math.PI) * 1.1 }); o.c.rotation.x = 0; S.banner('セーフ！', '#4cd964'); S.status(`🍀 ${jn(o.team)}は にげきった！`); sfx.boing(); await S.hop(o.c, o.c.position.clone(), 2.4, 0.55); o.busy = false; await S.wait(0.6)
			}
			const vs = group.map((tm) => B.find((b) => b.team === tm))
			const why = pick(TRIPS)
			S.status(vs.length > 1 ? `⚠️ ${vs.map((v) => jn(v.team)).join('、')}が おくれた！` : `⚠️ ${jn(vs[0].team)}${why}！`); sfx.thud()
			const from = new Map(vs.map((v) => [v, v.c.position.clone()])); vs.forEach((v) => { v.busy = true; v.c.userData.mode = 'scared' })
			await S.anim(0.6, (k) => vs.forEach((v, i) => { const o = from.get(v); const x = ball.position.x + (vs.length > 1 ? (i / (vs.length - 1) - 0.5) * Math.min(r0 * 1.5, vs.length * 1.5) : 0); v.c.position.set(o.x + (x - o.x) * k, Math.sin(k * Math.PI) * 0.8, o.z + (backZ - (i % 2) * 0.9 - o.z) * k); v.c.rotation.x = k * 1.4 }))
			const z0 = ball.position.z; const z1 = backZ - r0 * 0.75
			await S.anim(0.6, (k) => { ball.position.z = z0 + (z1 - z0) * k })
			S.banner(vs.length > 2 ? `べちゃっ ×${vs.length}！` : vs.length > 1 ? 'ダブル べちゃっ！' : 'べちゃっ！', '#3a8bff'); sfx.splat(); sfx.boom(); S.shake = 0.5
			roll.updateMatrixWorld(true)
			vs.forEach((v) => { v.out = true; S.out(v.team); S.burst(v.c.position.clone().setY(1), '#ffffff', 16, 7, { size: 0.3 }); roll.attach(v.c); const p = v.c.position.clone().setLength(r0 * 0.9); v.c.position.copy(p); v.c.quaternion.setFromUnitVectors(v3(0, 1, 0), p.clone().normalize()); v.c.userData.mode = 'rag'; S.untag(v.team) })
			await S.anim(0.9, (k) => { ball.position.z = z1 + (-14 - z1) * k })
		}
		const w = live()[0]; w.busy = true; w.c.userData.mode = 'cheer'; w.c.rotation.set(0, 0, 0); S.status(`🏆 ${jn(w.team)}が ゆきだまから にげきった！`); S.confetti(w.c.position.clone().setY(2))
		await S.wait(2.4)
	}
}
