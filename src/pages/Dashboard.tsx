import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Search, Zap, Radio, Shield, LogOut, Trophy, Menu, X } from 'lucide-react'
import AssetVault from '../components/AssetVault'
import Logo from '../components/Logo'

export default function Dashboard() {
  const { profile, signOut } = useAuth()
  const navigate = useNavigate()
  const [selectedPillar, setSelectedPillar] = useState('intelligence')
  const [exportLoading, setExportLoading] = useState(false)
  const [showPillarMenu, setShowPillarMenu] = useState(false)
  const [showModuleMenu, setShowModuleMenu] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('status') === 'success') {
      navigate('/success')
      window.history.replaceState({}, '', '/dashboard')
    }
  }, [])

  const pillars = {
    intelligence: {
      icon: Search,
      modules: [
        'Predictive Saturation Filter 🔬',
        'Research Module',
        'AIO Optimization',
        'SEO/SEM',
        'Content Planning',
        'Data Governance',
        'Cultural Localization',
        'Emerging Tech'
      ]
    },
    fabrication: {
      icon: Zap,
      modules: [
        'Zero-Fee Batch Engine ⚡',
        'VSL Script Forge',
        '4K Avatar Render',
        'Hybrid App Builder',
        'VSL Multi-Shot',
        'Direct Response Copy',
        'Landing Page Engine',
        'Ad Creative Lab',
        'Dynamic Offer Builder',
        'Email Sequence Sync',
        'Lead Magnet Studio',
        'Asset Brand Kit'
      ]
    },
    distribution: {
      icon: Radio,
      modules: [
        'Email System',
        'Social Media',
        'Ad Deployment',
        'Cold Outreach',
        'Omnichannel',
        'Automation Workflows',
        'CRM',
        'E-Commerce Funnels'
      ]
    },
    fortress: {
      icon: Shield,
      modules: [
        'Sovereign Export',
        'Data Risk Management',
        'Sustainability Tracker',
        'Ethical AI Vault'
      ]
    },
    assetvault: {
      icon: Trophy,
      modules: [
        'Asset Tracking',
        'Performance Verification',
        'WhatsApp Sharing',
        'Authority Protocol'
      ]
    }
  }

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  async function handleExport() {
    if (!profile?.is_sovereign) {
      alert('Sovereign access required. Upgrade to unlock export functionality.')
      return
    }

    setExportLoading(true)
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/sovereign-export`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ userId: profile.id })
        }
      )

      if (!response.ok) throw new Error('Export failed')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `sovereign-export-${Date.now()}.zip`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)

      navigate('/success')
    } catch (error) {
      alert('Export failed. Please try again.')
    } finally {
      setExportLoading(false)
    }
  }

  const currentPillar = pillars[selectedPillar as keyof typeof pillars]
  const PillarIcon = currentPillar.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-red-900/20 text-white">
      <nav className="border-b border-gold-500/20 px-4 sm:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowPillarMenu(!showPillarMenu)}
            className="lg:hidden text-gold-500 hover:text-gold-400 transition"
          >
            <Menu size={24} />
          </button>
          <Logo size="md" />
        </div>
        <div className="flex items-center gap-4">
          {profile?.is_affiliate && (
            <button
              onClick={() => navigate('/affiliate')}
              className="flex items-center gap-2 text-gold-500 hover:text-gold-400 transition text-sm font-bold"
            >
              <Trophy size={20} />
              <span className="hidden sm:inline">Affiliate Dashboard</span>
            </button>
          )}
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition"
          >
            <LogOut size={20} />
            <span className="text-sm hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </nav>

      <div className="flex h-[calc(100vh-73px)] relative">
        {/* Mobile Pillar Menu Overlay */}
        {showPillarMenu && (
          <div
            className="lg:hidden fixed inset-0 bg-black/80 z-40"
            onClick={() => setShowPillarMenu(false)}
          />
        )}

        {/* Pillar Sidebar */}
        <aside className={`
          ${showPillarMenu ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 transition-transform duration-300
          fixed lg:static top-[73px] left-0 bottom-0 z-50
          w-20 bg-black/50 border-r border-gold-500/20 flex flex-col items-center py-8 gap-6
        `}>
          {Object.entries(pillars).map(([key, { icon: Icon }]) => (
            <button
              key={key}
              onClick={() => {
                setSelectedPillar(key)
                setShowPillarMenu(false)
                setShowModuleMenu(true)
              }}
              className={`p-4 rounded-xl transition ${
                selectedPillar === key
                  ? 'bg-gradient-to-br from-red-600 to-purple-600 shadow-lg'
                  : 'bg-gray-800/50 hover:bg-gray-700/50'
              }`}
              title={key}
            >
              <Icon size={24} />
            </button>
          ))}
        </aside>

        {/* Mobile Module Menu Overlay */}
        {showModuleMenu && (
          <div
            className="lg:hidden fixed inset-0 bg-black/80 z-40"
            onClick={() => setShowModuleMenu(false)}
          />
        )}

        {/* Module Sidebar */}
        <aside className={`
          ${showModuleMenu ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 transition-transform duration-300
          fixed lg:static top-[73px] left-0 bottom-0 z-50
          w-80 bg-black/30 border-r border-gold-500/20 p-6 overflow-y-auto
        `}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <PillarIcon size={28} className="text-gold-500" />
              <h2 className="text-2xl font-bold capitalize text-gold-500">
                {selectedPillar}
              </h2>
            </div>
            <button
              onClick={() => setShowModuleMenu(false)}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          <div className="space-y-3">
            {currentPillar.modules.map((mod, idx) => (
              <button
                key={idx}
                className="w-full text-left px-4 py-3 bg-purple-900/20 hover:bg-purple-800/30 border border-purple-500/20 hover:border-purple-500/40 rounded-lg transition text-sm"
                onClick={() => setShowModuleMenu(false)}
              >
                {mod}
              </button>
            ))}
          </div>
        </aside>

        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          <button
            onClick={() => setShowModuleMenu(true)}
            className="lg:hidden mb-4 bg-gold-500 hover:bg-gold-400 text-black font-bold px-4 py-2 rounded-lg flex items-center gap-2 transition"
          >
            <Menu size={20} />
            <span>Modules</span>
          </button>
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-r from-gold-600 to-red-600 p-4 sm:p-6 rounded-2xl mb-6 sm:mb-8">
              <h1 className="text-2xl sm:text-3xl font-black text-black mb-2">
                Command Center
              </h1>
              <div className="text-black/80 font-bold text-base sm:text-lg">
                {profile?.is_sovereign ? '⚡ COMPLETE OWNERSHIP ACTIVE' : '🔒 Ownership Locked'}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              <div className="bg-black/50 border border-gold-500/30 p-4 sm:p-6 rounded-xl">
                <div className="text-black text-xs sm:text-sm mb-2">Monthly Savings</div>
                <div className="text-2xl sm:text-3xl font-black text-gold-500">
                  +$6,801.00
                </div>
              </div>

              <div className="bg-black/50 border border-purple-500/30 p-4 sm:p-6 rounded-xl">
                <div className="text-black text-xs sm:text-sm mb-2">Content Capacity</div>
                <div className="text-2xl sm:text-3xl font-black text-purple-500">
                  Unlimited
                </div>
              </div>

              <div className="bg-black/50 border border-red-500/30 p-4 sm:p-6 rounded-xl">
                <div className="text-black text-xs sm:text-sm mb-2">Ownership Status</div>
                <div className="text-2xl sm:text-3xl font-black text-red-500">
                  {profile?.is_sovereign ? 'OWNED' : 'LOCKED'}
                </div>
              </div>
            </div>

            {selectedPillar === 'fortress' && (
              <div className="bg-black/70 border-2 border-gold-500 p-4 sm:p-8 rounded-2xl">
                <h2 className="text-xl sm:text-2xl font-black text-gold-500 mb-4 sm:mb-6">
                  🏰 Sovereign Export Terminal
                </h2>

                {profile?.is_sovereign ? (
                  <>
                    <div className="bg-black p-4 sm:p-6 rounded-xl mb-4 sm:mb-6 font-mono text-xs sm:text-sm text-green-500 space-y-2">
                      <div>&gt; Initiating ownership export...</div>
                      <div>&gt; Packaging complete source code...</div>
                      <div>&gt; Generating legal ownership deed ID: MA-OWN-{profile.id.slice(0, 8)}...</div>
                      <div>&gt; Export package ready for download</div>
                    </div>

                    <button
                      onClick={handleExport}
                      disabled={exportLoading}
                      className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black font-black px-6 sm:px-12 py-4 sm:py-6 rounded-xl uppercase animate-pulse transition disabled:opacity-50 text-sm sm:text-base"
                    >
                      {exportLoading ? 'Generating Export Package...' : 'Download Source Code + Ownership Deed'}
                    </button>

                    <div className="mt-4 text-center text-gray-400 text-xs sm:text-sm">
                      Total Exports: {profile.total_exports}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8 sm:py-12">
                    <div className="text-4xl sm:text-6xl mb-4">🔒</div>
                    <h3 className="text-xl sm:text-2xl font-bold text-red-500 mb-4">
                      Sovereign Access Required
                    </h3>
                    <p className="text-sm sm:text-base text-black mb-6">
                      Upgrade to unlock complete platform ownership with full source code access and legal documentation.
                    </p>
                    <button className="bg-gradient-to-r from-purple-600 to-red-600 hover:from-purple-500 hover:to-red-500 text-white font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-xl uppercase transition text-sm sm:text-base">
                      Upgrade to Sovereign
                    </button>
                  </div>
                )}
              </div>
            )}

            {selectedPillar === 'assetvault' && (
              <AssetVault />
            )}

            {selectedPillar !== 'fortress' && selectedPillar !== 'assetvault' && (
              <div className="bg-black/50 border border-purple-500/20 p-8 sm:p-12 rounded-2xl text-center">
                <PillarIcon size={48} className="sm:hidden mx-auto mb-4 text-gold-500" />
                <PillarIcon size={64} className="hidden sm:block mx-auto mb-6 text-gold-500" />
                <p className="text-lg sm:text-xl text-gray-400">
                  Select a module from the sidebar to begin.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
