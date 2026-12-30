import { spawn } from 'node:child_process'
import { readFileSync, renameSync } from 'node:fs'
import { join } from 'node:path'
import { prepare } from './clip.ts'
import { readWav, writeWav } from './wav.ts'

/** Makes the game's clip from a full-quality take. Needs ffmpeg. */
export async function makeGameClip(take: string, audioDir: string, name: string) {
  const { samples, rate } = readWav(readFileSync(take))
  const part = join(audioDir, `${name}.part`)
  const args = ['-v', 'error', '-y', '-i', '-', '-af', 'highpass=f=70', '-ac', '1', '-c:a', 'libopus', '-b:a', '24k', '-f', 'webm', part]
  await new Promise<void>((done, fail) => {
    const ffmpeg = spawn('ffmpeg', args, { stdio: ['pipe', 'ignore', 'pipe'] })
    let message = ''
    ffmpeg.stderr.on('data', d => (message += d))
    ffmpeg.on('error', fail)
    ffmpeg.on('close', code => (code === 0 ? done() : fail(new Error(message || `ffmpeg stopped with code ${code}`))))
    ffmpeg.stdin.on('error', () => {}) // The exit code says what went wrong.
    ffmpeg.stdin.end(writeWav(prepare(samples, rate), rate))
  })
  renameSync(part, join(audioDir, `${name}.webm`))
}
