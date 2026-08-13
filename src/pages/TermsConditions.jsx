import LegalLayout from '../components/LegalLayout'

const h2 = 'font-display text-xl font-semibold text-ink'
const p = 'font-body text-[15px] leading-relaxed text-ink/80'
const ul = 'list-disc space-y-1 pl-5 font-body text-[15px] leading-relaxed text-ink/80'

export default function TermsConditions() {
  return (
    <LegalLayout title="Terms &amp; Conditions" effectiveDate="[Insert launch date]">
      <p className={p}>
        These terms govern your use of ShiftGuard (the "Service"). By creating an account, you
        agree to them. If you don't agree, please don't use the Service.
      </p>

      <div>
        <h2 className={h2}>1. What ShiftGuard is</h2>
        <p className={`${p} mt-2`}>
          ShiftGuard is a shift-logging tool for gig healthcare workers. You log shifts you've
          accepted across staffing platforms, and we check them against each other for time
          overlaps and tight turnarounds. ShiftGuard is an organizational aid, not a scheduling
          or booking service — it does not book, cancel, or modify shifts on any platform on your
          behalf.
        </p>
      </div>

      <div>
        <h2 className={h2}>2. Eligibility</h2>
        <p className={`${p} mt-2`}>
          You must be at least 18 years old and legally able to enter into these terms to use
          ShiftGuard.
        </p>
      </div>

      <div>
        <h2 className={h2}>3. Your account</h2>
        <p className={`${p} mt-2`}>
          You're responsible for the accuracy of the shifts and facilities you log, and for
          keeping access to your account secure. Conflict detection can only check what you've
          actually entered — it can't warn you about a shift you never logged.
        </p>
      </div>

      <div>
        <h2 className={h2}>4. Subscription &amp; billing</h2>
        <p className={`${p} mt-2`}>
          ShiftGuard offers a free tier and a paid subscription. Paid subscriptions are billed
          and processed by Paddle.com, our merchant of record, and renew automatically until
          cancelled. You can cancel anytime from your account settings; access continues until
          the end of the paid period. See our{' '}
          <a href="/refund" className="text-ink underline">
            Refund Policy
          </a>{' '}
          for details on refunds.
        </p>
      </div>

      <div>
        <h2 className={h2}>5. No guarantee</h2>
        <p className={`${p} mt-2`}>
          ShiftGuard helps you catch overlaps between shifts you've logged, but it can't
          guarantee against missed conflicts, cancellation fees, penalties, or account actions
          taken by any staffing platform. Cancellation-window information shown in the app is
          provided for convenience, may not reflect a platform's current policy, and should be
          verified directly with that platform before you rely on it. The Service is provided "as
          is," without warranties of any kind, and — to the extent permitted by law — we're not
          liable for lost income, penalties, or other damages arising from your use of it.
        </p>
      </div>

      <div>
        <h2 className={h2}>6. Acceptable use</h2>
        <ul className={`${ul} mt-2`}>
          <li>Don't use ShiftGuard for any unlawful purpose.</li>
          <li>Don't attempt to disrupt, reverse-engineer, or scrape the Service.</li>
          <li>Don't share your account with others.</li>
        </ul>
      </div>

      <div>
        <h2 className={h2}>7. Third-party platforms</h2>
        <p className={`${p} mt-2`}>
          ShiftGuard is not affiliated with, endorsed by, or connected to ShiftKey, CareRev,
          Clipboard Health, ShiftMed, IntelyCare, or any other staffing platform referenced in the
          app. All trademarks belong to their respective owners and are used only to identify the
          platforms our users work with.
        </p>
      </div>

      <div>
        <h2 className={h2}>8. Termination</h2>
        <p className={`${p} mt-2`}>
          You may stop using ShiftGuard and delete your account at any time. We may suspend or
          terminate accounts that violate these terms.
        </p>
      </div>

      <div>
        <h2 className={h2}>9. Changes to these terms</h2>
        <p className={`${p} mt-2`}>
          We may update these terms from time to time. Material changes will be reflected in the
          effective date above.
        </p>
      </div>

      <div>
        <h2 className={h2}>10. Governing law</h2>
        <p className={`${p} mt-2`}>
          These terms are governed by the laws of [insert your country/state of residence],
          without regard to conflict-of-law principles.
        </p>
      </div>

      <div>
        <h2 className={h2}>Contact</h2>
        <p className={`${p} mt-2`}>
          Questions about these terms?{' '}
          <a href="mailto:support@shiftguardapp.com" className="text-ink underline">
            support@shiftguardapp.com
          </a>
        </p>
      </div>

      <p className="font-body text-xs italic text-slate">
        This document is a starting template, not legal advice. Review it — or have it reviewed —
        before relying on it for a live product.
      </p>
    </LegalLayout>
  )
}
