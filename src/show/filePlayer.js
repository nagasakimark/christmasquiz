// Same controller as createPlayer in yt.js, but for an uploaded video file.
export function createFilePlayer (mount, url, { onState, onError } = {}) {
	return new Promise((resolve, reject) => {
		const v = document.createElement('video')
		v.playsInline = true
		v.preload = 'auto'
		v.disablePictureInPicture = true
		mount.innerHTML = ''
		mount.appendChild(v)
		let timer = null
		let ready = false
		const stop = () => clearInterval(timer)
		v.onplaying = () => onState && onState(1)
		v.onerror = () => {
			const msg = 'This video could not be played here. An MP4 (H.264) file works best.'
			if (!ready) reject(new Error(msg)); else onError && onError(msg)
		}
		v.onloadedmetadata = () => {
			if (ready) return
			ready = true
			// never show the file's own subtitles: they would give the answer away
			for (const t of v.textTracks) t.mode = 'disabled'
			const api = {
				time: () => v.currentTime,
				playing: () => !v.paused,
				play: () => v.play().catch(() => {}),
				pause: () => v.pause(),
				seek: (s) => { v.currentTime = Math.max(0, s) },
				volume: (n) => { v.volume = n / 100 },
				playSegment (from, to, onDone) {
					stop()
					if (from !== null) api.seek(from)
					api.play()
					timer = setInterval(() => {
						if (v.currentTime >= to || v.ended) { stop(); v.pause(); onDone && onDone() }
					}, 30)
				},
				stopSegment: stop,
				destroy: () => { stop(); v.onerror = null; v.pause(); v.removeAttribute('src'); v.load(); v.remove() }
			}
			resolve(api)
		}
		v.src = url
	})
}
