/** Publishes the site: `npm run deploy`.
 *  The code lives on the `source` branch. GitHub Pages serves `main` as it is,
 *  so `main` only ever holds the built site from dist/. */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const index = path.join(os.tmpdir(), `pages-index-${process.pid}`)
const git = (...args) =>
  execFileSync('git', args, { encoding: 'utf8', env: { ...process.env, GIT_INDEX_FILE: index } }).trim()

if (execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' }).trim()) {
  console.error('Commit your changes first, so the live site matches the code.')
  process.exit(1)
}

// Without this file GitHub Pages runs the site through Jekyll.
fs.writeFileSync('dist/.nojekyll', '')
git('fetch', 'origin', 'main')
git('--work-tree=dist', 'add', '-A', '--force', '.')
const tree = git('write-tree')
fs.rmSync(index, { force: true })

if (tree === git('rev-parse', 'origin/main^{tree}')) {
  console.log('The live site is already up to date.')
} else {
  const commit = git('commit-tree', tree, '-p', 'origin/main', '-m', `Publish ${git('rev-parse', '--short', 'HEAD')}`)
  git('push', 'origin', `${commit}:refs/heads/main`)
  console.log('Published. The live site updates in a minute or two.')
}
git('push', 'origin', 'HEAD:refs/heads/source')
