import { createHash } from 'node:crypto'
import { readFileSync, realpathSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { z } from 'zod'

const artifactPaths = ['dist/tools/tracker-run-coverage.js', 'dist/tools/tracker-run-coverage.d.ts',
  'dist/tools/tracker-run-derived-metrics.js', 'dist/tools/tracker-run-derived-metrics.d.ts',
  'dist/tools/tracker-run-delta.js', 'dist/tools/tracker-run-delta.d.ts']
const manifestSchema = z.object({
  packageName: z.literal('@tmrxjd/platform'),
  version: z.string().regex(/^\d+\.\d+\.\d+$/),
  files: z.array(z.object({ path: z.enum(artifactPaths), sha256: z.string().regex(/^[a-f0-9]{64}$/) }).strict()).length(6),
}).strict().refine(value => new Set(value.files.map(file => file.path)).size === 6, 'Six distinct artifacts required')
const packageSchema = z.object({ name: z.literal('@tmrxjd/platform'), version: z.string() })
const defaultManifest = fileURLToPath(new URL('./platform-artifact-manifest.json', import.meta.url))

function containedFile(root, path) {
  const file = realpathSync(resolve(root, path))
  const inside = relative(root, file)
  if (!inside || inside === '..' || inside.startsWith(`..${sep}`) || isAbsolute(inside)) {
    throw new Error('Platform artifact escapes installed package')
  }
  return file
}

/** Resolve as the production entrypoint does, without executing platform or app code. */
export function verifyPlatformArtifacts(productionRoot, manifestPath = defaultManifest) {
  const manifest = manifestSchema.parse(JSON.parse(readFileSync(manifestPath, 'utf8')))
  const root = realpathSync(productionRoot)
  const installed = realpathSync(resolve(root, 'node_modules/@tmrxjd/platform'))
  const requireFromBot = createRequire(resolve(root, 'dist/bot.js'))
  const entry = realpathSync(requireFromBot.resolve('@tmrxjd/platform/tools'))
  let packageRoot = dirname(entry)
  while (packageRoot !== installed && dirname(packageRoot) !== packageRoot) packageRoot = dirname(packageRoot)
  if (packageRoot !== installed) throw new Error('Bot resolves a different platform installation')
  const pkg = packageSchema.parse(JSON.parse(readFileSync(containedFile(installed, 'package.json'), 'utf8')))
  if (pkg.version !== manifest.version) throw new Error(`Platform version mismatch: expected ${manifest.version}, got ${pkg.version}`)
  for (const artifact of manifest.files) {
    const bytes = readFileSync(containedFile(installed, artifact.path))
    const actual = createHash('sha256').update(bytes).digest('hex')
    if (actual !== artifact.sha256) throw new Error(`Platform artifact hash mismatch: ${artifact.path}`)
  }
  return { packageName: pkg.name, version: pkg.version, verifiedFiles: manifest.files.length }
}
