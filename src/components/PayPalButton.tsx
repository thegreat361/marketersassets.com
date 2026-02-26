import { useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useNavigate } from 'react-router-dom'

const PAYPAL_CLIENT_ID = 'AbGxElcYVpXNjDf3KgmkjLz9At4f1nkWVexwbmyglSQMhsGfiODcrzadtESGaZ6zv7gIsJAzHZu-RGJ-'
const EDGE_FN_BASE = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/paypal-checkout`

interface PayPalButtonProps {
  planId: string
  label?: string
  className?: string
}

declare global {
  interface Window {
    paypal?: any
  }
}

export default function PayPalButton({ planId, label = 'Get Started', className = '' }: PayPalButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()
  const rendered = useRef(false)

  useEffect(() => {
    if (rendered.current) return
    rendered.current = true

    const scriptId = 'paypal-sdk'

    const init = () => {
      if (!window.paypal || !containerRef.current) return

      setLoading(false)

      window.paypal.Buttons({
        style: {
          layout: 'vertical',
          color: 'gold',
          shape: 'rect',
          label: 'pay',
          height: 48,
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
        onApprove: async (_data: any, actions: any) => {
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
        onCancel: () => {
          setError('Payment cancelled.')
        },
      }).render(containerRef.current)
    }

    if (window.paypal) {
      init()
      return
    }

    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script')
      script.id = scriptId
      script.src = `https://www.paypal.com/sdk/js?client-id=${PAYPAL_CLIENT_ID}&currency=USD&intent=capture`
      script.async = true
      script.onload = init
      script.onerror = () => setError('Failed to load PayPal.')
      document.body.appendChild(script)
    } else {
      const interval = setInterval(() => {
        if (window.paypal) {
          clearInterval(interval)
          init()
        }
      }, 100)
    }
  }, [planId])

  if (success) {
    return (
      <div className="w-full py-3 px-6 rounded-lg bg-green-600 text-white font-bold text-center text-sm">
        Payment Successful! Redirecting...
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
