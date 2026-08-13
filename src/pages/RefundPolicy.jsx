import LegalLayout from '../components/LegalLayout'

const h2 = 'font-display text-xl font-semibold text-ink'
const p = 'font-body text-[15px] leading-relaxed text-ink/80'
const ul = 'list-disc space-y-1 pl-5 font-body text-[15px] leading-relaxed text-ink/80'

export default function RefundPolicy() {
  return (
    <LegalLayout title="Refund Policy" effectiveDate="[Insert launch date]">
      <p className={p}>
        All ShiftGuard subscriptions are sold and billed by Paddle.com, acting as merchant of
        record. Paddle appears on your bank or card statement and handles the mechanics of any
        refund we approve.
      </p>

      <div>
        <h2 className={h2}>Free tier</h2>
        <p className={`${p} mt-2`}>
          ShiftGuard's free tier lets you try conflict detection on up to 2 active shifts before
          paying for anything, so you can confirm it works for you before upgrading.
        </p>
      </div>

      <div>
        <h2 className={h2}>Monthly subscriptions</h2>
        <p className={`${p} mt-2`}>
          You can cancel a monthly subscription at any time from your account settings. Access
          continues through the end of the period you've already paid for. We don't provide
          partial-month refunds, but you won't be charged again after cancelling.
        </p>
      </div>

      <div>
        <h2 className={h2}>Annual subscriptions</h2>
        <p className={`${p} mt-2`}>
          If you choose an annual plan, you can request a full refund within 14 days of purchase.
          After the 14-day window, annual subscriptions are non-refundable for the remainder of
          the term, though you're welcome to cancel auto-renewal at any time.
        </p>
      </div>

      <div>
        <h2 className={h2}>How to request a refund</h2>
        <p className={`${p} mt-2`}>
          Email us at the address below with the email address on your account and the reason for
          your request. Refund requests are typically reviewed within 2 business days.
        </p>
      </div>

      <div>
        <h2 className={h2}>Processing time</h2>
        <p className={`${p} mt-2`}>
          Approved refunds are issued by Paddle to your original payment method and typically
          appear within 5–10 business days, depending on your bank or card provider.
        </p>
      </div>

      <div>
        <h2 className={h2}>Exceptions</h2>
        <p className={`${p} mt-2`}>
          We reserve the right to decline refund requests that show signs of abuse — for example,
          repeated sign-up-refund cycles on the same account or payment method.
        </p>
      </div>

      <div>
        <h2 className={h2}>Contact</h2>
        <p className={`${p} mt-2`}>
          Refund questions?{' '}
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
