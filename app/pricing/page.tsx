'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const features = {
  starter: [
    'Up to 10 active clients',
    'Custom document checklists',
    'Mobile-optimized upload',
    'Email notifications',
    '30-day document storage',
    'Email support',
  ],
  pro: [
    'Unlimited active clients',
    'Everything in Starter',
    'Automated reminders',
    'Custom branding',
    'Priority support',
    'Bulk import from CSV',
    '1-year document storage',
    'Phone support',
  ],
}

const competitors = [
  { name: 'DocDrop', starter: '$19/mo', highlight: true },
  { name: 'TaxDome', starter: '$50/mo', highlight: false },
  { name: 'Liscio', starter: '$99/mo', highlight: false },
  { name: 'SmartVault', starter: '$40/user/mo', highlight: false },
]

export default function PricingPage() {
  const router = useRouter()
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly')
  const [loading, setLoading] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const prices = {
    starter: billing === 'monthly' ? '$19' : '$16',
    pro: billing === 'monthly' ? '$49' : '$41',
  }

  function showToast(msg: string) {
    setToast(msg)
    setTimeout(() => {
      setToast(null)
      router.push('/signup')
    }, 2500)
  }

  async function handleCheckout(plan: 'starter' | 'pro') {
    setLoading(plan)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, billing }),
      })

      if (res.status === 503) {
        showToast('Payments not yet configured — join the waitlist to get notified at launch')
        return
      }

      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      }
    } catch {
      showToast('Something went wrong — join the waitlist to get notified at launch')
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{backgroundColor: '#1e3a5f'}}>
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-xl font-bold" style={{color: '#1e3a5f'}}>DocDrop</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/demo" className="text-sm text-gray-600 hover:text-gray-900 font-medium">Demo</Link>
            <Link href="/signup" className="text-sm font-medium px-4 py-2 rounded-lg text-white" style={{backgroundColor: '#059669'}}>Join Waitlist</Link>
          </div>
        </div>
      </nav>

      <div className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4" style={{color: '#1e3a5f'}}>Simple, honest pricing</h1>
            <p className="text-xl text-gray-600 mb-8">No per-user fees. No surprises. Cancel anytime.</p>

            {/* Billing toggle */}
            <div className="inline-flex items-center bg-gray-100 rounded-xl p-1 gap-1">
              <button
                onClick={() => setBilling('monthly')}
                className="px-5 py-2 rounded-lg text-sm font-medium transition-all"
                style={billing === 'monthly' ? {backgroundColor: 'white', color: '#1e3a5f', boxShadow: '0 1px 3px rgba(0,0,0,0.1)'} : {color: '#6b7280'}}
              >
                Monthly
              </button>
              <button
                onClick={() => setBilling('annual')}
                className="px-5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2"
                style={billing === 'annual' ? {backgroundColor: 'white', color: '#1e3a5f', boxShadow: '0 1px 3px rgba(0,0,0,0.1)'} : {color: '#6b7280'}}
              >
                Annual
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{backgroundColor: '#d1fae5', color: '#059669'}}>Save 2 months</span>
              </button>
            </div>
          </div>

          {/* Pricing cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Starter */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <div className="mb-6">
                <div className="text-gray-500 font-semibold text-sm uppercase tracking-wide mb-2">Starter</div>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-5xl font-bold" style={{color: '#1e3a5f'}}>{prices.starter}</span>
                  <span className="text-gray-400 mb-2">/mo</span>
                </div>
                {billing === 'annual' && (
                  <div className="text-sm text-gray-500">Billed as $190/year — save $38</div>
                )}
              </div>
              <button
                onClick={() => handleCheckout('starter')}
                disabled={loading !== null}
                className="w-full py-3 rounded-xl font-semibold border-2 hover:bg-gray-50 transition-colors mb-8 disabled:opacity-50"
                style={{borderColor: '#1e3a5f', color: '#1e3a5f'}}
              >
                {loading === 'starter' ? 'Loading...' : 'Get Started'}
              </button>
              <ul className="space-y-3">
                {features.starter.map(f => (
                  <li key={f} className="flex items-center gap-3 text-gray-600">
                    <svg className="w-5 h-5 flex-shrink-0" style={{color: '#059669'}} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pro */}
            <div className="rounded-2xl p-8 shadow-lg relative" style={{backgroundColor: '#1e3a5f'}}>
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow" style={{backgroundColor: '#059669'}}>
                MOST POPULAR
              </div>
              <div className="mb-6">
                <div className="font-semibold text-sm uppercase tracking-wide mb-2" style={{color: '#93c5fd'}}>Pro</div>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-5xl font-bold text-white">{prices.pro}</span>
                  <span className="text-blue-300 mb-2">/mo</span>
                </div>
                {billing === 'annual' && (
                  <div className="text-sm text-blue-300">Billed as $490/year — save $98</div>
                )}
              </div>
              <button
                onClick={() => handleCheckout('pro')}
                disabled={loading !== null}
                className="w-full py-3 rounded-xl font-semibold text-white mb-8 disabled:opacity-50 hover:opacity-90 transition-opacity"
                style={{backgroundColor: '#059669'}}
              >
                {loading === 'pro' ? 'Loading...' : 'Get Started'}
              </button>
              <ul className="space-y-3">
                {features.pro.map(f => (
                  <li key={f} className="flex items-center gap-3 text-blue-100">
                    <svg className="w-5 h-5 flex-shrink-0" style={{color: '#059669'}} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Competitor comparison */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-center mb-8" style={{color: '#1e3a5f'}}>How we compare</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-4 text-gray-500 font-medium text-sm">Feature</th>
                    {competitors.map(c => (
                      <th key={c.name} className="text-center p-4 text-sm font-bold" style={c.highlight ? {color: '#1e3a5f'} : {color: '#6b7280'}}>
                        {c.name}
                        {c.highlight && <div className="text-xs font-normal mt-0.5" style={{color: '#059669'}}>You are here</div>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: 'Client portal', values: [true, true, true, true] },
                    { feature: 'Document request checklists', values: [true, true, true, true] },
                    { feature: 'No per-user fee', values: [true, false, false, false] },
                    { feature: 'Mobile upload', values: [true, true, true, true] },
                    { feature: 'Automated reminders', values: [true, true, true, false] },
                  ].map((row, i) => (
                    <tr key={row.feature} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="p-4 text-sm text-gray-700 font-medium">{row.feature}</td>
                      {row.values.map((val, vi) => (
                        <td key={vi} className="p-4 text-center">
                          {val ? (
                            <svg className="w-5 h-5 mx-auto" style={{color: vi === 0 ? '#059669' : '#9ca3af'}} fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-5 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr className="border-t-2 border-gray-200">
                    <td className="p-4 text-sm font-bold text-gray-700">Starting price</td>
                    {competitors.map(c => (
                      <td key={c.name} className="p-4 text-center text-sm font-bold" style={c.highlight ? {color: '#059669'} : {color: '#6b7280'}}>
                        {c.starter}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ */}
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8" style={{color: '#1e3a5f'}}>Pricing FAQ</h2>
            <div className="space-y-4">
              {[
                { q: 'Can I switch plans?', a: 'Yes, upgrade or downgrade anytime. Changes take effect at your next billing cycle.' },
                { q: 'Is there a free trial?', a: 'Join our waitlist for free beta access during tax season 2026. No credit card required.' },
                { q: 'What counts as an "active client"?', a: 'Any client who has a document request created in the last 30 days counts as active.' },
                { q: 'Can I cancel anytime?', a: 'Yes. No contracts, no cancellation fees. Your data is exportable at any time.' },
              ].map(item => (
                <details key={item.q} className="group border border-gray-200 rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold list-none" style={{color: '#1e3a5f'}}>
                    {item.q}
                    <svg className="w-5 h-5 text-gray-400 flex-shrink-0 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{item.a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm text-white px-5 py-4 rounded-xl shadow-lg text-sm font-medium" style={{backgroundColor: '#1e3a5f'}}>
          {toast}
          <div className="mt-1 text-blue-300 text-xs">Redirecting to waitlist...</div>
        </div>
      )}
    </div>
  )
}
