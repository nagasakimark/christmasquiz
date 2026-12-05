// So a refresh doesn't lose the game: the quiz file is kept in IndexedDB, and where the show is up to in localStorage.
const GAME = 'cqGame'

const db = () => new Promise((resolve, reject) => {
	const open = indexedDB.open('christmasquiz', 1)
	open.onupgradeneeded = () => open.result.createObjectStore('files')
	open.onsuccess = () => resolve(open.result)
	open.onerror = () => reject(open.error)
})
const run = async (mode, fn) => {
	const d = await db()
	return new Promise((resolve, reject) => {
		const tx = d.transaction('files', mode)
		const req = fn(tx.objectStore('files'))
		tx.oncomplete = () => { d.close(); resolve(req.result) }
		tx.onerror = tx.onabort = () => { d.close(); reject(tx.error) }
	})
}
export const keepFile = async (file) => { try { await run('readwrite', (s) => s.put(file, 'quiz')) } catch (e) { console.warn('The quiz file could not be kept', e) } }
export const keptFile = async () => { try { return await run('readonly', (s) => s.get('quiz')) } catch (e) { return null } }

export const saveGame = (game) => { try { localStorage.setItem(GAME, JSON.stringify(game)) } catch (e) {} }
export const savedGame = () => { try { return JSON.parse(localStorage.getItem(GAME) || 'null') } catch (e) { return null } }
