// Christmas version of Duck River: toboggans down a snowy hill run, past snowmen and fallen trees.
import { laneRace } from '../lanerace.js'
import { sled } from '../xmas.js'
import { XTHEMES, XOB, XCRASH, xdress } from '../xlanes.js'
import { sfx } from '../engine.js'
export default {
	title: 'Sledge Run', emoji: '🛷', xmas: true,
	run: (S, teams, order) => laneRace(S, teams, order, { kind: 'sled', length: 85, time: 19, make: sled, theme: XTHEMES.hill, obstacles: ['snowman', 'xlog', 'drift'], ob: XOB, crash: XCRASH, dress: xdress, call: sfx.jingle, boost: 'が ビューンと すべった！ 🛷', intro: 'そり、ならんで…', during: 'ビューン！ すべれ すべれ！', tagY: 2.3, bob: (r, t) => Math.abs(Math.sin(t * 9 + r.i)) * 0.05 })
}
