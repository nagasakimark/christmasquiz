import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { loadQuizZip } from '@/helpers/loadQuizZip'
import { withBasePath as bp } from '@/helpers/basePath'
import { ARCADE, raceKey, raceUrl, raceThumb, prepareRace, teamIndex, HAT_NAMES, HAT_JA, freeHat } from './races'
import { SongRound, LastOneStanding } from './SongRounds'
import { KINDS, shuffle, normalizeQuiz } from './model'
import { Studio, Confetti } from './Studio'
import { QuestionView, Furi } from './Questions'
import Standings from './Standings'
import GiftOpening from './GiftOpening'
import Rules from './Rules'
import Controls from './Controls'
import { newLuck } from './fair'
import { keepFile, keptFile, saveGame, savedGame } from './save'
import { sfx, soundOn, setSoundOn } from './sfx'
import Roulette from './Roulette'
import { bgm } from './bgm'
import Offline from './Offline'
import { useOffline } from '@/helpers/offline'
import { ROUND_KINDS } from '@/helpers/features'

const TEAM_COLORS = ['#e0283f', '#2b6fd6', '#1fa463', '#f08a00', '#8e3bd1', '#e6b400', '#e83fb0', '#12b5d6', '#8a5a3c', '#5f6f86']
const TEAM_NAMES = ['Red', 'Blue', 'Green', 'Orange', 'Purple', 'Yellow', 'Pink', 'Light Blue', 'Brown', 'Gray']
const makeTeams = (n, old = []) => Array.from({ length: n }, (_, i) => ({ name: old[i]?.name || `Team ${TEAM_NAMES[i]}`, color: TEAM_COLORS[i], score: old[i]?.score || 0 }))
const SESSION = 'cqSession'
// the ways of running a show, explained on the setup screen when hovered
const MODES = [
	['order', '📋 In my order', 'Rounds play one after another, from the top of the list below to the bottom. Use ▲ ▼ to change the order. There are no presents to pick.'],
	['turns', '🔁 Presents, types take turns', 'Each round is a present. Only one type is shown at a time, and the types take turns (for example Movie, then Trivia, then Music). The class picks which present of that type to open.'],
	['board', '🎁 Any present', 'Each round is a present, and they are all on screen together. The class picks any present, in any order.'],
	['mystery', '❓ Mystery mix', 'Like Any present, but the presents are shuffled and only numbered, so nobody knows what is inside until it is opened.']
]
const SPLITS = [
	[false, '🎁 = a whole round', 'Each mystery present holds a whole round with all of its questions.'],
	[true, '🎁 = one question (movies and songs stay whole)', 'Each trivia or True or False question gets its own present, so the types get mixed up more. A movie or song present still holds the whole round.']
]

export default function ShowPlayer () {
	const [phase, setPhase] = useState('load')
	const [quiz, setQuiz] = useState(null)
	const [assets, setAssets] = useState({})
	const [teams, setTeams] = useState(makeTeams(4))
	const [mode, setMode] = useState('order') // order | turns | board | mystery
	const [off, setOff] = useState({}) // round types left out
	const [turnOrder, setTurnOrder] = useState(['movie', 'trivia', 'music', 'tf', 'standing'])
	const [lastKind, setLastKind] = useState(null)
	const [pickKind, setPickKind] = useState(null) // teacher override on the presents screen
	const [single, setSingle] = useState(false) // mystery: one question per present
	const [hint, setHint] = useState(null) // the setup choice being hovered
	const [order, setOrder] = useState([]) // item indexes in running order
	const [skip, setSkip] = useState({}) // items left out of tonight's show
	const [done, setDone] = useState({})
	const [cur, setCur] = useState({ item: 0, q: 0, round: 1 })
	const [revealed, setRevealed] = useState(false)
	const [marks, setMarks] = useState({})
	const [race, setRace] = useState(null)
	const [raceTab, setRaceTab] = useState('wheel')
	// the wheel deals games like cards: every game once before any game comes round again
	const [raceBag, setRaceBag] = useState([])
	const [lastGame, setLastGame] = useState(null)
	const [hatWin, setHatWin] = useState(null)
	const [raceOrder, setRaceOrder] = useState([])
	const [countdown, setCountdown] = useState(null)
	const [raceRun, setRaceRun] = useState(0)
	const [bonus, setBonus] = useState({})
	const [bumped, setBumped] = useState({})
	const [shakeGift, setShakeGift] = useState(null)
	const [unblur, setUnblur] = useState(false)
	const [sound, setSound] = useState(true)
	const [snow, setSnow] = useState(true)
	const [students, setStudents] = useState('')
	const [scratch, setScratch] = useState([])
	const [showScratch, setShowScratch] = useState(false)
	const [loadErr, setLoadErr] = useState('')
	const [songAt, setSongAt] = useState(null) // missing-word song: { n, gifts } reached so far
	const [fixes, setFixes] = useState(0) // redraws the score screen after the teacher edits scores
	const [saved, setSaved] = useState(null) // a game that can be carried on after a refresh
	const offline = useOffline()
	const source = useRef(null) // the open quiz: a File, or 'demo'
	const confetti = useRef(null)
	const explained = useRef({}) // round types whose rules have been shown in this show

	useEffect(() => { setSound(soundOn()); document.body.classList.add('in-show'); return () => document.body.classList.remove('in-show') }, [])
	useEffect(() => { if (quiz && phase !== 'load' && phase !== 'setup') { try { localStorage.setItem(SESSION, JSON.stringify({ title: quiz.title, teams, done: quiz.source ? {} : done })) } catch (e) {} } }, [teams, done, phase])

	const item = quiz ? quiz.items[cur.item] : null
	const question = item ? item.questions[cur.q] : null
	const asset = (p) => {
		if (!p) return null
		if (assets[p]) return assets[p]
		if (assets[`assets/${p}`]) return assets[`assets/${p}`]
		const f = p.split('/').pop(); const k = Object.keys(assets).find((x) => x.endsWith(f))
		return k ? assets[k] : null
	}
	const playable = () => order.filter((i) => !skip[i] && !off[quiz.items[i].kind])
	const onBoard = mode !== 'order'
	// "take turns": the next type after the last one played that still has presents
	const turnKind = () => {
		const left = new Set(playable().filter((i) => !done[i]).map((i) => quiz.items[i].kind))
		if (pickKind && left.has(pickKind)) return pickKind
		const at = turnOrder.indexOf(lastKind)
		return [...turnOrder.slice(at + 1), ...turnOrder.slice(0, at + 1)].find((k) => left.has(k))
	}
	// back to setup: undo any shuffling / splitting made for a mystery game
	const toSetup = () => {
		if (quiz.source) { setQuiz({ ...quiz, items: quiz.source, source: null }); setOrder(quiz.source.map((_, i) => i)); setSkip({}) }
		setDone({}); setPhase('setup')
	}

	// ---------- loading ----------
	const useQuiz = (data, urls, from) => {
		const q = normalizeQuiz(data)
		if (!q.items.length) { setLoadErr('This quiz has no rounds with questions yet.'); return }
		source.current = from
		setQuiz(q); setAssets(urls); setOrder(q.items.map((_, i) => i)); setSkip({}); setDone({}); setOff({}); setLastKind(null); setPickKind(null)
		setPhase('setup'); sfx.unlock(); sfx.bells()
	}
	const openQuiz = async (f) => {
		setLoadErr('')
		try { const { quizData, assets: a } = await loadQuizZip(f); useQuiz(quizData, a, f) } catch (err) { console.error(err); setLoadErr('Sorry, that file could not be opened. Make a quiz in the Editor and save it as a .zip.') }
	}
	const onFile = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) await openQuiz(f) }
	const onDemo = async () => {
		try { const r = await fetch(bp('/demo/quiz.json')); useQuiz(await r.json(), {}, 'demo') } catch (e) { setLoadErr('The demo quiz could not be loaded.') }
	}

	// ---------- carrying on after a refresh ----------
	useEffect(() => { setSaved(savedGame()) }, [])
	const resume = async () => {
		setLoadErr('')
		try {
			let urls = {}
			if (!saved.demo) {
				const file = await keptFile()
				if (!file) throw new Error('no file')
				source.current = file
				urls = (await loadQuizZip(file)).assets
			} else source.current = 'demo'
			const g = saved
			setAssets(urls); setQuiz(g.quiz); setTeams(g.teams); setMode(g.mode); setSingle(g.single); setOff(g.off); setTurnOrder(g.turnOrder)
			setLastKind(g.lastKind); setPickKind(g.pickKind); setOrder(g.order); setSkip(g.skip); setDone(g.done); setCur(g.cur)
			setRevealed(g.revealed); setMarks(g.marks); setBonus(g.bonus); setRaceOrder(g.raceOrder); setPresents(g.presents); setSongAt(g.songAt)
			setStudents(g.students); setScratch(g.scratch); setRaceBag(g.raceBag || []); setLastGame(g.lastGame || null); explained.current = g.explained || {}
			// a half-watched clip starts again from the round title; a half-run race is picked again
			setPhase(['rules', 'poster', 'video'].includes(g.phase) ? 'intro' : g.phase === 'racing' ? 'racePick' : g.phase)
			sfx.unlock()
		} catch (e) { console.error(e); setLoadErr('Sorry, that game could not be restored. Please open the quiz file again.') }
	}
	const changeScore = (i, by) => setTeams((ts) => ts.map((t, k) => (k === i ? { ...t, score: Math.max(0, t.score + by) } : t)))
	const finishNow = () => {
		// points already on the results screen still count
		if (phase === 'results') setTeams((ts) => ts.map((t, i) => (bonus[i] ? { ...t, score: t.score + bonus[i] } : t)))
		setBonus({}); setMarks({}); setCountdown(null); setPhase('final')
	}

	// ---------- show flow ----------
	const startShow = () => {
		const n = parseInt(students)
		if (n > 0) { const nums = Array.from({ length: n }, (_, i) => i + 1); setScratch(nums); try { localStorage.setItem('studentPickerSettingsV1', JSON.stringify({ mode: 'list', names: nums.join('\n'), removeFromPool: true, pool: nums.map(String) })) } catch (e) {} } else setScratch([])
		setLastKind(null); setPickKind(null)
		explained.current = {}
		keepFile(source.current === 'demo' ? null : source.current)
		setSongAt(null)
		if (mode === 'mystery') {
			let items = playable().map((i) => quiz.items[i])
			// movies and songs stay whole, because their questions belong to the clip
			if (single) items = items.flatMap((it) => (['movie', 'music', 'standing'].includes(it.kind) ? [it] : it.questions.map((q) => ({ ...it, questions: [q] }))))
			setQuiz({ ...quiz, source: quiz.source || quiz.items, items: shuffle(items) })
			setOrder(items.map((_, i) => i)); setSkip({}); setDone({})
		}
		setTeams((ts) => ts.map((t) => ({ ...t, hat: null }))); setHatWin(null); setRaceBag([]); setLastGame(null)
		setPhase('opening'); sfx.sting()
	}
	const afterOpening = () => {
		if (onBoard) { setPhase('board'); sfx.whoosh() } else playItem(playable()[0])
	}
	const playItem = (idx) => {
		if (idx === undefined) { setPhase('final'); return }
		const round = Object.keys(done).length + 1
		setCur({ item: idx, q: 0, round }); setRevealed(false); setMarks({}); setUnblur(false)
		setLastKind(quiz.items[idx].kind); setPickKind(null); setSongAt(null)
		setPhase('intro'); sfx.sting()
	}
	const afterIntro = () => {
		sfx.whoosh()
		if (!explained.current[item.kind]) { setPhase('rules'); return }
		startRound()
	}
	const afterRules = () => { explained.current[item.kind] = true; sfx.whoosh(); startRound() }
	const startRound = () => {
		if (item.kind === 'movie') {
			if (item.poster && asset(item.poster)) { setPhase('poster'); setTimeout(() => setUnblur(true), 300) } else setPhase('video')
		} else setPhase('question')
	}
	const reveal = () => { setRevealed(true); sfx.reveal(); setTimeout(() => confetti.current?.fire(60), 250) }
	const toMarking = () => { setMarks({}); setPhase('mark'); sfx.whoosh() }
	const toggleMark = (i) => { setMarks((m) => { const n = { ...m }; if (n[i]) delete n[i]; else n[i] = true; return n }); sfx.pop() }

	const afterMarking = () => {
		const idx = Object.keys(marks).map(Number)
		// keep count of right answers (for the mini games' odds: good answers help a little)
		setTeams((ts) => ts.map((t, i) => ({ ...t, asked: (t.asked || 0) + 1, right: (t.right || 0) + (marks[i] ? 1 : 0) })))
		if (idx.length >= 2) { setPhase('racePick'); sfx.whoosh(); return }
		if (idx.length === 1) { setRaceOrder(idx); setBonus({ [idx[0]]: 3 }); setPhase('results'); return }
		nextQuestion()
	}
	// song rounds have no race: presents (missing words) or survival points (last one standing)
	const [presents, setPresents] = useState([])
	useEffect(() => {
		if (!quiz || ['load', 'setup'].includes(phase)) return
		saveGame({ demo: source.current === 'demo', quiz, phase, teams, mode, single, off, turnOrder, lastKind, pickKind, order, skip, done, cur, revealed, marks, bonus, raceOrder, presents, songAt, students, scratch, raceBag, lastGame, explained: explained.current })
	}, [quiz, phase, teams, done, cur, revealed, marks, bonus, raceOrder, presents, songAt, pickKind, raceBag, lastGame])
	const songDone = (counts) => {
		setPresents(counts)
		setCur((c) => ({ ...c, q: item.questions.length - 1 }))
		setPhase('gifts'); sfx.whoosh()
	}
	const songPoints = (points) => {
		setRaceOrder(Object.keys(points).map(Number).sort((a, b) => points[b] - points[a]))
		setBonus(points)
		setPhase('results'); sfx.whoosh()
	}
	const allGames = ARCADE.map(raceKey)
	const bagNow = raceBag.filter((k) => allGames.includes(k)) // games removed since the show was saved drop out
	const gamesLeft = bagNow.length ? bagNow : allGames
	const dealGame = () => {
		// a fresh round of the wheel: everything is back in, but not the game we just played
		let bag = bagNow.length ? bagNow : allGames.filter((k) => k !== lastGame)
		if (!bag.length) bag = allGames
		const key = bag[Math.floor(Math.random() * bag.length)]
		setRaceBag((bagNow.length ? bagNow : allGames).filter((k) => k !== key))
		return ARCADE.find((g) => raceKey(g) === key)
	}
	const raceDone = useRef(false)
	const pickRace = (r) => {
		setHatWin(null); raceDone.current = false
		if (r.arcade) { setLastGame(raceKey(r)); setRaceBag((b) => b.filter((k) => k !== raceKey(r))) }
		prepareRace(teams, Object.keys(marks).map(Number))
		setRace(r); setRaceRun((n) => n + 1); setCountdown(null); setPhase('racing')
	}
	const raceFinished = (ids, prize) => {
		const ord = [...new Set((ids || []).map(teamIndex))].filter((i) => marks[i])
		if (!ord.length) return
		raceDone.current = true
		setRaceOrder(ord)
		// first win: the winner unlocks a hat (the arcade games pick it and show it; classic races pick one here)
		const w = ord[0]; let hatNote = null
		if (!teams[w].hat) { const h = prize?.hat && HAT_NAMES[prize.hat] && !teams.some((t) => t.hat === prize.hat) ? prize.hat : freeHat(teams); if (h) hatNote = { team: w, hat: h } }
		setHatWin(hatNote)
		// Convert the arcade's string IDs (including "0" for team ten) once.
		const ranks = {}; const b = {}
		ids.forEach((id) => {
			const i = teamIndex(id); const pos = ord.indexOf(i)
			if (pos < 0) return
			const rank = prize?.ranks?.[id]
			ranks[i] = Number.isInteger(rank) && rank > 0 ? Math.min(rank, pos + 1) : pos + 1
			b[i] = ord.length + 1 - ranks[i]
		})
		setTeams((ts) => newLuck(ts, ord, ranks).map((t, i) => (hatNote && i === hatNote.team ? { ...t, hat: hatNote.hat } : t)))
		setBonus(b)
		setTimeout(() => setCountdown(3), 1800)
	}
	// the race pages report their finishing order to the window around them
	useEffect(() => {
		if (phase !== 'racing') return
		window.raceFinished = raceFinished
		return () => { delete window.raceFinished }
	})
	useEffect(() => {
		if (countdown === null) return
		if (countdown === 0) { setCountdown(null); setPhase('results'); return }
		const t = setTimeout(() => setCountdown((c) => c - 1), 900)
		return () => clearTimeout(t)
	}, [countdown])
	const applyBonus = () => {
		setTeams((ts) => ts.map((t, i) => (bonus[i] ? { ...t, score: t.score + bonus[i] } : t)))
		setBumped(bonus); setTimeout(() => setBumped({}), 900)
		setBonus({})
		nextQuestion()
	}
	const nextQuestion = () => {
		setRevealed(false); setMarks({})
		if (cur.q < item.questions.length - 1) { setCur((c) => ({ ...c, q: c.q + 1 })); setPhase('question'); sfx.whoosh(); return }
		const nd = { ...done, [cur.item]: true }
		setDone(nd)
		const left = playable().filter((i) => !nd[i])
		if (onBoard) { setPhase(left.length ? 'board' : 'standings'); sfx.whoosh(); return }
		setPhase('standings'); sfx.whoosh()
	}
	const afterStandings = () => {
		const left = playable().filter((i) => !done[i])
		if (!left.length) { setPhase('final'); return }
		if (onBoard) setPhase('board'); else playItem(left[0])
	}
	const openGift = (idx) => {
		if (done[idx] || shakeGift !== null) return
		setShakeGift(idx); sfx.bells()
		setTimeout(() => { setShakeGift(null); playItem(idx) }, 650)
	}

	// ---------- keyboard: Space = next / reveal, 1-9 0 = team, ` = all ----------
	useEffect(() => {
		const h = (e) => {
			if (phase === 'question' && ['music', 'standing'].includes(item?.kind)) return // the song rounds have their own keys
			if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return
			if (e.code === 'Space') {
				e.preventDefault()
				if (e.repeat) return
				if (phase === 'intro') afterIntro()
				else if (phase === 'rules') afterRules()
				else if (phase === 'question') (revealed ? toMarking : reveal)()
				else if (phase === 'mark') afterMarking()
				else if (phase === 'results') applyBonus()
				else if (phase === 'standings') afterStandings()
				else if (phase === 'opening') afterOpening()
				return
			}
			if (phase === 'mark') {
				let i = null
				if (e.key >= '1' && e.key <= '9') i = +e.key - 1; else if (e.key === '0') i = 9
				if (i !== null && i < teams.length) toggleMark(i)
				if (e.key === '`') setMarks((m) => (Object.keys(m).length === teams.length ? {} : Object.fromEntries(teams.map((_, k) => [k, true]))))
			}
		}
		window.addEventListener('keydown', h)
		return () => window.removeEventListener('keydown', h)
	})

	// ---------- pieces ----------
	const hover = (text) => ({ onMouseEnter: () => setHint(text), onMouseLeave: () => setHint(null), onFocus: () => setHint(text), onBlur: () => setHint(null) })
	const Scorebar = () => (
		<div className="scorebar" style={{ '--chip': teams.length > 8 ? 1.3 : teams.length > 6 ? 1.5 : 1.75 }}>
			{teams.map((t, i) => <div key={i} title={t.name} className={`chip ${bumped[i] ? 'bump' : ''}`} style={{ '--c': t.color, animationDelay: `${i * 0.05}s` }}><b>{t.score}</b></div>)}
		</div>
	)
	const kind = item ? KINDS[item.kind] : null
	const kindsIn = quiz ? new Set(quiz.items.map((it) => it.kind)).size : 0 // round types in this quiz
	// quiet Christmas music for the transitions and while students think; never over songs, clips or races
	const songItem = item && ['music', 'standing'].includes(item.kind)
	const musicPhase = ['setup', 'opening', 'board', 'intro', 'rules', 'poster', 'mark', 'standings', 'final', 'racePick'].includes(phase) || (['question', 'results', 'gifts'].includes(phase) && !songItem) || (phase === 'racing' && (race?.dir === 'beyblade' || race?.arcade))
	const musicLevel = phase === 'racePick' ? 0.4 : 1 // quieter under the game wheel
	useEffect(() => { bgm(musicPhase, sound, bp('/bgm'), musicLevel) }, [musicPhase, sound, musicLevel])
	useEffect(() => () => bgm(false, false, bp('/bgm')), [])
	const RoundPill = () => item && (
		<>
			<span className="pill kind" style={{ background: kind.color }}><img src={bp(kind.img)} alt="" />Round {cur.round} · {kind.label}</span>
			{!['music', 'standing'].includes(item.kind) && <span className="pill">Question {cur.q + 1} / {item.questions.length}</span>}
			{['music', 'standing'].includes(item.kind) && <span className="pill">🎵 {item.title}{item.artist ? ` – ${item.artist}` : ''}</span>}
			{(item.kind === 'trivia' || item.kind === 'tf') && item.title && <span className="pill">{item.title}</span>}
		</>
	)
	const toolbar = null // the Students and sound buttons live in the top bar with Scores / Finish now
	const topExtra = (
		<>
			{scratch.length > 0 && <button onClick={() => setShowScratch(true)}>🎟 Students ({scratch.length})</button>}
			<button aria-label="Sound" onClick={() => { const v = !sound; setSound(v); setSoundOn(v) }}>{sound ? '🔊' : '🔇'}</button>
		</>
	)

	const correctText = () => {
		if (!question) return ''
		return question.correctAnswer || ''
	}

	return (
		<div className="show">
			<Studio snow={snow} scene={['load', 'setup', 'opening', 'final'].includes(phase) ? 'village' : phase === 'board' || !item ? 'room' : { movie: 'workshop', music: 'snow', standing: 'snow', trivia: 'room', tf: 'room' }[item.kind]} />
			<Confetti ref={confetti} />

			{/* ---------- LOAD ---------- */}
			{phase === 'load' && (
				<div className="layer"><div className="center">
					<div className="logo a-drop"><span className="l1 t-title">The Big</span><span className="l2 t-title">Christmas</span><span className="l3 t-title">Quiz</span></div>
					<div className="panel drop a-zoom" style={{ animationDelay: '.3s' }}>
						<img src={bp('/img/present.webp')} alt="" style={{ height: '13vh' }} />
						<div className="h">Open your quiz</div>
						<label className="btn big red">📂 Choose quiz file (.zip)<input type="file" accept=".zip" hidden onChange={onFile} /></label>
						{ROUND_KINDS.some((k) => k !== 'movie') && <button className="btn ghost sm" onClick={onDemo}>▶ Try the demo quiz</button>}
						{loadErr && <div style={{ color: '#ffb3bd', fontWeight: 700 }}>{loadErr}</div>}
					</div>
					{saved && <button className="btn green sm carry a-zoom" onClick={resume}>↩ Carry on the last game: {saved.quiz.title}</button>}
					{offline.quizzes.length > 0 && <div className="savedq a-up" style={{ animationDelay: '.5s' }}>{offline.quizzes.map((q) => <button key={q.name} className="btn sm" title={q.name} onClick={() => openQuiz(q.file)}>▶ {q.title}{offline.quizzes.some((x) => x !== q && x.title === q.title) ? ` (${q.name})` : ''}</button>)}</div>}
					<div style={{ display: 'flex', gap: '2vh' }}>
						<Offline onPlay={openQuiz} />
						<Link href="/editor" className="btn ghost sm">✏️ Make a quiz</Link>
						<Link href="/" className="btn ghost sm">← Home</Link>
					</div>
				</div></div>
			)}

			{/* ---------- SETUP ---------- */}
			{phase === 'setup' && quiz && (
				<div className="layer"><div className="center" style={{ justifyContent: 'flex-start', paddingTop: '6vh' }}>
					<div className="t-title a-drop" style={{ fontSize: 'calc(var(--u) * 4.6)', color: 'var(--gold)', textShadow: '0 .06em .1em rgba(0,0,0,.6)', textAlign: 'center' }}>{quiz.title}</div>
					<div className="setup-grid" style={{ flex: 1 }}>
						<div className="panel card a-left">
							<div className="h">🎄 Teams</div>
							<div className="seg">{[2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => <button key={n} className={teams.length === n ? 'on' : ''} onClick={() => setTeams((t) => makeTeams(n, t))}>{n}</button>)}</div>
							<div className="team-edit">{teams.map((t, i) => <label key={i} style={{ '--c': t.color }}>{i + 1}<input value={t.name} onChange={(e) => setTeams((ts) => ts.map((x, k) => (k === i ? { ...x, name: e.target.value } : x)))} /></label>)}</div>
							{(() => {
								try {
									const s = JSON.parse(localStorage.getItem(SESSION) || 'null')
									if (!s || s.title !== quiz.title || !s.teams?.some((t) => t.score)) return null
									return <button className="btn ghost sm" onClick={() => { setTeams(s.teams); setDone(s.done || {}) }}>↩ Restore last game&apos;s scores</button>
								} catch (e) { return null }
							})()}
							<div className="seg" style={{ marginTop: 'auto' }}>
								<button className={sound ? 'on' : ''} onClick={() => { setSound(!sound); setSoundOn(!sound) }}>{sound ? '🔊 Sound on' : '🔇 Sound off'}</button>
								<button className={snow ? 'on' : ''} onClick={() => setSnow(!snow)}>❄ Snow {snow ? 'on' : 'off'}</button>
								<label className="small" style={{ display: 'flex', alignItems: 'center', gap: '.5em' }}>🎟 Students <input type="number" min="1" max="99" value={students} onChange={(e) => setStudents(e.target.value)} placeholder="–" style={{ width: '4em', font: 'inherit', borderRadius: '.3em', border: 0, padding: '.2em .4em' }} /></label>
							</div>
						</div>
						<div className="panel card a-right">
							<div className="h">📋 Rounds</div>
							<div className="seg">
								{MODES.filter(([m]) => m !== 'turns' || kindsIn > 1).map(([m, l, text]) => <button key={m} className={mode === m ? 'on' : ''} aria-describedby="mode-help" {...hover(text)} onClick={() => setMode(m)}>{l}</button>)}
							</div>
							<div className="mode-help-at">{hint && <p role="tooltip" id="mode-help" className="mode-help">{hint}</p>}</div>
							{kindsIn > 1 && <div className="seg" style={{ alignItems: 'center' }}>
								<span className="small">{mode === 'turns' ? 'Turn order (tap to include, ◀ moves earlier):' : 'Include:'}</span>
								{turnOrder.filter((k) => quiz.items.some((it) => it.kind === k)).map((k, pos, list) => (
									<span key={k} style={{ display: 'inline-flex', gap: 2 }}>
										{mode === 'turns' && pos > 0 && <button aria-label={`Move ${KINDS[k].label} earlier`} onClick={() => setTurnOrder((t) => { const c = [...t]; const i = c.indexOf(k); const j = c.indexOf(list[pos - 1]); [c[i], c[j]] = [c[j], c[i]]; return c })}>◀</button>}
										<button className={off[k] ? '' : 'on'} onClick={() => setOff((o) => ({ ...o, [k]: !o[k] }))}>{KINDS[k].emoji} {KINDS[k].label}</button>
									</span>
								))}
							</div>}
							{mode === 'mystery' && quiz.items.some((it) => it.kind === 'trivia' || it.kind === 'tf') && (
								<div className="seg">
									{SPLITS.map(([v, l, text]) => <button key={l} className={single === v ? 'on' : ''} aria-describedby="mode-help" {...hover(text)} onClick={() => setSingle(v)}>{l}</button>)}
								</div>
							)}
							<ul className="order" style={{ margin: 0, padding: 0 }}>
								{order.map((idx, pos) => {
									const it = quiz.items[idx]; const k = KINDS[it.kind]
									return (
										<li key={idx} className={skip[idx] || off[it.kind] ? 'off' : ''}>
											<input type="checkbox" checked={!skip[idx]} onChange={() => setSkip((s) => ({ ...s, [idx]: !s[idx] }))} aria-label="Play this round" />
											<img src={bp(k.img)} alt="" /><span className="k" style={{ background: k.color }}>{k.label}</span>
											<span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{it.title || k.label} <span className="small">· {it.questions.length} Q</span></span>
											{mode === 'order' && <>
												<button disabled={pos === 0} onClick={() => setOrder((o) => { const c = [...o]; [c[pos - 1], c[pos]] = [c[pos], c[pos - 1]]; return c })}>▲</button>
												<button disabled={pos === order.length - 1} onClick={() => setOrder((o) => { const c = [...o]; [c[pos + 1], c[pos]] = [c[pos], c[pos + 1]]; return c })}>▼</button>
											</>}
										</li>
									)
								})}
							</ul>
						</div>
					</div>
					<div style={{ display: 'flex', alignItems: 'center', gap: '3vh' }}>
						<button className="btn big green a-zoom" style={{ animationDelay: '.4s' }} disabled={!playable().length} onClick={startShow}>▶ Start the show!</button>
						{source.current && source.current !== 'demo' && <Offline file={source.current} />}
					</div>
				</div></div>
			)}

			{/* ---------- OPENING TITLES ---------- */}
			{phase === 'opening' && (
				<div className="layer"><div className={`center ${teams.length > 5 ? 'dense' : ''}`}>
					<div className="logo a-zoom"><span className="l1 t-title">Welcome to</span><span className="l2 t-title" style={{ fontSize: `calc(var(--u) * ${teams.length > 5 ? 6 : 8})` }}><Furi text={quiz.title} /></span></div>
					<div className="t-title a-up" style={{ fontSize: 'calc(var(--u) * 3)', animationDelay: '.8s' }}>Tonight&apos;s teams…</div>
					<div className="teams" style={{ '--cols': Math.min(5, teams.length), '--tw': teams.length > 5 ? 'min(94vw, 165vh)' : undefined }}>
						{teams.map((t, i) => <div key={i} className="tbtn a-zoom" style={{ '--c': t.color, animationDelay: `${1.1 + i * 0.25}s`, justifyContent: 'center' }} onAnimationStart={() => sfx.pop()}><span className="tn" style={{ fontSize: t.name.length > 24 ? '.68em' : t.name.length > 16 ? '.82em' : undefined }}>{t.name}</span></div>)}
					</div>
					<button className="btn big red a-up" style={{ animationDelay: `${1.4 + teams.length * 0.25}s` }} onClick={afterOpening}>Let&apos;s play! ▶</button>
				</div>{toolbar}</div>
			)}

			{/* ---------- BOARD OF PRESENTS ---------- */}
			{phase === 'board' && (() => {
				const current = mode === 'turns' ? turnKind() : null
				const list = playable().filter((i) => !current || quiz.items[i].kind === current)
				const n = list.length
				const cols = n <= 4 ? n : n <= 8 ? Math.ceil(n / 2) : Math.ceil(n / 3)
				const rows = Math.ceil(n / cols)
				const colours = ['#c8102e', '#1f8a4f', '#2b5fc6', '#8e3bd1', '#d0600a', '#0e8a8a']
				return (
					<div className="layer">
						<div className="topbar"><span className="pill" style={{ fontSize: 'calc(var(--u) * 2)' }}>🎁 {current ? `Pick a ${KINDS[current].label} present!` : 'Pick a present!'}</span>
							{mode === 'turns' && turnOrder.filter((k) => playable().some((i) => !done[i] && quiz.items[i].kind === k)).map((k) => <button key={k} className="pill" style={k === current ? { background: KINDS[k].color, color: '#fff' } : null} onClick={() => setPickKind(k)}>{KINDS[k].emoji} {KINDS[k].label}</button>)}
							<span style={{ flex: 1 }} /></div>
						<div className={`board ${n > 8 ? 'many' : ''}`} key={current || 'all'} style={{ gridTemplateColumns: `repeat(${cols * 2}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}>
							{list.map((idx, k) => {
								const it = quiz.items[idx]; const K = KINDS[it.kind]
								const open = !!done[idx]
								const lastRow = n - (rows - 1) * cols // presents on the last row: centre them when it isn't full
								const firstOfLast = (rows - 1) * cols
								const place = { gridColumn: k >= firstOfLast && lastRow < cols ? `${(cols - lastRow) + (k - firstOfLast) * 2 + 1} / span 2` : 'span 2' }
								return (
									<button key={idx} className={`gift ${open ? 'open' : ''} ${shakeGift === idx ? 'shake' : ''}`} style={{ ...place, '--gc': `linear-gradient(160deg, ${colours[k % colours.length]}, color-mix(in srgb, ${colours[k % colours.length]} 60%, #000))`, background: `linear-gradient(160deg, ${colours[k % colours.length]}, color-mix(in srgb, ${colours[k % colours.length]} 55%, #000))`, animationDelay: `${k * 0.08}s` }} onClick={() => openGift(idx)}>
										<span className="rib-v" /><span className="rib-h" />
										<div className="tag">{mode === 'mystery' && !open
											? <><img src={bp('/img/question.webp')} alt="" /><b>{k + 1}</b></>
											: <><img src={bp(K.img)} alt="" /><b>{k + 1}</b><small>{K.label}{it.title && it.kind !== 'movie' && it.kind !== 'music' && it.kind !== 'standing' ? `: ${it.title}` : ''}</small></>}</div>
										{open && <span className="done">✓ Opened</span>}
									</button>
								)
							})}
						</div>
						<Scorebar />
					</div>
				)
			})()}

			{/* ---------- ROUND INTRO STING ---------- */}
			{phase === 'intro' && item && (
				<div className="sting" style={{ '--sc': kind.color }}>
					<div className="burst" /><div className="flash" />
					<div className="rnum t-title">{`ROUND ${cur.round}`.split('').map((c, i) => <span key={i} style={{ animationDelay: `${0.08 + i * 0.05}s` }}>{c === ' ' ? ' ' : c}</span>)}</div>
					<img className="ricon" src={bp(kind.img)} alt="" />
					<div className="ribbon t-title">{kind.round}</div>
					<div className="rsub">{item.kind === 'trivia' || item.kind === 'tf' ? (item.title || '') : item.kind === 'music' ? 'Listen carefully… which word is missing?' : item.kind === 'standing' ? 'Hear your word? Sit down!' : 'Watch the clip carefully!'}{item.kind !== 'standing' && ` · ${item.questions.length} question${item.questions.length === 1 ? '' : 's'}`}</div>
					<div className="rgo"><button className="btn big" onClick={afterIntro}>Let&apos;s go! ▶</button></div>
				</div>
			)}

			{phase === 'rules' && item && <Rules kind={item.kind} onNext={afterRules} />}

			{/* ---------- MOVIE: poster reveal, then the clip ---------- */}
			{phase === 'poster' && item && (
				<div className="poster-reveal" onClick={() => setPhase('video')}>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img src={asset(item.poster)} alt="" style={{ filter: unblur ? 'blur(0)' : 'blur(46px)', transform: unblur ? 'scale(1)' : 'scale(1.08)' }} />
					<button className="btn big red a-up" style={{ animationDelay: '2s' }} onClick={() => setPhase('video')}>🎬 Watch the clip</button>
				</div>
			)}
			{phase === 'video' && item && (
				<div className="video-full">
					<video src={asset(item.video)} controls autoPlay playsInline controlsList="nodownload" />
					<div className="vbar"><span className="t-title" style={{ fontSize: 'calc(var(--u) * 2.4)', color: 'var(--gold)' }}>🎬 {item.questions.length} question{item.questions.length === 1 ? '' : 's'} to follow</span><span style={{ flex: 1 }} /><button className="btn" onClick={() => { setPhase('question'); sfx.whoosh() }}>Go to the questions ▶</button></div>
				</div>
			)}

			{/* ---------- QUESTION ---------- */}
			{/* Last one standing stays (hidden) behind its points screen, so the song keeps playing */}
			{(phase === 'question' || (phase === 'results' && item?.kind === 'standing')) && item && question && ['music', 'standing'].includes(item.kind) && (
				<div className="layer" key={`s-${cur.item}`} style={phase === 'results' ? { visibility: 'hidden' } : null}>
					<div className="topbar"><RoundPill /></div>
					{toolbar}
					{item.kind === 'music'
						? <SongRound item={item} startAt={songAt} onProgress={(n, gifts) => setSongAt({ n, gifts })} videoUrl={item.video ? asset(item.video) : null} teams={teams} onEnd={songDone} />
						: <LastOneStanding item={item} videoUrl={item.video ? asset(item.video) : null} teams={teams} onFinish={songPoints} />}
				</div>
			)}
			{phase === 'question' && item && question && !['music', 'standing'].includes(item.kind) && (
				<div className="layer" key={`q-${cur.item}-${cur.q}`}>
					<div className="topbar"><RoundPill /></div>
					{toolbar}
					<QuestionView q={question} imageUrl={question.image ? asset(question.image) : null} revealed={revealed} />
					<div className="qactions">
						{!revealed
							? <button className="btn big a-up" style={{ animationDelay: '1s' }} onClick={reveal}>✨ Reveal the answer</button>
							: <button className="btn big green a-zoom" onClick={toMarking}>Who got it right? ▶</button>}
					</div>
					<Scorebar />
					<div className="hint-keys">Space = next</div>
				</div>
			)}

			{/* ---------- WHO GOT IT RIGHT? ---------- */}
			{phase === 'mark' && item && (
				<div className="layer">
					<div className="topbar"><RoundPill /></div>
					<div className="mark">
						<div className="panel answer-was a-flip"><small>THE ANSWER WAS</small><b className="t-title"><Furi text={correctText()} /></b></div>
						<div className="t-title a-up" style={{ fontSize: 'calc(var(--u) * 4)', animationDelay: '.2s' }}>Who got it right?</div>
						<div className="teams" style={{ '--cols': teams.length <= 4 ? 2 : teams.length <= 6 ? 3 : teams.length <= 8 ? 4 : 5, '--tw': teams.length > 4 ? 'min(94vw, 165vh)' : undefined }}>
							{teams.map((t, i) => (
								<button key={i} className={`tbtn a-zoom ${marks[i] ? 'on' : ''}`} style={{ '--c': t.color, animationDelay: `${0.3 + i * 0.06}s` }} onClick={() => toggleMark(i)}>
									<kbd>{i === 9 ? 0 : i + 1}</kbd><span className="tn" style={{ fontSize: t.name.length > 24 ? '.68em' : t.name.length > 16 ? '.82em' : undefined }}>{t.name}</span><span className="ok">{marks[i] ? '✓' : ''}</span>
								</button>
							))}
						</div>
						{(() => {
							const c = Object.keys(marks).length
							const label = c >= 2 ? `🏁 Race for points! (${c} teams)` : c === 1 ? '⭐ +3 points!' : (cur.q < item.questions.length - 1 ? 'Nobody? Next question ▶' : 'Nobody? Finish the round ▶')
							return <button className={`btn big ${c >= 2 ? 'red' : c === 1 ? '' : 'ghost'} a-up`} style={{ animationDelay: '.6s' }} onClick={afterMarking}>{label}</button>
						})()}
					</div>
					<Scorebar />
					<div className="hint-keys">1–9, 0 = team · ` = all · Space = next</div>
				</div>
			)}

			{/* ---------- RACE ---------- */}
			{phase === 'racePick' && (
				<div className="layer">
					<div className="topbar"><span className="t-title a-drop" style={{ fontSize: 'calc(var(--u) * 4.4)', color: 'var(--gold)', textShadow: '0 .06em .1em rgba(0,0,0,.6)', flex: 1, textAlign: 'center' }}>🎡 Mini game time!</span></div>
					<div className="toolbtn l"><button className="btn ghost sm" onClick={() => setPhase('mark')}>← Back</button></div>
					<div className="seg race-tabs">
						<button className={raceTab === 'wheel' ? 'on' : ''} onClick={() => setRaceTab('wheel')}>🎡 Wheel</button>
						<button className={raceTab === 'list' ? 'on' : ''} onClick={() => setRaceTab('list')}>🎮 Choose a game</button>
					</div>
					{raceTab === 'wheel' && <Roulette games={ARCADE} left={gamesLeft} choose={dealGame} onPick={pickRace} bp={bp} />}
					{raceTab === 'list' && (
						<div className="races arcade" key={raceTab}>
							{ARCADE.map((r, i) => (
								<button key={raceKey(r)} className={`race-card ${gamesLeft.includes(raceKey(r)) ? '' : 'played'}`} style={{ animationDelay: `${i * 0.03}s` }} onClick={() => pickRace(r)}>
									{/* eslint-disable-next-line @next/next/no-img-element */}
									<img src={bp(raceThumb(r))} alt="" /><span>{r.emoji} {r.name}</span>
								</button>
							))}
						</div>
					)}
				</div>
			)}
			{phase === 'racing' && race && (
				<div className="layer racing">
					<div className="racebar">
						<button className="btn ghost sm" onClick={() => { setCountdown(null); if (race?.arcade && !raceDone.current) setRaceBag((b) => (b.includes(raceKey(race)) ? b : [...b, raceKey(race)])); setPhase('racePick') }}>← Back</button>
						<span className="t-title">{race.emoji} {race.name}</span>
					</div>
					<div className="racestage" style={{ background: `url(${bp('/scenes/snow.jpg')}) center / cover` }}>
						<iframe key={raceRun} title={race.name} src={bp(raceUrl(race, Object.keys(marks).length))} allow="autoplay" />
						{countdown !== null && (
							<div className="overlay"><div className="t-title a-zoom" key={countdown} style={{ fontSize: '30vh', color: '#fff', textShadow: '0 0 6vh var(--red)' }}>{countdown}</div></div>
						)}
					</div>
				</div>
			)}
			{phase === 'gifts' && (
				<div className="layer"><GiftOpening teams={teams} counts={presents} onDone={songPoints} /></div>
			)}
			{phase === 'results' && (
				<div className="layer">
					<Standings key={fixes} teams={teams} bonus={bonus} startOrder={[...raceOrder, ...teams.map((_, i) => i).filter((i) => !raceOrder.includes(i))]} title={item?.kind === 'standing' ? '🧍 Last one standing' : item?.kind === 'music' ? '🎁 Present points' : raceOrder.length > 1 ? '🏁 Race results' : '⭐ Bonus points!'}>
						<button className="btn big green" onClick={applyBonus}>Continue ▶</button>
					</Standings>
					{hatWin && raceOrder.length > 1 && teams[hatWin.team] && <div className="hat-win a-zoom" style={{ '--c': teams[hatWin.team].color }}>🎁 {teams[hatWin.team].name}が「{HAT_JA[hatWin.hat]}」を ゲット！</div>}
					<div className="hint-keys">Space = next</div>
				</div>
			)}

			{/* ---------- SCORES BETWEEN ROUNDS ---------- */}
			{phase === 'standings' && (
				<div className="layer">
					<Standings key={fixes} teams={teams} title={`Scores after Round ${cur.round}`} subtitle={`${playable().filter((i) => !done[i]).length} round${playable().filter((i) => !done[i]).length === 1 ? '' : 's'} to go`}>
						<button className="btn big green" onClick={afterStandings}>{playable().some((i) => !done[i]) ? 'Next round ▶' : 'And the winner is… ▶'}</button>
					</Standings>
				</div>
			)}

			{/* ---------- FINAL ---------- */}
			{phase === 'final' && <Final teams={teams} confetti={confetti} onBack={() => (onBoard && playable().some((i) => !done[i]) ? setPhase('board') : toSetup())} />}

			{!['load', 'setup'].includes(phase) && quiz && (
				<Controls extra={topExtra} teams={teams} onScore={changeScore} onClose={() => setFixes((n) => n + 1)} onFinish={finishNow} canFinish={phase !== 'final'}
					warning={phase === 'results' ? 'The points on this screen will be added first.' : phase === 'gifts' ? 'These presents have not been added yet. Open them first to keep the points.' : 'Any points not yet added in this round will be lost.'} />
			)}

			{/* ---------- student picker (his scratch card tool) ---------- */}
			{showScratch && (
				<div className="overlay" style={{ zIndex: 60 }}>
					<div style={{ width: 'min(92vw, 900px)', display: 'flex', flexDirection: 'column', gap: '1vh' }}>
						<div style={{ display: 'flex', alignItems: 'center' }}><span className="h" style={{ flex: 1 }}>🎟 Student picker</span><button className="btn red sm" onClick={() => {
							try { const s = JSON.parse(localStorage.getItem('studentPickerSettingsV1') || '{}'); if (Array.isArray(s.pool)) setScratch(s.pool.map(Number).filter((n) => !isNaN(n))) } catch (e) {}
							setShowScratch(false)
						}}>✕ Close</button></div>
						<iframe src={bp('/scratch/scratch.html')} title="Student picker" style={{ width: '100%', height: '72vh', border: '.4vh solid var(--gold)', borderRadius: '1.6vh' }} />
					</div>
				</div>
			)}
		</div>
	)
}

// The big finish: last place first, drum roll, then the winners.
function Final ({ teams, confetti, onBack }) {
	const sorted = teams.map((t, i) => ({ ...t, i })).sort((a, b) => b.score - a.score)
	const [shown, setShown] = useState(0) // how many rows revealed (from the bottom)
	const [winner, setWinner] = useState(false)
	useEffect(() => {
		const T = []
		const n = sorted.length
		for (let k = 1; k < n; k++) T.push(setTimeout(() => { setShown(k); sfx.whoosh() }, 900 + (k - 1) * 1300))
		const rollAt = 900 + (n - 1) * 1300
		let stop = () => {}
		T.push(setTimeout(() => { stop = sfx.drumroll(3) }, rollAt))
		T.push(setTimeout(() => { stop(); setShown(n); setWinner(true); sfx.cymbal(); sfx.fanfare(); confetti.current?.fire(260); setTimeout(() => confetti.current?.fire(200), 900) }, rollAt + 3000))
		return () => { T.forEach(clearTimeout); stop() }
	}, [])
	const top = sorted[0]
	const ties = sorted.filter((t) => t.score === top.score)
	const rowH = Math.min(8, 46 / Math.max(1, sorted.length))
	return (
		<div className="layer">
			<div className="stand" style={{ gap: '2vh' }}>
				<div className="final-title t-title a-drop">{winner ? '🏆 The winners! 🏆' : 'And the winner is…'}</div>
				{winner && (
					<div className="winner">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img className="trophy" src={bp('/img/trophy.webp')} alt="" style={{ height: `calc(var(--u) * ${ties.length > 6 ? 6 : ties.length > 3 ? 9 : 15})` }} />
						<div className="wnames" style={{ '--k': ties.length > 6 ? 0.42 : ties.length > 3 ? 0.55 : ties.length > 1 ? 0.75 : 1 }}>{ties.map((t) => <div key={t.i} className="wname t-title" style={{ '--c': t.color }}><span className="tn" style={{ fontSize: t.name.length > 24 ? '.68em' : t.name.length > 16 ? '.82em' : undefined }}>{t.name}</span> · {t.score}</div>)}</div>
					</div>
				)}
				<div className="rows" style={{ height: `${rowH * (sorted.length - (winner ? ties.length : 0))}vh`, width: 'min(80vw, 90vh)' }}>
					{sorted.filter((t) => !winner || t.score !== top.score).map((t, pos, arr) => {
						const fromBottom = sorted.length - 1 - sorted.indexOf(t)
						const vis = fromBottom < shown
						return (
							<div key={t.i} className={`row ${vis ? '' : 'hidden'}`} style={{ '--c': t.color, height: `${rowH - 0.8}vh`, fontSize: `${rowH * 0.42}vh`, transform: vis ? `translateY(${pos * rowH}vh)` : undefined, top: vis ? 0 : `${pos * rowH}vh` }}>
								<span className="pos">{sorted.indexOf(t) + 1}</span><span className="nm">{t.name}</span><span className="sc">{t.score}</span>
							</div>
						)
					})}
				</div>
				{winner && <div className="a-up" style={{ animationDelay: '1.5s', display: 'flex', gap: '2vh' }}><button className="btn ghost" onClick={onBack}>← Back</button></div>}
			</div>
			{winner && <img src={bp('/img/kusudama.webp')} alt="" className="deco a-drop" style={{ top: '4vh', left: '6vw', height: '26vh' }} />}
			{winner && <img src={bp('/img/kusudama.webp')} alt="" className="deco a-drop" style={{ top: '4vh', right: '6vw', height: '26vh', transform: 'scaleX(-1)' }} />}
		</div>
	)
}
