// How to play, in easy Japanese: shown the first time each kind of round comes up.
// [漢字|よみ] is drawn with furigana.
const RULES = {
	movie: { title: 'えいが クイズ', steps: ['えいがを よく [見|み]よう。', 'もんだいの こたえを チームで えらぼう。', 'せいかいが 1チームなら 3ポイント。2チーム いじょうなら レース！'] },
	music: { title: 'ことば あてクイズ', steps: ['うたを よく [聞|き]こう。', 'かくれた ことばを チームで えらぼう。', 'せいかい 1つで プレゼント 1こ。さいごに あけると 1～3ポイント！'] },
	standing: { title: 'さいごまで [立|た]てるかな？', steps: ['チームで ことばを 1つ えらんで、みんな [立|た]とう。', 'うたで じぶんの ことばが [聞|き]こえたら すわろう。', 'ながく [立|た]っていた チームほど ポイントが [多|おお]いよ！'] },
	tf: { title: '○×クイズ', steps: ['ぶんを よく [読|よ]もう。', 'ほんとうなら True、ちがうなら False を えらぼう。', 'せいかいが 1チームなら 3ポイント。2チーム いじょうなら レース！'] },
	trivia: { title: 'クイズ', steps: ['もんだいを よく [読|よ]もう。', 'こたえを チームで 1つ えらぼう。', 'せいかいが 1チームなら 3ポイント。2チーム いじょうなら レース！'] }
}

function Kana ({ text }) {
	return <>{text.split(/(\[[^\]]+\])/).map((part, i) => {
		const m = part.match(/^\[(.+)\|(.+)\]$/)
		return m ? <ruby key={i}>{m[1]}<rt>{m[2]}</rt></ruby> : part
	})}</>
}

export default function Rules ({ kind, onNext }) {
	const rule = RULES[kind]
	return (
		<div className="rules" lang="ja">
			<div className="panel rules-card a-zoom">
				<div className="rules-title"><small>あそびかた</small><Kana text={rule.title} /></div>
				<ol>{rule.steps.map((s, i) => <li key={i} className="a-left" style={{ animationDelay: `${0.25 + i * 0.2}s` }}><b>{i + 1}</b><span><Kana text={s} /></span></li>)}</ol>
				<button className="btn big green" onClick={onNext}>スタート ▶</button>
			</div>
		</div>
	)
}
