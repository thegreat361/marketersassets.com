import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'
import { Share2, Plus, Trophy, TrendingUp, MessageCircle } from 'lucide-react'

interface Asset {
  id: string
  asset_id: string
  asset_type: string
  niche: string
  performance_status: string
  description: string
  shared_count: number
  created_at: string
}

export default function AssetVault() {
  const { profile } = useAuth()
  const [assets, setAssets] = useState<Asset[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newAsset, setNewAsset] = useState({
    asset_type: 'VSL Script',
    niche: '',
    performance_status: '',
    description: ''
  })

  useEffect(() => {
    loadAssets()
  }, [])

  async function loadAssets() {
    if (!profile) return

    const { data, error } = await supabase
      .from('assets')
      .select('*')
      .eq('user_id', profile.id)
      .order('created_at', { ascending: false })

    if (data) {
      setAssets(data)
    }
    setLoading(false)
  }

  async function createAsset() {
    if (!profile || !newAsset.niche || !newAsset.performance_status) {
      alert('Please fill in all required fields')
      return
    }

    const assetId = `MA-VAULT-${Date.now().toString().slice(-6)}`
    const verificationUrl = `${window.location.origin}/verify/${assetId}`

    const { error } = await supabase
      .from('assets')
      .insert({
        user_id: profile.id,
        asset_id: assetId,
        asset_type: newAsset.asset_type,
        niche: newAsset.niche,
        performance_status: newAsset.performance_status,
        description: newAsset.description,
        verification_url: verificationUrl
      })

    if (error) {
      alert('Failed to create asset')
      return
    }

    setNewAsset({
      asset_type: 'VSL Script',
      niche: '',
      performance_status: '',
      description: ''
    })
    setShowCreateForm(false)
    loadAssets()
  }

  async function shareViaWhatsApp(asset: Asset) {
    const message = `🚀 MARKETERS ASSETS - VERIFIED PERFORMANCE

Asset: ${asset.asset_type}
Niche: ${asset.niche}
Status: ${asset.performance_status}

${asset.description ? `Details: ${asset.description}\n\n` : ''}View Performance Audit & Rights: ${window.location.origin}/verify/${asset.asset_id}

---
Built with Sovereign AI Marketing OS
MarketersAssets.com`

    await supabase
      .from('asset_shares')
      .insert({
        asset_id: asset.id,
        user_id: profile?.id,
        shared_via: 'whatsapp'
      })

    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`
    window.open(waUrl, '_blank')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gold-500 animate-pulse">Loading Asset Vault...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-gold-500 flex items-center gap-3">
            <Trophy size={28} className="sm:hidden" />
            <Trophy size={32} className="hidden sm:block" />
            Your Marketing Empire
          </h2>
          <p className="text-sm sm:text-base text-gray-400 mt-2">
            Track and share your verified marketing assets with authority
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-black font-bold px-4 sm:px-6 py-2 sm:py-3 rounded-xl flex items-center gap-2 transition text-sm sm:text-base whitespace-nowrap"
        >
          <Plus size={18} className="sm:hidden" />
          <Plus size={20} className="hidden sm:block" />
          Add Asset
        </button>
      </div>

      {showCreateForm && (
        <div className="bg-black/50 border-2 border-gold-500 p-4 sm:p-6 rounded-xl">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-4">Create New Asset</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Asset Type</label>
              <select
                value={newAsset.asset_type}
                onChange={(e) => setNewAsset({ ...newAsset, asset_type: e.target.value })}
                className="w-full bg-black/70 border border-purple-500/30 text-white px-4 py-3 rounded focus:outline-none focus:border-gold-500"
              >
                <option>VSL Script</option>
                <option>Landing Page</option>
                <option>Ad Creative</option>
                <option>Email Sequence</option>
                <option>Omnichannel Funnel</option>
                <option>Sales Copy</option>
                <option>Lead Magnet</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Niche *</label>
              <input
                type="text"
                value={newAsset.niche}
                onChange={(e) => setNewAsset({ ...newAsset, niche: e.target.value })}
                placeholder="e.g., SaaS, Real Estate, E-commerce"
                className="w-full bg-black/70 border border-purple-500/30 text-white px-4 py-3 rounded focus:outline-none focus:border-gold-500"
                required
              />
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Performance Status *</label>
              <input
                type="text"
                value={newAsset.performance_status}
                onChange={(e) => setNewAsset({ ...newAsset, performance_status: e.target.value })}
                placeholder="e.g., Verified 3.4% Conv, High-Performance, Testing Phase"
                className="w-full bg-black/70 border border-purple-500/30 text-white px-4 py-3 rounded focus:outline-none focus:border-gold-500"
                required
              />
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Description (Optional)</label>
              <textarea
                value={newAsset.description}
                onChange={(e) => setNewAsset({ ...newAsset, description: e.target.value })}
                placeholder="Additional details about this asset..."
                rows={3}
                className="w-full bg-black/70 border border-purple-500/30 text-white px-4 py-3 rounded focus:outline-none focus:border-gold-500"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={createAsset}
                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white font-bold px-6 py-3 rounded-xl transition"
              >
                Create Asset
              </button>
              <button
                onClick={() => setShowCreateForm(false)}
                className="bg-gray-700 hover:bg-gray-600 text-white font-bold px-6 py-3 rounded-xl transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {assets.length === 0 ? (
        <div className="bg-black/30 border border-purple-500/20 p-8 sm:p-12 rounded-xl text-center">
          <Trophy size={48} className="sm:hidden mx-auto mb-4 text-gray-600" />
          <Trophy size={64} className="hidden sm:block mx-auto mb-4 text-gray-600" />
          <p className="text-lg sm:text-xl text-gray-400 mb-4">
            Your Asset Vault is Empty
          </p>
          <p className="text-sm sm:text-base text-gray-500">
            Start tracking your marketing assets by adding your first entry
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {assets.map((asset) => (
            <div
              key={asset.id}
              className="bg-gradient-to-br from-purple-900/30 to-black border-l-4 border-gold-500 p-6 rounded-xl hover:border-gold-400 transition"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {asset.asset_type}
                  </h3>
                  <p className="text-gray-400 text-sm">{asset.niche}</p>
                </div>
                <div className="bg-purple-900/50 border border-purple-500 px-3 py-1 rounded-lg">
                  <div className="flex items-center gap-1 text-purple-400 text-xs">
                    <TrendingUp size={14} />
                    <span>{asset.performance_status}</span>
                  </div>
                </div>
              </div>

              {asset.description && (
                <p className="text-gray-400 text-sm mb-4">{asset.description}</p>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-gold-500/20">
                <div className="text-gray-500 text-xs">
                  <span className="flex items-center gap-1">
                    <Share2 size={12} />
                    Shared {asset.shared_count} times
                  </span>
                </div>
                <button
                  onClick={() => shareViaWhatsApp(asset)}
                  className="bg-green-600 hover:bg-green-500 text-white font-bold px-4 py-2 rounded-lg flex items-center gap-2 transition text-sm"
                >
                  <MessageCircle size={16} />
                  Share via WhatsApp
                </button>
              </div>

              <div className="mt-3 text-xs text-gray-600">
                ID: {asset.asset_id}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
