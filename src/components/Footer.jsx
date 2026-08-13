import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-paper/10 bg-ink text-paper">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2 font-display text-lg font-bold">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-paper text-sm text-ink">
                SG
              </span>
              ShiftGuard
            </div>
            <p className="mt-3 max-w-xs font-body text-sm text-paper/60">
              One shift ledger for every gig platform, so nothing overlaps and nothing gets missed.
            </p>
          </div>

          {/* Real, crawlable routes — this is what Paddle's verification checks for */}
          <nav aria-label="Legal" className="flex flex-col gap-2 font-body text-sm text-paper/70 sm:items-end">
            <Link to="/privacy" className="transition hover:text-paper">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition hover:text-paper">
              Terms &amp; Conditions
            </Link>
            <Link to="/refund" className="transition hover:text-paper">
              Refund Policy
            </Link>
            {/* TODO: replace with your real support address once the domain is live */}
            <a href="mailto:support@shiftguardapp.com" className="transition hover:text-paper">
              support@shiftguardapp.com
            </a>
          </nav>
        </div>

        <div className="mt-10 border-t border-paper/10 pt-6 font-mono text-xs text-paper/40">
          © {year} ShiftGuard. Not affiliated with ShiftKey, CareRev, Clipboard Health, ShiftMed, or IntelyCare.
        </div>
      </div>
    </footer>
  )
}
