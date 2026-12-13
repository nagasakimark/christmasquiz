// Lava Tiles: the floor rumbles, tiles drop into the lava. Last bean standing wins.
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, grp, plane, rock, glow, sfx, victims, rounds, MULTI, PAL, jn } from '../engine.js'

export default {
	title: 'Lava Tiles', emoji: '🟪',
	async run (S, teams, order) {
		const n = teams.length; const N = Math.max(4, Math.ceil(Math.sqrt(n * 1.8))); const G = 2.5; const half = (N - 1) * G / 2
		S.sky('#3a1255', '#ff7a3a', false)
		const lava = plane(300, 300, glow('#ff6a1a'), 0, -8, 0); S.add(lava)
		for (let i = 0; i < 60; i++) { const p = new THREE.Mesh(new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), glow(pick(['#ff9f1c', '#ffc400', '#e63900']))); p.position.set(rand(-35, 35), -7.9 + i * 0.001, rand(-35, 25)); const s = rand(0.8, 3); const ph = rand(6); S.add(p); S.tick((dt, t) => p.scale.setScalar(s * (1 + Math.sin(t * 2 + ph) * 0.25))) }
		for (let i = 0; i < 24; i++) { const a = i * 0.27 + 3.2; const d = half + rand(15, 22); const r = rock(rand(2, 4), '#6a3955'); r.position.set(Math.cos(a) * d, -8.3, Math.sin(a) * d); S.deco(r) }
		S.tick(() => { if (Math.random() < 0.25) S.puff(v3(rand(-half - 6, half + 6), -8, rand(-half - 6, half + 4)), '#ffc400', v3(0, rand(2, 5), 0), { size: 0.2, life: 1.2, grow: 0.3 }) })
		const tiles = []; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const home = v3(r * G - half, 0, c * G - half); const g = grp(home.x, 0, home.z, S.scene); const col = PAL[(r + c * 3) % PAL.length]; const m = box(2.25, 0.7, 2.25, col, 0, -0.35, 0, g, 0.32); cyl(0.75, 1.05, 7.6, '#4a2a3f', 0, -4.5, 0, g, 10); box(1.5, 0.06, 1.5, '#ffffff', 0, 0.01, 0, g, 0.3).scale.setScalar(0.35); tiles.push({ g, m, col, home, who: null, i: tiles.length, gone: false }) }
		S.tick((dt, t) => tiles.forEach((tl) => { if (!tl.gone) { tl.g.position.y = Math.sin(t * 2 + tl.i) * 0.07; if (tl.who && !tl.who.hop && !tl.who.dead) tl.who.c.position.y = tl.g.position.y } }))
		const B = teams.map((team) => ({ team, c: S.char(team), tile: null, dead: false, hop: false }))
		shuffle(tiles).slice(0, n).forEach((tl, i) => { tl.who = B[i]; B[i].tile = tl; B[i].c.position.copy(tl.home) })
		S.fit([v3(-half - 1.4, 0, -half - 1.4), v3(half + 1.4, 2.2, half + 1.4)], { pitch: 0.95, pad: 1.1, min: 8, snap: true })
		const alive = () => B.filter((b) => !b.dead)
		const jump = (b, tl) => { b.tile.who = null; tl.who = b; b.tile = tl; b.hop = true; b.c.userData.mode = 'run'; b.c.rotation.y = Math.atan2(tl.home.x - b.c.position.x, tl.home.z - b.c.position.z); return S.hop(b.c, tl.home.clone(), 2.2, 0.5).then(() => { b.hop = false; b.c.userData.mode = 'idle'; b.c.rotation.y = 0; sfx.thud() }) }
		await S.wait(1)
		let clear = false
		for (const group of rounds(victims(order), { multi: 0.3, max: 3 })) {
			const vs = group.map((tm) => B.find((b) => b.team === tm))
			const free = tiles.filter((t) => !t.gone)
			const spare = free.length - alive().length
			const extra = shuffle(free.filter((t) => !t.who)).slice(0, Math.max(0, Math.min(3, spare - 3)))
			// a lucky escape: someone on a doomed tile jumps clear, and a victim takes the drop instead
			let dodger = null
			if (!vs.length) dodger = pick(alive())
			else if (!clear && alive().length > 3 && Math.random() < 0.35) { dodger = pick(alive().filter((b) => !vs.includes(b))); clear = true }
			S.status('🌋 ゆかが ゆれてる… ジャンプ！')
			let ticks = 0
			await S.anim(alive().length > 12 ? 0.8 : 1.3, (k) => { free.forEach((t) => { t.g.position.x = t.home.x + Math.sin(k * 80 + t.i) * 0.05 }); [...vs.map((v) => v.tile), ...extra, dodger?.tile].filter(Boolean).forEach((t) => { t.m.material = (Math.floor(k * 10) % 2) ? mat2(t.col) : mat2('#ffffff') }); if (k * 7 > ticks) { ticks++; sfx.tick(ticks) } })
			free.forEach((t) => { t.g.position.x = t.home.x })
			const doomed = [...vs.map((v) => v.tile), ...extra]
			if (dodger) { const safe = tiles.filter((t) => !t.gone && !t.who && !doomed.includes(t)); if (safe.length) { const was = dodger.tile; was.m.material = mat2(was.col); jump(dodger, pick(safe)); S.status(`😅 ${jn(dodger.team)}が ジャンプで セーフ！`) } }
			// some others hop to new tiles too
			shuffle(alive().filter((b) => !vs.includes(b) && b !== dodger)).slice(0, Math.ceil(alive().length * 0.4)).forEach((b) => { const opts = tiles.filter((t) => !t.gone && !t.who && !doomed.includes(t) && t.home.distanceTo(b.tile.home) < G * 2.3); if (opts.length) jump(b, pick(opts)) })
			if (vs.length > 1) S.banner(`${MULTI[vs.length]} おちる！`, '#ff6a1a'); else if (vs.length) S.banner('おちる！', '#ff6a1a'); else S.banner('セーフ！', '#4cd964')
			sfx.boom(); S.shake = 0.4
			vs.forEach((v) => { v.dead = true; v.c.userData.mode = 'scared'; S.out(v.team) })
			await Promise.all(doomed.map((t, i) => { t.gone = true; const who = vs.find((v) => v.tile === t); S.burst(t.home.clone(), '#ff9f1c', 10, 4); return S.anim(1.15, (k) => { t.g.position.y = -9 * k * k; t.g.rotation.x = k * (i ? 1.4 : 0.35); if (who) { who.c.position.set(t.home.x, t.g.position.y, t.home.z); who.c.rotation.z = Math.sin(k * 14) * 0.25 } }).then(() => { t.g.visible = false; if (who) { who.c.visible = false; sfx.splash(); S.burst(v3(t.home.x, -7.6, t.home.z), '#ffc400', 24, 8) } }) }))
			await S.wait(0.6)
		}
		const w = alive()[0]; w.c.userData.mode = 'cheer'; S.confetti(w.c.position.clone().setY(2)); S.status(`🏆 ${jn(w.team)}が さいごまで のこった！`)
		await S.wait(2.2)
	}
}
import { mat } from '../engine.js'
const mat2 = (c) => mat(c)
