# 🎄 The Big Christmas Quiz

A Christmas version of Scene It for the classroom TV: movie-clip rounds, sing-along lyric rounds (from Listen Up / Christmas Music) trivia and True or False rounds, with a quiz-show look. After each answer the teacher marks which teams got it right, and those teams race for points.

- **/play** – the show. Open a quiz `.zip` (or try the demo). Choose teams, then play the rounds in your running order or let the class pick presents: types taking turns (movie, music, trivia, True or False), any present, or a shuffled mystery mix.
- **/editor** – make a quiz: add movie clips, songs and trivia rounds, put them in order, write the questions, save one `.zip`.
- Keys in the show: `Space` = next / reveal · `1`–`9`, `0` = mark a team · `` ` `` = all teams.

Songs for music rounds are your own videos, with the lyrics from subtitles inside the video or from a separate subtitle file (.srt .vtt .ass .lrc). The lyrics are shown over the video like a Japanese karaoke machine. In the editor, **✨ Time the words automatically** listens to the song and times every word; **✋ Tap it in** lets you fix a line by hand.

**Offline:** press **💾 Save for offline** (home, /play, or with a quiz open) to keep the game and your quizzes in that browser. If the internet or GitHub goes down, open the same address as usual. The old race games are not included (`scripts/offline-files.js`).

## Credits
- Illustrations: いらすとや (https://www.irasutoya.com/) – used in the painted scenes (snowy town, fireplace, Christmas tree, wreath, stocking, Santa, elves, conveyor belt, toys, snowmen, children) and as icons (clapperboard, music notes, question mark, trophy, kusudama, present, holly, buzzer, sleigh). Non-commercial classroom use.
- Fonts: Luckiest Guy (Apache License 2.0), Fredoka (SIL Open Font License 1.1), M PLUS Rounded 1c (SIL Open Font License 1.1) for the karaoke lyrics and the arcade games' Japanese text.
- Automatic word timing (editor only): wav2vec2-base-960h speech model by Facebook AI (Apache License 2.0), ONNX version by Xenova on Hugging Face, run with ONNX Runtime Web (MIT License). Downloaded once by the editor; never used on the show screen.
- Sound effects are generated in the browser (Web Audio), no sound files.
- Built from nagasakimark/sceneit (race mini-games, editor, student picker).
