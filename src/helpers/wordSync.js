// Times every word of a song automatically, in the editor (never on the students' Chromebooks).
// A small speech model (wav2vec2, ~95 MB, downloaded once and then kept by the browser) listens to the
// song's audio and finds where each word of the subtitles is sung. See ./align.js for the maths.
import { RATE, FRAME, normalise, logSoftmax, chunksFor, lineWindows, alignLine, loudness, bandpass } from './align'

const ORT = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/dist/'
const MODEL = 'https://huggingface.co/Xenova/wav2vec2-base-960h/resolve/main/onnx/model_quantized.onnx'
const CACHE = 'karaoke-word-timing-v1'

// the model runs in a worker so the editor doesn't freeze
const WORKER = `
importScripts('${ORT}ort.wasm.min.js')
ort.env.wasm.wasmPaths = '${ORT}'
ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 2) : 1
let sess = null
onmessage = async (e) => {
	const m = e.data
	try {
		if (m.type === 'load') {
			sess = await ort.InferenceSession.create(m.model, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' })
			postMessage({ type: 'loaded' })
		} else if (m.type === 'run') {
			const out = await sess.run({ input_values: new ort.Tensor('float32', m.audio, [1, m.audio.length]) })
			const l = out.logits
			const data = new Float32Array(l.data)
			postMessage({ type: 'done', id: m.id, data, T: l.dims[1] }, [data.buffer])
		}
	} catch (err) { postMessage({ type: 'error', id: m.id, message: String((err && err.message) || err) }) }
}`

let loading = null
function getWorker (onProgress) {
	if (loading) return loading
	loading = (async () => {
		const bytes = await modelBytes(onProgress)
		onProgress('Starting the listening model…', 0.36)
		const url = URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' }))
		const w = new Worker(url)
		await new Promise((resolve, reject) => {
			w.onmessage = (e) => (e.data.type === 'loaded' ? resolve() : reject(new Error(e.data.message)))
			w.onerror = (e) => reject(new Error(e.message || 'The listening model could not start.'))
			w.postMessage({ type: 'load', model: bytes }, [bytes.buffer])
		})
		return w
	})()
	loading.catch(() => { loading = null })
	return loading
}

async function modelBytes (onProgress) {
	let cache = null
	try { cache = await caches.open(CACHE) } catch (e) {}
	const hit = cache && await cache.match(MODEL)
	if (hit) { onProgress('Loading the listening model…', 0.3); return new Uint8Array(await hit.arrayBuffer()) }
	const res = await fetch(MODEL)
	if (!res.ok) throw new Error('The listening model could not be downloaded. Check the internet connection and try again.')
	const total = +res.headers.get('content-length') || 95e6
	const reader = res.body.getReader()
	const parts = []; let got = 0
	for (;;) {
		const { done, value } = await reader.read()
		if (done) break
		parts.push(value); got += value.length
		onProgress(`Downloading the listening model (first time only) – ${Math.round(got / 1e6)} of ${Math.round(total / 1e6)} MB`, 0.33 * Math.min(1, got / total))
	}
	const bytes = new Uint8Array(got)
	parts.reduce((at, p) => { bytes.set(p, at); return at + p.length }, 0)
	try { await cache?.put(MODEL, new Response(bytes.slice())) } catch (e) {}
	return bytes
}

let nextId = 0
const run = (w, audio) => new Promise((resolve, reject) => {
	const id = ++nextId
	const prev = w.onmessage
	w.onmessage = (e) => {
		if (e.data.id !== id) return prev && prev(e)
		w.onmessage = prev
		if (e.data.type === 'error') reject(new Error(e.data.message)); else resolve(e.data)
	}
	w.postMessage({ type: 'run', id, audio }, [audio.buffer])
})

// The video's sound as one 16 kHz channel (the middle of the stereo, where the singer usually is).
async function decodeAudio (file) {
	const buf = await file.arrayBuffer()
	let audio
	try {
		audio = await new OfflineAudioContext(1, 1, RATE).decodeAudioData(buf)
	} catch (e) {
		throw new Error('The sound in this video could not be read. An MP4 file works best.')
	}
	const n = audio.length
	const mid = new Float32Array(n)
	for (let c = 0; c < audio.numberOfChannels; c++) {
		const ch = audio.getChannelData(c)
		for (let i = 0; i < n; i++) mid[i] += ch[i] / audio.numberOfChannels
	}
	return mid
}

// lines: the editor's lyrics (subtitle time). offset: subtitle -> video time.
// Returns new lyrics with `k` word times on every line; `weak` marks lines worth checking.
export async function timeWords (file, lyrics, offset, onProgress = () => {}) {
	const w = await getWorker(onProgress)
	onProgress('Reading the sound from the video…', 0.38)
	const x = await decodeAudio(file)
	const dur = x.length / RATE
	const frames = Math.floor(dur / FRAME)
	const lines = lyrics.map((l) => ({ ...l, t: l.t + offset, e: l.e + offset }))
	const wins = lineWindows(lines, dur)

	// letter scores for the whole song, frame by frame (only where there are lyrics)
	const em = new Float32Array(frames * 32).fill(-20)
	const chunks = chunksFor(wins, dur)
	for (let c = 0; c < chunks.length; c++) {
		onProgress(`Listening to the song… ${Math.round((c / chunks.length) * 100)}%`, 0.4 + 0.55 * (c / chunks.length))
		const { from, to, keep } = chunks[c]
		const seg = normalise(x.subarray(Math.round(from * RATE), Math.round(to * RATE)))
		const out = await run(w, seg)
		const ls = logSoftmax(out.data, out.T)
		for (let t = 0; t < out.T; t++) {
			const sec = from + t * FRAME
			if (sec < keep[0] || sec >= keep[1]) continue
			const f = Math.round(sec / FRAME)
			if (f < frames) em.set(ls.subarray(t * 32, t * 32 + 32), f * 32)
		}
	}

	onProgress('Matching the words…', 0.96)
	const vol = loudness(bandpass(x), frames)
	let weak = 0
	const out = lyrics.map((l, i) => {
		const r = alignLine(lines[i], wins[i], em, vol, frames, lines[i + 1]?.t ?? Infinity)
		const k = r.k.map(([a, b]) => [+(a - offset).toFixed(2), +(b - offset).toFixed(2)])
		const line = { ...l, k, t: k[0][0], e: k[k.length - 1][1] }
		delete line.weak
		if (!r.ok) { line.weak = true; weak++ }
		return line
	})
	onProgress('Done', 1)
	return { lyrics: out, weak }
}
