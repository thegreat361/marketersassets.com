import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { DollarSign, TrendingUp, Users, Link as LinkIcon, LogOut, Copy, Check } from 'lucide-react'
import Logo from '../components/Logo'

interface Sale {
  id: string
  customer_email: string
  plan_name: string
  sale_amount: number
  commission_amount: number
  status: string
  sale_date: string
}

export default function AffiliateDashboard() {
  const { profile, signOut } = useAuth()
  const navigate = useNavigate()
  const [sales, setSales] = useState<Sale[]>([])
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (profile && !profile.is_affiliate) {
      navigate('/dashboard')
    }
    loadSales()
  }, [profile])

  async function loadSales() {
    try {
      const { data, error } = await supabase
        .from('affiliate_sales')
        .select('*')
        .order('sale_date', { ascending: false })

      if (error) throw error
      setSales(data || [])
    } catch (error) {
      console.error('Error loading sales:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  const totalSales = sales.filter(s => s.status === 'completed').length
  const totalRevenue = sales
    .filter(s => s.status === 'completed')
    .reduce((sum, s) => sum + Number(s.sale_amount), 0)
  const totalCommission = sales
    .filter(s => s.status === 'completed')
    .reduce((sum, s) => sum + Number(s.commission_amount), 0)

  const affiliateLink = `${window.location.origin}/?ref=${profile?.affiliate_code || 'loading'}`

  function copyLink() {
    navigator.clipboard.writeText(affiliateLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-gold-500 text-2xl font-bold animate-pulse">
          Loading Affiliate Dashboard...
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-red-900/20 text-white">
      <nav className="border-b border-gold-500/20 px-4 sm:px-8 py-4 flex justify-between items-center">
        <Logo size="md" />
        <button
          onClick={handleSignOut}
          className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition"
        >
          <LogOut size={20} />
          <span className="text-sm hidden sm:inline">Sign Out</span>
        </button>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-gold-500 mb-2">
            Affiliate Dashboard
          </h1>
          <p className="text-gray-400">
            Track your referrals and earnings
          </p>
        </div>

        <div className="bg-black/50 border border-gold-500 p-6 rounded-xl mb-8">
          <h2 className="text-xl font-bold text-gold-500 mb-4">Your Affiliate Link</h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={affiliateLink}
              readOnly
              className="flex-1 bg-black/70 border border-purple-500/30 text-white px-4 py-3 rounded focus:outline-none"
            />
            <button
              onClick={copyLink}
              className="bg-gold-500 hover:bg-gold-400 text-black font-bold px-6 py-3 rounded transition flex items-center gap-2"
            >
              {copied ? <Check size={20} /> : <Copy size={20} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <p className="text-gray-400 text-sm mt-3">
            Share this link to earn 50% commission on all sales
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-black/50 border border-gold-500/30 p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <Users className="text-gold-500" size={24} />
              <div className="text-sm text-gray-400">Total Sales</div>
            </div>
            <div className="text-3xl font-black text-gold-500">{totalSales}</div>
          </div>

          <div className="bg-black/50 border border-purple-500/30 p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="text-purple-500" size={24} />
              <div className="text-sm text-gray-400">Total Revenue</div>
            </div>
            <div className="text-3xl font-black text-purple-500">
              ${totalRevenue.toFixed(2)}
            </div>
          </div>

          <div className="bg-black/50 border border-green-500/30 p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="text-green-500" size={24} />
              <div className="text-sm text-gray-400">Your Commission</div>
            </div>
            <div className="text-3xl font-black text-green-500">
              ${totalCommission.toFixed(2)}
            </div>
          </div>
        </div>

        <div className="bg-black/50 border border-purple-500/20 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-purple-500/20">
            <h2 className="text-2xl font-bold text-white">Recent Sales</h2>
          </div>

          {sales.length === 0 ? (
            <div className="p-12 text-center">
              <LinkIcon className="mx-auto mb-4 text-gray-600" size={48} />
              <p className="text-gray-400 text-lg mb-2">No sales yet</p>
              <p className="text-gray-500 text-sm">
                Start sharing your affiliate link to earn commissions
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-black/50">
                  <tr>
                    <th className="text-left p-4 text-gray-400 font-semibold">Date</th>
                    <th className="text-left p-4 text-gray-400 font-semibold">Customer</th>
                    <th className="text-left p-4 text-gray-400 font-semibold">Plan</th>
                    <th className="text-left p-4 text-gray-400 font-semibold">Sale Amount</th>
                    <th className="text-left p-4 text-gray-400 font-semibold">Commission</th>
                    <th className="text-left p-4 text-gray-400 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {sales.map((sale) => (
                    <tr key={sale.id} className="border-t border-purple-500/10 hover:bg-purple-900/10">
                      <td className="p-4 text-gray-300">
                        {new Date(sale.sale_date).toLocaleDateString()}
                      </td>
                      <td className="p-4 text-white">{sale.customer_email}</td>
                      <td className="p-4 text-gold-500 font-semibold">{sale.plan_name}</td>
                      <td className="p-4 text-white font-bold">
                        ${Number(sale.sale_amount).toFixed(2)}
                      </td>
                      <td className="p-4 text-green-500 font-bold">
                        ${Number(sale.commission_amount).toFixed(2)}
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          sale.status === 'completed'
                            ? 'bg-green-500/20 text-green-500'
                            : sale.status === 'pending'
                            ? 'bg-yellow-500/20 text-yellow-500'
                            : 'bg-red-500/20 text-red-500'
                        }`}>
                          {sale.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
