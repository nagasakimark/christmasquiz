// Plays the saved copy of the quiz when the internet or GitHub is down.
// It only does anything after "Save for offline" has been pressed (src/helpers/offline.js keeps the files in IndexedDB).
const BASE = new URL('./', self.location).pathname
const WAIT = 3500 // how long a slow or dead connection gets before the saved copy is used

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))

let opening = null
const db = () => {
	if (!opening) {
		opening = new Promise((resolve, reject) => {
			const r = indexedDB.open('christmasquiz-offline', 1)
			r.onupgradeneeded = () => ['meta', 'blobs', 'quizzes'].forEach((s) => r.result.createObjectStore(s))
			r.onsuccess = () => {
				r.result.onversionchange = () => { r.result.close(); opening = null }
				r.result.onclose = () => { opening = null }
				resolve(r.result)
			}
			r.onerror = () => { opening = null; reject(r.error) }
		})
	}
	return opening
}
const get = async (store, key) => {
	const d = await db()
	return new Promise((resolve, reject) => {
		const r = d.transaction(store).objectStore(store).get(key)
		r.onsuccess = () => resolve(r.result)
		r.onerror = () => reject(r.error)
	})
}

async function saved (meta, path, range) {
	const entry = meta.files[path] || (meta.before && meta.before[path])
	const hit = entry && await get('blobs', entry[0])
	if (!hit) return null
	const headers = { 'Content-Type': hit.type, 'Accept-Ranges': 'bytes' }
	// music players ask for pieces of a file
	const m = range && /^bytes=(\d+)-(\d*)$/.exec(range)
	if (m && Number(m[1]) < hit.blob.size) {
		const from = Number(m[1]); const to = m[2] ? Math.min(Number(m[2]), hit.blob.size - 1) : hit.blob.size - 1
		return new Response(hit.blob.slice(from, to + 1), { status: 206, headers: { ...headers, 'Content-Range': `bytes ${from}-${to}/${hit.blob.size}`, 'Content-Length': String(to - from + 1) } })
	}
	return new Response(hit.blob, { headers: { ...headers, 'Content-Length': String(hit.blob.size) } })
}

// the whole file has to arrive in time, not just the start of it
async function fromNet (req) {
	const stop = new AbortController()
	const t = setTimeout(() => stop.abort(), WAIT)
	try {
		const res = await fetch(req, { signal: stop.signal })
		if (res.ok) await res.clone().arrayBuffer()
		return res
	} catch (e) { return null } finally { clearTimeout(t) }
}

async function answer (req, url) {
	let meta = null
	try { meta = await get('meta', 'app') } catch (e) {}
	if (!meta) return fetch(req)
	let path = decodeURIComponent(url.pathname.slice(BASE.length)).replace(/^((play|editor)\/)?index\.html$/, '$1')
	const page = req.mode === 'navigate' && req.destination === 'document'
	if (page && (path === 'play' || path === 'editor')) return Response.redirect(`${BASE}${path}/${url.search}`)
	const copy = () => saved(meta, path, req.headers.get('range')).catch(() => null)
	// Pages always look for a newer version first. Other files do too while a newer version is being saved.
	if (page || meta.stale) {
		const res = await fromNet(req)
		if (res && res.ok) return res
		const c = await copy()
		if (c) return c
		if (res) return res
		if (page) { path = ''; return (await copy()) || Response.error() }
		return fetch(req)
	}
	return (await copy()) || fetch(req)
}

self.addEventListener('fetch', (e) => {
	const url = new URL(e.request.url)
	if (e.request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return
	if (/\/(sw\.js|offline-files\.json)$/.test(url.pathname)) return
	e.respondWith(answer(e.request, url))
})
