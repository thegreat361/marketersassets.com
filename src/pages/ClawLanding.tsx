import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

const VSL_STEPS = [
  "Stop. If you're renting 10 different apps, you're bleeding cash. Why pay for separate tools when you can have the Sovereign Engine in one place?",
  "This breakthrough collapses your overhead. You get AI Video, Image Generation, and CRM in one OS. It is a no-brainer consolidation.",
  "You are currently a digital sharecropper. The Pro tier at $179 replaces over $800 worth of SaaS tools. You start winning the moment you align.",
  "Choose a tier below. Rent the power monthly — or claim the deed to the source code forever.",
]

const SUBSCRIPTION_TIERS = [
  {
    slug: 'starter',
    name: 'Starter',
    price: '$120/mo',
    highlight: false,
    badge: null as string | null,
    features: ['AI Image Gen (Ultra-HD)', 'AI Video Creator', 'AI Script Writer'],
  },
  {
    slug: 'pro',
    name: 'Pro',
    price: '$179/mo',
    highlight: true,
    badge: 'Most Recommended',
    features: ['Everything in Starter', 'Sovereign CRM', 'Marketing Automation'],
  },
  {
    slug: 'elite',
    name: 'Elite',
    price: '$220/mo',
    highlight: false,
    badge: null as string | null,
    features: ['Everything in Pro', 'Active Intelligence', 'The Vault (Anti-Spyware)'],
  },
  {
    slug: 'agency',
    name: 'Agency',
    price: '$500/mo',
    highlight: false,
    badge: null as string | null,
    features: ['Everything in Elite', 'White-Label Sub-Accounts', 'Unlimited User Seats'],
  },
]

const OWNERSHIP_TIERS = [
  {
    slug: 'source-code',
    name: 'Source Code',
    price: '$499',
    desc: 'Complete download of all assets + Legal Deed.',
  },
  {
    slug: 'hosted-ownership',
    name: 'Hosted + Ownership',
    price: '$999',
    desc: 'Everything in Source + 12 months managed hosting.',
  },
  {
    slug: 'lifetime-enterprise',
    name: 'Lifetime Enterprise',
    price: '$1,999',
    desc: 'Lifetime updates + Source Code + Priority Deployment.',
  },
]

function generateSerial() {
  return `SR-MA-${Math.floor(100000 + Math.random() * 900000)}`
}

interface AlignmentModalProps {
  tierName: string
  tierPrice: string
  onClose: () => void
}

function AlignmentModal({ tierName, tierPrice, onClose }: AlignmentModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serial] = useState(generateSerial)
  const spendRef = useRef<HTMLInputElement>(null)
  const useCaseRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      speakWithMaleVoice('Alignment successful. I have generated your Sovereign Deed. You are no longer a renter. You are an owner.')
    }, 2500)
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-6"
      style={{ background: 'rgba(0,0,0,0.96)', backdropFilter: 'blur(20px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="w-full max-w-md p-8 sm:p-10 relative"
        style={{
          background: '#0a0a0a',
          border: '1px solid rgba(107,89,230,0.3)',
          borderRadius: '2rem',
          boxShadow: '0 25px 80px rgba(0,0,0,0.8)',
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-5 text-zinc-600 hover:text-zinc-300 text-lg transition-colors"
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}
        >
          ×
        </button>

        {!submitted ? (
          <>
            <h2
              className="text-xl font-black text-center uppercase tracking-tight mb-1 italic"
              style={{ color: '#fff' }}
            >
              Alignment Review
            </h2>
            <p className="text-center mb-1" style={{ fontSize: 11, color: '#7c3aed', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              Operator Credentials Required
            </p>
            <p className="text-center mb-8" style={{ fontSize: 10, color: '#555', letterSpacing: '0.1em' }}>
              {tierName} — {tierPrice}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                ref={spendRef}
                type="number"
                required
                placeholder="Monthly SaaS Spend ($)"
                className="w-full outline-none transition-all"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '1rem',
                  padding: '14px 18px',
                  color: '#fff',
                  fontSize: 14,
                  fontFamily: 'inherit',
                }}
                onFocus={e => (e.target.style.borderColor = 'rgba(107,89,230,0.6)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
              />
              <input
                ref={useCaseRef}
                type="text"
                required
                placeholder="Main Use Case (e.g. Lead Gen)"
                className="w-full outline-none transition-all"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '1rem',
                  padding: '14px 18px',
                  color: '#fff',
                  fontSize: 14,
                  fontFamily: 'inherit',
                }}
                onFocus={e => (e.target.style.borderColor = 'rgba(107,89,230,0.6)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full font-black uppercase transition-opacity"
                style={{
                  background: loading ? '#3b1f6e' : '#7c3aed',
                  border: 'none',
                  borderRadius: '0.875rem',
                  padding: '16px',
                  color: '#fff',
                  fontSize: 11,
                  letterSpacing: '0.2em',
                  cursor: loading ? 'wait' : 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                {loading ? 'Processing Alignment...' : 'Submit for Review'}
              </button>
            </form>
          </>
        ) : (
          <div
            className="text-center relative py-4"
            style={{
              border: '8px double #b8860b',
              padding: '2rem',
              background: '#050505',
            }}
          >
            <div
              className="absolute -top-6 -right-6 flex items-center justify-center font-black text-black uppercase"
              style={{
                background: 'radial-gradient(circle, #ffd700, #b8860b)',
                width: 52,
                height: 52,
                borderRadius: '50%',
                boxShadow: '0 0 20px #b8860b',
                fontSize: 7,
                letterSpacing: 1,
              }}
            >
              SOVEREIGN
            </div>
            <p className="mb-4" style={{ fontSize: 11, color: '#b8860b', fontStyle: 'italic', letterSpacing: '0.05em' }}>
              Official Certificate of Ownership
            </p>
            <p className="leading-loose" style={{ fontSize: 10, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              This certifies the legal transfer of the Sovereign OS engine to the bearer for private operation.
            </p>
            <div style={{ borderTop: '1px solid #3a2a00', marginTop: '1.5rem', paddingTop: '1rem' }}>
              <div style={{ fontSize: 9, fontFamily: 'monospace', color: '#7a5c00' }}>{serial}</div>
            </div>
            <a
              href="https://marketersassets.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block font-black uppercase mt-8 transition-opacity hover:opacity-80"
              style={{
                background: '#fff',
                color: '#000',
                borderRadius: '0.5rem',
                padding: '14px',
                fontSize: 10,
                letterSpacing: '0.2em',
                textDecoration: 'none',
              }}
            >
              Secure Asset Now
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

function speak(text: string) {
  if (!window.speechSynthesis) return
  window.speechSynthesis.cancel()
  const msg = new SpeechSynthesisUtterance(text)
  msg.pitch = 0.75
  msg.rate = 0.95

  const voices = window.speechSynthesis.getVoices()
  const maleVoice = voices.find(v =>
    /male|man|guy|david|james|mark|daniel|alex|google uk english male|microsoft david/i.test(v.name)
  ) || voices.find(v => v.lang === 'en-US' && v.name.toLowerCase().includes('male'))
  if (maleVoice) msg.voice = maleVoice

  window.speechSynthesis.speak(msg)
}

function speakWithMaleVoice(text: string, onEnd?: () => void) {
  if (!window.speechSynthesis) { onEnd?.(); return }
  window.speechSynthesis.cancel()

  const trySpeak = () => {
    const voices = window.speechSynthesis.getVoices()
    const msg = new SpeechSynthesisUtterance(text)
    msg.pitch = 0.75
    msg.rate = 0.95

    const maleVoice = voices.find(v =>
      /male|david|james|mark|daniel|alex|google uk english male|microsoft david/i.test(v.name)
    ) || voices.find(v => v.lang === 'en-US')
    if (maleVoice) msg.voice = maleVoice

    if (onEnd) msg.onend = onEnd
    window.speechSynthesis.speak(msg)
  }

  if (window.speechSynthesis.getVoices().length === 0) {
    window.speechSynthesis.onvoiceschanged = () => { trySpeak() }
  } else {
    trySpeak()
  }
}

export default function ClawLanding() {
  const navigate = useNavigate()
  const [vslStep, setVslStep] = useState(0)
  const [caption, setCaption] = useState('Tap to initiate Sovereign Diagnosis.')
  const [waveActive, setWaveActive] = useState(false)
  const [waveHeights, setWaveHeights] = useState([4, 16, 40, 56, 28, 8])
  const [modal, setModal] = useState<{ name: string; price: string } | null>(null)
  const waveIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const animateWave = useCallback((active: boolean) => {
    if (waveIntervalRef.current) clearInterval(waveIntervalRef.current)
    if (active) {
      waveIntervalRef.current = setInterval(() => {
        setWaveHeights(Array.from({ length: 6 }, () => Math.floor(Math.random() * 56) + 4))
      }, 120)
    } else {
      setWaveHeights([4, 16, 40, 56, 28, 8])
    }
  }, [])

  const handleAvatarClick = useCallback(() => {
    if (vslStep >= VSL_STEPS.length) return
    const text = VSL_STEPS[vslStep]
    setCaption(text)
    setWaveActive(true)
    animateWave(true)
    speakWithMaleVoice(text, () => {
      setWaveActive(false)
      animateWave(false)
    })
    setVslStep(s => s + 1)
  }, [vslStep, animateWave])

  useEffect(() => {
    const t = setTimeout(() => {
      handleAvatarClick()
    }, 1500)
    return () => clearTimeout(t)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    return () => {
      if (waveIntervalRef.current) clearInterval(waveIntervalRef.current)
    }
  }, [])

  const openModal = (name: string, price: string) => {
    speakWithMaleVoice(`Alignment initiated for the ${name} tier at ${price}. Provide your credentials.`)
    setModal({ name, price })
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700;900&display=swap');
        .claw-root { font-family: 'Inter', sans-serif; background: #000; color: #fff; overflow-x: hidden; min-height: 100vh; }
        ::-webkit-scrollbar { display: none; }
        .tier-card { transition: border-color 0.2s, transform 0.2s; }
        .tier-card:hover { transform: translateY(-2px); }
        .avatar-glow { box-shadow: 0 0 50px rgba(107,89,230,0.4); border: 2px solid #7c3aed; }
        .avatar-glow:hover { transform: scale(1.05); }
        .wave-bar { width: 4px; border-radius: 2px; background: #cf59e6; transition: height 0.1s ease; }
        @keyframes gradient-shift { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        .gradient-text { background: linear-gradient(90deg, #cf59e6, #7c3aed); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
      `}</style>

      <div className="claw-root flex flex-col items-center">

        <div
          className="w-full px-5 py-4 flex items-center justify-between fixed top-0 z-50"
          style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
        >
          <span style={{ fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#555', fontWeight: 900 }}>
            MarketersAssets.com // Sovereign OS
          </span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#22c55e' }} />
            <span style={{ fontSize: 9, textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.2em', color: '#22c55e' }}>Connected</span>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center w-full max-w-lg px-6 pt-28 pb-10">
          <h1
            className="text-5xl sm:text-6xl font-black text-center mb-2 tracking-tighter uppercase italic"
            style={{ lineHeight: 1.05 }}
          >
            Boost <span className="gradient-text">Sales</span>
          </h1>
          <p style={{ color: '#555', fontSize: 11, textAlign: 'center', marginBottom: '3rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
            Smart Recommendations. Zero SaaS Debt.
          </p>

          <div className="flex flex-col items-center gap-0 mb-10">
            <div
              className="relative cursor-pointer"
              onClick={handleAvatarClick}
              style={{ transition: 'transform 0.2s' }}
            >
              <img
                src="https://i.pravatar.cc/300?img=12"
                alt="Sovereign AI"
                className="w-36 h-36 rounded-full avatar-glow"
                style={{ display: 'block', transition: 'transform 0.2s', objectFit: 'cover' }}
              />
            </div>
            <div className="flex items-end gap-1.5 mt-3" style={{ height: 64 }}>
              {waveHeights.map((h, i) => (
                <div
                  key={i}
                  className="wave-bar"
                  style={{ height: waveActive ? h : (i === 3 ? 8 : i === 2 || i === 4 ? 5 : 3) }}
                />
              ))}
            </div>
          </div>

          <div
            className="text-center text-sm font-medium italic max-w-xs leading-relaxed"
            style={{ color: '#d1d5db', minHeight: '3rem' }}
          >
            "{caption}"
          </div>
        </div>

        <div className="w-full max-w-5xl px-5 pb-24">

          <p style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.25em', color: '#555', marginBottom: '1.25rem', fontWeight: 700 }}>
            Consolidated Tiers // 1 Subscription replaces 6 Apps
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {SUBSCRIPTION_TIERS.map(tier => (
              <div
                key={tier.slug}
                className="tier-card cursor-pointer relative"
                style={{
                  background: tier.highlight ? 'rgba(124,58,237,0.1)' : 'rgba(255,255,255,0.03)',
                  border: tier.highlight ? '2px solid #7c3aed' : '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '1.5rem',
                  padding: '1.25rem',
                }}
                onClick={() => openModal(tier.name, tier.price)}
              >
                {tier.badge && (
                  <span
                    className="absolute font-black uppercase"
                    style={{
                      top: -12,
                      left: '1.25rem',
                      background: '#7c3aed',
                      color: '#fff',
                      fontSize: 8,
                      letterSpacing: '0.1em',
                      padding: '3px 10px',
                      borderRadius: 999,
                    }}
                  >
                    {tier.badge}
                  </span>
                )}
                <h3
                  className="font-black text-xs uppercase italic"
                  style={{ color: tier.highlight ? '#a78bfa' : '#fff' }}
                >
                  {tier.name}
                </h3>
                <div
                  className="font-bold my-1"
                  style={{ fontSize: 22, color: tier.highlight ? '#a78bfa' : '#fff' }}
                >
                  {tier.price}
                </div>
                <ul className="space-y-1 mt-3">
                  {tier.features.map(f => (
                    <li key={f} style={{ fontSize: 9, color: tier.highlight ? '#9ca3af' : '#555' }}>
                      • {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.25em', color: '#555', marginBottom: '1.25rem', fontWeight: 700 }}>
            Ownership Upgrade // Permanent Asset
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {OWNERSHIP_TIERS.map(tier => (
              <div
                key={tier.slug}
                className="tier-card cursor-pointer"
                style={{
                  background: '#0f0f0f',
                  border: '1px solid #1f1f1f',
                  borderRadius: '1.5rem',
                  padding: '1.5rem',
                }}
                onClick={() => openModal(tier.name, tier.price)}
                onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.borderColor = '#b8860b')}
                onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.borderColor = '#1f1f1f')}
              >
                <h3 className="font-black text-xs uppercase italic" style={{ color: '#d97706' }}>
                  {tier.name}
                </h3>
                <div className="font-bold my-1" style={{ fontSize: 22, color: '#d97706' }}>
                  {tier.price}
                </div>
                <p style={{ fontSize: 10, color: '#555' }}>{tier.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => navigate('/plans')}
              style={{
                background: 'transparent',
                border: '1px solid #333',
                color: '#888',
                fontSize: 10,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '10px 20px',
                borderRadius: '0.5rem',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              View All Plans
            </button>
            <button
              onClick={() => navigate('/')}
              style={{
                background: 'transparent',
                border: '1px solid #222',
                color: '#555',
                fontSize: 10,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '10px 20px',
                borderRadius: '0.5rem',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              Home
            </button>
          </div>
        </div>
      </div>

      {modal && (
        <AlignmentModal
          tierName={modal.name}
          tierPrice={modal.price}
          onClose={() => setModal(null)}
        />
      )}
    </>
  )
}
