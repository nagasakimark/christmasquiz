import { shapesOf, newShape, rectPoly } from '@/show/Present'
import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { withBasePath as bp } from '@/helpers/basePath'
import FramePicker from './FramePicker'
import CoverShapeEditor from './CoverShapeEditor'
import RoundShell from './RoundShell'
import FuriField from './FuriField'
import ThemePicker from '@/themes/ThemePicker'
import { useTheme } from '@/themes/useTheme'
import { isTheme } from '@/themes/themes'
import { MusicCard, MusicQuestions, SongPicker } from './MusicEditor'
import { kindOn, onlyMovies } from '@/helpers/features'
import {
	MAX_MOVIES, newMovie, newQuestion, newTrivia, newTf, toStanding, newTfQuestion, titleFromFilename, formatBytes, grabFrame,
	loadQuizForEditing, validate, buildQuizZip, saveDraft, loadDraft, clearDraft
} from './model'

// ---------- small building blocks ----------
const TONES = {
	primary: 'bg-th-primary before:bg-th-primaryd',
	ok: 'bg-th-ok before:bg-th-okd',
	accent: 'bg-th-accent before:bg-th-accentd',
	bad: 'bg-th-bad before:bg-th-badd',
	soft: 'bg-white border-2 border-th-primary/20 before:bg-th-paneld'
}

function Btn ({ tone = 'primary', className = '', ...p }) {
	return <button type="button" {...p} className={`btn-primary ${TONES[tone]} ${tone === 'soft' ? 'soft-tone' : ''} px-5 py-2 font-bold text-base ${className}`} />
}

const card = 'ed-card'
const input = 'ed-input'
const label = 'ed-label'
const hint = 'text-xs text-white/60 mt-1'

function useObjectUrl (file) {
	const [url, setUrl] = useState(null)
	useEffect(() => {
		if (!file) { setUrl(null); return }
		const u = URL.createObjectURL(file)
		setUrl(u)
		return () => URL.revokeObjectURL(u)
	}, [file])
	return url
}

function Thumb ({ file, className = '' }) {
	const url = useObjectUrl(file)
	// eslint-disable-next-line @next/next/no-img-element
	return url ? <img src={url} alt="" className={`object-cover ${className}`} /> : <div className={`grid place-items-center bg-black/30 text-white/40 text-xs ${className}`}>none</div>
}

const STEPS = ['Start', 'Rounds', 'Questions', 'Check & Save']

function Stepper ({ step, setStep, canGo, counts, visited }) {
	return (
		<ol className="ed-steps">
			{STEPS.map((s, i) => {
				const on = i === step
				const bad = counts[i] || 0
				const done = !on && visited.has(i) && i < 3 && !bad && i < step
				return (
					<li key={s} className="flex items-center">
						{i > 0 && <span className="ed-bar" />}
						<button type="button" disabled={!canGo(i)} onClick={() => setStep(i)} className={`ed-step ${on ? 'on' : ''} ${done ? 'done' : ''}`} aria-current={on ? 'step' : undefined}>
							<span className="n">{done ? '✓' : i + 1}</span>
							<span className="t">{s}</span>
							{bad > 0 && <span className="bad" title={`${bad} to fix`}>{bad}</span>}
						</button>
					</li>
				)
			})}
		</ol>
	)
}

function StepGuide ({ n, title, steps, children }) {
	return (
		<div className="ed-guide">
			<div className="g-badge"><small>STEP</small><b>{n}</b><small>OF 4</small></div>
			<div className="g-text">
				<h1 className="ed-title">{title}</h1>
				{children && <p>{children}</p>}
				<ol>{steps.map((t, i) => <li key={i}><span>{i + 1}</span>{t}</li>)}</ol>
			</div>
		</div>
	)
}

// ---------- step 1: start ----------
function StepStart ({ title, setTitle, theme, setTheme, draft, onResume, onOpen, onNew, busy }) {
	return (
		<div className="grid gap-5">
			<StepGuide n={1} title="Let's make a quiz!" steps={['Name your quiz', 'Add rounds', 'Write questions', 'Save the file']}>{onlyMovies ? 'Each round is a movie clip. Students answer questions about a picture from the clip, with presents hiding the answer.' : 'You can mix movie clips, songs, trivia and True or False rounds.'} Start a new quiz below, or open one you saved before.</StepGuide>
			<div className={card}>
				<label className={label} htmlFor="quiz-title">Quiz name</label>
				<input id="quiz-title" className={input} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. The Big Christmas Quiz 2026" />
				<details className="mt-4">
					<summary className="cursor-pointer font-semibold text-th-soft select-none">🎨 Colour scheme for the show (optional)</summary>
					<div className="mt-3">
						<ThemePicker value={theme} onChange={setTheme} label="Quiz theme" />
					</div>
				</details>
			</div>

			<div className="grid sm:grid-cols-3 gap-4 ed-list">
				<button type="button" onClick={onNew} className={`${card} ed-tile text-left`}>
					<div className="ic">✨</div>
					<div className="font-bold text-xl">Start a new quiz</div>
					<div className="text-white/60">Begin with an empty quiz</div>
				</button>
				<label className={`${card} ed-tile text-left ${busy ? 'opacity-50 pointer-events-none' : ''}`}>
					<div className="ic">📂</div>
					<div className="font-bold text-xl">{busy ? 'Opening…' : 'Open a saved quiz'}</div>
					<div className="text-white/60">Choose a .zip you saved before</div>
					<input type="file" accept=".zip" className="hidden" onChange={onOpen} />
				</label>
				<button type="button" disabled={!draft} onClick={onResume} className={`${card} ed-tile text-left ${draft ? '' : 'opacity-45 pointer-events-none'}`}>
					<div className="ic">↩️</div>
					<div className="font-bold text-xl">Continue where I left off</div>
					<div className="text-white/60">
						{draft ? `${draft.title || 'Untitled quiz'} · ${draft.movies.filter((m) => kindOn(m.kind)).length} round${draft.movies.filter((m) => kindOn(m.kind)).length === 1 ? '' : 's'} · saved ${new Date(draft.savedAt).toLocaleString()}` : 'No automatic draft yet'}
					</div>
				</button>
			</div>
		</div>
	)
}

// ---------- step 2: movies ----------
function MovieCard ({ m, i, count, problems, patch, remove, move, drag }) {
	const posterInput = useRef(null)
	const coverInput = useRef(null)
	const videoInput = useRef(null)
	const q = m.questions.length
	return (
		<RoundShell
			kind="movie" i={i} count={count} move={move} drag={drag}
			remove={() => window.confirm(`Delete "${m.title || 'this movie'}" and its questions?`) && remove()}
			status={problems.map((p) => p.text)}
			chips={<span className="rr-chip info">{q} question{q === 1 ? '' : 's'}</span>}
			title={<input className={input} value={m.title} onChange={(e) => patch({ title: e.target.value })} placeholder="Movie title, e.g. Frozen (アナと雪の女王)" aria-label="Movie title" />}
		>
			<div className="rr-thumb">
				<div className="pic">{m.poster ? <Thumb file={m.poster} /> : 'No poster yet'}</div>
				<button type="button" className="rr-link" onClick={() => posterInput.current.click()}>🖼 Change poster</button>
				<FramePicker video={m.video} label="🎞 Poster from a video frame" onPick={(f) => patch({ poster: f })} />
				<input ref={posterInput} type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files[0] && patch({ poster: e.target.files[0] })} />
			</div>
			<div className="rr-fields">
				<div className="rr-row">
					<span className="font-semibold">🎬 {m.video ? `${m.video.name} · ${formatBytes(m.video.size)}` : 'No video clip yet'}</span>
					<button type="button" className="rr-link" onClick={() => videoInput.current.click()}>{m.video ? 'Replace clip' : '＋ Add clip'}</button>
					<input ref={videoInput} type="file" accept="video/*" className="hidden" onChange={async (e) => {
						const f = e.target.files[0]
						if (!f) return
						patch({ video: f })
						if (!m.poster) patch({ poster: await grabFrame(f) })
					}} />
				</div>
				<div className="rr-row">
					<span className="font-semibold">Before the reveal, show:</span>
					<span className="rr-seg">
						<label><input type="radio" checked={m.coveredImageBlurred} onChange={() => patch({ coveredImageBlurred: true })} />Blurred poster</label>
						<label><input type="radio" checked={!m.coveredImageBlurred} onChange={() => patch({ coveredImageBlurred: false })} />My own picture</label>
					</span>
					{!m.coveredImageBlurred && (
						<>
							<button type="button" className="rr-link" onClick={() => coverInput.current.click()}>{m.coveredImage ? m.coveredImage.name : 'Choose picture'}</button>
							<input ref={coverInput} type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files[0] && patch({ coveredImage: e.target.files[0] })} />
						</>
					)}
				</div>
				<p className="rr-note">Tip: in the next step, use the あ button to put Japanese above hard words.</p>
			</div>
		</RoundShell>
	)
}

function TriviaCard ({ m, i, count, patch, move, remove, drag }) {
	const tf = m.kind === 'tf'
	const name = tf ? 'True or False' : 'trivia'
	const q = m.questions.length
	return (
		<RoundShell
			kind={tf ? 'tf' : 'trivia'} i={i} count={count} move={move} drag={drag}
			remove={() => window.confirm(`Delete the ${name} round "${m.title || 'untitled'}"?`) && remove()}
			status={m.title ? [] : ['Give this round a topic']}
			chips={<span className="rr-chip info">{q} question{q === 1 ? '' : 's'}</span>}
			title={<input className={input} value={m.title} onChange={(e) => patch({ title: e.target.value })} placeholder="Topic, e.g. Christmas Around the World" aria-label="Round topic" />}
		>
			<p className="rr-note">{tf ? 'Write sentences that are true or false, with an optional picture, in the next step.' : 'Questions with 4 answers and an optional picture. Write them in the next step.'}</p>
		</RoundShell>
	)
}

function StepMovies ({ movies, issues, addFiles, addBlank, addTrivia, addTf, pickStanding, pickSong, patchMovie, removeMovie, moveMovie, reorder, preparing }) {
	const [over, setOver] = useState(false)
	const [dnd, setDnd] = useState({ armed: null, from: null, over: null })
	const drag = {
		...dnd,
		arm: (i) => setDnd((d) => ({ ...d, armed: i })),
		start: (i) => setDnd({ armed: i, from: i, over: null }),
		hover: (i) => setDnd((d) => (d.over === i ? d : { ...d, over: i })),
		end: () => setDnd({ armed: null, from: null, over: null }),
		drop: (i) => { if (dnd.from !== null && dnd.from !== i) reorder(dnd.from, i); setDnd({ armed: null, from: null, over: null }) }
	}
	const pick = useRef(null)
	const full = movies.length >= MAX_MOVIES
	const tile = `${card} ed-tile text-left ${full ? 'opacity-50 pointer-events-none' : ''}`
	return (
		<div className="grid gap-4">
			<StepGuide n={2} title="Add your rounds" steps={onlyMovies ? ['Add your movie clips', 'Check each movie\'s name', 'Drag ⋮⋮ to put rounds in order'] : ['Click a round type to add it', 'Give it a name', 'Drag ⋮⋮ to put rounds in order']}>{onlyMovies ? 'One movie clip is one round. You write the questions in the next step.' : 'A round is one movie clip, one song, or one set of questions. You write the questions in the next step.'}</StepGuide>
			<div className={`grid gap-4 ${onlyMovies ? '' : 'sm:grid-cols-3'}`}>
				<div
					onDragOver={(e) => { e.preventDefault(); setOver(true) }}
					onDragLeave={() => setOver(false)}
					onDrop={(e) => { e.preventDefault(); setOver(false); addFiles(e.dataTransfer.files) }}
					onClick={() => !full && pick.current.click()}
					style={{ '--k': '#d62839' }} className={`${tile} border-dashed ${over ? 'border-th-accent bg-th-accent/10' : ''}`}
				>
					<div className="ic">🎬</div>
					<div className="font-bold text-lg">Movie clips</div>
					<div className="text-sm text-white/60">{preparing ? 'Getting posters ready…' : 'Drop video clips here or click. One clip = one round.'}</div>
					<input ref={pick} type="file" accept="video/*" multiple className="hidden" onChange={(e) => { addFiles(e.target.files); e.target.value = '' }} />
				</div>
				{kindOn('music') && <button type="button" onClick={pickSong} className={tile} style={{ '--k': '#1fa463' }}>
					<div className="ic">🎵</div>
					<div className="font-bold text-lg">A song</div>
					<div className="text-sm text-white/60">Upload a video with subtitles. Karaoke lyrics, students fill in missing words.</div>
				</button>}
				{kindOn('trivia') && <button type="button" onClick={addTrivia} className={tile} style={{ '--k': '#2b6fd6' }}>
					<div className="ic">❓</div>
					<div className="font-bold text-lg">Trivia round</div>
					<div className="text-sm text-white/60">Quiz questions on a topic, with optional pictures.</div>
				</button>}
				{kindOn('tf') && <button type="button" onClick={addTf} className={tile} style={{ '--k': '#8a3fb0' }}>
					<div className="ic">⭕</div>
					<div className="font-bold text-lg">True or False</div>
					<div className="text-sm text-white/60">Students decide if each sentence is true or false.</div>
				</button>}
				{kindOn('standing') && <button type="button" onClick={pickStanding} className={tile} style={{ '--k': '#0e8a8a' }}>
					<div className="ic">🧍</div>
					<div className="font-bold text-lg">Last one standing</div>
					<div className="text-sm text-white/60">Teams sit down when their word is sung. Last team standing wins.</div>
				</button>}
			</div>
			{full && <p className="font-bold">Maximum {MAX_MOVIES} rounds.</p>}

			{movies.length === 0 && <div className={`${card} ed-empty`}><div className="big">🎁</div><div className="font-semibold text-lg">No rounds yet</div><div>{onlyMovies ? 'Add a movie clip above to get started.' : 'Pick a round type above to get started.'}</div></div>}
			{movies.length > 0 && <h2 className="ed-title text-2xl text-th-primary -mb-1">Your running order</h2>}
			{movies.map((m, i) => {
				const problems = issues.filter((x) => x.level === 'error' && x.movie === i && x.question === null && !x.text.startsWith('Needs at least one question'))
				const common = { m, i, count: movies.length, drag, remove: () => removeMovie(i), move: (d) => moveMovie(i, d) }
				if (m.kind === 'trivia' || m.kind === 'tf') return <TriviaCard key={m.id} {...common} patch={(p) => patchMovie(i, p)} />
				if (m.kind === 'music' || m.kind === 'standing') return <MusicCard key={m.id} {...common} problems={issues.filter((x) => x.level === 'error' && x.movie === i)} onChangeSong={() => pickSong(i)} />
				return <MovieCard key={m.id} {...common} problems={problems} patch={(p) => patchMovie(i, p)} />
			})}
			{movies.some((m) => m.kind === 'movie') && !full && <div><Btn tone="soft" onClick={addBlank}>+ Add a movie without a clip</Btn></div>}
		</div>
	)
}

// ---------- step 3: questions ----------
// A movie question: a frame from the clip (step 1), with presents covering the answer (step 2).
// This is the normal way to make a question, so both steps are always open.
const firstPresent = () => [newShape(rectPoly(30, 25, 40, 40))]
function MovieFrame ({ q, movie, shapes, patch }) {
	const [picking, setPicking] = useState(!q.image)
	const picInput = useRef(null)
	const use = (f) => { patch({ image: f, coverShapes: shapes.length ? shapes : firstPresent(), coverShape: null }); setPicking(false) }
	return (
		<div className="q-pic q-frame">
			<div className="q-stepline"><span className="n">1</span><span><b>🎞 Choose a frame from the clip</b><small>{movie.video ? 'Play the clip or step through it, then press “Use this frame”. Students will see this picture.' : 'This movie has no clip yet, so upload a picture instead (or add the clip on the Rounds page).'}</small></span></div>
			{q.image && !picking && (
				<div className="q-pic-body">
					<div className="q-pic-thumb"><Thumb file={q.image} className="w-full h-full" /></div>
					<div className="q-pic-actions">
						{movie.video && <button type="button" className="q-btn" onClick={() => setPicking(true)}>🎞 Choose a different frame</button>}
						<button type="button" className="q-btn" onClick={() => picInput.current.click()}>⬆ Use my own picture</button>
					</div>
				</div>
			)}
			{(picking || !q.image) && (movie.video
				? <FramePicker video={movie.video} inline onPick={use} onCancel={q.image ? () => setPicking(false) : null} />
				: <div className="q-pic-actions"><button type="button" className="q-btn on" onClick={() => picInput.current.click()}>⬆ Upload a picture</button></div>)}
			<input ref={picInput} type="file" accept="image/*" className="hidden" onChange={(e) => { if (e.target.files[0]) use(e.target.files[0]); e.target.value = '' }} />
			<div className={`q-stepline sep ${q.image ? '' : 'dim'}`}><span className="n">2</span><span><b>🎁 Hide the answer with presents</b><small>Put presents over the part of the picture that gives the answer away. They open when you reveal the answer.</small></span></div>
			{q.image
				? <CoverShapeEditor imageFile={q.image} shapes={shapes} onChange={(sh) => patch({ coverShapes: sh, coverShape: null })} />
				: <p className="q-wait">Choose a frame first, then put presents on it here.</p>}
		</div>
	)
}

function QuestionCard ({ q, j, movie, patch, remove, duplicate }) {
	const [showPic, setShowPic] = useState(!!q.image)
	const [hide, setHide] = useState(() => (q.coverShapes || shapesOf(q)).length > 0)
	const shapes = q.coverShapes || shapesOf(q)
	const picInput = useRef(null)
	const setAnswer = (k, v) => patch({ answers: q.answers.map((a, n) => (n === k ? v : a)) })
	return (
		<div className={card}>
			<div className="flex items-center gap-2 mb-3">
				<span className="ed-num bg-th-accent text-th-onaccent">{j + 1}</span><span className="font-semibold">Question {j + 1}</span>
				<span className="flex-1" />
				<button type="button" onClick={duplicate} className="ed-iconbtn" title="Duplicate this question" aria-label="Duplicate question">⧉</button>
				<button type="button" onClick={() => window.confirm('Delete this question?') && remove()} className="ed-iconbtn del" title="Delete this question" aria-label="Delete question">🗑</button>
			</div>

			<label className={label}>{movie.kind === 'tf' ? 'Sentence' : 'Question'}</label>
			<FuriField value={q.question} onChange={(v) => patch({ question: v })} label="Question" placeholder={movie.kind === 'tf' ? 'e.g. Rudolph has a red nose.' : movie.kind === 'trivia' ? 'e.g. Who pulls Santa\'s sleigh?' : 'e.g. What colour is Elsa\'s dress?'} />

			<div className="flex items-baseline justify-between mt-4">
				<label className={label}>Answers</label>
				<span className="text-sm text-white/60">Tick the circle next to the correct answer</span>
			</div>
			<div className="grid sm:grid-cols-2 gap-2">
				{movie.kind === 'tf' && q.answers.map((a, k) => (
					<label key={a} className={`ed-ans font-bold text-lg ${q.correct === k ? 'border-th-okl !bg-th-ok/15' : ''}`}>
						<input type="radio" name={`correct-${q.id}`} checked={q.correct === k} onChange={() => patch({ correct: k })} className="w-5 h-5" />{a}
					</label>
				))}
				{movie.kind !== 'tf' && q.answers.map((a, k) => {
					const right = q.correct === k
					return (
						<div key={k} className={`ed-ans ${right ? 'border-th-okl !bg-th-ok/15' : ''}`}>
							<span className="ed-let" style={{ '--lc': ['#e0283f', '#1fa463', '#2b6fd6', '#f2a516'][k] }}>{'ABCD'[k]}</span>
							<input type="radio" name={`correct-${q.id}`} checked={right} onChange={() => patch({ correct: k })} className="w-5 h-5 shrink-0" aria-label={`Answer ${'ABCD'[k]} is correct`} title="Tick if this is the correct answer" />
							<FuriField inline className="flex-1 min-w-0" value={a} onChange={(v) => setAnswer(k, v)} placeholder={`Answer ${'ABCD'[k]}`} label={`Answer ${'ABCD'[k]}`} />
							{right && <span className="text-xs font-bold text-th-okl shrink-0">✓ CORRECT</span>}
						</div>
					)
				})}
			</div>

			<div className="mt-5">
				{(movie.kind || 'movie') === 'movie' && <MovieFrame q={q} movie={movie} shapes={shapes} patch={patch} />}
				{(movie.kind || 'movie') !== 'movie' && (!showPic
					? <button type="button" onClick={() => setShowPic(true)} className="q-addpic">🖼 Add a picture clue <span>(optional)</span></button>
					: (
						<div className="q-pic">
							<div className="q-pic-head">
								<span className="ed-label !mb-0">🖼 Picture clue</span>
								<span className="flex-1" />
								<button type="button" className="rr-link" onClick={() => { patch({ image: null, coverShapes: [], coverShape: null }); setShowPic(false) }}>Remove picture</button>
							</div>
							<div className="q-pic-body">
								{q.image && <div className="q-pic-thumb"><Thumb file={q.image} className="w-full h-full" /></div>}
								<div className="q-pic-actions">
									<button type="button" className="q-btn" onClick={() => picInput.current.click()}>{q.image ? '🔄 Replace picture' : '⬆ Upload a picture'}</button>
									{movie.video && <FramePicker video={movie.video} label="🎞 Use a frame from the clip" onPick={(f) => patch({ image: f })} />}
									<input ref={picInput} type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files[0] && patch({ image: e.target.files[0] })} />
								</div>
							</div>
							{q.image && (
								<div className="q-cover">
									<label className="q-switch">
										<input type="checkbox" checked={hide} onChange={(e) => { setHide(e.target.checked); patch({ coverShapes: e.target.checked ? (shapes.length ? shapes : firstPresent()) : [], coverShape: null }) }} />
										<span className="track" />
										<span><b>🎁 Hide part of the picture with presents</b><small>Students can&apos;t see the covered part until you reveal the answer.</small></span>
									</label>
									{hide && <CoverShapeEditor imageFile={q.image} shapes={shapes} onChange={(sh) => patch({ coverShapes: sh, coverShape: null })} />}
								</div>
							)}
						</div>
					))}
			</div>
		</div>
	)
}

const KIND_ICON = { movie: '🎬', music: '🎵', trivia: '❓', tf: '⭕', standing: '🧍' }
function StepQuestions ({ movies, active, setActive, issues, addQuestion, patchQuestion, removeQuestion, duplicateQuestion, patchMovie }) {
	const m = movies[active]
	if (!m) return <div className={card}>Add a round first.</div>
	return (
		<div className="grid gap-4">
			<StepGuide n={3} title="Write the questions" steps={['Pick a round below', 'Type the question and answers', 'Tick the correct answer']}>⚠️ next to a round means something is still missing.</StepGuide>
			<div className="flex flex-wrap gap-2">
				{movies.map((mv, i) => {
					const bad = issues.some((x) => x.level === 'error' && x.movie === i && x.question !== null)
					return (
						<button
							key={mv.id}
							type="button"
							onClick={() => setActive(i)}
							className={`ed-pill ${i === active ? 'on' : ''}`}
						>
							{i + 1}. {KIND_ICON[mv.kind || 'movie']} {mv.title || (mv.kind === 'trivia' ? 'Trivia' : mv.kind === 'tf' ? 'True or False' : 'Untitled')} <span className="opacity-70">({mv.kind === 'standing' ? mv.words.length : mv.questions.length})</span>{bad ? ' ⚠️' : ''}
						</button>
					)
				})}
			</div>
			{(m.kind === 'music' || m.kind === 'standing') && <MusicQuestions m={m} issues={issues.filter((x) => x.movie === active && (x.question !== null || m.kind === 'standing'))} patch={(p) => patchMovie(active, p)} />}
			{m.kind !== 'music' && m.kind !== 'standing' && m.questions.length === 0 && <div className={`${card} ed-empty`}><div className="big">✏️</div><div className="font-semibold text-lg">No questions in this round yet</div><div>Add the first one below.</div></div>}
			{m.kind !== 'music' && m.kind !== 'standing' && m.questions.map((q, j) => (
				<QuestionCard
					key={q.id}
					q={q}
					j={j}
					movie={m}
					patch={(p) => patchQuestion(active, j, p)}
					remove={() => removeQuestion(active, j)}
					duplicate={() => duplicateQuestion(active, j)}
				/>
			))}
			{m.kind !== 'music' && m.kind !== 'standing' && <div><Btn tone="ok" onClick={() => addQuestion(active)}>+ Add a question</Btn></div>}
		</div>
	)
}

// ---------- step 4: check & save ----------
function StepSave ({ movies, issues, compress, setCompress, onSave, saving, progress, savedName, goFix }) {
	const errors = issues.filter((x) => x.level === 'error')
	const warns = issues.filter((x) => x.level === 'warn')
	const bytes = movies.reduce((n, m) => n + (m.video ? m.video.size : 0) + (m.poster ? m.poster.size : 0), 0)
	const qCount = movies.reduce((n, m) => n + m.questions.length, 0)
	const KN = { movie: 'Movie', music: 'Music', trivia: 'Trivia', tf: 'True or False', standing: 'Last one standing' }
	const where = (x) => (x.movie === null ? 'Quiz' : `Round ${x.movie + 1} ${KN[movies[x.movie]?.kind || 'movie']}${movies[x.movie] && movies[x.movie].title ? ` (${movies[x.movie].title})` : ''}${x.question !== null ? `, question ${x.question + 1}` : ''}`)
	return (
		<div className="grid gap-4">
			<StepGuide n={4} title="Check & save" steps={['Fix anything marked ⚠', 'Save the quiz file', 'Open it in the show']}>Everything is saved as one file. Your quiz is also kept automatically in this browser as a draft.</StepGuide>
			<div className={card}>
				<h2 className="mb-1">{errors.length ? `${errors.length} thing${errors.length === 1 ? '' : 's'} to fix` : '✅ Your quiz is ready to save'}</h2>
				<p className="text-white/70">{movies.length} round{movies.length === 1 ? '' : 's'} · {qCount} question{qCount === 1 ? '' : 's'}{bytes ? ` · clips total ${formatBytes(bytes)}` : ''}</p>

				{[...errors, ...warns].length > 0 && (
					<ul className="mt-4 grid gap-2">
						{errors.map((x, k) => (
							<li key={`e${k}`} className="flex items-center gap-3 bg-th-bad/20 border-l-4 border-th-bad rounded p-3 text-sm">
								<span className="flex-1"><b>{where(x)}:</b> {x.text}</span>
								<button type="button" className="font-black underline shrink-0" onClick={() => goFix(x)}>Fix</button>
							</li>
						))}
						{warns.map((x, k) => (
							<li key={`w${k}`} className="flex items-center gap-3 bg-th-accent/15 border-l-4 border-th-accent rounded p-3 text-sm">
								<span className="flex-1"><b>{where(x)}:</b> {x.text}</span>
								<button type="button" className="font-black underline shrink-0" onClick={() => goFix(x)}>Look</button>
							</li>
						))}
					</ul>
				)}
			</div>

			<div className={card}>
				<label className="flex items-start gap-3 cursor-pointer">
					<input type="checkbox" className="w-5 h-5 mt-1" checked={compress} onChange={(e) => setCompress(e.target.checked)} />
					<span>
						<b>Make the video files smaller</b>
						<span className="block text-sm text-white/60">Recommended. Keeps full quality on a TV, but the quiz loads much faster on school Wi-Fi. Takes a little while when saving.</span>
					</span>
				</label>
				<div className="mt-5 flex flex-wrap items-center gap-4">
					<Btn tone="ok" disabled={errors.length > 0 || saving} onClick={onSave} className="text-lg px-8 py-3">{saving ? '⏳ Saving…' : '⬇ Save quiz file'}</Btn>
					{saving && <span className="font-bold">{progress}</span>}
					{savedName && !saving && <span className="font-bold text-th-okl">✓ Saved {savedName}. Open it from the game screen.</span>}
				</div>
				{savedName && !saving && <p className="mt-3"><Link href="/play" className="text-th-soft font-black underline">Open the show →</Link></p>}
			</div>
		</div>
	)
}

// ---------- the maker ----------
export default function QuizMaker () {
	const theme = useTheme((s) => s.theme)
	const setTheme = useTheme((s) => s.setTheme)
	const [step, setStep] = useState(0)
	const [title, setTitle] = useState('')
	const [movies, setMovies] = useState([])
	// rounds of a kind that is switched off (see helpers/features): not shown, but saved back unchanged
	const [hidden, setHidden] = useState([])
	const split = (list) => { setMovies(list.filter((m) => kindOn(m.kind))); setHidden(list.filter((m) => !kindOn(m.kind))) }
	const [active, setActive] = useState(0)
	const [draft, setDraft] = useState(null)
	const [opening, setOpening] = useState(false)
	const [preparing, setPreparing] = useState(false)
	const [compress, setCompress] = useState(true)
	const [saving, setSaving] = useState(false)
	const [progress, setProgress] = useState('')
	const [savedName, setSavedName] = useState('')
	const [draftSavedAt, setDraftSavedAt] = useState(null)
	const [songFor, setSongFor] = useState(null) // null | 'new' | round index to change
	const dirty = useRef(false)
	const [visited, setVisited] = useState(() => new Set([0]))
	useEffect(() => { setVisited((v) => (v.has(step) ? v : new Set(v).add(step))) }, [step])
	useEffect(() => { document.body.classList.add('in-editor'); return () => document.body.classList.remove('in-editor') }, [])

	const issues = validate(movies)

	useEffect(() => { loadDraft().then((d) => d && d.movies && setDraft(d)) }, [])

	// Autosave a few seconds after the last change.
	useEffect(() => {
		if (!dirty.current) return
		const t = setTimeout(async () => {
			await saveDraft({ title, theme, movies: [...movies, ...hidden] })
			setDraftSavedAt(Date.now())
		}, 1500)
		return () => clearTimeout(t)
	}, [title, theme, movies, hidden])

	const touch = useCallback((fn) => { dirty.current = true; setSavedName(''); fn() }, [])
	const patchMovie = (i, p) => touch(() => setMovies((ms) => ms.map((m, n) => (n === i ? { ...m, ...p } : m))))
	const patchQuestion = (i, j, p) => touch(() => setMovies((ms) => ms.map((m, n) => (n === i ? { ...m, questions: m.questions.map((q, k) => (k === j ? { ...q, ...p } : q)) } : m))))

	const addFiles = async (fileList) => {
		const vids = [...fileList].filter((f) => f.type.startsWith('video/') || /\.(mp4|mov|m4v|webm)$/i.test(f.name)).slice(0, MAX_MOVIES - movies.length)
		if (!vids.length) return
		const made = vids.map((f) => newMovie({ video: f, title: titleFromFilename(f.name), questions: [newQuestion()] }))
		touch(() => setMovies((ms) => [...ms, ...made]))
		setPreparing(true)
		for (const m of made) {
			const poster = await grabFrame(m.video)
			setMovies((ms) => ms.map((x) => (x.id === m.id ? { ...x, poster } : x)))
		}
		setPreparing(false)
	}

	const openZip = async (e) => {
		const file = e.target.files[0]
		if (!file) return
		setOpening(true)
		try {
			const q = await loadQuizForEditing(file)
			dirty.current = true
			split(q.movies)
			setTitle(q.title)
			if (isTheme(q.theme)) setTheme(q.theme)
			setActive(0)
			setStep(1)
		} catch (err) {
			window.alert(err.message || 'Could not open that file.')
		}
		setOpening(false)
	}

	const resume = () => {
		dirty.current = true
		split(draft.movies)
		setTitle(draft.title || '')
		if (isTheme(draft.theme)) setTheme(draft.theme)
		setStep(1)
	}

	const save = async () => {
		setSaving(true)
		try {
			const blob = await buildQuizZip({ title, theme, movies: [...movies, ...hidden], compress, onProgress: (t, p) => setProgress(`${t} ${Math.round(p * 100)}%`) })
			const slug = (title || 'christmas-quiz').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'christmas-quiz'
			const a = document.createElement('a')
			a.href = URL.createObjectURL(blob)
			a.download = `${slug}.zip`
			a.click()
			setTimeout(() => URL.revokeObjectURL(a.href), 10000)
			setSavedName(`${slug}.zip (${formatBytes(blob.size)})`)
		} catch (err) {
			console.error(err)
			window.alert('Sorry, saving failed. Try again with "Make the video files smaller" turned off.')
		}
		setSaving(false)
	}

	const goFix = (x) => {
		if (x.movie === null) return setStep(1)
		if (x.question === null) return setStep(1)
		setActive(x.movie)
		setStep(2)
	}

	const canGo = (i) => i < 2 || movies.length > 0

	const counts = [0, issues.filter((x) => x.level === 'error' && x.question === null).length, issues.filter((x) => x.level === 'error' && x.question !== null).length, 0]
	const qTotal = movies.reduce((n, m) => n + (m.questions ? m.questions.length : 0), 0)

	return (
		<div className="ed text-th-ink">
			<div className="ed-bg" style={{ '--bg': `url(${bp('/scenes/village.jpg')})` }} />
			<header className="ed-top">
				<div className="ed-top-in">
					<div className="ed-logo ed-title">🎄 Quiz Maker<small>THE BIG CHRISTMAS QUIZ</small></div>
					<Stepper step={step} setStep={setStep} canGo={canGo} counts={counts} visited={visited} />
					{draftSavedAt && <span className="ed-saved">✓ Draft saved</span>}
					<Link href="/" className="ed-home">← Home</Link>
				</div>
			</header>
			<main className="ed-main">
			<div key={step} className="ed-stage">
			{step === 0 && <StepStart title={title} setTitle={(v) => touch(() => setTitle(v))} theme={theme} setTheme={(id) => touch(() => setTheme(id))} draft={draft} onResume={resume} onOpen={openZip} onNew={() => setStep(1)} busy={opening} />}
			{step === 1 && (
				<StepMovies
					movies={movies}
					issues={issues}
					addFiles={addFiles}
					addBlank={() => touch(() => setMovies((ms) => [...ms, newMovie({ questions: [newQuestion()] })]))}
					addTrivia={() => touch(() => setMovies((ms) => [...ms, newTrivia()]))}
					addTf={() => touch(() => setMovies((ms) => [...ms, newTf()]))}
					pickSong={(i) => setSongFor(typeof i === 'number' ? i : 'new')}
					pickStanding={() => setSongFor('standing')}
					patchMovie={patchMovie}
					removeMovie={(i) => touch(() => { setMovies((ms) => ms.filter((_, n) => n !== i)); setActive(0) })}
					reorder={(from, to) => touch(() => setMovies((ms) => { const c = [...ms]; const [x] = c.splice(from, 1); c.splice(to, 0, x); return c }))}
					moveMovie={(i, d) => touch(() => setMovies((ms) => { const c = [...ms]; [c[i], c[i + d]] = [c[i + d], c[i]]; return c }))}
					preparing={preparing}
				/>
			)}
			{step === 2 && (
				<StepQuestions
					movies={movies}
					active={Math.min(active, movies.length - 1)}
					setActive={setActive}
					issues={issues}
					addQuestion={(i) => touch(() => setMovies((ms) => ms.map((m, n) => (n === i ? { ...m, questions: [...m.questions, m.kind === 'tf' ? newTfQuestion() : newQuestion()] } : m))))}
					patchQuestion={patchQuestion}
					removeQuestion={(i, j) => touch(() => setMovies((ms) => ms.map((m, n) => (n === i ? { ...m, questions: m.questions.filter((_, k) => k !== j) } : m))))}
					patchMovie={patchMovie}
					duplicateQuestion={(i, j) => touch(() => setMovies((ms) => ms.map((m, n) => (n === i ? { ...m, questions: m.questions.flatMap((q, k) => (k === j ? [q, { ...q, id: newQuestion().id, answers: [...q.answers] }] : [q])) } : m))))}
				/>
			)}
			{step === 3 && <StepSave movies={movies} issues={issues} compress={compress} setCompress={setCompress} onSave={save} saving={saving} progress={progress} savedName={savedName} goFix={goFix} />}

			</div>
			{songFor !== null && (
				<SongPicker
					onClose={() => setSongFor(null)}
					onPick={(round) => {
						if (songFor === 'new') touch(() => setMovies((ms) => [...ms, round]))
						else if (songFor === 'standing') touch(() => setMovies((ms) => [...ms, toStanding(round)]))
						else if (window.confirm('Use this song instead? The questions for the old song will be removed.')) touch(() => setMovies((ms) => ms.map((m, n) => (n === songFor ? { ...(m.kind === 'standing' ? toStanding(round) : round), id: m.id } : m))))
						setSongFor(null)
					}}
				/>
			)}
			<div className="mt-10 text-center">
				<button type="button" className="text-sm font-semibold text-white/60 underline" onClick={() => window.confirm('Clear the automatic draft saved in this browser?') && clearDraft().then(() => setDraft(null))}>Clear saved draft</button>
			</div>
			</main>
			<footer className="ed-foot">
				<div className="ed-foot-in">
					<Btn tone="soft" className={step === 0 ? 'invisible' : ''} onClick={() => setStep(step - 1)}>← Back</Btn>
					<div className="ed-foot-mid">{movies.length} round{movies.length === 1 ? '' : 's'} · {qTotal} question{qTotal === 1 ? '' : 's'}{issues.some((x) => x.level === 'error') ? ` · ${issues.filter((x) => x.level === 'error').length} to fix` : movies.length ? ' · looking good ✓' : ''}</div>
					{step < 3
						? <Btn tone="primary" disabled={!canGo(step + 1)} onClick={() => setStep(step + 1)}>{step === 2 ? 'Check & save →' : 'Next →'}</Btn>
						: <Btn tone="ok" disabled={issues.some((x) => x.level === 'error') || saving || !movies.length} onClick={save}>{saving ? '⏳ Saving…' : '⬇ Save quiz file'}</Btn>}
				</div>
			</footer>
		</div>
	)
}
