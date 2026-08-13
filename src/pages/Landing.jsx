import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from '../components/Header'
import Footer from '../components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function Landing() {
  const rootRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Orchestrated hero entrance — one sequence, not scattered effects
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-eyebrow', { opacity: 0, y: 12, duration: 0.5 })
        .from('.hero-headline', { opacity: 0, y: 20, duration: 0.7 }, '-=0.25')
        .from('.hero-sub', { opacity: 0, y: 16, duration: 0.6 }, '-=0.4')
        .from('.hero-cta', { opacity: 0, y: 12, duration: 0.5 }, '-=0.35')
        .from('.track-block-left', { xPercent: -30, opacity: 0, duration: 0.7 }, '-=0.2')
        .from('.track-block-right', { xPercent: 30, opacity: 0, duration: 0.7 }, '<')
        .from(
          '.track-catch',
          { scale: 0, opacity: 0, duration: 0.4, ease: 'back.out(3)' },
          '-=0.15'
        )
        .from('.track-caption', { opacity: 0, duration: 0.4 }, '-=0.1')

      // Quiet scroll-triggered reveals for everything below the fold
      gsap.utils.toArray('.reveal-section').forEach((section) => {
        gsap.from(section, {
          opacity: 0,
          y: 24,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 82%' },
        })
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="flex min-h-screen flex-col">
      <Header />

      <main>
        {/* HERO */}
        <section className="mx-auto max-w-5xl px-6 pb-20 pt-16 sm:pt-24">
          <p className="hero-eyebrow font-mono text-xs uppercase tracking-widest text-collide">
            Built for gig CNAs, LPNs &amp; RNs
          </p>

          <h1 className="hero-headline mt-4 max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Stop the double-booking before it costs you a shift.
          </h1>

          <p className="hero-sub mt-6 max-w-xl font-body text-lg text-slate">
            You work across ShiftKey, CareRev, Clipboard Health — maybe all three in the same
            week. ShiftGuard is the one place watching all of them at once, and it warns you the
            second two shifts overlap.
          </p>

          <div id="get-started" className="hero-cta mt-8">
            {/* TODO: point at the real signup flow once auth ships (Day 2) */}
            <a
              href="#"
              className="inline-block rounded-full bg-amber px-8 py-3 font-body text-sm font-semibold text-ink transition hover:bg-amber/90"
            >
              Get started free
            </a>
            <p className="mt-3 font-body text-xs text-slate">
              Free for your first 2 tracked shifts. No credit card to start.
            </p>
          </div>

          {/* SIGNATURE ELEMENT — visualizes the actual conflict-detection mechanism */}
          <div className="mt-16 rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
            <div className="relative flex h-24 items-center justify-between gap-4">
              <div className="track-block-left w-2/5 rounded-lg bg-ink px-4 py-3 text-paper">
                <p className="font-mono text-[11px] uppercase tracking-wide text-paper/60">
                  Clipboard Health
                </p>
                <p className="font-display text-sm font-semibold sm:text-base">7:00a – 7:00p</p>
              </div>

              <div className="track-catch flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-collide text-paper">
                <span className="font-mono text-xs font-bold">!</span>
              </div>

              <div className="track-block-right w-2/5 rounded-lg bg-confirm px-4 py-3 text-right text-paper">
                <p className="font-mono text-[11px] uppercase tracking-wide text-paper/70">
                  CareRev
                </p>
                <p className="font-display text-sm font-semibold sm:text-base">3:00p – 11:00p</p>
              </div>
            </div>
            <p className="track-caption mt-4 text-center font-body text-sm text-slate">
              Caught 4 hours before either shift started — Clipboard Health's cancellation window
              was still open.
            </p>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="reveal-section border-t border-ink/5 bg-white">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              Every app you run makes this worse.
            </h2>

            <div className="mt-10 grid gap-10 sm:grid-cols-3">
              <div>
                <p className="font-display text-lg font-semibold text-ink">
                  None of them can see each other
                </p>
                <p className="mt-2 font-body text-sm text-slate">
                  Claim a shift on one app and the others have no idea. You usually find out
                  about a conflict once it's too late to fix for free.
                </p>
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-ink">
                  Cancellations aren't free
                </p>
                <p className="mt-2 font-body text-sm text-slate">
                  Late cancellations and no-shows can mean a penalty, a rating hit, or a frozen
                  account — and every platform's window is different.
                </p>
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-ink">
                  Spreadsheets don't warn you
                </p>
                <p className="mt-2 font-body text-sm text-slate">
                  A shared calendar can show you both shifts. It won't tell you which one is
                  still safe to drop, or how long you have to do it.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS — numbering earned here because it's a real, ordered flow */}
        <section className="reveal-section">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              Three taps. That's the whole app.
            </h2>

            <ol className="mt-10 grid gap-10 sm:grid-cols-3">
              <li>
                <span className="font-mono text-sm text-collide">01</span>
                <p className="mt-2 font-display text-lg font-semibold text-ink">
                  Pick the platform
                </p>
                <p className="mt-1 font-body text-sm text-slate">
                  Tap the icon for whichever app you booked on.
                </p>
              </li>
              <li>
                <span className="font-mono text-sm text-collide">02</span>
                <p className="mt-2 font-display text-lg font-semibold text-ink">
                  Pick your saved shift
                </p>
                <p className="mt-1 font-body text-sm text-slate">
                  Facility and typical time are already filled in from onboarding.
                </p>
              </li>
              <li>
                <span className="font-mono text-sm text-collide">03</span>
                <p className="mt-2 font-display text-lg font-semibold text-ink">
                  Confirm the date
                </p>
                <p className="mt-1 font-body text-sm text-slate">
                  We check it against everything else you've logged — instantly.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="reveal-section border-t border-ink/5 bg-white">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              Simple pricing
            </h2>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink/10 p-8">
                <p className="font-display text-lg font-semibold text-ink">Free</p>
                <p className="mt-2 font-display text-3xl font-bold text-ink">$0</p>
                <p className="mt-1 font-body text-sm text-slate">
                  Track up to 2 active shifts at a time.
                </p>
                <ul className="mt-6 space-y-2 font-body text-sm text-ink/80">
                  <li>Conflict detection</li>
                  <li>Push + email alerts</li>
                  <li>Unlimited saved facilities</li>
                </ul>
              </div>

              <div className="rounded-2xl border-2 border-amber bg-ink p-8 text-paper">
                <p className="font-display text-lg font-semibold">Pro</p>
                <p className="mt-2 font-display text-3xl font-bold">
                  $9<span className="text-base font-normal text-paper/60">/mo</span>
                </p>
                <p className="mt-1 font-body text-sm text-paper/70">
                  Unlimited active shifts, every platform.
                </p>
                <ul className="mt-6 space-y-2 font-body text-sm text-paper/90">
                  <li>Everything in Free</li>
                  <li>Unlimited tracked shifts</li>
                  <li>Cancellation-window guidance per platform</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="reveal-section">
          <div className="mx-auto max-w-5xl px-6 py-20 text-center">
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              Get the app that watches all your apps.
            </h2>
            {/* TODO: point at the real signup flow once auth ships (Day 2) */}
            <a
              href="#get-started"
              className="mt-8 inline-block rounded-full bg-amber px-8 py-3 font-body text-sm font-semibold text-ink transition hover:bg-amber/90"
            >
              Get started free
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
