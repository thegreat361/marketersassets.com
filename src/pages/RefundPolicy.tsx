import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ReceiptText } from 'lucide-react'

export default function RefundPolicy() {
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
          <ReceiptText className="text-gold-500" size={48} />
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
            Refund Policy
          </h1>
        </div>

        <div className="bg-black/50 border border-gold-500/30 p-8 rounded-xl mb-6">
          <p className="text-gray-300 text-sm">
            <strong>Effective Date:</strong> March 3, 2026
          </p>
          <p className="text-gray-400 text-xs mt-2">
            This policy complies with UAE Federal Law No. 15 of 2020 on Consumer Protection and Cabinet Decision No. 66 of 2023.
          </p>
        </div>

        <div className="prose prose-invert max-w-none space-y-8">

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">1. Introduction & Scope</h2>
            <p className="text-gray-300 leading-relaxed mb-3 text-sm">
              This Refund Policy applies to all purchases made on MarketersAssets.com ("we," "our," or "us"), a UAE-based SaaS platform providing AI-powered marketing tools and digital asset services. This policy covers both subscription plans and one-time purchases made through the Platform.
            </p>
            <p className="text-gray-300 leading-relaxed mb-3 text-sm">
              By purchasing any product or service on MarketersAssets.com, you agree to the terms outlined in this Refund Policy. This policy is effective as of March 3, 2026 and is designed in full compliance with <strong className="text-white">UAE Federal Law No. 15 of 2020 on Consumer Protection</strong> and <strong className="text-white">Cabinet Decision No. 66 of 2023</strong> on the Executive Regulations of the Consumer Protection Law.
            </p>
            <p className="text-gray-300 leading-relaxed text-sm">
              We are committed to ensuring a fair, transparent, and legally compliant refund process for all customers. If you have any questions about this policy before making a purchase, please contact us at <a href="mailto:refunds@marketersassets.com" className="text-gold-500 hover:text-gold-400 underline">refunds@marketersassets.com</a>.
            </p>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">2. 30-Day Money-Back Guarantee (Subscription Plans)</h2>
            <p className="text-gray-300 leading-relaxed mb-4 text-sm">
              All monthly subscription plans purchased on MarketersAssets.com include a <strong className="text-white">30-day money-back guarantee</strong> from the date of your first payment. We stand behind the quality of our platform and want you to feel confident in your purchase.
            </p>
            <div className="text-gray-300 leading-relaxed space-y-4 text-sm">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Eligibility Criteria</h3>
                <p className="mb-2">To be eligible for a refund under the 30-day guarantee, all of the following conditions must be met:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Your account was activated within the 30-day window from the date of initial payment</li>
                  <li>The refund request is submitted within 30 days of the initial purchase date</li>
                  <li>You have not previously received a refund on a prior subscription to MarketersAssets.com</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">How to Request a Refund</h3>
                <p className="mb-2">To request a refund, send an email to <a href="mailto:refunds@marketersassets.com" className="text-gold-500 hover:text-gold-400 underline">refunds@marketersassets.com</a> with the following details:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong className="text-white">Subject line:</strong> "Refund Request – [Your Email]"</li>
                  <li>Your order or transaction ID</li>
                  <li>The reason for your refund request</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Processing Time</h3>
                <p>
                  Approved refunds are processed within <strong className="text-white">5–10 business days</strong> and returned to your original payment method (PayPal). Processing times may vary depending on your financial institution.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">3. Subscription Renewals</h2>
            <p className="text-gray-300 leading-relaxed mb-3 text-sm">
              Monthly subscription renewals that occur after the initial 30-day guarantee period are <strong className="text-white">non-refundable</strong>. Once a renewal payment has been processed beyond the 30-day window, it is not eligible for a refund.
            </p>
            <p className="text-gray-300 leading-relaxed mb-3 text-sm">
              You may cancel your subscription at any time through your account dashboard. Upon cancellation, your access to the platform will continue until the end of your current billing period. We do not issue partial refunds for unused days remaining in a billing cycle.
            </p>
            <p className="text-gray-300 leading-relaxed text-sm">
              To avoid unwanted renewal charges, we recommend cancelling your subscription at least 24 hours before your next billing date. Cancellation instructions are available in your account settings under "Manage Subscription."
            </p>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">4. Sovereign Ownership (One-Time Purchases)</h2>
            <p className="text-gray-300 leading-relaxed mb-3 text-sm">
              Sovereign Ownership packages are <strong className="text-white">non-refundable digital products</strong>. These are one-time purchases that transfer legal ownership of a specific digital asset, including generation of a Legal Ownership Deed PDF and delivery of the associated source code. Once the Legal Ownership Deed PDF has been generated and the source code has been delivered, the transaction is considered final and no refund will be issued.
            </p>
            <p className="text-gray-300 leading-relaxed mb-3 text-sm">
              The irreversible nature of this product is due to the unique, personalised nature of the legal documentation and intellectual property transfer involved.
            </p>
            <div className="text-gray-300 leading-relaxed text-sm">
              <h3 className="text-lg font-bold text-white mb-2">Exceptions</h3>
              <p className="mb-2">Refunds for Sovereign Ownership purchases will only be considered in the following exceptional circumstances:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>(a) The product was not delivered due to a verified technical error on our part</li>
                <li>(b) The product delivered materially differs from what was described at the time of purchase</li>
              </ul>
              <p className="mt-3">
                If you believe either exception applies to your purchase, you must contact us at <a href="mailto:refunds@marketersassets.com" className="text-gold-500 hover:text-gold-400 underline">refunds@marketersassets.com</a> within <strong className="text-white">7 days of the purchase date</strong>, providing detailed evidence supporting your claim. Each case will be reviewed individually.
              </p>
            </div>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">5. Affiliate Commission Refunds</h2>
            <p className="text-gray-300 leading-relaxed mb-3 text-sm">
              MarketersAssets.com operates an affiliate program that rewards partners for referring new customers. If a referred customer receives a refund under our 30-day money-back guarantee, the corresponding affiliate commission earned for that referral will be reversed and deducted from the affiliate's account balance.
            </p>
            <p className="text-gray-300 leading-relaxed text-sm">
              Commission reversals apply only within the original 30-day guarantee window. Commissions earned on subscription renewals beyond the initial 30-day period are not subject to reversal due to the non-refundable nature of renewal payments. Affiliates are encouraged to refer customers who are a genuine fit for the platform to maintain commission integrity.
            </p>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">6. Chargebacks & Disputes</h2>
            <p className="text-gray-300 leading-relaxed mb-3 text-sm">
              We strongly encourage all customers to contact us directly before initiating a chargeback or payment dispute with their bank or payment provider. Most issues can be resolved quickly and fairly through direct communication, and we are committed to responding promptly to all refund inquiries.
            </p>
            <p className="text-gray-300 leading-relaxed mb-3 text-sm">
              To resolve any billing concerns, please contact us at <a href="mailto:refunds@marketersassets.com" className="text-gold-500 hover:text-gold-400 underline">refunds@marketersassets.com</a> before filing a chargeback. We will work with you to find a fair resolution.
            </p>
            <p className="text-gray-300 leading-relaxed text-sm">
              <strong className="text-white">Important:</strong> Chargebacks filed without prior contact with our support team may result in immediate account suspension and a permanent ban from the MarketersAssets.com platform, including all associated services. We reserve the right to contest any chargeback where our refund policy terms have not been violated and where direct resolution was not attempted.
            </p>
          </section>

          <section className="bg-black/30 border border-gold-500/20 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-gold-500 mb-4">7. UAE Consumer Protection Rights</h2>
            <p className="text-gray-300 leading-relaxed mb-3 text-sm">
              Under <strong className="text-white">UAE Federal Law No. 15 of 2020 on Consumer Protection</strong> and its implementing regulations under <strong className="text-white">Cabinet Decision No. 66 of 2023</strong>, consumers in the UAE have specific statutory rights regarding the purchase of goods and services, including digital products and subscription services.
            </p>
            <p className="text-gray-300 leading-relaxed mb-3 text-sm">
              This Refund Policy is designed to meet or exceed the statutory minimums established by UAE consumer protection legislation. Nothing in this policy is intended to limit or override your rights under applicable UAE law.
            </p>
            <p className="text-gray-300 leading-relaxed text-sm">
              If you believe that your consumer rights have been violated and direct resolution with us has not been satisfactory, you have the right to contact the <strong className="text-white">UAE Ministry of Economy Consumer Protection Department</strong> to file a formal complaint and seek further assistance. We fully cooperate with all UAE regulatory authorities and comply with any lawful instructions or orders issued in relation to consumer disputes.
            </p>
          </section>

          <section className="bg-black/30 border border-amber-500/30 p-6 rounded-xl">
            <h2 className="text-2xl font-bold text-amber-400 mb-4">8. How to Contact Us</h2>
            <div className="text-gray-300 leading-relaxed text-sm">
              <p className="mb-4">For all refund requests, billing inquiries, or questions regarding this policy, please reach out to us using the contact details below. We aim to respond to all refund-related inquiries within <strong className="text-white">2 business days</strong>.</p>
              <div className="space-y-2 bg-black/40 p-4 rounded-lg mb-4">
                <p><strong className="text-white">Refund Requests:</strong> <a href="mailto:refunds@marketersassets.com" className="text-gold-500 hover:text-gold-400 underline">refunds@marketersassets.com</a></p>
                <p><strong className="text-white">Response Time:</strong> Within 2 business days</p>
                <p><strong className="text-white">Escalation:</strong> <a href="mailto:support@marketersassets.com" className="text-gold-500 hover:text-gold-400 underline">support@marketersassets.com</a></p>
                <p><strong className="text-white">Platform:</strong> MarketersAssets.com</p>
              </div>
              <p className="text-gray-400">
                For UAE regulatory complaints, you may submit a formal complaint through the{' '}
                <strong className="text-gray-300">Ministry of Economy Consumer Protection portal</strong>{' '}
                at <strong className="text-gray-300">consumerprotection.ae</strong>. We encourage customers to contact us first so that we have the opportunity to resolve the matter directly before escalation.
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}
