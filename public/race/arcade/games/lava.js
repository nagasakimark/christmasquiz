import { THREE, rand, pick, shuffle, v3, ball, box, rock, bean, idleBean, sfx, puff, mat, smooth, easeIn } from '../engine.js'
import { victims, rounds, MULTI } from '../knock.js'

const TILE_COLS = ['#ff5d8f', '#ffd23f', '#3ddc97', '#4d9dff', '#b06cff', '#ff9f1c', '#2ec4d6']
export default {
	title: 'Lava Tiles', emoji: '🟪',
	stage: { sky: '#3a1d3f' },
	async run (S, teams, order) {
		const n = teams.length; const C = n > 6 ? 6 : 5; const R = n > 6 ? 4 : 4; const G = 2.3
		const lava = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshBasicMaterial({ color: '#ff6a1a' })); lava.rotation.x = -Math.PI / 2; lava.position.y = -2; S.add(lava)
		const blobs = []; for (let i = 0; i < 30; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: pick(['#ffb347', '#ff8c1a', '#ffd166']) })); b.scale.setScalar(rand(0.2, 0.6)); b.position.set(rand(-18, 18), -2, rand(-14, 10)); b.userData.ph = rand(6); S.add(b); blobs.push(b) }
		S.tick((dt, t) => blobs.forEach((b) => { b.position.y = -2 + Math.max(0, Math.sin(t * 1.5 + b.userData.ph)) * 0.35 }))
		for (let i = 0; i < 22; i++) { const r = rock(rand(2, 5), pick(['#5b3b4f', '#6e4a5c', '#4a2f40'])); const a = rand(Math.PI * 2); const d = rand(16, 30); r.position.set(Math.sin(a) * d, -1, Math.cos(a) * d - 4); S.deco(r) }
		const tiles = []
		for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
			const col = TILE_COLS[(r * C + c) % TILE_COLS.length]; const t = box(2, 0.6, 2, col, (c - (C - 1) / 2) * G, -0.3, (r - (R - 1) / 2) * G, 0.15)
			t.material = new THREE.MeshLambertMaterial({ color: col }); t.add(box(0.7, 0.02, 0.7, '#ffffff', 0, 0.31, 0)); S.add(t); tiles.push({ m: t, col, gone: false, who: null })
		}
		const free = () => tiles.filter((t) => !t.gone && !t.who)
		const beans = shuffle(teams).map((team, i) => { const b = bean(team, { scale: 0.9 }); const tile = free()[Math.floor(rand(free().length))]; tile.who = team; b.position.set(tile.m.position.x, 0, tile.m.position.z); S.add(b); S.tag(b, team, 1.75); return { team, b, tile } })
		S.tick((dt, t) => beans.forEach((x) => { if (!x.jumping && !x.dead) idleBean(x.b, t) }))
		S.snapCam(v3(0, 15, 14), v3(0, 0, 0)); S.cam(v3(0, 11, 11.5), v3(0, -0.5, 0.5), 1.2)
		S.status('Hop to a tile…'); await S.wait(1.5)
		const jump = (x, tile) => { const from = x.b.position.clone(); const to = v3(tile.m.position.x, 0, tile.m.position.z); x.tile.who = null; x.tile = tile; tile.who = x.team; x.jumping = true; sfx.hop(); x.b.rotation.y = Math.atan2(to.x - from.x, to.z - from.z); return S.anim(rand(0.45, 0.6), (k) => { x.b.position.lerpVectors(from, to, k); x.b.position.y = Math.sin(k * Math.PI) * 1.3 }).then(() => { x.jumping = false; x.b.rotation.y = 0 }) }
		for (const group of rounds(victims(order), { multi: 0.3, max: 3 })) {
			// everyone hops to a new tile
			let alive = beans.filter((x) => !x.dead)
			const spots = shuffle(tiles.filter((t) => !t.gone))
			alive.forEach((x) => { x.tile.who = null })
			const targets = alive.map((x, k) => spots[k])
			alive.forEach((x) => { x.tile.who = x.team })
			S.status('Jump!')
			await Promise.all(alive.map((x, k) => S.wait(rand(0, 0.4)).then(() => jump(x, targets[k]))))
			await S.wait(0.5)
			// some tiles start to flash: the victims' tiles, plus maybe an empty one
			const doomed = group.map((tm) => beans.find((x) => x.team === tm).tile)
			const empties = shuffle(tiles.filter((t) => !t.gone && !t.who))
			const spare = tiles.filter((t) => !t.gone).length - alive.length
			if (spare > 2) doomed.push(...empties.slice(0, Math.random() < 0.5 ? 1 : 2))
			S.status('Uh oh… the tiles are shaking!'); sfx.alarm()
			await S.anim(1.4, (k) => doomed.forEach((t) => { const on = Math.floor(k * 10) % 2 === 0; t.m.material.color.set(on ? '#ffffff' : t.col); t.m.position.x += Math.sin(k * 80) * 0.01 }))
			if (group.length > 1) S.banner(`${MULTI[group.length]} DROP!`, '#ff6a1a')
			sfx.crack()
			doomed.forEach((t) => { t.gone = true; const y0 = t.m.position.y; S.anim(1, (k) => { t.m.position.y = y0 - k * k * 6; t.m.rotation.z = k * 0.6 }).then(() => { t.m.visible = false }) })
			group.forEach((tm) => {
				const x = beans.find((b) => b.team === tm); x.dead = true; S.out(tm)
				S.anim(1.1, (k) => { x.b.position.y = -k * k * 3; x.b.rotation.z = k * 2 }, (k) => k).then(() => { sfx.sizzle(); puff(S, x.b.position.clone().setY(-1.8), '#888888', 10, 0.5); x.b.visible = false })
			})
			await S.wait(1.6)
		}
		const win = beans.find((x) => !x.dead)
		S.cam(v3(win.b.position.x * 0.6, 6, win.b.position.z + 7), win.b.position.clone(), 1.5)
		await S.anim(0.8, (k) => { win.b.position.y = Math.abs(Math.sin(k * Math.PI * 2)) * 1 })
	}
}
