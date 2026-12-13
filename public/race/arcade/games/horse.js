import { laneRace, THEMES } from '../lanerace.js'
import { horse } from '../mounts.js'
export default {
	title: 'Horse Race', emoji: '🏇',
	run: (S, teams, order) => laneRace(S, teams, order, { kind: 'horse', length: 100, time: 17, make: horse, theme: THEMES.farm, obstacles: ['fence', 'hay', 'water'], boost: 'が パカパカ はしる！ 💨', intro: 'うまが スタートで まってる…', during: 'スタート！', tagY: 3.3 })
}
