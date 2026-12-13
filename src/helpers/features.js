// Which kinds of round are switched on in the editor and the show.
// The other kinds (songs 'music', 'trivia', True or False 'tf', Last one standing 'standing') are all still in the code:
// add them back to this list to bring them back. Quizzes saved with them keep those rounds; they just aren't shown.
export const ROUND_KINDS = ['movie']

export const kindOn = (kind) => ROUND_KINDS.includes(kind || 'movie')
export const onlyMovies = ROUND_KINDS.length === 1 && ROUND_KINDS[0] === 'movie'
