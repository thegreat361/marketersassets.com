import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useNavigate, Link } from 'react-router-dom'
import { Search, Zap, Radio, Shield, ChevronRight } from 'lucide-react'
import Footer from '../components/Footer'
import Logo from '../components/Logo'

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
          How We Automated 500+ Marketing Assets
          <span className="block mt-4 text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-gold-500 to-purple-600">
            Without Paying $7K/Month in Subscription Fees
          </span>
        </h2>

        <p className="text-lg sm:text-xl text-white mb-4 max-w-3xl mx-auto">
          This software helped us generate unlimited video sales letters, ad creatives, landing pages, and email sequences.
          Now you can own the same system forever with no recurring subscription fees.
        </p>
        <p className="text-lg text-white mb-8">
          Export complete source code with legal ownership deed. Deploy anywhere. Own it forever.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="bg-black/50 border border-gold-500/30 px-6 py-3 rounded-lg">
            <div className="text-gold-500 font-black text-2xl">34</div>
            <div className="text-gray-400 text-sm">AI Modules</div>
          </div>
          <div className="bg-black/50 border border-purple-500/30 px-6 py-3 rounded-lg">
            <div className="text-purple-500 font-black text-2xl">∞</div>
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

      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="bg-gradient-to-br from-cyan-900/30 to-purple-900/30 border-2 border-cyan-500/50 p-8 rounded-2xl mb-8">
          <h3 className="text-3xl font-black text-cyan-400 mb-4 text-center">
            🚀 Bolt Teams Power-Ups — Now Live in Your Sovereign OS
          </h3>
          <p className="text-white text-center mb-8 max-w-3xl mx-auto">
            We've integrated the latest Bolt.new Teams features directly into MarketersAssets.
            This means your 6-pillar empire is even more secure, collaborative, and production-ready —
            without ever leaving your sovereign dashboard.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-black/50 border border-cyan-500/30 p-6 rounded-xl hover:border-cyan-500 transition">
              <h4 className="text-xl font-bold text-white mb-2">Team Templates</h4>
              <p className="text-gray-300 text-sm">
                Save any project as a locked foundation. Your team (or family office partners) builds from the same perfect starting point every time. Pure efficiency for scaling empires.
              </p>
            </div>

            <div className="bg-black/50 border border-purple-500/30 p-6 rounded-xl hover:border-purple-500 transition">
              <h4 className="text-xl font-bold text-white mb-2">Security Audit Tab</h4>
              <p className="text-gray-300 text-sm">
                Full Supabase-powered audit flags missing RLS, weak auth, mutable paths — fix with one click. Your sovereign exports stay hardened and compliant.
              </p>
            </div>

            <div className="bg-black/50 border border-gold-500/30 p-6 rounded-xl hover:border-gold-500 transition">
              <h4 className="text-xl font-bold text-white mb-2">Bring Your Own Supabase DB</h4>
              <p className="text-gray-300 text-sm">
                Connect existing databases instantly. Row management, CSV/JSON export, Google SSO — all inside your sovereign dashboard. Your infrastructure, fully sovereign.
              </p>
            </div>

            <div className="bg-black/50 border border-red-500/30 p-6 rounded-xl hover:border-red-500 transition">
              <h4 className="text-xl font-bold text-white mb-2">Deploy Controls</h4>
              <p className="text-gray-300 text-sm">
                Lock deployments to Bolt Cloud or Netlify across your entire org. You decide exactly where your sovereign code lives. Total control, zero surprises.
              </p>
            </div>
          </div>

          <div className="text-center text-gray-400 text-sm">
            These upgrades are live for all MarketersAssets users. Your empire just got stronger.
          </div>
        </div>

        <div className="bg-gradient-to-r from-gold-600 to-gold-500 text-black p-6 sm:p-8 rounded-2xl text-center">
          <div className="text-xl sm:text-2xl font-black mb-4">
            ⚡ KEEP THE ASSETS GUARANTEE
          </div>
          <p className="text-base sm:text-lg">
            30-day money-back guarantee. Export and keep all your code. Not satisfied? Get a full refund and keep everything you created.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-20">
        <h3 className="text-center text-2xl sm:text-4xl font-black text-gold-500 mb-4">
          Choose Your Sovereign Plan
        </h3>
        <p className="text-center text-white mb-8 sm:mb-12 max-w-2xl mx-auto text-sm sm:text-base">
          All plans include unlimited generations across all 34 AI modules, full dashboard access, and priority support
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6 mb-12 sm:mb-16">
          <div className="bg-black/50 border border-purple-500/30 p-6 rounded-xl hover:border-purple-500 transition flex flex-col">
            <div className="text-purple-400 text-sm font-bold mb-2">APP BUILDER</div>
            <div className="text-3xl font-black text-white mb-1">$89</div>
            <div className="text-gray-500 text-sm mb-4">/month</div>
            <div className="text-gold-500 text-sm font-bold mb-4">or $855/year</div>
            <p className="text-gray-300 text-sm mb-4">
              Perfect for entrepreneurs building websites & apps
            </p>
            <div className="text-xs text-gray-500 mb-4">~$71/mo yearly</div>
            <button
              onClick={() => handlePurchase('app-builder')}
              className="mt-auto w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-6 rounded-lg transition"
            >
              Get Started
            </button>
          </div>

          <div className="bg-black/50 border border-purple-500/30 p-6 rounded-xl hover:border-purple-500 transition flex flex-col">
            <div className="text-purple-400 text-sm font-bold mb-2">VIDEO CREATOR</div>
            <div className="text-3xl font-black text-white mb-1">$99</div>
            <div className="text-gray-500 text-sm mb-4">/month</div>
            <div className="text-gold-500 text-sm font-bold mb-4">or $950/year</div>
            <p className="text-gray-300 text-sm mb-4">
              For content creators & video marketers
            </p>
            <div className="text-xs text-gray-500 mb-4">~$79/mo yearly</div>
            <button
              onClick={() => handlePurchase('video-creator')}
              className="mt-auto w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-6 rounded-lg transition"
            >
              Get Started
            </button>
          </div>

          <div className="bg-gradient-to-br from-gold-900/40 to-black border-2 border-gold-500 p-6 rounded-xl relative flex flex-col">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gold-500 text-black px-3 py-1 rounded-full text-xs font-black">
              MOST POPULAR
            </div>
            <div className="text-gold-400 text-sm font-bold mb-2">PROFESSIONAL</div>
            <div className="text-4xl font-black text-gold-500 mb-1">$149</div>
            <div className="text-gray-400 text-sm mb-4">/month</div>
            <div className="text-gold-500 text-sm font-bold mb-4">or $1,430/year</div>
            <p className="text-gray-300 text-sm mb-4">
              Growing teams & agencies. Everything included.
            </p>
            <div className="text-xs text-gray-500 mb-4">~$119/mo yearly</div>
            <button
              onClick={() => handlePurchase('professional')}
              className="mt-auto w-full bg-gold-500 hover:bg-gold-400 text-black font-bold py-3 px-6 rounded-lg transition"
            >
              Get Started
            </button>
          </div>

          <div className="bg-black/50 border border-red-500/30 p-6 rounded-xl hover:border-red-500 transition flex flex-col">
            <div className="text-red-400 text-sm font-bold mb-2">EMPIRE</div>
            <div className="text-3xl font-black text-white mb-1">$799</div>
            <div className="text-gray-500 text-sm mb-4">/month</div>
            <div className="text-gold-500 text-sm font-bold mb-4">or $7,670/year</div>
            <p className="text-gray-300 text-sm mb-4">
              High-output businesses & serial entrepreneurs
            </p>
            <div className="text-xs text-gray-500 mb-4">~$639/mo yearly</div>
            <button
              onClick={() => handlePurchase('empire')}
              className="mt-auto w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-lg transition"
            >
              Get Started
            </button>
          </div>

          <div className="bg-black/50 border border-red-500/30 p-6 rounded-xl hover:border-red-500 transition flex flex-col">
            <div className="text-red-400 text-sm font-bold mb-2">AGENCY</div>
            <div className="text-3xl font-black text-white mb-1">$2,999</div>
            <div className="text-gray-500 text-sm mb-4">/month</div>
            <div className="text-gold-500 text-sm font-bold mb-4">or $28,790/year</div>
            <p className="text-gray-300 text-sm mb-4">
              Mid-large agencies & enterprises
            </p>
            <div className="text-xs text-gray-500 mb-4">~$2,399/mo yearly</div>
            <button
              onClick={() => handlePurchase('agency')}
              className="mt-auto w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-lg transition"
            >
              Get Started
            </button>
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
              <button
                onClick={() => handlePurchase('sovereign-499')}
                className="mt-auto w-full bg-gold-600 hover:bg-gold-500 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                Buy Now
              </button>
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
              <button
                onClick={() => handlePurchase('sovereign-999')}
                className="mt-auto w-full bg-gold-500 hover:bg-gold-400 text-black font-bold py-3 px-6 rounded-lg transition"
              >
                Buy Now
              </button>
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
              <button
                onClick={() => handlePurchase('sovereign-1999')}
                className="mt-auto w-full bg-gold-600 hover:bg-gold-500 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                Buy Now
              </button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">
              Optional: Managed hosting available for $49-$149 per month per project (includes automatic scaling, backups, and monitoring)
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-red-900/20 border-2 border-red-500 p-6 sm:p-8 rounded-xl">
            <div className="text-red-400 text-lg sm:text-xl font-bold mb-4">
              Traditional Subscription Model
            </div>
            <div className="text-4xl sm:text-5xl font-black text-red-500 mb-2">
              $7,000/mo
            </div>
            <div className="text-sm sm:text-base text-white">
              Paying per asset or monthly fees forever with no ownership
            </div>
          </div>

          <div className="bg-gold-900/20 border-2 border-gold-500 p-6 sm:p-8 rounded-xl animate-pulse">
            <div className="text-gold-400 text-lg sm:text-xl font-bold mb-4">
              Sovereign Professional Plan
            </div>
            <div className="text-4xl sm:text-5xl font-black text-gold-500 mb-2">
              $149/mo
            </div>
            <div className="text-sm sm:text-base text-white">
              Unlimited usage with the option to own your platform completely
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <div className="mb-8">
            <div className="text-4xl font-black text-gold-500 mb-6">
              $149/month
            </div>
            <div className="inline-block">
              <a href="https://warriorplus.com/o2/buy/xtw3k7/q6tc8j/hs487k" target="_blank" rel="noopener noreferrer">
                <img src="https://warriorplus.com/o2/btn/cn200011000/xtw3k7/q6tc8j/178218" alt="Get Started" />
              </a>
            </div>
            <p className="text-gray-400 text-sm mt-4">
              One-time payment. Immediate access. 30-day money-back guarantee.
            </p>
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
            <div className="mb-6 inline-block">
              <a href="https://warriorplus.com/o2/buy/xtw3k7/q6tc8j/hs487k" target="_blank" rel="noopener noreferrer">
                <img src="https://warriorplus.com/o2/btn/cn200011000/xtw3k7/q6tc8j/178218" alt="Get Started" />
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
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
    </div>
  )
}
