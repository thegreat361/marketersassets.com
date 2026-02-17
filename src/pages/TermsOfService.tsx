import { useNavigate } from 'react-router-dom'
import { ArrowLeft, AlertTriangle } from 'lucide-react'

export default function TermsOfService() {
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
          Terms of Service
        </h1>

        <div className="bg-red-900/30 border-2 border-red-500 p-6 rounded-xl mb-8">
          <div className="flex items-start gap-4">
            <AlertTriangle className="text-red-500 flex-shrink-0" size={32} />
            <div>
              <h2 className="text-xl font-bold text-red-500 mb-3">EARNINGS & RESULTS DISCLAIMER</h2>
              <p className="text-gray-300 text-base leading-relaxed mb-3">
                <strong>RESULTS NOT TYPICAL.</strong> The testimonials, examples, and case studies shown on this website represent
                our own experience and results with the Sovereign AI Marketing OS software. These are not typical results.
              </p>
              <p className="text-gray-300 text-base leading-relaxed mb-3">
                Your results will vary and depend on many factors including but not limited to your background, experience,
                work ethic, market conditions, and business model. All business entails risk as well as consistent effort and action.
              </p>
              <p className="text-gray-300 text-base leading-relaxed">
                <strong>NO INCOME GUARANTEES.</strong> We make no guarantee of income, revenue, or profit. You recognize that
                we have not made any implications, warranties, promises, suggestions, projections, or guarantees whatsoever
                that you will earn any money with our software or strategies.
              </p>
            </div>
          </div>
        </div>

        <div className="prose prose-invert max-w-none space-y-8">
          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">1. Agreement to Terms</h2>
            <p className="text-gray-300 text-base leading-relaxed">
              By accessing or using the MarketersAssets.com platform ("Service"), you agree to be bound by these
              Terms of Service. If you disagree with any part of these terms, you may not access the Service.
            </p>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">2. Description of Service</h2>
            <p className="text-gray-300 text-base leading-relaxed mb-3">
              MarketersAssets.com provides a Sovereign AI Marketing Operating System that includes 32 AI modules
              for marketing asset generation, automation, and sovereign code export functionality.
            </p>
            <p className="text-gray-300 text-base leading-relaxed">
              The Service allows users to generate marketing materials, export source code, and receive legal
              ownership documentation for exported materials.
            </p>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">3. Subscription & Payment Terms</h2>
            <div className="text-gray-300 text-base leading-relaxed space-y-3">
              <p>
                <strong>Pricing:</strong> Service fees are listed on our website and may be updated from time to time.
              </p>
              <p>
                <strong>Payment:</strong> All payments are processed securely through our payment processor (WarriorPlus or authorized partners).
              </p>
              <p>
                <strong>Refund Policy:</strong> We offer a 30-day money-back guarantee. Even if you export code during
                the trial period, you may request a full refund within 30 days of purchase, and you may keep the exported materials.
              </p>
              <p>
                <strong>Cancellation:</strong> You may cancel your subscription at any time. Access continues until the
                end of your billing period.
              </p>
            </div>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">4. Sovereign Export & Intellectual Property</h2>
            <div className="text-gray-300 text-base leading-relaxed space-y-3">
              <p>
                <strong>Code Ownership:</strong> When you perform a Sovereign Export, you receive a perpetual license
                to use, modify, and deploy the exported source code for personal and commercial purposes.
              </p>
              <p>
                <strong>Usage Rights:</strong> You may:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Deploy the code on unlimited servers for your own use</li>
                <li>Modify and customize the code for your needs</li>
                <li>Use it for client projects and commercial purposes</li>
              </ul>
              <p>
                <strong>Restrictions:</strong> You may NOT:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Resell or redistribute the source code as a competing SaaS product</li>
                <li>Remove copyright notices or attribution</li>
                <li>Share or distribute the code to third parties who haven't purchased their own license</li>
              </ul>
            </div>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">5. Asset Vault & Performance Tracking</h2>
            <div className="text-gray-300 text-base leading-relaxed space-y-3">
              <p>
                The Asset Vault feature allows you to track and share marketing assets you create using our platform.
              </p>
              <p>
                <strong>Verification:</strong> Performance data and asset verification are based on your input and
                self-reported metrics. We do not independently verify performance claims.
              </p>
              <p>
                <strong>Sharing:</strong> You are responsible for the accuracy of information you share about your
                assets via WhatsApp or other channels. False or misleading claims may result in account termination.
              </p>
            </div>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">6. Acceptable Use Policy</h2>
            <div className="text-gray-300 text-base leading-relaxed space-y-3">
              <p>You agree NOT to use the Service to:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Violate any laws or regulations</li>
                <li>Generate spam, malicious content, or fraudulent materials</li>
                <li>Infringe on intellectual property rights of others</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Share account credentials with others</li>
              </ul>
            </div>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-300 text-base leading-relaxed">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, MARKETERSASSETS.COM SHALL NOT BE LIABLE FOR ANY INDIRECT,
              INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER
              INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES.
            </p>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">8. Warranty Disclaimer</h2>
            <p className="text-gray-300 text-base leading-relaxed">
              THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR
              IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE,
              OR NON-INFRINGEMENT.
            </p>
          </section>

          <section className="bg-black/30 border border-purple-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">9. Changes to Terms</h2>
            <p className="text-gray-300 text-base leading-relaxed">
              We reserve the right to modify these terms at any time. We will notify users of material changes via
              email or through the platform. Continued use after such changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section className="bg-black/30 border border-red-500/30 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-red-500 mb-4">10. Contact Information</h2>
            <div className="text-gray-300 text-base leading-relaxed">
              <p className="mb-3">For questions about these Terms of Service:</p>
              <div className="space-y-2">
                <p><strong>Email:</strong> <a href="mailto:legal@marketersassets.com" className="text-gold-500 hover:text-gold-400 underline">legal@marketersassets.com</a></p>
                <p><strong>Support:</strong> <a href="mailto:info@marketersassets.com" className="text-gold-500 hover:text-gold-400 underline">info@marketersassets.com</a></p>
              </div>
            </div>
          </section>

          <div className="bg-gold-900/30 border-2 border-gold-500 p-6 rounded-xl">
            <p className="text-gray-300 text-base leading-relaxed text-center">
              <strong>Last Updated:</strong> February 17, 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
