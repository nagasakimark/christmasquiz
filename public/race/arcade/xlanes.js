// Christmas settings for the straight lane races (Reindeer Race, Penguin Slide, Sledge Run):
// snowy tracks, a candy-stripe start and finish under an evergreen arch, fairy lights across the track,
// and Christmas obstacles (present piles, snow drifts, icy patches, snowmen, fallen trees).
import { THREE, rand, pick, v3, sph, box, cone, grp, plane, flatDisc, canvasTex, cloud, PAL } from './engine.js'
import { LANE, crowd } from './lanerace.js'
import { RED, GOLD, GREEN, SNOW, snowGround, snowfall, lights, canePost, candyLine, wreathArch, xtree, snowman, house, present, presentPile, snowLog, driftOb, iceOb, giftOb, snowmanOb } from './xmas.js'
import { pine } from './engine.js'

export const XOB = { gifts: (w) => { const g = grp(); const p = presentPile(2, 0.62); g.add(p); return g }, drift: driftOb, ice: iceOb, snowman: snowmanOb, xlog: snowLog, gift: giftOb }
export const XCRASH = {
	gifts: ['が プレゼントに つっこんだ！ 🎁', 'ドサッ！', GOLD], gift: ['が プレゼントに ぶつかった！ 🎁', 'ドサッ！', GOLD],
	drift: ['が ゆきに つっこんだ！ ❄️', 'ボフッ！', '#ffffff'], ice: ['が こおりで すべった！', 'ツルッ！', '#bfe9ff'],
	snowman: ['が ゆきだるまに ぶつかった！ ⛄', 'ボコッ！', '#ffffff'], xlog: ['が きに つまずいた！ 🌲', 'ゴツン！', '#8a5a3b']
}
// start and finish: candy-stripe lines, an evergreen arch at the finish, and fairy lights strung across the track
export function xdress (S, L, W) {
	const st = candyLine(W, 1.3); st.position.z = 0.6; S.add(st)
	const fl = candyLine(W, 1.3); fl.position.z = -L; S.add(fl)
	;[-1, 1].forEach((s) => { const p = canePost(6, 0.28); p.position.set(s * (W / 2 + 0.4), 0, 0.6); S.deco(p); S.deco(sph(0.55, GOLD, s * (W / 2 + 0.4), 6.2, 0.6)) })
	const a = wreathArch(S, W); a.position.z = -L; S.deco(a)
	for (let z = -12; z > -L; z -= 22) {
		const y = 5.2; [-1, 1].forEach((s) => { const p = canePost(y + 0.2, 0.13); p.position.set(s * (W / 2 + 0.7), 0, z); S.deco(p) })
		lights(S, [v3(-W / 2 - 0.7, y, z), v3(W / 2 + 0.7, y, z)], { sag: 0.9, gap: 0.5, r: 0.13 })
	}
}
function trackTex (base, groove) { return canvasTex(64, 64, (x) => { x.fillStyle = base; x.fillRect(0, 0, 64, 64); x.fillStyle = groove; for (let i = 0; i < 40; i++) x.fillRect(Math.random() * 64, Math.random() * 64, 2, 6) }) }
const treeAt = (x, z, lit) => { const t = Math.random() < 0.3 ? xtree(rand(1.1, 1.6)) : pine(rand(1.1, 1.9), true); t.position.set(x, 0, z); return t }
const cloudAt = (x, y, z) => { const c = cloud(rand(1.6, 3)); c.position.set(x, y, z); return c }

export const XTHEMES = {
	// a snowy forest track with a crowd in Christmas colours, houses and snowmen
	forest: {
		dust: '#ffffff',
		decorate (S, L, W) {
			S.sky('#5aa9e6', '#eef6ff')
			snowGround(S, 600, 600, 0, 0, -L / 2)
			const t = trackTex('#e6eefa', '#d3dff0'); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(W / 3, (L + 30) / 3)
			S.add(plane(W, L + 30, new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }), 0, 0.01, -L / 2 + 4))
			for (let k = 1; k < Math.round(W / LANE); k++) S.deco(box(0.06, 0.02, L + 20, '#c9d8ee', -W / 2 + k * LANE, 0.02, -L / 2 + 4, null, 0.01))
			;[-1, 1].forEach((s) => { for (let z = 8; z > -L - 20; z -= 4.4) { const p = canePost(1.2, 0.1); p.position.set(s * (W / 2 + 0.4), 0, z); S.deco(p) } lights(S, Array.from({ length: Math.ceil((L + 28) / 4.4) + 1 }, (_, i) => v3(s * (W / 2 + 0.4), 1.25, 8 - i * 4.4)), { sag: 0.3, gap: 0.55, r: 0.09 }) })
			const gs = W / 2 + 4
			for (let r = 0; r < 3; r++) S.deco(box(1.6, 0.9 + r * 0.7, L + 10, [RED, '#ffffff', GREEN][r], -(gs + r * 1.6), 0.45 + r * 0.35, -L / 2))
			crowd(S, -gs, -L / 2, L + 6)
			for (let z = 4; z > -L - 20; z -= 6) S.deco(treeAt(gs + rand(2, 6), z + rand(-2, 2)))
			for (let z = -6; z > -L; z -= 26) { const h = house(S, 6, 4, 5); h.position.set(gs + 14, 0, z); h.rotation.y = -Math.PI / 2; S.deco(h) }
			for (let z = -18; z > -L; z -= 30) { const m = snowman(1.1); m.position.set(gs + 6, 0, z); m.rotation.y = -1.2; S.deco(m) }
			for (let z = -2; z > -L - 20; z -= 9) S.deco(treeAt(-gs - 7 - rand(0, 10), z))
			for (let i = 0; i < 8; i++) S.deco(cloudAt(pick([-1, 1]) * rand(W / 2 + 12, 60), rand(20, 30), rand(-L - 40, -10)))
			snowfall(S)
		}
	},
	// an icy track on a frozen lake, with icebergs and snowy banks
	ice: {
		dust: '#e6f6ff',
		decorate (S, L, W) {
			S.sky('#6bb8ee', '#f1f8ff')
			snowGround(S, 600, 600, 0, -0.02, -L / 2)
			S.add(plane(W + 10, L + 40, new THREE.MeshStandardMaterial({ color: '#bfe6ff', roughness: 0.06, metalness: 0.15 }), 0, 0.005, -L / 2 + 4))
			const t = canvasTex(128, 128, (x) => { x.fillStyle = 'rgba(0,0,0,0)'; x.clearRect(0, 0, 128, 128); x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 1.5; for (let i = 0; i < 12; i++) { x.beginPath(); let px = Math.random() * 128; let py = Math.random() * 128; x.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (Math.random() - 0.5) * 40; py += (Math.random() - 0.5) * 40; x.lineTo(px, py) } x.stroke() } })
			t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(W / 6, (L + 30) / 6)
			S.add(plane(W, L + 30, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }), 0, 0.012, -L / 2 + 4))
			;[-1, 1].forEach((s) => { const bank = sph(1, '#ffffff', s * (W / 2 + 1.6), 0, -L / 2 + 4); bank.scale.set(1.4, 0.6, (L + 30) / 2); S.deco(bank); lights(S, Array.from({ length: Math.ceil((L + 28) / 5) + 1 }, (_, i) => v3(s * (W / 2 + 1.2), 0.75, 8 - i * 5)), { sag: 0.05, gap: 0.6, r: 0.09, wire: false }) })
			for (let z = 0; z > -L - 30; z -= 9) [-1, 1].forEach((s) => { const g = grp(s * (W / 2 + rand(6, 16)), 0, z + rand(-3, 3)); const h = rand(2, 5); cone(rand(1.5, 3), h, '#e8f6ff', 0, h / 2, 0, g, 5); cone(rand(1, 2), h * 0.7, '#cdeeff', rand(-1, 1), h * 0.35, rand(-1, 1), g, 5); S.deco(g) })
			for (let i = 0; i < 6; i++) { const m = snowman(rand(0.9, 1.2)); m.position.set(pick([-1, 1]) * rand(W / 2 + 4, W / 2 + 10), 0, -rand(5, L)); m.rotation.y = rand(-1, 1); S.deco(m) }
			for (let i = 0; i < 10; i++) { const tr = treeAt(pick([-1, 1]) * rand(W / 2 + 18, 40), -rand(0, L)); S.deco(tr) }
			crowd(S, -(W / 2 + 4), -L / 2, L * 0.6, 1, 2)
			for (let i = 0; i < 8; i++) S.deco(cloudAt(pick([-1, 1]) * rand(W / 2 + 12, 60), rand(20, 30), rand(-L - 40, -10)))
			snowfall(S, { n: 600 })
		}
	},
	// a snowy hill run between pine trees, with a log cabin at the bottom
	hill: {
		dust: '#ffffff',
		decorate (S, L, W) {
			S.sky('#7ab8f0', '#fff0f4')
			snowGround(S, 600, 600, 0, 0, -L / 2)
			const t = trackTex('#f7fbff', '#dfe9f7'); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(W / 3, (L + 30) / 3)
			S.add(plane(W, L + 30, new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }), 0, 0.01, -L / 2 + 4))
			for (let k = 1; k < Math.round(W / LANE); k++) [-0.25, 0.25].forEach((d) => S.deco(box(0.05, 0.015, L + 20, '#d6e3f5', -W / 2 + k * LANE - LANE / 2 + d, 0.02, -L / 2 + 4, null, 0.005)))
			;[-1, 1].forEach((s) => { const bank = sph(1, '#ffffff', s * (W / 2 + 1), 0, -L / 2 + 4); bank.scale.set(1, 0.7, (L + 30) / 2); S.deco(bank); for (let z = 6; z > -L - 20; z -= 3.2) S.deco(treeAt(s * (W / 2 + rand(2.5, 14)), z + rand(-1, 1))) })
			const cabin = grp(0, 0, -L - 16); box(10, 5, 6, '#8a5a3b', 0, 2.5, 0, cabin, 0.2); for (let k = 0; k < 6; k++) box(10.2, 0.12, 6.1, '#6b4228', 0, 0.5 + k * 0.8, 0, cabin, 0.05)
			;[-1, 1].forEach((k) => { const r = box(11, 0.5, 4, '#ffffff', 0, 6, k * 1.6, cabin, 0.15); r.rotation.x = -k * 0.6 }); S.deco(cabin)
			lights(S, [v3(-5.3, 5.1, -L - 12.8), v3(5.3, 5.1, -L - 12.8)], { sag: 0.3, gap: 0.45 })
			for (let i = 0; i < 6; i++) S.deco(cloudAt(pick([-1, 1]) * rand(W / 2 + 12, 60), rand(20, 30), rand(-L - 40, -10)))
			snowfall(S)
		}
	}
}
void flatDisc; void present; void PAL; void RED; void SNOW
