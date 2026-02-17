import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Shield } from 'lucide-react'

export default function PrivacyPolicy() {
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
        <div className="flex items-center gap-4 mb-8">
          <Shield className="text-gold-500" size={48} />
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-red-500">
            Privacy Policy
          </h1>
        </div>

        <div className="bg-black/50 border border-gold-500/30 p-8 rounded-xl mb-6">
          <p className="text-gray-300 text-sm">
            <strong>Last Updated:</strong> February 17, 2026
          </p>
        </div>

        <div className="prose prose-invert max-w-none space-y-8">
          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">1. Introduction</h2>
            <p className="text-gray-300 leading-relaxed">
              MarketersAssets.com ("we," "our," or "us") respects your privacy and is committed to protecting
              your personal information. This Privacy Policy explains how we collect, use, disclose, and
              safeguard your information when you use our Sovereign AI Marketing OS platform.
            </p>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">2. Information We Collect</h2>
            <div className="text-gray-300 leading-relaxed space-y-4">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Personal Information</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Email address (for account creation and communication)</li>
                  <li>Payment information (processed securely through our payment providers)</li>
                  <li>Name and billing address (for invoicing)</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Usage Information</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Module usage statistics and generation counts</li>
                  <li>Export history and download records</li>
                  <li>Login activity and session data</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Technical Information</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>IP address and browser type</li>
                  <li>Device information and operating system</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">3. How We Use Your Information</h2>
            <div className="text-gray-300 leading-relaxed">
              <p className="mb-3">We use your information to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Provide and maintain the Sovereign AI Marketing OS platform</li>
                <li>Process payments and manage subscriptions</li>
                <li>Send service updates and important notifications</li>
                <li>Provide customer support</li>
                <li>Improve our services and develop new features</li>
                <li>Prevent fraud and ensure platform security</li>
                <li>Comply with legal obligations</li>
              </ul>
            </div>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">4. Information Sharing</h2>
            <div className="text-gray-300 leading-relaxed space-y-3">
              <p>
                We do not sell your personal information. We may share your information with:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Service Providers:</strong> Payment processors, hosting providers, and analytics services</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, sale, or acquisition</li>
              </ul>
            </div>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">5. Data Security</h2>
            <p className="text-gray-300 leading-relaxed">
              We implement industry-standard security measures to protect your information, including:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-gray-300 mt-3">
              <li>Encryption of data in transit and at rest</li>
              <li>Regular security audits and updates</li>
              <li>Secure authentication and access controls</li>
              <li>Regular backups and disaster recovery procedures</li>
            </ul>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">6. Your Rights</h2>
            <div className="text-gray-300 leading-relaxed">
              <p className="mb-3">You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your data</li>
                <li>Export your data</li>
                <li>Opt-out of marketing communications</li>
                <li>Withdraw consent at any time</li>
              </ul>
              <p className="mt-4">
                To exercise these rights, contact us at{' '}
                <a href="mailto:privacy@marketersassets.com" className="text-gold-500 hover:text-gold-400 underline">
                  privacy@marketersassets.com
                </a>
              </p>
            </div>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">7. Cookies</h2>
            <p className="text-gray-300 leading-relaxed">
              We use cookies and similar technologies to maintain your session, remember your preferences,
              and analyze platform usage. You can control cookies through your browser settings, but disabling
              them may affect platform functionality.
            </p>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">8. Data Retention</h2>
            <p className="text-gray-300 leading-relaxed">
              We retain your information for as long as your account is active or as needed to provide services.
              After account deletion, we may retain certain information for legal compliance, dispute resolution,
              and security purposes.
            </p>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">9. Children's Privacy</h2>
            <p className="text-gray-300 leading-relaxed">
              Our platform is not intended for users under 18 years of age. We do not knowingly collect
              information from children. If you believe we have collected information from a child, please
              contact us immediately.
            </p>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">10. International Users</h2>
            <p className="text-gray-300 leading-relaxed">
              Your information may be transferred to and processed in countries other than your own. We ensure
              appropriate safeguards are in place to protect your information in accordance with this Privacy Policy.
            </p>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">11. Changes to This Policy</h2>
            <p className="text-gray-300 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of material changes by
              email or through the platform. Your continued use after such changes constitutes acceptance of
              the updated policy.
            </p>
          </section>

          <section className="bg-black/30 border border-red-500/30 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-red-500 mb-4">12. Contact Us</h2>
            <div className="text-gray-300 leading-relaxed">
              <p className="mb-3">For questions about this Privacy Policy or our data practices, contact:</p>
              <div className="space-y-2">
                <p><strong>Email:</strong> <a href="mailto:privacy@marketersassets.com" className="text-gold-500 hover:text-gold-400 underline">privacy@marketersassets.com</a></p>
                <p><strong>Address:</strong> MarketersAssets.com, Privacy Department</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
