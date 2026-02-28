import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Terminal, ArrowRight, Zap, MessageCircle } from 'lucide-react'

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
  sovereignBonus?: boolean
}

const PLANS: PlanCard[] = [
  {
    slug: 'starter',
    name: 'STARTER SOVEREIGN',
    price: '$499',
    period: ' one-time',
    tagline: 'Solo operators. Full platform. One-time deed.',
    color: '#a1a1aa',
  },
  {
    slug: 'pro',
    name: 'PRO FREEDOM',
    price: '$999',
    period: ' one-time',
    tagline: 'Sovereign CRM. Lead pipeline. Own it forever.',
    color: '#38bdf8',
  },
  {
    slug: 'elite',
    name: 'ELITE OPERATOR',
    price: '$1,999',
    period: ' one-time',
    tagline: 'Full predictive engine. Maximum leverage. Sovereign Bonus included.',
    badge: 'RECOMMENDED',
    color: '#f59e0b',
    sovereignBonus: true,
  },
  {
    slug: 'agency',
    name: 'AGENCY EMPIRE',
    price: '$2,999',
    period: ' one-time',
    tagline: 'White-label. Sub-accounts. Built for scale.',
    color: '#22c55e',
    sovereignBonus: true,
  },
  {
    slug: 'dubai',
    name: 'DUBAI FORTRESS',
    price: '$4,999',
    period: ' one-time',
    tagline: 'Air-gapped. Private. Zero API bleed. Full Sovereign Bonus.',
    badge: 'FORTRESS',
    color: '#06b6d4',
    sovereignBonus: true,
  },
  {
    slug: 'managed',
    name: 'MANAGED HYBRID',
    price: '$1,499',
    period: ' + $99/mo',
    tagline: 'Done-for-you deployment. Architect on-call.',
    color: '#f97316',
  },
]

const EMERGING_TOOLS = [
  { key: 'visualai', name: 'Visual AI Tool', label: 'Text-to-Visuals', monthly: 15, fiveYear: 900 },
  { key: 'musicgen', name: 'Music Generator', label: 'Music/Audio Gen', monthly: 24, fiveYear: 1440 },
  { key: 'thumbengine', name: 'Thumbnail Engine', label: 'Thumbnail Creation', monthly: 20, fiveYear: 1200 },
  { key: 'chartai', name: 'Chart AI', label: 'Data Visualization', monthly: 15, fiveYear: 900 },
  { key: 'dictation', name: 'AI Dictation Tool', label: 'AI Dictation', monthly: 15, fiveYear: 900 },
  { key: 'transcriber', name: 'Transcription Tool', label: 'Transcription/Memory', monthly: 15, fiveYear: 150 },
  { key: 'musiclicense', name: 'Music Library', label: 'Music Licensing', monthly: 25, fiveYear: 1500 },
  { key: 'aiassist', name: 'AI Assistant', label: 'AI Assistant', monthly: 30, fiveYear: 1800 },
  { key: 'crmtool', name: 'CRM Platform', label: 'CRM', monthly: 90, fiveYear: 5400 },
  { key: 'designtool', name: 'Design Platform', label: 'Design', monthly: 15, fiveYear: 900 },
  { key: 'chatai', name: 'Chat AI Tool', label: 'AI Assistant', monthly: 20, fiveYear: 1200 },
]

const WHALE_KEYWORDS = [
  'dubai', 'uae', 'house', 'family office', 'private', 'privacy',
  'air-gapped', 'air gapped', 'wealth', 'fortress', 'migration',
  'setup help', 'firefly', 'architect', 'dirhams', 'real estate',
  'property', 'sovereign', 'offshore', 'saudi', 'gulf', 'riyadh',
  'abu dhabi', 'sharjah', 'doha', 'qatar', 'kuwait', 'bahrain',
]

const MDP_QUESTIONS = [
  {
    key: 'spend',
    lines: [
      { tag: '[CLAW]', text: 'INITIALIZING SOVEREIGN AUDIT...' },
      { tag: '', text: '' },
      { tag: '[Q-1]', text: 'What are you currently spending on SaaS tools each month?' },
      { tag: '', text: "(Type a number — e.g. 500, 2000, or 0 if you're just starting)" },
    ],
  },
  {
    key: 'tools',
    lines: [
      { tag: '[Q-2]', text: 'Which tools are you paying for right now?' },
      { tag: '', text: '(e.g. CRM tool, design platform, AI assistant, music generator...)' },
      { tag: '', text: 'Or type "skip" to continue.' },
    ],
  },
  {
    key: 'goal',
    lines: [
      { tag: '[Q-3]', text: "What's the main thing you're trying to scale right now?" },
      { tag: '', text: '(leads, content, ads, brand, agency clients, Dubai operation...)' },
    ],
  },
  {
    key: 'size',
    lines: [
      { tag: '[Q-4]', text: 'Team size — solo, small team (2-4), or agency (5+)?' },
    ],
  },
  {
    key: 'context',
    lines: [
      { tag: '[Q-5]', text: 'Anything else I should know? (Optional — or "skip")' },
      { tag: '', text: '(Dubai setup, family office, privacy requirements, data sovereignty...)' },
    ],
  },
  {
    key: 'timeline',
    lines: [
      { tag: '[Q-6]', text: 'If the right solution showed up today — would you move on it?' },
      { tag: '', text: '(yes / probably / still deciding)' },
    ],
  },
]

const BOOT_SEQUENCE = [
  { tag: '[CLAW]', text: 'INITIALIZING...' },
  { tag: '[CLAW]', text: 'SOVEREIGN AUDIT ENGINE — ONLINE.' },
  { tag: '[SYS]', text: 'SAAS EXODUS PROTOCOL — ARMED.' },
  { tag: '[SYS]', text: 'MIDDLE EAST FORTRESS NODE — ACTIVE.' },
  { tag: '', text: '' },
  { tag: '[CLAW]', text: "I'm CLAW. I find financial leaks. I stop them." },
  { tag: '', text: 'No pitch. No fluff. Just math and a verdict.' },
  { tag: '', text: '' },
]

function parseSpend(input: string): number | null {
  const match = input.replace(/[$,\s]/g, '').match(/^\d+(\.\d+)?$/)
  return match ? Math.round(parseFloat(match[0])) : null
}

function detectEmergingTools(text: string): typeof EMERGING_TOOLS {
  const lower = text.toLowerCase()
  return EMERGING_TOOLS.filter(t =>
    lower.includes(t.key) ||
    lower.includes(t.name.toLowerCase()) ||
    lower.includes(t.label.toLowerCase().split('/')[0].trim())
  )
}

function detectWhale(answers: Record<string, string>, spend: number, teamSize: number): boolean {
  const allText = Object.values(answers).join(' ').toLowerCase()
  const hasWhaleKeyword = WHALE_KEYWORDS.some(k => allText.includes(k))
  return spend > 1000 || teamSize > 5 || hasWhaleKeyword
}

function extractTeamSize(text: string): number {
  const lower = text.toLowerCase()
  if (lower.includes('agency') || lower.includes('5+') || lower.includes('large') || lower.includes('six') || lower.includes('10') || lower.includes('team of')) return 6
  if (lower.includes('team') || lower.includes('small') || lower.includes('3') || lower.includes('4')) return 3
  return 1
}

interface RecResult {
  plan: string
  slug: string
  isWhale: boolean
  emergingDetected: typeof EMERGING_TOOLS
  spend: number
  teamSize: number
  lines: { tag: string; text: string }[]
}

function getRecommendation(answers: Record<string, string>): RecResult {
  const spend = parseSpend(answers.spend || '0') || 0
  const goal = (answers.goal || '').toLowerCase()
  const size = (answers.size || '').toLowerCase()
  const toolsText = (answers.tools || '').toLowerCase()
  const contextText = (answers.context || '').toLowerCase()
  const allText = Object.values(answers).join(' ').toLowerCase()

  const teamSize = extractTeamSize(size)
  const emergingDetected = detectEmergingTools(toolsText + ' ' + allText)
  const isWhale = detectWhale(answers, spend, teamSize)

  const emergingMonthly = emergingDetected.reduce((s, t) => s + t.monthly, 0)
  const emergingFiveYear = emergingDetected.reduce((s, t) => s + t.fiveYear, 0)
  const baseFiveYear = spend * 60
  const agencyFiveYear = teamSize > 4 ? emergingMonthly * 60 * 5 : 0
  const totalFiveYear = baseFiveYear + emergingFiveYear + agencyFiveYear

  const isME = WHALE_KEYWORDS.filter(k => ['dubai', 'uae', 'dirhams', 'real estate', 'saudi', 'gulf', 'riyadh', 'abu dhabi', 'sharjah', 'doha', 'qatar', 'kuwait', 'bahrain'].includes(k))
    .some(k => allText.includes(k))

  let plan = 'STARTER SOVEREIGN'
  let slug = 'starter'

  if (isWhale || spend > 2000 || isME) {
    plan = 'DUBAI FORTRESS'
    slug = 'dubai'
  } else if (size.includes('agency') || size.includes('client') || teamSize > 4 || contextText.includes('agency')) {
    plan = 'AGENCY EMPIRE'
    slug = 'agency'
  } else if (spend > 800 || goal.includes('scale') || goal.includes('launch') || goal.includes('dubai') || goal.includes('lead gen')) {
    plan = 'ELITE OPERATOR'
    slug = 'elite'
  } else if (spend > 300 || goal.includes('lead') || goal.includes('crm') || goal.includes('client')) {
    plan = 'PRO FREEDOM'
    slug = 'pro'
  }

  const lines: { tag: string; text: string }[] = [
    { tag: '', text: '' },
    { tag: '[ANALYSIS]', text: '─────────────────────────────────────────' },
  ]

  if (isME) {
    lines.push({ tag: '[NODE_SYNC]', text: 'MIDDLE_EAST_FORTRESS_ACTIVE.' })
    lines.push({ tag: '[ANALYSIS]', text: 'Western SaaS tools store your data on foreign servers.' })
    lines.push({ tag: '[ANALYSIS]', text: 'Voicenotes, Artlist, Grok — extraction-tools. They take your data and your Dirhams monthly.' })
    lines.push({ tag: '', text: '' })
  }

  if (spend > 0) {
    lines.push({ tag: '[AUDIT]', text: `CURRENT MONTHLY BURN: $${spend.toLocaleString()}` })
    lines.push({ tag: '[AUDIT]', text: `5-YEAR BASE BLEED: $${baseFiveYear.toLocaleString()}` })
  }

  if (emergingDetected.length > 0) {
    lines.push({ tag: '', text: '' })
    lines.push({ tag: '[LEAK_DETECTED]', text: 'FRAGMENTED_AGENT_SYNDROME.' })
    lines.push({ tag: '[ANALYSIS]', text: `Paying for individual nodes: ${emergingDetected.map(t => t.name).join(', ')}` })
    lines.push({ tag: '[AUDIT]', text: `EMERGING BLEED: $${emergingMonthly}/mo → $${emergingFiveYear.toLocaleString()} over 5 years` })
    if (teamSize > 4) {
      lines.push({ tag: '[AUDIT]', text: `AGENCY MULTIPLIER (×${teamSize} users): +$${agencyFiveYear.toLocaleString()} extra 5-yr leak` })
    }
    lines.push({ tag: '[AUDIT]', text: `TOTAL 5-YEAR BLEED: $${totalFiveYear.toLocaleString()}` })
  } else if (spend > 0) {
    lines.push({ tag: '[AUDIT]', text: `TOTAL 5-YEAR BLEED: $${totalFiveYear.toLocaleString()}` })
  }

  lines.push({ tag: '', text: '' })
  lines.push({ tag: '[SOLUTION]', text: 'Al Maha replaces fragmented nodes with private, secure, integrated inter-agent workflows.' })
  lines.push({ tag: '', text: 'Agent 01 (Voice) → Agent 02 (Visuals) → Agent 03 (Deployment)' })
  lines.push({ tag: '', text: '' })
  lines.push({ tag: '[VERDICT]', text: `RECOMMENDED TIER: ${plan}` })
  lines.push({ tag: '[VERDICT]', text: 'Stop renting your intelligence. One-time deed. Zero monthly API bleed.' })
  lines.push({ tag: '', text: '─────────────────────────────────────────' })

  if (isWhale) {
    lines.push({ tag: '[FIREFLY]', text: 'WHALE PROFILE DETECTED. PIGGY BANK FIREFLY PROTOCOL — ACTIVATED.' })
    lines.push({ tag: '', text: 'Direct Architect alignment available. Priority private channel.' })
  } else {
    lines.push({ tag: '[CLAW]', text: 'Select your tier below. Or ask me anything.' })
  }

  return { plan, slug, isWhale, emergingDetected, spend, teamSize, lines }
}

let _id = 0
function uid() { return ++_id }

const FLOWCHART_NODES = [
  { label: 'TEXT_INPUT', color: '#666', sub: '' },
  { label: 'VOICE_NODE', color: '#22c55e', sub: 'Voicenotes/Flow' },
  { label: 'LOGIC_ORCHESTRATOR', color: '#f59e0b', sub: '' },
  { label: 'VISUAL_AGENT', color: '#38bdf8', sub: 'Napkin/Thumbfast' },
  { label: 'CHART_AGENT', color: '#a3a3a3', sub: 'Chart Gen' },
  { label: 'SUNO_AGENT', color: '#f97316', sub: 'Audio/Artlist' },
  { label: 'SOVEREIGN_OUTPUT', color: '#06b6d4', sub: '' },
]

function InterAgentFlowchart() {
  return (
    <div
      style={{
        marginTop: 20,
        marginBottom: 16,
        border: '1px solid #0e7490',
        background: 'rgba(6,182,212,0.03)',
        padding: '16px',
      }}
    >
      <div style={{ color: '#06b6d4', fontSize: 10, letterSpacing: 2, marginBottom: 12, fontWeight: 700 }}>
        PRIVATE INTER-AGENT ORCHESTRATION: $0/MO
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
        {FLOWCHART_NODES.map((node, i) => (
          <div key={node.label} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div
              style={{
                border: `1px solid ${node.color}`,
                padding: '5px 8px',
                color: node.color,
                fontWeight: 700,
                fontSize: 9,
                letterSpacing: 1,
                minWidth: 72,
                textAlign: 'center',
                animation: `pulse-node 2s ease-in-out ${i * 0.3}s infinite`,
              }}
            >
              <div>{node.label}</div>
              {node.sub && <div style={{ color: '#555', fontSize: 8, marginTop: 2 }}>{node.sub}</div>}
            </div>
            {i < FLOWCHART_NODES.length - 1 && (
              <span style={{ color: '#333', fontSize: 11 }}>&#8594;</span>
            )}
          </div>
        ))}
      </div>
      <div style={{ color: '#444', fontSize: 9, marginTop: 12, lineHeight: 1.7 }}>
        <span style={{ color: '#06b6d4' }}>Integrated:</span> Agents speak directly.{'  '}
        <span style={{ color: '#06b6d4' }}>Secure:</span> No data leaves your Dubai Fortress.{'  '}
        <span style={{ color: '#06b6d4' }}>Owned:</span> Full source code + deed. Sovereign Bonus — all emerging tools replaced.
      </div>
    </div>
  )
}

function WhaleButton() {
  return (
    <div style={{ marginTop: 20, marginBottom: 16 }}>
      <div
        style={{
          color: '#06b6d4',
          fontSize: 10,
          letterSpacing: 2,
          marginBottom: 8,
          fontWeight: 700,
          textAlign: 'center',
          animation: 'firefly-glow 1.5s ease-in-out infinite',
        }}
      >
        WHATSAPP PIGGY BANK FIREFLY PROTOCOL ACTIVATED.
      </div>
      <div style={{ color: '#555', fontSize: 10, letterSpacing: 1, textAlign: 'center', marginBottom: 14 }}>
        Reply &apos;FIREFLY&apos; or click to connect directly to Architect for priority private alignment.
      </div>
      <a
        href="https://wa.me/61413154218?text=INITIATE%20ARCHITECT%20REVIEW:%20SaaS%20Exodus%20confirmed."
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          width: '100%',
          background: 'transparent',
          border: '2px solid #06b6d4',
          color: '#06b6d4',
          padding: '14px 20px',
          fontFamily: 'inherit',
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: 2,
          cursor: 'pointer',
          textDecoration: 'none',
          animation: 'whale-pulse 1.5s ease-in-out infinite',
          boxSizing: 'border-box',
        }}
      >
        <MessageCircle size={16} />
        CLAIM SOVEREIGN DEED &amp; KILL THE BLEED
      </a>
    </div>
  )
}

interface RecommendationState {
  plan: string
  slug: string
  isWhale: boolean
  emergingDetected: typeof EMERGING_TOOLS
  spend: number
  teamSize: number
}

export default function ClawLanding() {
  const navigate = useNavigate()
  const [entries, setEntries] = useState<Entry[]>([])
  const [input, setInput] = useState('')
  const [step, setStep] = useState(-1)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [recommendation, setRecommendation] = useState<RecommendationState | null>(null)
  const [booted, setBooted] = useState(false)
  const [showPlans, setShowPlans] = useState(false)
  const [showFlowchart, setShowFlowchart] = useState(false)
  const feedRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const addEntries = (lines: { tag: string; text: string }[], delayBase = 0, stepMs = 260) => {
    lines.forEach((line, i) => {
      setTimeout(() => {
        setEntries(prev => [...prev, { id: uid(), tag: line.tag, text: line.text }])
      }, delayBase + i * stepMs)
    })
    return delayBase + lines.length * stepMs
  }

  useEffect(() => {
    const delay = 400
    BOOT_SEQUENCE.forEach((line, i) => {
      setTimeout(() => {
        setEntries(prev => [...prev, { id: uid(), tag: line.tag, text: line.text }])
        if (i === BOOT_SEQUENCE.length - 1) {
          setBooted(true)
          setStep(0)
        }
      }, delay + i * 300)
    })
  }, [])

  useEffect(() => {
    if (step >= 0 && step < MDP_QUESTIONS.length && booted) {
      addEntries(MDP_QUESTIONS[step].lines, step === 0 ? 100 : 300)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, booted])

  useEffect(() => {
    if (feedRef.current) {
      setTimeout(() => {
        if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight
      }, 50)
    }
  }, [entries, showPlans, showFlowchart])

  useEffect(() => {
    if (booted && step >= 0) setTimeout(() => inputRef.current?.focus(), 100)
  }, [booted, step])

  const handleFreeChat = (text: string) => {
    const lower = text.toLowerCase()
    const spendVal = parseSpend(text)
    const isWhaleMsg = WHALE_KEYWORDS.some(k => lower.includes(k))

    if (isWhaleMsg) {
      setTimeout(() => {
        addEntries([
          { tag: '[NODE_SYNC]', text: 'MIDDLE_EAST_FORTRESS_ACTIVE.' },
          { tag: '[FIREFLY]', text: 'WHALE SIGNAL DETECTED.' },
          { tag: '', text: 'PIGGY BANK FIREFLY PROTOCOL — ACTIVATED.' },
          { tag: '', text: 'Routing to direct Architect channel...' },
        ])
        setRecommendation({ plan: 'DUBAI FORTRESS', slug: 'dubai', isWhale: true, emergingDetected: [], spend: 0, teamSize: 6 })
        setShowPlans(true)
      }, 300)
      return
    }

    const emergingInMsg = detectEmergingTools(text)
    if (emergingInMsg.length > 0) {
      const monthly = emergingInMsg.reduce((s, t) => s + t.monthly, 0)
      const fiveYr = emergingInMsg.reduce((s, t) => s + t.fiveYear, 0)
      setTimeout(() => {
        addEntries([
          { tag: '[LEAK_DETECTED]', text: 'FRAGMENTED_AGENT_SYNDROME.' },
          { tag: '[ANALYSIS]', text: `Tools detected: ${emergingInMsg.map(t => t.name).join(', ')}` },
          { tag: '[AUDIT]', text: `Bleed: $${monthly}/mo → $${fiveYr.toLocaleString()} over 5 years` },
          { tag: '[SOLUTION]', text: 'Al Maha replaces all of these. One deed. $0/mo after.' },
        ])
        setShowFlowchart(true)
        setTimeout(() => setShowPlans(true), 1200)
      }, 300)
      return
    }

    if (spendVal !== null && spendVal >= 0) {
      setTimeout(() => {
        addEntries([
          { tag: '[AUDIT]', text: `MONTHLY BURN: $${spendVal.toLocaleString()}` },
          { tag: '[AUDIT]', text: `ANNUAL BLEED: $${(spendVal * 12).toLocaleString()}` },
          { tag: '[AUDIT]', text: `5-YEAR TOTAL BLEED: $${(spendVal * 60).toLocaleString()}` },
          { tag: '[CLAW]', text: spendVal > 500 ? 'That bleed is serious. Here is how to stop it.' : 'Got it. Here are your options.' },
        ])
        setTimeout(() => setShowPlans(true), 900)
      }, 300)
      return
    }

    if (lower.includes('plan') || lower.includes('price') || lower.includes('cost') || lower.includes('how much')) {
      setTimeout(() => {
        addEntries([
          { tag: '[CLAW]', text: 'SOVEREIGN TIERS: $499 / $999 / $1,999 / $2,999 / $4,999 — all one-time.' },
          { tag: '', text: 'Managed Hybrid: $1,499 + $99/mo. No recurring SaaS fees after deed transfer.' },
        ])
        setShowPlans(true)
      }, 300)
      return
    }

    if (lower.includes('dubai') || lower.includes('uae') || lower.includes('middle east') || lower.includes('rental') || lower.includes('western')) {
      setTimeout(() => {
        addEntries([
          { tag: '[NODE_SYNC]', text: 'MIDDLE_EAST_FORTRESS_ACTIVE.' },
          { tag: '[ANALYSIS]', text: 'Western SaaS are extraction-tools. They take your data and your Dirhams monthly.' },
          { tag: '[ANALYSIS]', text: 'Oryxx is the only Sovereign AI built for the Middle East. Own the machine. Kill the rental tax.' },
          { tag: '[VERDICT]', text: 'DUBAI FORTRESS: $4,999 one-time. Air-gapped. Private. Zero API bleed.' },
        ])
        setRecommendation({ plan: 'DUBAI FORTRESS', slug: 'dubai', isWhale: true, emergingDetected: [], spend: 0, teamSize: 6 })
        setShowPlans(true)
      }, 300)
      return
    }

    if (lower.includes('agency') || lower.includes('white label') || lower.includes('clients')) {
      setTimeout(() => {
        addEntries([
          { tag: '[CLAW]', text: 'AGENCY EMPIRE is built for operators managing multiple clients.' },
          { tag: '', text: 'White-label sub-accounts. $2,999 one-time deed.' },
        ])
        setRecommendation({ plan: 'AGENCY EMPIRE', slug: 'agency', isWhale: false, emergingDetected: [], spend: 0, teamSize: 5 })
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
          { tag: '', text: '> Zero recurring fees after transfer' },
          { tag: '[CLAW]', text: 'Tiers: $499 → $999 → $1,999 → $2,999 → $4,999' },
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
      addEntries([{ tag: '[CLAW]', text: 'Understood. Let me show you the full sovereign range.' }])
      setShowPlans(true)
    }, 300)
  }

  const send = () => {
    const text = input.trim()
    if (!text) return
    setInput('')

    setEntries(prev => [...prev, { id: uid(), tag: '>', text, type: 'user' }])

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
        if (rec.emergingDetected.length > 0) {
          setTimeout(() => setShowFlowchart(true), endDelay + 100)
        }
        setRecommendation({
          plan: rec.plan,
          slug: rec.slug,
          isWhale: rec.isWhale,
          emergingDetected: rec.emergingDetected,
          spend: rec.spend,
          teamSize: rec.teamSize,
        })
        setTimeout(() => setShowPlans(true), endDelay + 400)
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
      const keys = [
        'monthly spend in $...',
        'CRM, design tool, AI chat, music gen... or "skip"',
        'leads, content, ads, Dubai operation...',
        'solo / small team / agency...',
        'Dubai setup, family office, data sovereignty... or "skip"',
        'yes / probably / deciding...',
      ]
      return keys[step] || 'enter response...'
    }
    return 'ask anything...'
  }

  const getTagColor = (tag: string): string => {
    switch (tag) {
      case '>': return '#444'
      case '[AUDIT]': return '#f59e0b'
      case '[VERDICT]': return '#22c55e'
      case '[SAVINGS]': return '#22c55e'
      case '[DEED]': return '#f59e0b'
      case '[CLAW]': return '#f59e0b'
      case '[SOLUTION]': return '#38bdf8'
      case '[LEAK_DETECTED]': return '#ef4444'
      case '[FIREFLY]': return '#06b6d4'
      case '[NODE_SYNC]': return '#06b6d4'
      case '[SYS]': return '#3f3f46'
      case '[ANALYSIS]': return '#52525b'
      default:
        if (tag.startsWith('[Q-')) return '#38bdf8'
        return '#52525b'
    }
  }

  const plansToShow = showPlans && !recommendation?.isWhale ? PLANS : []

  return (
    <>
      <style>{`
        @keyframes whale-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(6,182,212,0.4); border-color: #06b6d4; }
          50% { box-shadow: 0 0 0 10px rgba(6,182,212,0); border-color: #67e8f9; }
        }
        @keyframes pulse-node {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.55; }
        }
        @keyframes firefly-glow {
          0%, 100% { text-shadow: 0 0 4px rgba(6,182,212,0.7); }
          50% { text-shadow: 0 0 14px rgba(6,182,212,1); }
        }
      `}</style>
      <div
        className="min-h-screen bg-black flex flex-col items-center justify-start"
        style={{ fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace" }}
      >
        <div className="w-full max-w-2xl flex flex-col min-h-screen">

          <div
            className="flex items-center justify-between px-5 py-3 border-b"
            style={{ borderColor: '#1a1a1a', background: '#050505' }}
          >
            <div className="flex items-center gap-2">
              <Terminal size={13} style={{ color: '#f59e0b' }} />
              <span style={{ color: '#555', fontSize: 10, letterSpacing: 2 }}>CLAW_TERMINAL // SAAS_EXODUS_ENGINE</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="animate-pulse" style={{ fontSize: 9, letterSpacing: 2, color: '#22c55e' }}>
                &#9679; LIVE
              </span>
              <span style={{ color: '#333', fontSize: 9, letterSpacing: 2 }}>BLEED_DETECTOR: ARMED</span>
            </div>
          </div>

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

            <div
              ref={feedRef}
              className="flex-1 overflow-y-auto px-5 py-5"
              style={{ scrollbarWidth: 'none', position: 'relative', zIndex: 1 }}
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
                        color: getTagColor(e.tag),
                        animation: (e.tag === '[FIREFLY]' || e.tag === '[NODE_SYNC]') ? 'firefly-glow 1.5s ease-in-out infinite' : undefined,
                      }}
                    >
                      {e.tag}
                    </span>
                  )}
                  {e.text}
                </div>
              ))}

              {showFlowchart && <InterAgentFlowchart />}

              {showPlans && recommendation?.isWhale && <WhaleButton />}

              {plansToShow.length > 0 && (
                <div className="mt-4 mb-4 space-y-2">
                  <div style={{ color: '#555', fontSize: 11, letterSpacing: 2, marginBottom: 12 }}>
                    &#9472;&#9472; SOVEREIGN TIERS &#8212; ONE-TIME DEED &#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;
                  </div>
                  {plansToShow.map(plan => (
                    <button
                      key={plan.slug}
                      onClick={() => navigate(`/plans/${plan.slug}`)}
                      className="w-full text-left transition-all duration-150 group"
                      style={{
                        background: recommendation?.slug === plan.slug ? 'rgba(255,255,255,0.03)' : 'transparent',
                        border: `1px solid ${recommendation?.slug === plan.slug ? plan.color + '55' : '#1f1f1f'}`,
                        padding: '12px 16px',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={e => {
                        const el = e.currentTarget as HTMLButtonElement
                        el.style.borderColor = plan.color + '80'
                        el.style.background = 'rgba(255,255,255,0.02)'
                      }}
                      onMouseLeave={e => {
                        const el = e.currentTarget as HTMLButtonElement
                        el.style.borderColor = recommendation?.slug === plan.slug ? plan.color + '55' : '#1f1f1f'
                        el.style.background = recommendation?.slug === plan.slug ? 'rgba(255,255,255,0.03)' : 'transparent'
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Zap size={12} style={{ color: plan.color, flexShrink: 0 }} />
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span style={{ color: plan.color, fontWeight: 700, fontSize: 12, letterSpacing: 2 }}>
                                {plan.name}
                              </span>
                              {plan.badge && (
                                <span style={{ fontSize: 9, letterSpacing: 2, color: '#000', background: plan.color, padding: '1px 6px', fontWeight: 700 }}>
                                  {plan.badge}
                                </span>
                              )}
                              {recommendation?.slug === plan.slug && !plan.badge && (
                                <span style={{ fontSize: 9, letterSpacing: 2, color: '#000', background: plan.color, padding: '1px 6px', fontWeight: 700 }}>
                                  YOUR FIT
                                </span>
                              )}
                              {plan.sovereignBonus && (
                                <span style={{ fontSize: 9, letterSpacing: 1, color: '#555', border: '1px solid #2d2d2d', padding: '1px 5px' }}>
                                  SOVEREIGN BONUS
                                </span>
                              )}
                            </div>
                            <div style={{ color: '#666', fontSize: 11, marginTop: 2 }}>{plan.tagline}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                          <span style={{ color: '#e4e4e7', fontWeight: 700, fontSize: 14 }}>
                            {plan.price}<span style={{ color: '#555', fontSize: 11 }}>{plan.period}</span>
                          </span>
                          <ArrowRight size={12} style={{ color: '#444' }} className="group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    </button>
                  ))}
                  <div style={{ color: '#333', fontSize: 10, letterSpacing: 1, marginTop: 8, paddingTop: 8, borderTop: '1px solid #111' }}>
                    ALL TIERS: ONE-TIME DEED &#183; FULL SOURCE CODE &#183; LIFETIME RIGHTS &#183; SOVEREIGN BONUS ON ELITE+
                  </div>
                </div>
              )}
            </div>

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

          <div
            style={{
              padding: '10px 20px',
              borderTop: '1px solid #111',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ color: '#333', fontSize: 9, letterSpacing: 2 }}>SECURED &#183; 256-BIT &#183; SOVEREIGN</span>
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
    </>
  )
}
