import { Link } from 'react-router-dom'
import { Shield } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.04)', background: '#000' }}>
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-12">
        <div className="flex items-center gap-2 mb-8">
          <Shield style={{ color: 'rgba(184,134,11,0.5)' }} size={20} />
          <span className="text-white font-bold tracking-tight" style={{ fontSize: 15 }}>MarketersAssets</span>
          <span className="mono-label ml-3" style={{ color: 'rgba(184,134,11,0.3)', fontSize: 9 }}>SOVEREIGN OS</span>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div>
            <h4 className="font-bold mb-4 text-xs tracking-widest uppercase" style={{ color: '#374151' }}>Platform</h4>
            <ul className="space-y-2">
              <li><Link to="/dashboard" className="text-sm transition" style={{ color: '#1f2937' }}
                onMouseOver={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.6)')}
                onMouseOut={e => (e.currentTarget.style.color = '#1f2937')}>Operator Dashboard</Link></li>
              <li><Link to="/asset-verification" className="text-sm transition" style={{ color: '#1f2937' }}
                onMouseOver={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.6)')}
                onMouseOut={e => (e.currentTarget.style.color = '#1f2937')}>Asset Vault</Link></li>
              <li><Link to="/claw" className="text-sm transition" style={{ color: '#1f2937' }}
                onMouseOver={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.6)')}
                onMouseOut={e => (e.currentTarget.style.color = '#1f2937')}>Claw Architect</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-xs tracking-widest uppercase" style={{ color: '#374151' }}>Support</h4>
            <ul className="space-y-2">
              <li><Link to="/support" className="text-sm transition" style={{ color: '#1f2937' }}
                onMouseOver={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.6)')}
                onMouseOut={e => (e.currentTarget.style.color = '#1f2937')}>Support Center</Link></li>
              <li><a href="mailto:support@marketersassets.com" className="text-sm transition" style={{ color: '#1f2937' }}
                onMouseOver={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.6)')}
                onMouseOut={e => (e.currentTarget.style.color = '#1f2937')}>Email Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-xs tracking-widest uppercase" style={{ color: '#374151' }}>Legal</h4>
            <ul className="space-y-2">
              <li><Link to="/privacy" className="text-sm transition" style={{ color: '#1f2937' }}
                onMouseOver={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.6)')}
                onMouseOut={e => (e.currentTarget.style.color = '#1f2937')}>Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="text-sm transition" style={{ color: '#1f2937' }}
                onMouseOver={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.6)')}
                onMouseOut={e => (e.currentTarget.style.color = '#1f2937')}>Terms of Service</Link></li>
              <li><Link to="/refund-policy" className="text-sm transition" style={{ color: '#1f2937' }}
                onMouseOver={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.6)')}
                onMouseOut={e => (e.currentTarget.style.color = '#1f2937')}>Refund Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-xs tracking-widest uppercase" style={{ color: '#374151' }}>Alignment</h4>
            <ul className="space-y-2">
              <li><a href="mailto:architect@marketersassets.com" className="text-sm transition" style={{ color: 'rgba(184,134,11,0.5)' }}
                onMouseOver={e => (e.currentTarget.style.color = '#B8860B')}
                onMouseOut={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.5)')}>Request Architect Review</a></li>
              <li><Link to="/alignment-review" className="text-sm transition" style={{ color: '#1f2937' }}
                onMouseOver={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.6)')}
                onMouseOut={e => (e.currentTarget.style.color = '#1f2937')}>Alignment Review</Link></li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '2rem' }}>
          <div className="rounded-sm p-5 mb-6 max-w-4xl" style={{ background: 'rgba(239,68,68,0.03)', border: '1px solid rgba(239,68,68,0.07)' }}>
            <h5 className="font-bold mb-3 text-xs tracking-widest uppercase" style={{ color: '#374151' }}>Important Disclosures</h5>
            <div className="space-y-3 text-xs leading-relaxed" style={{ color: '#1f2937' }}>
              <p>
                <strong style={{ color: '#374151' }}>Subscription Disclosure:</strong> All recurring subscription plans bill automatically on a monthly basis. You may cancel at any time through your account dashboard. Cancellation takes effect at the end of your current billing period.
              </p>
              <p>
                <strong style={{ color: '#374151' }}>Sovereign Ownership Disclosure:</strong> One-time Sovereign Ownership purchases are final once the Legal Ownership Deed PDF is generated and source code is delivered. These are non-refundable digital products.
              </p>
              <p>
                <strong style={{ color: '#374151' }}>Results Disclaimer:</strong> Results shown represent outcomes achieved by the platform creators. Individual results will vary based on effort, market conditions, and business experience. No specific income or revenue is guaranteed.
              </p>
              <p>
                <strong style={{ color: '#374151' }}>30-Day Guarantee:</strong> All subscription plans include a 30-day money-back guarantee. Exported assets may be retained upon refund request.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-block w-1 h-1 rounded-full" style={{ background: 'rgba(184,134,11,0.25)', animation: 'pulse 3s infinite' }} />
              <span className="mono-label" style={{ color: 'rgba(184,134,11,0.25)', fontSize: 9 }}>
                NO PUBLIC SALES · PRIVATE ALIGNMENT REQUIRED · RESTRICTED TO ALIGNED HOUSES
              </span>
            </div>
            <div className="text-center" style={{ color: '#111827' }}>
              <p style={{ fontSize: 11 }}>&copy; {new Date().getFullYear()} MarketersAssets.com — All rights reserved.</p>
              <p className="mt-1" style={{ fontSize: 10, color: '#0d0d0d' }}>Built by operators, for operators. Sovereign technology for independent marketers.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
