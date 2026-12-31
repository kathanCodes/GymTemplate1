const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[+\d][\d\s()-]{6,}$/

export const EMPTY_REQUEST = { name: '', email: '', phone: '', plan: '', club: '', goals: '' }

/**
 * Field → message for every invalid field (empty object when valid).
 * `plans` and `clubs` are the allowed ids, so a tampered <select> is rejected too.
 */
export function validate(values, { plans, clubs }) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid e-mail address.'
  if (values.phone.trim() && !PHONE_RE.test(values.phone.trim()))
    errors.phone = 'Please enter a valid phone number, or leave it blank.'
  if (!plans.includes(values.plan)) errors.plan = 'Please choose a membership.'
  if (!clubs.includes(values.club)) errors.club = 'Please choose a club.'
  if (values.goals.trim().length > 1000) errors.goals = 'Please keep this under 1000 characters.'
  return errors
}

/** Readable labels for the summary sent by e-mail or to the form endpoint. */
export function summarise(values, { planName, clubName }) {
  const lines = [`Name: ${values.name.trim()}`, `E-mail: ${values.email.trim()}`]
  if (values.phone.trim()) lines.push(`Phone: ${values.phone.trim()}`)
  lines.push(`Membership: ${planName}`, `Club: ${clubName}`)
  if (values.goals.trim()) lines.push('', `Goals: ${values.goals.trim()}`)
  return lines.join('\n')
}

/** A mailto: link that opens the visitor's e-mail app with the request filled in. */
export function mailtoHref(to, values, labels) {
  const subject = `Free trial request — ${labels.planName}`
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summarise(values, labels))}`
}
