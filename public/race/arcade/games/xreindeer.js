// Christmas version of Horse Race: reindeer (one with a shiny red nose) through a snowy forest.
import { laneRace } from '../lanerace.js'
import { reindeer } from '../xmas.js'
import { XTHEMES, XOB, XCRASH, xdress } from '../xlanes.js'
import { sfx } from '../engine.js'
export default {
	title: 'Reindeer Race', emoji: '🦌', xmas: true,
	run: (S, teams, order) => laneRace(S, teams, order, { kind: 'horse', length: 100, time: 17, make: reindeer, theme: XTHEMES.forest, obstacles: ['gifts', 'drift', 'ice'], ob: XOB, crash: XCRASH, dress: xdress, call: sfx.jingle, boost: 'が トナカイ ダッシュ！ 🦌💨', intro: 'トナカイが スタートで まってる…', during: 'シャンシャン！ スタート！', tagY: 3.4 })
}
