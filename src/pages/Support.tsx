import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Mail, MessageCircle, FileText } from 'lucide-react'

export default function Support() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-red-900/20 text-white">
      <nav className="border-b border-gold-500/20 px-8 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="text-gold-500 hover:text-gold-400 flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            Back to Home
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-8 py-16">
        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-red-500 mb-8">
          Support Center
        </h1>

        <div className="space-y-8">
          <section className="bg-black/50 border border-gold-500/30 p-8 rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <Mail className="text-gold-500" size={32} />
              <h2 className="text-2xl font-bold text-gold-500">Email Support</h2>
            </div>
            <p className="text-gray-300 mb-4">
              For technical issues, billing questions, or general inquiries, reach out to our support team:
            </p>
            <a
              href="mailto:support@marketersassets.com"
              className="text-gold-500 hover:text-gold-400 text-lg font-bold underline"
            >
              support@marketersassets.com
            </a>
            <p className="text-gray-400 text-sm mt-2">
              Response time: Within 24 hours (Monday-Friday)
            </p>
          </section>

          <section className="bg-black/50 border border-purple-500/30 p-8 rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="text-purple-500" size={32} />
              <h2 className="text-2xl font-bold text-purple-500">Documentation</h2>
            </div>
            <p className="text-gray-300 mb-4">
              Access our comprehensive documentation for setup guides, tutorials, and best practices:
            </p>
            <a
              href="https://docs.marketersassets.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-500 hover:text-purple-400 text-lg font-bold underline"
            >
              docs.marketersassets.com
            </a>
          </section>

          <section className="bg-black/50 border border-red-500/30 p-8 rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <MessageCircle className="text-red-500" size={32} />
              <h2 className="text-2xl font-bold text-red-500">Community</h2>
            </div>
            <p className="text-gray-300 mb-4">
              Join our community of operators building their sovereign marketing empires:
            </p>
            <div className="space-y-3">
              <div>
                <span className="text-gray-400">Discord Community:</span>
                <a
                  href="https://discord.gg/marketersassets"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-red-500 hover:text-red-400 font-bold underline"
                >
                  Join Now
                </a>
              </div>
              <div>
                <span className="text-gray-400">Facebook Group:</span>
                <a
                  href="https://facebook.com/groups/marketersassets"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-red-500 hover:text-red-400 font-bold underline"
                >
                  Connect Here
                </a>
              </div>
            </div>
          </section>

          <section className="bg-black/50 border border-gold-500/30 p-8 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">Frequently Asked Questions</h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">What is included in my purchase?</h3>
                <p className="text-gray-300">
                  You get immediate access to all 32 AI marketing modules, unlimited generation capabilities,
                  and 3 sovereign exports per month (on the Sovereign plan).
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white mb-2">What does "Sovereign Export" mean?</h3>
                <p className="text-gray-300">
                  Sovereign Export gives you the complete source code with a legal deed of ownership.
                  You can deploy it anywhere, modify it freely, and own it forever - no recurring fees required.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white mb-2">Can I get a refund?</h3>
                <p className="text-gray-300">
                  Yes! We offer a 30-day money-back guarantee. Even if you export the code, you can still
                  request a full refund within 30 days and keep everything you built.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white mb-2">Do I need technical skills?</h3>
                <p className="text-gray-300">
                  No technical skills required to use the platform. For sovereign exports and custom deployments,
                  basic web hosting knowledge is helpful, but we provide full documentation.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
