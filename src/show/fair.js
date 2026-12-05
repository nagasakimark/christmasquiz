// Keeps the races competitive. Every racing team can win any race, but the odds lean
// towards teams that have been placing badly and teams that are behind on points.
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

// weight of each racing team in the draw (1 = neutral)
export function raceWeights (teams, racing) {
	const scores = teams.map((t) => t.score)
	const top = Math.max(...scores)
	const spread = Math.max(6, top - Math.min(...scores)) // a point or two behind barely counts
	return racing.map((i) => Math.exp(0.45 * (teams[i].luck || 0) + 0.7 * (top - teams[i].score) / spread))
}

// after a race: `order` is team indexes, winner first. luck goes up for a bad place, down for a good one.
export function newLuck (teams, order) {
	const n = order.length
	if (n < 2) return teams
	return teams.map((t, i) => {
		const pos = order.indexOf(i)
		return pos < 0 ? t : { ...t, luck: clamp((t.luck || 0) * 0.7 + (pos / (n - 1) - 0.5) * 2, -1.5, 1.5) }
	})
}
