import { useState } from 'react'
import { Users, Plus, Search, Mail, Phone, Tag, ChevronRight, Trash2, Edit3, Check, X } from 'lucide-react'

interface Contact {
  id: string
  name: string
  email: string
  phone: string
  status: 'lead' | 'prospect' | 'client' | 'closed'
  niche: string
  notes: string
  createdAt: string
}

const STATUS_COLORS: Record<Contact['status'], string> = {
  lead: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  prospect: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  client: 'bg-green-500/20 text-green-300 border-green-500/30',
  closed: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
}

const SEED_CONTACTS: Contact[] = [
  { id: '1', name: 'Ahmed Al Rashid', email: 'ahmed@rashin.ae', phone: '+971 50 123 4567', status: 'client', niche: 'Real Estate', notes: 'Sovereign Tier. Wants Gulf-market video ads.', createdAt: '2026-01-15' },
  { id: '2', name: 'Sarah Mitchell', email: 'sarah@growthco.com', phone: '+1 310 555 0199', status: 'prospect', niche: 'E-Commerce', notes: 'Interested in Ad Autopilot batch engine.', createdAt: '2026-02-02' },
  { id: '3', name: 'Omar Hassan', email: 'omar@techstart.sa', phone: '+966 54 876 5432', status: 'lead', niche: 'SaaS', notes: 'Referred by affiliate partner. Follow up Thursday.', createdAt: '2026-02-18' },
]

const EMPTY_FORM = { name: '', email: '', phone: '', status: 'lead' as Contact['status'], niche: '', notes: '' }

export default function CRMPillar() {
  const [contacts, setContacts] = useState<Contact[]>(SEED_CONTACTS)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState<Contact['status'] | 'all'>('all')
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [activeContact, setActiveContact] = useState<Contact | null>(null)

  const filtered = contacts.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.niche.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'all' || c.status === filterStatus
    return matchSearch && matchStatus
  })

  const counts = {
    lead: contacts.filter(c => c.status === 'lead').length,
    prospect: contacts.filter(c => c.status === 'prospect').length,
    client: contacts.filter(c => c.status === 'client').length,
    closed: contacts.filter(c => c.status === 'closed').length,
  }

  const openAdd = () => {
    setEditId(null)
    setForm(EMPTY_FORM)
    setShowForm(true)
    setActiveContact(null)
  }

  const openEdit = (c: Contact) => {
    setEditId(c.id)
    setForm({ name: c.name, email: c.email, phone: c.phone, status: c.status, niche: c.niche, notes: c.notes })
    setShowForm(true)
    setActiveContact(null)
  }

  const saveContact = () => {
    if (!form.name.trim() || !form.email.trim()) return
    if (editId) {
      setContacts(prev => prev.map(c => c.id === editId ? { ...c, ...form } : c))
    } else {
      const newContact: Contact = {
        id: Date.now().toString(),
        ...form,
        createdAt: new Date().toISOString().split('T')[0],
      }
      setContacts(prev => [newContact, ...prev])
    }
    setShowForm(false)
    setEditId(null)
    setForm(EMPTY_FORM)
  }

  const deleteContact = (id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id))
    if (activeContact?.id === id) setActiveContact(null)
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-cyan-900/40 to-black border border-cyan-500/30 p-6 rounded-2xl">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <Users size={32} className="text-cyan-400" />
            <div>
              <h2 className="text-2xl font-black text-cyan-400 tracking-wide">SOVEREIGN CRM</h2>
              <p className="text-cyan-200/50 text-sm">Contact intelligence & relationship engine</p>
            </div>
          </div>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-black font-black px-5 py-2.5 rounded-xl transition text-sm uppercase tracking-wide"
          >
            <Plus size={16} />
            Add Contact
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(['lead', 'prospect', 'client', 'closed'] as const).map(s => (
          <button
            key={s}
            onClick={() => setFilterStatus(filterStatus === s ? 'all' : s)}
            className={`p-4 rounded-xl border text-center transition ${filterStatus === s ? STATUS_COLORS[s] + ' border-opacity-60' : 'bg-black/40 border-white/5 hover:border-white/10'}`}
          >
            <div className="text-2xl font-black">{counts[s]}</div>
            <div className="text-xs uppercase tracking-wider mt-1 capitalize text-gray-400">{s}s</div>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search contacts..."
            className="w-full bg-black/50 border border-white/10 text-white text-sm pl-9 pr-4 py-2.5 rounded-xl focus:outline-none focus:border-cyan-500/50 placeholder-gray-600"
          />
        </div>
        <div className="text-xs text-gray-500">{filtered.length} contacts</div>
      </div>

      {showForm && (
        <div className="bg-black/70 border border-cyan-500/30 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-black text-cyan-400">{editId ? 'Edit Contact' : 'New Contact'}</h3>
            <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-white transition">
              <X size={20} />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wide mb-1 block">Name *</label>
              <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                className="w-full bg-gray-900 border border-white/10 text-white text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-cyan-500/40"
                placeholder="Full name" />
            </div>
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wide mb-1 block">Email *</label>
              <input value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                className="w-full bg-gray-900 border border-white/10 text-white text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-cyan-500/40"
                placeholder="email@domain.com" />
            </div>
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wide mb-1 block">Phone</label>
              <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                className="w-full bg-gray-900 border border-white/10 text-white text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-cyan-500/40"
                placeholder="+971 50 000 0000" />
            </div>
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wide mb-1 block">Niche</label>
              <input value={form.niche} onChange={e => setForm(p => ({ ...p, niche: e.target.value }))}
                className="w-full bg-gray-900 border border-white/10 text-white text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-cyan-500/40"
                placeholder="Real Estate, E-Commerce..." />
            </div>
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wide mb-1 block">Status</label>
              <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value as Contact['status'] }))}
                className="w-full bg-gray-900 border border-white/10 text-white text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-cyan-500/40">
                <option value="lead">Lead</option>
                <option value="prospect">Prospect</option>
                <option value="client">Client</option>
                <option value="closed">Closed</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wide mb-1 block">Notes</label>
              <input value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))}
                className="w-full bg-gray-900 border border-white/10 text-white text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-cyan-500/40"
                placeholder="Quick note..." />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-5">
            <button onClick={() => setShowForm(false)}
              className="text-sm text-gray-400 hover:text-white px-4 py-2 transition">Cancel</button>
            <button onClick={saveContact}
              className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-black font-black px-6 py-2.5 rounded-xl transition text-sm">
              <Check size={15} />
              {editId ? 'Save Changes' : 'Add Contact'}
            </button>
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-3">
        {filtered.length === 0 && (
          <div className="sm:col-span-2 text-center py-12 text-gray-500">No contacts found.</div>
        )}
        {filtered.map(c => (
          <div
            key={c.id}
            onClick={() => setActiveContact(activeContact?.id === c.id ? null : c)}
            className={`bg-black/50 border rounded-xl p-4 cursor-pointer transition ${activeContact?.id === c.id ? 'border-cyan-500/50' : 'border-white/5 hover:border-white/15'}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-white text-sm">{c.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-lg border capitalize ${STATUS_COLORS[c.status]}`}>{c.status}</span>
                  {c.niche && (
                    <span className="text-xs px-2 py-0.5 rounded-lg border bg-white/5 border-white/10 text-gray-400 flex items-center gap-1">
                      <Tag size={10} />{c.niche}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Mail size={10} />{c.email}</span>
                  {c.phone && <span className="flex items-center gap-1"><Phone size={10} />{c.phone}</span>}
                </div>
                {c.notes && <p className="text-xs text-gray-500 mt-1.5 truncate">{c.notes}</p>}
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <button onClick={e => { e.stopPropagation(); openEdit(c) }}
                  className="p-1.5 text-gray-600 hover:text-cyan-400 transition rounded-lg hover:bg-cyan-500/10">
                  <Edit3 size={13} />
                </button>
                <button onClick={e => { e.stopPropagation(); deleteContact(c.id) }}
                  className="p-1.5 text-gray-600 hover:text-red-400 transition rounded-lg hover:bg-red-500/10">
                  <Trash2 size={13} />
                </button>
                <ChevronRight size={14} className={`text-gray-600 transition-transform ${activeContact?.id === c.id ? 'rotate-90' : ''}`} />
              </div>
            </div>

            {activeContact?.id === c.id && (
              <div className="mt-4 pt-4 border-t border-white/5 space-y-3">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="text-gray-500 mb-0.5">Added</div>
                    <div className="text-gray-300">{c.createdAt}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 mb-0.5">Status</div>
                    <div className={`capitalize font-bold ${c.status === 'client' ? 'text-green-400' : c.status === 'prospect' ? 'text-amber-400' : c.status === 'lead' ? 'text-blue-400' : 'text-gray-400'}`}>{c.status}</div>
                  </div>
                </div>
                {c.notes && (
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">Notes</div>
                    <div className="text-xs text-gray-300 leading-relaxed">{c.notes}</div>
                  </div>
                )}
                <div className="flex gap-2 pt-1">
                  <a href={`mailto:${c.email}`}
                    onClick={e => e.stopPropagation()}
                    className="flex-1 flex items-center justify-center gap-1.5 text-xs bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 text-cyan-300 py-2 rounded-lg transition">
                    <Mail size={12} />Email
                  </a>
                  {c.phone && (
                    <a href={`https://wa.me/${c.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="flex-1 flex items-center justify-center gap-1.5 text-xs bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 text-green-300 py-2 rounded-lg transition">
                      <Phone size={12} />WhatsApp
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
