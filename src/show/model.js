import { kindOn } from '@/helpers/features'
// The Christmas quiz file.
// quiz.json = { type: 'christmas-quiz', version: 2, title, theme, items: [ ...rounds ] }
// Each round ("item") is one of:
//   movie  – { kind:'movie', id, title, poster, video, coveredImage, coveredImageBlurred, questions:[Q] }
//   music  – { kind:'music', id, title, artist, yt, offset, songUrl, questions:[MQ] }
//   trivia – { kind:'trivia', id, title, questions:[Q] }
//   tf     – { kind:'tf', id, title, questions:[Q with answers ['True','False']] }
// Q  = { id, question, answers:[4], correctAnswer, image?, coverShape? }
// MQ = { id, from, to, lines:[{ t, e, words:[[pre, word, post], ...] }], target, blanks:[wordIndex...], answers:[4], correctAnswer }
//      from / to / t / e are VIDEO times in seconds (the song's offset is already added).
// Old Scene It zips ({ movies:[...] }) still open: every movie becomes a movie round.

export const KINDS = {
	movie: { label: 'Movie', round: 'Movie Round', img: '/img/clapper.webp', color: '#e23b4e', emoji: '🎬' },
	music: { label: 'Music', round: 'Music Round', img: '/img/notes.webp', color: '#1f9d63', emoji: '🎵' },
	trivia: { label: 'Trivia', round: 'Trivia Round', img: '/img/question.webp', color: '#2b6fd6', emoji: '❓' },
	tf: { label: 'True or False', round: 'True or False', img: '/img/truefalse.svg', color: '#8e3bd1', emoji: '⭕' }
}

KINDS.standing = { label: 'Last one standing', round: 'Last One Standing', img: '/img/notes.webp', color: '#d9740a', emoji: '🧍' }

export function normalizeQuiz (quizData) {
	const items = Array.isArray(quizData.items)
		? quizData.items
		: (quizData.movies || []).map((m) => ({ ...m, kind: 'movie' }))
	return {
		title: quizData.title || 'The Christmas Quiz',
		theme: quizData.theme,
		items: items.map((it) => (it.kind === 'standing' && it.words ? { ...it, questions: [{ id: it.id }] } : it)).filter((it) => KINDS[it.kind] && kindOn(it.kind) && Array.isArray(it.questions) && it.questions.length)
	}
}

// Text of one lyric line, with the chosen blanks replaced by `hole(i)`.
export function lineText (words, blanks = [], hole = () => '____') {
	return words.map(([pre, w, post], i) => `${pre || ''}${blanks.includes(i) ? hole(i) : w}${post || ''}`).join(' ')
}

// The words that fill the blanks, in order ("snow" or "snow ... glows").
export function blankAnswer (words, blanks) {
	return [...blanks].sort((a, b) => a - b).map((i) => words[i][1]).join(' ')
}

export const shuffle = (arr) => {
	const a = [...arr]
	for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
	return a
}
