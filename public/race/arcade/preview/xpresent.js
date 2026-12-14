import { embroidery } from './paint.js'
// Christmas version of Egg Hatch: Present Pop. Wrapped presents wobble, rip open and pop the teams out.
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, grp, plane, tree, cloud, balloon, flowers, sfx, ordinal, PAL, jn } from './shapes.js'
import { RED, GOLD, GREEN, present, xtree, snowman, presentPile, house, lights, snowfall, candyCane } from '../xmas.js'
import { torus, fuse } from './shapes.js'
// a team present: wrapped in the team colour with a contrasting ribbon, on a little round rug
function gift (team) {
	const root = new THREE.Group(); const shell = grp(0, 0.2, 0, root)
	const rb = ['#e6b400', GOLD, '#f08a00'].includes(team.color) ? '#a91b43' : '#ffe394'
	box(1.6, 1.6, 1.6, team.color, 0, 0.8, 0, shell, 0.08); box(0.3, 1.62, 1.62, rb, 0, 0.8, 0, shell, 0.03); box(1.62, 1.62, 0.3, rb, 0, 0.8, 0, shell, 0.03)
	const lid = grp(0, 1.6, 0, shell); box(1.72, 0.3, 1.72, team.color, 0, 0.1, 0, lid, 0.06); box(0.3, 0.32, 1.74, rb, 0, 0.1, 0, lid, 0.03); box(1.74, 0.32, 0.3, rb, 0, 0.1, 0, lid, 0.03)
	const bow = grp(0, 0.29, 0, lid)
	bow.rotation.y = 0.39
	for (const side of [-1, 1]) {
		const loop = torus(0.268, 0.084, rb, side * 0.276, 0.151, 0, bow)
		loop.scale.set(1.1, 0.57, 1.43); loop.rotation.z = side * 0.44
		box(0.24, 0.032, 0.63, rb, side * 0.19, 0.024, 0.23, bow, 0.015).rotation.y = side * 0.57
		for (const y of [0.4, 1.12]) box(0.15, 0.15, 0.017, '#fff0cd', side * 0.49, y, 0.803, shell, 0.008).rotation.z = Math.PI / 4
	}
	sph(0.158, rb, 0, 0.135, 0, bow)
	const rug = cyl(1.3, 1.3, 0.06, '#ffffff', 0, 0.04, 0, root, 24); void rug; torus(1.3, 0.08, '#057766', 0, 0.07, 0, root).rotation.x = Math.PI / 2
	fuse(shell, [lid]); fuse(lid); return { root, shell, lid }
}

export default {
	title: 'Present Pop', emoji: '🎁', xmas: true,
	async run (S, teams, order) {
		const n = teams.length; const cols = n <= 4 ? n : n <= 6 ? 3 : n <= 8 ? 4 : 5; const rows = Math.ceil(n / cols); const SX = 3.6; const SZ = 5; const W = cols * SX; const D = rows * SZ
		S.sky('#5aa9e6', '#ffeef2')
		S.add(plane(400, 400, '#f3f8ff'))
		embroidery(S.scene, W + 5.35, D + 5.35, 0.031)
		S.add(plane(W + 6, D + 6, '#c41f30', 0, 0.01, 0)); S.add(plane(W + 5.4, D + 5.4, '#e8293b', 0, 0.015, 0))
		for (let i = 0; i < 26; i++) { let x, z; do { x = rand(-40, 40); z = rand(-40, 8) } while (Math.abs(x) < W / 2 + 4 && z > -D / 2 - 6); const t = i % 3 ? xtree(rand(1.4, 2.2)) : snowman(rand(1, 1.4)); t.position.set(x, 0, z); S.deco(t) }
		const big = xtree(4.5, S); big.position.set(0, 0, -D / 2 - 8); S.add(big); const pile = presentPile(5, 1.3); pile.position.set(0, 0, -D / 2 - 4.5); S.deco(pile)
		;[-1, 1].forEach((s) => { const h = house(S, 6, 4.5, 5); h.position.set(s * (W / 2 + 10), 0, -D / 2 - 6); h.rotation.y = -s * 0.5; S.deco(h); const c = candyCane(4, 0.2); c.position.set(s * (W / 2 + 3.5), 0, D / 2 + 1); c.rotation.y = s > 0 ? Math.PI : 0; S.deco(c) })
		snowfall(S)
		// nests in rows; the bean waits inside the egg
		const spots = shuffle(teams.map((_, i) => { const r = Math.floor(i / cols); const inRow = Math.min(cols, n - r * cols); return v3((i % cols - (inRow - 1) / 2) * SX, 0, (r - (rows - 1) / 2) * SZ) }))
		const F = Math.min(14, 4 + n * 0.45)
		const E = order.map((team, k) => {
			const pos = spots[teams.indexOf(team)]; const { root, shell, lid } = gift(team); root.position.copy(pos); S.add(root)
			const c = S.char(team, { tag: false }); c.position.copy(pos).setY(0.25); c.visible = false
			const tg = S.tag(root, team, 2.7)
			return { team, root, shell, lid, c, tg, at: 2.5 + (n > 1 ? k / (n - 1) : 0) * F + rand(0.12), done: false, cracks: 0, ph: rand(6) }
		})
		S.fit([v3(-W / 2, 0, -D / 2 - 1), v3(W / 2, 2.6, D / 2 + 1.5)], { pitch: 0.6, pad: 1.02, min: 7, snap: true })
		S.status('🎁 どの プレゼントが さいしょに あくかな？'); sfx.jingle()
		let t = 0; let hatched = 0
		await new Promise((resolve) => {
			const off = S.tick((dt) => {
				t += dt
				for (const e of E) {
					if (e.done) continue
					const left = e.at - t; const c = Math.max(0, 1 - left / 1.6)
					e.ph += dt * (6.8 + c * 7.6); e.shell.rotation.z = Math.sin(e.ph) * (0.03 + c * 0.17); e.shell.rotation.x = Math.cos(e.ph * 0.7) * c * 0.06
					if (left < 1.4 - e.cracks * 0.6 && e.cracks < 2) { e.cracks++; for (let q = 0; q < 3; q++) { const cr = box(0.22, 0.08, 0.05, '#fff7e6', (q - 1) * 0.3 + (e.cracks - 1) * 0.2 - 0.1, 0.6 + e.cracks * 0.35 + q * 0.12, 0.82, e.shell, 0.01); cr.rotation.z = q % 2 ? 0.5 : -0.4 } sfx.crack() }
					if (left <= 0) {
						e.done = true; hatched++; S.place(e.team)
						// Detach the lid before hiding the wrapping.
						S.scene.attach(e.lid)
						const start = e.lid.position.clone()
						S.anim(0.91, k => {
							e.lid.position.set(start.x + 1.42 * k, start.y + 8 * k - 9 * k * k, start.z - 1.48 * k)
							e.lid.rotation.z = 4 * k
							e.lid.scale.setScalar(Math.min(1, (1 - k) * 3))
						}).then(() => e.lid.removeFromParent())
						e.shell.visible = false; const P = e.root.position
							const cup = grp(P.x, 0.2, P.z, S.scene); [[0.8, 0, 0.06, 1.6], [-0.8, 0, 0.06, 1.6], [0, 0.8, 1.6, 0.06], [0, -0.8, 1.6, 0.06]].forEach(([x, z, w, d]) => box(w, 0.9, d, e.team.color, x, 0.45, z, cup, 0.02)); box(1.6, 0.06, 1.6, '#fff7e6', 0, 0.05, 0, cup, 0.02)
							for (let q = 0; q < 7; q++) {
								const sh = box(rand(0.35, 0.6), rand(0.3, 0.5), 0.06, q % 3 ? e.team.color : (e.team.color === GOLD ? RED : GOLD), P.x, 1.6, P.z, S.scene, 0.02); const tv = v3(rand(-3, 3), rand(5, 8), rand(-2.5, 2.5)); const sp = v3(rand(-9, 9), rand(-9, 9), rand(-9, 9))
								S.anim(1.1, (k) => { sh.position.set(P.x + tv.x * k, Math.max(0.05, 1.6 + tv.y * k - 11 * k * k), P.z + tv.z * k); sh.rotation.set(sp.x * k, sp.y * k, sp.z * k); if (k > 0.8) sh.scale.setScalar((1 - k) * 5) }).then(() => S.scene.remove(sh))
							}
							// the bean pops up out of the egg and lands in front of its nest
							e.c.visible = true; e.c.userData.mode = 'cheer'; e.c.scale.setScalar(0.4); e.c.position.set(P.x, 0.9, P.z)
							S.anim(0.3, (k) => e.c.scale.setScalar(0.4 + k * 0.6))
							S.hop(e.c, v3(P.x, 0, P.z + 1.7), 2.2, 0.55).then(() => { S.puff(v3(P.x, 0.1, P.z + 1.7), '#ffffff', v3(0, 1, 0), { size: 0.2, life: 0.4 }); e.c.userData.mode = 'cheer' })
						e.tg.obj = e.c; e.tg.y = 2.4; e.tg.d.textContent = `${hatched}. ${e.team.name}`; if (hatched === 1) e.tg.d.classList.add('gold')
						S.burst(e.root.position.clone().setY(1.2), [e.team.color, GOLD, '#ffffff'], 18, 6, { size: 0.22, cube: true }); sfx.pop(); sfx.jingle()
						S.status(`🎁 ${hatched}ばん: ${jn(e.team)}`)
						if (hatched === 1) { S.banner(`${jn(e.team)}!`, '#ffd23f'); S.confetti(e.root.position.clone().setY(2)); sfx.cheer() }
						S.board(S.places.map((tm) => ({ team: tm })))
						if (hatched === n) { off(); S.wait(2).then(resolve) }
					}
				}
			})
		})
	}
}
