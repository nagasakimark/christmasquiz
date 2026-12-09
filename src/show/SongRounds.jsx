import { useEffect, useRef, useState } from 'react'
import { createPlayer } from './yt'
import { createFilePlayer } from './filePlayer'
import Karaoke from './Karaoke'
import { Answers } from './Questions'
import { firstTimes, normWord } from './lyrics'
import { sfx } from './sfx'

// All lyric lines of a song, in video time. Older quiz files only have the question lines.
function songLines (item) {
	if (item.show) return item.show
	const seen = new Map()
	for (const q of item.questions) for (const l of q.lines || []) seen.set(l.t.toFixed(2), l)
	return [...seen.values()].sort((a, b) => a.t - b.t)
}

function useSongPlayer (item, videoUrl) {
	const mount = useRef(null)
	const player = useRef(null)
	const [ready, setReady] = useState(false)
	const [error, setError] = useState('')
	useEffect(() => {
		let dead = false
		const opts = { onError: (m) => !dead && setError(m) }
		const make = videoUrl ? createFilePlayer(mount.current, videoUrl, opts) : createPlayer(mount.current, item.yt, opts)
		make.then((p) => {
			if (dead) { p.destroy(); return }
			player.current = p
			p.volume(100)
			setReady(true)
		}).catch((e) => !dead && setError(e.message))
		return () => { dead = true; player.current?.destroy(); player.current = null }
	}, [])
	const time = () => (player.current ? player.current.time() : 0)
	return { mount, player, ready, error, time }
}

// Lyrics sit over an uploaded video, and underneath a YouTube one.
function Screen ({ song, videoUrl, lines, hidden, hold }) {
	const words = <Karaoke lines={lines} time={song.time} hidden={hidden} hold={hold} />
	return (
		<div className="screen">
			<div className="stage a-zoom">
				<div ref={song.mount} style={{ width: '100%', height: '100%' }} />
				{videoUrl && words}
				{!song.ready && !song.error && <div className="tv-msg">🎵 Getting the song ready…</div>}
				{song.error && <div className="tv-msg">⚠️ {song.error}</div>}
			</div>
			{!videoUrl && <div className="under">{words}</div>}
		</div>
	)
}

function useKeys (handler) {
	useEffect(() => {
		const h = (e) => {
			if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return
			if (e.code === 'Space') e.preventDefault()
			handler(e)
		}
		window.addEventListener('keydown', h)
		return () => window.removeEventListener('keydown', h)
	})
}

// ---------- missing words: the song stops after each line, presents are opened at the end ----------
export function SongRound ({ item, videoUrl, teams, onEnd, startAt, onProgress }) {
	const lines = useRef(songLines(item)).current
	// in song order, so the song only ever moves forwards
	const questions = useRef([...item.questions].sort((a, b) => a.lines[a.target].t - b.lines[b.target].t)).current
	const song = useSongPlayer(item, videoUrl)
	const [n, setN] = useState(startAt?.n || 0)
	const [stage, setStage] = useState('start') // start | playing | paused | asking | revealed
	const [marks, setMarks] = useState({})
	const [gifts, setGifts] = useState(startAt?.gifts || {}) // presents won in this song
	const q = questions[n]
	const target = q.lines[q.target]
	const last = n === questions.length - 1

	// let the whole line be sung out: up to the next line (but not through a long instrumental)
	const stopAt = (question) => {
		const line = question.lines[question.target]
		const after = lines.find((l) => l.t > line.t + 0.05)
		return Math.max(line.e + 0.25, Math.min(after ? after.t - 0.05 : Infinity, line.e + 2))
	}
	const ask = () => { setStage('asking'); sfx.bells() }
	const run = (from, question = q) => { setStage('playing'); song.player.current?.playSegment(from, stopAt(question), ask) }
	const halt = () => { song.player.current?.stopSegment(); song.player.current?.pause() }
	const start = () => run(q.from)
	const pause = () => { halt(); setStage('paused') }
	const resume = () => run(null)
	const hearAgain = () => { song.player.current?.playSegment(Math.max(q.from, target.t - 1.2), stopAt(q)) }
	const reveal = () => { setStage('revealed'); sfx.reveal(); hearAgain() }
	const skipToAnswer = () => { halt(); setStage('asking') }
	const toggle = (i) => { setMarks((m) => ({ ...m, [i]: !m[i] })); sfx.pop() }

	const carryOn = () => {
		const total = teams.map((_, i) => (gifts[i] || 0) + (marks[i] ? 1 : 0))
		setGifts(Object.assign({}, total))
		setMarks({})
		if (last) { halt(); onEnd(total); return }
		setN(n + 1)
		onProgress(n + 1, Object.assign({}, total))
		// no jumping about: the song just carries on from where it is
		run(null, questions[n + 1])
	}

	const main = { start, playing: skipToAnswer, paused: resume, asking: reveal, revealed: carryOn }
	useKeys((e) => {
		if (e.code === 'Space' && song.ready && stage !== 'playing') main[stage]()
		if (stage !== 'revealed') return
		if (e.key >= '0' && e.key <= '9') { const i = e.key === '0' ? 9 : +e.key - 1; if (i < teams.length) toggle(i) }
		if (e.key === '`') setMarks(Object.fromEntries(teams.map((_, i) => [i, !teams.every((__, k) => marks[k])])))
	})

	// wrapped-up words: every missing word not yet revealed, and repeats of the current one
	const secret = new Set(q.blanks.map((i) => normWord(target.words[i][1])))
	const hidden = (line, k) => questions.some((other, j) => {
		if (j < n || (j === n && stage === 'revealed')) return false
		return Math.abs(other.lines[other.target].t - line.t) < 0.05 && other.blanks.includes(k)
	}) || (stage !== 'revealed' && secret.has(normWord(line.words[k][1])))

	const asking = stage === 'asking' || stage === 'revealed'
	return (
		<>
			<div className={`song ${asking ? 'asking' : ''}`}>
				<Screen song={song} videoUrl={videoUrl} lines={lines} hidden={hidden} hold={stage === 'asking' ? target.t : undefined} />
				{asking && <Answers key={n} answers={q.answers} correctAnswer={q.correctAnswer} revealed={stage === 'revealed'} delay={0.1} oneCol />}
			</div>
			<div className="songbar">
				<span className="pill">Word {n + 1} / {questions.length}</span>
				{stage === 'start' && <button className="btn green" disabled={!song.ready} onClick={start}>▶ Play the song</button>}
				{stage === 'playing' && <><button className="btn ghost sm" onClick={pause}>⏸ Pause</button><button className="btn ghost sm" onClick={skipToAnswer}>⏭ Answer now</button></>}
				{stage === 'paused' && <button className="btn green" onClick={resume}>▶ Keep playing</button>}
				{stage === 'asking' && <><button className="btn ghost sm" onClick={hearAgain}>↺ Hear it again</button><button className="btn" onClick={reveal}>✨ Reveal</button></>}
				{stage === 'revealed' && <button className="btn green" onClick={carryOn}>{last ? '🎁 Open the presents!' : '▶ Carry on'}</button>}
				{song.error && <button className="btn ghost sm" onClick={stage === 'revealed' ? carryOn : reveal}>Carry on without sound ▶</button>}
			</div>
			<div className="giftbar">
				{teams.map((t, i) => (
					<button key={i} disabled={stage !== 'revealed'} className={`gteam ${marks[i] ? 'on' : ''}`} style={{ '--c': t.color }} onClick={() => toggle(i)}>
						<kbd>{i === 9 ? 0 : i + 1}</kbd>{t.name.replace(/^Team /, '')}<b>🎁{(gifts[i] || 0) + (marks[i] ? 1 : 0)}</b>
					</button>
				))}
			</div>
		</>
	)
}

// ---------- last one standing: sit down when you hear your word ----------
export function LastOneStanding ({ item, videoUrl, teams, onFinish }) {
	const lines = useRef(item.show || []).current
	const song = useSongPlayer(item, videoUrl)
	const words = useRef((() => {
		const times = firstTimes(lines)
		return item.words.map((w) => times.get(normWord(w))).filter(Boolean).sort((a, b) => a.at - b.at)
	})()).current
	const [stage, setStage] = useState('pick') // pick | playing | paused | over
	const [choice, setChoice] = useState({}) // team -> word key
	const [turn, setTurn] = useState(0)
	const [out, setOut] = useState({}) // team -> points (set when they sit down)
	const [gone, setGone] = useState([]) // words that have been sung and flown away
	const [finale, setFinale] = useState(false) // the final word grows
	const [banner, setBanner] = useState(null) // who has just sat down
	const [shake, setShake] = useState(false)
	const [bigKey, setBigKey] = useState(null) // the winning word, kept once known
	const allPicked = teams.every((_, i) => choice[i])

	const board = useRef([...words].sort((a, b) => a.key.localeCompare(b.key))).current

	const pick = (key) => {
		if (stage !== 'pick') return
		const next = { ...choice, [turn]: key }
		setChoice(next)
		sfx.pop()
		const free = teams.map((_, i) => (turn + 1 + i) % teams.length).find((i) => !next[i])
		if (free !== undefined) setTurn(free)
	}
	const randomRest = () => {
		const next = { ...choice }
		const free = words.map((w) => w.key).filter((k) => !Object.values(next).includes(k)).sort(() => Math.random() - 0.5)
		teams.forEach((_, i) => { if (!next[i]) next[i] = free.shift() || words[Math.floor(Math.random() * words.length)].key })
		setChoice(next)
	}

	// the song is never stopped by the game: it plays on behind the winner and the points
	const play = () => {
		setStage('playing')
		song.player.current?.playSegment(song.time() > 0.5 ? null : 0, Infinity)
	}
	const pause = () => { song.player.current?.stopSegment(); song.player.current?.pause(); setStage('paused') }

	// watch the song: words fly away and teams sit down as they are sung
	useEffect(() => {
		if (stage !== 'playing') return
		const tick = setInterval(() => {
			const now = song.time()
			const sung = words.filter((w) => !gone.includes(w.key) && now >= w.at + 0.15).map((w) => w.key)
			if (!sung.length) return
			const next = { ...out }
			let sat = false
			const sitting = []
			words.filter((w) => sung.includes(w.key)).forEach((w) => {
				const here = teams.map((_, i) => i).filter((i) => choice[i] === w.key && next[i] === undefined)
				if (!here.length) return
				const points = new Set(Object.values(next)).size + 1 // first word out is 1 point, the next 2…
				here.forEach((i) => { next[i] = points; sitting.push(i) })
				sat = true
			})
			setGone((g) => [...g, ...sung])
			if (!sat) return
			setOut(next)
			setShake(true)
			setBanner({ key: Date.now(), teams: sitting })
			if (teams.every((_, i) => next[i] !== undefined)) { setStage('over'); sfx.fanfare() } else sfx.swoosh()
		}, 60)
		return () => clearInterval(tick)
	}, [stage, out, gone])

	// as soon as only one team is still standing (or all those left share a word) the winner is known: make that word big
	const standing = teams.map((_, i) => i).filter((i) => out[i] === undefined)
	const leftWords = new Set(standing.map((i) => choice[i]))
	const winnerKnown = stage !== 'pick' && teams.length > 1 && standing.length > 0 && leftWords.size === 1 && standing.length < teams.length
	useEffect(() => {
		if (!winnerKnown) return
		setBigKey([...leftWords][0])
		setTimeout(() => setFinale(true), 600)
	}, [winnerKnown])
	useEffect(() => {
		if (!shake) return
		const t = setTimeout(() => setShake(false), 520)
		return () => clearTimeout(t)
	}, [shake])
	useEffect(() => {
		if (!banner) return
		const t = setTimeout(() => setBanner(null), 1900)
		return () => clearTimeout(t)
	}, [banner])

	// teams still standing (only if the song failed or ended early) share the top points
	const finish = () => {
		const top = new Set(Object.values(out)).size + 1
		setStage('done')
		onFinish(Object.fromEntries(teams.map((_, i) => [i, out[i] ?? top])))
	}

	useKeys((e) => {
		if (e.code !== 'Space' || !song.ready) return
		if (stage === 'pick' && allPicked) play()
		else if (stage === 'playing') pause()
		else if (stage === 'paused') play()
		else if (stage === 'over') finish()
	})

	const best = Math.max(0, ...Object.values(out))
	const winners = teams.filter((_, i) => out[i] === best)
	const ended = stage === 'over' || stage === 'done'

	return (
		<>
			<div className="song standing">
				<Screen song={song} videoUrl={videoUrl} lines={lines} />
				<div className={`words ${shake ? 'shake' : ''}`}>
					{banner && !finale && <div className="sitbanner" key={banner.key} style={{ '--c': teams[banner.teams[0]].color }}>{banner.teams.map((i) => teams[i].name.replace(/^Team /, '')).join(' & ')} sit{banner.teams.length > 1 ? '' : 's'} down!<small>+{out[banner.teams[0]]} points</small></div>}
					{board.map((w) => {
						const owners = teams.map((_, i) => i).filter((i) => choice[i] === w.key)
						const big = finale && bigKey === w.key
						const away = !big && (gone.includes(w.key) || (finale && bigKey !== w.key))
						return (
							<button key={w.key} className={`word ${owners.length ? 'taken' : ''} ${away ? 'away' : ''} ${big ? 'big' : ''}`} onClick={() => pick(w.key)}>
								<span>{w.text}</span>
								{owners.map((i) => <i key={i} style={{ background: teams[i].color }}>{teams[i].name.replace(/^Team /, '')}</i>)}
							</button>
						)
					})}
				</div>
			</div>
			<div className="songbar">
				{stage === 'pick' && <span className="pill">{allPicked ? 'Everyone stand up!' : `${teams[turn].name}, choose your word`}</span>}
				{stage === 'pick' && !allPicked && <button className="btn ghost sm" onClick={randomRest}>🎲 Choose for the rest</button>}
				{stage === 'pick' && <button className="btn green" disabled={!allPicked || !song.ready} onClick={play}>▶ Play the song</button>}
				{stage === 'playing' && <><span className="pill">Sit down when you hear your word!</span><button className="btn ghost sm" onClick={pause}>⏸ Pause</button></>}
				{stage === 'paused' && <button className="btn green" onClick={play}>▶ Keep playing</button>}
				{ended && <><span className="pill win">🏆 {winners.map((t) => t.name).join(' & ')} {winners.length > 1 ? 'win' : 'wins'}!</span><button className="btn" onClick={finish}>Give the points ▶</button></>}
				{song.error && <button className="btn ghost sm" onClick={finish}>Skip this song ▶</button>}
			</div>
			<div className="giftbar">
				{teams.map((t, i) => {
					const sat = out[i] !== undefined && !(ended && out[i] === best)
					return (
						<button key={i} className={`gteam ${stage === 'pick' && turn === i ? 'on' : ''} ${sat ? 'sat' : ''}`} style={{ '--c': t.color }} onClick={() => stage === 'pick' && setTurn(i)}>
							{t.name.replace(/^Team /, '')}<b>{out[i] !== undefined ? `${sat ? 'Sit! ' : ''}+${out[i]}` : stage === 'pick' ? (choice[i] ? '✓' : '…') : '🧍'}</b>
						</button>
					)
				})}
			</div>
		</>
	)
}
