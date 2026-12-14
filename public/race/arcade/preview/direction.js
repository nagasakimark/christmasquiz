// Christmas-only acting and camera cues. No changes to player roots, race clocks or draws.
import { THREE, v3, clamp } from '../engine.js'

const up = v3(0, 1, 0)
const ease = t => { const k = clamp(t, 0, 1); return k * k * (3 - 2 * k) }
const lanes = { xreindeer: 100, xpenguin: 78, xsledge: 85 }

export function direct (S, name, indoors, twilight) {
	const distance = lanes[name]
	const train = name === 'xexpress'
	const track = distance || name === 'xtoyrun'
	const arena = ['xcanes', 'xsleds', 'xsnowfight'].includes(name)
	const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches
	const actors = new WeakMap()
	S.direction = {
		frame (pitch, yaw) {
			if (!reduced && S.time > 3) {
				const move = ease((S.time - 3) / 2)
				if (track) {
					// Lower to track level for the final dash. Stage.fit still bounds every racer.
					const finish = distance ? ease((-S.camLook.z - distance + 20) / 15) : ease((S.time - 20) / 4)
					yaw += move * (0.23 * Math.sin((S.time - 3) * 0.43) * (1 - finish) - 0.29 * finish)
					pitch += move * (0.045 * Math.sin(S.time * 0.67) - 0.12 * finish)
				} else if (train || arena) {
					yaw += move * Math.sin(S.time * 0.32) * (train ? 0.13 : 0.19)
					pitch -= move * (train ? 0.12 : 0.08) * (0.5 - 0.5 * Math.cos(S.time * 0.48))
				}
			}
			return { pitch, yaw }
		},
		pose (c, time) {
			const u = c.userData; const b = u.body
			if (!b || u.rigid || u.mode === 'rag' || u.pose) return
			let a = actors.get(c)
			if (!a) {
				const id = Number(u.team?.id) || 10
				a = { style: id % 3, side: id % 2 ? 1 : -1, phase: id * 2.4 }
				actors.set(c, a)
			}
			if (a.mode !== u.mode) { a.previous = a.mode; a.mode = u.mode; a.start = time }
			const t = time - a.start
			const bean = u.kind === 'bean'
			if (u.party) {
				// A bow, a double fist pump or a one-handed wave, with a separate landing beat.
				const p = time - (u.party.t0 ?? time)
				const k = p % 0.7 / 0.7
				const jump = p < 1.4 ? 4 * k * (1 - k) : 0
				const bow = Math.sin(Math.PI * clamp((p - 1.4) / 0.68, 0, 1))
				b.position.y = jump * (a.style === 1 ? 1.05 : 0.78)
				b.rotation.y = a.style === 1 && p >= 0.7 && p < 1.4 ? ease(k) * Math.PI * 2 : 0
				b.rotation.x = a.style === 0 ? 0.54 * bow : -0.12 * jump
				b.rotation.z = a.side * (a.style === 2 ? 0.24 : 0.11) * Math.sin(p * 9)
				if (bean) u.arms.forEach((arm, i) => {
					const side = i ? 1 : -1
					const raise = a.style === 2 ? (side === a.side ? 2.58 + 0.46 * Math.sin(19 * p) : 0.75) : 1.8 + jump - bow
					arm.rotation.z = side * raise
				})
			} else if (u.mode === 'idle') {
				const look = Math.sin(time * 2.8 + a.phase)
				const ready = track && S.flown ? Math.sin(Math.PI * clamp((time - 2.35) / 0.65, 0, 1)) : 0
				b.rotation.y = 0.15 * look
				b.rotation.x += 0.22 * ready
				b.scale.y *= 1 - 0.14 * ready
				if (bean && !u.armPose) u.arms[0].rotation.z -= 1.65 * Math.pow(Math.max(0, look), 6)
			} else if (u.mode === 'run') {
				const recover = 1 - ease(t / 0.48)
				b.rotation.x += recover * (a.previous === 'scared' ? -0.28 : 0.18)
				b.rotation.z += recover * Math.sin(18 * t) * a.side * 0.23
				if (u.kind === 'penguin') b.rotation.z += 0.16 * Math.sin(time * 11 + a.phase)
			} else if (u.mode === 'scared') {
				b.rotation.x -= 0.31 * (1 - ease(t / 0.34))
				b.rotation.z += 0.13 * Math.sin(t * 24 + a.phase)
			}
		},
		celebrate (c, dir) {
			if (reduced) return
			const start = dir.clone(); const shot = S.winShot
			const side = Number(c.userData.team?.id) % 2 ? 1 : -1
			const big = c.userData.kind !== 'bean'
			// Swing in from the current side and settle facing the winner before the hat drops.
			S.anim(2.05, k => {
				dir.copy(start).applyAxisAngle(up, side * 0.37 * Math.sin(Math.PI * k))
				shot.back = (big ? 6.7 : 4.75) + 1.55 * (1 - ease(k))
				shot.up = 1.18 + 1.25 * (1 - ease(k))
				shot.look = (big ? 1.7 : 1.24) + 0.35 * Math.sin(k * Math.PI)
				shot.rate = 3.6
			})
		}
	}
	if (!reduced) atmosphere(S, indoors, twilight, distance)
}

// A single instanced batch per effect. Positions are deterministic so they never consume race draws.
function atmosphere (S, indoors, twilight, distance) {
	const stamp = new THREE.Object3D()
	function batch (geometry, count, opacity) {
		const mesh = new THREE.InstancedMesh(geometry, new THREE.MeshBasicMaterial({
			transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide
		}), count)
		mesh.frustumCulled = false
		S.add(mesh)
		return mesh
	}
	const cottages = []
	S.direction.cottage = house => { if (cottages.length < 24) cottages.push(house) }
	let smoke
	const lights = batch(new THREE.OctahedronGeometry(1), 36, 0.83)
	const colors = indoors || twilight ? ['#fff8b6', '#ffae57', '#fffdee'] : ['#ffffff', '#cbfaff', '#ffdf76']
	for (let i = 0; i < lights.count; i++) lights.setColorAt(i, new THREE.Color(colors[i % 3]))
	const pos = v3()
	S.tick((dt, time) => {
		const t = time * 0.6
		lights.count = S.lowQ ? 12 : 36
		for (let i = 0; i < lights.count; i++) {
			const phase = i * 2.4
			const y = (i * 1.83 + t) % 8
			const size = (0.024 + 0.055 * Math.pow(Math.cos(phase + 3 * t), 8)) * Math.sin(Math.PI * y / 8)
			const x = distance ? (i % 2 ? 1 : -1) * (Math.max(5, S.teams.length * 0.9 + 0.75) + 0.7) : 11 * Math.sin(phase)
			stamp.position.set(S.look.x + x + 0.45 * Math.sin(phase + t), S.look.y + y - 1, S.look.z - 2 - i % 13)
			stamp.scale.set(size, size * 2.1, size); stamp.updateMatrix()
			lights.setMatrixAt(i, stamp.matrix)
		}
		lights.instanceMatrix.needsUpdate = true
		if (!cottages.length) return
		smoke ||= batch(new THREE.IcosahedronGeometry(1, 0), 72, 0.36)
		smoke.count = 0
		for (const house of cottages) {
			if (!house.visible || S.lowQ) continue
			house.localToWorld(pos.set(1.4, 6.17, -0.8))
			if (pos.distanceToSquared(S.camera.position) > 3600) continue
			for (let i = 0; i < 3; i++) {
				const p = (t * 0.53 + i / 3 + Math.abs(pos.z) * 0.17) % 1
				stamp.position.copy(pos); stamp.position.y += p * 2.8; stamp.position.x += p * p * 1.8
				stamp.scale.setScalar(0.48 * Math.sin(Math.PI * p)); stamp.updateMatrix()
				smoke.setMatrixAt(smoke.count++, stamp.matrix)
			}
		}
		smoke.instanceMatrix.needsUpdate = true
	})
}
