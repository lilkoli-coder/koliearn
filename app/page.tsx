import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-20 text-center">
        <div className="mb-6 inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-sm text-blue-300">
          Welcome to KOLI
        </div>

        <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
          Simple. Secure. Activated.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
          KOLI is a modern access platform where users can register, activate
          their account with a one-time fee, and unlock their dashboard after
          payment confirmation.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/register"
            className="rounded-2xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-500"
          >
            Get Started
          </Link>

          <Link
            href="/login"
            className="rounded-2xl border border-slate-700 bg-slate-900/40 px-6 py-3 font-semibold text-slate-200 transition hover:bg-slate-800"
          >
            Login
          </Link>
        </div>

        <div className="mt-20 grid w-full max-w-5xl gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left shadow-lg">
            <h2 className="text-xl font-semibold">Create Account</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Sign up in a few seconds with your full name, email, and password.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left shadow-lg">
            <h2 className="text-xl font-semibold">Pay Activation Fee</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Complete your one-time activation payment securely through the
              payment gateway.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left shadow-lg">
            <h2 className="text-xl font-semibold">Access Dashboard</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Once payment is confirmed, your account is activated and your
              dashboard opens.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}