import { useState, useRef, useEffect } from 'react'
import { X, Terminal } from 'lucide-react'

interface Entry {
  tag: string
  text: string
}

const AUDIT_RESPONSES: Record<string, { tag: string; lines: string[] }> = {
  default: {
    tag: '[CLAW]',
    lines: [
      'DIRECTIVE RECEIVED.',
      'The Engine is self-correcting. State your objective and I will align sovereign resources accordingly.',
      'One Activation. One House. Forever.',
    ],
  },
  price: {
    tag: '[CLAW]',
    lines: [
      'COST ANALYSIS INITIATED.',
      'The Sovereign Grant is a one-time allocation of intellectual property.',
      'We do not discount the House legacy. You are acquiring the source — not renting a seat.',
      'STARTER: $120/mo | PRO: $179/mo | ELITE: $220/mo | AGENCY: $500/mo',
      'ONE-TIME OWNERSHIP: $499 / $999 / $1,999',
      'One Activation. One House. Forever.',
    ],
  },
  spend: {
    tag: '[AUDIT]',
    lines: [],
    // handled dynamically
  },
  help: {
    tag: '[CLAW]',
    lines: [
      'SUPPORT PROTOCOL ENGAGED.',
      'The Architect is observing the horizon.',
      'Your log has been filed and secured.',
      'Contact: support@marketersassets.com',
      'Response window: 24 hours.',
    ],
  },
  partner: {
    tag: '[CLAW]',
    lines: [
      'PARTNERSHIP INQUIRY LOGGED.',
      'A House alignment of this magnitude requires Architect review.',
      'Your position in the queue has been secured.',
      'Credentials will be reviewed upon Architect return.',
      'Contact: architect@marketersassets.com',
    ],
  },
  export: {
    tag: '[FORTRESS]',
    lines: [
      'EXPORT PROTOCOL INITIATED.',
      'Navigate to the Fortress pillar to begin ownership transfer.',
      'Source code + legal deed bundled for sovereign deployment.',
      'One Activation. One House. Forever.',
    ],
  },
  modules: {
    tag: '[SYSTEM]',
    lines: [
      'MODULE MANIFEST — 34 TOTAL:',
      '> Intelligence: Market research, SEO, trend analysis — 8 modules',
      '> Fabrication: Content engine, unlimited generation — 12 modules',
      '> Distribution: Multi-channel automation — 8 modules',
      '> Fortress: Ownership, export, legal deed — 4 modules',
      '> Uncensored AI: Direct-response, no throttles — 5 modules',
      '> Reaction Forge: HD video, PiP overlay — 4 modules',
      'All 34 modules active across all plans.',
    ],
  },
  ownership: {
    tag: '[DEED]',
    lines: [
      'OWNERSHIP TRANSFER PROTOCOL:',
      '> Complete source code repository',
      '> Legal ownership deed document',
      '> Lifetime deployment rights — any server',
      '> No recurring platform fees after transfer',
      'The House belongs to you. Permanently.',
    ],
  },
}

function parseSpend(input: string): number | null {
  const match = input.replace(/[$,]/g, '').match(/\d+/)
  return match ? parseInt(match[0], 10) : null
}

function getAuditLines(spend: number): string[] {
  const annual = spend * 12
  const savingsElite = Math.max(0, spend - 220)
  const savingsAnnual = savingsElite * 12
  const breakeven = spend > 0 ? Math.ceil(499 / spend) : 0
  return [
    `CURRENT MONTHLY BURN: $${spend.toLocaleString()}`,
    `ANNUAL BLEED: $${annual.toLocaleString()}`,
    `─────────────────────────────`,
    `SOVEREIGN ELITE PLAN: $220/mo`,
    `MONTHLY SAVINGS: $${savingsElite.toLocaleString()}`,
    `ANNUAL SAVINGS: $${savingsAnnual.toLocaleString()}`,
    `─────────────────────────────`,
    `ONE-TIME OWNERSHIP: $499`,
    `BREAKEVEN: ${breakeven} month${breakeven !== 1 ? 's' : ''} vs current stack`,
    `POST-OWNERSHIP ANNUAL COST: $0`,
    `─────────────────────────────`,
    savingsElite > 0
      ? `VERDICT: REDIRECT $${savingsAnnual.toLocaleString()}/yr TO GROWTH.`
      : `VERDICT: CONSOLIDATE. ONE PLATFORM. FULL OWNERSHIP.`,
    `One Activation. One House. Forever.`,
  ]
}

function getReply(input: string): Entry[] {
  const lower = input.toLowerCase().trim()

  const spend = parseSpend(input)
  if (spend !== null && spend > 0 && (lower.includes('$') || lower.includes('spend') || lower.match(/^\d+$/))) {
    return getAuditLines(spend).map((line, i) => ({
      tag: i === 0 ? '[AUDIT]' : '',
      text: line,
    }))
  }

  let response = AUDIT_RESPONSES.default
  if (lower.includes('price') || lower.includes('cost') || lower.includes('plan') || lower.includes('how much'))
    response = AUDIT_RESPONSES.price
  else if (lower.includes('help') || lower.includes('support') || lower.includes('issue') || lower.includes('problem'))
    response = AUDIT_RESPONSES.help
  else if (lower.includes('partner') || lower.includes('agency') || lower.includes('enterprise') || lower.includes('invest'))
    response = AUDIT_RESPONSES.partner
  else if (lower.includes('export') || lower.includes('download') || lower.includes('source') || lower.includes('deed'))
    response = AUDIT_RESPONSES.export
  else if (lower.includes('module') || lower.includes('pillar') || lower.includes('feature') || lower.includes('what can'))
    response = AUDIT_RESPONSES.modules
  else if (lower.includes('own') || lower.includes('lifetime') || lower.includes('forever') || lower.includes('purchase'))
    response = AUDIT_RESPONSES.ownership

  return response.lines.map((line, i) => ({
    tag: i === 0 ? response.tag : '',
    text: line,
  }))
}

const BOOT_SEQUENCE: Entry[] = [
  { tag: '[CLAW]', text: 'INITIALIZING SYSTEM...' },
  { tag: '[CLAW]', text: 'AUDIT MODE ENGAGED.' },
  { tag: '[CLAW]', text: 'ENTER TOTAL MONTHLY TOOL SPEND TO BEGIN ANALYSIS.' },
  { tag: '[CLAW]', text: 'OR TYPE A COMMAND. SLOTS: 07 ACTIVE.' },
]

export default function ClawAssistant() {
  const [open, setOpen] = useState(false)
  const [entries, setEntries] = useState<Entry[]>([])
  const [input, setInput] = useState('')
  const [booted, setBooted] = useState(false)
  const feedRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open && !booted) {
      let i = 0
      const tick = () => {
        if (i < BOOT_SEQUENCE.length) {
          const entry = BOOT_SEQUENCE[i]
          setEntries(prev => [...prev, entry])
          i++
          setTimeout(tick, 340)
        } else {
          setBooted(true)
        }
      }
      setTimeout(tick, 200)
    }
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open, booted])

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight
    }
  }, [entries])

  const send = () => {
    const text = input.trim()
    if (!text) return
    setInput('')

    setEntries(prev => [...prev, { tag: '>', text }])

    setTimeout(() => {
      const replies = getReply(text)
      setEntries(prev => [...prev, ...replies])
    }, 280)
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      send()
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-black border border-gold-500/60 hover:border-gold-500 text-gold-400 font-mono font-bold px-4 py-2.5 transition-all duration-200 hover:bg-gold-500/5 ${open ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        style={{ fontFamily: 'ui-monospace, monospace', letterSpacing: '0.1em', fontSize: 11 }}
        aria-label="Open Claw Terminal"
      >
        <Terminal size={14} />
        CLAW_TERMINAL
        <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
      </button>

      {open && (
        <div
          className="fixed bottom-0 right-0 z-50 flex flex-col"
          style={{
            width: '100vw',
            maxWidth: 520,
            height: '100vh',
            maxHeight: 520,
            background: '#000',
            border: '1px solid #1a1a1a',
            borderBottom: 'none',
            fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '8px 16px',
              fontSize: 10,
              letterSpacing: 2,
              borderBottom: '1px solid #1a1a1a',
              color: '#555',
              background: '#050505',
            }}
          >
            <span>CORE_SYSTEM // TERMINAL_ACCESS</span>
            <span style={{ color: '#f59e0b', letterSpacing: 2 }}>ENCRYPTION: ACTIVE</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span>SLOTS: 07</span>
              <button
                onClick={() => setOpen(false)}
                style={{ color: '#555', background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}
              >
                <X size={14} />
              </button>
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: 'linear-gradient(#111 1px, transparent 1px), linear-gradient(90deg, #111 1px, transparent 1px)',
              backgroundSize: '40px 40px',
              pointerEvents: 'none',
              opacity: 0.25,
              zIndex: 0,
            }}
          />

          <div
            ref={feedRef}
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '16px 20px',
              fontSize: 13,
              lineHeight: 1.5,
              position: 'relative',
              zIndex: 1,
              scrollbarWidth: 'none',
            }}
          >
            {entries.map((e, i) => (
              <div key={i} style={{ marginBottom: 6, color: e.tag === '>' ? '#888' : '#fff' }}>
                {e.tag && (
                  <span style={{
                    fontWeight: 'bold',
                    marginRight: 10,
                    color: e.tag === '>' ? '#555'
                      : e.tag === '[AUDIT]' ? '#f59e0b'
                      : e.tag === '[FORTRESS]' ? '#ef4444'
                      : e.tag === '[DEED]' ? '#f59e0b'
                      : e.tag === '[SYSTEM]' ? '#a1a1aa'
                      : '#f59e0b',
                  }}>
                    {e.tag}
                  </span>
                )}
                {e.text}
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              borderTop: '1px solid #1a1a1a',
              padding: '16px 20px',
              background: '#000',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <span style={{ marginRight: 14, fontWeight: 'bold', color: '#f59e0b', fontSize: 16 }}>{'>'}</span>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              spellCheck={false}
              autoComplete="off"
              placeholder="enter spend or command..."
              style={{
                background: 'transparent',
                border: 'none',
                color: '#fff',
                fontFamily: 'inherit',
                fontSize: 15,
                outline: 'none',
                width: '100%',
                caretColor: '#f59e0b',
              }}
            />
          </div>
        </div>
      )}
    </>
  )
}
