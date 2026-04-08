import { createClient } from '@supabase/supabase-js'
import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  const { email, name, firm_name } = await req.json()

  if (!email) {
    return Response.json({ error: 'Email required' }, { status: 400 })
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    console.log('Waitlist signup (no DB):', { email, name, firm_name })
    return Response.json({ success: true, message: 'Logged (no DB configured)' })
  }

  const supabase = createClient(supabaseUrl, supabaseKey)

  const { error } = await supabase
    .from('docdrop_waitlist')
    .insert({ email, name, firm_name })

  if (error && error.code !== '23505') {
    return Response.json({ error: 'Failed to join waitlist' }, { status: 500 })
  }

  return Response.json({ success: true })
}
