import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { Shield, Users, CheckCircle, XCircle } from 'lucide-react'

interface Profile {
  id: string
  email: string
  auth_tier_level: number
  subscription_status: string
  total_exports: number
  created_at: string
}

export default function TestAdmin() {
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [loading, setLoading] = useState(true)
  const [testEmail, setTestEmail] = useState('')
  const [testPassword, setTestPassword] = useState('testpass123')
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadProfiles()
  }, [])

  const loadProfiles = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error loading profiles:', error)
      setMessage('Error loading users: ' + error.message)
    } else {
      setProfiles(data || [])
    }
    setLoading(false)
  }

  const createTestUser = async () => {
    if (!testEmail) {
      setMessage('Please enter an email address')
      return
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email: testEmail,
        password: testPassword,
      })

      if (error) throw error

      setMessage(`Test user created! Email: ${testEmail} | Password: ${testPassword}`)
      setTestEmail('')
      setTimeout(() => loadProfiles(), 1000)
    } catch (error: any) {
      setMessage('Error: ' + error.message)
    }
  }

  const toggleSovereignAccess = async (userId: string, currentLevel: number) => {
    try {
      const newLevel = currentLevel >= 4 ? 0 : 4
      const { error } = await supabase
        .from('profiles')
        .update({
          auth_tier_level: newLevel,
          subscription_status: newLevel >= 4 ? 'active' : 'inactive'
        })
        .eq('id', userId)

      if (error) throw error

      setMessage('Access updated successfully!')
      loadProfiles()
    } catch (error: any) {
      setMessage('Error: ' + error.message)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-gray-800 border border-gold-500/30 rounded-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8 text-gold-500" />
            <h1 className="text-3xl font-bold text-white">Test Admin Panel</h1>
          </div>

          {message && (
            <div className="mb-6 p-4 bg-gray-700 border border-gold-500/30 rounded text-white">
              {message}
            </div>
          )}

          <div className="mb-8 p-6 bg-gray-900 rounded-lg border border-gold-500/20">
            <h2 className="text-xl font-bold text-gold-500 mb-4">Create Test User</h2>
            <div className="grid gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Email</label>
                <input
                  type="email"
                  value={testEmail}
                  onChange={(e) => setTestEmail(e.target.value)}
                  placeholder="test@example.com"
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded text-white focus:border-gold-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Password</label>
                <input
                  type="text"
                  value={testPassword}
                  onChange={(e) => setTestPassword(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded text-white focus:border-gold-500 focus:outline-none"
                />
              </div>
              <button
                onClick={createTestUser}
                className="px-6 py-3 bg-gold-500 hover:bg-gold-600 text-black font-bold rounded transition-colors"
              >
                Create Test User
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-6 h-6 text-gold-500" />
              <h2 className="text-xl font-bold text-white">All Users</h2>
            </div>

            {loading ? (
              <div className="text-center py-8 text-gray-400">Loading users...</div>
            ) : profiles.length === 0 ? (
              <div className="text-center py-8 text-gray-400">No users yet</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left py-3 px-4 text-gray-400 font-semibold">Email</th>
                      <th className="text-left py-3 px-4 text-gray-400 font-semibold">Status</th>
                      <th className="text-left py-3 px-4 text-gray-400 font-semibold">Exports</th>
                      <th className="text-left py-3 px-4 text-gray-400 font-semibold">Created</th>
                      <th className="text-left py-3 px-4 text-gray-400 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {profiles.map((profile) => (
                      <tr key={profile.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                        <td className="py-3 px-4 text-white">{profile.email}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            {profile.auth_tier_level >= 4 ? (
                              <>
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                <span className="text-green-500 font-semibold">Tier {profile.auth_tier_level}</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="w-4 h-4 text-gray-500" />
                                <span className="text-gray-500">Free</span>
                              </>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-white">{profile.total_exports}</td>
                        <td className="py-3 px-4 text-gray-400">
                          {new Date(profile.created_at).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <button
                            onClick={() => toggleSovereignAccess(profile.id, profile.auth_tier_level)}
                            className={`px-4 py-2 rounded font-semibold transition-colors ${
                              profile.auth_tier_level >= 4
                                ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30 border border-red-500/50'
                                : 'bg-gold-500/20 text-gold-500 hover:bg-gold-500/30 border border-gold-500/50'
                            }`}
                          >
                            {profile.auth_tier_level >= 4 ? 'Revoke Access' : 'Grant Access'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="bg-gray-800 border border-gold-500/30 rounded-lg p-6">
          <h3 className="text-lg font-bold text-gold-500 mb-3">Testing Instructions</h3>
          <ul className="space-y-2 text-gray-300">
            <li>• Create a test user with any email/password</li>
            <li>• Click "Grant Sovereign" to give them full access</li>
            <li>• Login with the test credentials to test the dashboard</li>
            <li>• Users with Sovereign access can perform unlimited exports</li>
            <li>• Click "Revoke Access" to remove Sovereign status</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
