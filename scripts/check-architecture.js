import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const srcRoot = path.join(rootDir, 'src')

const layerRules = {
  domain: new Set(['application', 'infrastructure', 'presentation']),
  application: new Set(['infrastructure', 'presentation']),
  infrastructure: new Set(['presentation']),
  presentation: new Set(['infrastructure']),
}

const allowedExtensions = new Set(['.js', '.jsx'])

function collectFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...collectFiles(fullPath))
    } else if (entry.isFile() && allowedExtensions.has(path.extname(entry.name))) {
      files.push(fullPath)
    }
  }

  return files
}

function getLayer(filePath) {
  const relative = path.relative(srcRoot, filePath)
  if (relative.startsWith(`domain${path.sep}`)) return 'domain'
  if (relative.startsWith(`application${path.sep}`)) return 'application'
  if (relative.startsWith(`infrastructure${path.sep}`)) return 'infrastructure'
  if (relative.startsWith(`presentation${path.sep}`)) return 'presentation'
  return null
}

function extractImports(content) {
  const imports = new Set()
  const staticImportRegex = /(?:import|export)\s+(?:[^'"]+from\s+)?['"]([^'"]+)['"]/g
  const dynamicImportRegex = /import\(\s*['"]([^'"]+)['"]\s*\)/g

  let match
  while ((match = staticImportRegex.exec(content)) !== null) {
    imports.add(match[1])
  }

  while ((match = dynamicImportRegex.exec(content)) !== null) {
    imports.add(match[1])
  }

  return [...imports]
}

function resolveImport(fileDir, specifier) {
  if (specifier.startsWith('.')) {
    return path.resolve(fileDir, specifier)
  }

  if (specifier.startsWith('src/')) {
    return path.resolve(rootDir, specifier)
  }

  return null
}

const files = collectFiles(srcRoot)
const violations = []

for (const file of files) {
  const layer = getLayer(file)
  if (!layer) continue

  const content = fs.readFileSync(file, 'utf8')
  const imports = extractImports(content)

  for (const specifier of imports) {
    const resolved = resolveImport(path.dirname(file), specifier)
    if (!resolved) continue

    const importedLayer = getLayer(resolved)
    if (!importedLayer) continue

    if (layerRules[layer]?.has(importedLayer)) {
      violations.push({
        file,
        specifier,
        layer,
        importedLayer,
      })
    }
  }
}

if (violations.length > 0) {
  console.error('Clean architecture boundary violations found:')
  for (const violation of violations) {
    console.error(
      `- ${path.relative(rootDir, violation.file)} imports ${violation.specifier} ` +
      `(${violation.layer} -> ${violation.importedLayer})`
    )
  }
  process.exit(1)
}

console.log('Clean architecture boundary check passed.')
