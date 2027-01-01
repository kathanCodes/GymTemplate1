import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ANNUAL_MONTHS, annualSaving, formatPrice, planPrice } from '../../src/lib/pricing.js'

const plan = { id: 'x', name: 'X', monthly: 149 }

test('monthly price is the plan price', () => {
  assert.equal(planPrice(plan, 'monthly'), 149)
})

test('annual price is ten monthly payments', () => {
  assert.equal(ANNUAL_MONTHS, 10)
  assert.equal(planPrice(plan, 'annual'), 1490)
})

test('annual saving is two months', () => {
  assert.equal(annualSaving(plan), 298)
})

test('unknown billing period is rejected', () => {
  assert.throws(() => planPrice(plan, 'weekly'), RangeError)
})

test('prices are formatted as whole euros with grouping', () => {
  assert.equal(formatPrice(89), '€89')
  assert.equal(formatPrice(2990), '€2,990')
})
