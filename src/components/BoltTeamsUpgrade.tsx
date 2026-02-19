import { Shield, Users, Database, Lock } from 'lucide-react'

export default function BoltTeamsUpgrade() {
  return (
    <div className="bg-gradient-to-br from-cyan-900/30 to-purple-900/30 border-2 border-cyan-500/50 p-8 rounded-2xl mb-8">
      <h2 className="text-3xl font-black text-cyan-400 mb-4 text-center">
        🚀 Bolt Teams Power-Ups — Now Live in Your Sovereign OS
      </h2>
      <p className="text-white text-center mb-8 max-w-3xl mx-auto">
        We've integrated the latest Bolt.new Teams features directly into MarketersAssets.
        This means your 34-pillar empire is even more secure, collaborative, and production-ready —
        without ever leaving your sovereign dashboard.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-black/50 border border-cyan-500/30 p-6 rounded-xl hover:border-cyan-500 transition">
          <div className="flex items-start gap-4">
            <Users className="text-cyan-400 flex-shrink-0" size={32} />
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Team Templates</h3>
              <p className="text-gray-300 text-sm">
                Save any project as a locked foundation. Your team (or family office partners) builds from the same perfect starting point every time. No more rebuilding from scratch. Pure efficiency for scaling empires.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-black/50 border border-purple-500/30 p-6 rounded-xl hover:border-purple-500 transition">
          <div className="flex items-start gap-4">
            <Shield className="text-purple-400 flex-shrink-0" size={32} />
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Security Audit Tab</h3>
              <p className="text-gray-300 text-sm">
                Full Supabase-powered audit flags missing RLS, weak auth, mutable paths — fix with one click. Your sovereign exports and databases stay hardened and compliant. Ship with zero worries.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-black/50 border border-gold-500/30 p-6 rounded-xl hover:border-gold-500 transition">
          <div className="flex items-start gap-4">
            <Database className="text-gold-400 flex-shrink-0" size={32} />
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Bring Your Own Supabase DB</h3>
              <p className="text-gray-300 text-sm">
                Connect existing databases instantly. Row management, CSV/JSON export, Google SSO, custom auth emails — all inside your sovereign dashboard. Your infrastructure, fully sovereign.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-black/50 border border-red-500/30 p-6 rounded-xl hover:border-red-500 transition">
          <div className="flex items-start gap-4">
            <Lock className="text-red-400 flex-shrink-0" size={32} />
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Deploy Controls</h3>
              <p className="text-gray-300 text-sm">
                Lock deployments to Bolt Cloud or Netlify across your entire org. You decide exactly where your sovereign code lives. Total control, zero surprises.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-cyan-900/20 border border-cyan-500/50 p-6 rounded-xl text-center">
        <p className="text-cyan-300 mb-4">
          <strong className="text-cyan-400">Bonus:</strong> Sonnet 4.6 is free until Feb 19 10am PT — Teams/Pro users get full plan limit free, Free users get 2×. Use it now to supercharge your sovereign generations.
        </p>
        <a
          href="https://bolt.new/features/teams"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-bold px-8 py-3 rounded-xl uppercase tracking-wider transition"
        >
          Explore Bolt Teams Features →
        </a>
      </div>

      <div className="mt-6 text-center">
        <p className="text-gray-400 text-sm">
          These upgrades are live for all MarketersAssets users. Your empire just got stronger.
        </p>
      </div>
    </div>
  )
}
