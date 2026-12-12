import { laneRace, THEMES } from '../lanerace.js'
import { pig } from '../mounts.js'
export default {
	title: 'Pig Derby', emoji: '🐷',
	run: (S, teams, order) => laneRace(S, teams, order, { kind: 'pig', length: 78, time: 18, make: pig, theme: THEMES.farm, obstacles: ['fence', 'hay', 'water'], boost: 'squeals ahead! 🐽', intro: 'Piggies on the line…', during: 'Oink oink! Go piggies!', tagY: 2.9 })
}
