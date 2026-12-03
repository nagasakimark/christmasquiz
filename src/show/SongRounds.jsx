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

// ---------- missing words: the song stops at each one, one race at the very end ----------
export function SongRound ({ item, videoUrl, teams, onAward, onEnd }) {
	const lines = useRef(songLines(item)).current
	const song = useSongPlayer(item, videoUrl)
	const [n, setN] = useState(0)
	const [stage, setStage] = useState('start') // start | playing | paused | asking | revealed
	const [marks, setMarks] = useState({})
	const [gifts, setGifts] = useState({}) // presents won in this song
	const q = item.questions[n]
	const value = q.presents || 1
	const last = n === item.questions.length - 1

	const run = (from, to, then) => {
		setStage((s) => (s === 'revealed' ? s : 'playing'))
		song.player.current?.playSegment(from, to, then)
	}
	const ask = () => { setStage('asking'); sfx.bells() }
	const start = () => run(q.from, q.to, ask)
	const pause = () => { song.player.current?.stopSegment(); song.player.current?.pause(); setStage('paused') }
	const resume = () => run(song.time(), q.to, ask)
	const hearAgain = () => { song.player.current?.playSegment(Math.max(q.from, q.lines[q.target].t - 1.2), q.to) }
	const reveal = () => { setStage('revealed'); sfx.reveal(); hearAgain() }
	const skipToAnswer = () => { song.player.current?.stopSegment(); song.player.current?.pause(); setStage('asking') }
	const toggle = (i) => { setMarks((m) => ({ ...m, [i]: !m[i] })); sfx.pop() }

	const carryOn = () => {
		const won = teams.map((_, i) => i).filter((i) => marks[i])
		if (won.length) {
			onAward(won, value)
			setGifts((g) => won.reduce((all, i) => ({ ...all, [i]: (all[i] || 0) + value }), g))
		}
		setMarks({})
		if (last) { song.player.current?.stopSegment(); song.player.current?.pause(); onEnd(); return }
		const next = item.questions[n + 1]
		setN(n + 1)
		setStage('playing')
		// carry on from where the song stopped (or jump back if the next line is earlier)
		const from = next.to > q.to + 0.5 ? q.to - 0.2 : next.from
		song.player.current?.playSegment(from, next.to, () => { setStage('asking'); sfx.bells() })
	}

	const main = { start, playing: skipToAnswer, paused: resume, asking: reveal, revealed: carryOn }
	useKeys((e) => {
		if (e.code === 'Space' && song.ready && stage !== 'playing') main[stage]()
		if (stage !== 'revealed') return
		if (e.key >= '0' && e.key <= '9') { const i = e.key === '0' ? 9 : +e.key - 1; if (i < teams.length) toggle(i) }
		if (e.key === '`') setMarks(Object.fromEntries(teams.map((_, i) => [i, !teams.every((__, k) => marks[k])])))
	})

	// wrapped-up words: every missing word not yet revealed, and repeats of the current one
	const secret = new Set(q.blanks.map((i) => normWord(q.lines[q.target].words[i][1])))
	const hidden = (line, k) => item.questions.some((other, j) => {
		if (j < n || (j === n && stage === 'revealed')) return false
		const target = other.lines[other.target]
		return Math.abs(target.t - line.t) < 0.05 && other.blanks.includes(k)
	}) || (stage !== 'revealed' && secret.has(normWord(line.words[k][1])))

	const asking = stage === 'asking' || stage === 'revealed'
	return (
		<>
			<div className={`song ${asking ? 'asking' : ''}`}>
				<Screen song={song} videoUrl={videoUrl} lines={lines} hidden={hidden} hold={stage === 'asking' ? q.lines[q.target].t : undefined} />
				{asking && <Answers key={n} answers={q.answers} correctAnswer={q.correctAnswer} revealed={stage === 'revealed'} delay={0.1} oneCol />}
			</div>
			<div className="songbar">
				<span className="pill">Word {n + 1} / {item.questions.length} · {'🎁'.repeat(value)}</span>
				{stage === 'start' && <button className="btn green" disabled={!song.ready} onClick={start}>▶ Play the song</button>}
				{stage === 'playing' && <><button className="btn ghost sm" onClick={pause}>⏸ Pause</button><button className="btn ghost sm" onClick={skipToAnswer}>⏭ Answer now</button></>}
				{stage === 'paused' && <button className="btn green" onClick={resume}>▶ Keep playing</button>}
				{stage === 'asking' && <><button className="btn ghost sm" onClick={hearAgain}>↺ Hear it again</button><button className="btn" onClick={reveal}>✨ Reveal</button></>}
				{stage === 'revealed' && <button className="btn green" onClick={carryOn}>{last ? '🏁 To the race!' : '▶ Carry on'}</button>}
				{song.error && <button className="btn ghost sm" onClick={stage === 'revealed' ? carryOn : reveal}>Carry on without sound ▶</button>}
			</div>
			<div className="giftbar">
				{teams.map((t, i) => (
					<button key={i} disabled={stage !== 'revealed'} className={`gteam ${marks[i] ? 'on' : ''}`} style={{ '--c': t.color }} onClick={() => toggle(i)}>
						<kbd>{i === 9 ? 0 : i + 1}</kbd>{t.name.replace(/^Team /, '')}<b>🎁{(gifts[i] || 0) + (marks[i] ? value : 0)}</b>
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
		return item.words.map((w) => times.get(normWord(w))).filter(Boolean).sort((a, b) => a.key.localeCompare(b.key))
	})()).current
	const [stage, setStage] = useState('pick') // pick | playing | paused | over
	const [choice, setChoice] = useState({}) // team -> word key
	const [turn, setTurn] = useState(0)
	const [out, setOut] = useState({}) // team -> points (set when they sit down)
	const share = words.length < teams.length // not enough words to go round
	const allPicked = teams.every((_, i) => choice[i])
	const alive = teams.map((_, i) => i).filter((i) => out[i] === undefined)

	const pick = (key) => {
		if (stage !== 'pick') return
		const taken = !share && Object.entries(choice).some(([i, k]) => k === key && +i !== turn)
		if (taken) return
		const next = { ...choice, [turn]: key }
		setChoice(next)
		sfx.pop()
		const free = teams.map((_, i) => (turn + 1 + i) % teams.length).find((i) => !next[i])
		if (free !== undefined) setTurn(free)
	}
	const randomRest = () => {
		const next = { ...choice }
		const free = words.map((w) => w.key).filter((k) => !Object.values(next).includes(k)).sort(() => Math.random() - 0.5)
		teams.forEach((_, i) => { if (!next[i]) next[i] = free.shift() || words[i % words.length].key })
		setChoice(next)
	}

	const play = () => {
		const end = Math.max(...Object.values(choice).map((k) => words.find((w) => w.key === k).at)) + 2
		setStage('playing')
		song.player.current?.playSegment(song.time() > 0.5 ? song.time() : 0, end, () => setStage('over'))
	}
	const pause = () => { song.player.current?.stopSegment(); song.player.current?.pause(); setStage('paused') }

	// watch the song: sit teams down as their words arrive
	useEffect(() => {
		if (stage !== 'playing') return
		const tick = setInterval(() => {
			const now = song.time()
			const heard = alive.filter((i) => now >= words.find((w) => w.key === choice[i]).at + 0.15)
			if (!heard.length) return
			const place = teams.length - alive.length + 1 // first to sit gets 1 point
			const next = { ...out }
			heard.forEach((i) => { next[i] = place })
			const left = alive.filter((i) => !heard.includes(i))
			// the last team on its feet wins straight away
			if (left.length === 1) next[left[0]] = teams.length
			setOut(next)
			sfx.swoosh()
			if (left.length <= 1) { clearInterval(tick); setStage('over'); sfx.fanfare() }
		}, 60)
		return () => clearInterval(tick)
	}, [stage, out])

	// a song that ends (or fails) with several teams still standing: they all take the top points
	const finish = () => {
		song.player.current?.stopSegment()
		song.player.current?.pause()
		onFinish(Object.fromEntries(teams.map((_, i) => [i, out[i] ?? teams.length])))
	}

	useKeys((e) => {
		if (e.code !== 'Space' || !song.ready) return
		if (stage === 'pick' && allPicked) play()
		else if (stage === 'playing') pause()
		else if (stage === 'paused') play()
		else if (stage === 'over') finish()
	})

	const best = Math.max(0, ...Object.values(out))
	const winners = teams.filter((_, i) => out[i] === best || (stage === 'over' && out[i] === undefined))

	return (
		<>
			<div className="song standing">
				<Screen song={song} videoUrl={videoUrl} lines={lines} />
				<div className="words">
					{words.map((w) => {
						const owners = teams.map((_, i) => i).filter((i) => choice[i] === w.key)
						const sat = owners.length && owners.every((i) => out[i] !== undefined && !(stage === 'over' && out[i] === teams.length))
						return (
							<button key={w.key} className={`word ${owners.length ? 'taken' : ''} ${sat ? 'sat' : ''}`} onClick={() => pick(w.key)}>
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
				{stage === 'over' && <><span className="pill win">🏆 {winners.map((t) => t.name).join(' & ')} {winners.length > 1 ? 'win' : 'wins'}!</span><button className="btn" onClick={finish}>Give the points ▶</button></>}
				{song.error && <button className="btn ghost sm" onClick={finish}>Skip this song ▶</button>}
			</div>
			<div className="giftbar">
				{teams.map((t, i) => {
					const sat = out[i] !== undefined && !(stage === 'over' && out[i] === best)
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
