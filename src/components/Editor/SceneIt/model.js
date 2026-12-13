import JSZip from 'jszip'
import { compressVideo } from '@/helpers/compressVideo'
import { autoWords, firstTimes } from '@/show/lyrics'
import { shapesOf } from '@/show/Present'

export const MAX_MOVIES = 40 // rounds of any kind

let counter = Date.now()
export const uid = () => ++counter

export const newQuestion = () => ({ id: uid(), question: '', answers: ['', '', '', ''], correct: -1, image: null, coverShapes: [] })
export const newTfQuestion = () => ({ ...newQuestion(), answers: ['True', 'False'] })
export const newTf = () => ({ id: uid(), kind: 'tf', title: '', questions: [newTfQuestion()] })
export const newMovie = (over = {}) => ({ id: uid(), kind: 'movie', title: '', poster: null, video: null, coveredImage: null, coveredImageBlurred: true, questions: [], ...over })
export const newTrivia = (over = {}) => ({ id: uid(), kind: 'trivia', title: '', questions: [newQuestion()], ...over })
// song = a Listen Up song file ({ id, yt, title, artist, offset, lines:[{ t, e, w:[[pre, word, post, ...]] }] })
export const newMusic = (song, songUrl) => ({ id: uid(), kind: 'music', title: song.title || '', artist: song.artist || '', yt: song.yt || song.id, offset: song.offset || 0, songUrl, lyrics: song.lines.map((l) => ({ t: l.t, e: l.e, words: l.w.map((w) => [w[0] || '', w[1], w[2] || '']) })), questions: [] })
// An uploaded video with lyrics read from its subtitles
export const newFileMusic = (video, lyrics, title) => ({ id: uid(), kind: 'music', title, artist: '', video, offset: 0, colour: 'blue', lyrics, questions: [] })
// Same song, played as "Last one standing"
export const toStanding = (song) => ({ ...song, kind: 'standing', questions: [], words: autoWords(song.lyrics) })
export const newMusicQuestion = (line) => ({ id: uid(), line, ctx: 1, blanks: [], answers: ['', '', '', ''], correct: Math.floor(Math.random() * 4) })
export const musicAnswer = (item, q) => [...q.blanks].sort((a, b) => a - b).map((i) => item.lyrics[q.line].words[i][1]).join(' ')
// Video times for a music question: start a little before the context lines, stop just after the line.
export function musicTimes (item, q) {
	const L = item.lyrics; const s = Math.max(0, q.line - q.ctx)
	const off = item.offset || 0
	return { from: Math.max(0, L[s].t - (s === 0 ? 3 : 0.6) + off), to: L[q.line].e + off + 0.25 }
}

export const correctText = (q) => (q.correct >= 0 && q.answers[q.correct] ? q.answers[q.correct].trim() : '')

// "cool_movie-clip.mp4" -> "Cool Movie Clip"
export function titleFromFilename (name) {
	return name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim()
		.replace(/\b[a-z]/g, (c) => c.toUpperCase())
}

export function formatBytes (n) {
	if (n < 1024 * 1024) return `${Math.max(1, Math.round(n / 1024))} KB`
	return `${(n / 1024 / 1024).toFixed(n > 100 * 1024 * 1024 ? 0 : 1)} MB`
}

// Grabs one frame of a video as a JPEG File (used for automatic posters).
export function grabFrame (videoFile, atSeconds = 1) {
	return new Promise((resolve) => {
		const url = URL.createObjectURL(videoFile)
		const v = document.createElement('video')
		let finished = false
		const done = (f) => { if (finished) return; finished = true; URL.revokeObjectURL(url); resolve(f) }
		v.muted = true
		v.preload = 'auto'
		v.playsInline = true
		v.onloadedmetadata = () => { v.currentTime = Math.min(atSeconds, (v.duration || 2) * 0.5) }
		v.onseeked = () => {
			try {
				const c = document.createElement('canvas')
				c.width = v.videoWidth
				c.height = v.videoHeight
				c.getContext('2d').drawImage(v, 0, 0)
				c.toBlob((b) => done(b ? new File([b], 'poster.jpg', { type: 'image/jpeg' }) : null), 'image/jpeg', 0.9)
			} catch (e) { done(null) }
		}
		v.onerror = () => done(null)
		v.src = url
		setTimeout(() => done(null), 15000)
	})
}

// ---------- open an existing quiz zip ----------
export async function loadQuizForEditing (file) {
	const zip = await JSZip.loadAsync(file)
	const jsonFile = zip.file('quiz.json')
	if (!jsonFile) throw new Error('This does not look like a quiz file (quiz.json is missing).')
	const quizData = JSON.parse(await jsonFile.async('string'))

	async function extractAsFile (path) {
		if (!path) return null
		let entry = zip.file(path)
		if (!entry) {
			const basename = path.split('/').pop()
			const key = Object.keys(zip.files).find((k) => k.endsWith(basename))
			if (!key) return null
			entry = zip.file(key)
		}
		if (!entry) return null
		const blob = await entry.async('blob')
		return new File([blob], path.split('/').pop())
	}

	const readQuestions = async (list) => {
		const questions = []
		for (const q of list || []) {
			const answers = [...(q.answers || []), '', '', '', ''].slice(0, Math.max(4, (q.answers || []).length))
			const want = (q.correctAnswer || '').trim()
			questions.push({ id: q.id || uid(), question: q.question || '', answers, correct: want ? answers.findIndex((a) => a && a.trim() === want) : -1, image: await extractAsFile(q.image), coverShapes: shapesOf(q) })
		}
		return questions
	}
	const raw = Array.isArray(quizData.items) ? quizData.items : (quizData.movies || []).map((m) => ({ ...m, kind: 'movie' }))
	const movies = []
	for (const m of raw) {
		if (m.kind === 'trivia') { movies.push({ id: m.id || uid(), kind: 'trivia', title: m.title || '', questions: await readQuestions(m.questions) }); continue }
		if (m.kind === 'tf') { movies.push({ id: m.id || uid(), kind: 'tf', title: m.title || '', questions: (await readQuestions(m.questions)).map((q) => ({ ...q, answers: q.answers.slice(0, 2) })) }); continue }
		if (m.kind === 'music') { movies.push(await reopenMusic(m, extractAsFile)); continue }
		if (m.kind === 'standing') {
			const song = await reopenMusic({ ...m, questions: [] }, extractAsFile)
			movies.push({ ...song, kind: 'standing', words: m.words || [] })
			continue
		}
		movies.push({
			id: m.id || uid(),
			kind: 'movie',
			title: m.title || '',
			poster: await extractAsFile(m.poster),
			video: await extractAsFile(m.video),
			coveredImage: await extractAsFile(m.coveredImage),
			coveredImageBlurred: !!m.coveredImageBlurred,
			questions: await readQuestions(m.questions)
		})
	}
	return { movies, theme: quizData.theme, title: quizData.title || '' }
}

// A saved music round: fetch the full lyrics again so more lines can be used.
async function reopenMusic (m, extractAsFile) {
	if (m.video) {
		const video = await extractAsFile(m.video)
		return reopenQuestions(m, m.lyrics || [], m.offset || 0, { video })
	}
	let lyrics = null
	if (m.kind === 'standing' && m.lyrics) lyrics = m.lyrics
	else try { const r = await fetch(m.songUrl); if (r.ok) { const song = await r.json(); lyrics = newMusic(song, m.songUrl).lyrics } } catch (e) {}
	const off = m.offset || 0
	if (!lyrics) { // offline: keep just the lines that were saved
		const seen = new Map()
		for (const q of m.questions) q.lines.forEach((l) => seen.set(l.t.toFixed(2), { t: l.t - off, e: l.e - off, words: l.words }))
		lyrics = [...seen.values()].sort((a, b) => a.t - b.t)
	}
	return reopenQuestions(m, lyrics, off, { yt: m.yt, songUrl: m.songUrl })
}

function reopenQuestions (m, lyrics, off, source) {
	const questions = (m.questions || []).map((q) => {
		const tl = q.lines[q.target]
		let line = lyrics.findIndex((l) => Math.abs(l.t + off - tl.t) < 0.05)
		if (line < 0) line = 0
		const answers = [...q.answers, '', '', '', ''].slice(0, 4)
		return { id: q.id || uid(), line, ctx: q.target, blanks: q.blanks, answers, correct: Math.max(0, answers.findIndex((a) => a.trim() === (q.correctAnswer || '').trim())) }
	})
	return { id: m.id || uid(), kind: 'music', title: m.title || '', artist: m.artist || '', colour: m.colour || 'blue', ...source, offset: off, lyrics, questions }
}

// ---------- checks ----------
const unmatched = (s) => ((s.match(/\(/g) || []).length !== (s.match(/\)/g) || []).length)

// Returns [{ level: 'error' | 'warn', movie, question, text }]
export function validate (movies) {
	const out = []
	const add = (level, movie, question, text) => out.push({ level, movie, question, text })
	if (movies.length === 0) {
		add('error', null, null, 'Add at least one round.')
		return out
	}
	const checkQ = (i, j, q) => {
		if (!q.question.trim()) add('error', i, j, 'Question text is empty.')
		else if (unmatched(q.question)) add('warn', i, j, 'Question has an unmatched bracket.')
		const filled = q.answers.filter((a) => a && a.trim()).length
		if (filled < 2) add('error', i, j, 'Needs at least 2 answers.')
		else if (filled < 4 && movies[i].kind !== 'tf') add('warn', i, j, `Only ${filled} answers filled in (4 is usual).`)
		if (q.correct < 0) add('error', i, j, 'Click the circle next to the correct answer.')
		else if (!correctText(q)) add('error', i, j, 'The answer marked correct is empty.')
		if (q.answers.some((a) => a && unmatched(a))) add('warn', i, j, 'An answer has an unmatched bracket.')
	}
	movies.forEach((m, i) => {
		if (m.kind !== 'standing' && m.questions.length === 0) add('error', i, null, 'Needs at least one question.')
		if (m.kind === 'trivia') {
			if (!m.title.trim()) add('warn', i, null, 'Give this trivia round a topic name (it is shown on the round title card).')
			m.questions.forEach((q, j) => checkQ(i, j, q))
			return
		}
		if (m.kind === 'tf') { m.questions.forEach((q, j) => checkQ(i, j, q)); return }
		if (m.kind === 'standing') {
			const known = firstTimes(m.lyrics)
			if (m.words.length < 2) add('error', i, null, 'Choose at least 2 words.')
			else if (m.words.length < 10) add('warn', i, null, `Only ${m.words.length} words. With more teams than words, teams will share.`)
			if (m.words.some((w) => !known.has(w))) add('error', i, null, 'Some words are not in the lyrics any more. Pick the words again.')
			return
		}
		if (m.kind === 'music') {
			m.questions.forEach((q, j) => {
				if (!q.blanks.length) add('error', i, j, 'Click the word(s) the students must fill in.')
				const filled = q.answers.filter((a) => a && a.trim()).length
				if (filled < 2) add('error', i, j, 'Write at least one wrong answer.')
				else if (filled < 4) add('warn', i, j, `Only ${filled} answers filled in (4 is usual).`)
				const dup = q.answers.filter((a) => a.trim()).map((a) => a.trim().toLowerCase())
				if (new Set(dup).size !== dup.length) add('error', i, j, 'Two answers are the same.')
			})
			return
		}
		if (!m.title.trim()) add('error', i, null, 'Needs a title.')
		else if (unmatched(m.title)) add('warn', i, null, 'Title has an unmatched bracket, so the small Japanese text may not show properly.')
		if (!m.video) add('error', i, null, 'Needs a video clip.')
		if (!m.poster) add('error', i, null, 'Needs a poster (the picture shown when the answer is revealed).')
		if (!m.coveredImageBlurred && !m.coveredImage) add('error', i, null, 'Needs a cover image, or switch to the blurred poster.')
		m.questions.forEach((q, j) => {
			checkQ(i, j, q)
			// the usual movie question: a frame from the clip with presents hiding the answer
			if (!q.image) add('warn', i, j, 'No picture yet. Choose a frame from the clip for this question.')
			else if (!(q.coverShapes && q.coverShapes.length) && !q.coverShape) add('warn', i, j, 'No presents on the picture, so students will see all of it.')
		})
	})
	return out
}

// ---------- save ----------
export async function buildQuizZip ({ title, theme, movies, compress, onProgress }) {
	const zip = new JSZip()
	const assets = zip.folder('assets')
	const quiz = { type: 'christmas-quiz', version: 2, title, theme, created: new Date().toISOString(), items: [] }
	const clips = movies.filter((m) => m.video).length
	let clipNo = 0

	for (let i = 0; i < movies.length; i++) {
		const m = movies[i]
		const put = (file, tag) => {
			const name = `round_${i}_${tag}.${file.name.split('.').pop()}`
			assets.file(name, file)
			return `assets/${name}`
		}
		const plainQuestions = () => m.questions.map((q, j) => {
			const qe = { id: q.id, question: q.question, answers: q.answers, correctAnswer: correctText(q) }
			if (q.image) qe.image = put(q.image, `q_${j}`)
			if (q.coverShapes && q.coverShapes.length) qe.coverShapes = q.coverShapes
			return qe
		})
		if (m.kind === 'trivia' || m.kind === 'tf') { quiz.items.push({ kind: m.kind, id: m.id, title: m.title, questions: plainQuestions() }); continue }
		if (m.kind === 'music' || m.kind === 'standing') {
			const off = m.offset || 0
			let source = { yt: m.yt, songUrl: m.songUrl }
			if (m.video) {
				let video = m.video
				clipNo++
				if (compress) {
					onProgress && onProgress(`Compressing clip ${clipNo} of ${clips}…`, 0)
					video = await compressVideo(m.video, (p) => onProgress && onProgress(`Compressing clip ${clipNo} of ${clips}…`, p))
				}
				// the lyrics go in the quiz file, so the subtitle file is not needed again
				source = { video: put(video, 'video') }
			}
			// every line in video time, for the karaoke
			const shift = (l) => ({ t: +(l.t + off).toFixed(2), e: +(l.e + off).toFixed(2), words: l.words, ...(l.k ? { k: l.k.map(([a, b]) => [+(a + off).toFixed(2), +(b + off).toFixed(2)]) } : {}) })
			source = { ...source, lyrics: m.lyrics, show: m.lyrics.map(shift) }
			quiz.items.push({
				kind: m.kind,
				...(m.kind === 'standing' ? { words: m.words } : {}),
				id: m.id,
				title: m.title,
				artist: m.artist,
				colour: m.colour || 'blue',
				...source,
				offset: off,
				questions: m.questions.map((q) => {
					const { from, to } = musicTimes(m, q)
					const s0 = Math.max(0, q.line - q.ctx)
					const lines = m.lyrics.slice(s0, q.line + 1).map(shift)
					return { id: q.id, from: +from.toFixed(2), to: +to.toFixed(2), lines, target: lines.length - 1, blanks: [...q.blanks].sort((a, b) => a - b), answers: q.answers.map((a) => a.trim()), correctAnswer: (q.answers[q.correct] || '').trim() }
				})
			})
			continue
		}
		const entry = { kind: 'movie', id: m.id, title: m.title, questions: [] }
		if (m.poster) entry.poster = put(m.poster, 'poster')
		if (m.video) {
			let video = m.video
			clipNo++
			if (compress) {
				onProgress && onProgress(`Compressing clip ${clipNo} of ${clips}…`, 0)
				video = await compressVideo(m.video, (p) => onProgress && onProgress(`Compressing clip ${clipNo} of ${clips}…`, p))
			}
			entry.video = put(video, 'video')
		}
		if (m.coveredImageBlurred) entry.coveredImageBlurred = true
		else if (m.coveredImage) entry.coveredImage = put(m.coveredImage, 'covered')
		entry.questions = plainQuestions()
		quiz.items.push(entry)
	}
	zip.file('quiz.json', JSON.stringify(quiz, null, 2))
	onProgress && onProgress('Packing the quiz file…', 1)
	return zip.generateAsync({ type: 'blob' })
}

// ---------- draft autosave (IndexedDB keeps the actual video/image files) ----------
const DB = 'christmasquiz-maker'
function openDb () {
	return new Promise((resolve, reject) => {
		const r = indexedDB.open(DB, 1)
		r.onupgradeneeded = () => r.result.createObjectStore('drafts')
		r.onsuccess = () => resolve(r.result)
		r.onerror = () => reject(r.error)
	})
}
async function tx (mode, fn) {
	const db = await openDb()
	return new Promise((resolve, reject) => {
		const t = db.transaction('drafts', mode)
		const req = fn(t.objectStore('drafts'))
		t.oncomplete = () => resolve(req && req.result)
		t.onerror = () => reject(t.error)
	})
}
export const saveDraft = (d) => tx('readwrite', (s) => s.put({ ...d, savedAt: Date.now() }, 'current')).catch(() => {})
export const loadDraft = () => tx('readonly', (s) => s.get('current')).catch(() => null)
export const clearDraft = () => tx('readwrite', (s) => s.delete('current')).catch(() => {})
