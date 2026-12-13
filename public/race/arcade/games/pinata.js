// Piñata: everyone takes a swing. Hardest hit wins the candy.
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, cone, torus, capsule, grp, plane, flatDisc, tree, cloud, balloon, bunting, eye, sfx, PAL, jn, hold } from '../engine.js'

export default {
	title: 'Piñata', emoji: '🪅',
	async run (S, teams, order) {
		const n = teams.length
		S.sky('#59c7ff', '#fff1c9')
		S.add(plane(400, 400, '#86de62'))
		S.add(flatDisc(9, '#ffe6a8', 0, 0.02, 0))
		for (let i = 0; i < 120; i++) { const c = box(0.22, 0.02, 0.12, pick(PAL), rand(-8, 8), 0.04, rand(-6, 7), null, 0.005); c.rotation.y = rand(6); c.castShadow = false; S.deco(c) }
		;[-1, 1].forEach((s) => { cyl(0.45, 0.55, 12, '#ff7eb6', s * 7, 6, -1, S.scene); for (let y = 1; y < 12; y += 1.5) torus(0.5, 0.11, '#ffffff', s * 7, y, -1, S.scene).rotation.x = Math.PI / 2
			for (let k = 0; k < 5; k++) { const b = balloon(); const y0 = 8 + rand(-1, 3); b.position.set(s * (8 + rand(-1.6, 1.6)), y0, -2); S.add(b); const ph = rand(6); S.tick((dt, t) => { b.position.y = y0 + Math.sin(t * 1.6 + ph) * 0.3 }) } })
		box(14.8, 0.6, 0.6, '#ff7eb6', 0, 11.9, -1, S.scene)
		const bu = bunting(14); bu.position.set(0, 11.4, -1); S.add(bu)
		// cake table and presents
		const cake = grp(8.5, 0, -7, S.scene); cyl(2.4, 2.4, 0.25, '#ffffff', 0, 2, 0, cake); cyl(0.25, 0.5, 2, '#ffffff', 0, 1, 0, cake); cyl(1.4, 1.4, 1, '#ffb6d9', 0, 2.6, 0, cake); cyl(1, 1, 0.8, '#fff0b8', 0, 3.5, 0, cake); for (let k = 0; k < 5; k++) { cyl(0.06, 0.06, 0.5, pick(PAL), Math.cos(k * 1.26) * 0.6, 4.15, Math.sin(k * 1.26) * 0.6, cake); sph(0.1, '#ffb703', Math.cos(k * 1.26) * 0.6, 4.5, Math.sin(k * 1.26) * 0.6, cake) }
		;[[-10, '#9b5cff'], [-8.4, '#4cd964'], [-9.2, '#ff9f1c']].forEach(([x, c]) => { box(1.4, 1.4, 1.4, c, x, 0.7, -6, S.scene); box(0.25, 1.45, 1.45, '#ffffff', x, 0.7, -6, S.scene, 0.05); sph(0.3, '#ffffff', x, 1.55, -6, S.scene) })
		for (let i = 0; i < 16; i++) { let x, z; do { x = rand(-40, 40); z = rand(-36, -12) } while (false); const t = tree(rand(1.2, 2)); t.position.set(x, 0, z); S.deco(t) }
		for (let i = 0; i < 7; i++) { const c = cloud(rand(2, 3)); c.position.set(rand(-40, 40), rand(15, 22), rand(-50, -25)); S.deco(c) }
		// the piñata: a rainbow llama on a rope, swinging like a pendulum
		const rope = grp(0, 11.6, -1, S.scene); const hang = grp(0, -7.4, 0, rope)
		cyl(0.07, 0.07, 6.5, '#a07a4a', 0, -3.25, 0, rope, 6); torus(0.2, 0.07, '#a07a4a', 0, 0.98, 0, hang); sph(0.14, '#ffd23f', 0, 1.14, 0, hang)
		const pin = grp(0, 0, 0, hang); const cols = ['#ff4d6d', '#ffd23f', '#4cd964', '#3a8bff', '#ff9f1c', '#ff6fc4']
		const body = capsule(1.15, 1.2, '#ff6fc4', 0, -0.2, 0, pin); body.rotation.z = Math.PI / 2
		for (let k = 0; k < 5; k++) torus(1.17, 0.17, cols[k], -0.9 + k * 0.45, -0.2, 0, pin).rotation.y = Math.PI / 2
		const neck = capsule(0.55, 1.3, '#ffd23f', 1.05, 0.9, 0, pin); neck.rotation.z = -0.15
		const hd = grp(1.3, 1.95, 0.1, pin); sph(0.8, '#fff3d0', 0, 0, 0, hd); sph(1, '#ffffff', 0.1, -0.25, 0.6, hd).scale.set(0.45, 0.36, 0.31); sph(0.13, '#ff7a9c', 0.1, -0.12, 0.95, hd)
		;[-1, 1].forEach((s) => { cone(0.2, 0.75, '#ff6fc4', s * 0.42, 0.85, 0, hd).rotation.z = -s * 0.2; eye(hd, s * 0.35, 0.2, 0.7, 1.6); const ch = sph(1, '#ffb0c4', s * 0.55, -0.15, 0.6, hd); ch.scale.set(0.15, 0.09, 0.06) })
		for (const x of [-1, 0.7]) for (const z of [-0.55, 0.55]) { capsule(0.27, 0.8, '#4cd964', x, -1.5, z, pin); cyl(0.3, 0.3, 0.22, '#9b5cff', x, -2.05, z, pin) }
		for (let k = 0; k < 8; k++) { const f = cyl(0.05, 0.05, 0.8, cols[k % 6], -1.85, -0.2 - (k % 3) * 0.25, (k - 4) * 0.1, pin, 5); f.rotation.z = -0.5 }
		const sw = { x: 0, z: 0, vx: 0, vz: 0, spin: 0 }; let damp = true
		S.tick((dt) => { const k = damp ? 2.6 : 0.35; for (const a of ['x', 'z']) { sw['v' + a] += (-5.5 * Math.sin(sw[a]) - sw['v' + a] * k) * dt; sw[a] += sw['v' + a] * dt } rope.rotation.z = sw.x; rope.rotation.x = sw.z; sw.spin *= Math.max(0, 1 - dt * (damp ? 3 : 0.6)); hang.rotation.y += sw.spin * dt; if (damp) hang.rotation.y *= Math.max(0, 1 - dt * 3) })
		const candy = (count, power = 1) => { const at = v3(); hang.getWorldPosition(at); for (let i = 0; i < count; i++) { const c = box(0.28, 0.2, 0.2, pick(PAL), at.x, at.y, at.z, S.scene, 0.06); const v = v3(rand(-1, 3 + power * 6), rand(0, 7 * power), rand(-2, 5)); S.tick((dt) => { if (c.position.y <= 0.1 && v.y < 0) { if (v.y > -2) { c.position.y = 0.1; return } v.y *= -0.4; v.x *= 0.6; v.z *= 0.6 } v.y -= 16 * dt; c.position.addScaledVector(v, dt); c.rotation.x += dt * 8 }) } }
		// scores: the winner hits hardest; everyone else lower, all different
		const score = {}; let top = Math.floor(rand(88, 100)); order.forEach((tm) => { score[tm.id] = Math.max(1, top); top -= Math.floor(rand(3, 12)) })
		const turns = shuffle(teams)
		const C = turns.map((team, i) => { const c = S.char(team); c.position.set(-6.5 - Math.floor(i / 4) * 1.5, 0, (i % 4) * 1.7 - 1); c.rotation.y = Math.PI / 2; return c })
		S.fit([v3(-9, 0, -2), v3(7, 0, 4), v3(0, 9.5, -1)], { pitch: 0.3, pad: 1.0, min: 9, snap: true })
		S.status('🪅 いちばん つよく たたいたら かち！'); await S.wait(1.2)
		const hits = []
		// big, clear scoreboard: every hit so far, highest first, with a bar and a crown on the leader
		const sb = document.createElement('div'); sb.className = 'pscore'; S.el.appendChild(sb); const ros = S.el.querySelector('.roster'); ros.style.visibility = 'hidden'
		const pop = document.createElement('div'); pop.className = 'ppop'; S.el.appendChild(pop)
		const board = (last) => {
			const rows = [...hits].sort((a, b) => b.p - a.p)
			sb.innerHTML = `<h4>🪅 パワー <small>${hits.length}/${n}</small></h4>` + rows.map((h, i) => `<div class="${i === 0 ? 'lead' : ''}${h === last ? ' new' : ''}" style="--c:${h.team.color};--w:${h.p}%"><b>${i === 0 ? '👑' : i + 1}</b><span>${h.team.name}</span><em>${h.p}</em><i></i></div>`).join('')
			hits.forEach((h) => S.tagOf(h.team)?.d.classList.toggle('gold', h === rows[0]))
		}
		// few teams: everyone gets more swings (best swing counts), so 2 or 3 teams still get a proper game
		const SW = n <= 2 ? 3 : n <= 3 ? 2 : 1
		const swings = {}; teams.forEach((tm) => { const best = score[tm.id]; const a = Array.from({ length: SW }, () => Math.max(1, Math.floor(best * rand(0.4, 0.93)))); a[Math.floor(Math.random() * SW)] = best; swings[tm.id] = a })
		for (let q = 0; q < n * SW; q++) {
			const k = q % n; const rd = Math.floor(q / n)
			if (SW > 1 && k === 0) { S.banner(`ラウンド ${rd + 1}`, '#ffd23f'); sfx.horn(); await S.wait(0.9) }
			const c = C[k]; const team = turns[k]; const u = c.userData; const p = swings[team.id][rd]; const K = p / 100
			S.status(`🪅 ${jn(team)}の ばん…`); damp = true
			// a striped bat in hand
			const bat = grp(0.6, 1.15, 0.25, u.body); const stick = grp(0, 0, 0, bat); capsule(0.17, 0.9, '#ffd23f', 0, 0.5, 0, stick); for (const y of [0.25, 0.55, 0.85]) torus(0.18, 0.06, '#ff3b81', 0, y, 0, stick).rotation.x = Math.PI / 2
			bat.rotation.z = 0.5
			hold(c, bat, 1, (b) => [-0.35, 1.4 + (b.rotation.z + 1.2) * 0.32]) // the arm follows the bat round
			u.mode = 'run'; c.rotation.y = Math.PI / 2; await S.hop(c, v3(-3.7, 0, -0.6), 1.5, 0.7); u.mode = 'idle'; c.rotation.y = 1.1
			// wind up: the harder the hit, the longer the wind-up
			await S.anim(0.5 + K * 0.5, (q) => { bat.rotation.z = 0.5 + q * (1.4 + K) ; u.wobZ = Math.sin(q * 20) * 0.1 * K })
			sfx.whoosh(); await S.hop(c, v3(-3.5, 0, -0.6), 2.1, 0.26)
			await S.anim(0.13, (q) => { bat.rotation.z = (1.9 + K) * (1 - q) - q * 1.2 })
			damp = false; sw.vx = 0.2 + K * K * 2.6 + K * 0.5; sw.vz = rand(-0.5, 0.5) * K; sw.spin = K * K * 9; S.shake = K * K * 0.8
			p > 20 ? sfx.splat() : sfx.pop(); sfx.thud(); if (p > 60) sfx.coin(); if (p > 80) sfx.boom()
			candy(Math.round(K * K * 22), K); const at = v3(); hang.getWorldPosition(at); S.burst(at.clone().add(v3(-1.4, 0, 0.6)), '#fff6a8', 6 + Math.round(p / 5), 3 + K * 7, { size: 0.12 + K * 0.25 })
			pin.scale.set(1 - K * 0.22, 1 + K * 0.15, 1 + K * 0.15); S.anim(0.35, (q) => pin.scale.set(1 - K * 0.22 * (1 - q), 1 + K * 0.15 * (1 - q), 1 + K * 0.15 * (1 - q)))
			S.banner(p > 85 ? 'ドカーン！！' : p > 55 ? 'バシッ！' : p > 25 ? 'ゴツン！' : 'ポン…', p > 55 ? '#ff4d6d' : '#7af6ff')
			const others = hits.filter((h) => h.team !== team); const lead = !others.length || p > Math.max(...others.map((h) => h.p))
			let me = hits.find((h) => h.team === team); const better = !me || p > me.p; if (!me) { me = { team, p }; hits.push(me) } else if (better) me.p = p
			S.status(lead && better ? `👑 ${jn(team)}は ${p}てん！ トップ！` : `${jn(team)}は ${p}てん！`); board(me)
			pop.innerHTML = `<b>${p}</b>${lead && better ? '<small>👑 トップ！</small>' : ''}`; pop.style.setProperty('--c', team.color); pop.classList.remove('on'); void pop.offsetWidth; pop.classList.add('on')
			const tg = S.tagOf(team); tg.d.textContent = `${team.name} ${me.p}`
			await S.anim(0.2, (q) => { bat.rotation.z = -1.2 - q * 0.4 })
			await S.hop(c, v3(-4.6, 0, -0.2), 0.4, 0.35); u.mode = 'cheer'
			await S.wait(0.6 + K * 0.6)
			u.body.remove(bat); u.mode = 'run'
			const spot = v3(4 + (k % 5) * 1.5, 0, Math.floor(k / 5) * 1.6 - 0.4); if (rd < SW - 1) spot.set(-6.5 - Math.floor(k / 4) * 1.5, 0, (k % 4) * 1.7 - 1); c.rotation.y = Math.atan2(spot.x - c.position.x, spot.z - c.position.z)
			S.hop(c, spot, 2, 0.8).then(() => { c.rotation.y = rd < SW - 1 ? Math.PI / 2 : -Math.PI / 2; u.mode = 'idle' })
			await S.wait(0.5)
		}
		await S.wait(0.8)
		hang.visible = false; candy(90, 1.3); sfx.boom(); S.banner('パーン！', '#ffd23f'); S.shake = 0.8
		const at = v3(); hang.getWorldPosition(at); S.confetti(at)
		const best = [...hits].sort((a, b) => b.p - a.p); best.forEach((h) => S.place(h.team)); sb.remove(); pop.remove(); ros.style.visibility = ''
		const w = C[turns.indexOf(best[0].team)]; w.userData.mode = 'cheer'; S.status(`🏆 ${jn(best[0].team)}が いちばん つよかった！`)
		await S.wait(2.4)
	}
}
