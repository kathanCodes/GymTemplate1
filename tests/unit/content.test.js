import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { CLASSES, CLUB, CLUBS, COLLAGE, FACILITIES, HERO_SCENES, NAV, PLANS } from '../../src/content.js'

const publicFile = (path) => new URL(`../../public${path}`, import.meta.url)

test('every referenced media file exists in public/', () => {
  const paths = [
    ...HERO_SCENES.flatMap((s) => [s.video, s.poster]),
    ...COLLAGE.map((c) => c.src),
    ...FACILITIES.map((f) => f.image),
    ...CLASSES.map((c) => c.image),
    ...CLUBS.map((c) => c.image),
  ]
  for (const path of paths) assert.ok(existsSync(publicFile(path)), path)
})

test('no media is loaded from third-party hosts', () => {
  const json = JSON.stringify({ HERO_SCENES, COLLAGE, FACILITIES, CLASSES, CLUBS })
  assert.doesNotMatch(json, /https?:\/\//)
})

test('informative images have alt text', () => {
  for (const item of [...COLLAGE, ...FACILITIES, ...CLUBS]) assert.ok(item.alt?.length > 5, JSON.stringify(item))
})

test('ids are unique', () => {
  for (const list of [HERO_SCENES, PLANS, CLUBS]) {
    const ids = list.map((x) => x.id)
    assert.equal(new Set(ids).size, ids.length)
  }
})

test('navigation points at in-page anchors', () => {
  for (const item of NAV) assert.match(item.href, /^#[a-z]+$/)
})

test('exactly one plan is featured and prices are positive whole euros', () => {
  assert.equal(PLANS.filter((p) => p.featured).length, 1)
  for (const plan of PLANS) assert.ok(Number.isInteger(plan.monthly) && plan.monthly > 0)
})

test('the club is clearly marked as fictional and uses a reserved example domain', () => {
  assert.match(CLUB.notice, /fictional/i)
  assert.match(CLUB.email, /@example\.com$/)
})
