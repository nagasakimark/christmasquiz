// Egg Hatch: who hatches first?
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, grp, plane, tree, cloud, balloon, flowers, sfx, ordinal, PAL, jn } from '../engine.js'
import { egg } from '../mounts.js'

export default {
	title: 'Egg Hatch', emoji: '🥚',
	async run (S, teams, order) {
		const n = teams.length; const cols = n <= 4 ? n : n <= 6 ? 3 : n <= 8 ? 4 : 5; const rows = Math.ceil(n / cols); const SX = 3.6; const SZ = 5; const W = cols * SX; const D = rows * SZ
		S.sky('#7fd4ff', '#fff2c4')
		S.add(plane(400, 400, '#8fdc6a'))
		S.add(plane(W + 6, D + 6, '#a6e57f', 0, 0.01, 0))
		for (let i = 0; i < 30; i++) { let x, z; do { x = rand(-40, 40); z = rand(-40, 8) } while (Math.abs(x) < W / 2 + 4 && z > -D / 2 - 6); const t = tree(rand(1.1, 1.7)); t.position.set(x, 0, z); S.deco(t) }
		for (let i = 0; i < 8; i++) { const c = cloud(rand(2, 3)); c.position.set(rand(-40, 40), rand(14, 22), rand(-50, -20)); S.deco(c) }
		for (let i = 0; i < 6; i++) { const b = balloon(); b.position.set(pick([-1, 1]) * rand(W / 2 + 3, W / 2 + 9), rand(2, 5), rand(-D / 2 - 6, 2)); b.scale.setScalar(1.3); S.add(b); const y0 = b.position.y; const ph = rand(6); S.tick((dt, t) => { b.position.y = y0 + Math.sin(t * 1.4 + ph) * 0.5 }) }
		flowers(S.scene, 260, [-30, 30], [-30, 12], 0, (x, z) => Math.abs(x) < W / 2 + 2 && Math.abs(z) < D / 2 + 2)
		// nests in rows; the bean waits inside the egg
		const spots = shuffle(teams.map((_, i) => { const r = Math.floor(i / cols); const inRow = Math.min(cols, n - r * cols); return v3((i % cols - (inRow - 1) / 2) * SX, 0, (r - (rows - 1) / 2) * SZ) }))
		const F = Math.min(14, 4 + n * 0.45)
		const E = order.map((team, k) => {
			const pos = spots[teams.indexOf(team)]; const { root, shell } = egg(team); root.position.copy(pos); S.add(root)
			const c = S.char(team, { tag: false }); c.position.copy(pos).setY(0.25); c.visible = false
			const tg = S.tag(root, team, 2.7)
			return { team, root, shell, c, tg, at: 2.5 + (n > 1 ? k / (n - 1) : 0) * F + rand(0.12), done: false, cracks: 0, ph: rand(6) }
		})
		S.fit([v3(-W / 2, 0, -D / 2 - 1), v3(W / 2, 2.6, D / 2 + 1.5)], { pitch: 0.6, pad: 1.02, min: 7, snap: true })
		S.status('🥚 どの たまごが さいしょに かえるかな？'); sfx.rooster()
		let t = 0; let hatched = 0
		await new Promise((resolve) => {
			const off = S.tick((dt) => {
				t += dt
				for (const e of E) {
					if (e.done) continue
					const left = e.at - t; const c = Math.max(0, 1 - left / 1.6)
					e.ph += dt * (6.8 + c * 7.6); e.shell.rotation.z = Math.sin(e.ph) * (0.03 + c * 0.17); e.shell.rotation.x = Math.cos(e.ph * 0.7) * c * 0.06
					if (left < 1.4 - e.cracks * 0.6 && e.cracks < 2) { e.cracks++; for (let q = 0; q < 4; q++) { const cr = box(0.07, 0.32, 0.05, '#6a4a2a', (q - 1.5) * 0.16 + (e.cracks - 1) * 0.3 - 0.15, 1.25 + (q % 2) * 0.16, 0.86, e.shell, 0.01); cr.rotation.z = q % 2 ? 0.8 : -0.8 } sfx.crack() }
					if (left <= 0) {
						e.done = true; hatched++; S.place(e.team)
						// the top flies off, the bean pops out
							// the shell bursts: a cracked cup stays in the nest and shards spin away
							e.shell.visible = false; const P = e.root.position
							const cup = new THREE.Mesh(new THREE.SphereGeometry(0.82, 20, 10, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), new THREE.MeshStandardMaterial({ color: '#fff7e6', roughness: 0.5, side: THREE.DoubleSide })); cup.scale.set(1, 1.2, 1); cup.position.set(P.x, 0.95, P.z); cup.castShadow = true; S.add(cup)
							for (let q = 0; q < 7; q++) {
								const sh = box(rand(0.35, 0.6), rand(0.3, 0.5), 0.06, q % 3 ? '#fff7e6' : e.team.color, P.x, 1.6, P.z, S.scene, 0.02); const tv = v3(rand(-3, 3), rand(5, 8), rand(-2.5, 2.5)); const sp = v3(rand(-9, 9), rand(-9, 9), rand(-9, 9))
								S.anim(1.1, (k) => { sh.position.set(P.x + tv.x * k, Math.max(0.05, 1.6 + tv.y * k - 11 * k * k), P.z + tv.z * k); sh.rotation.set(sp.x * k, sp.y * k, sp.z * k); if (k > 0.8) sh.scale.setScalar((1 - k) * 5) }).then(() => S.scene.remove(sh))
							}
							// the bean pops up out of the egg and lands in front of its nest
							e.c.visible = true; e.c.userData.mode = 'cheer'; e.c.scale.setScalar(0.4); e.c.position.set(P.x, 0.9, P.z)
							S.anim(0.3, (k) => e.c.scale.setScalar(0.4 + k * 0.6))
							S.hop(e.c, v3(P.x, 0, P.z + 1.7), 2.2, 0.55).then(() => { S.puff(v3(P.x, 0.1, P.z + 1.7), '#ffffff', v3(0, 1, 0), { size: 0.2, life: 0.4 }); e.c.userData.mode = 'cheer' })
						e.tg.obj = e.c; e.tg.y = 2.4; e.tg.d.textContent = `${hatched}. ${e.team.name}`; if (hatched === 1) e.tg.d.classList.add('gold')
						S.burst(e.root.position.clone().setY(1.2), '#fff7e6', 18, 6, { size: 0.26 }); sfx.pop()
						S.status(`🐣 ${hatched}ばん: ${jn(e.team)}`)
						if (hatched === 1) { S.banner(`${jn(e.team)}!`, '#ffd23f'); S.confetti(e.root.position.clone().setY(2)); sfx.cheer() }
						S.board(S.places.map((tm) => ({ team: tm })))
						if (hatched === n) { off(); S.wait(2).then(resolve) }
					}
				}
			})
		})
	}
}
