import { floe, crack } from './paint.js'
// Christmas version of Lava Tiles: Thin Ice. The ice creaks, floes crack and sink into the lake. Last one standing wins.
import { xtree, snowman, house, snowfall, lights, RED, GOLD } from '../xmas.js'
import { pine, cone } from './shapes.js'
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, grp, plane, rock, glow, sfx, victims, rounds, MULTI, PAL, jn } from './shapes.js'

export default {
	title: 'Thin Ice', emoji: '🧊', xmas: true,
	async run (S, teams, order) {
		const n = teams.length; const N = Math.max(4, Math.ceil(Math.sqrt(n * 1.8))); const G = 2.5; const half = (N - 1) * G / 2
		S.sky('#5aa9e6', '#eef7ff', false)
		// a frozen lake: dark water between the floes, snowy shores with trees, snowmen and a cabin
		S.add(plane(300, 300, new THREE.MeshStandardMaterial({ color: '#1c5aa0', roughness: 0.12, metalness: 0.1 }), 0, -0.75, 0))
		for (let i = 0; i < 40; i++) { const f = new THREE.Mesh(new THREE.CircleGeometry(1, 7).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#e6f6ff', roughness: 0.3 })); let x, z; do { x = rand(-30, 30); z = rand(-30, 22) } while (Math.abs(x) < half + 2 && Math.abs(z) < half + 2); f.position.set(x, -0.7, z); f.scale.setScalar(rand(0.5, 1.6)); S.add(f); const ph = rand(6); S.tick((dt, t) => { f.position.y = -0.7 + Math.sin(t * 1.5 + ph) * 0.03 }) }
		const shore = half + 12
		S.add(plane(300, 60, '#f3f8ff', 0, -0.4, -shore - 30))
		for (let k = 0; k < 26; k++) { const t = k % 4 ? pine(rand(1.6, 2.6), true) : xtree(rand(1.8, 2.4)); t.position.set(rand(-40, 40), -0.4, -shore - rand(2, 16)); S.deco(t) }
		for (let k = 0; k < 3; k++) { const m = snowman(rand(1.2, 1.6)); m.position.set(-12 + k * 12 + rand(-3, 3), -0.4, -shore - 1.5); S.deco(m) }
		const cab = house(S, 7, 4.5, 5, '#8a5a3b'); cab.position.set(16, -0.4, -shore - 8); S.deco(cab)
		snowfall(S)
		const tiles = []; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const home = v3(r * G - half, 0, c * G - half); const g = grp(home.x, 0, home.z, S.scene); const col = ['#91dcff', '#8cd6f6', '#b9ecff', '#7ecbee'][(r + c * 3) % 4]; const m = box(2.3, 0.55, 2.3, col, 0, -0.3, 0, g, 0.3); floe(g); tiles.push({ g, m, col, home, who: null, i: tiles.length, gone: false }) }
		S.tick((dt, t) => tiles.forEach((tl) => { if (!tl.gone) { tl.g.position.y = Math.sin(t * 1.6 + tl.i) * 0.04; if (tl.who && !tl.who.hop && !tl.who.dead) tl.who.c.position.y = tl.g.position.y } }))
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
			S.status('🧊 こおりが ミシミシ… ジャンプ！'); sfx.icecrack()
			const warning = [...vs.map(v => v.tile), ...extra, dodger?.tile].filter(Boolean)
			for (const tile of warning) {
				tile.lines ??= crack(tile.g)
				tile.lines.visible = true
			}
			let ticks = 0
			await S.anim(alive().length > 12 ? 0.8 : 1.3, (k) => { free.forEach((t) => { t.g.position.x = t.home.x + Math.sin(k * 80 + t.i) * 0.05 }); warning.forEach((t) => { t.m.material = (Math.floor(k * 10) % 2) ? mat2(t.col) : mat2('#5c98e6') }); if (k * 7 > ticks) { ticks++; sfx.tick(ticks) } })
			free.forEach((t) => { t.g.position.x = t.home.x })
			const doomed = [...vs.map((v) => v.tile), ...extra]
			if (dodger) dodger.tile.lines.visible = false
			if (dodger) { const safe = tiles.filter((t) => !t.gone && !t.who && !doomed.includes(t)); if (safe.length) { const was = dodger.tile; was.m.material = mat2(was.col); jump(dodger, pick(safe)); S.status(`😅 ${jn(dodger.team)}が ジャンプで セーフ！`) } }
			// some others hop to new tiles too
			shuffle(alive().filter((b) => !vs.includes(b) && b !== dodger)).slice(0, Math.ceil(alive().length * 0.4)).forEach((b) => { const opts = tiles.filter((t) => !t.gone && !t.who && !doomed.includes(t) && t.home.distanceTo(b.tile.home) < G * 2.3); if (opts.length) jump(b, pick(opts)) })
			if (vs.length > 1) S.banner(`${MULTI[vs.length]} ポチャン！`, '#3a8bff'); else if (vs.length) S.banner('ポチャン！', '#3a8bff'); else S.banner('セーフ！', '#4cd964')
			sfx.icecrack(); S.shake = 0.3
			vs.forEach((v) => { v.dead = true; v.c.userData.mode = 'scared'; S.out(v.team) })
			await Promise.all(doomed.map((t, i) => { t.gone = true; const who = vs.find((v) => v.tile === t); S.burst(t.home.clone(), '#ffffff', 10, 4); return S.anim(1.15, (k) => { t.g.position.y = -3 * k * k; t.g.rotation.x = k * (i ? 0.9 : 0.35); if (who) { who.c.position.set(t.home.x, t.g.position.y, t.home.z); who.c.rotation.z = Math.sin(k * 14) * 0.25 } }).then(() => { t.g.visible = false; sfx.splash(); S.burst(v3(t.home.x, -0.7, t.home.z), '#bfe6ff', 24, 8); if (who) who.c.visible = false }) }))
			await S.wait(0.6)
		}
		const w = alive()[0]; w.c.userData.mode = 'cheer'; S.confetti(w.c.position.clone().setY(2)); S.status(`🏆 ${jn(w.team)}が さいごまで のこった！`)
		await S.wait(2.2)
	}
}
import { mat } from './shapes.js'
const mat2 = (c) => mat(c)
