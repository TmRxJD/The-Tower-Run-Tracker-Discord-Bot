import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdirSync, mkdtempSync, readFileSync, renameSync, symlinkSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { URL } from 'node:url'
import process from 'node:process'
import { verifyPlatformArtifacts } from './verify-platform-artifacts.mjs'

const fixtureBase = resolve(process.env.PLATFORM_GUARD_FIXTURES ?? '.platform-guard-fixtures')
mkdirSync(fixtureBase, { recursive: true })
function fixture() {
  const root = mkdtempSync(join(fixtureBase, 'root with spaces-'))
  const pkg = join(root, 'node_modules/@tmrxjd/platform')
  const manifest = JSON.parse(readFileSync(new URL('./platform-artifact-manifest.json', import.meta.url), 'utf8'))
  mkdirSync(join(pkg, 'dist/tools'), { recursive: true })
  writeFileSync(join(pkg, 'package.json'), JSON.stringify({ name: manifest.packageName, version: manifest.version, exports: { './tools': './dist/tools/index.js' } }))
  writeFileSync(join(pkg, 'dist/tools/index.js'), 'throw new Error("Never execute dependency code")')
  for (const file of manifest.files) {
    const bytes = `fixture ${file.path}\n`
    writeFileSync(join(pkg, file.path), bytes)
    file.sha256 = createHash('sha256').update(bytes).digest('hex')
  }
  const manifestPath = join(root, 'manifest.json')
  const save = () => writeFileSync(manifestPath, JSON.stringify(manifest))
  save()
  return { root, pkg, manifest, manifestPath, save }
}
test('accepts all six installed hashes from specified root with spaces without executing code', () => {
  const f = fixture()
  assert.deepEqual(verifyPlatformArtifacts(f.root, f.manifestPath), { packageName: '@tmrxjd/platform', version: '0.2.4', verifiedFiles: 6 })
})
test('rejects mismatched installed version', () => {
  const f = fixture()
  writeFileSync(join(f.pkg, 'package.json'), JSON.stringify({ name: '@tmrxjd/platform', version: '0.2.3', exports: { './tools': './dist/tools/index.js' } }))
  assert.throws(() => verifyPlatformArtifacts(f.root, f.manifestPath), /version mismatch/)
})
for (let i = 0; i < 6; i++) test(`rejects tampered artifact ${i + 1}`, () => {
  const f = fixture()
  writeFileSync(join(f.pkg, f.manifest.files[i].path), 'tampered')
  assert.throws(() => verifyPlatformArtifacts(f.root, f.manifestPath), /hash mismatch/)
})
for (const unsafe of ['../outside.js', '/outside.js', 'C:/outside.js', 'dist\\tools\\tracker-run-coverage.js']) {
  test(`rejects manifest path ${unsafe}`, () => {
    const f = fixture()
    f.manifest.files[0].path = unsafe
    f.save()
    assert.throws(() => verifyPlatformArtifacts(f.root, f.manifestPath))
  })
}
test('rejects duplicate artifacts and malformed hashes', () => {
  const f = fixture()
  f.manifest.files[1] = f.manifest.files[0]
  f.save()
  assert.throws(() => verifyPlatformArtifacts(f.root, f.manifestPath), /distinct/)
  f.manifest.files[0].sha256 = 'bad'
  f.save()
  assert.throws(() => verifyPlatformArtifacts(f.root, f.manifestPath))
})
test('rejects a matching runner checkout when requested production root is missing its package', () => {
  const f = fixture()
  const other = join(f.root, 'production')
  mkdirSync(other)
  assert.throws(() => verifyPlatformArtifacts(other, f.manifestPath), /ENOENT/)
})
test('rejects artifact directory junction escape even when escaped bytes match expected hash', () => {
  const f = fixture()
  const outside = join(f.root, 'outside-tools')
  renameSync(join(f.pkg, 'dist/tools'), outside)
  symlinkSync(outside, join(f.pkg, 'dist/tools'), process.platform === 'win32' ? 'junction' : 'dir')
  writeFileSync(join(f.pkg, 'dist/index.js'), 'throw new Error("Never execute code")')
  writeFileSync(join(f.pkg, 'package.json'), JSON.stringify({ name: '@tmrxjd/platform', version: '0.2.4', exports: { './tools': './dist/index.js' } }))
  assert.throws(() => verifyPlatformArtifacts(f.root, f.manifestPath), /escapes installed package/)
})
test('deployment verifies installed artifacts after install and after current ready receipt', () => {
  const workflow = readFileSync(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8')
  const deploy = readFileSync(new URL('./deploy.mjs', import.meta.url), 'utf8')
  assert.ok(workflow.indexOf('run: pnpm run deploy:install') < workflow.indexOf('run: node scripts/deploy.mjs verify-platform'))
  assert.match(deploy, /case 'verify-platform':\s+assertDeployment\(\)\s+process.stdout.write\(JSON.stringify\(verifyPlatformArtifacts\(process.cwd\(\)\)\)/)
  const ready = deploy.indexOf('const ready = await readRuntimeReadyReceipt()')
  const installed = deploy.indexOf('verifyPlatformArtifacts(finalState.pm2_env.pm_cwd)', ready)
  assert.ok(ready > 0 && installed > ready)
  assert.ok(deploy.indexOf('const uptimeSeconds =', installed) > installed)
})
