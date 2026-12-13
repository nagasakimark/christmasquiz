import { laneRace, THEMES } from '../lanerace.js'
import { pig } from '../mounts.js'
export default {
	title: 'Pig Derby', emoji: '🐷',
	run: (S, teams, order) => laneRace(S, teams, order, { kind: 'pig', length: 78, time: 18, make: pig, theme: THEMES.farm, obstacles: ['fence', 'hay', 'water'], boost: 'が ブーブー ダッシュ！ 🐽', intro: 'ブタさん、ならんで…', during: 'ブーブー！ いけ いけ！', tagY: 2.9 })
}
