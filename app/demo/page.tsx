'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Doc {
  id: string
  name: string
  submitted: boolean
  filename?: string
}

interface Client {
  id: string
  name: string
  email: string
  docs: Doc[]
}

const defaultClients: Client[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    docs: [
      { id: 'd1', name: 'W-2 from Main Employer', submitted: true, filename: 'w2_main.pdf' },
      { id: 'd2', name: 'W-2 from Employer 2', submitted: false },
      { id: 'd3', name: '1099-INT Bank Interest', submitted: true, filename: '1099_int.pdf' },
      { id: 'd4', name: 'Bank Statement (Dec)', submitted: false },
      { id: 'd5', name: 'Prior Year Return', submitted: true, filename: '2023_return.pdf' },
    ]
  },
  {
    id: '2',
    name: 'Mike Chen',
    email: 'mike@example.com',
    docs: [
      { id: 'd1', name: 'W-2 from Employer', submitted: true, filename: 'w2.pdf' },
      { id: 'd2', name: '1099-DIV Dividends', submitted: true, filename: '1099_div.pdf' },
      { id: 'd3', name: 'Mortgage Interest Statement', submitted: true, filename: '1098.pdf' },
      { id: 'd4', name: 'Charitable Donations', submitted: true, filename: 'donations.pdf' },
      { id: 'd5', name: 'Prior Year Return', submitted: true, filename: '2023_return.pdf' },
    ]
  },
  {
    id: '3',
    name: 'Rebecca Torres',
    email: 'rebecca@example.com',
    docs: [
      { id: 'd1', name: 'W-2 from Employer', submitted: false },
      { id: 'd2', name: '1099-NEC Freelance', submitted: false },
      { id: 'd3', name: 'Business Expenses', submitted: false },
      { id: 'd4', name: 'Home Office Photos', submitted: false },
      { id: 'd5', name: 'Prior Year Return', submitted: false },
    ]
  },
]

function getStatus(client: Client) {
  const total = client.docs.length
  const submitted = client.docs.filter(d => d.submitted).length
  if (submitted === total) return 'complete'
  if (submitted === 0) return 'not_started'
  return 'in_progress'
}

function generateToken(clientId: string) {
  return `tok_${clientId}_${Math.random().toString(36).slice(2, 8)}`
}

export default function DemoPage() {
  const [clients, setClients] = useState<Client[]>(defaultClients)
  const [toast, setToast] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [newClient, setNewClient] = useState({ name: '', email: '' })
  const [selectedDocs, setSelectedDocs] = useState<string[]>([
    'W-2 from Main Employer',
    '1099-INT Bank Interest',
    'Prior Year Return',
  ])
  const [docInput, setDocInput] = useState('')
  const [tokens] = useState<Record<string, string>>({
    '1': generateToken('1'),
    '2': generateToken('2'),
    '3': generateToken('3'),
  })

  useEffect(() => {
    const saved = localStorage.getItem('docdrop_demo_clients')
    if (saved) {
      try { setClients(JSON.parse(saved)) } catch { /* ignore */ }
    }
  }, [])

  function saveClients(updated: Client[]) {
    setClients(updated)
    localStorage.setItem('docdrop_demo_clients', JSON.stringify(updated))
  }

  function showToast(msg: string) {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  function sendReminder(client: Client) {
    showToast(`Reminder sent to ${client.name} ✓`)
  }

  function createRequest() {
    if (!newClient.name || !newClient.email) return
    const id = Date.now().toString()
    const client: Client = {
      id,
      name: newClient.name,
      email: newClient.email,
      docs: selectedDocs.map((name, i) => ({ id: `d${i}`, name, submitted: false }))
    }
    saveClients([...clients, client])
    setShowModal(false)
    setNewClient({ name: '', email: '' })
    showToast(`Request created for ${newClient.name}`)
  }

  const totalComplete = clients.filter(c => getStatus(c) === 'complete').length
  const totalInProgress = clients.filter(c => getStatus(c) === 'in_progress').length
  const totalNotStarted = clients.filter(c => getStatus(c) === 'not_started').length

  return (
    <div className="min-h-screen" style={{backgroundColor: '#f8fafc'}}>
      {/* Header */}
      <header className="text-white shadow-lg" style={{backgroundColor: '#1e3a5f'}}>
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Link href="/" className="text-xl font-bold text-white">DocDrop</Link>
                <span className="text-blue-300 text-sm">/ Demo</span>
              </div>
              <p className="text-blue-200 text-sm">2025 Tax Season Dashboard</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-blue-800 rounded-lg px-3 py-1.5 text-sm">
                <span className="text-blue-300">Logged in as: </span>
                <span className="text-white font-medium">Jennifer Kim, CPA</span>
              </div>
              <button
                onClick={() => setShowModal(true)}
                className="px-4 py-2 rounded-lg font-semibold text-sm text-white"
                style={{backgroundColor: '#059669'}}
              >
                + Create New Request
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Demo banner */}
        <div className="mb-6 rounded-xl p-4 border flex items-center gap-3" style={{backgroundColor: '#fffbeb', borderColor: '#fbbf24'}}>
          <svg className="w-5 h-5 flex-shrink-0" style={{color: '#d97706'}} fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span className="text-sm" style={{color: '#92400e'}}>
            <strong>Demo mode:</strong> All data is stored in your browser. No account required.
            <Link href="/signup" className="underline ml-1 font-medium">Join the waitlist</Link> to get real DocDrop access.
          </span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Clients', value: clients.length, color: '#1e3a5f' },
            { label: 'Complete', value: totalComplete, color: '#059669' },
            { label: 'In Progress', value: totalInProgress, color: '#d97706' },
            { label: 'Not Started', value: totalNotStarted, color: '#dc2626' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="text-3xl font-bold mb-1" style={{color: stat.color}}>{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Client Cards */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold" style={{color: '#1e3a5f'}}>Client Requests</h2>
          {clients.map((client) => {
            const status = getStatus(client)
            const submitted = client.docs.filter(d => d.submitted).length
            const total = client.docs.length
            const pct = Math.round((submitted / total) * 100)
            const token = tokens[client.id] || generateToken(client.id)
            const pending = client.docs.filter(d => !d.submitted)

            return (
              <div key={client.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-bold text-lg" style={{color: '#1e3a5f'}}>{client.name}</h3>
                      {status === 'complete' && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{backgroundColor: '#d1fae5', color: '#065f46'}}>✅ Complete</span>
                      )}
                      {status === 'in_progress' && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{backgroundColor: '#fef3c7', color: '#92400e'}}>In Progress</span>
                      )}
                      {status === 'not_started' && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{backgroundColor: '#fee2e2', color: '#991b1b'}}>Not Started</span>
                      )}
                    </div>
                    <div className="text-sm text-gray-500 mb-3">{client.email}</div>

                    {/* Progress bar */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex-1 bg-gray-100 rounded-full h-2">
                        <div
                          className="h-2 rounded-full transition-all"
                          style={{width: `${pct}%`, backgroundColor: status === 'complete' ? '#059669' : '#1e3a5f'}}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-600 flex-shrink-0">{submitted}/{total} docs</span>
                    </div>

                    {pending.length > 0 && (
                      <div className="text-xs text-gray-500">
                        <span className="font-medium">Pending: </span>
                        {pending.map(d => d.name).join(', ')}
                      </div>
                    )}

                    {/* Upload link */}
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-xs text-gray-400">Upload link:</span>
                      <code className="text-xs bg-gray-50 border border-gray-200 rounded px-2 py-0.5 text-gray-600">
                        docdrop.app/upload/{token}
                      </code>
                      <Link
                        href={`/upload/${token}`}
                        className="text-xs underline font-medium"
                        style={{color: '#059669'}}
                      >
                        Preview →
                      </Link>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    {status !== 'complete' && (
                      <button
                        onClick={() => sendReminder(client)}
                        className="px-4 py-2 text-sm font-medium rounded-lg border-2 hover:bg-gray-50 transition-colors whitespace-nowrap"
                        style={{borderColor: '#1e3a5f', color: '#1e3a5f'}}
                      >
                        Send Reminder
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Create Request Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold" style={{color: '#1e3a5f'}}>Create New Request</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Client Name</label>
                <input
                  type="text"
                  value={newClient.name}
                  onChange={e => setNewClient(p => ({...p, name: e.target.value}))}
                  placeholder="e.g. John Smith"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
                  style={{'--tw-ring-color': '#059669'} as React.CSSProperties}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Client Email</label>
                <input
                  type="email"
                  value={newClient.email}
                  onChange={e => setNewClient(p => ({...p, email: e.target.value}))}
                  placeholder="john@example.com"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Document Checklist</label>
                <div className="space-y-2 mb-3">
                  {selectedDocs.map((doc) => (
                    <div key={doc} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                      <span className="text-sm text-gray-700">{doc}</span>
                      <button
                        onClick={() => setSelectedDocs(prev => prev.filter(d => d !== doc))}
                        className="text-gray-400 hover:text-red-500 ml-2"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={docInput}
                    onChange={e => setDocInput(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && docInput.trim()) {
                        setSelectedDocs(p => [...p, docInput.trim()])
                        setDocInput('')
                      }
                    }}
                    placeholder="Add document..."
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none"
                  />
                  <button
                    onClick={() => {
                      if (docInput.trim()) {
                        setSelectedDocs(p => [...p, docInput.trim()])
                        setDocInput('')
                      }
                    }}
                    className="px-3 py-2 rounded-lg text-white text-sm font-medium"
                    style={{backgroundColor: '#059669'}}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t border-gray-100">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={createRequest}
                disabled={!newClient.name || !newClient.email}
                className="flex-1 px-4 py-2 rounded-lg text-white text-sm font-medium disabled:opacity-50"
                style={{backgroundColor: '#059669'}}
              >
                Create Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 text-white px-5 py-3 rounded-xl shadow-lg font-medium text-sm" style={{backgroundColor: '#059669'}}>
          {toast}
        </div>
      )}
    </div>
  )
}
