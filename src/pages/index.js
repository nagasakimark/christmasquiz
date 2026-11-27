import Head from 'next/head'
import Link from 'next/link'
import { useEffect } from 'react'
import { Studio } from '@/show/Studio'
import { withBasePath as bp } from '@/helpers/basePath'
import { sfx } from '@/show/sfx'

export default function Home () {
	useEffect(() => { document.body.classList.add('in-show'); return () => document.body.classList.remove('in-show') }, [])
	return (
		<>
			<Head><title>The Big Christmas Quiz</title></Head>
			<div className="show">
				<Studio />
				<div className="layer"><div className="center">
					<div className="logo a-drop"><span className="l1 t-title">The Big</span><span className="l2 t-title">Christmas</span><span className="l3 t-title">Quiz</span></div>
					<div className="a-up" style={{ display: 'flex', gap: '3vh', animationDelay: '.5s' }}>
						<Link href="/play" className="btn big red" onClick={() => sfx.bells()}>▶ Play</Link>
						<Link href="/editor" className="btn big green">✏️ Make a quiz</Link>
					</div>
					<div className="small a-up" style={{ animationDelay: '.8s' }}>🎬 Movie clips · 🎵 Sing-along lyrics · ❓ Christmas trivia</div>
				</div></div>
				{/* eslint-disable @next/next/no-img-element */}
				<img src={bp('/img/tree.webp')} alt="" className="deco a-right" style={{ right: '2vw', bottom: 0, height: '62vh', animationDelay: '.3s' }} />
				<img src={bp('/img/present.webp')} alt="" className="deco a-up" style={{ right: '19vw', bottom: '1vh', height: '15vh', animationDelay: '.6s' }} />
				<img src={bp('/img/snowman.webp')} alt="" className="deco a-left" style={{ left: '2vw', bottom: '1vh', height: '38vh', animationDelay: '.4s' }} />
				<img src={bp('/img/reindeer.webp')} alt="" className="deco a-left" style={{ left: '16vw', bottom: '1vh', height: '24vh', animationDelay: '.7s' }} />
				<img src={bp('/img/lights-corner.webp')} alt="" className="deco" style={{ left: 0, top: '3vh', width: '22vh' }} />
				<img src={bp('/img/lights-corner.webp')} alt="" className="deco" style={{ right: 0, top: '3vh', width: '22vh', transform: 'scaleX(-1)' }} />
			</div>
		</>
	)
}
