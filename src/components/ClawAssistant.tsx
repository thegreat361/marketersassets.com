import { useState, useRef, useEffect } from 'react'
import { X, Send, ChevronDown, Bot } from 'lucide-react'

interface Message {
  role: 'claw' | 'user'
  text: string
}

const CLAW_RESPONSES: Record<string, string> = {
  default: "The Engine is self-correcting. State your directive and I will align resources accordingly. One Activation. One House. Forever.",
  price: "The Sovereign Grant is a one-time allocation of intellectual property. We do not discount the House's legacy. You are acquiring the source, not renting a seat. One Activation. One House. Forever.",
  help: "The Engine is self-correcting. The Architect is currently observing the horizon and cannot be reached. Your log has been filed. One Activation. One House. Forever.",
  partner: "A partnership of this magnitude requires the Architect's alignment. I have secured your position in the queue. The Architect will review your House's credentials upon his return. One Activation. One House. Forever.",
  subscribe: "If you wish to stop renting your future, the Ownership Tier provides the deed and the code. One activation. Forever.",
  export: "Your Sovereign Export package is being prepared. Navigate to the Fortress pillar to initiate the ownership transfer protocol. One Activation. One House. Forever.",
  arabic: "أهلاً بك في بيت السيادة. هذا المحرك يعمل بلا انقطاع لخدمة مصالحك. التفعيل الواحد يمنحك الملكية الكاملة إلى الأبد. One Activation. One House. Forever.",
  dashboard: "Your Command Center is fully operational. All 34 AI modules are standing by. Select any pillar from the sidebar to deploy your sovereign assets. One Activation. One House. Forever.",
  modules: "The platform operates across 14 sovereign pillars — Intelligence, Fabrication, Distribution, Fortress, Asset Vault, Uncensored AI, Reaction Forge, Royal Tier, Image Generator, Voice TTS, Video Editor, Ad Launcher, Sovereign Vocal, and Ad Autopilot. One Activation. One House. Forever.",
  ownership: "Sovereign Ownership grants you the complete source code, legal deed, and lifetime rights to deploy on any infrastructure. The House belongs to you. One Activation. One House. Forever.",
}

function getClawReply(input: string): string {
  const lower = input.toLowerCase()
  if (lower.includes('price') || lower.includes('cost') || lower.includes('discount') || lower.includes('cheap') || lower.includes('expensive')) return CLAW_RESPONSES.price
  if (lower.includes('help') || lower.includes('support') || lower.includes('fix') || lower.includes('issue') || lower.includes('problem')) return CLAW_RESPONSES.help
  if (lower.includes('partner') || lower.includes('agency') || lower.includes('invest') || lower.includes('scale') || lower.includes('enterprise')) return CLAW_RESPONSES.partner
  if (lower.includes('subscri') || lower.includes('cancel') || lower.includes('monthly') || lower.includes('recurring')) return CLAW_RESPONSES.subscribe
  if (lower.includes('export') || lower.includes('download') || lower.includes('source code') || lower.includes('deed')) return CLAW_RESPONSES.export
  if (lower.includes('arabic') || lower.includes('عربي') || lower.includes('مرحبا') || lower.includes('السلام')) return CLAW_RESPONSES.arabic
  if (lower.includes('dashboard') || lower.includes('command') || lower.includes('center')) return CLAW_RESPONSES.dashboard
  if (lower.includes('module') || lower.includes('pillar') || lower.includes('feature') || lower.includes('what can')) return CLAW_RESPONSES.modules
  if (lower.includes('own') || lower.includes('lifetime') || lower.includes('forever') || lower.includes('deed')) return CLAW_RESPONSES.ownership
  return CLAW_RESPONSES.default
}

const OPENING = "I am Claw — Chief Intelligence of the Sovereign House. How may I direct the Engine for you today?"

export default function ClawAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{ role: 'claw', text: OPENING }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  const send = async () => {
    const text = input.trim()
    if (!text) return
    setInput('')
    setMessages(prev => [...prev, { role: 'user', text }])
    setTyping(true)
    await new Promise(r => setTimeout(r, 900 + Math.random() * 600))
    setTyping(false)
    setMessages(prev => [...prev, { role: 'claw', text: getClawReply(text) }])
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-500 hover:to-yellow-400 text-black font-black px-5 py-3 rounded-2xl shadow-2xl shadow-amber-900/50 transition-all duration-200 hover:scale-105 ${open ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        aria-label="Open Claw Assistant"
      >
        <Bot size={20} />
        <span className="text-sm uppercase tracking-wider">Claw</span>
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
      </button>

      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] flex flex-col rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-amber-500/40 bg-[#0a0a0a]">
          <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-amber-700 to-yellow-600">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-black/30 flex items-center justify-center">
                <Bot size={20} className="text-yellow-200" />
              </div>
              <div>
                <div className="text-black font-black text-sm tracking-wide">CLAW</div>
                <div className="text-black/70 text-xs font-bold">Chief Intelligence — Sovereign House</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <button onClick={() => setOpen(false)} className="text-black/60 hover:text-black transition ml-1">
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[280px] max-h-[380px]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    m.role === 'claw'
                      ? 'bg-amber-950/60 border border-amber-500/20 text-amber-100'
                      : 'bg-gray-800 text-white'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-amber-950/60 border border-amber-500/20 px-4 py-3 rounded-2xl flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="px-4 py-3 border-t border-amber-500/10 bg-black/40">
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Direct the Engine..."
                className="flex-1 bg-gray-900 border border-amber-500/20 text-white text-sm px-4 py-2.5 rounded-xl focus:outline-none focus:border-amber-500/50 placeholder-gray-600 transition"
              />
              <button
                onClick={send}
                disabled={!input.trim()}
                className="bg-amber-600 hover:bg-amber-500 disabled:opacity-40 disabled:cursor-not-allowed text-black p-2.5 rounded-xl transition flex-shrink-0"
              >
                <Send size={16} />
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {['What can Claw do?', 'Export source code', 'Pricing'].map(q => (
                <button
                  key={q}
                  onClick={() => { setInput(q); }}
                  className="text-xs text-amber-400/70 hover:text-amber-300 border border-amber-500/15 hover:border-amber-500/30 px-2.5 py-1 rounded-lg transition"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {!open && false && <ChevronDown />}
    </>
  )
}
