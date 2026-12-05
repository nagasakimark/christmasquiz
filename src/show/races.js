import { raceWeights } from './fair'
// The race games in public/race. Each is its own page, shown in a frame.
const race = (dir, name, emoji, xmas) => ({ dir, name, emoji, xmas })
export const RACES = [
	race('santa-race-1000', 'Santa Race', '🎅', true),
	race('beyblade', 'Spinning Tops', '🎄', true),
	race('downhill-ski-race-1000', 'Downhill Ski', '⛷️', true),
	race('toy-race-1000', 'Toy Race', '🧸'),
	race('block-race-1000', 'Block Race', '🧱'),
	race('car-race-1000', 'Car Race', '🏎️'),
	race('farm-race-1000', 'Farm Race', '🐮'),
	race('food-race-1000', 'Food Race', '🍕'),
	race('go-cart-race-1000', 'Go Cart Race', '🏁'),
	race('italian-brainrot-race', 'Italian Brainrot', '🤌'),
	race('monsters-race-1000', 'Monsters Race', '👾'),
	race('pirate-race-1000', 'Pirate Race', '🏴‍☠️'),
	race('speed-boat-race-1000', 'Speed Boat Race', '⛵'),
	race('super-hero-race-1000', 'Super Hero Race', '🦸'),
	race('halloween-race-1000', 'Halloween Race', '🎃')
]

export const raceUrl = (r, racers) => `/race/${r.dir}/index.html?countdown=00:00:10&characters=${racers}&volume=20`
export const raceThumb = (r) => `/race/${r.dir}/thumbnail.webp`

// The races know teams as "1"–"9", then "0" for the tenth.
const teamNumber = (i) => String((i + 1) % 10)
export const teamIndex = (n) => (Number(n) + 9) % 10

export function prepareRace (teams, racing) {
	const weights = raceWeights(teams, racing)
	try {
		localStorage.setItem('sceneItTeamNames', JSON.stringify(racing.map(teamNumber)))
		localStorage.setItem('sceneItSession', JSON.stringify({ teams: teams.map((t) => ({ name: t.name, color: t.color })) }))
		localStorage.removeItem('raceFinishOrder')
		localStorage.setItem('cqRaceLuck', JSON.stringify(Object.fromEntries(racing.map((i, k) => [teamNumber(i), weights[k]]))))
	} catch (e) {}
}
