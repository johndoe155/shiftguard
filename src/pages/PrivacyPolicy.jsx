import LegalLayout from '../components/LegalLayout'

const h2 = 'font-display text-xl font-semibold text-ink'
const p = 'font-body text-[15px] leading-relaxed text-ink/80'
const ul = 'list-disc space-y-1 pl-5 font-body text-[15px] leading-relaxed text-ink/80'

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" effectiveDate="[Insert launch date]">
      <p className={p}>
        This policy explains what information ShiftGuard ("we," "us") collects when you use the
        ShiftGuard app, why we collect it, and who we share it with. ShiftGuard helps gig
        healthcare workers track shifts logged across multiple staffing platforms and warns them
        about scheduling conflicts.
      </p>

      <div>
        <h2 className={h2}>Information we collect</h2>
        <p className={`${p} mt-2`}>We collect three kinds of information:</p>
        <ul className={`${ul} mt-2`}>
          <li>
            <span className="font-medium text-ink">Account information</span> — the email address
            you sign up with, used for login and for sending you alerts.
          </li>
          <li>
            <span className="font-medium text-ink">Content you enter</span> — the facilities you
            save (name and address), and the shifts you log (platform, date, start and end time).
            This is the information the conflict-detection engine runs on.
          </li>
          <li>
            <span className="font-medium text-ink">Usage information</span> — standard technical
            data such as browser type, device type, and access times, collected automatically by
            our hosting provider for security and reliability.
          </li>
        </ul>
      </div>

      <div>
        <h2 className={h2}>Information we don't collect</h2>
        <p className={`${p} mt-2`}>
          We never see or store your payment card details — subscription payments are handled
          entirely by Paddle.com, our payment provider and merchant of record. We also do not
          access, log into, or store credentials for any third-party staffing platform (ShiftKey,
          CareRev, Clipboard Health, or similar). You tell us about a shift; we never connect to
          those platforms directly.
        </p>
      </div>

      <div>
        <h2 className={h2}>How we use this information</h2>
        <ul className={`${ul} mt-2`}>
          <li>To run the conflict-detection check whenever you log a shift.</li>
          <li>To send you conflict alerts and shift reminders, by push notification and email.</li>
          <li>To operate, maintain, and secure your account.</li>
          <li>To process your subscription payment, through Paddle.</li>
          <li>To respond when you contact us for support.</li>
        </ul>
      </div>

      <div>
        <h2 className={h2}>Who we share it with</h2>
        <p className={`${p} mt-2`}>
          We share data only with the service providers that make the app work, each bound to
          use it solely to provide their service to us:
        </p>
        <ul className={`${ul} mt-2`}>
          <li>
            <span className="font-medium text-ink">Supabase</span> — hosts our database and
            authentication.
          </li>
          <li>
            <span className="font-medium text-ink">Paddle</span> — processes payments and acts as
            merchant of record for your subscription.
          </li>
          <li>
            <span className="font-medium text-ink">Resend</span> — delivers our transactional
            emails (conflict alerts, reminders, account notices).
          </li>
          <li>
            <span className="font-medium text-ink">Browser push services</span> (Apple, Google,
            Mozilla) — deliver web push notifications to your device once you enable them.
          </li>
        </ul>
        <p className={`${p} mt-3`}>
          We do not sell your information, and we do not share it with advertisers or data
          brokers.
        </p>
      </div>

      <div>
        <h2 className={h2}>Data retention</h2>
        <p className={`${p} mt-2`}>
          We keep your account and shift data for as long as your account is active. If you
          delete your account, we delete your personal data within 30 days, except where we're
          required to keep billing records for tax or accounting purposes.
        </p>
      </div>

      <div>
        <h2 className={h2}>Your rights</h2>
        <p className={`${p} mt-2`}>
          You can access, correct, or delete your facility and shift data at any time from within
          the app. To request a full export or deletion of your account, email us at the address
          below.
        </p>
      </div>

      <div>
        <h2 className={h2}>Security</h2>
        <p className={`${p} mt-2`}>
          Data is encrypted in transit (HTTPS) and access to production systems is restricted. No
          method of storage or transmission is perfectly secure, and we can't guarantee absolute
          security.
        </p>
      </div>

      <div>
        <h2 className={h2}>Children's privacy</h2>
        <p className={`${p} mt-2`}>
          ShiftGuard is intended for working adults and is not directed at anyone under 18. We
          don't knowingly collect information from children.
        </p>
      </div>

      <div>
        <h2 className={h2}>International users</h2>
        <p className={`${p} mt-2`}>
          Our service providers may process data in countries other than your own. By using
          ShiftGuard, you consent to your information being processed in those locations.
        </p>
      </div>

      <div>
        <h2 className={h2}>Changes to this policy</h2>
        <p className={`${p} mt-2`}>
          If we make material changes, we'll update the effective date above and, where required,
          notify you directly.
        </p>
      </div>

      <div>
        <h2 className={h2}>Contact</h2>
        <p className={`${p} mt-2`}>
          Questions about this policy?{' '}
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
