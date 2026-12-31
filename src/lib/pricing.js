/** Annual membership costs ten monthly payments: two months free. */
export const ANNUAL_MONTHS = 10

export const BILLING = ['monthly', 'annual']

/** Price in whole euros for a plan and billing period. */
export function planPrice(plan, billing) {
  if (!BILLING.includes(billing)) throw new RangeError(`Unknown billing period: ${billing}`)
  return billing === 'annual' ? plan.monthly * ANNUAL_MONTHS : plan.monthly
}

const EURO = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })

/** "€1,490" */
export function formatPrice(amount) {
  return EURO.format(amount)
}

/** What a visitor saves per year by paying annually. */
export function annualSaving(plan) {
  return plan.monthly * 12 - planPrice(plan, 'annual')
}
