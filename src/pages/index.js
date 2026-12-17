import Head from 'next/head'
import Link from 'next/link'
import { useEffect } from 'react'
import { Studio } from '@/show/Studio'
import Offline from '@/show/Offline'
import { sfx } from '@/show/sfx'
import { onlyMovies } from '@/helpers/features'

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
					<div className="small a-up" style={{ animationDelay: '.8s' }}>{onlyMovies ? '🎬 Guess the scene from the movie clips' : '🎬 Movie clips · 🎵 Sing-along lyrics · ❓ Christmas trivia · ⭕ True or False'}</div>
					<Offline />
				</div></div>
			</div>
		</>
	)
}
