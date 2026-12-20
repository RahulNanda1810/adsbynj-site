// Builds the 3D museum into /public/museum: bundles Three.js + the museum code into one minified,
// tree-shaken module and copies the page and textures. Run with `npm run build:museum`.
// The output is committed, so Vercel's normal `next build` serves it without running this.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const out = path.join(here, '..', 'public', 'museum')
const esbuild = process.env.ESBUILD_BIN || 'npx'
const args = [
  path.join(here, 'src', 'main.js'),
  '--bundle', '--format=esm', '--minify', '--target=es2022', '--legal-comments=eof',
  `--alias:three=${path.join(here, 'vendor', 'three.module.js')}`,
  `--alias:@=${path.join(here, '..', 'src')}`,
  `--outfile=${path.join(out, 'main.js')}`,
]

fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(path.join(out, 'img'), { recursive: true })
execFileSync(esbuild, esbuild === 'npx' ? ['--yes', 'esbuild@0.28', ...args] : args, { stdio: 'inherit' })
fs.copyFileSync(path.join(here, 'src', 'index.html'), path.join(out, 'index.html'))
fs.copyFileSync(path.join(here, 'src', 'exhibit.css'), path.join(out, 'exhibit.css'))
for (const f of fs.readdirSync(path.join(here, 'src', 'img'))) fs.copyFileSync(path.join(here, 'src', 'img', f), path.join(out, 'img', f))
fs.copyFileSync(path.join(here, 'vendor', 'LICENSE'), path.join(out, 'THREE-LICENSE.txt'))
console.log('Museum built to public/museum')
