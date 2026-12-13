// Christmas version of Piñata: the Christmas Cracker. Each team pulls a giant cracker with a snowman;
// the harder the pull, the bigger the BANG and the more sweets. Strongest pull wins.
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, cone, torus, capsule, grp, plane, flatDisc, cloud, bunting, eye, sfx, jn, hold } from '../engine.js'
import { RED, GREEN, GOLD, XBUNT, xtree, snowman, presentPile, canePost, lights, snowfall, house } from '../xmas.js'

const CR_COLS = [[RED, GOLD], [GREEN, GOLD], ['#3a8bff', '#ffffff'], [GOLD, RED], ['#9b5cff', GOLD]]
// a giant cracker lying along x: two halves (so it can split), with frilly ends; y = height of its middle
function cracker (k = 0) {
	const [c, b] = CR_COLS[k % CR_COLS.length]
	const g = grp(); const halves = [-1, 1].map((s) => {
		const h = grp(0, 0, 0, g)
		const body = cyl(0.5, 0.5, 1.6, c, s * 0.8, 0, 0, h, 24); body.rotation.z = Math.PI / 2
		for (const x of [0.25, 1.35]) { const r = torus(0.51, 0.06, b, s * x, 0, 0, h); r.rotation.y = Math.PI / 2 }
		const neck = cyl(0.22, 0.5, 0.35, c, s * 1.77, 0, 0, h, 18); neck.rotation.z = -s * Math.PI / 2
		const end = cyl(0.55, 0.22, 0.7, c, s * 2.28, 0, 0, h, 18); end.rotation.z = -s * Math.PI / 2
		for (let q = 0; q < 8; q++) { const a = q / 8 * Math.PI * 2; const f = cone(0.09, 0.22, b, s * 2.68, Math.cos(a) * 0.52, Math.sin(a) * 0.52, h, 4); f.rotation.z = -s * Math.PI / 2 }
		return h
	})
	const st = sph(0.22, b, 0, 0, 0.5, g); st.scale.z = 0.3
	return { g, halves }
}
// a paper crown in a colour
function crown (c) { const g = grp(); cyl(0.42, 0.42, 0.22, c, 0, 0, 0, g, 16); for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; cone(0.12, 0.25, c, Math.cos(a) * 0.4, 0.22, Math.sin(a) * 0.4, g, 4) } return g }

export default {
	title: 'Christmas Cracker', emoji: '🎉', xmas: true,
	async run (S, teams, order) {
		const n = teams.length
		S.sky('#5aa9e6', '#fff0f4')
		S.add(plane(400, 400, '#f3f8ff'))
		S.add(flatDisc(9, '#e8293b', 0, 0.02, 0)); S.add(flatDisc(8.6, '#c41f30', 0, 0.025, 0))
		for (let i = 0; i < 120; i++) { const c = box(0.22, 0.02, 0.12, pick(XBUNT), rand(-8, 8), 0.04, rand(-6, 7), null, 0.005); c.rotation.y = rand(6); c.castShadow = false; S.deco(c) }
		// a party under fairy lights: candy-cane posts, a tree, presents, houses
		;[-1, 1].forEach((s) => { const p = canePost(9, 0.4); p.position.set(s * 7, 0, -2.5); S.deco(p) })
		lights(S, [v3(-7, 8.8, -2.5), v3(7, 8.8, -2.5)], { sag: 1.6, gap: 0.45, r: 0.16 })
		const bu = bunting(14, XBUNT); bu.position.set(0, 8.4, -2.6); S.add(bu)
		const tr = xtree(3, S); tr.position.set(8.5, 0, -7); S.add(tr); const pp = presentPile(4, 1.1); pp.position.set(8.5, 0, -4); S.deco(pp)
		for (let i = 0; i < 6; i++) { const h = house(S, rand(4.5, 6), rand(3.5, 5), 4); h.position.set(-24 + i * 9 + rand(-1, 1), 0, -22 - rand(0, 4)); S.deco(h) }
		for (let i = 0; i < 7; i++) { const c = cloud(rand(2, 3)); c.position.set(rand(-40, 40), rand(15, 22), rand(-50, -25)); S.deco(c) }
		snowfall(S)
		// the snowman who holds the other end
		const pal = grp(3.6, 0, 0, S.scene); const sm = snowman(0.85, GREEN); sm.rotation.y = -Math.PI / 2; pal.add(sm)
		const CY = 1.2 // height of the cracker
		let cr = null; let made = 0
		const newCracker = async () => { cr = cracker(made++); cr.g.position.set(0, CY, -6); S.add(cr.g); await S.anim(0.45, (k) => { cr.g.position.z = -6 + k * 6; cr.g.position.y = CY + Math.sin(k * Math.PI) * 1.2; cr.g.rotation.x = (1 - k) * 3 }) }
		const sweets = (count, power, at) => { for (let i = 0; i < count; i++) { const c = box(0.26, 0.18, 0.18, pick([RED, GREEN, GOLD, '#3a8bff', '#ff6fd0', '#ffffff']), at.x, at.y, at.z, S.scene, 0.06); const v = v3(rand(-3, 3) * (0.5 + power), rand(2, 7 * power + 2), rand(-1, 4)); S.tick((dt) => { if (c.position.y <= 0.1 && v.y < 0) { if (v.y > -2) { c.position.y = 0.1; return } v.y *= -0.4; v.x *= 0.6; v.z *= 0.6 } v.y -= 16 * dt; c.position.addScaledVector(v, dt); c.rotation.x += dt * 8 }) } }
		await newCracker()
		// scores: the winner hits hardest; everyone else lower, all different
		const score = {}; let top = Math.floor(rand(88, 100)); order.forEach((tm) => { score[tm.id] = Math.max(1, top); top -= Math.floor(rand(3, 12)) })
		const turns = shuffle(teams)
		const C = turns.map((team, i) => { const c = S.char(team); c.position.set(-7 - Math.floor(i / 4) * 1.5, 0, (i % 4) * 1.7 - 1.5); c.rotation.y = Math.PI / 2; return c })
		S.fit([v3(-9.5, 0, -2.5), v3(7, 0, 4), v3(0, 6, -1)], { pitch: 0.3, pad: 1.0, min: 9, snap: true })
		S.status('🎉 いちばん つよく ひっぱったら かち！'); await S.wait(1.2)
		const hits = []
		// big, clear scoreboard: every hit so far, highest first, with a bar and a crown on the leader
		const sb = document.createElement('div'); sb.className = 'pscore'; S.el.appendChild(sb); const ros = S.el.querySelector('.roster'); ros.style.visibility = 'hidden'
		const pop = document.createElement('div'); pop.className = 'ppop'; S.el.appendChild(pop)
		const board = (last) => {
			const rows = [...hits].sort((a, b) => b.p - a.p)
			sb.innerHTML = `<h4>🎉 パワー <small>${hits.length}/${n}</small></h4>` + rows.map((h, i) => `<div class="${i === 0 ? 'lead' : ''}${h === last ? ' new' : ''}" style="--c:${h.team.color};--w:${h.p}%"><b>${i === 0 ? '👑' : i + 1}</b><span>${h.team.name}</span><em>${h.p}</em><i></i></div>`).join('')
			hits.forEach((h) => S.tagOf(h.team)?.d.classList.toggle('gold', h === rows[0]))
		}
		// few teams: everyone gets more swings (best swing counts), so 2 or 3 teams still get a proper game
		const SW = n <= 2 ? 3 : n <= 3 ? 2 : 1
		const swings = {}; teams.forEach((tm) => { const best = score[tm.id]; const a = Array.from({ length: SW }, () => Math.max(1, Math.floor(best * rand(0.4, 0.93)))); a[Math.floor(Math.random() * SW)] = best; swings[tm.id] = a })
		for (let q = 0; q < n * SW; q++) {
			const k = q % n; const rd = Math.floor(q / n)
			if (SW > 1 && k === 0) { S.banner(`ラウンド ${rd + 1}`, '#ffd23f'); sfx.horn(); await S.wait(0.9) }
			const c = C[k]; const team = turns[k]; const u = c.userData; const p = swings[team.id][rd]; const K = p / 100
			S.status(`🎉 ${jn(team)}の ばん…`)
			// walk to the end of the cracker and hold it with both hands
			u.mode = 'run'; c.rotation.y = Math.atan2(-3.4 - c.position.x, 0 - c.position.z); await S.hop(c, v3(-3.4, 0, 0), 1.2, 0.6)
			c.rotation.y = Math.PI / 2; u.mode = 'idle'
			const grips = [0, 1].map((side) => { const g = grp(0, 0, 0, u.body); hold(c, g, side, () => [-1.45, side ? 0.12 : -0.12]); return g })
			await S.wait(0.3)
			// tug of war: the harder the pull, the longer and wobblier the tug
			const T = 0.7 + K * 0.9; sfx.whoosh()
			await S.anim(T, (q2) => {
				const pull = Math.sin(Math.min(1, q2 * 1.4) * Math.PI / 2); const wob = Math.sin(q2 * 30) * 0.06 * (0.3 + K)
				u.pose = true; u.body.rotation.x = -0.4 * pull + wob; pal.rotation.z = -0.25 * pull - wob; c.position.x = -3.4 - pull * 0.35; pal.position.x = 3.6 + pull * 0.35
				cr.halves[0].position.x = -pull * 0.25 + wob; cr.halves[1].position.x = pull * 0.25 - wob
			})
			// BANG
			const at = cr.g.position.clone(); sfx.bang(); if (p > 60) sfx.boom(); sfx.jingle(); S.shake = 0.25 + K * K * 0.7
			S.burst(at.clone(), ['#fff6a8', GOLD, '#ffffff'], 10 + Math.round(p / 4), 3 + K * 7, { size: 0.1 + K * 0.2 })
			sweets(Math.round(3 + K * K * 22), K, at)
			const old = cr; const hl = old.halves[0]; const hr = old.halves[1]; const sp = 2 + K * 6
			S.anim(0.9, (q2) => { hl.position.set(-0.25 - q2 * sp, Math.sin(q2 * Math.PI) * 1.5 * K, 0); hl.rotation.z = q2 * 2.5; hr.position.set(0.25 + q2 * sp, Math.sin(q2 * Math.PI) * 1.5 * K, 0); hr.rotation.z = -q2 * 2.5 }).then(() => S.scene.remove(old.g))
			const cw = crown(team.color); cw.position.copy(at); S.add(cw); S.anim(1.2, (q2) => { cw.position.y = at.y + Math.sin(q2 * Math.PI) * (2 + K * 4) - q2 * (at.y - 0.12); cw.rotation.y = q2 * 8; cw.rotation.x = Math.sin(q2 * 12) * 0.3 * (1 - q2) }).then(() => { cw.position.y = 0.12; cw.rotation.x = 0 })
			u.pose = false; u.body.rotation.x = 0; pal.rotation.z = 0; grips.forEach((g) => u.body.remove(g))
			await S.anim(0.25, (q2) => { c.position.x = -3.75 - q2 * 0.6; pal.position.x = 3.95 + q2 * 0.3 })
			S.banner(p > 85 ? 'ドッカーン！！' : p > 55 ? 'パーン！' : p > 25 ? 'ポン！' : 'ぷすっ…', p > 55 ? '#ff4d6d' : '#7af6ff')
			const others = hits.filter((h) => h.team !== team); const lead = !others.length || p > Math.max(...others.map((h) => h.p))
			let me = hits.find((h) => h.team === team); const better = !me || p > me.p; if (!me) { me = { team, p }; hits.push(me) } else if (better) me.p = p
			S.status(lead && better ? `👑 ${jn(team)}は ${p}てん！ トップ！` : `${jn(team)}は ${p}てん！`); board(me)
			pop.innerHTML = `<b>${p}</b>${lead && better ? '<small>👑 トップ！</small>' : ''}`; pop.style.setProperty('--c', team.color); pop.classList.remove('on'); void pop.offsetWidth; pop.classList.add('on')
			const tg = S.tagOf(team); tg.d.textContent = `${team.name} ${me.p}`
			u.mode = 'cheer'; await S.wait(0.6 + K * 0.6)
			u.mode = 'run'
			const spot = v3(5 + (k % 5) * 1.5, 0, Math.floor(k / 5) * 1.6 + 1.8); if (rd < SW - 1) spot.set(-7 - Math.floor(k / 4) * 1.5, 0, (k % 4) * 1.7 - 1.5); c.rotation.y = Math.atan2(spot.x - c.position.x, spot.z - c.position.z)
			S.hop(c, spot, 2, 0.8).then(() => { c.rotation.y = rd < SW - 1 ? Math.PI / 2 : -Math.PI / 2; u.mode = 'idle' })
			pal.position.x = 3.6
			await newCracker()
		}
		await S.wait(0.8)
		// one last giant cracker for everyone
		S.status('🎉 さいごに みんなで パーン！'); await S.anim(0.5, (q2) => { cr.g.scale.setScalar(1 + q2 * 0.6); cr.g.rotation.x = Math.sin(q2 * 30) * 0.1 })
		const at = cr.g.position.clone(); cr.g.visible = false; sweets(90, 1.3, at); sfx.bang(); sfx.boom(); S.banner('パーン！', '#ffd23f'); S.shake = 0.8
		S.confetti(at)
		const best = [...hits].sort((a, b) => b.p - a.p); best.forEach((h) => S.place(h.team)); sb.remove(); pop.remove(); ros.style.visibility = ''
		const w = C[turns.indexOf(best[0].team)]; w.userData.mode = 'cheer'; S.status(`🏆 ${jn(best[0].team)}が いちばん つよかった！`)
		await S.wait(2.4)
	}
}
