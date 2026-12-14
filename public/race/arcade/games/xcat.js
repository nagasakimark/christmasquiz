// Christmas version of Cat Pat Table: the cat at the Christmas dinner table, by the tree. Last one on the table wins.
import { RED, GREEN, GOLD, xtree, presentPile, lights } from '../xmas.js'
import { THREE, rand, pick, shuffle, clamp, v3, sph, box, cyl, cone, torus, capsule, grp, plane, eye, hat, sfx, victims, rounds, MULTI, disc, geo, mat, smooth, PAL, jn } from '../engine.js'

export default {
	title: 'Christmas Cat', emoji: '🐈', xmas: true,
	async run (S, teams, order) {
		const n = teams.length; const cols = Math.max(Math.min(n, 5), Math.ceil(Math.sqrt(n * 4.5))); const rows = Math.ceil(n / cols)
		const TW = Math.max(14, cols * 2.1 + 3); const TD = Math.max(6.6, rows * 2.4 + 3.2); const back = -TD / 2; const FL = -9
		S.sky('#4a2f4f', '#ffcf9a', false)
		// the room
		S.add(plane(140, 80, '#d9a066', 0, FL, -10))
		box(130, 60, 1, '#f3e2c8', 0, FL + 30, back - 14, S.scene, 0.1)
		for (let x = -60; x < 62; x += 6) box(2, 60, 0.2, GREEN, x, FL + 30, back - 13.3, S.scene, 0.05)
		const wx = -TW / 2 - 5; const wz = back - 13
		box(13, 11, 0.4, '#ffffff', wx, 7, wz, S.scene); box(12, 10, 0.4, '#2b3f8c', wx, 7, wz + 0.2, S.scene); for (let k = 0; k < 30; k++) { const f = sph(0.12, '#ffffff', wx + rand(-5.6, 5.6), rand(2.4, 11.6), wz + 0.45); f.castShadow = false; S.add(f) } box(0.4, 10, 0.3, '#ffffff', wx, 7, wz + 0.4, S.scene); box(12, 0.4, 0.3, '#ffffff', wx, 7, wz + 0.4, S.scene)
		box(12, 1, 0.6, '#ffffff', wx, 2.2, wz + 0.5, S.scene, 0.3)
		// a shelf with books and a little tree
		const sx = TW / 2 + 8; box(10, 0.5, 2.6, '#c98b55', sx, 4, wz + 1.2, S.scene); for (let k = 0; k < 9; k++) box(0.7, rand(1.8, 2.6), 1.4, pick(PAL), sx - 4 + k * 0.9, 5.2, wz + 1.6, S.scene, 0.06)
		box(10, 0.5, 2.6, '#c98b55', sx, 0, wz + 1.2, S.scene); const pp = presentPile(3, 0.8); pp.position.set(sx + 1, 0.25, wz + 1.4); S.add(pp)
		// the big Christmas tree beside the cat
		const bigTree = xtree(5.2, S); bigTree.position.set(-TW / 2 - 4.5, FL, back - 7); S.add(bigTree); const gp = presentPile(4, 1.6); gp.position.set(-TW / 2 - 4, FL, back - 3); S.add(gp)
		const lw = []; for (let k = 0; k <= 16; k++) lw.push(v3(-TW / 2 - 12 + k * (TW + 16) / 16, 15.4 - Math.sin(k / 16 * Math.PI) * 1.2, wz + 0.8)); lights(S, lw, { sag: 0, gap: 0.6, r: 0.18, wire: false })
		// garland
		for (let x = -TW / 2 - 12; x < TW / 2 + 4; x += 1.5) { const b = sph(0.28, pick(['#ff4d6d', '#ffd23f', '#4cd964', '#3a8bff']), x, 13.6 - Math.sin((x + TW / 2 + 12) / (TW + 16) * Math.PI) * 2.4, wz + 0.7); b.castShadow = false; S.add(b) }
		// the table
		box(TW + 0.5, 0.7, TD + 0.5, '#a8683c', 0, -0.35, 0, S.scene, 0.3)
		box(TW, 0.2, TD, RED, 0, -0.05, 0, S.scene, 0.1); box(TW + 0.3, 0.9, 0.06, RED, 0, -0.5, TD / 2 + 0.05, S.scene, 0.02)
		for (let x = -TW / 2 + 1.8; x < TW / 2 - 1.2; x += 1.6) for (let z = back + 1.8; z < TD / 2 - 1.2; z += 1.6) { const d = sph(0.13, GOLD, x, 0.06, z); d.scale.y = 0.1; d.castShadow = false; S.add(d) }
		box(TW - 0.6, 0.03, 0.5, GOLD, 0, 0.06, TD / 2 - 0.4, S.scene, 0.01)
		// candles at the front corners
		;[-1, 1].forEach((s) => { const g = grp(s * (TW / 2 - 0.7), 0.05, TD / 2 - 0.7, S.scene); cyl(0.5, 0.5, 0.1, GOLD, 0, 0.05, 0, g, 14); cyl(0.16, 0.16, 1.1, '#ffffff', 0, 0.6, 0, g, 10); const fl = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.3, 8), new THREE.MeshBasicMaterial({ color: '#ffb31a' })); fl.position.y = 1.3; g.add(fl); S.tick((dt, t) => { fl.scale.y = 1 + Math.sin(t * 13 + s) * 0.2 }) })
		;[-1, 1].forEach((a) => [-1, 1].forEach((b) => cyl(0.5, 0.4, -FL - 0.8, '#a8683c', a * (TW / 2 - 1.2), FL / 2 - 0.4, b * (TD / 2 - 1.2), S.scene)))

		// the cat
		const FUR = '#ffb347'; const STRIPE = '#f07c2a'; const CREAM = '#fff5e6'; const PINK = '#ff9fbf'; const DARK = '#3a2316'
		const cat = grp(0, 0, back - 3.4, S.scene)
		const body = sph(1, FUR, 0, -1.6, -1.2, cat); body.scale.set(3.6, 4.6, 2.8); sph(1, CREAM, 0, -1, 0.7, cat).scale.set(2.3, 3.2, 1.2)
		;[-1, 1].forEach((s) => { sph(1, FUR, s * 2.9, -5, -0.8, cat).scale.set(1.9, 2.4, 2.4) })
		torus(2, 0.32, '#ff4d6d', 0, 2.35, -0.2, cat).rotation.x = Math.PI / 2; const bell = sph(0.62, '#ffd23f', 0, 1.9, 1.9, cat)
		const head = grp(0, 5.4, 0, cat)
		sph(1, FUR, 0, 0, 0, head).scale.set(4.3, 3.5, 3)
		;[-1, 1].forEach((s) => { const e = grp(s * 2.8, 2.5, 0, head); e.rotation.z = -s * 0.5; cone(1.35, 2.3, FUR, 0, 0.5, 0, e, 24); cone(0.8, 1.5, PINK, 0, 0.35, 0.75, e, 24) })
		;[-1, 1].forEach((s) => { sph(1, CREAM, s * 0.75, -1.3, 2.55, head).scale.set(1.15, 0.85, 0.7); const c = sph(1, '#ffb0c4', s * 2.85, -1, 2.2, head); c.scale.set(0.78, 0.45, 0.26) })
		for (let k = -1; k < 2; k++) { const st = capsule(0.18, 0.8, STRIPE, k * 0.75, 2.8, 2.1, head); st.rotation.x = -0.75 }
		const eyes = []; const pupils = []; const lids = []
		;[-1, 1].forEach((s) => { const e = grp(s * 1.65, 0.25, 2.65, head); sph(1.05, '#ffffff', 0, 0, 0, e).scale.z = 0.45 * 1.05; const iris = sph(0.82, '#45c9a5', 0, -0.05, 0.28, e); iris.scale.z = 0.4 * 0.82; const p = sph(0.6, DARK, 0, -0.05, 0.5, e); p.scale.set(0.6, 0.6, 0.35 * 0.6); sph(0.27, '#ffffff', 0.25, 0.3, 0.74, e); sph(0.13, '#ffffff', -0.28, -0.28, 0.74, e); eyes.push(e); pupils.push(p); const lid = torus(0.78, 0.14, DARK, s * 1.65, 0.15, 2.92, head, Math.PI); lid.rotation.z = Math.PI; lid.scale.z = 0.6; lid.visible = false; lids.push(lid) })
		const nose = sph(0.28, PINK, 0, -0.85, 3.3, head); nose.scale.set(0.36, 0.22, 0.22)
		;[-1, 1].forEach((s) => { torus(0.36, 0.07, DARK, s * 0.36, -1.28, 3.2, head, Math.PI).rotation.z = Math.PI; [-1, 0, 1].forEach((w) => { const ww = cyl(0.035, 0.035, 2.4, '#ffffff', s * 3.5, -1.15 + w * 0.4, 2.7, head, 5); ww.rotation.z = Math.PI / 2 + s * w * 0.18 }) })
		const tongue = capsule(0.32, 0.5, '#ff7090', 0, -1.95, 3.1, head); tongue.scale.z = 0.5; tongue.visible = false
		const sh = hat('oldsanta', { color: FUR, id: '0' }); sh.scale.setScalar(4.4); sh.position.set(0.15, 3.05, 0.35); sh.rotation.set(0.18, 0, 0.08); head.add(sh)
		const tail = []; for (let k = 0; k < 30; k++) tail.push(sph(0.75 - k * 0.006, k > 25 ? CREAM : k % 8 < 3 ? STRIPE : FUR, 0, 0, 0, cat))
		// arms: shoulder, elbow and paw
		const limbGeo = geo('limb', () => new THREE.CylinderGeometry(1, 1, 1, 20))
		const seg = () => { const m = new THREE.Mesh(limbGeo, mat(FUR)); m.castShadow = true; S.add(m); return m }
		const place = (a, b, m, r) => { const d = b.clone().sub(a); const L = d.length(); m.position.copy(a).addScaledVector(d, 0.5); m.scale.set(r, L, r); m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.divideScalar(L || 1)) }
		const paws = [-1, 1].map((s) => {
			const rest = v3(s * 3.6, 0.75, back - 0.4); const p = { s, paw: rest.clone(), rest, shoulder: v3(s * 2.6, 1.4, back - 3.6), up: seg(), low: seg(), j0: sph(1, FUR), j1: sph(1, FUR), hand: grp(0, 0, 0, S.scene) }
			S.add(p.j0, p.j1); sph(1, CREAM, 0, 0, 0.2, p.hand).scale.set(1.3, 0.85, 1.4); for (const x of [-0.7, 0, 0.7]) { sph(0.48, CREAM, x, -0.1, 1.3, p.hand); sph(0.22, PINK, x, -0.45, 1.55, p.hand) } const pad = sph(0.45, PINK, 0, -0.72, 0.3, p.hand); pad.scale.y = 0.4 * 0.45
			return p
		})
		let look = 0; let licking = false; let lickT = 0
		S.tick((dt, t) => {
			tail.forEach((b, i) => { const k = i / 29; b.position.set(3.2 + Math.sin(k * 3.2) * 4 + Math.sin(t * 2.2 + k * 4) * k * 1.4, -7 + k * k * 9, -2 + Math.cos(k * 3) * 1) })
			body.scale.y = 4.6 + Math.sin(t * 1.7) * 0.08
			for (const p of paws) { const e = p.shoulder.clone().lerp(p.paw, 0.5); e.x += p.s * 1.2; e.y += 1.2; place(p.shoulder, e, p.up, 1.05); place(e, p.paw, p.low, 0.9); p.j0.position.copy(p.shoulder); p.j0.scale.setScalar(1.25); p.j1.position.copy(e); p.j1.scale.setScalar(1.02); p.hand.position.copy(p.paw); p.hand.rotation.y = Math.atan2(p.paw.x - e.x, p.paw.z - e.z) }
			const busy = paws.reduce((a, b) => (b.paw.distanceTo(b.rest) > a.paw.distanceTo(a.rest) ? b : a))
			const want = busy.paw.distanceTo(busy.rest) > 1 && !licking ? busy.paw.x : licking ? 0 : Math.sin(t * 0.6) * 3
			look += (want - look) * Math.min(1, dt * 4)
			head.rotation.y = look / (TW / 2 + 2) * 0.55; head.rotation.z = -look / (TW / 2 + 2) * 0.22 + Math.sin(t * 0.9) * 0.05 + (licking ? 0.18 : 0); head.rotation.x = licking ? 0.12 + Math.sin(t * 12) * 0.07 : 0; head.position.x = look * 0.12
			tongue.visible = licking; tongue.position.y = -1.95 + Math.sin(t * 12) * 0.2
			const blink = t % 3.9 < 0.14 || licking; eyes.forEach((e) => { e.visible = !blink }); lids.forEach((l) => { l.visible = blink; l.rotation.z = licking ? 0 : Math.PI; l.position.y = licking ? -0.25 : 0.15 }); pupils.forEach((p) => { p.scale.x = 0.6 * (0.85 + Math.max(0, Math.sin(t * 0.7)) * 0.2) })
			bell.position.x = Math.sin(t * 2) * 0.1
			void lickT
		})
		const movePaw = (p, to, dur, arc = 0) => { const from = p.paw.clone(); return S.anim(dur, (k) => { p.paw.lerpVectors(from, to, k); p.paw.y += Math.sin(k * Math.PI) * arc }, smooth) }

		// beans on the table
		const spots = (cnt) => shuffle(Array.from({ length: cnt }, (_, i) => { const r = Math.floor(i / cols); const inRow = Math.min(cols, cnt - r * cols); return v3((i % cols - (inRow - 1) / 2) * 2.2 + rand(-0.25, 0.25), 0, (r - (rows - 1) / 2) * 2.4 + 1 + rand(-0.2, 0.2)) }))
		const sp = spots(n)
		const B = teams.map((team, i) => { const c = S.char(team); c.position.copy(sp[i]); return { team, c, out: false } })
		S.fit([v3(-TW / 2, 0, -TD / 2), v3(TW / 2, 1.8, TD / 2), v3(0, 12.2, back - 3)], { pitch: 0.38, pad: 1.0, min: 8, snap: true, lift: -0.3 })
		const alive = () => B.filter((b) => !b.out)
		S.tick(() => { const a = alive().filter((b) => !b.busy); S.jostle(a.map((b) => b.c), 1.2); for (const b of a) if (!b.dodge && b.c.position.z < back + 2.3) b.c.position.z += (back + 2.3 - b.c.position.z) * 0.2 })
		const floor = (c) => (Math.abs(c.position.x) < TW / 2 && Math.abs(c.position.z) < TD / 2 ? 0 : FL)
		const shuffleBeans = async () => { const a = alive(); const pos = spots(a.length); await Promise.all(a.map((b, i) => S.wait(rand(0.3)).then(() => { b.c.rotation.y = Math.atan2(pos[i].x - b.c.position.x, pos[i].z - b.c.position.z); return S.hop(b.c, pos[i], 1.2, 0.45) }).then(() => { b.c.rotation.y = 0 }))) }
		S.status('🐈 うごいちゃ だめ…'); sfx.meow(); await S.wait(1.2)
		let fake = false
		for (const group of rounds(victims(order), { multi: 0.28, max: 3 })) {
			await shuffleBeans(); await S.wait(0.4)
			S.status('🐈 ネコが だれかを みてる…'); sfx.meow()
			const vs = group.map((tm) => B.find((b) => b.team === tm))
			// once in a while (and on every near-miss round): a fake-out and a paw lick, or a swat someone jumps over
			if (!vs.length && fake) {
				const o = pick(alive()); const s = o.c.position.x < 0 ? -1 : 1; const p = paws[s < 0 ? 0 : 1]
				await movePaw(p, v3(o.c.position.x + s * 2.9, 1.5, o.c.position.z - 0.2), 0.8, 1.5); o.c.userData.mode = 'scared'; o.busy = true; S.status(`😼 ${jn(o.team)}…`); await S.wait(0.7); sfx.whoosh()
				const from = p.paw.clone(); const end = v3(o.c.position.x - s * 2.6, 1.1, o.c.position.z)
				S.hop(o.c, o.c.position.clone(), 3.2, 0.6); await S.anim(0.3, (k) => { p.paw.lerpVectors(from, end, k) })
				S.banner('セーフ！', '#4cd964'); S.status(`🍀 ${jn(o.team)}が ジャンプで よけた！`); sfx.boing(); await S.wait(0.4); o.busy = false; o.c.userData.mode = 'idle'
				await movePaw(p, p.rest, 0.7, 2); await S.wait(0.6); continue
			}
			if (!fake && alive().length > 1 && (!vs.length || Math.random() < 0.25 || alive().length === 4)) {
				fake = true; const o = pick(alive().filter((b) => !vs.includes(b))); const s = o.c.position.x < 0 ? -1 : 1; const p = paws[s < 0 ? 0 : 1]
				await movePaw(p, v3(o.c.position.x + s * 2.2, 1.8, o.c.position.z), 1, 1.5); o.c.userData.mode = 'scared'; S.status(`😿 ${jn(o.team)}かな？`)
				await S.wait(0.7); S.banner('うそだよ〜！', '#ff9ec0'); o.c.userData.mode = 'idle'; sfx.purr()
				await movePaw(p, v3(s * 0.5, 3.4, back - 0.1), 0.6, 1); licking = true; S.status('👅 ペロペロ… ゴロゴロ…'); await S.wait(1.2); licking = false; sfx.meow()
				await movePaw(p, p.rest, 0.4)
				if (!vs.length) { await S.wait(0.5); continue }
			}
			const s = vs.reduce((a, b) => a + b.c.position.x, 0) / vs.length < 0 ? -1 : 1; const p = paws[s < 0 ? 0 : 1]
			vs.sort((a, b) => (b.c.position.x - a.c.position.x) * s)
			const first = vs[0]
			await movePaw(p, v3(first.c.position.x + s * 2.9, 1.5, first.c.position.z - 0.2), 0.8, 1.5)
			vs.forEach((v) => { v.c.userData.mode = 'scared'; v.busy = true })
			S.status(vs.length > 1 ? `😼 あっ、${vs.length}チーム いっしょに!?` : `😼 ${jn(first.team)}…`)
			await S.wait(0.7)
			sfx.whoosh()
			const zLine = vs.reduce((a, b) => a + b.c.position.z, 0) / vs.length; const end = v3(Math.min(...vs.map((v) => v.c.position.x * s)) * s - s * 2.6, 1.1, zLine)
			const from = p.paw.clone(); const hit = new Set(); let count = 0
			await S.anim(0.24 + vs.length * 0.08, (k) => {
				p.paw.lerpVectors(from, end, k)
				for (const v of vs) if (!hit.has(v) && (p.paw.x - v.c.position.x) * s <= 1.3) { hit.add(v); count++; v.out = true; S.out(v.team); S.banner(['ペシッ！', 'ダブル ペシッ！', 'トリプル ペシッ！'][count - 1] || 'ペシッ！', '#ff6fa2'); sfx.swat(); S.shake = 0.45; S.burst(v.c.position.clone().setY(1.2), '#fff6a8', 14, 6); S.ragdoll(v.c, v3(-s * rand(9, 13), rand(8, 11), rand(1, 6)), { floor, life: 2.2 }) }
				for (const o of alive()) if (!vs.includes(o) && !o.dodge && Math.abs(o.c.position.z - p.paw.z) < 1.5 && Math.abs(o.c.position.x - p.paw.x) < 2) { o.dodge = true; S.hop(o.c, o.c.position.clone().add(v3(0, 0, o.c.position.z > zLine ? 1.2 : -1.2)), 2.4, 0.55).then(() => { o.dodge = false }) }
			})
			for (const v of vs) if (!hit.has(v)) { v.out = true; S.out(v.team); S.ragdoll(v.c, v3(-s * 11, 9, 3), { floor, life: 2.2 }) }
			await movePaw(p, p.rest, 0.7, 2)
			await S.wait(1)
		}
		const w = alive()[0]; w.c.userData.mode = 'cheer'; S.confetti(w.c.position.clone().setY(2)); S.status(`🏆 ${jn(w.team)}が さいごまで テーブルに いた！`)
		S.fit([w.c.position.clone().add(v3(-2, 0, -1)), w.c.position.clone().add(v3(2, 2.5, 1))], { pitch: 0.35, min: 6, rate: 2 })
		await S.wait(2)
	}
}
