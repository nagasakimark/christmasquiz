import { THREE, rand, pick, shuffle, v3, ball, box, cyl, cone, torus, bean, sfx, puff, burst, mat, ground, smooth } from '../engine.js'
import { victims, rounds, walker, fling, MULTI } from '../knock.js'

const WEAPONS = ['hammer', 'fish', 'baguette', 'noodle', 'spoon', 'carrot']
function weapon (kind) {
	const g = new THREE.Group()
	if (kind === 'hammer') { g.add(cyl(0.05, 0.05, 0.8, '#8a5a3b', 0, 0.4, 0, 6)); const h = cyl(0.18, 0.18, 0.5, '#ff4d6d', 0, 0.85, 0, 12); h.rotation.z = Math.PI / 2; g.add(h) }
	else if (kind === 'fish') { const b = ball(0.4, '#5ab8ff', 0, 0.6, 0); b.scale.set(0.15, 0.45, 0.08); g.add(b, cone(0.18, 0.25, '#5ab8ff', 0, 0.12, 0, 4)) }
	else if (kind === 'baguette') { const b = cyl(0.09, 0.09, 1.1, '#e3a857', 0, 0.55, 0, 8); g.add(b) }
	else if (kind === 'noodle') { g.add(cyl(0.09, 0.09, 1.3, pick(['#3ddc97', '#ffd23f', '#b06cff']), 0, 0.65, 0, 10)) }
	else if (kind === 'spoon') { g.add(cyl(0.04, 0.04, 0.8, '#d9d9e3', 0, 0.4, 0, 6)); const s = ball(0.2, '#d9d9e3', 0, 0.9, 0); s.scale.set(0.2, 0.28, 0.08); g.add(s) }
	else { g.add(cone(0.12, 0.9, '#ff8c1a', 0, 0.45, 0, 8)); g.children[0].rotation.x = Math.PI; g.add(cone(0.1, 0.25, '#3ddc97', 0, 1, 0, 5)) }
	return g
}
function lion () {
	const g = new THREE.Group(); const fur = '#f0b44c'
	const b = ball(1, fur, 0, 1.1, 0); b.scale.set(0.8, 0.75, 1.3); g.add(b)
	const mane = ball(1, '#b5651d', 0, 1.6, 1.1); mane.scale.set(0.95, 0.95, 0.6); g.add(mane, ball(0.6, fur, 0, 1.6, 1.5))
	;[-1, 1].forEach((s) => g.add(ball(0.12, '#fff', s * 0.22, 1.8, 1.98), ball(0.06, '#222', s * 0.22, 1.8, 2.05)))
	g.add(ball(0.12, '#5a2d1b', 0, 1.55, 2.1))
	const legs = [[-0.4, 0.7], [0.4, 0.7], [-0.4, -0.7], [0.4, -0.7]].map(([x, z]) => { const l = cyl(0.17, 0.15, 0.8, fur, x, 0.4, z, 8); g.add(l); return l })
	g.userData.legs = legs; return g
}
export default {
	title: 'Colosseum', emoji: '⚔️',
	stage: { sky: '#bde4ff' },
	async run (S, teams, order) {
		const R = 8
		const sand = new THREE.Mesh(new THREE.CircleGeometry(R + 1, 48), mat('#f1d79a')); sand.rotation.x = -Math.PI / 2; S.add(sand)
		S.add(ground(300, 300, '#d9b877'))
		// walls and crowd
		for (let i = 0; i < 40; i++) {
			const a = (i / 40) * Math.PI * 2; const wall = box(1.6, 2.2, 0.8, '#e8d2a6', Math.sin(a) * (R + 1.4), 1.1, Math.cos(a) * (R + 1.4)); wall.rotation.y = a; S.deco(wall)
			for (let k = 0; k < 3; k++) { const c = ball(0.35, pick(['#ff4d6d', '#4d9dff', '#ffd23f', '#3ddc97', '#b06cff', '#ff9f1c']), Math.sin(a) * (R + 2.6 + k * 1.1), 2.6 + k * 0.9, Math.cos(a) * (R + 2.6 + k * 1.1)); c.userData.ph = rand(6); S.add(c); if (Math.random() < 0.5) S.tick((dt, t) => { c.position.y = 2.6 + k * 0.9 + Math.max(0, Math.sin(t * 6 + c.userData.ph)) * 0.25 }) }
			if (i % 5 === 0) { const p = cyl(0.3, 0.35, 5, '#f4e6c8', Math.sin(a) * (R + 5.5), 2.5, Math.cos(a) * (R + 5.5), 10); S.deco(p) }
		}
		const fighters = teams.map((team, i) => {
			const b = bean(team); const a = (i / teams.length) * Math.PI * 2; b.position.set(Math.sin(a) * 4.5, 0, Math.cos(a) * 4.5); S.add(b); S.tag(b, team, 1.85)
			const w = weapon(WEAPONS[i % WEAPONS.length]); w.position.set(0.5, 0.55, 0.1); w.rotation.z = -0.5; b.userData.inner.add(w)
			return { team, b, wpn: w, w: walker(S, b, { speed: 3 }) }
		})
		S.snapCam(v3(0, 18, 18), v3(0, 0, 0)); S.cam(v3(0, 9.5, 10.5), v3(0, 0, 0.8), 1.2)
		S.status('Fighters, ready your… fish?'); sfx.horn()
		let alive = [...fighters]
		const wander = () => alive.forEach((x) => { if (!x.busy) { const a = rand(Math.PI * 2); const r = rand(0, R - 2); x.w.to(Math.sin(a) * r, Math.cos(a) * r, rand(2, 3.5)) } })
		const wanderTimer = S.tick(() => { alive.forEach((x) => { if (!x.busy && !x.w.moving && Math.random() < 0.02) { const a = rand(Math.PI * 2); const r = rand(0, R - 2); x.w.to(Math.sin(a) * r, Math.cos(a) * r, rand(2, 3.5)) } }) })
		await S.wait(1.5); wander()
		let lionUsed = false
		for (const group of rounds(victims(order), { multi: 0.2, max: 3 })) {
			await S.wait(rand(1.2, 2.2))
			const vs = group.map((tm) => fighters.find((x) => x.team === tm))
			if (!lionUsed && (group.length > 1 || Math.random() < 0.18) && alive.length > 3) {
				lionUsed = true; S.banner('A LION?!', '#f0b44c'); sfx.roar(); S.status('Run!!')
				const L = lion(); const z = vs[0].b.position.z; L.position.set(-R - 6, 0, z); L.rotation.y = Math.PI / 2; S.add(L)
				vs.forEach((v) => { v.busy = true; v.w.to(rand(-3, 3), z + rand(-0.8, 0.8), 2) })
				await S.wait(0.8)
				const hit = new Set()
				await S.anim(2.6, (k) => {
					L.position.x = -R - 6 + k * (2 * R + 12); L.userData.legs.forEach((l, j) => { l.rotation.x = Math.sin(k * 60 + j * 1.6) * 0.6 })
					vs.forEach((v) => { if (!hit.has(v) && Math.abs(v.b.position.x - L.position.x) < 1.2) { hit.add(v); v.w.lock = true; sfx.bonk(); fling(S, v.b, v3(1, 0, rand(-0.4, 0.4)), { up: 8, speed: 10 }); S.out(v.team) } })
				})
				vs.forEach((v) => { if (!hit.has(v)) { v.w.lock = true; fling(S, v.b, v3(1, 0, 0), { up: 8, speed: 10 }); S.out(v.team) } })
				S.scene.remove(L)
			} else {
				for (const v of vs) {
					const others = alive.filter((x) => !vs.includes(x)); const atk = pick(others)
					atk.busy = true; v.busy = true; v.w.moving = false
					S.status(`${atk.team.name} charges at ${v.team.name}!`)
					const dir = v.b.position.clone().sub(atk.b.position).setY(0); const dist = dir.length(); dir.normalize()
					await atk.w.to(v.b.position.x - dir.x * 1.1, v.b.position.z - dir.z * 1.1, 5.5)
					atk.b.rotation.y = Math.atan2(dir.x, dir.z); v.b.rotation.y = atk.b.rotation.y + Math.PI
					await S.anim(0.25, (k) => { atk.wpn.rotation.x = -k * 2.2 })
					sfx.bonk(); S.shake = 0.3; S.banner(pick(['BONK!', 'WHACK!', 'BOOP!', 'THWACK!']), atk.team.color); puff(S, v.b.position.clone().setY(1), '#ffffff', 6, 0.3)
					v.w.lock = true; fling(S, v.b, dir.clone().add(v3(0, 0, 0)), { up: 7, speed: 9 }); S.out(v.team)
					await S.anim(0.25, (k) => { atk.wpn.rotation.x = -2.2 * (1 - k) })
					atk.busy = false; void dist
				}
			}
			alive = alive.filter((x) => !vs.includes(x))
			if (group.length > 1 && !lionUsed) S.banner(`${MULTI[group.length]} BONK!`, '#ff4d6d')
		}
		wanderTimer()
		const win = alive[0]; win.w.moving = false; win.busy = true
		S.cam(v3(win.b.position.x, 5, win.b.position.z + 7), win.b.position.clone().setY(1), 1.5)
		await S.anim(1, (k) => { win.wpn.rotation.x = -Math.sin(k * Math.PI * 4) * 1.5 })
	}
}
