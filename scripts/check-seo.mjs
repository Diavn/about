import { readFile, access } from 'node:fs/promises'
import assert from 'node:assert/strict'

const origin = 'https://diavn.github.io/about/'
for (const [lang, path, heading] of [
  ['en', 'index.html', 'Tuan Minh Dang, PhD'],
  ['vi', 'vi/index.html', 'TS. Đặng Minh Tuấn']
]) {
  const page = await readFile(new URL('../dist/' + path, import.meta.url), 'utf8')
  const canonical = lang === 'en' ? origin : origin + 'vi/'
  assert.ok(page.includes(`<html lang="${lang}">`))
  assert.ok(page.includes(`<link rel="canonical" href="${canonical}">`))
  assert.equal((page.match(/rel="canonical"/g) || []).length, 1)
  assert.match(page, /<h1[^>]*>[^<]+<\/h1>/)
  assert.ok(page.includes(heading))
  assert.ok(page.includes('id="publications"') && page.includes('id="pgj"'))
  assert.ok(page.includes('https://doi.org/10.1080/21532974.2026.2701010'))
  const body = page.match(/<body>([\s\S]*)<\/body>/)?.[1] || ''
  assert.ok(body.length > 20000, 'profile body must be substantive without JS')
  for (const locale of ['en', 'vi', 'x-default']) assert.ok(page.includes(`hreflang="${locale}"`))
  for (const href of ['/about/', '/about/vi/']) assert.ok(page.includes(`href="${href}"`))
  for (const href of [
    'https://diavn.github.io/research/shd-ai/',
    'https://diavn.github.io/truongchuyen/',
    'https://diavn.github.io/VERS/',
    'https://diavn.github.io/truongchuyen/maths/America/AMC10/'
  ]) assert.ok(page.includes(href))
  const ids = [...body.matchAll(/\bid="([^"]+)"/g)].map(m => m[1])
  assert.equal(ids.length, new Set(ids).size, 'duplicate ID')
  for (const match of body.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(match[1]), `Missing fragment: ${match[1]}`)
  for (const match of page.matchAll(/(?:src|href)="(\/about\/assets\/[^"]+)"/g)) {
    await access(new URL('../dist/' + match[1].slice('/about/'.length), import.meta.url))
  }
  console.log(`PASS ${lang}: actual profile, canonical, hreflang, local navigation, assets`)
}
