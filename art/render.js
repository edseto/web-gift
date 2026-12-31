import { execFile } from 'node:child_process'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'
import { coupleLeaning, coupleTogether } from './couple.js'
import { babysBreath, blossoms, bouquet } from './flowers.js'
import { city, lamp, sky, stars } from './landscape.js'

const run = promisify(execFile)
const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const output = new URL('../src/assets/art/', import.meta.url).pathname
const scenes = {
  sky, city, lamp, bouquet, blossoms, 'couple-together': coupleTogether, 'couple-leaning': coupleLeaning, 'babys-breath': babysBreath,
}

const render = async ([name, draw]) => {
  const folder = await mkdtemp(join(tmpdir(), 'web-gift-'))
  const markup = draw()
  const [, width, height] = markup.match(/width="(\d+)" height="(\d+)"/)
  await writeFile(join(folder, 'scene.html'), `<style>body{margin:0}svg{display:block}</style>${markup}`)
  await run(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--default-background-color=00000000',
    `--user-data-dir=${join(folder, 'profile')}`, `--window-size=${width},${height}`,
    `--screenshot=${join(folder, 'scene.png')}`, `file://${join(folder, 'scene.html')}`,
  ])
  await run('cwebp', ['-quiet', '-q', '82', '-alpha_q', '90', join(folder, 'scene.png'), '-o', join(output, `${name}.webp`)])
  await rm(folder, { recursive: true, force: true })
}

const only = process.argv.slice(2)
const selected = Object.entries(scenes).filter(([name]) => !only.length || only.includes(name))

await writeFile(join(output, 'stars.svg'), stars())
await Promise.all(selected.map(render))
