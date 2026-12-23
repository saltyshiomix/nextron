import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { pathToFileURL } from 'node:url'

const root = path.join(import.meta.dirname, '..')
const tsx = pathToFileURL(path.join(root, 'node_modules/tsx/dist/loader.mjs'))
const helper = pathToFileURL(
  path.join(root, 'lib/helpers/check-next-config.ts')
)

// The helpers read `process.cwd()` on import, so each case needs its own process
const check = (rendererSrcDir: string | undefined, distDir?: string) => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'nextron-'))
  try {
    const rendererDir = path.join(cwd, rendererSrcDir || 'renderer')
    fs.mkdirSync(rendererDir, { recursive: true })
    fs.writeFileSync(
      path.join(cwd, 'nextron.config.js'),
      `module.exports = ${JSON.stringify({ rendererSrcDir })}`
    )
    fs.writeFileSync(
      path.join(rendererDir, 'next.config.js'),
      `module.exports = ${JSON.stringify({ output: 'export', distDir })}`
    )
    const script = `import(${JSON.stringify(helper.href)}).then((m) => (m.default ?? m).checkNextConfig())`
    const { status, stdout } = spawnSync(
      process.execPath,
      ['--import', tsx.href, '--eval', script],
      {
        cwd,
        encoding: 'utf8',
        env: { ...process.env, NODE_ENV: 'production' },
      }
    )
    return { status, stdout }
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true })
  }
}

const accepted: [string | undefined, string][] = [
  [undefined, '../app'],
  ['renderer', './../app/'],
  ['src/renderer', '../../app'],
  ['./src/renderer/', '../../app'],
]

for (const [rendererSrcDir, distDir] of accepted) {
  test(`accepts ${distDir} for ${rendererSrcDir}`, () => {
    assert.deepEqual(check(rendererSrcDir, distDir), { status: 0, stdout: '' })
  })
}

const rejected: [string | undefined, string | undefined, string][] = [
  [undefined, undefined, '../app'],
  [undefined, '../../app', '../app'],
  ['src/renderer', undefined, '../../app'],
  ['src/renderer', '../app', '../../app'],
]

for (const [rendererSrcDir, distDir, expected] of rejected) {
  test(`rejects ${distDir} for ${rendererSrcDir}`, () => {
    const { status, stdout } = check(rendererSrcDir, distDir)
    assert.equal(status, 1)
    assert.ok(stdout.includes(`set \`distDir\` to \`${expected}\``), stdout)
  })
}
