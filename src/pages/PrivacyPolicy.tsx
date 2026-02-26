import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Shield } from 'lucide-react'

export default function PrivacyPolicy() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900/40 to-black text-white">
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
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
            Privacy Policy
          </h1>
        </div>

        <div className="bg-black/50 border border-gold-500/30 p-8 rounded-xl mb-6">
          <p className="text-gray-300 text-sm">
            <strong>Last Updated:</strong> February 26, 2026
          </p>
          <p className="text-gray-400 text-xs mt-2">
            This policy complies with the UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (PDPL) and applicable UAE Consumer Protection regulations.
          </p>
        </div>

        <div className="prose prose-invert max-w-none space-y-8">

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">1. Introduction & Controller Identity</h2>
            <p className="text-gray-300 leading-relaxed mb-3">
              MarketersAssets.com ("we," "our," or "us") is the data controller responsible for your personal information. We are committed to protecting your privacy in full compliance with the <strong>UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (PDPL)</strong> and any implementing regulations issued thereunder.
            </p>
            <p className="text-gray-300 leading-relaxed">
              This Privacy Policy explains how we collect, process, store, and protect your personal data when you use the MarketersAssets AI Marketing OS platform ("Platform").
            </p>
            <div className="mt-4 bg-black/40 border border-gold-500/10 p-4 rounded-lg text-sm text-gray-400">
              <strong className="text-gray-300">Data Controller:</strong> MarketersAssets.com<br />
              <strong className="text-gray-300">Contact:</strong> privacy@marketersassets.com
            </div>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">2. Personal Data We Collect</h2>
            <p className="text-gray-300 leading-relaxed mb-4 text-sm">
              We collect only the minimum personal data necessary for the purposes described in this policy (data minimisation principle under UAE PDPL Article 4).
            </p>
            <div className="text-gray-300 leading-relaxed space-y-4">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Account & Identity Data</h3>
                <ul className="list-disc list-inside space-y-2 ml-4 text-sm">
                  <li>Email address (for account creation, authentication, and communication)</li>
                  <li>Name and billing address (for invoicing and legal compliance)</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Payment & Transaction Data</h3>
                <ul className="list-disc list-inside space-y-2 ml-4 text-sm">
                  <li>Payment information processed securely via PayPal — we do not store raw card data</li>
                  <li>Transaction IDs, subscription status, and billing history</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Usage & Platform Data</h3>
                <ul className="list-disc list-inside space-y-2 ml-4 text-sm">
                  <li>Module usage statistics and content generation counts</li>
                  <li>Export history and download records</li>
                  <li>Login activity, session timestamps, and access logs</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Technical Data</h3>
                <ul className="list-disc list-inside space-y-2 ml-4 text-sm">
                  <li>IP address and browser type</li>
                  <li>Device information and operating system</li>
                  <li>Session cookies and authentication tokens</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">3. Legal Basis for Processing</h2>
            <p className="text-gray-300 leading-relaxed mb-3 text-sm">
              Under UAE PDPL, we process your personal data on the following lawful bases:
            </p>
            <ul className="list-disc list-inside space-y-3 ml-4 text-gray-300 text-sm">
              <li><strong className="text-white">Contractual necessity:</strong> To provide the Platform services you have subscribed to</li>
              <li><strong className="text-white">Legal obligation:</strong> To comply with UAE laws, tax regulations, and financial reporting requirements</li>
              <li><strong className="text-white">Legitimate interests:</strong> To maintain platform security, prevent fraud, and improve our services</li>
              <li><strong className="text-white">Consent:</strong> For any marketing communications — you may withdraw consent at any time</li>
            </ul>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">4. How We Use Your Data</h2>
            <div className="text-gray-300 leading-relaxed">
              <p className="mb-3 text-sm">We use your personal data solely for the following purposes:</p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-sm">
                <li>Providing, maintaining, and improving the Platform</li>
                <li>Processing payments and managing your subscription</li>
                <li>Sending transactional notifications (receipts, service updates, security alerts)</li>
                <li>Providing customer support and responding to inquiries</li>
                <li>Preventing fraud, unauthorised access, and ensuring platform integrity</li>
                <li>Complying with applicable UAE laws and regulations</li>
                <li>Sending marketing communications only where you have provided explicit consent</li>
              </ul>
            </div>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">5. Data Sharing & Third Parties</h2>
            <div className="text-gray-300 leading-relaxed space-y-3 text-sm">
              <p className="font-bold text-white">We do not sell your personal data. Ever.</p>
              <p>We may share your data only in the following limited circumstances:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-white">Payment Processors:</strong> PayPal, for processing transactions under their own privacy policy</li>
                <li><strong className="text-white">Cloud Infrastructure:</strong> Supabase (database hosting), operating under industry-standard data protection agreements</li>
                <li><strong className="text-white">Legal Authorities:</strong> UAE government bodies, courts, or regulators when required by law or lawful order</li>
                <li><strong className="text-white">Business Transfers:</strong> In the event of a merger, acquisition, or asset sale — you will be notified in advance</li>
              </ul>
              <p className="mt-3">All third-party processors are bound by contractual data protection obligations consistent with UAE PDPL requirements.</p>
            </div>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">6. International Data Transfers</h2>
            <p className="text-gray-300 leading-relaxed text-sm">
              Your data may be processed on servers located outside the UAE. Where such transfers occur, we ensure they comply with UAE PDPL requirements by implementing appropriate safeguards, including contractual protections that provide a level of data protection equivalent to UAE standards. By using the Platform, you acknowledge this transfer may occur.
            </p>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">7. Data Security</h2>
            <p className="text-gray-300 leading-relaxed mb-3 text-sm">
              We implement technical and organisational measures appropriate to the risk, including:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-gray-300 text-sm">
              <li>TLS encryption for all data in transit</li>
              <li>Encryption of sensitive data at rest</li>
              <li>Row-Level Security on all database tables</li>
              <li>Regular security reviews and access control audits</li>
              <li>Secure authentication with session management</li>
              <li>Breach notification procedures in accordance with UAE PDPL obligations</li>
            </ul>
            <p className="mt-3 text-gray-400 text-sm">
              In the event of a personal data breach likely to result in a risk to your rights, we will notify the UAE Data Office and affected individuals in accordance with applicable timelines under the PDPL.
            </p>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">8. Data Retention</h2>
            <p className="text-gray-300 leading-relaxed text-sm">
              We retain personal data only for as long as necessary to fulfil the purposes for which it was collected, or as required by UAE law:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-gray-300 text-sm mt-3">
              <li><strong className="text-white">Account data:</strong> Retained while your account is active and for 5 years after closure for legal compliance</li>
              <li><strong className="text-white">Transaction records:</strong> Retained for 5 years in accordance with UAE commercial and tax law</li>
              <li><strong className="text-white">Usage logs:</strong> Retained for 12 months then anonymised or deleted</li>
              <li><strong className="text-white">Marketing consent records:</strong> Retained until consent is withdrawn plus 3 years</li>
            </ul>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">9. Your Rights Under UAE PDPL</h2>
            <div className="text-gray-300 leading-relaxed text-sm">
              <p className="mb-3">Under UAE Federal Decree-Law No. 45 of 2021, you have the following rights:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-white">Right of Access:</strong> Request a copy of the personal data we hold about you</li>
                <li><strong className="text-white">Right to Rectification:</strong> Request correction of inaccurate or incomplete data</li>
                <li><strong className="text-white">Right to Erasure:</strong> Request deletion of your personal data (subject to legal retention obligations)</li>
                <li><strong className="text-white">Right to Restriction:</strong> Request we limit how we process your data</li>
                <li><strong className="text-white">Right to Data Portability:</strong> Receive your data in a structured, machine-readable format</li>
                <li><strong className="text-white">Right to Object:</strong> Object to processing based on legitimate interests or for direct marketing</li>
                <li><strong className="text-white">Right to Withdraw Consent:</strong> Withdraw consent at any time without affecting prior processing</li>
              </ul>
              <p className="mt-4">
                To exercise any of these rights, contact us at{' '}
                <a href="mailto:privacy@marketersassets.com" className="text-gold-500 hover:text-gold-400 underline">
                  privacy@marketersassets.com
                </a>
                . We will respond within <strong className="text-white">30 days</strong> as required by UAE PDPL.
              </p>
              <p className="mt-3 text-gray-400">
                You also have the right to lodge a complaint with the <strong className="text-gray-300">UAE Data Office</strong> if you believe we have processed your data unlawfully.
              </p>
            </div>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">10. Cookies & Tracking</h2>
            <p className="text-gray-300 leading-relaxed text-sm">
              We use strictly necessary session cookies for authentication and platform functionality. We do not use third-party advertising cookies or tracking pixels. You can disable cookies through your browser settings; however, this may affect platform functionality. Continued use of the Platform after being informed of our cookie use constitutes consent under applicable UAE regulations.
            </p>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">11. Children's Privacy</h2>
            <p className="text-gray-300 leading-relaxed text-sm">
              The Platform is not directed at or intended for individuals under the age of 18. We do not knowingly collect personal data from minors. If you believe we have inadvertently collected data from a person under 18, contact us immediately at privacy@marketersassets.com and we will delete it promptly.
            </p>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">12. Changes to This Policy</h2>
            <p className="text-gray-300 leading-relaxed text-sm">
              We may update this Privacy Policy to reflect changes in law or our practices. Material changes will be communicated by email and/or prominent notice on the Platform at least 14 days before taking effect. The "Last Updated" date at the top of this page will always reflect the most recent version. Your continued use of the Platform after changes take effect constitutes acceptance of the updated policy.
            </p>
          </section>

          <section className="bg-black/30 border border-amber-500/30 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-amber-400 mb-4">13. Contact & Complaints</h2>
            <div className="text-gray-300 leading-relaxed text-sm">
              <p className="mb-4">For any questions, requests, or complaints regarding this Privacy Policy or our data practices:</p>
              <div className="space-y-2 bg-black/40 p-4 rounded-lg">
                <p><strong className="text-white">Email:</strong> <a href="mailto:privacy@marketersassets.com" className="text-gold-500 hover:text-gold-400 underline">privacy@marketersassets.com</a></p>
                <p><strong className="text-white">Platform:</strong> MarketersAssets.com</p>
                <p><strong className="text-white">Response Time:</strong> Within 30 days (UAE PDPL requirement)</p>
              </div>
              <p className="mt-4 text-gray-400">
                If you are not satisfied with our response, you may escalate your complaint to the{' '}
                <strong className="text-gray-300">UAE Data Office</strong> at{' '}
                <strong className="text-gray-300">uaedataoffice.ae</strong>.
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}
