/* eslint-disable no-console */
// Runs after `next export`: lists every file needed to play without internet (out/offline-files.json).
// The "Save for offline" button downloads this list and checks each file against its hash.
const fs = require('fs')
const path = require('path')
const crypto = require('crypto')

const OUT = path.join(__dirname, '..', 'out')
// The old race games are not on the wheel, so they are left out (about 20 MB).
// If one is brought back (src/show/races.js), take it out of this rule.
const leaveOut = (f) => (f.startsWith('race/') && !f.startsWith('race/arcade/')) ||
	/^(404|sw\.js$|offline-files\.json$|robots\.txt$|\.nojekyll$)/.test(f)

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]))
const files = {}
let bytes = 0
for (const full of walk(OUT).sort()) {
	const f = path.relative(OUT, full).split(path.sep).join('/')
	if (leaveOut(f)) continue
	const data = fs.readFileSync(full)
	// pages are opened as "play/", not "play/index.html"
	const key = /^((play|editor)\/)?index\.html$/.test(f) ? f.replace('index.html', '') : f
	files[key] = [crypto.createHash('sha256').update(data).digest('hex'), data.length]
	bytes += data.length
}
for (const need of ['', 'play/', 'race/arcade/index.html']) if (!files[need]) throw new Error(`offline list: "${need}" is missing`)
const version = crypto.createHash('sha256').update(JSON.stringify(files)).digest('hex').slice(0, 16)
fs.writeFileSync(path.join(OUT, 'offline-files.json'), JSON.stringify({ version, bytes, files }))
console.log(`Offline list: ${Object.keys(files).length} files, ${(bytes / 1e6).toFixed(1)} MB`)
