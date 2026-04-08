'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', firm_name: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.email) return
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setSuccess(true)
      } else {
        setError(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen" style={{backgroundColor: '#f8fafc'}}>
      {/* Nav */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{backgroundColor: '#1e3a5f'}}>
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-xl font-bold" style={{color: '#1e3a5f'}}>DocDrop</span>
          </Link>
        </div>
      </nav>

      <div className="max-w-md mx-auto px-4 py-16">
        {success ? (
          <div className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{backgroundColor: '#d1fae5'}}>
              <svg className="w-8 h-8" style={{color: '#059669'}} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-3" style={{color: '#1e3a5f'}}>You&apos;re on the list!</h2>
            <p className="text-gray-600 mb-6">
              We&apos;ll notify you when DocDrop launches. Limited beta spots for tax season 2026.
            </p>
            <Link href="/demo" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold" style={{backgroundColor: '#059669'}}>
              Try the Demo
            </Link>
          </div>
        ) : (
          <>
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium mb-4" style={{backgroundColor: '#f0fdf4', color: '#059669'}}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
                Join 340 accountants on the waitlist
              </div>
              <h1 className="text-3xl font-bold mb-3" style={{color: '#1e3a5f'}}>Be first when we launch</h1>
              <p className="text-gray-600">
                Limited beta spots for tax season 2026. No spam, just a launch notification.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(p => ({...p, name: e.target.value}))}
                    placeholder="Jennifer Kim"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Work Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm(p => ({...p, email: e.target.value}))}
                    placeholder="jennifer@kimcpa.com"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Firm Name <span className="text-gray-400">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={form.firm_name}
                    onChange={e => setForm(p => ({...p, firm_name: e.target.value}))}
                    placeholder="Kim & Associates"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
                  />
                </div>

                {error && (
                  <div className="rounded-lg p-3 text-sm" style={{backgroundColor: '#fee2e2', color: '#991b1b'}}>
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || !form.email}
                  className="w-full py-3 rounded-xl text-white font-semibold text-base disabled:opacity-50 hover:opacity-90 transition-opacity"
                  style={{backgroundColor: '#059669'}}
                >
                  {loading ? 'Joining...' : 'Join Waitlist →'}
                </button>

                <p className="text-center text-xs text-gray-400">
                  No credit card required. We&apos;ll only email you about the launch.
                </p>
              </form>
            </div>

            {/* Social proof */}
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              {[
                { num: '340+', label: 'CPAs waiting' },
                { num: 'Free', label: 'Beta access' },
                { num: '2026', label: 'Tax season' },
              ].map(stat => (
                <div key={stat.label} className="bg-white rounded-xl p-4 border border-gray-100">
                  <div className="text-2xl font-bold" style={{color: '#1e3a5f'}}>{stat.num}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
