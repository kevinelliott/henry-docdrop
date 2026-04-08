'use client'

import { useState, useEffect, use } from 'react'
import Link from 'next/link'

interface Doc {
  id: string
  name: string
  required: boolean
  submitted: boolean
  filename?: string
}

const mockRequest = {
  clientName: 'Sarah Johnson',
  accountantName: 'Jennifer Kim, CPA',
  firm: 'Kim & Associates',
  docs: [
    { id: '1', name: 'W-2 from Main Employer', required: true },
    { id: '2', name: 'W-2 from Employer 2', required: true },
    { id: '3', name: '1099-INT Bank Interest', required: false },
    { id: '4', name: 'Mortgage Interest Statement (1098)', required: false },
    { id: '5', name: 'Prior Year Tax Return', required: true },
  ]
}

export default function UploadPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params)
  const storageKey = `docdrop_upload_${token}`

  const [docs, setDocs] = useState<Doc[]>(
    mockRequest.docs.map(d => ({ ...d, submitted: false }))
  )
  const [uploading, setUploading] = useState<string | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem(storageKey)
    if (saved) {
      try { setDocs(JSON.parse(saved)) } catch { /* ignore */ }
    }
  }, [storageKey])

  function saveDocs(updated: Doc[]) {
    setDocs(updated)
    localStorage.setItem(storageKey, JSON.stringify(updated))
  }

  function handleFileChange(docId: string, e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(docId)
    setTimeout(() => {
      const updated = docs.map(d =>
        d.id === docId ? { ...d, submitted: true, filename: file.name } : d
      )
      saveDocs(updated)
      setUploading(null)
    }, 800)
  }

  const submitted = docs.filter(d => d.submitted).length
  const total = docs.length
  const pct = Math.round((submitted / total) * 100)
  const allDone = submitted === total

  return (
    <div className="min-h-screen" style={{backgroundColor: '#f8fafc'}}>
      {/* Header */}
      <header className="text-white py-4 px-4 shadow-lg" style={{backgroundColor: '#1e3a5f'}}>
        <div className="max-w-2xl mx-auto flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="font-bold text-white">DocDrop</span>
          </Link>
          <span className="text-blue-300 text-sm ml-1">Secure Document Upload</span>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Greeting */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0" style={{backgroundColor: '#1e3a5f', color: 'white'}}>
              {mockRequest.clientName.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h1 className="text-xl font-bold mb-1" style={{color: '#1e3a5f'}}>
                Hi {mockRequest.clientName}!
              </h1>
              <p className="text-gray-600 text-sm leading-relaxed">
                <strong>{mockRequest.accountantName}</strong> ({mockRequest.firm}) has requested the following documents for your <strong>2025 tax return</strong>.
                Upload each document below — your progress is saved automatically.
              </p>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="font-semibold text-gray-700">
              {submitted} of {total} documents submitted
            </span>
            <span className="text-sm font-bold" style={{color: submitted === total ? '#059669' : '#1e3a5f'}}>
              {pct}%
            </span>
          </div>
          <div className="bg-gray-100 rounded-full h-3">
            <div
              className="h-3 rounded-full transition-all duration-500"
              style={{width: `${pct}%`, backgroundColor: allDone ? '#059669' : '#1e3a5f'}}
            />
          </div>
          {allDone && (
            <p className="mt-3 text-sm font-medium" style={{color: '#059669'}}>
              ✅ All documents submitted! {mockRequest.accountantName} will review and be in touch.
            </p>
          )}
        </div>

        {/* Document list */}
        <div className="space-y-3">
          {docs.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-xl p-5 shadow-sm border transition-all"
              style={{borderColor: doc.submitted ? '#059669' : '#e5e7eb'}}
            >
              <div className="flex items-center gap-4">
                {/* Status icon */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: doc.submitted ? '#d1fae5' : '#f3f4f6',
                  }}
                >
                  {doc.submitted ? (
                    <svg className="w-5 h-5" style={{color: '#059669'}} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-gray-900">{doc.name}</span>
                    {doc.required && (
                      <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{backgroundColor: '#fef3c7', color: '#92400e'}}>Required</span>
                    )}
                  </div>
                  {doc.submitted && doc.filename && (
                    <div className="flex items-center gap-1 mt-1">
                      <svg className="w-3.5 h-3.5 flex-shrink-0" style={{color: '#059669'}} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-xs truncate" style={{color: '#059669'}}>{doc.filename}</span>
                    </div>
                  )}
                </div>

                {/* Upload button */}
                <div className="flex-shrink-0">
                  {doc.submitted ? (
                    <label className="cursor-pointer text-xs text-gray-400 hover:text-gray-600 underline">
                      Replace
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png,.heic"
                        className="hidden"
                        onChange={e => handleFileChange(doc.id, e)}
                      />
                    </label>
                  ) : (
                    <label
                      className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium"
                      style={{backgroundColor: uploading === doc.id ? '#6b7280' : '#059669'}}
                    >
                      {uploading === doc.id ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Uploading...
                        </>
                      ) : (
                        <>
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                          </svg>
                          Upload
                        </>
                      )}
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png,.heic"
                        className="hidden"
                        disabled={uploading !== null}
                        onChange={e => handleFileChange(doc.id, e)}
                      />
                    </label>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-8 text-center text-sm text-gray-400">
          <div className="flex items-center justify-center gap-2 mb-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            Encrypted &amp; secure. Files shared only with {mockRequest.firm}.
          </div>
          <span>Powered by </span>
          <Link href="/" className="font-medium" style={{color: '#059669'}}>DocDrop</Link>
        </div>
      </div>
    </div>
  )
}
