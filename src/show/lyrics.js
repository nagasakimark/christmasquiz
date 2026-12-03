// Shared lyric maths for the karaoke, the song rounds and the editor.
export const normWord = (w) => w.toLowerCase().replace(/’/g, "'")

// How far each word has been sung (0–1). Uses the file's word times if it has them,
// otherwise shares the line's time out by word length.
export function wordProgress (line, now) {
	return wordSpans(line).map(([a, b]) => Math.min(1, Math.max(0, (now - a) / Math.max(0.05, b - a))))
}

export function wordSpans (line) {
	if (line.k) return line.k
	const lens = line.words.map((w) => w[1].length + 1.5)
	const total = lens.reduce((a, b) => a + b, 0)
	const dur = (line.e - line.t) * 0.95
	let at = 0
	return lens.map((n) => { const a = line.t + (at / total) * dur; at += n; return [a, line.t + (at / total) * dur] })
}

// Every different word with the first moment it is sung.
export function firstTimes (lines) {
	const map = new Map()
	for (const l of lines) {
		wordSpans(l).forEach(([at], i) => {
			const text = l.words[i][1]
			const key = normWord(text)
			if (!map.has(key) || at < map.get(key).at) map.set(key, { key, text, at })
		})
	}
	return map
}

const DULL = new Set('the and you your for are was with that this its it\'s all but not our out his her she him they them there their what when from have has had can will just like then than into over more some one i\'m we\'re you\'re don\'t i\'ll we\'ll oh yeah ooh whoa hey'.split(' '))

// Words for "Last one standing": first heard at well-spread moments, up to the end of the song.
export function autoWords (lines, count = 10) {
	const found = [...firstTimes(lines).values()].filter((w) => /^[a-z][a-z']{2,}$/.test(w.key) && !DULL.has(w.key)).sort((a, b) => a.at - b.at)
	if (found.length <= count) return found.map((w) => w.key)
	const picked = []
	const start = found[0].at
	const end = found[found.length - 1].at
	for (let i = 0; i < count; i++) {
		const want = start + ((end - start) * (i + 0.5)) / count
		const next = found.filter((w) => !picked.includes(w)).sort((a, b) => Math.abs(a.at - want) - Math.abs(b.at - want))[0]
		picked.push(next)
	}
	return picked.sort((a, b) => a.at - b.at).map((w) => w.key)
}
