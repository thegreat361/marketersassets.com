import { useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useNavigate } from 'react-router-dom'

const PAYPAL_CLIENT_ID = 'AbGxElcYVpXNjDf3KgmkjLz9At4f1nkWVexwbmyglSQMhsGfiODcrzadtESGaZ6zv7gIsJAzHZu-RGJ-'
const EDGE_FN_BASE = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/paypal-checkout`

const SUBSCRIPTION_PLANS = new Set(['starter', 'pro', 'elite', 'agency'])

interface PayPalButtonProps {
  planId: string
  label?: string
  className?: string
}

declare global {
  interface Window {
    paypal?: any
    paypalScriptLoading?: boolean
    paypalScriptLoaded?: boolean
    paypalScriptCallbacks?: Array<() => void>
  }
}

function loadPayPalScript(vault: boolean): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.paypalScriptLoaded) {
      resolve()
      return
    }
    if (window.paypalScriptLoading) {
      window.paypalScriptCallbacks = window.paypalScriptCallbacks || []
      window.paypalScriptCallbacks.push(resolve)
      return
    }
    window.paypalScriptLoading = true
    window.paypalScriptCallbacks = window.paypalScriptCallbacks || []

    const existing = document.getElementById('paypal-sdk')
    if (existing) existing.remove()

    const vaultParam = vault ? '&vault=true&intent=subscription' : '&intent=capture'
    const script = document.createElement('script')
    script.id = 'paypal-sdk'
    script.src = `https://www.paypal.com/sdk/js?client-id=${PAYPAL_CLIENT_ID}&currency=USD${vaultParam}`
    script.async = true
    script.onload = () => {
      window.paypalScriptLoaded = true
      window.paypalScriptLoading = false
      resolve()
      ;(window.paypalScriptCallbacks || []).forEach(cb => cb())
      window.paypalScriptCallbacks = []
    }
    script.onerror = () => {
      window.paypalScriptLoading = false
      reject(new Error('Failed to load PayPal.'))
    }
    document.body.appendChild(script)
  })
}

export default function PayPalButton({ planId, label = 'Get Started', className = '' }: PayPalButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()
  const rendered = useRef(false)

  const isSubscription = SUBSCRIPTION_PLANS.has(planId)

  useEffect(() => {
    if (rendered.current) return
    rendered.current = true

    loadPayPalScript(isSubscription)
      .then(() => {
        if (!window.paypal || !containerRef.current) return
        setLoading(false)

        if (isSubscription) {
          window.paypal.Buttons({
            style: {
              layout: 'vertical',
              color: 'gold',
              shape: 'rect',
              label: 'subscribe',
              height: 45,
            },
            createSubscription: async () => {
              const { data: { session } } = await supabase.auth.getSession()
              const userId = session?.user?.id || null
              const res = await fetch(`${EDGE_FN_BASE}/create-order`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
                },
                body: JSON.stringify({ planId, userId }),
              })
              const data = await res.json()
              if (!res.ok || !data.subscriptionId) throw new Error(data.error || 'Failed to create subscription')
              return data.subscriptionId
            },
            onApprove: async (data: any) => {
              const { data: { session } } = await supabase.auth.getSession()
              const userId = session?.user?.id || null
              const res = await fetch(`${EDGE_FN_BASE}/activate-subscription`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
                },
                body: JSON.stringify({ subscriptionId: data.subscriptionID, userId }),
              })
              const result = await res.json()
              if (result.success || result.status === 'pending') {
                setSuccess(true)
                setTimeout(() => navigate('/success'), 1500)
              } else {
                setError('Subscription activation failed. Please contact support.')
              }
            },
            onError: (err: any) => {
              console.error('PayPal error', err)
              setError('Payment failed. Please try again.')
            },
            onCancel: () => setError('Payment cancelled.'),
          }).render(containerRef.current)
        } else {
          window.paypal.Buttons({
            style: {
              layout: 'vertical',
              color: 'gold',
              shape: 'rect',
              label: 'pay',
              height: 45,
            },
            createOrder: async () => {
              const { data: { session } } = await supabase.auth.getSession()
              const userId = session?.user?.id || null
              const res = await fetch(`${EDGE_FN_BASE}/create-order`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
                },
                body: JSON.stringify({ planId, userId }),
              })
              const data = await res.json()
              if (!res.ok || !data.orderId) throw new Error(data.error || 'Failed to create order')
              return data.orderId
            },
            onApprove: async (_data: any) => {
              const { data: { session } } = await supabase.auth.getSession()
              const userId = session?.user?.id || null
              const res = await fetch(`${EDGE_FN_BASE}/capture-order`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
                },
                body: JSON.stringify({ paypalOrderId: _data.orderID, userId }),
              })
              const result = await res.json()
              if (result.success) {
                setSuccess(true)
                setTimeout(() => navigate('/success'), 1500)
              } else {
                setError('Payment capture failed. Please contact support.')
              }
            },
            onError: (err: any) => {
              console.error('PayPal error', err)
              setError('Payment failed. Please try again.')
            },
            onCancel: () => setError('Payment cancelled.'),
          }).render(containerRef.current)
        }
      })
      .catch(err => {
        setLoading(false)
        setError(err.message || 'Failed to load PayPal.')
      })
  }, [planId])

  if (success) {
    return (
      <div className="w-full py-3 px-6 rounded-lg bg-green-600 text-white font-bold text-center text-sm">
        {isSubscription ? 'Subscription Active! Redirecting...' : 'Payment Successful! Redirecting...'}
      </div>
    )
  }

  return (
    <div className="w-full">
      {loading && (
        <div className={`w-full py-3 px-6 rounded-lg font-bold text-center text-sm animate-pulse bg-[#B8860B]/80 text-black ${className}`}>
          {label}
        </div>
      )}
      <div ref={containerRef} className={loading ? 'hidden' : ''} />
      {error && (
        <p className="mt-2 text-red-400 text-xs text-center">{error}</p>
      )}
    </div>
  )
}
