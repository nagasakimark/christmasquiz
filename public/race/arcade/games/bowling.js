// Bowling: everyone lines up like pins. Don't get in the ball's way.
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, grp, plane, glow, sfx, victims, rounds, MULTI, PAL } from '../engine.js'

export default {
	title: 'Bowling', emoji: '🎳',
	async run (S, teams, order) {
		const n = teams.length; const cols = Math.max(3, Math.ceil(Math.sqrt(n * 1.6))); const W = cols * 2 + 4
		S.sky('#1b0f4d', '#5b2f9e', false)
		S.add(plane(300, 300, '#2c1b63', 0, -0.6, 0))
		box(W, 0.5, 60, '#e8b877', 0, -0.25, 8, S.scene, 0.05); for (let x = -W / 2 + 1; x < W / 2; x += 1) S.deco(box(0.04, 0.02, 60, '#cf9d5a', x, 0.01, 8, null, 0.01))
		for (let k = 0; k < 6; k++) S.deco(box(0.14, 0.02, 0.6, '#5b3a22', -2.5 + k, 0.02, 9))
		;[-1, 1].forEach((s) => { S.deco(box(1.6, 0.2, 60, '#3a2c7a', s * (W / 2 + 0.8), -0.4, 8), box(0.5, 1.2, 60, '#ff3b81', s * (W / 2 + 1.8), 0.2, 8)); for (let z = -18; z < 30; z += 4) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 8), glow(pick(['#7af6ff', '#ff9ee2', '#fff27a']))); l.position.set(s * (W / 2 + 1.8), 1.2, z); S.add(l) } })
		S.deco(box(W + 6, 9, 1, '#4b2ea8', 0, 4, -16))
		const sgn = new THREE.Mesh(new THREE.PlaneGeometry(10, 2.2), new THREE.MeshBasicMaterial({ map: (() => { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 112; const x = cv.getContext('2d'); x.fillStyle = '#ff3b81'; x.font = '84px Luckiest Guy'; x.textAlign = 'center'; x.fillText('STRIKE ZONE', 256, 90); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t })(), transparent: true })); sgn.position.set(0, 6.5, -15.4); S.add(sgn)
		// pin spots: rows going back
		const spot = (i, k) => { const r = Math.floor(i / cols); const inRow = Math.min(cols, k - r * cols); return v3((i % cols - (inRow - 1) / 2) * 2, 0, -2 - r * 2.2) }
		const B = teams.map((team, i) => { const c = S.char(team); c.position.copy(spot(i, n)); return { team, c, out: false } })
		const live = () => B.filter((b) => !b.out)
		S.fit([v3(-W / 2, 0, -2 - Math.ceil(n / cols) * 2.2), v3(W / 2, 0, 2), v3(0, 2.6, -2)], { pitch: 0.42, pad: 1.05, min: 10, snap: true, lift: 0 })
		await S.wait(1)
		for (const group of rounds(victims(order), { multi: 0.35, max: 3 })) {
			const vs = group.map((tm) => B.find((b) => b.team === tm))
			// everyone shuffles into the pin rows; the unlucky ones end up in one column
			const a = live(); const k = a.length; const spots = Array.from({ length: k }, (_, i) => spot(i, k))
			const colX = shuffle([...new Set(spots.map((p) => p.x))])[0]; const inCol = spots.filter((p) => p.x === colX).sort((p, q) => q.z - p.z)
			const taken = new Set(); const assign = new Map()
			vs.forEach((v, i) => { const p = inCol[i] || spots.find((q) => !taken.has(q)); taken.add(p); assign.set(v, p) })
			const rest = shuffle(spots.filter((p) => !taken.has(p) && !inCol.includes(p))); const spare = inCol.filter((p) => !taken.has(p))
			a.filter((b) => !vs.includes(b)).forEach((b) => { const p = rest.shift() || spare.shift(); assign.set(b, p) })
			// anyone left in the doomed column (not a victim) would be hit too: keep them off it
			S.status('🎳 Everybody find a spot…')
			await Promise.all(a.map((b) => { const p = assign.get(b); b.c.userData.mode = 'run'; b.c.rotation.y = Math.atan2(p.x - b.c.position.x, p.z - b.c.position.z); return S.hop(b.c, p, 1, 0.5).then(() => { b.c.userData.mode = 'idle'; b.c.rotation.y = 0 }) }))
			S.status('🎳 Here comes the ball…'); sfx.rocket()
			const ball = grp(colX + rand(-0.3, 0.3), 1.2, 11, S.scene); sph(1.2, '#3a8bff', 0, 0, 0, ball); [[-0.3, 0.4], [0.3, 0.4], [0, 0]].forEach(([x, y]) => sph(0.17, '#1b1b2a', x, y, 1.12, ball))
			a.forEach((b) => { b.c.userData.mode = 'scared' })
			ball.scale.setScalar(0.1); await S.anim(0.55, (k) => { ball.scale.setScalar(0.1 + 0.9 * k); ball.rotation.x -= 0.12 })
			const hit = new Set()
			await S.anim(2, (k) => {
				ball.position.z = 11 - k * 34; ball.position.x += (colX - ball.position.x) * 0.1; ball.rotation.x -= 0.22
				for (const v of vs) if (!hit.has(v) && Math.hypot(v.c.position.x - ball.position.x, v.c.position.z - ball.position.z) < 1.7) { hit.add(v); if (hit.size === 1) S.banner(vs.length > 1 ? `${MULTI[vs.length]} STRIKE!` : 'STRIKE!', '#ffd23f'); sfx.splat(); S.shake = 0.4; v.out = true; S.out(v.team); S.ragdoll(v.c, v3((v.c.position.x - ball.position.x) * 6 + rand(-3, 3), rand(9, 13), -rand(5, 10)), { life: 1.7 }) }
			})
			for (const v of vs) if (!hit.has(v)) { v.out = true; S.out(v.team); S.ragdoll(v.c, v3(rand(-3, 3), 10, -8), { life: 1.7 }) }
			S.scene.remove(ball); live().forEach((b) => { b.c.userData.mode = 'idle' })
			await S.wait(0.8)
		}
		const w = live()[0]; w.c.userData.mode = 'cheer'; S.confetti(w.c.position.clone().setY(2)); S.status(`🏆 ${w.team.name} is the last pin standing!`)
		await S.wait(2.2)
	}
}
