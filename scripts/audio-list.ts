import { CALLS } from '../src/content/calls.ts'
import { BLOCKS } from '../src/content/index.ts'
import { audioName, callTexts, spokenTexts } from '../src/speech/audio.ts'

console.log(JSON.stringify(Object.fromEntries([...spokenTexts(BLOCKS), ...callTexts(CALLS)].map(t => [audioName(t), t]))))
