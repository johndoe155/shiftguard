import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-ink"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-ink text-sm text-paper">
            SG
          </span>
          ShiftGuard
        </Link>

        <nav className="flex items-center gap-6">
          <a
            href="/#pricing"
            className="hidden font-body text-sm text-slate transition hover:text-ink sm:inline"
          >
            Pricing
          </a>
          {/* TODO: swap for <Link to="/signup"> once auth ships (Day 2) */}
          <a
            href="/#get-started"
            className="rounded-full bg-ink px-4 py-2 font-body text-sm font-medium text-paper transition hover:bg-ink/90"
          >
            Get started
          </a>
        </nav>
      </div>
    </header>
  )
}
