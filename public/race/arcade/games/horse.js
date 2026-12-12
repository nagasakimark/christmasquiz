import { laneRace, THEMES } from '../lanerace.js'
import { horse } from '../mounts.js'
export default {
	title: 'Horse Race', emoji: '🏇',
	run: (S, teams, order) => laneRace(S, teams, order, { kind: 'horse', length: 100, time: 17, make: horse, theme: THEMES.farm, obstacles: ['fence', 'hay', 'water'], boost: 'is galloping! 💨', intro: 'The horses are at the gate…', during: 'And they’re off!', tagY: 3.3 })
}
