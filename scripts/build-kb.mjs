import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { posix } from 'node:path'

const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8')
const json = path => JSON.parse(read(path))
const list = path => readdirSync(new URL(path + '/', root)).filter(file => file.endsWith('.md')).sort().map(file => path + '/' + file)
const folders = ['overview', 'apps', 'guides']
const files = folders.flatMap(list)
const extra = ['README.md', 'index.md', 'llms.txt', 'meta/format.md', 'agents/ai-support-guide.md']
const products = json('reference/apps.json')
const provenance = json('meta/sources.json')
const sourceIds = provenance.entries
const validId = value => typeof value === 'string' && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(value)
const https = value => typeof value === 'string' && URL.canParse(value) && new URL(value).protocol === 'https:'
const anchor = heading => heading.trim().toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-')
const headers = text => [...text.matchAll(/^#{1,6}\s+(.+)$/gm)].map(match => anchor(match[1]))

assert.match(provenance.reviewed, /^\d{4}-\d{2}-\d{2}$/, 'Source register date')
for (const [id, product] of Object.entries(products)) {
  assert.ok(validId(id) && product.name && Array.isArray(product.aliases), 'Invalid product ' + id)
  assert.ok(https(product.launch) && https(product.support), 'Invalid URL in ' + id)
  if (product.overview) assert.ok(https(product.overview), 'Invalid overview in ' + id)
}
for (const [id, item] of Object.entries(sourceIds)) {
  assert.ok(validId(id) && item.title && item.publicLinks?.length && item.publicLinks.every(https), 'Invalid source ' + id)
  if (item.repository) {
    assert.match(item.revision, /^[a-f0-9]{40}$/, 'Invalid revision for ' + id)
    assert.ok(item.files?.length && item.files.every(file => !file.startsWith('/') && !file.split('/').includes('..')), 'Invalid files for ' + id)
  }
}

function parseArticle(file, audience) {
  const markdown = read(file)
  const article = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(markdown)
  assert.ok(article, 'Missing frontmatter in ' + file)
  const metadata = {}
  for (const line of article[1].split('\n')) {
    const assignment = /^(\w+): (.+)$/.exec(line)
    assert.ok(assignment, 'Invalid frontmatter in ' + file)
    const [, key, value] = assignment
    assert.ok(!Object.hasOwn(metadata, key), 'Duplicate frontmatter field ' + key + ' in ' + file)
    metadata[key] = ['tags', 'sources'].includes(key) ? JSON.parse(value) : value
  }
  for (const key of ['id', 'title', 'description', 'language', 'product', 'audience', 'reviewed', 'sources', 'tags']) {
    assert.ok(metadata[key]?.length, 'Missing ' + key + ' in ' + file)
  }
  assert.ok(validId(metadata.id) && Object.hasOwn(products, metadata.product), 'Invalid article identity in ' + file)
  assert.equal(metadata.language, 'en', file)
  assert.equal(metadata.audience, audience, file)
  assert.match(metadata.reviewed, /^\d{4}-\d{2}-\d{2}$/, file)
  assert.ok(Array.isArray(metadata.sources) && metadata.sources.every(id => Object.hasOwn(sourceIds, id)), 'Unknown sources in ' + file)
  assert.ok(Array.isArray(metadata.tags) && metadata.tags.every(tag => typeof tag === 'string' && tag.trim()), 'Invalid tags in ' + file)
  return { metadata, body: article[2] }
}

for (const file of [...files, ...extra]) {
  for (const [, href] of read(file).matchAll(/\[[^\]\n]+\]\(([^)\s]+)\)/g)) {
    if (https(href) || /^mailto:[^@]+@[^@]+$/.test(href)) continue
    const [relative, fragment] = href.split('#')
    const target = relative ? posix.normalize(posix.join(posix.dirname(file), relative)) : file
    assert.ok(!target.startsWith('../') && !target.startsWith('/') && existsSync(new URL(target, root)), 'Broken link in ' + file + ' → ' + href)
    if (fragment) assert.ok(headers(read(target)).includes(fragment), 'Missing anchor in ' + file + ' → ' + href)
  }
}
parseArticle('agents/ai-support-guide.md', 'ai')

const documents = []
const chunks = []
const usedDocuments = new Set()
const usedChunks = new Set()
for (const file of files) {
  const { metadata, body } = parseArticle(file, 'both')
  const { id: documentId, title, description, product, language, reviewed, sources, tags } = metadata
  assert.ok(!usedDocuments.has(documentId), 'Duplicate document ID ' + documentId)
  usedDocuments.add(documentId)
  assert.ok(body.startsWith('\n# ' + title + '\n'), 'Title mismatch in ' + file)

  const sections = [...body.matchAll(/^##\s+(.+)$/gm)]
  assert.ok(sections.length, 'Article has no retrievable sections ' + file)
  const information = products[product]
  for (const [index, section] of sections.entries()) {
    const heading = section[1]
    const part = anchor(heading)
    const id = documentId + '#' + part
    const text = body.slice(section.index + section[0].length, sections[index + 1]?.index).trim()
    assert.ok(part && text && !usedChunks.has(id), 'Missing text or duplicate section ' + id)
    usedChunks.add(id)
    chunks.push({
      id, documentId, product, language, title, description, heading, text,
      citation: file + '#' + part, reviewed, sourceIds: sources,
      keywords: [...new Set([information.name, ...information.aliases, ...tags])],
      launchUrl: information.launch, supportUrl: information.support,
    })
  }
  documents.push({ id: documentId, path: file, product, reviewed, sections: sections.length })
}
for (const product of Object.keys(products)) {
  assert.ok(documents.some(document => document.product === product), 'Missing product guide for ' + product)
}
const cases = json('agents/evaluation.json')
const caseIds = new Set()
for (const item of cases) {
  assert.ok(validId(item.id) && !caseIds.has(item.id), 'Invalid or duplicate case ID')
  caseIds.add(item.id)
  assert.ok(Object.hasOwn(products, item.product) && item.question && item.include?.length && item.avoid?.length, 'Incomplete case ' + item.id)
  assert.ok(item.expectedChunks?.length && item.expectedChunks.every(id => usedChunks.has(id)), 'Unknown citation in case ' + item.id)
}

const corpus = chunks.map(chunk => JSON.stringify(chunk)).join('\n') + '\n'
const corpusFile = 'reflexus-support.en.jsonl'
const manifest = {
  schemaVersion: 1, language: 'en', file: corpusFile,
  sha256: createHash('sha256').update(corpus).digest('hex'),
  chunkCount: chunks.length, productCount: Object.keys(products).length - 1, products, documents,
}
const outputs = { [corpusFile]: corpus, 'reflexus-support.en.manifest.json': JSON.stringify(manifest, null, 2) + '\n' }

const mode = process.argv[2]
assert.ok(mode === undefined || mode === '--check', 'Use node scripts/build-kb.mjs [--check]')
if (mode === '--check') {
  for (const [name, expected] of Object.entries(outputs)) {
    assert.equal(read('dist/' + name), expected, 'Build the KB to refresh ' + name)
  }
} else {
  mkdirSync(new URL('dist/', root), { recursive: true })
  for (const [name, content] of Object.entries(outputs)) writeFileSync(new URL('dist/' + name, root), content)
}
console.log((mode === '--check' ? 'Verified' : 'Built') + ' ' + documents.length + ' articles, ' +
  chunks.length + ' retrieval sections, ' + manifest.productCount + ' apps and ' + cases.length + ' evaluation cases.')
