import { laneRace, THEMES } from '../lanerace.js'
import { duck } from '../mounts.js'
export default {
	title: 'Duck River', emoji: '🦆',
	run: (S, teams, order) => laneRace(S, teams, order, { kind: 'duck', length: 85, time: 19, make: duck, theme: THEMES.river, obstacles: ['croc', 'log', 'rock'], boost: 'catches a current! 🌊', intro: 'Ducks in a row…', during: 'Paddle, paddle, paddle!', tagY: 2.6, bob: (r, t) => Math.sin(t * 4 + r.i) * 0.06 })
}
