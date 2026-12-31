import { test } from 'node:test'
import assert from 'node:assert/strict'
import { EMPTY_REQUEST, mailtoHref, summarise, validate } from '../../src/lib/joinForm.js'

const options = { plans: ['standard', 'executive'], clubs: ['riverside', 'central'] }
const valid = { ...EMPTY_REQUEST, name: 'Asha Rao', email: 'asha@example.com', plan: 'standard', club: 'central' }
const labels = { planName: 'The Standard', clubName: 'Forge Central' }

test('a complete request has no errors', () => {
  assert.deepEqual(validate(valid, options), {})
})

test('an empty request reports every required field', () => {
  assert.deepEqual(Object.keys(validate(EMPTY_REQUEST, options)).sort(), ['club', 'email', 'name', 'plan'])
})

test('names need at least two characters', () => {
  assert.ok(validate({ ...valid, name: ' A ' }, options).name)
})

test('e-mail addresses are checked', () => {
  for (const email of ['asha', 'asha@', 'asha@example', 'a b@example.com']) {
    assert.ok(validate({ ...valid, email }, options).email, email)
  }
})

test('phone is optional but must look like a number when given', () => {
  assert.equal(validate({ ...valid, phone: '' }, options).phone, undefined)
  assert.equal(validate({ ...valid, phone: '+44 (0)20 7946 0000' }, options).phone, undefined)
  assert.ok(validate({ ...valid, phone: 'call me' }, options).phone)
})

test('plan and club must be one of the offered options', () => {
  const errors = validate({ ...valid, plan: 'platinum', club: 'moon' }, options)
  assert.ok(errors.plan)
  assert.ok(errors.club)
})

test('goals are optional and capped at 1000 characters', () => {
  assert.equal(validate({ ...valid, goals: 'Run a 10k' }, options).goals, undefined)
  assert.ok(validate({ ...valid, goals: 'x'.repeat(1001) }, options).goals)
})

test('summary lists the request and omits empty optional fields', () => {
  const text = summarise(valid, labels)
  assert.match(text, /Name: Asha Rao/)
  assert.match(text, /Membership: The Standard/)
  assert.match(text, /Club: Forge Central/)
  assert.doesNotMatch(text, /Phone|Goals/)
})

test('mailto link encodes subject and body', () => {
  const href = mailtoHref('hello@example.com', { ...valid, goals: 'Get strong & fit' }, labels)
  assert.ok(href.startsWith('mailto:hello@example.com?subject='))
  const url = new URL(href)
  assert.equal(url.searchParams.get('subject'), 'Free trial request — The Standard')
  assert.match(url.searchParams.get('body'), /Goals: Get strong & fit/)
})
