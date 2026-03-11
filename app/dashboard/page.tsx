import Link from 'next/link'

export default function DashboardPage() {
  return (
    <main className="min-h-screen px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-blue-400">
              KOLI Dashboard
            </p>
            <h1 className="mt-2 text-3xl font-bold">Welcome to your homepage</h1>
            <p className="mt-2 text-slate-400">
              Your account is active and ready to use.
            </p>
          </div>

          <Link
            href="/"
            className="rounded-2xl border border-slate-700 px-5 py-3 font-semibold text-slate-200 transition hover:bg-slate-800"
          >
            Back Home
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold">Account Status</h2>
            <p className="mt-4 inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-sm text-emerald-300">
              Activated
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Your account has successfully completed the activation step.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold">Payments</h2>
            <p className="mt-4 text-3xl font-bold text-blue-400">KES 500</p>
            <p className="mt-2 text-sm text-slate-400">
              Latest activation payment
            </p>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold">Next Step</h2>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              The next stage is connecting real authentication and real payment
              confirmation so this page only opens for activated users.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}