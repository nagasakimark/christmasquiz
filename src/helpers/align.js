// Word timing for karaoke: pure maths, no browser APIs (so it can be tested outside the browser).
//
// The song's audio goes through a speech model (wav2vec2, CTC) that gives, every 20 ms, how likely
// each letter is. We already know the words (from the subtitles) and roughly when each line is sung,
// so we only have to find WHERE in that stretch each letter is: "forced alignment".
// Then the vocal loudness decides how long the held words last.

export const RATE = 16000
export const FRAME = 0.02 // the model gives one frame of letter scores every 20 ms
export const VOCAB = { "'": 27, A: 7, B: 24, C: 19, D: 14, E: 5, F: 20, G: 21, H: 11, I: 10, J: 29, K: 26, L: 15, M: 17, N: 9, O: 8, P: 23, Q: 30, R: 13, S: 12, T: 6, U: 16, V: 25, W: 18, X: 28, Y: 22, Z: 31, '|': 4 }
const BLANK = 0
const V = 32

const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
// the letters the model can hear for a word ("12" -> "TWELVE", "rock'n'roll" -> "ROCK'N'ROLL")
export function lettersOf (word) {
	let w = word.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘`]/g, "'")
	if (/^\d+$/.test(w)) w = NUM[+w] || w.split('').map((d) => NUM[+d]).join('')
	return w.toUpperCase().replace(/[^A-Z']/g, '')
}

// zero mean, unit variance (what the model was trained on)
export function normalise (x) {
	let m = 0
	for (let i = 0; i < x.length; i++) m += x[i]
	m /= x.length || 1
	let v = 0
	for (let i = 0; i < x.length; i++) v += (x[i] - m) ** 2
	const s = Math.sqrt(v / (x.length || 1) + 1e-7)
	const out = new Float32Array(x.length)
	for (let i = 0; i < x.length; i++) out[i] = (x[i] - m) / s
	return out
}

export function logSoftmax (logits, T) {
	const out = new Float32Array(T * V)
	for (let t = 0; t < T; t++) {
		let mx = -Infinity
		for (let k = 0; k < V; k++) mx = Math.max(mx, logits[t * V + k])
		let s = 0
		for (let k = 0; k < V; k++) s += Math.exp(logits[t * V + k] - mx)
		const ls = mx + Math.log(s)
		for (let k = 0; k < V; k++) out[t * V + k] = logits[t * V + k] - ls
	}
	return out
}

// Chunks of audio to send through the model: whole song, `size` seconds each, with `pad` seconds of
// extra sound on each side so the edges are heard properly. Only the parts that have lyrics.
export function chunksFor (windows, duration, size = 18, pad = 1) {
	const out = []
	for (let a = 0; a < duration; a += size) {
		const b = Math.min(duration, a + size)
		if (!windows.some(([s, e]) => s < b && e > a)) continue
		out.push({ keep: [a, b], from: Math.max(0, a - pad), to: Math.min(duration, b + pad) })
	}
	return out
}

// The stretch of song to search for each line: a little either side of the subtitle times,
// but not deep into the lines around it.
export function lineWindows (lines, duration) {
	return lines.map((l, i) => {
		const prev = lines[i - 1]
		const next = lines[i + 1]
		let a = l.t - 0.8
		let b = l.e + 0.8
		if (prev) a = Math.max(a, Math.min(l.t - 0.15, prev.t + (prev.e - prev.t) * 0.6))
		if (next) b = Math.min(b, Math.max(l.e + 0.15, next.t + (next.e - next.t) * 0.35))
		return [Math.max(0, a), Math.min(duration, b)]
	})
}

// CTC Viterbi: the best path through frames f0..f1 that spells `tokens` in order.
// Returns, for each token, [firstFrame, lastFrame] (absolute frame numbers), and the mean score.
export function forceAlign (em, f0, f1, tokens) {
	const T = f1 - f0
	const L = tokens.length
	const S = 2 * L + 1
	if (!L || T < L) return null
	const lab = (s) => (s % 2 === 0 ? BLANK : tokens[(s - 1) >> 1])
	const NEG = -1e30
	const score = new Float64Array(S).fill(NEG)
	const from = new Int8Array(T * S) // 0 stay, 1 step, 2 skip
	score[0] = em[f0 * V + BLANK]
	score[1] = em[f0 * V + tokens[0]]
	for (let t = 1; t < T; t++) {
		const row = (f0 + t) * V
		const prev = Float64Array.from(score)
		// a path must still be able to finish: s must be reachable and able to reach the end
		const lo = Math.max(0, S - 2 * (T - t) - 1)
		const hi = Math.min(S - 1, 2 * t + 1)
		for (let s = 0; s < S; s++) {
			if (s < lo || s > hi) { score[s] = NEG; continue }
			let best = prev[s]; let how = 0
			if (s > 0 && prev[s - 1] > best) { best = prev[s - 1]; how = 1 }
			if (s > 1 && s % 2 === 1 && lab(s) !== lab(s - 2) && prev[s - 2] > best) { best = prev[s - 2]; how = 2 }
			score[s] = best + em[row + lab(s)]
			from[t * S + s] = how
		}
	}
	let s = score[S - 1] >= score[S - 2] ? S - 1 : S - 2
	const total = Math.max(score[S - 1], score[S - 2])
	if (total < -1e29) return null
	const spans = tokens.map(() => [-1, -1])
	let sum = 0; let n = 0
	for (let t = T - 1; t >= 0; t--) {
		if (s % 2 === 1) {
			const k = (s - 1) >> 1
			if (spans[k][1] < 0) spans[k][1] = f0 + t
			spans[k][0] = f0 + t
			sum += em[(f0 + t) * V + tokens[k]]; n++
		}
		const how = from[t * S + s]
		s -= how
	}
	return { spans, score: n ? sum / n : -99 }
}

// Loudness of the voice, frame by frame (dB). `x` should be the mid of the stereo, already filtered
// to the voice range.
export function loudness (x, frames) {
	const hop = RATE * FRAME
	const out = new Float32Array(frames)
	for (let f = 0; f < frames; f++) {
		let s = 0; const a = f * hop; const b = Math.min(x.length, a + hop)
		for (let i = a; i < b; i++) s += x[i] * x[i]
		out[f] = 10 * Math.log10(s / Math.max(1, b - a) + 1e-10)
	}
	return out
}

// Simple 2nd-order band-pass (RBJ) to keep the voice range.
export function bandpass (x, lo = 220, hi = 3200) {
	const run = (input, type, f) => {
		const w = 2 * Math.PI * f / RATE; const c = Math.cos(w); const al = Math.sin(w) / (2 * 0.707)
		let b0, b1, b2
		if (type === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = (1 + c) / 2 } else { b0 = (1 - c) / 2; b1 = 1 - c; b2 = (1 - c) / 2 }
		const a0 = 1 + al; const a1 = -2 * c; const a2 = 1 - al
		const out = new Float32Array(input.length)
		let x1 = 0; let x2 = 0; let y1 = 0; let y2 = 0
		for (let i = 0; i < input.length; i++) {
			const y = (b0 * input[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0
			x2 = x1; x1 = input[i]; y2 = y1; y1 = y; out[i] = y
		}
		return out
	}
	return run(run(x, 'hp', lo), 'lp', hi)
}

// Share a stretch of time out between words by how long they are (a guess for words we couldn't hear).
const shareOut = (words, a, b) => {
	const w = words.map((x) => Math.max(1, lettersOf(x).length) + 1.5)
	const tot = w.reduce((p, q) => p + q, 0)
	let at = a
	return w.map((n) => { const s = at; at += ((b - a) * n) / tot; return [s, at] })
}

// Word times for one line. `em` = log letter scores for the whole song (frames x 32),
// `vol` = voice loudness per frame. Returns { k: [[start, end], ...], ok }.
export function alignLine (line, win, em, vol, frames, nextStart = Infinity) {
	const words = line.words.map((w) => w[1])
	const letters = words.map(lettersOf)
	const tokens = []; const owner = []
	letters.forEach((l, i) => {
		if (!l) return
		if (tokens.length) { tokens.push(VOCAB['|']); owner.push(-1) }
		for (const ch of l) { tokens.push(VOCAB[ch]); owner.push(i) }
	})
	const f0 = Math.max(0, Math.floor(win[0] / FRAME))
	const f1 = Math.min(frames, Math.ceil(win[1] / FRAME))
	const res = tokens.length ? forceAlign(em, f0, f1, tokens) : null
	const guess = () => ({ k: shareOut(words, line.t, line.e - (line.e - line.t) * 0.05), ok: false })
	if (!res) return guess()

	// first and last frame of every word that has letters
	const span = words.map(() => null)
	res.spans.forEach(([a, b], j) => {
		const i = owner[j]
		if (i < 0 || a < 0) return
		if (!span[i]) span[i] = [a, b]; else { span[i][0] = Math.min(span[i][0], a); span[i][1] = Math.max(span[i][1], b) }
	})
	const known = span.filter(Boolean)
	if (!known.length) return guess()
	const first = known[0][0] * FRAME
	const last = (known[known.length - 1][1] + 1) * FRAME
	// squashed into a tiny bit of the line, or a poor match: the model didn't really hear it
	const ok = res.score > -2.2 && (last - first) > Math.min(0.6, (line.e - line.t) * 0.3)
	if (!ok && res.score < -3.2) return guess()

	// starts: where each word's first letter is heard. Words with no letters ("&") are fitted in between.
	const starts = span.map((s) => (s ? s[0] * FRAME : null))
	for (let i = 0; i < starts.length; i++) {
		if (starts[i] !== null) continue
		let j = i; while (j < starts.length && starts[j] === null) j++
		const b = j < starts.length ? starts[j] : last
		const a = i ? starts[i - 1] : Math.max(win[0], b - 0.25 * j)
		const d = i ? 1 : 0
		for (let n = i; n < j; n++) starts[n] = a + ((b - a) * (n - i + d)) / (j - i + d)
		i = j - 1
	}

	// ends: a word lasts until the next one starts, unless the voice stops first (a breath),
	// and the last word is held for as long as the voice keeps going.
	const lineVol = []
	for (let f = Math.floor(first / FRAME); f <= Math.min(frames - 1, Math.ceil(last / FRAME)); f++) lineVol.push(vol[f])
	lineVol.sort((a, b) => a - b)
	const peak = lineVol[Math.floor(lineVol.length * 0.9)] ?? -60
	const quiet = vol.length ? peak - 9 : -Infinity
	const heldUntil = (fromSec, cap) => {
		let f = Math.ceil(fromSec / FRAME)
		const stop = Math.min(frames - 1, Math.floor(cap / FRAME))
		let lowRun = 0
		while (f < stop) {
			if (vol[f] < quiet) { if (++lowRun >= 4) { f -= 3; break } } else lowRun = 0
			f++
		}
		return f * FRAME
	}
	const k = starts.map((s, i) => {
		const lastLetter = span[i] ? (span[i][1] + 1) * FRAME : s + 0.15
		const isLast = i === starts.length - 1
		const next = isLast ? Math.min(nextStart - 0.1, line.e + 1.2, win[1]) : starts[i + 1]
		let e
		if (!isLast && next - lastLetter < 0.3) e = next
		else e = Math.min(next, Math.max(lastLetter + 0.12, heldUntil(lastLetter, next)))
		return [s, Math.max(s + 0.08, e)]
	})
	// tidy: in order, never overlapping
	for (let i = 1; i < k.length; i++) {
		if (k[i][0] < k[i - 1][0] + 0.03) k[i][0] = k[i - 1][0] + 0.03
		if (k[i - 1][1] > k[i][0]) k[i - 1][1] = k[i][0]
		if (k[i][1] < k[i][0] + 0.05) k[i][1] = k[i][0] + 0.05
	}
	return { k: k.map(([a, b]) => [+a.toFixed(2), +b.toFixed(2)]), ok }
}
