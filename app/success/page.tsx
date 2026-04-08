import Link from 'next/link'

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4" style={{backgroundColor: '#f8fafc'}}>
      <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 text-center max-w-md w-full">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{backgroundColor: '#d1fae5'}}>
          <svg className="w-8 h-8" style={{color: '#059669'}} fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold mb-3" style={{color: '#1e3a5f'}}>Payment successful!</h1>
        <p className="text-gray-600 mb-2">Welcome to DocDrop.</p>
        <p className="text-gray-600 mb-8">Check your email for next steps and account setup instructions.</p>
        <Link href="/demo" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold" style={{backgroundColor: '#059669'}}>
          Go to Dashboard
        </Link>
      </div>
    </div>
  )
}
