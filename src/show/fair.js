// The mini games are the great equaliser: they keep every team in the hunt. Every racing team can win any game,
// and the odds are weighted by three things:
//  - catching up: teams behind on points get better odds, more the further behind they are, so nobody gets left behind
//  - good answers: teams that have answered more questions right so far get a small boost, so the quiz still counts
//  - luck: a team that placed badly in recent games gets a boost, one that keeps winning gets less
// Points leaders still win sometimes, just not every time.
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

// weight of each racing team in the draw (1 = neutral)
export function raceWeights (teams, racing) {
	const top = Math.max(...teams.map((t) => t.score))
	// share of questions answered right so far, compared with the class average
	const rate = (t) => (t.asked ? (t.right || 0) / t.asked : 0.5)
	const avg = teams.reduce((a, t) => a + rate(t), 0) / teams.length
	return racing.map((i) => {
		const t = teams[i]; const behind = clamp((top - t.score) / 6, 0, 3) // every 6 points behind the leader counts, up to 18
		const answers = clamp((rate(t) - avg) / 0.25, -1.5, 1.5)
		return Math.exp(0.45 * (t.luck || 0) + 1.4 * behind + 0.3 * answers)
	})
}

// after a race: `order` is team indexes, winner first. luck goes up for a bad place, down for a good one.
export function newLuck (teams, order, ranks = {}) {
	const n = order.length
	if (n < 2) return teams
	return teams.map((t, i) => {
		const pos = order.indexOf(i)
		if (pos < 0) return t
		// Shared places earn the same contribution. Keep each team's own decaying history.
		const place = ranks[i] ?? pos + 1
		return { ...t, luck: clamp((t.luck || 0) * 0.7 + ((place - 1) / (n - 1) - 0.5) * 2, -1.5, 1.5) }
	})
}
