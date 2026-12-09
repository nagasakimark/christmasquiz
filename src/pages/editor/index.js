import Head from 'next/head'
import QuizMaker from '@/components/Editor/SceneIt/QuizMaker'

export default function EditorPage () {
	return (
		<div>
			<Head>
				<title>Quiz Maker</title>
			</Head>
			<QuizMaker />
		</div>
	)
}
