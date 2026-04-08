import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{backgroundColor: '#1e3a5f'}}>
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span className="text-xl font-bold" style={{color: '#1e3a5f'}}>DocDrop</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/demo" className="text-gray-600 hover:text-gray-900 font-medium text-sm">Demo</Link>
              <Link href="/pricing" className="text-gray-600 hover:text-gray-900 font-medium text-sm">Pricing</Link>
              <Link href="/signup" className="text-sm font-medium px-4 py-2 rounded-lg text-white" style={{backgroundColor: '#059669'}}>Join Waitlist</Link>
            </div>
            <div className="md:hidden">
              <Link href="/signup" className="text-sm font-medium px-4 py-2 rounded-lg text-white" style={{backgroundColor: '#059669'}}>Join Waitlist</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Urgency Banner */}
      <div className="text-white text-center py-3 text-sm font-medium" style={{backgroundColor: '#1e3a5f'}}>
        Tax deadline April 15 — 7 days to go. 42 million Americans still haven&apos;t filed.
      </div>

      {/* Hero */}
      <section className="pt-20 pb-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium mb-6" style={{backgroundColor: '#f0fdf4', color: '#059669'}}>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Trusted by 340+ accountants on our waitlist
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6" style={{color: '#1e3a5f'}}>
            Stop chasing clients<br />for tax documents.
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Send a document request link. Get everything back — organized, on time.
            No more email chains, no more missed documents, no more stress.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/demo" className="inline-flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold rounded-xl text-lg shadow-lg hover:opacity-90 transition-opacity" style={{backgroundColor: '#059669'}}>
              Try the Demo
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="/signup" className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded-xl text-lg border-2 hover:bg-gray-50 transition-colors" style={{borderColor: '#1e3a5f', color: '#1e3a5f'}}>
              Join Waitlist — Free
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-500">No credit card required. Free beta for tax season 2026.</p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4" style={{backgroundColor: '#f8fafc'}}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3" style={{color: '#1e3a5f'}}>How it works</h2>
            <p className="text-gray-600">Three steps to never chase a document again</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {([
              {
                step: '01',
                title: 'Create a checklist',
                desc: 'Build a document checklist for each client. Use templates for W-2 clients, freelancers, business owners, and more.',
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                )
              },
              {
                step: '02',
                title: 'Share a link',
                desc: 'Send your client a personalized upload link. Works on mobile or desktop — no app download, no login required.',
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                )
              },
              {
                step: '03',
                title: 'Track submissions',
                desc: 'See exactly who submitted what in real time. Send one-click reminders to clients with missing documents.',
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                )
              }
            ] as const).map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white" style={{backgroundColor: '#1e3a5f'}}>
                    {item.icon}
                  </div>
                  <span className="text-sm font-bold text-gray-400">STEP {item.step}</span>
                </div>
                <h3 className="text-xl font-bold mb-3" style={{color: '#1e3a5f'}}>{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3" style={{color: '#1e3a5f'}}>Everything you need for document season</h2>
            <p className="text-gray-600">Built by accountants, for accountants</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Custom checklists',
                desc: 'Create reusable templates for different client types. W-2 employees, freelancers, rental properties — you name it.',
                icon: '📋'
              },
              {
                title: 'Mobile-optimized upload',
                desc: 'Clients can photograph and upload documents directly from their phone. PDF, JPG, PNG all accepted.',
                icon: '📱'
              },
              {
                title: 'Real-time dashboard',
                desc: "See every client's submission status at a glance. Know who's complete and who needs a nudge.",
                icon: '📊'
              },
              {
                title: 'One-click reminders',
                desc: 'Send a branded email reminder with one click. Clients get a fresh link back to their upload page.',
                icon: '🔔'
              },
            ].map((f) => (
              <div key={f.title} className="flex gap-4 p-6 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all">
                <div className="text-3xl flex-shrink-0">{f.icon}</div>
                <div>
                  <h3 className="font-bold text-lg mb-1" style={{color: '#1e3a5f'}}>{f.title}</h3>
                  <p className="text-gray-600">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 px-4" style={{backgroundColor: '#1e3a5f'}}>
        <div className="max-w-3xl mx-auto text-center">
          <svg className="w-10 h-10 mx-auto mb-6 opacity-40 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>
          <blockquote className="text-2xl font-medium text-white mb-8 leading-relaxed">
            &ldquo;DocDrop saves me hours every tax season. I manage 80+ clients and they all get a personal upload link. No more emailing me attachments, no more chasing people down. My admin time dropped by half.&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg" style={{backgroundColor: '#059669', color: 'white'}}>JK</div>
            <div className="text-left">
              <div className="font-semibold text-white">Jennifer K., CPA</div>
              <div className="text-sm text-blue-200">Kim &amp; Associates — 80+ clients</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 px-4" style={{backgroundColor: '#f8fafc'}}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-3" style={{color: '#1e3a5f'}}>Simple, honest pricing</h2>
          <p className="text-gray-600 mb-10">Less than a lunch per month. Cancel anytime.</p>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 text-left">
              <div className="text-gray-500 font-medium mb-2">Starter</div>
              <div className="text-4xl font-bold mb-1" style={{color: '#1e3a5f'}}>$19<span className="text-xl font-normal text-gray-400">/mo</span></div>
              <div className="text-sm text-gray-500 mb-6">Up to 10 active clients</div>
              <ul className="space-y-2 text-sm text-gray-600">
                {['Custom checklists', 'Mobile upload', 'Email notifications', '30-day storage'].map(f => (
                  <li key={f} className="flex items-center gap-2">
                    <svg className="w-4 h-4 flex-shrink-0" style={{color: '#059669'}} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-8 border-2 text-left relative" style={{borderColor: '#059669'}}>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-white text-xs font-bold px-3 py-1 rounded-full" style={{backgroundColor: '#059669'}}>MOST POPULAR</div>
              <div className="font-medium mb-2" style={{color: '#059669'}}>Pro</div>
              <div className="text-4xl font-bold mb-1" style={{color: '#1e3a5f'}}>$49<span className="text-xl font-normal text-gray-400">/mo</span></div>
              <div className="text-sm text-gray-500 mb-6">Unlimited clients</div>
              <ul className="space-y-2 text-sm text-gray-600">
                {['Everything in Starter', 'Automated reminders', 'Custom branding', 'Bulk CSV import', '1-year storage', 'Priority support'].map(f => (
                  <li key={f} className="flex items-center gap-2">
                    <svg className="w-4 h-4 flex-shrink-0" style={{color: '#059669'}} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Link href="/pricing" className="text-sm font-medium underline" style={{color: '#059669'}}>View full pricing details →</Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12" style={{color: '#1e3a5f'}}>Frequently asked questions</h2>
          <div className="space-y-4">
            {[
              {
                q: 'Do my clients need to create an account?',
                a: 'No. Clients click the link you share, see the document checklist, and upload directly. No account, no app download, no password.'
              },
              {
                q: 'What file types are supported?',
                a: 'We accept PDF, JPG, PNG, and HEIC. Most tax documents (W-2s, 1099s, statements) come in PDF format which works perfectly.'
              },
              {
                q: "Is my clients' data secure?",
                a: 'Yes. All files are encrypted in transit and at rest. Upload links expire after 60 days. We never share your data with third parties.'
              },
              {
                q: 'Can I customize the checklist for each client?',
                a: 'Absolutely. Start from a template and add, remove, or rename documents for each individual client. A rental property owner needs different docs than a W-2 employee.'
              },
              {
                q: 'How is this different from just emailing a Dropbox link?',
                a: "DocDrop shows clients exactly what you need, checks off items as they upload, and lets you see the status without digging through email. Clients get gentle reminders automatically instead of forgetting your request."
              },
            ].map((item) => (
              <details key={item.q} className="group border border-gray-200 rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between p-6 cursor-pointer font-semibold list-none" style={{color: '#1e3a5f'}}>
                  {item.q}
                  <svg className="w-5 h-5 text-gray-400 flex-shrink-0 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-6 text-gray-600 leading-relaxed">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4" style={{backgroundColor: '#1e3a5f'}}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to end document season chaos?</h2>
          <p className="text-blue-200 mb-8">Join 340 accountants waiting for beta access.</p>
          <Link href="/signup" className="inline-flex items-center gap-2 px-8 py-4 font-semibold rounded-xl text-lg" style={{backgroundColor: '#059669', color: 'white'}}>
            Join the Waitlist — Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{backgroundColor: '#1e3a5f'}}>
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="font-bold" style={{color: '#1e3a5f'}}>DocDrop</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="/demo" className="hover:text-gray-900">Demo</Link>
            <Link href="/pricing" className="hover:text-gray-900">Pricing</Link>
            <Link href="/signup" className="hover:text-gray-900">Join Waitlist</Link>
          </div>
          <div className="text-sm text-gray-400">© 2025 DocDrop. All rights reserved.</div>
        </div>
      </footer>
    </div>
  )
}
