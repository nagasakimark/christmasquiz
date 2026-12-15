import { toyMachine } from './props.js'
import { embroidery } from './paint.js'
// Christmas version of Claw Machine: Santa's Toy Grabber in the workshop. Caught teams drop into Santa's sack. Last one left wins.
import { RED, GREEN, GOLD, present, presentPile, xtree, lights, candyCane, snowfall } from '../xmas.js'
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, cone, torus, capsule, grp, plane, eye, glow, sfx, victims, rounds, disc, MULTI, PAL, jn, flatDisc } from './shapes.js'

export default {
	title: "Santa's Toy Grabber", emoji: '🧸', xmas: true,
	async run (S, teams, order) {
		const n = teams.length; const HW = Math.max(6.5, Math.sqrt(n) * 1.9); const HD = HW * 0.8; const H = 11
		S.sky('#4a2f4f', '#ffcf9a', false)
		// Santa's workshop
		S.add(plane(200, 200, '#a8703f', 0, -7, 0))
		for (let x = -60; x < 60; x += 1.8) S.deco(box(0.06, 0.02, 120, '#8f5c30', x, -6.98, 0, null, 0.01))
		S.deco(box(140, 50, 1, '#80c6b5', 0, 18, -HD - 24)); for (let x = -66; x < 70; x += 8) S.deco(box(0.6, 50, 0.3, '#67ac9f', x, 18, -HD - 23.4))
		;[-1, 1].forEach((s) => { for (let k = 0; k < 3; k++) { const x = s * (HW + 7 + k * 5); const z = -HD - 3 + k * 2; S.deco(box(4.4, 0.4, 3, '#8f5c30', x, -2, z, null, 0.1), box(4.4, 0.4, 3, '#8f5c30', x, 2.5, z, null, 0.1)); for (const y of [-1.8, 2.7]) { const pp = presentPile(3, 0.6); pp.position.set(x, y, z); S.deco(pp) } [-1, 1].forEach((q) => S.deco(box(0.3, 12, 3, '#6b4228', x + q * 2.2, -1, z, null, 0.05))) } const t = xtree(3.8, S); t.position.set(s * (HW + 6), -7, HD + 2); S.add(t) })
		lights(S, Array.from({ length: 9 }, (_, i) => v3(-40 + i * 10, 16 - (i % 2) * 1.5, -HD - 22)), { sag: 0.8, gap: 0.6, r: 0.25 })
		for (let i = 0; i < 24; i++) { const h = grp(rand(-34, 34), rand(-2, 20), -rand(16, 22), S.scene); const c = pick([RED, GOLD, GREEN, '#3a8bff', '#c0c8d8']); sph(0.9, c, 0, 0, 0, h); cyl(0.28, 0.28, 0.3, GOLD, 0, 0.95, 0, h, 10); torus(0.16, 0.05, GOLD, 0, 1.2, 0, h); const y0 = h.position.y; const ph = rand(6); S.tick((dt, t) => { h.position.y = y0 + Math.sin(t + ph) * 0.6 }) }
		// the machine
		const PINK = '#c92646'
		embroidery(S.scene, HW * 2 + 0.76, HD * 2 + 0.76, 0.009, '#d79566')
		box(2 * HW + 3, 6, 2 * HD + 3, PINK, 0, -3.6, 0, S.scene, 0.6); box(2 * HW + 1, 0.5, 2 * HD + 1, '#fff6e6', 0, -0.28, 0, S.scene)
		;[-1, 1].forEach((a) => [-1, 1].forEach((b) => cyl(0.3, 0.3, H + 1, GREEN, a * (HW + 0.9), H / 2, b * (HD + 0.9), S.scene)))
		box(2 * HW + 3, 2, 2 * HD + 3, PINK, 0, H + 2, 0, S.scene, 0.6)
		const glass = new THREE.MeshStandardMaterial({ color: '#aee4ff', transparent: true, opacity: 0.14, roughness: 0.05, depthWrite: false })
		const back = new THREE.Mesh(new THREE.PlaneGeometry(2 * HW + 1.5, H), glass); back.position.set(0, H / 2, -HD - 0.9); S.add(back)
		const bulbs = []; for (let x = -HW; x <= HW; x += 1.4) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), glow('#ffffff')); b.position.set(x, H + 1.26, HD + 1.705); S.add(b); bulbs.push(b) }
		S.tick((dt, t) => bulbs.forEach((b, i) => { b.material = glow((i + Math.floor(t * 2)) % 3 ? '#fff27a' : (i % 2 ? '#3ddc6a' : '#ff3b4f')) }))
		// prize chute in the front corner
		const chute = v3(HW - 1.5, 0, HD - 1.5)
		const sack = cyl(1.9, 1.5, 1.4, '#b5281f', chute.x, 0.7, chute.z, S.scene, 20); void sack; flatDisc(1.75, '#2a1210', chute.x, 1.41, chute.z, S.scene); torus(1.85, 0.22, GOLD, chute.x, 1.4, chute.z, S.scene).rotation.x = Math.PI / 2
		// stuffed bears piled in
		for (let i = 0; i < 8; i++) { const p = present(rand(0.9, 1.3), rand(0.8, 1.2), rand(0.9, 1.2)); p.position.set(rand(-HW, HW), 0, -HD + rand(0.3, 1.6)); p.rotation.y = rand(-0.6, 0.6); S.deco(p) }
		for (let i = 0; i < 20; i++) { const x = rand(-HW, HW); const z = -HD + rand(1.2); const g = grp(x, 0.45, z, S.scene); const c = pick(['#a8693d', '#d9a06a', RED, GREEN, '#f4efe6']); sph(0.7, c, 0, 0, 0, g); sph(0.6, c, 0, 0.95, 0, g); [-1, 1].forEach((s) => { sph(0.24, c, s * 0.45, 1.45, 0, g); sph(0.13, '#ffe5d6', s * 0.45, 1.45, 0.17, g); eye(g, s * 0.2, 1.05, 0.52, 0.85); sph(0.26, c, s * 0.65, 0.05, 0.35, g) }); sph(0.27, '#fff3e0', 0, 0.8, 0.52, g).scale.set(0.32, 0.23, 0.19); sph(0.08, '#5a2d3a', 0, 0.88, 0.72, g); g.rotation.y = rand(-0.6, 0.6); g.rotation.z = rand(-0.4, 0.4); S.deco(g) }
		const spots = (k) => disc(k, HW - 1).map((p) => v3(p.x * 0.95, 0, p.z * (HD - 0.8) / (HW - 1))).filter((p) => !(p.x > HW - 3.8 && p.z > HD - 3.8))
		const B = teams.map((team, i) => ({ team, c: S.char(team), out: false }))
		const sp0 = shuffle(spots(Math.ceil(n * 1.3) + 3)); B.forEach((b, i) => b.c.position.copy(sp0[i]))
		// the claw
		const claw = grp(0, 8.5, 0, S.scene)
		// Keep the cable at a constant gauge, even when the claw expands for a group.
		const cable = cyl(0.12, 0.12, 1, '#9aa3b5', 0, 0, 0, S.scene, 8)
		const ceiling = H + 1 // underside of the two-unit roof centred at H + 2
		const updateCable = () => {
			const { x, y, z } = claw.position
			const socket = y + 1.45 * claw.scale.y
			cable.scale.y = Math.max(0, ceiling - socket)
			cable.position.set(x, ceiling - cable.scale.y / 2, z)
		}
		updateCable()
		sph(0.75, '#e0e6ff', 0, 0.6, 0, claw); sph(0.25, '#ff3355', 0, 0.75, 0.65, claw)
		toyMachine(S, claw, HW, HD, H)
		const fingers = [0, 1, 2].map((k) => { const p = grp(0, 0.3, 0, claw); p.rotation.y = k * 2.094; const f = grp(0, 0, 0.5, p); sph(0.186, GOLD, 0, -1.76, 0.109, f); const a = capsule(0.13, 1, '#e0e6ff', 0, -0.55, 0.3, f); a.rotation.x = -0.45; const b = capsule(0.12, 0.7, '#e0e6ff', 0, -1.4, 0.3, f); b.rotation.x = 0.55; return f })
		const open = (o) => fingers.forEach((f) => { f.rotation.x = o ? -0.55 : 0.05 })
		open(true)
		const moveClaw = (to, dur) => {
			const from = claw.position.clone()
			return S.anim(dur, k => {
				claw.position.lerpVectors(from, to, k)
				updateCable()
			}, k => k * k * (3 - 2 * k))
		}
		const resizeClaw = size => {
			const start = claw.scale.y
			return S.anim(0.3, k => {
				claw.scale.setScalar(start + (size - start) * k)
				updateCable()
			})
		}
		const alive = () => B.filter((b) => !b.out)
		// between picks, beans hop around
		let hopT = 1
		S.tick((dt) => { const a = alive().filter((b) => !b.busy && !b.locked); if (a.length < 2 || (hopT -= dt) > 0) return; hopT = Math.max(0.15, 1.6 / a.length); const free = spots(Math.ceil(n * 1.3) + 3).filter((p) => alive().every((o) => Math.hypot(o.c.position.x - p.x, o.c.position.z - p.z) > 1.2)); if (!free.length) return; const b = pick(a); const to = pick(free); b.busy = true; b.c.userData.mode = 'cheer'; b.c.rotation.y = Math.atan2(to.x - b.c.position.x, to.z - b.c.position.z); S.hop(b.c, to, 2.4, 0.55).then(() => { b.busy = false; b.c.userData.mode = 'idle'; b.c.rotation.y = 0 }) })
		S.fit([v3(-HW, 0, -HD), v3(HW, 0, HD + 1), v3(0, H * 0.8, 0)], { pitch: 0.36, pad: 1.0, min: 12, snap: true })
		S.status('🧸 クレーンが さがしてる…'); sfx.jingle(); await S.wait(1)
		let slipped = false
		for (const group of rounds(victims(order), { multi: 0.25, max: 3 })) {
			const miss = !group.length
			const vs = miss ? [pick(alive())] : group.map((tm) => B.find((b) => b.team === tm))
			// the chosen ones gather in a little row, the claw comes over
			const cx = clamp(vs[0].c.position.x, -HW + 2.5, HW - 5); const cz = clamp(vs[0].c.position.z, -HD + 1.5, HD - 4); const off = (k) => (k - (vs.length - 1) / 2) * 1.25
			vs.forEach((v, k) => { v.locked = true; v.c.userData.mode = 'cheer'; S.hop(v.c, v3(cx + off(k), 0, cz), 1.8, 0.5).then(() => { v.c.userData.mode = 'idle'; v.c.rotation.y = 0 }) })
			S.status('🕹️ クレーンが さがしてる…'); open(true); sfx.claw()
			await resizeClaw(1 + (vs.length - 1) * 0.45)
			const decoy = v3(rand(-HW + 2, HW - 2), 8.5, rand(-HD + 1, HD - 1)); await moveClaw(decoy, 0.9)
			sfx.claw(); await moveClaw(v3(cx, 8.5, cz), 0.9)
			vs.forEach((v) => { v.c.userData.mode = 'scared' })
			await moveClaw(v3(cx, 2.5 * claw.scale.y, cz), 0.8)
			sfx.whoosh(); open(false); sfx.tick(0)
			let held = true; vs.forEach((v) => { v.c.userData.mode = 'fly' })
			const follow = S.tick(() => { if (held) vs.forEach((v, k) => v.c.position.set(claw.position.x + off(k), claw.position.y - 2.4 * claw.scale.y, claw.position.z)) })
			if (vs.length > 1) S.banner(['', '', '2チーム いっしょ！', '3チーム いっしょ！', '4チーム いっしょ！'][vs.length], '#ffd23f')
			// sometimes it slips, and has to try again
			if (miss) {
				await moveClaw(v3(cx, 6, cz), 0.7); held = false; follow(); open(true); S.banner('おちた！', '#7af6ff'); sfx.boing()
				const v = vs[0]; v.c.userData.mode = 'cheer'; await S.hop(v.c, v3(cx, 0, cz), 0.5, 0.6); S.status(`🍀 ${jn(v.team)}は セーフ！`); v.c.userData.mode = 'idle'; v.locked = false
				await moveClaw(v3(cx, 8.5, cz), 0.6); await resizeClaw(1); await S.wait(0.5); continue
			}
			if (vs.length === 1 && !slipped && Math.random() < 0.35) {
				await moveClaw(v3(cx, 6, cz), 0.7); slipped = true; held = false; open(true); S.banner('おちた！', '#7af6ff'); sfx.boing()
				const v = vs[0]; v.c.userData.mode = 'cheer'; await S.hop(v.c, v3(cx, 0, cz), 0.5, 0.6); v.c.userData.mode = 'idle'
				S.status('もう いっかい…'); await moveClaw(v3(cx, 2.5, cz), 0.7); open(false); held = true; v.c.userData.mode = 'fly'
			}
			await moveClaw(v3(cx, 8.5, cz), 0.8)
			await moveClaw(v3(chute.x, 8.5, chute.z), 1)
			held = false; follow(); open(true)
			vs.forEach((v, k) => { v.out = true; S.out(v.team, `🎅 ${jn(v.team)}が サンタの ふくろに はいった！`); const from = v.c.position.clone(); S.anim(0.7, (q) => { v.c.position.set(chute.x + off(k) * 0.3, from.y + (-4 - from.y) * q * q, chute.z) }).then(() => { v.c.visible = false; sfx.pop() }) })
			await S.wait(0.8); await resizeClaw(1)
		}
		const w = alive()[0]; w.c.userData.mode = 'cheer'; S.confetti(w.c.position.clone().setY(2)); S.status(`🏆 ${jn(w.team)}が さいごまで のこった！`)
		await S.wait(2.2)
	}
}
