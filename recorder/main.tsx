import '@fontsource-variable/literata/wght.css'
import '@fontsource-variable/onest/wght.css'
import { render } from 'preact'
import '../src/ui/styles.css'
import { Recorder } from './Recorder.tsx'
import './recorder.css'

const response = await fetch('/api/takes')
render(<Recorder recorded={await response.json() as string[]} />, document.getElementById('app')!)
