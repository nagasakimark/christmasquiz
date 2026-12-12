import { laneRace, THEMES } from '../lanerace.js'
import { frog } from '../mounts.js'
export default {
	title: 'Frog Dash', emoji: '🐸',
	run: (S, teams, order) => laneRace(S, teams, order, { kind: 'frog', length: 72, time: 18, make: frog, theme: THEMES.frog, obstacles: ['car', 'car', 'log', 'rock'], boost: 'takes a huge leap!', intro: 'Frogs on the line…', during: 'Hop hop hop!', tagY: 2.4 })
}
