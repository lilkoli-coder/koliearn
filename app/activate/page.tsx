'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function ActivatePage() {
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleActivate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const response = await fetch('/api/sasapay/pay', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone,
          amount: 500,
          accountReference: 'KOLI Activation',
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.error || data.message || 'Payment request failed.')
        return
      }

      setMessage(
        data.customerMessage ||
          data.message ||
          'Payment request sent. Complete the payment on your phone.'
      )
    } catch (error) {
      console.error(error)
      setMessage('Activation failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12 text-white">
      <div className="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl backdrop-blur">
        
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-sm text-blue-300">
            Account Activation
          </div>

          <h1 className="text-3xl font-bold">Activate your KOLI account</h1>

          <p className="mt-2 text-sm text-slate-400">
            Pay a one-time activation fee to unlock your dashboard
          </p>
        </div>

        <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-950 p-5">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Activation Fee</span>
            <span className="text-2xl font-bold text-blue-400">KES 500</span>
          </div>

          <p className="mt-3 text-sm text-slate-400">
            Enter the phone number you will use to complete the payment.
          </p>
        </div>

        <form onSubmit={handleActivate} className="space-y-5">
          
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Phone Number
            </label>

            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="2547XXXXXXXX"
              required
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500"
            />
          </div>

          {message && (
            <p className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-300">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-blue-600 py-3 font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'Sending payment request...' : 'Pay Activation Fee'}
          </button>

        </form>

        <div className="mt-6 text-center text-sm text-slate-400">
          <Link
            href="/login"
            className="font-medium text-blue-400 hover:text-blue-300"
          >
            Return to login
          </Link>
        </div>

      </div>
    </main>
  )
}