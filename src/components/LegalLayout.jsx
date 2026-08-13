import { Link } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function LegalLayout({ title, effectiveDate, children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-6 py-16">
          <Link to="/" className="font-body text-sm text-slate transition hover:text-ink">
            ← Back to ShiftGuard
          </Link>

          <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 font-mono text-xs uppercase tracking-wide text-slate">
            Effective {effectiveDate}
          </p>

          <div className="mt-10 space-y-6">{children}</div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
