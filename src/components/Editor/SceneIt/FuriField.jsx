import { useMemo, useState } from 'react'
import { Furi } from '@/show/Questions'
import { furiItems, itemsToText, hasFuri } from '@/show/furi'

// A text box with "add Japanese above a word" built in.
// 🈂 opens a word tray: click a word (click a second word to take a phrase), type the Japanese, press Add.
export default function FuriField ({ value, onChange, placeholder, label, className = '', inline = false }) {
	const [open, setOpen] = useState(false)
	const [sel, setSel] = useState(null) // { a, b } item indexes
	const [jp, setJp] = useState('')
	const items = useMemo(() => furiItems(value), [value])
	const has = hasFuri(value)

	const pick = (i) => {
		if (!sel) { setSel({ a: i, b: i }); setJp(items[i].g || ''); return }
		if (sel.a === sel.b && sel.a === i) { setSel(null); setJp(''); return }
		const a = Math.min(sel.a, i); const b = Math.max(sel.b, i)
		setSel({ a, b }); setJp('')
	}
	const range = sel ? items.slice(sel.a, sel.b + 1) : []
	const existing = sel && sel.a === sel.b && items[sel.a].g
	const apply = (gloss) => {
		if (!sel) return
		const text = range.map((r) => r.t).join('')
		const next = [...items.slice(0, sel.a), { t: text, g: gloss || undefined, word: true }, ...items.slice(sel.b + 1)]
		onChange(itemsToText(next))
		setSel(null); setJp('')
	}
	const strip = () => { onChange(itemsToText(items.map((i) => ({ t: i.t })))); setSel(null) }

	return (
		<div className={`ff ${className}`}>
			<div className="ff-row">
				<input className="ed-input" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={label} />
				<button type="button" className={`ff-btn ${open ? 'on' : ''} ${has ? 'has' : ''}`} onClick={() => { setOpen(!open); setSel(null) }} title="Add Japanese above words" aria-label="Add Japanese above words" aria-expanded={open}>
					<span>あ</span>{!inline && <small>{open ? 'Done' : 'Add Japanese'}</small>}
				</button>
			</div>
			{has && !open && <div className="ff-prev" aria-label="How it will look"><Furi text={value} /></div>}
			{open && (
				<div className="ff-tray">
					{items.some((i) => i.word)
						? <>
							<div className="ff-help">{sel ? 'Type the Japanese below. Click another word to include it too.' : '1. Click the word that is hard (click a second word for a phrase).'}</div>
							<div className="ff-words">
								{items.map((it, i) => it.word
									? <button type="button" key={i} className={`ff-w ${it.g ? 'g' : ''} ${sel && i >= sel.a && i <= sel.b ? 'sel' : ''}`} onClick={() => pick(i)}>{it.g && <small>{it.g}</small>}<span>{it.t}</span></button>
									: <span key={i} className="ff-sp">{it.t.trim() ? it.t : ' '}</span>)}
							</div>
							{sel && (
								<form className="ff-form" onSubmit={(e) => { e.preventDefault(); apply(jp.trim()) }}>
									<label>2. Japanese for “{range.map((r) => r.t).join('').trim()}”</label>
									<input className="ed-input" autoFocus value={jp} onChange={(e) => setJp(e.target.value)} placeholder="例: ともだち / 友だち" lang="ja" />
									<button type="submit" className="q-btn on" disabled={!jp.trim()}>{existing ? 'Update' : '＋ Add'}</button>
									{range.some((r) => r.g) && <button type="button" className="rr-link" onClick={() => apply('')}>Remove Japanese</button>}
								</form>
							)}
							{has && <div className="ff-foot"><span>Preview:</span><div className="ff-prev"><Furi text={value} /></div><button type="button" className="rr-link" onClick={strip}>Remove all Japanese</button></div>}
						</>
						: <div className="ff-help">Type the English first, then add Japanese above its words.</div>}
				</div>
			)}
		</div>
	)
}
