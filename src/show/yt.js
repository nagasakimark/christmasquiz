// Small YouTube IFrame helper for the music rounds (same approach as Listen Up).
// Captions are always switched off – they would give the answer away.

let apiPromise = null
export function loadYT () {
	if (typeof window === 'undefined') return Promise.reject(new Error('no window'))
	if (window.YT && window.YT.Player) return Promise.resolve()
	if (apiPromise) return apiPromise
	apiPromise = new Promise((resolve, reject) => {
		const prev = window.onYouTubeIframeAPIReady
		window.onYouTubeIframeAPIReady = () => { if (prev) prev(); resolve() }
		const s = document.createElement('script')
		s.src = 'https://www.youtube.com/iframe_api'
		s.onerror = () => { apiPromise = null; reject(new Error('Could not load YouTube')) }
		document.head.appendChild(s)
		setTimeout(() => { if (!(window.YT && window.YT.Player)) { apiPromise = null; reject(new Error('Could not load YouTube')) } }, 15000)
	})
	return apiPromise
}

// mount: an element to put the player in. Returns a promise of a controller:
// { time(), playing(), playSegment(from, to, onDone), play(), pause(), seek(s), destroy() }
export async function createPlayer (mount, videoId, { onState, onError } = {}) {
	await loadYT()
	const host = document.createElement('div')
	mount.innerHTML = ''
	mount.appendChild(host)
	let p = null
	let timer = null
	let isPlaying = false
	const killCC = () => { try { ['captions', 'cc'].forEach((m) => p.unloadModule(m)) } catch (e) {} }
	return new Promise((resolve, reject) => {
		let ready = false
		p = new window.YT.Player(host, {
			videoId,
			width: '100%',
			height: '100%',
			host: 'https://www.youtube-nocookie.com',
			playerVars: { controls: 0, disablekb: 1, fs: 0, rel: 0, modestbranding: 1, playsinline: 1, iv_load_policy: 3, cc_load_policy: 0, origin: window.location.origin },
			events: {
				onReady: () => {
					ready = true
					killCC()
					const api = {
						time: () => { try { return p.getCurrentTime() || 0 } catch (e) { return 0 } },
						playing: () => isPlaying,
						play: () => { try { p.playVideo() } catch (e) {} },
						pause: () => { try { p.pauseVideo() } catch (e) {} },
						seek: (s) => { try { p.seekTo(Math.max(0, s), true) } catch (e) {} },
						volume: (v) => { try { p.setVolume(v) } catch (e) {} },
						// Play from `from` and pause by itself at `to`.
						playSegment (from, to, onDone) {
							clearInterval(timer)
							if (from !== null) api.seek(from)
							api.play()
							timer = setInterval(() => {
								if (isPlaying && api.time() >= to) {
									clearInterval(timer); api.pause()
									onDone && onDone()
								}
							}, 60)
						},
						stopSegment () { clearInterval(timer) },
						destroy: () => { clearInterval(timer); try { p.destroy() } catch (e) {} }
					}
					resolve(api)
				},
				onStateChange: (e) => {
					const S = window.YT.PlayerState
					isPlaying = e.data === S.PLAYING
					if (isPlaying) { killCC(); setTimeout(killCC, 600); setTimeout(killCC, 2500) }
					onState && onState(e.data)
				},
				onError: (e) => {
					const msg = e.data === 101 || e.data === 150 ? 'The owner of this video does not allow it to play here.' : 'This video could not be played.'
					if (!ready) reject(new Error(msg)); else onError && onError(msg)
				}
			}
		})
	})
}

export const ytThumb = (id, q = 'hqdefault') => `https://i.ytimg.com/vi/${id}/${q}.jpg`
