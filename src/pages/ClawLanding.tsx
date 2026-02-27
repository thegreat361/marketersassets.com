import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Terminal, ArrowRight, Zap } from 'lucide-react'

interface Entry {
  id: number
  tag: string
  text: string
  type?: 'user' | 'claw' | 'system' | 'action'
}

interface PlanCard {
  slug: string
  name: string
  price: string
  period: string
  tagline: string
  badge?: string
  color: string
}

const PLANS: PlanCard[] = [
  {
    slug: 'starter',
    name: 'STARTER',
    price: '$120',
    period: '/mo',
    tagline: 'Solo operators. Full platform. No fluff.',
    color: '#a1a1aa',
  },
  {
    slug: 'pro',
    name: 'PRO',
    price: '$179',
    period: '/mo',
    tagline: 'Sovereign CRM. Lead pipeline. Close more.',
    color: '#38bdf8',
  },
  {
    slug: 'elite',
    name: 'ELITE',
    price: '$220',
    period: '/mo',
    tagline: 'Full predictive engine. Maximum leverage.',
    badge: 'RECOMMENDED',
    color: '#f59e0b',
  },
  {
    slug: 'agency',
    name: 'AGENCY',
    price: '$500',
    period: '/mo',
    tagline: 'White-label. Sub-accounts. Built for scale.',
    color: '#22c55e',
  },
]

const MDP_QUESTIONS = [
  {
    key: 'spend',
    lines: [
      { tag: '[CLAW]', text: 'Quick question before you scroll —' },
      { tag: '[Q-1]', text: 'What are you currently spending on marketing tools each month?' },
      { tag: '', text: '(Type a number — e.g. 500, 2000, or 0 if you\'re just starting)' },
    ],
  },
  {
    key: 'goal',
    lines: [
      { tag: '[Q-2]', text: 'What\'s the main thing you\'re trying to grow right now?' },
      { tag: '', text: '(leads, ad performance, content output, brand, agency clients)' },
    ],
  },
  {
    key: 'size',
    lines: [
      { tag: '[Q-3]', text: 'Are you running solo, with a small team, or managing an agency?' },
    ],
  },
  {
    key: 'timeline',
    lines: [
      { tag: '[Q-4]', text: 'If the right plan showed up today — would you move on it?' },
      { tag: '', text: '(yes / probably / still deciding)' },
    ],
  },
]

const BOOT_SEQUENCE = [
  { tag: '[CLAW]', text: 'INITIALIZING...' },
  { tag: '[CLAW]', text: 'SOVEREIGN AUDIT ENGINE — ONLINE.' },
  { tag: '', text: '' },
  { tag: '[CLAW]', text: 'I\'m CLAW. I help operators find the right plan.' },
  { tag: '', text: 'No sales pitch. Just a few quick questions.' },
  { tag: '', text: '' },
]

function parseSpend(input: string): number | null {
  const match = input.replace(/[$,\s]/g, '').match(/^\d+$/)
  return match ? parseInt(match[0], 10) : null
}

function getRecommendation(answers: Record<string, string>): {
  plan: string
  slug: string
  lines: { tag: string; text: string }[]
} {
  const spend = parseSpend(answers.spend || '0') || 0
  const goal = (answers.goal || '').toLowerCase()
  const size = (answers.size || '').toLowerCase()

  let plan = 'STARTER'
  let slug = 'starter'
  let reason = 'An efficient entry point to consolidate your stack.'

  if (size.includes('agency') || size.includes('client')) {
    plan = 'AGENCY'
    slug = 'agency'
    reason = 'White-label sub-accounts and unlimited seats — built for scale.'
  } else if (spend > 500 || goal.includes('scale') || goal.includes('launch') || size.includes('team')) {
    plan = 'ELITE'
    slug = 'elite'
    reason = 'Full predictive engine, Vault security, and custom domain — maximum leverage.'
  } else if (spend > 200 || goal.includes('lead') || goal.includes('crm') || goal.includes('client')) {
    plan = 'PRO'
    slug = 'pro'
    reason = 'Sovereign CRM and lead pipeline — close more, retain more.'
  }

  const annualPlanCost = { starter: 1440, pro: 2148, elite: 2640, agency: 6000 }[slug] || 1440
  const annualSavings = spend > 0 ? Math.max(0, spend * 12 - annualPlanCost) : 0

  const lines: { tag: string; text: string }[] = [
    { tag: '', text: '' },
    { tag: '[ANALYSIS]', text: '─────────────────────────────' },
  ]

  if (spend > 0) {
    lines.push({ tag: '[AUDIT]', text: `CURRENT MONTHLY BURN: $${spend.toLocaleString()}` })
    lines.push({ tag: '[AUDIT]', text: `ANNUAL BLEED: $${(spend * 12).toLocaleString()}` })
    lines.push({ tag: '', text: '─────────────────────────────' })
  }

  lines.push({ tag: '[VERDICT]', text: `RECOMMENDED PLAN: ${plan}` })
  lines.push({ tag: '', text: reason })

  if (annualSavings > 0) {
    lines.push({ tag: '[SAVINGS]', text: `ESTIMATED ANNUAL SAVINGS: $${annualSavings.toLocaleString()}` })
  }

  lines.push({ tag: '', text: '─────────────────────────────' })
  lines.push({ tag: '[CLAW]', text: 'Activate below. Or ask me anything.' })

  return { plan, slug, lines }
}

let _id = 0
function uid() { return ++_id }

export default function ClawLanding() {
  const navigate = useNavigate()
  const [entries, setEntries] = useState<Entry[]>([])
  const [input, setInput] = useState('')
  const [step, setStep] = useState(-1)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [recommendation, setRecommendation] = useState<{ plan: string; slug: string } | null>(null)
  const [booted, setBooted] = useState(false)
  const [showPlans, setShowPlans] = useState(false)
  const feedRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const addEntry = (tag: string, text: string, type?: Entry['type']) => {
    setEntries(prev => [...prev, { id: uid(), tag, text, type }])
  }

  const addEntries = (lines: { tag: string; text: string }[], delayBase = 0, stepMs = 280) => {
    lines.forEach((line, i) => {
      setTimeout(() => {
        setEntries(prev => [...prev, { id: uid(), tag: line.tag, text: line.text }])
      }, delayBase + i * stepMs)
    })
    return delayBase + lines.length * stepMs
  }

  useEffect(() => {
    let delay = 400
    BOOT_SEQUENCE.forEach((line, i) => {
      setTimeout(() => {
        setEntries(prev => [...prev, { id: uid(), tag: line.tag, text: line.text }])
        if (i === BOOT_SEQUENCE.length - 1) {
          setBooted(true)
          setStep(0)
        }
      }, delay + i * 320)
    })
  }, [])

  useEffect(() => {
    if (step >= 0 && step < MDP_QUESTIONS.length && booted) {
      const q = MDP_QUESTIONS[step]
      const delay = step === 0 ? 100 : 300
      addEntries(q.lines, delay)
    }
  }, [step, booted])

  useEffect(() => {
    if (feedRef.current) {
      setTimeout(() => {
        if (feedRef.current) {
          feedRef.current.scrollTop = feedRef.current.scrollHeight
        }
      }, 50)
    }
  }, [entries])

  useEffect(() => {
    if (booted && step >= 0) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [booted, step])

  const handleFreeChat = (text: string) => {
    const lower = text.toLowerCase()
    const spend = parseSpend(text)

    if (spend !== null && spend >= 0) {
      const newAnswers = { ...answers, spend: text }
      setAnswers(newAnswers)
      const annual = spend * 12
      setTimeout(() => {
        addEntries([
          { tag: '[AUDIT]', text: `CURRENT MONTHLY BURN: $${spend.toLocaleString()}` },
          { tag: '[AUDIT]', text: `ANNUAL BLEED: $${annual.toLocaleString()}` },
          { tag: '[CLAW]', text: spend > 300 ? 'That\'s a significant stack. Let me show you what consolidation looks like.' : 'Got it. Here are your options.' },
        ])
        setTimeout(() => setShowPlans(true), 900)
      }, 300)
      return
    }

    if (lower.includes('plan') || lower.includes('price') || lower.includes('cost') || lower.includes('how much')) {
      setTimeout(() => {
        addEntries([
          { tag: '[CLAW]', text: 'STARTER: $120/mo — PRO: $179/mo — ELITE: $220/mo — AGENCY: $500/mo' },
          { tag: '', text: 'One-time ownership options also available: $499 / $999 / $1,999' },
          { tag: '[CLAW]', text: 'Which direction fits your operation?' },
        ])
        setShowPlans(true)
      }, 300)
      return
    }

    if (lower.includes('agency') || lower.includes('white label') || lower.includes('clients')) {
      setTimeout(() => {
        addEntries([
          { tag: '[CLAW]', text: 'AGENCY tier is built for operators managing multiple clients.' },
          { tag: '', text: 'White-label sub-accounts. Unlimited seats. $500/mo.' },
        ])
        setRecommendation({ plan: 'AGENCY', slug: 'agency' })
        setShowPlans(true)
      }, 300)
      return
    }

    if (lower.includes('own') || lower.includes('deed') || lower.includes('lifetime') || lower.includes('forever')) {
      setTimeout(() => {
        addEntries([
          { tag: '[DEED]', text: 'OWNERSHIP TRANSFER PROTOCOL:' },
          { tag: '', text: '> Complete source code repository' },
          { tag: '', text: '> Legal ownership deed document' },
          { tag: '', text: '> Lifetime deployment rights — any server' },
          { tag: '', text: '> No recurring platform fees after transfer' },
          { tag: '[CLAW]', text: 'One-time options: $499 (Starter) / $999 (Pro) / $1,999 (Elite)' },
        ])
        setShowPlans(true)
      }, 300)
      return
    }

    if (lower.includes('help') || lower.includes('support')) {
      setTimeout(() => {
        addEntries([
          { tag: '[CLAW]', text: 'Contact: support@marketersassets.com' },
          { tag: '', text: 'Response window: 24 hours.' },
        ])
      }, 300)
      return
    }

    setTimeout(() => {
      addEntries([
        { tag: '[CLAW]', text: 'Understood. Let me show you the full range.' },
        { tag: '', text: 'Choose the tier that fits your operation.' },
      ])
      setShowPlans(true)
    }, 300)
  }

  const send = () => {
    const text = input.trim()
    if (!text) return
    setInput('')

    addEntry('>', text, 'user')

    if (step >= 0 && step < MDP_QUESTIONS.length) {
      const q = MDP_QUESTIONS[step]
      const newAnswers = { ...answers, [q.key]: text }
      setAnswers(newAnswers)

      const nextStep = step + 1

      if (nextStep < MDP_QUESTIONS.length) {
        setStep(nextStep)
      } else {
        setStep(nextStep)
        const rec = getRecommendation(newAnswers)
        const endDelay = addEntries(rec.lines, 300)
        setRecommendation({ plan: rec.plan, slug: rec.slug })
        setTimeout(() => setShowPlans(true), endDelay + 200)
      }
      return
    }

    handleFreeChat(text)
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      send()
    }
  }

  const getPlaceholder = () => {
    if (step >= 0 && step < MDP_QUESTIONS.length) {
      const keys = ['your monthly spend...', 'your main goal...', 'solo / team / agency...', 'yes / probably / deciding...']
      return keys[step] || 'enter response...'
    }
    return 'ask anything...'
  }

  return (
    <div
      className="min-h-screen bg-black flex flex-col items-center justify-start"
      style={{ fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace" }}
    >
      <div className="w-full max-w-2xl flex flex-col min-h-screen">

        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-3 border-b"
          style={{ borderColor: '#1a1a1a', background: '#050505' }}
        >
          <div className="flex items-center gap-2">
            <Terminal size={13} style={{ color: '#f59e0b' }} />
            <span style={{ color: '#555', fontSize: 10, letterSpacing: 2 }}>CLAW_TERMINAL // SOVEREIGN_AUDIT</span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="animate-pulse"
              style={{ fontSize: 9, letterSpacing: 2, color: '#22c55e' }}
            >
              ● LIVE
            </span>
            <span style={{ color: '#333', fontSize: 9, letterSpacing: 2 }}>ENCRYPTION: ACTIVE</span>
          </div>
        </div>

        {/* Scan line overlay */}
        <div className="relative flex-1 flex flex-col overflow-hidden">
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'linear-gradient(rgba(17,17,17,0.4) 1px, transparent 1px)',
              backgroundSize: '100% 3px',
              pointerEvents: 'none',
              zIndex: 0,
              opacity: 0.3,
            }}
          />

          {/* Feed */}
          <div
            ref={feedRef}
            className="flex-1 overflow-y-auto px-5 py-5"
            style={{
              scrollbarWidth: 'none',
              position: 'relative',
              zIndex: 1,
              paddingBottom: showPlans ? 0 : 16,
            }}
          >
            {entries.map(e => (
              <div
                key={e.id}
                style={{
                  marginBottom: e.text === '' ? 8 : 5,
                  fontSize: 13,
                  lineHeight: 1.6,
                  color: e.tag === '>' ? '#666' : '#e4e4e7',
                }}
              >
                {e.tag && (
                  <span
                    style={{
                      fontWeight: 700,
                      marginRight: 10,
                      fontSize: 11,
                      color:
                        e.tag === '>' ? '#444'
                          : e.tag === '[AUDIT]' ? '#f59e0b'
                          : e.tag === '[ANALYSIS]' ? '#555'
                          : e.tag === '[VERDICT]' ? '#22c55e'
                          : e.tag === '[SAVINGS]' ? '#22c55e'
                          : e.tag === '[DEED]' ? '#f59e0b'
                          : e.tag === '[CLAW]' ? '#f59e0b'
                          : e.tag.startsWith('[Q-') ? '#38bdf8'
                          : '#555',
                    }}
                  >
                    {e.tag}
                  </span>
                )}
                {e.text}
              </div>
            ))}

            {/* Plan cards */}
            {showPlans && (
              <div className="mt-6 mb-4 space-y-2">
                <div style={{ color: '#555', fontSize: 11, letterSpacing: 2, marginBottom: 12 }}>
                  ── SELECT YOUR TIER ──────────────────
                </div>
                {PLANS.map(plan => (
                  <button
                    key={plan.slug}
                    onClick={() => navigate(`/plans/${plan.slug}`)}
                    className="w-full text-left transition-all duration-150 group"
                    style={{
                      background: recommendation?.slug === plan.slug ? 'rgba(245,158,11,0.05)' : 'transparent',
                      border: `1px solid ${recommendation?.slug === plan.slug ? plan.color + '60' : '#1f1f1f'}`,
                      padding: '12px 16px',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = plan.color + '80'
                      ;(e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.02)'
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = recommendation?.slug === plan.slug ? plan.color + '60' : '#1f1f1f'
                      ;(e.currentTarget as HTMLButtonElement).style.background = recommendation?.slug === plan.slug ? 'rgba(245,158,11,0.05)' : 'transparent'
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Zap size={12} style={{ color: plan.color, flexShrink: 0 }} />
                        <div>
                          <div className="flex items-center gap-2">
                            <span style={{ color: plan.color, fontWeight: 700, fontSize: 12, letterSpacing: 2 }}>
                              {plan.name}
                            </span>
                            {plan.badge && (
                              <span
                                style={{
                                  fontSize: 9,
                                  letterSpacing: 2,
                                  color: '#000',
                                  background: plan.color,
                                  padding: '1px 6px',
                                  fontWeight: 700,
                                }}
                              >
                                {plan.badge}
                              </span>
                            )}
                            {recommendation?.slug === plan.slug && !plan.badge && (
                              <span
                                style={{
                                  fontSize: 9,
                                  letterSpacing: 2,
                                  color: '#000',
                                  background: plan.color,
                                  padding: '1px 6px',
                                  fontWeight: 700,
                                }}
                              >
                                YOUR FIT
                              </span>
                            )}
                          </div>
                          <div style={{ color: '#666', fontSize: 11, marginTop: 2 }}>{plan.tagline}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span style={{ color: '#e4e4e7', fontWeight: 700, fontSize: 14 }}>
                          {plan.price}<span style={{ color: '#555', fontSize: 11 }}>{plan.period}</span>
                        </span>
                        <ArrowRight size={12} style={{ color: '#444' }} className="group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </button>
                ))}

                <div style={{ color: '#333', fontSize: 10, letterSpacing: 1, marginTop: 8, paddingTop: 8, borderTop: '1px solid #111' }}>
                  ALL PLANS INCLUDE 34 AI MODULES · NO CONTRACTS · CANCEL ANYTIME
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div
            style={{
              borderTop: '1px solid #1a1a1a',
              padding: '14px 20px',
              background: '#000',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <div className="flex items-center gap-3">
              <span style={{ color: '#f59e0b', fontWeight: 700, fontSize: 16, flexShrink: 0 }}>{'>'}</span>
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                spellCheck={false}
                autoComplete="off"
                placeholder={getPlaceholder()}
                disabled={!booted}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#e4e4e7',
                  fontFamily: 'inherit',
                  fontSize: 14,
                  outline: 'none',
                  width: '100%',
                  caretColor: '#f59e0b',
                  opacity: booted ? 1 : 0.3,
                }}
              />
              <button
                onClick={send}
                disabled={!input.trim() || !booted}
                style={{
                  background: input.trim() && booted ? '#f59e0b' : '#111',
                  border: 'none',
                  color: input.trim() && booted ? '#000' : '#333',
                  fontFamily: 'inherit',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: 2,
                  padding: '6px 12px',
                  cursor: input.trim() && booted ? 'pointer' : 'default',
                  transition: 'all 0.15s',
                  flexShrink: 0,
                }}
              >
                SEND
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: '10px 20px',
            borderTop: '1px solid #111',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ color: '#333', fontSize: 9, letterSpacing: 2 }}>SECURED · 256-BIT ENCRYPTION</span>
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/')}
              style={{ color: '#444', fontSize: 9, letterSpacing: 1, background: 'none', border: 'none', cursor: 'pointer' }}
            >
              HOME
            </button>
            <button
              onClick={() => navigate('/plans')}
              style={{ color: '#444', fontSize: 9, letterSpacing: 1, background: 'none', border: 'none', cursor: 'pointer' }}
            >
              VIEW ALL PLANS
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
