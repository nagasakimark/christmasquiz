import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useOffline, saveOffline, removeQuiz, isSaved, installApp } from '@/helpers/offline'
import { getBasePath } from '@/helpers/basePath'

const mb = (n) => `${Math.max(1, Math.round(n / 1e6))} MB`

// One button: saves the game, and the quiz that is open (if there is one), in this browser.
export default function Offline ({ file = null, onPlay }) {
	const s = useOffline()
	const [show, setShow] = useState(false)
	if (s.app === 'checking' || s.app === 'unsupported') return null
	const quizIn = !file || isSaved(file)
	const ready = s.app === 'ready' && quizIn
	const press = () => { setShow(true); if (!ready) saveOffline(quizIn ? [] : [file]) }
	const label = s.busy ? `⏳ Saving… ${Math.round(s.progress * 100)}%` : ready ? (file ? '✅ This quiz is saved offline' : '✅ Saved offline') : s.app === 'ready' ? '💾 Save this quiz offline' : '💾 Save for offline'
	const allSet = s.app === 'ready' && s.quizzes.length > 0 && !s.busy && !s.error
	return (
		<>
			<button className="btn ghost sm" onClick={press}>{label}</button>
			{show && createPortal(
				<div className="overlay tbox offline" role="dialog" aria-label="Play without internet">
					<div className="panel a-zoom">
						<div className="h">💾 Play without internet</div>
						<div className="off-row">
							<span>{s.app === 'ready' ? '✅' : s.busy ? '⏳' : '⬜'}</span>
							<b>The game</b>
							{s.app === 'ready' ? <span className="small">{mb(s.bytes)}</span> : s.busy ? <progress max="1" value={s.progress} aria-label="Saving the game" /> : <span className="small">Not saved yet</span>}
						</div>
						<div className="off-list">
							{s.quizzes.map((q) => (
								<div key={q.name} className="off-row">
									<span>✅</span>
									<span className="off-name"><b>{q.title}</b><span className="small">{q.name} · {mb(q.size)}</span></span>
									{onPlay && <button className="btn green sm" onClick={() => { setShow(false); onPlay(q.file) }}>▶ Play</button>}
									<button className="btn ghost sm" aria-label={`Remove ${q.title}`} onClick={() => removeQuiz(q.name)}>🗑</button>
								</div>
							))}
							{!s.quizzes.length && <div className="off-row"><span>⬜</span><span>No quizzes saved yet. Add your quiz .zip files.</span></div>}
						</div>
						{s.error && <div className="off-bad" role="alert">{s.error}</div>}
						{allSet && <div className="off-ok">Ready. If the internet stops, open this page as usual in this browser:<br /><b>{window.location.host}{getBasePath()}/play/</b></div>}
						<div className="off-btns">
							<label className={`btn sm ${s.quizzes.length ? 'ghost' : 'red'}`} aria-disabled={s.busy}>➕ Add quiz files<input type="file" accept=".zip" multiple hidden disabled={s.busy} onChange={(e) => { const f = [...e.target.files]; e.target.value = ''; if (f.length) saveOffline(f) }} /></label>
							{s.app !== 'ready' && !s.busy && <button className="btn red sm" onClick={() => saveOffline(quizIn ? [] : [file])}>↻ Try again</button>}
							{s.canInstall && s.app === 'ready' && <button className="btn ghost sm" onClick={installApp}>📌 Add an icon to this computer</button>}
							<button className="btn green sm" onClick={() => setShow(false)}>Close</button>
						</div>
					</div>
				</div>, document.querySelector('.show') || document.body
			)}
		</>
	)
}
