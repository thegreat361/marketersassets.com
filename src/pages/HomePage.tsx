import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useNavigate, Link } from 'react-router-dom'
import { Search, Zap, Radio, Shield, ChevronRight } from 'lucide-react'
import Footer from '../components/Footer'
import Logo from '../components/Logo'
import ClawAssistant from '../components/ClawAssistant'

export default function HomePage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handlePurchase = (planId: string) => {
    // Redirect to affiliate dashboard for all plans
    // Affiliates should log in first, then access /affiliate
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        })
        if (error) throw error
        navigate('/dashboard')
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (error) throw error
        navigate('/dashboard')
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-red-900/20">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-gold-500 text-black px-4 sm:px-6 py-2 text-xs sm:text-sm font-bold tracking-wider animate-pulse max-w-[90vw] text-center">
        Attention: Affiliates, Media Buyers & Agency Owners Tired of Renting Their Business
      </div>

      <nav className="pt-20 pb-8 px-4 sm:px-8 border-b border-gold-500/20">
        <div className="max-w-7xl mx-auto">
          <Logo size="lg" />
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-20 text-center">
        <div className="inline-block bg-purple-700/30 border border-purple-500 px-6 py-2 mb-8 text-purple-300 text-sm font-bold tracking-wider">
          SOVEREIGN AI MARKETING OS
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
          Stop Renting. Start Owning Assets.
          <span className="block mt-4 text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-gold-500 to-purple-600">
            Without Paying $7K/Month in Subscription Fees
          </span>
        </h2>

        <p className="text-lg sm:text-xl text-white mb-6 max-w-4xl mx-auto leading-relaxed">
          This system generates bulk ad scripts across Meta, TikTok, Google &amp; Snapchat — writes multilingual copy in Arabic &amp; English — clones voices, auto-captions video, builds campaigns, manages your CRM, and produces Flux-powered ad creatives. All inside one sovereign platform you own outright.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto mb-6">
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">Ad Autopilot</div>
            <div className="text-white text-xs text-gray-300">100 ads in one click — 6 platforms</div>
          </div>
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">Voice Forge</div>
            <div className="text-white text-xs text-gray-300">TTS + voice cloning, 10+ languages</div>
          </div>
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">Video Editor</div>
            <div className="text-white text-xs text-gray-300">Auto captions, trim, music &amp; export</div>
          </div>
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">Image Forge</div>
            <div className="text-white text-xs text-gray-300">Flux.1 ad creatives, 6 presets</div>
          </div>
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">Sovereign CRM</div>
            <div className="text-white text-xs text-gray-300">Pipeline, leads, WhatsApp &amp; email</div>
          </div>
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">Ad Launch Pad</div>
            <div className="text-white text-xs text-gray-300">Meta, Google, TikTok campaign briefs</div>
          </div>
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">Arabic Vocal AI</div>
            <div className="text-white text-xs text-gray-300">4 Gulf dialects, pitch &amp; tone analysis</div>
          </div>
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">Asset Vault</div>
            <div className="text-white text-xs text-gray-300">Source code export + ownership deed</div>
          </div>
        </div>

        <p className="text-base text-gray-300 mb-8 max-w-2xl mx-auto">
          Export complete source code with legal ownership deed. Deploy anywhere. Own it forever. No recurring fees.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="bg-black/50 border border-gold-500/30 px-6 py-3 rounded-lg">
            <div className="text-gold-500 font-black text-2xl">34</div>
            <div className="text-gray-400 text-sm">AI Modules</div>
          </div>
          <div className="bg-black/50 border border-gold-500/30 px-6 py-3 rounded-lg">
            <div className="text-gold-500 font-black text-2xl">7</div>
            <div className="text-gray-400 text-sm">Core Pillars</div>
          </div>
          <div className="bg-black/50 border border-gold-500/30 px-6 py-3 rounded-lg">
            <div className="text-gold-500 font-black text-2xl">6+</div>
            <div className="text-gray-400 text-sm">Ad Platforms</div>
          </div>
          <div className="bg-black/50 border border-gold-500/30 px-6 py-3 rounded-lg">
            <div className="text-gold-500 font-black text-2xl">∞</div>
            <div className="text-gray-400 text-sm">Generations</div>
          </div>
          <div className="bg-black/50 border border-red-500/30 px-6 py-3 rounded-lg">
            <div className="text-red-500 font-black text-2xl">$149</div>
            <div className="text-gray-400 text-sm">One-Time</div>
          </div>
        </div>

        <div className="max-w-md mx-auto bg-black/50 border border-gold-500 p-8 rounded-xl backdrop-blur">
          <h3 className="text-gold-500 text-2xl font-bold mb-6">
            {isSignUp ? 'GET THE SOVEREIGN MANIFESTO (FREE)' : 'OPERATOR LOGIN'}
          </h3>

          <form onSubmit={handleAuth} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/70 border border-purple-500/30 text-white px-4 py-3 rounded focus:outline-none focus:border-gold-500 transition"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/70 border border-purple-500/30 text-white px-4 py-3 rounded focus:outline-none focus:border-gold-500 transition"
              required
            />

            {error && (
              <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-2 rounded text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-bold py-4 rounded-xl uppercase tracking-wider transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? 'Processing...' : (isSignUp ? (
                <>Launch My Marketing OS <ChevronRight size={20} /></>
              ) : (
                <>Enter Command Center <ChevronRight size={20} /></>
              ))}
            </button>
          </form>

          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="mt-4 text-gold-500 hover:text-gold-400 text-sm underline"
          >
            {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
          </button>

          {isSignUp && (
            <p className="mt-6 text-gray-500 text-xs">
              Reply "Got it" to first email → unlock bonus module
            </p>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-20 bg-black/30">
        <h3 className="text-center text-2xl sm:text-4xl font-black text-white mb-4">
          Inside The Platform: 6 Pillars of Marketing Dominance
        </h3>
        <p className="text-center text-white mb-8 sm:mb-12 max-w-2xl mx-auto text-sm sm:text-base">
          Real screenshots from our actual platform. This software generated these results for our agency.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-6 rounded-xl hover:border-gold-400 transition">
            <Search className="text-gold-500 mb-4" size={40} />
            <h4 className="text-xl font-bold text-white mb-2">Intelligence</h4>
            <p className="text-gray-300 text-sm mb-3">
              Market research tools, predictive trend analysis, and SEO optimization to help you identify winning marketing strategies.
            </p>
            <div className="text-gold-400 text-xs font-bold">8 MODULES</div>
          </div>

          <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-6 rounded-xl hover:border-gold-400 transition">
            <Zap className="text-gold-500 mb-4" size={40} />
            <h4 className="text-xl font-bold text-white mb-2">Fabrication</h4>
            <p className="text-gray-300 text-sm mb-3">
              Unlimited content creation engine that produces multiple variations of ads, landing pages, and marketing materials with no additional costs.
            </p>
            <div className="text-gold-400 text-xs font-bold">12 MODULES</div>
          </div>

          <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-6 rounded-xl hover:border-gold-400 transition">
            <Radio className="text-gold-500 mb-4" size={40} />
            <h4 className="text-xl font-bold text-white mb-2">Distribution</h4>
            <p className="text-gray-300 text-sm mb-3">
              Multi-channel marketing automation to deploy your campaigns across email, social media, and advertising platforms all at once.
            </p>
            <div className="text-gold-400 text-xs font-bold">8 MODULES</div>
          </div>

          <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-6 rounded-xl hover:border-gold-400 transition animate-pulse">
            <Shield className="text-gold-500 mb-4" size={40} />
            <h4 className="text-xl font-bold text-white mb-2">Fortress</h4>
            <p className="text-gray-300 text-sm mb-3">
              Complete ownership system that lets you export your entire platform with full source code and legal documentation proving ownership.
            </p>
            <div className="text-gold-400 text-xs font-bold">4 MODULES</div>
          </div>

          <div className="bg-gradient-to-br from-red-900/30 to-black border-2 border-red-500 p-6 rounded-xl hover:border-red-400 transition">
            <Zap className="text-red-500 mb-4" size={40} />
            <h4 className="text-xl font-bold text-white mb-2">Uncensored AI 🔥</h4>
            <p className="text-gray-300 text-sm mb-3">
              No-filter text generation engine. Create savage direct response copy, controversial affiliate promos, and NSFW marketing materials without restrictions.
            </p>
            <div className="text-red-400 text-xs font-bold">5 MODULES</div>
          </div>

          <div className="bg-gradient-to-br from-purple-900/30 to-black border-2 border-purple-500 p-6 rounded-xl hover:border-purple-400 transition">
            <Radio className="text-purple-500 mb-4" size={40} />
            <h4 className="text-xl font-bold text-white mb-2">Reaction Forge 📹</h4>
            <p className="text-gray-300 text-sm mb-3">
              HD reaction video creator with PiP overlay. Record live reactions to any media, edit in-browser, and export sovereign MP4 files with ownership deed.
            </p>
            <div className="text-purple-400 text-xs font-bold">4 MODULES</div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-gold-900/30 border border-gold-500 px-6 py-3 rounded-lg">
            <p className="text-gold-500 font-bold">
              Individual results may vary. This software helped us achieve these results through consistent use.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-20">
        <h3 className="text-center text-2xl sm:text-4xl font-black text-gold-500 mb-4">
          Choose Your Sovereign Plan
        </h3>
        <p className="text-center text-white mb-8 sm:mb-12 max-w-2xl mx-auto text-sm sm:text-base">
          All plans include unlimited generations across all 34 AI modules, full dashboard access, and priority support
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {/* Starter */}
          <div className="bg-black/50 border border-gold-500/30 p-6 rounded-xl hover:border-gold-500 transition flex flex-col">
            <div className="text-gold-400 text-sm font-bold mb-2 tracking-widest uppercase">Starter</div>
            <div className="text-3xl font-black text-white mb-1">$120</div>
            <div className="text-gray-500 text-sm mb-1">USD / month</div>
            <p className="text-gray-400 text-xs mb-4">The Creative Engine for solo architects.</p>
            <ul className="space-y-2 text-xs text-gray-300 mb-6 flex-1">
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>AI Image Generator (Ultra-HD)</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>AI Video Creator (Sovereign Engine)</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>AI Script Writer (Conversion-Optimized)</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>Unlimited Ghost Protocols</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>Standard Support</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>1 User Seat</li>
            </ul>
            <a href="#" className="mt-auto w-full bg-gold-600 hover:bg-gold-500 text-white font-bold py-3 px-6 rounded-lg transition text-center block text-sm">
              Get Started
            </a>
          </div>

          {/* Pro */}
          <div className="bg-black/50 border border-gold-500/30 p-6 rounded-xl hover:border-gold-500 transition flex flex-col relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-black tracking-widest">
              VALUE KING
            </div>
            <div className="text-gold-400 text-sm font-bold mb-2 tracking-widest uppercase">Pro</div>
            <div className="text-3xl font-black text-white mb-1">$179</div>
            <div className="text-gray-500 text-sm mb-1">USD / month</div>
            <p className="text-gray-400 text-xs mb-4">Full creative suite with on-site CRM integration.</p>
            <ul className="space-y-2 text-xs text-gray-300 mb-6 flex-1">
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>Everything in Starter</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>Built-in Sovereign CRM</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>Lead Capture &amp; Pipeline Tracking</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>On-site Marketing Automation</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>Priority Rendering Queue</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>1 User Seat</li>
            </ul>
            <a href="#" className="mt-auto w-full bg-gold-600 hover:bg-gold-500 text-white font-bold py-3 px-6 rounded-lg transition text-center block text-sm">
              Get Started
            </a>
          </div>

          {/* Elite */}
          <div className="bg-gradient-to-br from-gold-900/40 to-black border-2 border-gold-500 p-6 rounded-xl relative flex flex-col">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gold-500 text-black px-3 py-1 rounded-full text-xs font-black tracking-widest">
              MOST POPULAR
            </div>
            <div className="text-gold-400 text-sm font-bold mb-2 tracking-widest uppercase">Elite</div>
            <div className="text-4xl font-black text-gold-500 mb-1">$220</div>
            <div className="text-gray-400 text-sm mb-1">USD / month</div>
            <p className="text-gray-400 text-xs mb-4">The complete Sovereign OS for power users.</p>
            <ul className="space-y-2 text-xs text-gray-300 mb-6 flex-1">
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>Everything in Pro</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>Unlimited Active Intelligence</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>Predictive Content Engine</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>Custom Domain Integration</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>The Vault (Anti-Spyware Security)</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>Single User (Unrestricted)</li>
            </ul>
            <a href="#" className="mt-auto w-full bg-gold-500 hover:bg-gold-400 text-black font-bold py-3 px-6 rounded-lg transition text-center block text-sm">
              Get Started
            </a>
          </div>

          {/* Agency */}
          <div className="bg-black/50 border border-red-500/30 p-6 rounded-xl hover:border-red-500 transition flex flex-col">
            <div className="text-red-400 text-sm font-bold mb-2 tracking-widest uppercase">Agency</div>
            <div className="text-3xl font-black text-white mb-1">$500</div>
            <div className="text-gray-500 text-sm mb-1">USD / month</div>
            <p className="text-gray-400 text-xs mb-4">Institutional scale for multi-client Houses.</p>
            <ul className="space-y-2 text-xs text-gray-300 mb-6 flex-1">
              <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">&#10003;</span>Everything in Elite</li>
              <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">&#10003;</span>White-Label Sub-Accounts</li>
              <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">&#10003;</span>Team Collaboration Tools</li>
              <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">&#10003;</span>API Access for Custom Builds</li>
              <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">&#10003;</span>Dedicated Account Architect</li>
              <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">&#10003;</span>Unlimited User Seats</li>
            </ul>
            <a href="#" className="mt-auto w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-lg transition text-center block text-sm">
              Get Started
            </a>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-8 rounded-2xl mb-16">
          <h4 className="text-2xl font-black text-gold-500 mb-6 text-center">
            Sovereign Ownership (One-Time Purchase)
          </h4>
          <p className="text-white text-center mb-8 text-base">
            Available on ANY plan — pay once and own the asset forever
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-6 rounded-xl flex flex-col">
              <div className="text-4xl font-black text-gold-500 mb-3">$499</div>
              <div className="text-white font-bold mb-3">Source Code Package</div>
              <ul className="space-y-2 text-sm text-gray-300 mb-6">
                <li>✓ Complete source code download</li>
                <li>✓ All assets and files included</li>
                <li>✓ Legal ownership deed document</li>
                <li>✓ Deploy on any server forever</li>
              </ul>
              <a
                href="#"
                className="mt-auto w-full bg-gold-600 hover:bg-gold-500 text-white font-bold py-3 px-6 rounded-lg transition text-center block"
              >
                Buy Now
              </a>
            </div>

            <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-6 rounded-xl flex flex-col">
              <div className="text-4xl font-black text-gold-500 mb-3">$999</div>
              <div className="text-white font-bold mb-3">Hosted + Ownership</div>
              <ul className="space-y-2 text-sm text-gray-300 mb-6">
                <li>✓ Everything in source code package</li>
                <li>✓ 12 months of managed hosting</li>
                <li>✓ Custom domain configuration</li>
                <li>✓ SSL security and CDN included</li>
              </ul>
              <a
                href="#"
                className="mt-auto w-full bg-gold-500 hover:bg-gold-400 text-black font-bold py-3 px-6 rounded-lg transition text-center block"
              >
                Buy Now
              </a>
            </div>

            <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-6 rounded-xl flex flex-col">
              <div className="text-4xl font-black text-gold-500 mb-3">$1,999</div>
              <div className="text-white font-bold mb-3">Lifetime Enterprise</div>
              <ul className="space-y-2 text-sm text-gray-300 mb-6">
                <li>✓ Everything in hosted package</li>
                <li>✓ Lifetime software updates</li>
                <li>✓ Priority customer support</li>
                <li>✓ Full migration assistance</li>
              </ul>
              <a
                href="#"
                className="mt-auto w-full bg-gold-600 hover:bg-gold-500 text-white font-bold py-3 px-6 rounded-lg transition text-center block"
              >
                Buy Now
              </a>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">
              Optional: Managed hosting available for $49-$149 per month per project (includes automatic scaling, backups, and monitoring)
            </p>
          </div>
        </div>

        <div className="relative mb-16">
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-gold-500/60 via-gold-400/20 to-gold-500/60 blur-sm" />
          <div className="absolute -inset-[2px] rounded-2xl bg-gradient-to-br from-gold-500 via-transparent to-gold-500 opacity-30" />
          <div className="relative bg-gradient-to-br from-[#0a0700] via-[#110d00] to-[#0a0700] border border-gold-500/70 p-10 sm:p-14 rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,170,50,0.10),transparent_65%)]" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/80 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />
            <div className="absolute top-6 left-6 w-16 h-16 border-t border-l border-gold-500/40 rounded-tl-lg" />
            <div className="absolute top-6 right-6 w-16 h-16 border-t border-r border-gold-500/40 rounded-tr-lg" />
            <div className="absolute bottom-6 left-6 w-16 h-16 border-b border-l border-gold-500/40 rounded-bl-lg" />
            <div className="absolute bottom-6 right-6 w-16 h-16 border-b border-r border-gold-500/40 rounded-br-lg" />
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-500/60 to-gold-500/80" />
                <div className="flex items-center gap-2 bg-gold-500/10 border border-gold-500/40 px-4 py-1.5 rounded-full">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
                  <span className="text-gold-400 text-xs font-black tracking-[0.35em] uppercase">Private Access</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
                </div>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent via-gold-500/60 to-gold-500/80" />
              </div>
              <h4 className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-gold-300 to-gold-600 mb-5 text-center tracking-wide drop-shadow-[0_0_30px_rgba(212,170,50,0.4)]">
                Institutional Alignment
              </h4>
              <p className="text-gray-200 text-center max-w-2xl mx-auto mb-4 text-sm sm:text-base leading-relaxed">
                For Houses seeking white-label exclusivity or regional territory rights, private partnership discussions are available upon review by the Architect.
              </p>
              <p className="text-gold-500/60 text-center text-xs sm:text-sm mb-10 max-w-xl mx-auto font-semibold tracking-wide uppercase">
                One territory. One House. Reviewed by invitation only.
              </p>
              <div className="flex justify-center">
                <a
                  href="mailto:architect@marketersassets.com"
                  className="group relative inline-flex items-center gap-3 font-black py-5 px-12 rounded-xl uppercase tracking-wider text-sm transition-all duration-300 hover:scale-105"
                >
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 opacity-100 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute inset-0 rounded-xl shadow-[0_0_40px_rgba(212,170,50,0.5)] group-hover:shadow-[0_0_60px_rgba(212,170,50,0.7)] transition-shadow" />
                  <div className="relative flex items-center gap-3 text-black">
                    <Shield size={18} />
                    Request Alignment Review
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="bg-gradient-to-br from-purple-900/30 to-red-900/30 border border-gold-500 p-6 sm:p-8 rounded-2xl">
          <h3 className="text-2xl sm:text-3xl font-black text-gold-500 mb-6 text-center">
            Ready to Stop Renting and Start Owning?
          </h3>
          <p className="text-white text-center mb-8 max-w-2xl mx-auto">
            Join the operators who are building sovereign marketing empires. Get immediate access to all 34 modules
            and start generating unlimited marketing assets today.
          </p>

          <div className="text-center">
            <div className="mb-6">
              <a
                href="#"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-black py-5 px-12 rounded-xl uppercase tracking-wider text-lg transition-all duration-200 shadow-lg shadow-red-900/40 hover:shadow-red-900/60 hover:scale-105"
              >
                Get Instant Access <ChevronRight size={22} />
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-200 font-medium">
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-gold-500" />
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-gold-500" />
                <span>30-Day Guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-gold-500" />
                <span>Instant Access</span>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-r from-gold-600 to-gold-500 text-black p-6 sm:p-8 rounded-2xl text-center">
            <div className="text-xl sm:text-2xl font-black mb-4">
              ⚡ KEEP THE ASSETS GUARANTEE
            </div>
            <p className="text-base sm:text-lg">
              30-day money-back guarantee. Export and keep all your code. Not satisfied? Get a full refund and keep everything you created.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-gold-500/20 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-8">
            <div>
              <Logo size="md" className="mb-4" />
              <p className="text-gray-400 text-sm">
                Sovereign AI Marketing OS — Built by operators, for operators who refuse to rent their business.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <Link to="/support" className="block text-gray-400 hover:text-gold-500 text-sm transition">
                  Support Center
                </Link>
                <Link to="/privacy" className="block text-gray-400 hover:text-gold-500 text-sm transition">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="block text-gray-400 hover:text-gold-500 text-sm transition">
                  Terms of Service
                </Link>
                <a href="https://docs.marketersassets.com" target="_blank" rel="noopener noreferrer" className="block text-gray-400 hover:text-gold-500 text-sm transition">
                  Documentation
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400 text-sm">
                <p>Email: <a href="mailto:info@marketersassets.com" className="text-gold-500 hover:text-gold-400 transition">info@marketersassets.com</a></p>
                <p>Support: <a href="mailto:support@marketersassets.com" className="text-gold-500 hover:text-gold-400 transition">support@marketersassets.com</a></p>
                <p>Response time: 24 hours</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gold-500/20 pt-8 space-y-6">
            <div className="bg-red-900/20 border border-red-500/50 p-4 rounded-xl max-w-4xl mx-auto">
              <p className="text-gray-300 text-sm leading-relaxed">
                <strong className="text-red-400 text-base">EARNINGS DISCLAIMER:</strong> Results not typical.
                The testimonials and examples shown represent our own experience with this software. Individual results
                will vary and depend on your effort, strategy, market conditions, and business model. No income claims
                or guarantees are made. All business involves risk and consistent effort.
              </p>
            </div>

            <div className="text-center space-y-3">
              <p className="text-gray-400 text-sm">
                © 2026 MarketersAssets.com — All rights reserved.
              </p>
              <p className="text-gold-500 text-sm font-bold">
                P.S. Sovereign Export pricing locked for next 100 members only.
              </p>
            </div>
          </div>
        </div>
      </footer>
      <Footer />
      <ClawAssistant />
    </div>
  )
}
