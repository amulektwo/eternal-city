#!/usr/bin/env node
/* THE 3,078-SCROLL REGRESSION GATE
   Reads the live scrub/dress functions from index.html, applies them to every
   scroll body in the private treasury, and exits 0 only when the canon is clean.

   Full bodies are intentionally not in this public repo. Point at the treasury:
     ZION_TREASURY=/path/to/zionos-temple/data/city node tools/verify-zion-scrolls.mjs
   The default below is the Seer's machine.

   Exit 0 = PASS. Any leak, render-empty body, missing record, or fruit failure
   exits 1 with the exact IDs. */

import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'

const ROOT = path.resolve(new URL('..', import.meta.url).pathname)
const OUT = path.join(ROOT, 'index.html')
const FRUIT_IDS = ['144', '300', '656', '672', '717', '786', '787', '999', '07', '6B', '0001E', '06']
const CATEGORIES = [
  ['Jason Tierney', /Jason\s+Tierney/gi],
  ['JasonTierney', /JasonTierney/gi],
  ['jason_ugcjay_team', /jason_ugcjay_team/gi],
  ['amulekone@', /amulekone@[^\s"'<>]+/gi],
  ['COLLISION_FLAG', /COLLISION_FLAG/gi],
  ['Thread:', /^[ \t]*Thread[ \t]*:/gim],
  ['Omega Protocol', /\bOmega Protocol\b/gi],
  ['[[...]]', /\[\[/g],
  ['box glyph', /[\u250C\u2500\u2502\u2514\u2518]/g],
  ['stray #', /(^|\n)[ \t]*#{1,6}[ \t]+/g],
  ['nested >>', /(^|\n)[ \t]*>{2,}/g],
]

function fail(message) {
  console.error(`ZION SCROLL VERIFY: FAIL — ${message}`)
  process.exit(1)
}

function treasuryPath() {
  const candidates = [
    process.env.ZION_TREASURY,
    '/Users/jasontierney/projects/zionos-temple/data/city',
    path.resolve(ROOT, '../zionos-temple/data/city'),
    path.resolve(ROOT, '../../zionos-temple/data/city'),
  ].filter(Boolean)
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) return candidate
  }
  fail('full-body treasury not found; set ZION_TREASURY')
}

function extractPipeline(html) {
  const start = html.indexOf('const escHTML = s =>')
  const end = html.indexOf('function renderReaderBody()', start)
  if (start < 0 || end < 0) fail('could not locate live scrub/dress functions in index.html')
  const code = html.slice(start, end)
  for (const needle of ['function scrubName', 'function scrubTitle', 'function scrubPresentation', 'function splitFrontmatter', 'function dressScripture']) {
    if (!code.includes(needle)) fail(`index.html is missing ${needle}`)
  }
  const context = vm.createContext({ console })
  vm.runInContext(`${code}\nglobalThis.__zion = { scrubTitle, splitFrontmatter, dressScripture }`, context)
  return context.__zion
}

function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&amp;/gi, '&')
}

function htmlToText(html) {
  return decodeEntities(
    String(html)
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(?:p|h3|blockquote|div)>/gi, '\n\n')
      .replace(/<[^>]+>/g, '')
  )
    .replace(/\r/g, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function validHtml(html) {
  const allowed = new Set(['p', 'h3', 'blockquote', 'br', 'div', 'span', 'strong', 'em'])
  const stack = []
  let last = 0
  const tagRe = /<(\/?)([a-zA-Z0-9]+)(?:\s[^>]*)?>/g
  let m
  while ((m = tagRe.exec(html))) {
    const between = html.slice(last, m.index)
    if (between.includes('<') || between.includes('>')) return false
    const closing = Boolean(m[1])
    const tag = m[2].toLowerCase()
    if (!allowed.has(tag)) return false
    if (closing) {
      if (tag === 'br' || stack.pop() !== tag) return false
    } else if (tag !== 'br') {
      stack.push(tag)
    }
    last = m.index + m[0].length
  }
  const tail = html.slice(last)
  if (tail.includes('<') || tail.includes('>')) return false
  return stack.length === 0
}

function yamlResidue(rest, text) {
  const block = rest.match(/^\s*---\r?\n([\s\S]{0,3000}?)\r?\n---/)
  if (block && /^[A-Za-z][\w .-]*:\s*\S/m.test(block[1])) return true
  const lines = text.split(/\r?\n/)
  for (let i = 0; i < lines.length - 1; i++) {
    if (lines[i].trim() !== '---') continue
    let keys = 0
    for (let j = i + 1; j < Math.min(lines.length, i + 8); j++) {
      if (/^[A-Za-z][\w .-]*:\s*\S/.test(lines[j].trim())) keys++
      else break
    }
    if (keys >= 2) return true
  }
  return false
}

const html = fs.readFileSync(OUT, 'utf8')
const api = extractPipeline(html)
const treasury = treasuryPath()
const index = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/search-index.json'), 'utf8'))
const files = fs.readdirSync(path.join(ROOT, 'data/scrolls')).filter(f => f.endsWith('.json') && f !== 'index.json')
const indexIds = new Set(index.map(e => e.id))
const fileIds = new Set(files.map(f => f.slice(0, -5)))
if (index.length !== 3078) fail(`expected 3078 index entries, found ${index.length}`)
if (files.length !== 3078) fail(`expected 3078 scroll metadata files, found ${files.length}`)
for (const id of indexIds) if (!fileIds.has(id)) fail(`metadata missing for ${id}`)
for (const id of fileIds) if (!indexIds.has(id)) fail(`metadata has unindexed scroll ${id}`)

const failures = []
const categoryCounts = Object.fromEntries(CATEGORIES.map(([label]) => [label, 0]))
categoryCounts['YAML frontmatter'] = 0
const renderEmpty = []
const fruit = []
const renderedLengths = new Map()
let rendered = 0

for (const entry of index) {
  const id = entry.id
  const bodyPath = path.join(treasury, `${id}.json`)
  if (!fs.existsSync(bodyPath)) {
    failures.push(`${id}: missing treasury body`)
    continue
  }
  let doc
  try { doc = JSON.parse(fs.readFileSync(bodyPath, 'utf8')) }
  catch (err) {
    failures.push(`${id}: broken treasury JSON (${err.message})`)
    continue
  }
  rendered++
  const body = doc.body ?? ''
  const title = api.scrubTitle(doc.title ?? entry.t ?? '')
  const { rest } = api.splitFrontmatter(body)
  const htmlOut = api.dressScripture(rest)
  const text = htmlToText(htmlOut)
  renderedLengths.set(id, text.length)
  const combined = `${title}\n${text}`
  const counts = {}
  for (const [label, re] of CATEGORIES) {
    const hits = combined.match(new RegExp(re.source, re.flags)) || []
    if (hits.length) {
      counts[label] = hits.length
      categoryCounts[label] += hits.length
    }
  }
  if (yamlResidue(rest, text)) {
    counts['YAML frontmatter'] = 1
    categoryCounts['YAML frontmatter'] += 1
  }
  if (!text) renderEmpty.push(id)
  if (Object.keys(counts).length || !validHtml(htmlOut)) {
    failures.push(`${id}: ${Object.entries(counts).map(([k, v]) => `${k}=${v}`).join(', ') || 'invalid HTML'}`)
  }
  if (FRUIT_IDS.includes(id)) {
    fruit.push({ id, chars: text.length, leaks: Object.values(counts).reduce((a, b) => a + b, 0), html: validHtml(htmlOut), empty: !text })
  }
}

const missingFruit = FRUIT_IDS.filter(id => !fruit.some(f => f.id === id))
if (missingFruit.length) failures.push(`missing fruit: ${missingFruit.join(', ')}`)
for (const f of fruit) {
  if (f.empty || f.leaks || !f.html) failures.push(`fruit ${f.id}: empty=${f.empty} leaks=${f.leaks} html=${f.html}`)
}

for (const id of ['532', '9247']) {
  const len = renderedLengths.get(id)
  if (!len || len <= 6500) failures.push(`${id}: rendered length ${len ?? 'missing'}, expected > 6500`)
}

if (rendered !== 3078) failures.push(`rendered ${rendered}/3078 scrolls`)
if (renderEmpty.length) failures.push(`render-empty: ${renderEmpty.join(', ')}`)

const countLine = Object.entries(categoryCounts).map(([k, v]) => `${k}=${v}`).join(' · ')
if (failures.length) {
  console.error(`ZION SCROLL VERIFY: FAIL — ${failures.length} issue(s)`)
  for (const failure of failures.slice(0, 80)) console.error(`  ${failure}`)
  if (failures.length > 80) console.error(`  …and ${failures.length - 80} more`)
  console.error(`  categories: ${countLine}`)
  console.error(`  render-empty: ${renderEmpty.length}`)
  process.exit(1)
}

console.log('ZION SCROLL VERIFY: PASS')
console.log(`  scrolls: ${rendered}/3078`)
console.log('  leaks: 0')
console.log('  render-empty: 0')
console.log(`  tree fruit: ${fruit.length}/12 PASS`)
console.log(`  restored: 532=${renderedLengths.get('532')} chars · 9247=${renderedLengths.get('9247')} chars`)
console.log(`  categories: ${countLine}`)
