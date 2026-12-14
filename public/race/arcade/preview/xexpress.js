import { coach } from './paint.js'
// Christmas Express: a Gang Beasts-style brawl on the roof of a Christmas steam train racing through a snowy village.
// Real physics (cannon-es): every character is a wobbly body that keeps itself upright; a grab joins the grabber's
// hands to the other body, so they can be lifted, swung round and let go; anyone going over the side can catch the
// roof edge and dangle, then climb back up or have their fingers stomped. The fair draw (who goes out, and when)
// only steers who gets ganged up on; the physics does the rest. Last one on the roof wins.
import * as CANNON from '../cannon-es.js'
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, cone, torus, grp, plane, canvasTex, fuse, sfx, jiggle, victims, groupRounds, jn, glow } from './shapes.js'
import { RED, GREEN, GOLD, xtree, house, snowman, presentPile, lights, canePost, snowfall } from '../xmas.js'

const ROOF = 4.6 // height of the roof the characters stand on
const W = 4.2 // roof width
const SPD = 14 // how fast the world goes by
const C2F = 0.88 // from a body's centre down to its feet
const V = (x = 0, y = 0, z = 0) => new CANNON.Vec3(x, y, z)
const UP = V(0, 1, 0)
// arm poses ([x, z] per arm, measured from hanging down)
const ARMS = { reach: [[-1.5, -0.12], [-1.5, 0.12]], lift: [[-2.5, -0.25], [-2.5, 0.25]], hang: [[-2.75, -0.2], [-2.75, 0.2]], shove: [[-1.4, -0.35], [-1.4, 0.35]] }

export default {
	title: 'Christmas Express', emoji: '🚂', xmas: true,
	async run (S, teams, order) {
		const n = teams.length; const L = clamp(n * 2.2 + 7, 14, 28) // roof length
		S.sky('#5aa9e6', '#eef6ff')

		// ---------- the world going by ----------
		const gt = canvasTex(256, 256, (x) => { x.fillStyle = '#eef4fb'; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 70; i++) { x.fillStyle = i % 3 ? 'rgba(200,215,235,.55)' : 'rgba(255,255,255,.9)'; x.beginPath(); x.ellipse(Math.random() * 256, Math.random() * 256, 4 + Math.random() * 14, 2 + Math.random() * 5, 0, 0, 7); x.fill() } })
		gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(40, 40)
		S.add(plane(400, 400, new THREE.MeshStandardMaterial({ map: gt, roughness: 0.95 }), 0, 0, 0))
		const tt = canvasTex(64, 64, (x) => { x.fillStyle = '#a49a90'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#7a5236'; x.fillRect(10, 0, 16, 64); x.fillRect(42, 0, 16, 64) })
		tt.wrapS = THREE.RepeatWrapping; tt.repeat.set(100, 1)
		S.add(plane(400, 3.4, new THREE.MeshStandardMaterial({ map: tt, roughness: 0.9 }), 0, 0.02, 0))
		;[-0.75, 0.75].forEach((z) => S.deco(box(400, 0.14, 0.12, '#c9ced8', 0, 0.12, z, null, 0.02)))
		S.tick((dt) => { gt.offset.x += dt * SPD / 10; tt.offset.x += dt * SPD / 4 })
		const scroll = []; const SPAN = 180
		const deco = (m, x) => { m.position.x = x; S.add(m); scroll.push(m); return m }
		for (let x = -90; x < 90; x += rand(11, 15)) [-1, 1].forEach((s) => { const h = house(S, rand(4.5, 6.5), rand(3.5, 5), 4.5); h.position.z = s * rand(16, 24); h.rotation.y = s > 0 ? Math.PI : 0; deco(h, x + rand(-2, 2)) })
		for (let x = -90; x < 90; x += rand(4, 7)) { const s = pick([-1, 1]); const t = Math.random() < 0.3 ? xtree(rand(1.2, 1.8)) : pineTree(); t.position.z = s * rand(7, 13) + (s > 0 ? rand(0, 16) : -rand(0, 16)); deco(t, x) }
		for (let x = -80; x < 90; x += rand(18, 26)) { const m = Math.random() < 0.5 ? snowman(rand(1, 1.3), pick([RED, GREEN, '#3a8bff'])) : presentPile(3, 1.1); m.position.z = pick([-1, 1]) * rand(5.5, 9); m.rotation.y = rand(-1, 1); deco(m, x) }
		// a candy-cane fence with fairy lights along the track, one section at a time
		for (let x = -90; x < 90; x += 12) [-1, 1].forEach((s) => { const g = grp(); const p = canePost(2.6, 0.14); g.add(p); g.add(lights(S, [v3(0, 2.5, 0), v3(12, 2.5, 0)], { sag: 0.6, gap: 0.6, r: 0.12 })); g.position.z = s * 4.2; deco(g, x) })
		for (let k = 0; k < 9; k++) { const m = cone(rand(14, 22), rand(14, 24), k % 2 ? '#e3eefb' : '#d3e3f7', (k - 4) * 26, 0, -80 - rand(0, 10), S.scene, 7); m.position.y = m.geometry.parameters.height / 2 - 1; cone(m.geometry.parameters.radius * 0.4, m.geometry.parameters.height * 0.4, '#ffffff', m.position.x, m.position.y + m.geometry.parameters.height * 0.3, m.position.z, S.scene, 7) }
		S.tick((dt) => { for (const m of scroll) { m.position.x -= SPD * dt; if (m.position.x < -SPAN / 2) m.position.x += SPAN } })
		snowfall(S, { n: 700 })

		// ---------- the Christmas Express ----------
		const train = grp(0, 0, 0, S.scene); const wheels = []
		const wheel = (x, z, r, c) => { const g = grp(x, r, z, train); const w = cyl(r, r, 0.22, c, 0, 0, 0, g, 18); w.rotation.x = Math.PI / 2; for (let k = 0; k < 3; k++) { const sp = box(r * 1.8, 0.08, 0.24, GOLD, 0, 0, 0, g, 0.02); sp.rotation.z = k * Math.PI / 3 } cyl(r * 0.25, r * 0.25, 0.26, GOLD, 0, 0, 0, g, 10).rotation.x = Math.PI / 2; fuse(g); wheels.push({ g, r }); return g }
		const carLen = L / 2 - 0.15
		;[-1, 1].forEach((side, k) => {
			const cx = side * L / 4; const col = k ? '#c51f42' : '#007963'; const h = ROOF - 1.1
			box(carLen, h, W - 0.2, col, cx, 0.9 + h / 2, 0, train, 0.2)
			coach(train, cx, carLen, W, ROOF, side)
			box(carLen + 0.2, 0.25, W, '#233a55', cx, ROOF - 0.125, 0, train, 0.1); box(carLen + 0.1, 0.18, W - 0.1, GOLD, cx, ROOF - 0.34, 0, train, 0.04); box(carLen, 0.16, W - 0.12, GOLD, cx, 1.2, 0, train, 0.04)
			for (let x = -carLen / 2 + 1.1; x < carLen / 2 - 0.8; x += 1.5) [-1, 1].forEach((s) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.9), glow('#ffe39a')); w.position.set(cx + x, 2.9, s * (W / 2 - 0.09)); w.rotation.y = s > 0 ? 0 : Math.PI; train.add(w) })
			;[-1, 1].forEach((s) => { const wr = torus(0.45, 0.16, '#1c8a4a', cx, 2.9, s * (W / 2 - 0.05), train); void wr; sph(0.12, RED, cx, 2.5, s * (W / 2 + 0.05), train) })
			for (const x of [-carLen / 2 + 1, -carLen / 2 + 2.1, carLen / 2 - 2.1, carLen / 2 - 1]) [-1, 1].forEach((s) => wheel(cx + x, s * (W / 2 - 0.35), 0.45, '#2a2150'))
			;[-1, 1].forEach((s) => lights(S, [v3(cx - carLen / 2, ROOF + 0.02, s * (W / 2 + 0.02)), v3(cx + carLen / 2, ROOF + 0.02, s * (W / 2 + 0.02))], { sag: 0, gap: 0.5, r: 0.1, wire: false }))
		})
		box(0.5, 0.3, 1, '#2a2150', 0, 1.1, 0, train, 0.05); box(0.4, 0.06, W - 0.4, GOLD, 0, ROOF + 0.01, 0, train, 0.02)
		// a candy-cane railing at the back
		;[-1, 1].forEach((s) => { const p = canePost(1.4, 0.12); p.position.set(-L / 2 - 0.05, ROOF, s * (W / 2 - 0.12)); train.add(p) })
		;[0.6, 1.25].forEach((y) => box(0.12, 0.12, W - 0.2, GOLD, -L / 2 - 0.05, ROOF + y, 0, train, 0.04)); lights(S, [v3(-L / 2 - 0.05, ROOF + 1.35, -W / 2), v3(-L / 2 - 0.05, ROOF + 1.35, W / 2)], { sag: 0.15, gap: 0.4, r: 0.1 })
		// the engine
		const ex = L / 2 + 0.2
		box(3.2, ROOF + 1.6 - 1, W - 0.2, GREEN, ex + 1.6, 1 + (ROOF + 0.6) / 2, 0, train, 0.2); box(3.6, 0.3, W + 0.2, RED, ex + 1.6, ROOF + 1.75, 0, train, 0.1)
		;[-1, 1].forEach((s) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.1), glow('#ffe39a')); w.position.set(ex + 1.6, ROOF + 0.4, s * (W / 2 - 0.09)); w.rotation.y = s > 0 ? 0 : Math.PI; train.add(w) })
		const boiler = cyl(1.35, 1.35, 5.6, RED, ex + 6, 2.9, 0, train, 28); boiler.rotation.z = Math.PI / 2
		for (const x of [3.8, 5.4, 7, 8.5]) { const b = torus(1.37, 0.09, GOLD, ex + x, 2.9, 0, train); b.rotation.y = Math.PI / 2 }
		const front = cyl(1.4, 1.4, 0.5, '#2a2150', ex + 9, 2.9, 0, train, 28); front.rotation.z = Math.PI / 2
		const wreath = torus(0.75, 0.25, '#1c8a4a', ex + 9.3, 2.9, 0, train); wreath.rotation.y = Math.PI / 2; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; sph(0.11, k % 2 ? RED : GOLD, ex + 9.5, 2.9 + Math.sin(a) * 0.75, Math.cos(a) * 0.75, train) }
		;[-1, 1].forEach((s) => { const bw = torus(0.22, 0.08, RED, ex + 9.55, 2.25, s * 0.22, train); bw.rotation.y = Math.PI / 2 })
		const lamp = sph(0.35, '#fff6c8', ex + 9.1, 4.55, 0, train); lamp.material = glow('#fff6c8')
		cyl(0.45, 0.32, 1.6, '#2a2150', ex + 7.8, 4.8, 0, train, 16); cyl(0.6, 0.45, 0.4, GOLD, ex + 7.8, 5.75, 0, train, 16); const dome = sph(0.5, GOLD, ex + 5.6, 4.25, 0, train); void dome
		// Running boards and a ribbed brass cab roof
		for (const s of [-1, 1]) {
			box(6.3, 0.24, 0.78, '#303348', ex + 6.04, 1.65, s * 1.58, train)
			box(6.32, 0.08, 0.095, GOLD, ex + 6.04, 1.7, s * 1.975, train)
			box(0.08, 1.18, 0.1, '#834636', ex + 1.6, ROOF + 0.4, s * (W / 2 - 0.056), train)
		}
		for (let j = -2; j <= 2; j++) box(0.085, 0.068, W + 0.12, '#ff9e57', ex + 1.6 + j * 0.61, ROOF + 1.9, 0, train, 0.03)
		const cc = cone(1.3, 1.4, RED, ex + 9.9, 0.8, 0, train, 4); cc.rotation.z = -Math.PI / 2
		for (const x of [4.6, 6.6]) [-1, 1].forEach((s) => wheel(ex + x, s * (W / 2 - 0.1), 0.9, RED))
		wheel(ex + 8.6, -(W / 2 - 0.35), 0.45, '#2a2150'); wheel(ex + 8.6, W / 2 - 0.35, 0.45, '#2a2150')
		const bell = grp(ex + 4.4, 4.4, 0, train); cone(0.3, 0.45, GOLD, 0, 0, 0, bell, 12); sph(0.08, GOLD, 0, -0.25, 0, bell)
		fuse(train, [bell, ...wheels.map(w => w.g)])
		let puffT = 0; let chugT = 0; let whistleT = 6
		S.tick((dt, t) => {
			for (const w of wheels) w.g.rotation.z -= dt * SPD / w.r * 0.35
			bell.rotation.z = Math.sin(t * 6) * 0.3
			if ((puffT -= dt) < 0) { puffT = 0.11; S.puff(v3(ex + 7.8, 6.1, rand(-0.2, 0.2)), pick(['#ffffff', '#eef2f8', '#dfe6f0']), v3(-SPD * 0.55, rand(2, 3.5), rand(-0.6, 0.6)), { size: rand(0.45, 0.7), life: 1.5, grow: 1.6 }) }
			if ((chugT -= dt) < 0) { chugT = 0.42; sfx.chug() }
			if ((whistleT -= dt) < 0) { whistleT = rand(10, 16); sfx.whistle(); S.puff(v3(ex + 5.6, 4.9, 0), '#ffffff', v3(-SPD * 0.4, 4, 0), { size: 0.6, life: 1, grow: 2 }) }
		})

		// ---------- physics ----------
		const world = new CANNON.World({ gravity: V(0, -20, 0) }); world.broadphase = new CANNON.SAPBroadphase(world)
		const mChar = new CANNON.Material('char'); const mTrain = new CANNON.Material('train')
		// slick feet: each character grips with its own legs (a force towards where it wants to go), so a round body
		// doesn't get stuck rolling against its own balance
		world.addContactMaterial(new CANNON.ContactMaterial(mChar, mTrain, { friction: 0, restitution: 0.05 }))
		world.addContactMaterial(new CANNON.ContactMaterial(mChar, mChar, { friction: 0.35, restitution: 0.25 }))
		const fixed = (half, pos) => { const b = new CANNON.Body({ mass: 0, material: mTrain }); b.addShape(new CANNON.Box(V(...half))); b.position.set(...pos); world.addBody(b); return b }
		const roofBody = fixed([L / 2 + 0.1, 0.3, W / 2], [0, ROOF - 0.3, 0])
		fixed([L / 2, (ROOF - 1.5) / 2, W / 2 - 0.1], [0, (ROOF + 0.3) / 2, 0]) // the carriage sides, to dangle against
		fixed([1.6, 0.9, W / 2], [ex + 1.6, ROOF + 0.9, 0]) // the engine's cab at the front
		fixed([0.1, 0.75, W / 2], [-L / 2 - 0.05, ROOF + 0.75, 0]) // the railing at the back
		const ground = new CANNON.Body({ mass: 0, material: mTrain }); ground.addShape(new CANNON.Plane()); ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0); world.addBody(ground)

		// ---------- the brawlers ----------
		const cols = Math.ceil(n / 2)
		const P = shuffle(teams).map((team, i) => {
			const x = cols > 1 ? -L / 2 + 2 + (Math.floor(i / 2) / (cols - 1)) * (L - 4.5) : 0; const z = i % 2 ? 0.95 : -0.95
			const b = new CANNON.Body({ mass: 1, material: mChar, linearDamping: 0.08, angularDamping: 0.35 })
			b.addShape(new CANNON.Sphere(0.46), V(0, -0.42, 0)); b.addShape(new CANNON.Sphere(0.46), V(0, 0.42, 0)); b.position.set(x, ROOF + C2F + 0.05, z + rand(-0.2, 0.2)); world.addBody(b)
			const c = S.char(team)
			return { team, c, b, yaw: z > 0 ? Math.PI : 0, vx: 0, vz: 0, stun: 0, rise: 1, spin: 0, grab: null, heldBy: [], hang: null, out: false, think: rand(0.3, 1), cool: rand(0.5, 1.5), goal: null, foe: null, air: 0 }
		})
		window.__expressP = P
		const live = () => P.filter((p) => !p.out)
		let roundV = []; let roundT = 0; let started = false
		const tally = window.__expressTally = { grabs: 0, throws: 0, shoves: 0, hangs: 0, climbs: 0, stomps: 0, slips: 0, fellFromHang: 0, outs: 0 }
		const isV = (p) => roundV.includes(p)
		const grounded = (p) => p.b.position.y - (ROOF + C2F) < 0.18 && Math.abs(p.b.position.z) < W / 2 && Math.abs(p.b.position.x) < L / 2 + 0.2 && p.b.velocity.y < 2
		const dist = (a, b) => Math.hypot(a.b.position.x - b.b.position.x, a.b.position.z - b.b.position.z)
		const onRoof = (x, z, m = 0.6) => v3(clamp(x, -L / 2 + m, L / 2 - m), 0, clamp(z, -W / 2 + m, W / 2 - m))

		// grab: a joint from the grabber's hands to the nearest point of the other one
		const grab = (a, v) => {
			const d = a.b.position.vsub(v.b.position); d.y = 0; d.normalize()
			const wp = v.b.position.vadd(d.scale(0.45)).vadd(V(0, 0.2, 0)); const lp = v.b.pointToLocalFrame(wp)
			const con = new CANNON.PointToPointConstraint(a.b, V(0, 0.35, 0.62), v.b, lp, 160); world.addConstraint(con)
			tally.grabs++; a.grab = { v, con, t: 0, lethal: isV(v), dir: pick([-1, 1]) }; v.heldBy.push(a); v.stun = 99; a.c.userData.armPose = ARMS.reach; jiggle(v.c, 1); jiggle(a.c, 0.4)
			sfx.pop(); if (a.grab.lethal || Math.random() < 0.4) S.status(`✊ ${jn(a.team)}が ${jn(v.team)}を つかんだ！`)
		}
		const letGo = (a, extra = null) => {
			const g = a.grab; if (!g) return; world.removeConstraint(g.con); a.grab = null; a.spin = 0; a.c.userData.armPose = null; a.cool = rand(0.7, 1.4)
			const v = g.v; v.heldBy = v.heldBy.filter((x) => x !== a); if (!v.heldBy.length) v.stun = g.lethal ? 1.8 : rand(0.8, 1.3)
			if (extra) { v.b.velocity.vadd(extra, v.b.velocity); tally.throws++; jiggle(v.c, 1.3) }
		}
		// shove: a two-handed push
		const shove = (a, t) => {
			const d = t.b.position.vsub(a.b.position); d.y = 0; d.normalize()
			tally.shoves++; const k = isV(t) ? 6.5 : 4.2; t.b.velocity.vadd(V(d.x * k, 3, d.z * k), t.b.velocity); t.stun = Math.max(t.stun, 0.7); a.b.velocity.vadd(V(d.x * 2.5, 0.5, d.z * 2.5), a.b.velocity)
			jiggle(t.c, 1.5, { x: d.x, z: d.z }); jiggle(a.c, 0.5); a.c.userData.armPose = ARMS.shove; S.wait(0.35).then(() => { if (!a.grab && !a.hang) a.c.userData.armPose = null }); a.cool = rand(0.8, 1.5); sfx.bonk()
		}
		// catching the roof edge: a joint from the top of the head (the hands, raised) to the edge
		const catchEdge = (p) => {
			const s = Math.sign(p.b.position.z) || 1; const hx = clamp(p.b.position.x, -L / 2 + 0.4, L / 2 - 0.4)
			const con = new CANNON.PointToPointConstraint(roofBody, V(hx, 0.3, s * (W / 2 + 0.4)), p.b, V(0, 0.95, 0), 400); world.addConstraint(con)
			p.spin = 0; p.b.angularVelocity.set(0, 0, 0)
			const lethal = isV(p); p.hang = { con, s, x: hx, t: 0, until: lethal ? 2.4 : rand(1, 1.8), lethal }; if (lethal) p.hungOnce = true; p.stun = 99; tally.hangs++; p.b.velocity.scale(0.35, p.b.velocity)
			p.c.userData.armPose = ARMS.hang; sfx.boing(); S.status(`😱 ${jn(p.team)}が ぶらさがってる！`)
			if (lethal) { const st = live().filter((o) => o !== p && !isV(o) && !o.hang && !o.grab).sort((a, b) => dist(a, p) - dist(b, p))[0]; if (st) st.stomp = p }
		}
		const dropHang = (p, vel) => { if (!p.hang) return; world.removeConstraint(p.hang.con); p.hang = null; p.c.userData.armPose = null; p.b.velocity.copy(vel); p.stun = 2 }
		const knockOut = (p) => {
			tally.outs++; p.out = true; p.stun = 99; for (const a of [...p.heldBy]) letGo(a); if (p.grab) letGo(p)
			const left = live().length; S.out(p.team, `💨 ${jn(p.team)}が おちた！ のこり ${left}チーム`); S.banner(pick(['バイバ〜イ！', 'ヒュ〜ン！', 'ポーン！']), '#3a8bff'); sfx.fall(); S.shake = 0.25
			p.outT = 0
		}

		// AI: decide what to do next
		const think = (p) => {
			const others = live().filter((o) => o !== p && !o.hang)
			if (p.stomp && (p.stomp.out || !p.stomp.hang)) p.stomp = null
			if (p.stomp) { p.goal = onRoof(p.stomp.hang.x, p.stomp.hang.s * (W / 2 - 0.65), 0.3); return }
			if (isV(p)) { // run from the nearest attacker (and get dizzy near the end)
				const near = others.filter((o) => !isV(o)).sort((a, b) => dist(a, p) - dist(b, p))[0]
				if (roundT > 2.5) { const s = Math.sign(p.b.position.z) || 1; p.goal = onRoof(p.b.position.x + rand(-1, 1), s * W / 2, 0.35); return }
				if (near && dist(near, p) < 1.4 && p.cool <= 0 && Math.random() < 0.3) { shove(p, near); return }
				p.goal = near ? onRoof(p.b.position.x - (near.b.position.x - p.b.position.x) * 2 + rand(-1.5, 1.5), p.b.position.z - (near.b.position.z - p.b.position.z) + rand(-0.8, 0.8)) : onRoof(rand(-L / 2, L / 2), rand(-1, 1))
				return
			}
			// attackers gang up on this round's targets
			const targets = roundV.filter((v) => !v.out && !v.hang)
			if (targets.length) { const t = targets.sort((a, b) => dist(a, p) - dist(b, p))[0]; p.foe = t; p.goal = onRoof(t.b.position.x, t.b.position.z, 0.45); return }
			// otherwise: friendly brawling, or wandering about
			if (Math.random() < 0.55 && others.length) { const t = pick(others); p.foe = t; p.goal = onRoof(t.b.position.x, t.b.position.z, 0.45) } else { p.foe = null; p.goal = onRoof(p.b.position.x + rand(-4, 4), rand(-1.2, 1.2)) }
		}

		// every physics step: balance, turning, walking, grabbing and swinging
		const control = (p, h) => {
			const b = p.b
			if (p.out) return
			if (!p.hang && grounded(p)) b.force.x -= 1.2 // wind from the train going along
			if (p.stun > 0 && p.stun < 90) { p.stun -= h; if (p.stun <= 0) p.rise = 0 }
			const balancing = p.stun <= 0 && !p.hang && !p.heldBy.length
			if (balancing) {
				p.rise = Math.min(1, p.rise + h * 1.6)
				const up = b.quaternion.vmult(UP); const ax = up.cross(UP); const K = 30 + 60 * p.rise
				b.torque.x += ax.x * K - b.angularVelocity.x * 9; b.torque.z += ax.z * K - b.angularVelocity.z * 9
				if (p.spin) b.torque.y += (p.spin - b.angularVelocity.y) * 6
				else { const f = b.quaternion.vmult(V(0, 0, 1)); let e = p.yaw - Math.atan2(f.x, f.z); e = Math.atan2(Math.sin(e), Math.cos(e)); b.torque.y += e * 6 - b.angularVelocity.y * 1.5 }
				if (grounded(p) && up.y > 0.7) { const fx = clamp((p.vx - b.velocity.x) * 12, -30, 30); const fz = clamp((p.vz - b.velocity.z) * 12, -30, 30); b.force.x += fx; b.force.z += fz }
				else if (grounded(p)) { b.force.x -= b.velocity.x * 4; b.force.z -= b.velocity.z * 4 }
			} else if (grounded(p) && !p.heldBy.length) { b.force.x -= b.velocity.x * 3; b.force.z -= b.velocity.z * 3 } // tumbling: slide to a stop
			if (!isV(p) && !p.hang && !p.heldBy.length && started && Math.abs(b.position.z) > W / 2 - 0.45 && Math.abs(b.position.z) < W / 2 + 0.3 && b.position.z * b.velocity.z > 0.3 && S.time - (p.edgeT || -9) > 0.6) {
				p.edgeT = S.time; p.teeter = Math.random() < 0.92
				if (p.teeter) { const sg = Math.sign(b.position.z); p.goal = onRoof(b.position.x, -sg * 0.6); p.foe = null; p.think = 0.9; p.saving = { sg, t: 0 }; b.velocity.set(b.velocity.x * 0.5, Math.max(b.velocity.y, 2.2), b.velocity.z * 0.3); p.c.userData.armPose = ARMS.lift; S.wait(0.4).then(() => { if (!p.hang && !p.grab) p.c.userData.armPose = null }); if (Math.random() < 0.4) S.status(`😅 ${jn(p.team)}: あぶない〜！`) }
			}
			// wobbling back from the edge: a strong pull inwards until safely away from it
			if (p.saving) { const sv = p.saving; sv.t += h; b.force.z += -sv.sg * 45 - b.velocity.z * 5; if (sv.t > 1.2 || Math.abs(b.position.z) < W / 2 - 0.8 || p.hang || p.heldBy.length || isV(p)) p.saving = null }
			// hanging: straight down against the carriage, facing it, no twirling
			if (p.hang) {
				const up = b.quaternion.vmult(UP); const ax = up.cross(UP); b.torque.x += ax.x * 70 - b.angularVelocity.x * 10; b.torque.z += ax.z * 70 - b.angularVelocity.z * 10
				const f = b.quaternion.vmult(V(0, 0, 1)); let e = Math.atan2(0, -p.hang.s) - Math.atan2(f.x, f.z); e = Math.atan2(Math.sin(e), Math.cos(e)); b.torque.y += e * 25 - b.angularVelocity.y * 8
				b.force.x -= b.velocity.x * 3 // no swinging along the train either
			}
			// climbing back up: the grip slides down the body (it hauls itself up), then rolls in onto the roof
			if (p.hang && p.hang.climb != null) {
				const hg = p.hang; hg.climb = Math.min(1, hg.climb + h / 0.9); const up = Math.min(1, hg.climb / 0.6); const inn = Math.max(0, (hg.climb - 0.6) / 0.4)
				hg.con.pivotB.set(0, 0.95 - 1.85 * up, 0); hg.con.pivotA.set(hg.x, 0.3, hg.s * (W / 2 + 0.4 - 1.15 * inn))
				if (hg.climb >= 1) { world.removeConstraint(hg.con); p.hang = null; p.c.userData.armPose = null; p.stun = 0.3; tally.climbs++; S.status(`💪 ${jn(p.team)}が のぼった！ セーフ！`) }
			}
			const g = p.grab
			if (g) {
				g.t += h; const v = g.v
				if (g.t > 0.3) { v.b.force.y += g.t < 0.75 ? 27 : 23; p.c.userData.armPose = ARMS.lift } // lift them up
				if (g.t > 0.75) { // swing round, then let go at the right moment
					p.spin = g.dir * (g.lethal ? 8.5 : 7)
					const vel = v.b.velocity; const sp = Math.hypot(vel.x, vel.z)
					if (g.lethal) {
						const s = Math.sign(v.b.position.z) || g.side || (g.side = pick([-1, 1])); g.side = g.side || s
						if ((sp > 3.5 && vel.z * g.side / sp > 0.8 && g.t > 1.05) || g.t > 2.2) { letGo(p, V(0, 3.5, g.side * 4)); S.banner('ポーイ！', '#ff6fa2'); sfx.whoosh() }
					} else if ((sp > 3 && Math.abs(vel.x) / sp > 0.88 && g.t > 1) || g.t > 1.9) { v.b.velocity.z *= 0.25; letGo(p, V(0, 2.5, 0)); sfx.whoosh() }
				}
				if (!g.lethal && g.t > 0.5 && g.t < 0.6 && Math.random() < 0.02) letGo(p) // sometimes they wriggle free
			}
		}

		// each frame (game time): thinking, edges, hanging, falling, and the model following its body
		let acc = 0
		const H = 1 / 120
		S.tick((dt) => {
			if (!started) dt = Math.min(dt, 0.05)
			roundT += dt
			for (const p of P) {
				if (p.out) continue
				if (started && !p.hang && !p.heldBy.length && p.stun <= 0 && !p.grab) {
					if ((p.think -= dt) < 0) { p.think = rand(0.25, 0.6); think(p) }
					p.cool -= dt
					const goal = p.goal; let vx = 0; let vz = 0
					if (goal) { const dx = goal.x - p.b.position.x; const dz = goal.z - p.b.position.z; const d = Math.hypot(dx, dz); if (d > 0.3) { const sp = isV(p) ? 3.4 : 3.8; vx = dx / d * sp; vz = dz / d * sp; p.yaw = Math.atan2(dx, dz) } }
					p.vx = vx; p.vz = vz
					// close enough to a foe: grab or shove
					const f = p.foe
					if (f && !f.out && !f.hang && p.cool <= 0 && dist(p, f) < 1.3 && grounded(p)) {
						p.yaw = Math.atan2(f.b.position.x - p.b.position.x, f.b.position.z - p.b.position.z)
						const lethal = isV(f)
						if (!f.heldBy.length && !f.grab && (lethal ? Math.random() < 0.7 : Math.random() < 0.45)) grab(p, f); else shove(p, f)
						p.foe = lethal ? f : null
					}
					// stomping the fingers of a target hanging off the edge
					if (p.stomp && p.stomp.hang && grounded(p) && Math.hypot(p.b.position.x - p.stomp.hang.x, p.b.position.z - p.stomp.hang.s * (W / 2 - 0.65)) < 0.5) { p.b.velocity.y = 7; p.stompT = 0.2; p.vx = p.vz = 0 }
				} else { p.vx = 0; p.vz = 0 }
				if (p.stompT > 0) { p.stompT -= dt; if (p.stompT <= 0) p.stompWait = true }
				if (p.stompWait && grounded(p)) {
					p.stompWait = false; const v = p.stomp
					if (v && v.hang && Math.abs(p.b.position.x - v.hang.x) < 1.1) { tally.stomps++; S.banner('ドン！', '#ffd23f'); sfx.thud(); S.shake = 0.3; S.burst(v3(v.hang.x, ROOF + 0.1, v.hang.s * W / 2), '#ffffff', 10, 3); dropHang(v, V(0, -2, v.hang.s * 2)) }
					p.stomp = null
				}
				const z = Math.abs(p.b.position.z)
				// near the edge: non-targets usually wobble and hop back to safety (so hanging stays a special moment)
				// over the side: catch the edge (or not, if it's your turn to go)
				if (!p.hang && !p.heldBy.length && z > W / 2 + 0.05 && p.b.position.y > ROOF - 1.4 && p.b.position.y < ROOF + 3) {
					if (!isV(p)) catchEdge(p)
					else if (!p.hungOnce && !p.edgeTry) { p.edgeTry = true; if (Math.random() < 0.35) catchEdge(p) } // one go at grabbing the edge
				}
				if (p.hang) {
					const hg = p.hang; hg.t += dt
					if (!hg.lethal && hg.t > hg.until && hg.climb == null) { hg.climb = 0; sfx.boing() }
					else if (hg.lethal && hg.t > hg.until) { tally.fellFromHang++; S.status(`😵 ${jn(p.team)}の てが すべった…`); dropHang(p, V(0, -1, hg.s * 1.2)) }
				}
				if (!p.hang && !p.heldBy.length && p.b.position.y < ROOF - 1.8 && z > W / 2) { if (isV(p)) knockOut(p); else catchEdge(p) }
				// if a round drags on, the ice does the job
				if (isV(p) && roundT > 5 && !p.hang && !p.heldBy.length && !p.out && S.time - (p.slipT || -9) > 1.8) { p.slipT = S.time; p.hungOnce = true; tally.slips++; const s = Math.sign(p.b.position.z) || 1; p.b.velocity.set(0, 5, s * 7.5); p.stun = 2; S.banner('ツルッ！', '#7ad0ff'); S.status(`🧊 ${jn(p.team)}が こおりで すべった！`) }
			}
			acc += Math.min(dt, 0.25)
			let k = 0; while (acc >= H && k < 40) { for (const p of P) control(p, H); world.step(H); acc -= H; k++ }
			// fallen characters land in the snow and get left behind
			for (const p of P) {
				if (p.out && !p.gone) { p.outT += dt; if (p.b.position.y < 1.6) p.b.position.x -= SPD * dt; if (p.outT > 4) { p.gone = true; world.removeBody(p.b); p.c.visible = false; S.untag(p.team) } }
				const b = p.b; const o = b.quaternion.vmult(V(0, -C2F, 0)); p.c.position.set(b.position.x + o.x, b.position.y + o.y, b.position.z + o.z); p.c.quaternion.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w)
				const u = p.c.userData
				u.mode = p.out ? 'rag' : p.hang || p.heldBy.length ? 'scared' : p.stun > 0 ? 'rag' : Math.hypot(b.velocity.x, b.velocity.z) > 1 && grounded(p) ? 'run' : 'idle'
			}
			// the camera frames the players still on the train: in close when they bunch up to fight, further out when
			// they spread along the roof. The roof's full width stays in shot (the edges are where the action is), and
			// the framed stretch eases in and out so the zoom doesn't twitch.
			const lv = live(); let x0 = Infinity; let x1 = -Infinity; let ytop = ROOF; let ybot = ROOF
			for (const p of lv) { const x = p.b.position.x; x0 = Math.min(x0, x); x1 = Math.max(x1, x); ytop = Math.max(ytop, p.b.position.y + 1); ybot = Math.min(ybot, p.b.position.y - 1.2) }
			if (!lv.length) { x0 = -L / 2; x1 = L / 2 }
			const half = Math.max(3.2, (x1 - x0) / 2 + 2.4); const mid = clamp((x0 + x1) / 2, -L / 2 + half - 3, L / 2 - half + 3)
			camX.mid += (mid - camX.mid) * Math.min(1, dt * 1.6); camX.half += (half - camX.half) * Math.min(1, dt * (half > camX.half ? 2.5 : 1)) // zoom out quicker than in
			const pts = [v3(camX.mid - camX.half, ROOF, -W / 2 - 0.6), v3(camX.mid + camX.half, ROOF, W / 2 + 0.6), v3(camX.mid, ytop, 0), v3(camX.mid, ybot, 0)]
			S.fit(pts, { pitch: 0.78, yaw: 0.22, pad: 1.05, min: 7.5, rate: 2, right: 0.17 })
		})
		const camX = { mid: 0, half: L / 2 }
		S.fit([v3(-L / 2, ROOF, -W / 2), v3(L / 2, ROOF + 2, W / 2)], { pitch: 0.78, yaw: 0.22, pad: 1.05, min: 12, snap: true, right: 0.17 })

		// ---------- the rounds ----------
		sfx.whistle()
		await S.countdown('🚂 クリスマス・エクスプレス！')
		started = true; S.status('🚂 やねの うえで バトル！ おとされないでね！')
		const plan = groupRounds(victims(order), Math.min(n - 1, 4)) // at most 4 rounds: about 30 s, whatever the team count
		const pause = clamp((21 - plan.length * 4.5) / plan.length, 1.2, 9) // few teams: more brawling between knock-outs
		for (const group of plan) {
			await S.wait(pause * rand(0.85, 1.15))
			const vs = group.map((tm) => P.find((p) => p.team === tm)).filter(Boolean)
			if (!vs.length) continue
			roundV = vs; roundT = 0
			await new Promise((res) => { const off = S.tick(() => { if (vs.every((v) => v.out)) { off(); res() } }) })
			roundV = []
		}
		const w = live()[0]
		if (w) { w.c.userData.mode = 'cheer'; S.confetti(w.c.position.clone().setY(ROOF + 2)); S.status(`🏆 ${jn(w.team)}が さいごまで のこった！`); sfx.whistle() }
		await S.wait(2.6)
	}
}

// a snowy pine for the scenery
function pineTree () { const g = grp(); cyl(0.18, 0.25, 0.8, '#8a5a3b', 0, 0.4, 0, g, 8); [[1.3, 1.4, 1.1], [1, 1.2, 1.9], [0.7, 1, 2.6]].forEach(([r, h, y]) => { cone(r, h, '#2fae6a', 0, y, 0, g, 10); cone(r * 0.55, h * 0.4, '#ffffff', 0, y + h * 0.33, 0, g, 10) }); g.scale.setScalar(rand(1.2, 2)); return fuse(g) }
