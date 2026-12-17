// "Save for offline": keeps the whole game, and chosen quizzes, inside this browser.
// public/sw.js serves the saved files when the internet or GitHub is down.
// Files are stored under their hash, so an update only downloads what changed, and the
// saved copy switches to a new version only once every file of it has arrived.
import { useEffect, useSyncExternalStore } from 'react'
import JSZip from 'jszip'
import { withBasePath as bp } from './basePath'
import { normalizeQuiz } from '@/show/model'

// ---------- storage ----------
const open = () => new Promise((resolve, reject) => {
	const r = indexedDB.open('christmasquiz-offline', 1)
	r.onupgradeneeded = () => ['meta', 'blobs', 'quizzes'].forEach((s) => r.result.createObjectStore(s))
	r.onsuccess = () => resolve(r.result)
	r.onerror = () => reject(r.error)
})
const run = async (store, mode, fn) => {
	const d = await open()
	return new Promise((resolve, reject) => {
		const tx = d.transaction(store, mode)
		const req = fn(tx.objectStore(store))
		tx.oncomplete = () => { d.close(); resolve(req?.result) }
		tx.onerror = tx.onabort = () => { d.close(); reject(tx.error || new Error('storage')) }
	})
}
const read = (store, key) => run(store, 'readonly', (s) => s.get(key))
const write = (store, key, value) => run(store, 'readwrite', (s) => s.put(value, key))

// ---------- state shared by every screen ----------
const START = { app: 'checking', progress: 0, bytes: 0, quizzes: [], busy: false, error: '', canInstall: false }
let state = START
const listeners = new Set()
const set = (change) => { state = { ...state, ...change }; listeners.forEach((l) => l()) }
const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l) }

let installPrompt = null
if (typeof window !== 'undefined') {
	window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installPrompt = e; set({ canInstall: true }) })
	window.addEventListener('appinstalled', () => { installPrompt = null; set({ canInstall: false }) })
}
export const installApp = async () => { const p = installPrompt; installPrompt = null; set({ canInstall: false }); await p?.prompt() }

const supported = () => 'serviceWorker' in navigator && 'indexedDB' in window && Boolean(window.crypto?.subtle)
const hashesIn = (files) => [...new Set(Object.values(files).map(([h]) => h))]

// Really look: the service worker is there and every file is in storage.
async function check () {
	if (!supported()) return 'unsupported'
	try {
		const [meta, reg, keys] = await Promise.all([read('meta', 'app'), navigator.serviceWorker.getRegistration(bp('/')), run('blobs', 'readonly', (s) => s.getAllKeys())])
		const have = new Set(keys)
		if (!meta || !reg || !hashesIn(meta.files).every((h) => have.has(h))) return 'none'
		set({ bytes: meta.bytes })
		return 'ready'
	} catch (e) { return 'unsupported' }
}
async function listQuizzes () {
	try { set({ quizzes: (await run('quizzes', 'readonly', (s) => s.getAll())).sort((a, b) => b.at - a.at) }) } catch (e) {}
}

// ---------- the game ----------
async function startWorker () {
	await navigator.serviceWorker.register(bp('/sw.js'), { scope: bp('/') })
	await navigator.serviceWorker.ready
}
async function newestList () {
	const res = await fetch(bp('/offline-files.json'), { cache: 'no-store' })
	if (!res.ok) throw new Error('list')
	return res.json()
}
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
async function download (path, hash) {
	const url = `${bp('/')}${path.split('/').map(encodeURIComponent).join('/')}?v=${hash.slice(0, 12)}`
	for (let go = 0; ; go++) {
		try {
			const res = await fetch(url, { cache: 'no-store' })
			if (!res.ok) throw new Error(`${res.status} ${path}`)
			const data = await res.arrayBuffer()
			// a half-finished file, or a "please log in" page, must never be saved as the real thing
			if (hex(await crypto.subtle.digest('SHA-256', data)) !== hash) throw new Error(`changed ${path}`)
			const type = res.headers.get('content-type') || 'application/octet-stream'
			await write('blobs', hash, { blob: new Blob([data], { type }), type })
			return
		} catch (e) {
			if (go >= 2 || e?.name === 'QuotaExceededError') throw e
			await new Promise((resolve) => setTimeout(resolve, 700 * (go + 1)))
		}
	}
}
async function fetchAll (list) {
	const have = new Set(await run('blobs', 'readonly', (s) => s.getAllKeys()))
	const sizes = new Map(Object.values(list.files))
	let got = [...sizes].reduce((n, [h, size]) => n + (have.has(h) ? size : 0), 0)
	const total = [...sizes.values()].reduce((a, b) => a + b, 0)
	set({ progress: got / total })
	const todo = Object.entries(list.files).filter(([, [h]]) => { if (have.has(h)) return false; have.add(h); return true })
	const worker = async () => {
		while (todo.length) {
			const [path, [hash, size]] = todo.shift()
			try { await download(path, hash) } catch (e) { todo.length = 0; throw e }
			got += size; set({ progress: got / total })
		}
	}
	await Promise.all([1, 2, 3, 4].map(worker))
}
async function saveApp () {
	const list = await newestList()
	const old = await read('meta', 'app')
	// until the new version has arrived, the service worker asks the internet first
	if (old && old.version !== list.version) await write('meta', 'app', { ...old, stale: true })
	await fetchAll(list)
	const before = old && old.version !== list.version ? old.files : old?.before
	await write('meta', 'app', { ...list, before })
	// keep this version and the one before it (a page that is still open may be using it)
	const keep = new Set([...hashesIn(list.files), ...hashesIn(before || {})])
	await run('blobs', 'readwrite', (s) => { const r = s.getAllKeys(); r.onsuccess = () => r.result.forEach((k) => { if (!keep.has(k)) s.delete(k) }); return r })
}

// ---------- quizzes ----------
async function putQuiz (file) {
	let title
	try {
		const json = (await JSZip.loadAsync(file)).file('quiz.json')
		const quiz = normalizeQuiz(JSON.parse(await json.async('string')))
		if (!quiz.items.length) throw new Error('empty')
		title = quiz.title
	} catch (e) { throw new Error('badquiz') }
	await write('quizzes', file.name || title, { name: file.name || title, title, size: file.size, made: file.lastModified || 0, at: Date.now(), file })
	if ((await read('quizzes', file.name || title))?.file.size !== file.size) throw new Error('storage')
}
export const isSaved = (file) => Boolean(file?.size) && state.quizzes.some((q) => q.name === file.name && q.size === file.size && q.made === (file.lastModified || 0))
export const removeQuiz = async (name) => { try { await run('quizzes', 'readwrite', (s) => s.delete(name)) } catch (e) {} await listQuizzes() }

const explain = (e) => {
	console.error(e)
	if (e?.message === 'badquiz') return 'That file is not a quiz with rounds in it. Choose a quiz .zip saved from the editor.'
	if (e?.name === 'QuotaExceededError') return 'There is not enough free space on this computer. Remove a quiz, or free some space, and try again.'
	if (e?.message === 'storage') return 'This browser would not keep the file. Check it is not a private (incognito) window.'
	return 'The download did not finish. Check the internet and press Try again. It carries on from where it stopped.'
}

// The button. Saves the given quiz files, then the game itself.
export async function saveOffline (files = []) {
	if (state.busy) return
	set({ busy: true, error: '', progress: 0 })
	try {
		// ask the browser not to clear this when the disk gets full
		try { await navigator.storage?.persist?.() } catch (e) {}
		for (const f of files) { await putQuiz(f); await listQuizzes() }
		if (state.app !== 'ready') {
			await startWorker()
			await saveApp()
		}
	} catch (e) { set({ error: explain(e) }) }
	set({ busy: false, app: await check() })
}

// Once saved, the copy keeps itself up to date whenever the site is opened with internet.
let looked = false
async function look () {
	if (looked) return
	looked = true
	await listQuizzes()
	const app = await check()
	set({ app })
	if (app !== 'ready' || state.busy) return
	try {
		await startWorker()
		const list = await newestList()
		const meta = await read('meta', 'app')
		if (meta.version !== list.version || meta.stale) { await saveApp(); set({ app: await check() }) }
	} catch (e) { /* no internet: the saved copy is what we play */ }
}

export function useOffline () {
	useEffect(() => { look() }, [])
	return useSyncExternalStore(subscribe, () => state, () => START)
}
