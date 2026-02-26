import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CheckCircle, TrendingUp, Calendar, User, ArrowLeft, AlertCircle } from 'lucide-react'

interface Asset {
  asset_id: string
  asset_type: string
  niche: string
  performance_status: string
  description: string
  created_at: string
  shared_count: number
}

export default function AssetVerification() {
  const { assetId } = useParams()
  const navigate = useNavigate()
  const [asset, setAsset] = useState<Asset | null>(null)
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState('')

  useEffect(() => {
    loadAsset()
  }, [assetId])

  async function loadAsset() {
    if (!assetId) return

    try {
      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/verify-asset?asset_id=${encodeURIComponent(assetId)}`
      const res = await fetch(url, {
        headers: { 'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}` }
      })
      const json = await res.json()
      if (!res.ok) {
        setFetchError(json.error || `Server error: ${res.status}`)
      } else if (json.asset) {
        setAsset(json.asset)
      }
    } catch (err: any) {
      setFetchError(err?.message || 'Network error — unable to verify asset.')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-red-900/20 flex items-center justify-center">
        <div className="text-gold-500 text-xl animate-pulse">
          Verifying Asset...
        </div>
      </div>
    )
  }

  if (!asset) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900/20 to-red-900/20 flex items-center justify-center p-8">
        <div className="max-w-md text-center">
          <AlertCircle size={56} className="mx-auto mb-4 text-red-500" />
          <h1 className="text-3xl font-black text-red-500 mb-4">
            {fetchError ? 'Verification Failed' : 'Asset Not Found'}
          </h1>
          {fetchError ? (
            <div className="mb-6 bg-red-950/60 border border-red-500/40 text-red-300 text-sm px-5 py-3 rounded-xl text-left">
              <span className="font-bold block mb-1">Error:</span> {fetchError}
            </div>
          ) : (
            <p className="text-gray-400 mb-6">
              The asset you're looking for doesn't exist or has been removed.
            </p>
          )}
          <button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-500 hover:to-yellow-400 text-black font-bold px-8 py-3 rounded-xl transition"
          >
            Go to Homepage
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-red-900/20 text-white">
      <nav className="border-b border-gold-500/20 px-8 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <h1 className="text-gold-500 text-xl font-black tracking-widest">
            MARKETERSASSETS.COM
          </h1>
          <button
            onClick={() => navigate('/')}
            className="text-gray-400 hover:text-gold-500 flex items-center gap-2 transition"
          >
            <ArrowLeft size={20} />
            <span className="text-sm">Home</span>
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-8 py-16">
        <div className="bg-gradient-to-br from-green-900/30 to-black border-2 border-green-500 p-8 rounded-2xl mb-8 text-center">
          <CheckCircle size={64} className="mx-auto mb-4 text-green-500" />
          <h1 className="text-4xl font-black text-white mb-2">
            ✓ VERIFIED ASSET
          </h1>
          <p className="text-green-400 font-bold">
            This marketing asset has been registered in the Marketers Assets Vault
          </p>
        </div>

        <div className="bg-black/70 border border-gold-500 p-8 rounded-2xl mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-3xl font-black text-gold-500 mb-2">
                {asset.asset_type}
              </h2>
              <div className="flex items-center gap-2 text-purple-400">
                <span className="text-sm">Niche:</span>
                <span className="font-bold">{asset.niche}</span>
              </div>
            </div>
            <div className="bg-purple-900/50 border border-purple-500 px-4 py-2 rounded-xl">
              <div className="flex items-center gap-2 text-purple-400">
                <TrendingUp size={20} />
                <span className="font-bold">{asset.performance_status}</span>
              </div>
            </div>
          </div>

          {asset.description && (
            <div className="mb-6 pb-6 border-b border-gold-500/20">
              <h3 className="text-lg font-bold text-white mb-2">Description</h3>
              <p className="text-black bg-white/90 px-4 py-2 rounded-lg">{asset.description}</p>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-purple-900/20 border border-purple-500/30 p-4 rounded-xl">
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <Calendar size={16} />
                <span>Created</span>
              </div>
              <div className="text-white font-bold">
                {new Date(asset.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>

            <div className="bg-gold-900/20 border border-gold-500/30 p-4 rounded-xl">
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <User size={16} />
                <span>Authority Shares</span>
              </div>
              <div className="text-white font-bold">
                {asset.shared_count} times
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gold-500/20">
            <div className="bg-red-900/20 border border-red-500/30 p-4 rounded-xl">
              <p className="text-gray-300 text-sm">
                <strong className="text-red-400">Asset ID:</strong> {asset.asset_id}
              </p>
              <p className="text-gray-500 text-xs mt-2">
                This ID proves authenticity and can be verified anytime at marketersassets.com
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-900/30 to-red-900/30 border border-gold-500 p-8 rounded-2xl text-center">
          <h3 className="text-2xl font-black text-gold-500 mb-4">
            Want to Build Your Own Asset Vault?
          </h3>
          <p className="text-black mb-6 bg-white/90 px-4 py-2 rounded-lg">
            Join operators who are building sovereign marketing empires with verified performance tracking
            and WhatsApp authority protocol.
          </p>
          <button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-red-600 to-purple-700 hover:from-red-500 hover:to-purple-600 text-white font-black px-12 py-4 rounded-xl uppercase tracking-wider transition"
          >
            Get Started Now
          </button>
        </div>

        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>
            Powered by <span className="text-gold-500 font-bold">Sovereign AI Marketing OS</span>
          </p>
          <p className="mt-2">
            © 2026 MarketersAssets.com — Operators building for operators
          </p>
        </div>
      </div>
    </div>
  )
}
