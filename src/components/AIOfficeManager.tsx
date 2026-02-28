import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../context/AuthContext'
import { isFeatureUnlocked, PRO_REQUIRED_TIER } from '../utils/planGuard'
import { supabase } from '../lib/supabaseClient'
import {
  Bot, Send, Lock, Phone, Mail, User, Globe, TrendingUp,
  CheckCircle, Clock, XCircle, Calendar, ChevronDown, RefreshCw,
  Sparkles, MessageSquare, Crown
} from 'lucide-react'

interface AiLead {
  id: string
  customer_name: string
  customer_email: string
  customer_phone: string
  source: string
  ai_summary: string
  sentiment_score: number
  status: string
  created_at: string
  languages?: { iso_code: string; name: string; direction: string }
}

type LeadStatus = 'new' | 'contacted' | 'qualified' | 'booked' | 'closed_won' | 'closed_lost'

const STATUS_META: Record<LeadStatus, { label: string; color: string; icon: React.ReactNode }> = {
  new:          { label: 'New',         color: 'text-blue-400 bg-blue-900/30 border-blue-500/30',     icon: <Clock size={12} /> },
  contacted:    { label: 'Contacted',   color: 'text-yellow-400 bg-yellow-900/30 border-yellow-500/30', icon: <MessageSquare size={12} /> },
  qualified:    { label: 'Qualified',   color: 'text-amber-400 bg-amber-900/30 border-amber-500/30',   icon: <TrendingUp size={12} /> },
  booked:       { label: 'Booked',      color: 'text-emerald-400 bg-emerald-900/30 border-emerald-500/30', icon: <Calendar size={12} /> },
  closed_won:   { label: 'Won',         color: 'text-green-400 bg-green-900/30 border-green-500/30',   icon: <CheckCircle size={12} /> },
  closed_lost:  { label: 'Lost',        color: 'text-red-400 bg-red-900/30 border-red-500/30',         icon: <XCircle size={12} /> },
}

function SentimentBar({ score }: { score: number }) {
  const pct = Math.round(score * 100)
  const color = score >= 0.7 ? 'bg-green-500' : score >= 0.4 ? 'bg-yellow-500' : 'bg-red-500'
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-gray-700 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs text-gray-400 w-8 text-right">{pct}%</span>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const meta = STATUS_META[status as LeadStatus] ?? STATUS_META.new
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border ${meta.color}`}>
      {meta.icon} {meta.label}
    </span>
  )
}

function LeadCard({
  lead,
  onStatusChange,
}: {
  lead: AiLead
  onStatusChange: (id: string, status: LeadStatus) => void
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="bg-black/40 border border-gray-700/50 rounded-xl p-4 hover:border-gold-500/30 transition">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-white text-sm truncate">
              {lead.customer_name || 'Unknown Contact'}
            </span>
            {lead.languages && (
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <Globe size={10} /> {lead.languages.iso_code}
              </span>
            )}
          </div>
          <div className="text-xs text-gray-500 mt-0.5">
            {new Date(lead.created_at).toLocaleString()}
          </div>
        </div>
        <StatusBadge status={lead.status} />
      </div>

      <p className="text-sm text-gray-300 mb-3 line-clamp-2">{lead.ai_summary}</p>

      <SentimentBar score={lead.sentiment_score ?? 0.5} />

      <div className="flex items-center gap-3 mt-3 text-xs text-gray-500">
        {lead.customer_phone && (
          <span className="flex items-center gap-1"><Phone size={10} /> {lead.customer_phone}</span>
        )}
        {lead.customer_email && (
          <span className="flex items-center gap-1 truncate"><Mail size={10} /> {lead.customer_email}</span>
        )}
      </div>

      <div className="mt-3 relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition"
        >
          Move to <ChevronDown size={12} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
        {open && (
          <div className="absolute left-0 top-6 z-10 bg-gray-900 border border-gray-700 rounded-lg shadow-xl overflow-hidden">
            {Object.entries(STATUS_META).map(([key, meta]) => (
              <button
                key={key}
                onClick={() => { onStatusChange(lead.id, key as LeadStatus); setOpen(false) }}
                className={`w-full text-left px-3 py-2 text-xs flex items-center gap-2 hover:bg-gray-800 transition ${lead.status === key ? 'opacity-40 pointer-events-none' : ''}`}
              >
                {meta.icon}
                <span className={meta.color.split(' ')[0]}>{meta.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function AIOfficeManager() {
  const { profile } = useAuth()
  const [tab, setTab] = useState<'chat' | 'leads'>('chat')
  const [leads, setLeads] = useState<AiLead[]>([])
  const [loadingLeads, setLoadingLeads] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'ai'; text: string }[]>([])
  const [processing, setProcessing] = useState(false)
  const [callerIdInput, setCallerIdInput] = useState('')
  const chatEndRef = useRef<HTMLDivElement>(null)

  const unlocked = isFeatureUnlocked(profile, PRO_REQUIRED_TIER)

  useEffect(() => {
    if (unlocked && tab === 'leads') fetchLeads()
  }, [tab, unlocked])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatHistory])

  async function getToken() {
    const { data } = await supabase.auth.getSession()
    return data.session?.access_token ?? ''
  }

  async function fetchLeads() {
    setLoadingLeads(true)
    try {
      const token = await getToken()
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-office-manager`,
        {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'get_leads' }),
        }
      )
      const data = await res.json()
      if (data.leads) setLeads(data.leads)
    } finally {
      setLoadingLeads(false)
    }
  }

  async function handleStatusChange(id: string, status: LeadStatus) {
    const token = await getToken()
    await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-office-manager`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'update_lead_status', lead_id: id, status }),
      }
    )
    setLeads(prev => prev.map(l => (l.id === id ? { ...l, status } : l)))
  }

  async function handleSend() {
    if (!chatInput.trim() || processing) return
    const userMsg = chatInput.trim()
    setChatInput('')
    setChatHistory(h => [...h, { role: 'user', text: userMsg }])
    setProcessing(true)

    try {
      const token = await getToken()
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-office-manager`,
        {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'process_inquiry',
            text: userMsg,
            caller_id: callerIdInput.trim() || undefined,
          }),
        }
      )
      const data = await res.json()
      if (data.error) {
        setChatHistory(h => [...h, { role: 'ai', text: `Error: ${data.error}` }])
      } else {
        setChatHistory(h => [
          ...h,
          { role: 'ai', text: data.suggested_reply || 'Lead captured successfully.' },
        ])
        if (tab === 'leads') fetchLeads()
      }
    } catch {
      setChatHistory(h => [...h, { role: 'ai', text: 'Connection error. Please try again.' }])
    } finally {
      setProcessing(false)
    }
  }

  if (!unlocked) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center px-6">
        <div className="w-16 h-16 rounded-2xl bg-gray-800 border border-gray-700 flex items-center justify-center mb-6">
          <Lock size={28} className="text-gray-500" />
        </div>
        <h3 className="text-2xl font-black text-white mb-2">AI Office Manager</h3>
        <p className="text-gray-400 mb-6 max-w-sm text-sm leading-relaxed">
          Capture inbound leads in any language, get AI-generated summaries, and manage your pipeline — all within your sovereign CRM.
        </p>
        <div className="flex items-center gap-2 bg-gold-500/10 border border-gold-500/30 rounded-xl px-5 py-3 text-gold-400 text-sm font-bold mb-8">
          <Crown size={16} /> Pro tier required to unlock
        </div>
        <div className="grid grid-cols-2 gap-3 max-w-xs text-left">
          {[
            'Global language detection',
            'Auto lead capture',
            'Sentiment analysis',
            'Pipeline management',
            '30+ world languages',
            'AI-suggested replies',
          ].map(f => (
            <div key={f} className="flex items-center gap-2 text-xs text-gray-400">
              <CheckCircle size={12} className="text-gray-600 flex-shrink-0" /> {f}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500 to-amber-600 flex items-center justify-center">
            <Bot size={20} className="text-black" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">AI Office Manager</h2>
            <p className="text-xs text-gray-400">Global language support — every inquiry captured automatically</p>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-emerald-900/30 border border-emerald-500/30 rounded-full px-3 py-1">
          <Sparkles size={12} className="text-emerald-400" />
          <span className="text-emerald-400 text-xs font-bold">Active</span>
        </div>
      </div>

      <div className="flex gap-1 bg-black/40 border border-gray-800 rounded-xl p-1">
        <button
          onClick={() => setTab('chat')}
          className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${tab === 'chat' ? 'bg-gold-500 text-black' : 'text-gray-400 hover:text-white'}`}
        >
          Inquiry Intake
        </button>
        <button
          onClick={() => setTab('leads')}
          className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${tab === 'leads' ? 'bg-gold-500 text-black' : 'text-gray-400 hover:text-white'}`}
        >
          Lead Pipeline ({leads.length})
        </button>
      </div>

      {tab === 'chat' && (
        <div className="bg-black/40 border border-gray-800 rounded-2xl overflow-hidden">
          <div className="h-72 overflow-y-auto p-4 space-y-3">
            {chatHistory.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
                <Bot size={32} className="mb-3 text-gray-700" />
                <p className="text-sm">Paste or type an inbound inquiry below.</p>
                <p className="text-xs mt-1">The AI will extract lead info and suggest a reply in the caller's language.</p>
              </div>
            )}
            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-gold-500 text-black font-medium rounded-br-sm'
                      : 'bg-gray-800 text-gray-100 border border-gray-700 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {processing && (
              <div className="flex justify-start">
                <div className="bg-gray-800 border border-gray-700 px-4 py-2.5 rounded-2xl rounded-bl-sm">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="border-t border-gray-800 p-4 space-y-3">
            <input
              type="text"
              placeholder="Caller ID / phone (optional)"
              value={callerIdInput}
              onChange={e => setCallerIdInput(e.target.value)}
              className="w-full bg-black/50 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50"
            />
            <div className="flex gap-2">
              <textarea
                placeholder="Paste inquiry, transcript, or message in any language..."
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
                rows={2}
                className="flex-1 bg-black/50 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50 resize-none"
              />
              <button
                onClick={handleSend}
                disabled={!chatInput.trim() || processing}
                className="self-end bg-gold-500 hover:bg-gold-400 disabled:opacity-40 text-black font-bold px-4 py-3 rounded-xl transition"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === 'leads' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2 flex-wrap">
              {Object.entries(STATUS_META).map(([key, meta]) => {
                const count = leads.filter(l => l.status === key).length
                return count > 0 ? (
                  <span key={key} className={`text-xs px-2 py-0.5 rounded-full border ${meta.color}`}>
                    {meta.label} {count}
                  </span>
                ) : null
              })}
            </div>
            <button
              onClick={fetchLeads}
              disabled={loadingLeads}
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition"
            >
              <RefreshCw size={12} className={loadingLeads ? 'animate-spin' : ''} /> Refresh
            </button>
          </div>

          {loadingLeads ? (
            <div className="flex items-center justify-center py-16 text-gray-500">
              <RefreshCw size={20} className="animate-spin mr-2" /> Loading leads...
            </div>
          ) : leads.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center text-gray-500">
              <User size={32} className="mb-3 text-gray-700" />
              <p className="text-sm">No leads yet.</p>
              <p className="text-xs mt-1">Use the Inquiry Intake tab to capture your first lead.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {leads.map(lead => (
                <LeadCard key={lead.id} lead={lead} onStatusChange={handleStatusChange} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
