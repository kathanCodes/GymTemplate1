import { useState } from 'react'
import { motion } from 'framer-motion'
import { PLANS } from '../content'
import { BILLING, annualSaving, formatPrice, planPrice } from '../lib/pricing'
import GlitchText from './GlitchText'

export default function Memberships({ onChoose }) {
  const [billing, setBilling] = useState('monthly')

  return (
    <section
      id="memberships"
      aria-labelledby="memberships-title"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#0A0A0A] px-6 py-32 md:px-12 lg:px-24"
    >
      <div className="z-10 mx-auto w-full max-w-7xl">
        <div className="mb-24 flex flex-col items-center text-center">
          <h2
            id="memberships-title"
            className="mb-10 text-5xl leading-none font-black tracking-tighter text-white uppercase md:text-7xl"
          >
            <GlitchText text="Ascend Your Tier" interval={4500} jitter={2000} />
          </h2>

          <div
            role="group"
            aria-label="Billing period"
            className="relative flex items-center rounded-full border border-white/10 bg-white/5 p-1.5 backdrop-blur-md"
          >
            {BILLING.map((type) => (
              <button
                key={type}
                type="button"
                aria-pressed={billing === type}
                onClick={() => setBilling(type)}
                className={`relative z-10 rounded-full px-8 py-3.5 text-sm font-bold tracking-widest uppercase transition-colors duration-300 sm:px-10 ${
                  billing === type ? 'text-black' : 'text-white/70 hover:text-white'
                }`}
              >
                {type}
                {billing === type && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-gray-300">Annual plans include two months free.</p>
        </div>

        <ul className="grid items-center gap-8 md:gap-12 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <li
              key={plan.id}
              className={`relative rounded-xl p-[2px] transition-all duration-500 ${
                plan.featured ? 'z-20 shadow-[0_0_60px_rgba(239,68,68,0.15)] lg:scale-105' : ''
              }`}
            >
              {plan.featured && (
                <div className="animate-gradient-xy absolute inset-0 rounded-xl bg-gradient-to-br from-red-600 via-orange-500 to-red-900" />
              )}
              <article
                aria-labelledby={`plan-${plan.id}`}
                className={`relative flex h-full flex-col rounded-xl p-8 sm:p-10 md:p-12 ${
                  plan.featured ? 'bg-[#050505]' : 'border border-white/5 bg-[#121212]'
                }`}
              >
                {plan.featured && (
                  <p className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-red-700 to-orange-700 px-6 py-1.5 text-xs font-black tracking-widest whitespace-nowrap text-white uppercase shadow-lg">
                    Most popular
                  </p>
                )}
                <h3 id={`plan-${plan.id}`} className="mb-4 text-3xl font-black tracking-tighter text-white uppercase">
                  {plan.name}
                </h3>
                <p className="mb-10 flex flex-wrap items-baseline gap-x-2 border-b border-white/10 pb-10">
                  <span
                    className="text-6xl font-black tracking-tighter text-white md:text-7xl"
                    data-testid={`price-${plan.id}`}
                  >
                    {formatPrice(planPrice(plan, billing))}
                  </span>
                  <span className="text-sm font-bold tracking-widest text-white/60 uppercase">
                    <span aria-hidden="true">/ {billing === 'monthly' ? 'mo' : 'yr'}</span>
                    <span className="sr-only">{billing === 'monthly' ? 'per month' : 'per year'}</span>
                  </span>
                  {billing === 'annual' && (
                    <span className="w-full pt-2 text-sm font-semibold text-[#DFFF00]">
                      Save {formatPrice(annualSaving(plan))} a year
                    </span>
                  )}
                </p>
                <ul className="mb-12 flex flex-1 flex-col gap-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-4 font-medium text-white/85">
                      <span
                        aria-hidden="true"
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${plan.featured ? 'bg-red-500' : 'bg-white/40'}`}
                      />
                      <span className="leading-tight">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#join"
                  onClick={() => onChoose(plan.id)}
                  className={`mt-auto block w-full rounded-full py-5 text-center font-black tracking-widest uppercase transition-all duration-300 ${
                    plan.featured
                      ? 'bg-white text-black hover:scale-[1.02]'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Start free trial<span className="sr-only"> with {plan.name}</span>
                </a>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
