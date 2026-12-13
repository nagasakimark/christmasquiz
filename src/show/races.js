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

// our own 3D arcade games: one page, many games (public/race/arcade)
const arcade = (game, name, emoji, kind) => ({ dir: 'arcade', game, name, emoji, kind, arcade: true })
// the Christmas versions are the ones on the wheel; the originals stay here (and in public/race/arcade) for later
export const ARCADE = [
	arcade('xreindeer', 'Reindeer Race', '🦌', 'race'),
	arcade('xpenguin', 'Penguin Slide', '🐧', 'race'),
	arcade('xsledge', 'Sledge Run', '🛷', 'race'),
	arcade('xelf', 'Workshop Crossing', '🚂', 'race'),
	arcade('xtoyrun', 'Toy Factory Run', '🎁', 'race'),
	arcade('xsleigh', 'Sleigh Flight', '🛷', 'race'),
	arcade('xpresent', 'Present Pop', '🎁', 'pick'),
	arcade('xcatapult', 'Snowy Catapult', '☃️', 'pick'),
	arcade('xpinata', 'Christmas Piñata', '🪅', 'pick'),
	arcade('xgrabber', "Santa's Toy Grabber", '🧸', 'pick'),
	arcade('xcat', 'Christmas Cat', '🐈', 'knockout'),
	arcade('xcanes', 'Candy Cane Battle', '🍭', 'knockout'),
	arcade('xice', 'Thin Ice', '🧊', 'knockout'),
	arcade('xsnowball', 'Snowball Village', '🏘️', 'knockout'),
	arcade('xsnowfight', 'Snowball Fight', '❄️', 'knockout'),
	arcade('xsanta', "Don't Wake Santa", '🎅', 'knockout'),
	arcade('xsleds', 'Bumper Sleds', '⛸️', 'knockout'),
	arcade('xexpress', 'Christmas Express', '🚂', 'knockout')
]
export const ARCADE_CLASSIC = [
	arcade('pig', 'Pig Derby', '🐷', 'race'),
	arcade('duck', 'Duck River', '🦆', 'race'),
	arcade('horse', 'Horse Race', '🏇', 'race'),
	arcade('frog', 'Frog Dash', '🐸', 'race'),
	arcade('beanrun', 'Bean Run', '🫘', 'race'),
	arcade('rocket', 'Rocket Launch', '🚀', 'race'),
	arcade('egg', 'Egg Hatch', '🥚', 'pick'),
	arcade('catapult', 'Catapult', '🏹', 'pick'),
	arcade('pinata', 'Piñata', '🪅', 'pick'),
	arcade('claw', 'Claw Machine', '🕹️', 'pick'),
	arcade('cat', 'Cat Pat Table', '🐈', 'knockout'),
	arcade('colosseum', 'Colosseum', '⚔️', 'knockout'),
	arcade('lava', 'Lava Tiles', '🟪', 'knockout'),
	arcade('snowball', 'Snowball Escape', '☃️', 'knockout'),
	arcade('dodgeball', 'Dodgeball', '🏐', 'knockout'),
	arcade('bear', 'Sleepy Bear', '🐻', 'knockout'),
	arcade('sumo', 'Bumper Sumo', '🚗', 'knockout')
]
export const raceKey = (r) => r.game || r.dir
export const raceUrl = (r, racers) => r.arcade ? `/race/arcade/index.html?game=${r.game}` : `/race/${r.dir}/index.html?countdown=00:00:10&characters=${racers}&volume=20`
export const raceThumb = (r) => r.arcade ? `/race/arcade/thumbs/${r.game}.webp` : `/race/${r.dir}/thumbnail.webp`

// The races know teams as "1"–"9", then "0" for the tenth.
const teamNumber = (i) => String((i + 1) % 10)
export const teamIndex = (n) => (Number(n) + 9) % 10

export function prepareRace (teams, racing) {
	const weights = raceWeights(teams, racing)
	try {
		localStorage.setItem('sceneItTeamNames', JSON.stringify(racing.map(teamNumber)))
		localStorage.setItem('sceneItSession', JSON.stringify({ teams: teams.map((t) => ({ name: t.name, color: t.color, hat: t.hat || null })) }))
		localStorage.removeItem('raceFinishOrder')
		localStorage.setItem('cqRaceLuck', JSON.stringify(Object.fromEntries(racing.map((i, k) => [teamNumber(i), weights[k]]))))
	} catch (e) {}
}

// hats are prizes: the first time a team wins a race it unlocks one (the arcade games show it on their character)
export const HAT_NAMES = { santa: 'Santa Hat 🎅', party: 'Party Hat 🎉', crown: 'Crown 👑', beanie: 'Bobble Hat 🧶', top: 'Top Hat 🎩', bow: 'Big Bow 🎀', cap: 'Cap 🧢', antlers: 'Reindeer Antlers 🦌', propeller: 'Propeller Hat 🚁', flower: 'Flower 🌸', wizard: 'Wizard Hat 🧙', cowboy: 'Cowboy Hat 🤠', chef: 'Chef Hat 👨‍🍳', halo: 'Halo 😇' }
export const HAT_JA = { santa: 'サンタぼうし 🎅', party: 'パーティーぼうし 🎉', crown: 'おうかん 👑', beanie: 'ニットぼう 🧶', top: 'シルクハット 🎩', bow: 'おおきな リボン 🎀', cap: 'キャップ 🧢', antlers: 'トナカイの ツノ 🦌', propeller: 'プロペラぼうし 🚁', flower: 'おはな 🌸', wizard: 'まほうつかいの ぼうし 🧙', cowboy: 'カウボーイハット 🤠', chef: 'コックさんの ぼうし 👨‍🍳', halo: 'てんしの わ 😇' }
export function freeHat (teams) { const owned = new Set(teams.map((t) => t.hat).filter(Boolean)); const free = Object.keys(HAT_NAMES).filter((k) => !owned.has(k)); return free.length ? free[Math.floor(Math.random() * free.length)] : null }
