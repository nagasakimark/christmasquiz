import { wheelTrim } from './props.js'
// Christmas version of Catapult: flung down a snowy field toward a giant snowman. Farthest wins.
import { RED, GREEN, GOLD, XBUNT, snowman, xtree, presentPile, snowfall, lights, canePost } from '../xmas.js'
import { pine } from './shapes.js'
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, cone, torus, grp, plane, tree, cloud, balloon, flowers, sign, sfx, ordinal, PAL, jn } from './shapes.js'

export default {
	title: 'Snowy Catapult', emoji: '☃️', xmas: true,
	async run (S, teams, order) {
		const n = teams.length
		S.sky('#5aa9e6', '#eef6ff')
		S.add(plane(500, 300, '#f3f8ff', 40, 0, 0))
		S.add(plane(110, 18, '#e4eefa', 45, 0.01, 0))
		snowfall(S)
		// distance lines, signs and flags
		for (let d = 10; d <= 80; d += 10) {
			S.deco(box(0.21, 0.06, 18, d % 20 ? GREEN : RED, d, 0.03, 0, null, 0.02))
			for (const side of [-1, 1]) {
				for (let j = 1; j < 5; j++) S.deco(box(0.1, 0.03, j === 3 ? 1.1 : 0.6, '#8fbad7', d - j * 2, 0.025, side * 8.3, null, 0.01))
			}
			const s = sign(`${d} m`, { w: 2, h: 0.8, bg: d % 20 ? '#ffffff' : GOLD }); s.position.set(d, 1, 9.4); s.rotation.x = -0.4; S.add(s)
			const cp0 = canePost(3, 0.12); cp0.position.set(d, 0, -9.5); S.deco(cp0); const fl = box(1.6, 1, 0.1, pick(XBUNT), d + 0.8, 2.6, -9.5); S.add(fl); const ph = rand(6); S.tick((dt, t) => { fl.rotation.y = Math.sin(t * 3 + ph) * 0.35 })
		}
		// castle at the end of the field
		const giant = snowman(6, RED); giant.position.set(92, 0, 0); giant.rotation.y = -Math.PI / 2; S.deco(giant)
		const castle = grp(104, 0, -2); S.deco(castle); box(8, 9, 16, '#e6f6ff', 0, 4.5, 0, castle, 0.3); [-9, 9].forEach((z) => { cyl(3, 3, 13, '#f2faff', 0, 6.5, z, castle); cone(3.8, 5, RED, 0, 15.5, z, castle); cyl(0.1, 0.1, 3, '#555', 0, 19, z, castle); box(1.8, 1, 0.1, '#ffd23f', 0.9, 20, z, castle) }); for (let z = -7; z < 8; z += 2.5) box(1.4, 1.4, 1.4, '#e6f6ff', -3.4, 9.6, z, castle); box(0.2, 5, 4, '#a0663f', -4.1, 2.5, 0, castle)
		// windmill
		const bigTree = xtree(4, S); bigTree.position.set(30, 0, -18); S.add(bigTree); const gp = presentPile(4, 1.4); gp.position.set(30, 0, -14.5); S.deco(gp)
		// hot air balloons
		;[[18, 15], [60, 17]].forEach(([x, y]) => { const b = grp(x, y, -24); const col = pick([RED, GREEN]); sph(3, col, 0, 0.4, 0, b).scale.y *= 1.1; const lo = cone(2.2, 2.6, col, 0, -2.6, 0, b, 24); lo.rotation.x = Math.PI; torus(3, 0.22, '#ffffff', 0, 0.4, 0, b).rotation.x = Math.PI / 2; torus(1.9, 0.16, '#ffffff', 0, 2.6, 0, b).rotation.x = Math.PI / 2; [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].forEach(([dx, dz]) => cyl(0.03, 0.03, 1.1, '#5a3a20', dx, -4.3, dz, b, 4)); box(1.3, 1, 1.3, '#a0663f', 0, -5.2, 0, b, 0.1); S.add(b); S.tick((dt, t) => { b.position.y = y + Math.sin(t + x) }) })
		for (let x = -20; x < 100; x += 5) { const tr = pine(rand(1.2, 2), true); tr.position.set(x + rand(-2, 2), 0, -rand(13, 22)); S.deco(tr) }
		for (let x = -10; x < 100; x += 22) { const c = cloud(rand(1.8, 3)); c.position.set(x, rand(14, 20), -rand(25, 40)); S.deco(c) }
		for (let x = 0; x < 95; x += 2.4) { S.deco(box(0.25, 1.2, 0.25, '#ffffff', x, 0.6, -11, null, 0.05), box(2.4, 0.18, 0.12, '#ffffff', x, 0.9, -11, null, 0.03)) }
		// hay stacks (just for show, off the flight line)
		for (let k = 0; k < 6; k++) { const x = 16 + k * 12 + rand(-3, 3); const z = (k % 2 ? 1 : -1) * rand(5, 7); const m = k % 2 ? snowman(rand(0.9, 1.2), pick([RED, GREEN, '#3a8bff'])) : presentPile(3, 1); m.position.set(x, 0, z); S.deco(m) }
		for (let i = 0; i < 60; i++) { let x, z; do { x = rand(-15, 100); z = rand(-25, 25) } while (Math.abs(z) < 9.5 && x > -2); const d = sph(rand(0.5, 1.2), '#ffffff', x, 0, z); d.scale.y = 0.35; S.deco(d) }
		// the catapult cart
		const cart = grp(0, 0, 0, S.scene)
		;[-1.8, 1.8].forEach((z) => { box(5, 0.7, 0.6, RED, 0, 0.9, z, cart); [-1.8, 1.8].forEach((x) => { const w = cyl(0.9, 0.9, 0.5, GREEN, x, 0.9, z * 1.35, cart, 16); w.rotation.x = Math.PI / 2; sph(0.28, GOLD, x, 0.9, z * 1.55, cart) }); box(0.6, 2.6, 0.6, GOLD, 0.6, 2, z * 0.8, cart) })
		const arm = grp(0.6, 3, 0, S.scene); box(5.6, 0.45, 0.7, '#c98b55', -1.6, 0, 0, arm); const cup = cyl(1, 0.7, 0.5, '#ffffff', -4.2, 0.25, 0, arm); box(1.5, 1.5, 1.5, GREEN, 1.4, -0.5, 0, arm)
		wheelTrim(cart, arm)
		// everyone waits in line
		const line = shuffle(teams)
		const C = line.map((team, i) => { const c = S.char(team); c.position.set(-8 - Math.floor(i / 5) * 2, 0, (i % 5 - 2) * 2); c.rotation.y = Math.PI / 2; return c })
		// planned distances: the winner flies farthest; everyone bounces the same amount after landing
		const dist = {}; let d = rand(60, 66); order.forEach((tm) => { dist[tm.id] = d; d -= rand(2.8, 6.5) })
		const results = []
		// the same big, clear scoring as the piñata: a big number for each landing, and a scoreboard on the right
		// (farthest first, with a bar and a crown on the leader)
		const sb = document.createElement('div'); sb.className = 'pscore'; S.el.appendChild(sb); const ros = S.el.querySelector('.roster'); ros.style.visibility = 'hidden'
		const pop = document.createElement('div'); pop.className = 'ppop'; pop.style.left = '50%'; pop.style.top = '30%'; S.el.appendChild(pop)
		const far = Math.max(...Object.values(dist)) + 4
		const board = (last) => {
			const rows = [...results].sort((a, b) => b.d - a.d)
			sb.innerHTML = `<h4>🏹 きょり <small>${results.length}/${n}</small></h4>` + rows.map((r, i) => `<div class="${i === 0 ? 'lead' : ''}${r === last ? ' new' : ''}" style="--c:${r.team.color};--w:${Math.round(clamp(r.d / far, 0.05, 1) * 100)}%"><b>${i === 0 ? '👑' : i + 1}</b><span>${r.team.name}</span><em>${r.d.toFixed(1)}m</em><i></i></div>`).join('')
			results.forEach((r) => S.tagOf(r.team)?.d.classList.toggle('gold', r === rows[0]))
		}
		board()
		const camAt = (x, y, snap, rate = 3) => S.cam(v3(x - 4, y * 0.85 + 7.5, 18), v3(x + 3, y * 0.85 + 1.5, 0), snap ? 50 : rate)
		camAt(-6, 0, true); S.snapCam(S.camPos.clone(), S.camLook.clone())
		S.status('🏹 いちばん とおくまで とぶのは だれ？'); await S.wait(1.2)
		const q = n > 6 ? 0.55 : n > 4 ? 0.8 : 1
		for (let k = 0; k < n; k++) {
			const c = C[k]; const u = c.userData; const team = line[k]
			S.status(`🏹 ${jn(team)}の ばん…`); camAt(-5, 0)
			const cp = v3(); cup.getWorldPosition(cp)
			u.mode = 'run'; const st = c.position.clone(); const foot = v3(cp.x - 1.6, 0, 0); c.rotation.y = Math.atan2(foot.x - st.x, foot.z - st.z)
			await S.anim(0.55 * q, (k) => { c.position.lerpVectors(st, foot, k) })
			c.rotation.y = Math.PI / 2; await S.hop(c, v3(cp.x, cp.y + 0.15, cp.z), 2.2, 0.5 * q)
			u.mode = 'scared'; c.rotation.y = Math.PI / 2
			const follow = S.tick(() => { cup.getWorldPosition(cp); c.position.copy(cp).add(v3(0, 0.15, 0)) })
			await S.wait(0.5 * q)
			sfx.boing(); sfx.whoosh()
			await S.anim(0.18, (q) => { arm.rotation.z = -q * 1.5 })
			follow()
			S.anim(0.3, (q) => { arm.rotation.z = -1.5 * (1 - q) })
			// the flight
			const from = c.position.clone(); const D = dist[team.id]; const z = rand(-3, 3); const K = rand(12, 17); const spin = pick([-1, 1]) * rand(7, 11)
			u.mode = 'rag'; u.pose = true; S.status('🚀 ビューン！')
			let fx = 0
			await S.anim((0.8 + D * 0.014) * (q < 1 ? 0.85 : 1), (qq) => { const q2 = qq
				c.position.set(from.x + (D - from.x) * q2, from.y * (1 - q2) + Math.sin(q2 * Math.PI) * K, from.z + (z - from.z) * q2)
				u.body.rotation.x = q2 * spin; u.body.rotation.z = Math.sin(q2 * 9) * 0.8
				camAt(c.position.x, c.position.y, false, 10)
				if ((fx += 1) % 4 === 0) S.puff(c.position.clone().add(v3(0, 1, 0)), '#ffffff', v3(0, 0, 0), { size: 0.15, life: 0.5 })
			})
			S.banner(D > 52 ? 'すごい！' : D < 20 ? 'ポフッ！' : 'ボフッ！', D > 52 ? '#ffd23f' : '#7ad0ff'); sfx.splat(); sfx.thud(); S.shake = 0.3
			S.burst(c.position.clone(), '#ffffff', 26, 6, { size: 0.26 }); const sd = sph(1.1, '#ffffff', c.position.x, 0, c.position.z, S.scene); sd.scale.y = 0.4
			await new Promise((res) => S.ragdoll(c, v3(5, 6, 0), { floor: 0, life: 1.4, hide: false, then: res }))
			S.standUp(c); c.rotation.set(0, 0, 0); u.mode = 'cheer'
			const res = { team, d: c.position.x }; const lead = !results.length || res.d > Math.max(...results.map((r) => r.d)); results.push(res); board(res)
			S.status(lead ? `👑 ${jn(team)}: ${res.d.toFixed(1)} m！ トップ！` : `📏 ${jn(team)}: ${res.d.toFixed(1)} m`)
			pop.innerHTML = `<b>${res.d.toFixed(1)}m</b>${lead ? '<small>👑 トップ！</small>' : ''}`; pop.style.setProperty('--c', team.color); pop.classList.remove('on'); void pop.offsetWidth; pop.classList.add('on'); if (lead) sfx.coin()
			const tg = S.tagOf(team); if (tg) tg.d.textContent = `${team.name} ${res.d.toFixed(1)}m`
			const flag = grp(c.position.x, 0, c.position.z - 1.2, S.scene); cyl(0.04, 0.04, 1.6, '#ffffff', 0, 0.8, 0, flag); box(0.6, 0.4, 0.04, team.color, 0.3, 1.35, 0, flag)
			await S.wait(0.6 * q); u.mode = 'run'; const side = k % 2 ? 1 : -1; await S.hop(c, v3(c.position.x, 0, side * rand(5, 7.5)), 1, 0.5); c.rotation.y = 0; u.mode = 'idle'
		}
		const best = [...results].sort((a, b) => b.d - a.d)[0]; const w = C[line.indexOf(best.team)]
		w.userData.mode = 'cheer'; S.status(`🏆 ${jn(best.team)}が いちばん とおくまで とんだ！`); S.confetti(w.position.clone().setY(2))
		camAt(w.position.x, 0)
		;[...results].sort((a, b) => b.d - a.d).forEach((r) => S.place(r.team)); sb.remove(); pop.remove(); ros.style.visibility = ''
		await S.wait(2.2)
	}
}
