import { useRef, useState } from 'react'
import { CLUB, CLUBS, PLANS } from '../content'
import { EMPTY_REQUEST, mailtoHref, summarise, validate } from '../lib/joinForm'

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT
const OPTIONS = { plans: PLANS.map((p) => p.id), clubs: CLUBS.map((c) => c.id) }

function Field({ id, label, error, hint, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs font-black tracking-widest text-white uppercase">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm text-gray-400">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-semibold text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

/** "Book a free trial" form: posts to VITE_CONTACT_ENDPOINT when set, otherwise opens an e-mail. */
export default function Join({ plan, onPlanChange }) {
  const formRef = useRef(null)
  const [values, setValues] = useState(EMPTY_REQUEST)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | mailto | failed

  const current = { ...values, plan }
  const labels = {
    planName: PLANS.find((p) => p.id === plan)?.name ?? '',
    clubName: CLUBS.find((c) => c.id === values.club)?.name ?? '',
  }

  const update = (field) => (event) => {
    if (field === 'plan') onPlanChange(event.target.value)
    else setValues((v) => ({ ...v, [field]: event.target.value }))
    if (errors[field])
      setErrors((previous) => {
        const next = { ...previous }
        delete next[field]
        return next
      })
  }

  const describedBy = (field, hint) => (errors[field] ? `${field}-error` : hint ? `${field}-hint` : undefined)

  const onSubmit = async (event) => {
    event.preventDefault()
    setStatus('idle')
    const found = validate(current, OPTIONS)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      formRef.current?.querySelector(`#${first}`)?.focus()
      return
    }
    if (!ENDPOINT) {
      window.location.href = mailtoHref(CLUB.email, current, labels)
      setStatus('mailto')
      return
    }
    setStatus('sending')
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...current, message: summarise(current, labels) }),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setStatus('sent')
      setValues(EMPTY_REQUEST)
      onPlanChange('')
    } catch {
      setStatus('failed')
    }
  }

  const input =
    'w-full rounded-none border-b border-white/30 bg-transparent py-3 text-white placeholder-white/40 focus:border-[#DFFF00] aria-[invalid=true]:border-red-400'

  return (
    <section id="join" aria-labelledby="join-title" className="bg-[#080808] px-6 py-24 md:px-12 md:py-32 lg:px-24">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div>
          <h2
            id="join-title"
            className="text-5xl leading-none font-black tracking-tighter text-white uppercase md:text-7xl"
          >
            Book a free trial
          </h2>
          <p className="mt-6 max-w-md text-lg font-medium text-gray-300 md:text-xl">
            Tell us which membership and club you are interested in and we will set up a free session with a coach.
          </p>
          <p className="mt-6 max-w-md text-sm text-gray-400">{CLUB.notice}</p>
        </div>

        <form
          ref={formRef}
          noValidate
          onSubmit={onSubmit}
          className="grid gap-8 sm:grid-cols-2"
          aria-describedby="join-status"
        >
          <Field id="name" label="Name" error={errors.name}>
            <input
              id="name"
              name="name"
              autoComplete="name"
              className={input}
              value={values.name}
              onChange={update('name')}
              aria-invalid={!!errors.name}
              aria-describedby={describedBy('name')}
            />
          </Field>
          <Field id="email" label="E-mail" error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              className={input}
              value={values.email}
              onChange={update('email')}
              aria-invalid={!!errors.email}
              aria-describedby={describedBy('email')}
            />
          </Field>
          <Field id="phone" label="Phone (optional)" error={errors.phone}>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className={input}
              value={values.phone}
              onChange={update('phone')}
              aria-invalid={!!errors.phone}
              aria-describedby={describedBy('phone')}
            />
          </Field>
          <Field id="plan" label="Membership" error={errors.plan}>
            <select
              id="plan"
              name="plan"
              className={`${input} select`}
              value={plan}
              onChange={update('plan')}
              aria-invalid={!!errors.plan}
              aria-describedby={describedBy('plan')}
            >
              <option value="">Choose a membership</option>
              {PLANS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </Field>
          <Field id="club" label="Club" error={errors.club}>
            <select
              id="club"
              name="club"
              className={`${input} select`}
              value={values.club}
              onChange={update('club')}
              aria-invalid={!!errors.club}
              aria-describedby={describedBy('club')}
            >
              <option value="">Choose a club</option>
              {CLUBS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field
              id="goals"
              label="Your goals (optional)"
              error={errors.goals}
              hint="For example: get stronger, train for a race, recover from an injury."
            >
              <textarea
                id="goals"
                name="goals"
                rows={3}
                className={`${input} resize-y`}
                value={values.goals}
                onChange={update('goals')}
                aria-invalid={!!errors.goals}
                aria-describedby={describedBy('goals', true)}
              />
            </Field>
          </div>

          <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
            <button type="submit" className="btn-accent px-10 py-4" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Request my trial'}
            </button>
            <p id="join-status" role="status" className="text-sm font-semibold text-gray-200">
              {status === 'sent' && 'Thanks — we will be in touch within one working day.'}
              {status === 'mailto' &&
                `Your e-mail app should open with your request. If it does not, write to ${CLUB.email}.`}
              {status === 'failed' && `Sorry, that did not send. Please try again or e-mail ${CLUB.email}.`}
              {Object.keys(errors).length > 0 && 'Please fix the highlighted fields.'}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
