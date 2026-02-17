import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-black/50">
      <div className="max-w-6xl mx-auto px-8 py-12">
        <div className="flex items-center gap-2 mb-8">
          <Shield className="text-gold-500" size={32} />
          <span className="text-2xl font-black text-white">MarketersAssets</span>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="text-white font-bold mb-4">Platform</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/dashboard" className="hover:text-gold-500 transition">Dashboard</Link></li>
              <li><Link to="/asset-verification" className="hover:text-gold-500 transition">Asset Vault</Link></li>
              <li><Link to="/success" className="hover:text-gold-500 transition">Success Stories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/support" className="hover:text-gold-500 transition">Support Center</Link></li>
              <li><a href="mailto:support@marketersassets.com" className="hover:text-gold-500 transition">Email Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/privacy" className="hover:text-gold-500 transition">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-gold-500 transition">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="https://twitter.com/marketersassets" target="_blank" rel="noopener noreferrer" className="hover:text-gold-500 transition">Twitter</a></li>
              <li><a href="https://linkedin.com/company/marketersassets" target="_blank" rel="noopener noreferrer" className="hover:text-gold-500 transition">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 mb-6">
            <h5 className="text-white font-bold mb-3 text-sm">Important Disclosures</h5>
            <div className="space-y-3 text-xs text-gray-400">
              <p>
                <strong className="text-gray-300">Subscription Disclosure:</strong> All recurring subscription plans (App Builder, Video Creator, Professional, Empire, and Agency) bill automatically on a monthly or yearly basis depending on your selection. You may cancel your subscription at any time through your account dashboard. Cancellation takes effect at the end of your current billing period.
              </p>
              <p>
                <strong className="text-gray-300">Sovereign Ownership Disclosure:</strong> One-time Sovereign Ownership purchases ($499, $999, $1,999) are final once the Legal Ownership Deed PDF is generated and the source code package is delivered. These are non-refundable digital products. All purchases include the right to deploy and modify the source code as outlined in the Ownership Deed.
              </p>
              <p>
                <strong className="text-gray-300">Managed Hosting Disclosure:</strong> Optional managed hosting services ($49-$149/month per project) are separate recurring charges billed independently from your subscription plan. Hosting includes auto-scaling, CDN, SSL certificates, automated backups, and monitoring. You may cancel hosting at any time with 30 days notice.
              </p>
              <p>
                <strong className="text-gray-300">Results Disclaimer:</strong> Results shown on this site represent the outcomes achieved by the platform creators through consistent use of this software in their own marketing agency. Individual results will vary based on effort, market conditions, implementation quality, and business experience. No specific income, revenue, or business outcome is guaranteed.
              </p>
              <p>
                <strong className="text-gray-300">30-Day Guarantee:</strong> All subscription plans include a 30-day money-back guarantee. If you export source code during the trial period and request a refund, you may keep all exported assets. This demonstrates our confidence in the platform's value.
              </p>
            </div>
          </div>

          <div className="text-center text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} MarketersAssets.com. All rights reserved.</p>
            <p className="mt-2">Built by operators, for operators. Sovereign technology for independent marketers.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
