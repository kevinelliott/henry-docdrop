import Stripe from 'stripe'
import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  const { plan } = await req.json()

  if (!process.env.STRIPE_SECRET_KEY) {
    return Response.json({
      error: 'Stripe not configured',
      message: 'Add STRIPE_SECRET_KEY to your environment variables to enable payments',
      setup_url: 'https://dashboard.stripe.com/apikeys'
    }, { status: 503 })
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

  const prices: Record<string, string> = {
    starter: process.env.STRIPE_STARTER_PRICE_ID || 'price_placeholder_starter',
    pro: process.env.STRIPE_PRO_PRICE_ID || 'price_placeholder_pro'
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{ price: prices[plan], quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'}/pricing`
  })

  return Response.json({ url: session.url })
}
