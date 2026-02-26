import { useEffect } from 'react'
import confetti from 'canvas-confetti'
import { useNavigate } from 'react-router-dom'
import { Trophy } from 'lucide-react'

export default function Success() {
  const navigate = useNavigate()

  useEffect(() => {
    confetti({ particleCount: 200, spread: 80, origin: { y: 0.6 } })

    const interval = setInterval(() => {
      confetti({ particleCount: 100, spread: 60, origin: { y: 0.7 } })
    }, 2000)

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        send_to: 'AW-17935161487/KVjPCIbTi_8bEI-xk-hC',
        value: 1.0,
        currency: 'AUD',
        transaction_id: ''
      })
    }

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/30 to-gold-900/30 flex items-center justify-center p-8">
      <div className="max-w-2xl text-center">
        <div className="mb-8 animate-bounce">
          <Trophy size={120} className="mx-auto text-gold-500" />
        </div>

        <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-red-500 to-purple-600 mb-8">
          CONGRATULATIONS,
          <br />
          OPERATOR
        </h1>

        <div className="bg-black/70 border-2 border-gold-500 p-8 rounded-2xl mb-8">
          <h2 className="text-3xl font-bold text-gold-500 mb-4">
            🏰 You Now Hold Absolute Title
          </h2>

          <p className="text-xl text-gray-300 mb-6">
            Your sovereign export has been generated and downloaded.
          </p>

          <div className="bg-purple-900/30 border border-purple-500/50 p-6 rounded-xl mb-6">
            <h3 className="text-lg font-bold text-purple-400 mb-3">
              What You Just Received:
            </h3>
            <ul className="text-left text-gray-300 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-gold-500">⚡</span>
                <span>Complete source code for all 32 AI modules</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold-500">📜</span>
                <span>Legal deed certificate with unique ownership ID</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold-500">🔧</span>
                <span>Full deployment instructions and documentation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold-500">♾️</span>
                <span>Lifetime ownership — no subscriptions, no limits</span>
              </li>
            </ul>
          </div>

          <div className="bg-red-900/20 border border-red-500/50 p-4 rounded-lg">
            <p className="text-red-400 font-bold text-sm">
              Remember: You own this forever. Deploy anywhere. Modify freely. Build your empire.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/dashboard')}
          className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black font-black px-12 py-4 rounded-xl uppercase tracking-wider transition"
        >
          Return to Command Center
        </button>

        <p className="mt-8 text-gray-500 text-sm">
          Questions? Check your email for detailed setup guide.
        </p>
      </div>
    </div>
  )
}
