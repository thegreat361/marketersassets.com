import { TrendingUp, MousePointerClick } from 'lucide-react'

interface AffiliatePromoCardProps {
  tier: 'starter' | 'pro' | 'elite' | 'agency'
}

const TIER_CONFIG = {
  starter: {
    glowLeft: 'bg-blue-500/10',
    glowRight: 'bg-cyan-500/10',
    headlineGradient: 'from-blue-300 to-blue-600',
    headlineGlow: 'drop-shadow-[0_0_12px_rgba(59,130,246,0.7)]',
    badgeBorder: 'border-blue-500',
    badgeGlow: 'shadow-[0_0_18px_rgba(59,130,246,0.5)]',
    badgeText: 'text-blue-400',
    mockHighlight: 'bg-blue-500/20 border-blue-500/30',
    headline: ['STARTER', 'RESULTS'],
    label: 'STARTER TIER',
    stat: '892 CLICKS\n14 SALES',
  },
  pro: {
    glowLeft: 'bg-amber-500/10',
    glowRight: 'bg-orange-500/10',
    headlineGradient: 'from-amber-300 to-orange-500',
    headlineGlow: 'drop-shadow-[0_0_15px_rgba(245,158,11,0.8)]',
    badgeBorder: 'border-amber-500',
    badgeGlow: 'shadow-[0_0_20px_rgba(245,158,11,0.6)]',
    badgeText: 'text-amber-400',
    mockHighlight: 'bg-amber-500/20 border-amber-500/30',
    headline: ['PRO', 'TRAFFIC'],
    label: 'PRO TIER',
    stat: '1,247 VISITORS\n23 SALES',
  },
  elite: {
    glowLeft: 'bg-yellow-400/10',
    glowRight: 'bg-orange-500/10',
    headlineGradient: 'from-yellow-300 to-orange-600',
    headlineGlow: 'drop-shadow-[0_0_15px_rgba(249,115,22,0.9)]',
    badgeBorder: 'border-yellow-400',
    badgeGlow: 'shadow-[0_0_22px_rgba(234,179,8,0.7)]',
    badgeText: 'text-yellow-300',
    mockHighlight: 'bg-yellow-400/20 border-yellow-400/30',
    headline: ['AI TRAFFIC', 'IS REAL'],
    label: 'ELITE TIER',
    stat: '3,891 VISITORS\n67 SALES',
  },
  agency: {
    glowLeft: 'bg-red-500/10',
    glowRight: 'bg-rose-500/10',
    headlineGradient: 'from-red-300 to-red-600',
    headlineGlow: 'drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]',
    badgeBorder: 'border-red-500',
    badgeGlow: 'shadow-[0_0_22px_rgba(239,68,68,0.6)]',
    badgeText: 'text-red-400',
    mockHighlight: 'bg-red-500/20 border-red-500/30',
    headline: ['AGENCY', 'SCALE'],
    label: 'AGENCY TIER',
    stat: '12,440 VISITORS\n218 SALES',
  },
}

export default function AffiliatePromoCard({ tier }: AffiliatePromoCardProps) {
  const cfg = TIER_CONFIG[tier]

  return (
    <div className="w-full bg-zinc-900 rounded-xl overflow-hidden border border-white/8 shadow-xl">
      <div className="px-4 py-3 flex items-center justify-between border-b border-white/8">
        <div className="flex items-center gap-2.5">
          <div className={`w-7 h-7 rounded-full bg-gradient-to-tr ${cfg.glowLeft.replace('/10', '/40')} ${cfg.glowRight.replace('/10', '/40')} border border-white/10`} />
          <div>
            <p className="text-white font-bold text-xs">Sovereign AI Network</p>
            <p className="text-zinc-500 text-[10px]">Sponsored</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-zinc-500">
          <TrendingUp size={12} />
          <span className="text-[10px] font-bold tracking-wider">{cfg.label}</span>
        </div>
      </div>

      <div className="px-4 py-2.5 text-zinc-300 text-xs">
        See how this AI system generates real results — no hype, just proof.
      </div>

      <div className="relative bg-black px-5 pt-5 pb-6 overflow-hidden flex flex-col items-center">
        <div className={`absolute top-0 left-0 w-1/2 h-full ${cfg.glowLeft} blur-[80px]`} />
        <div className={`absolute top-0 right-0 w-1/2 h-full ${cfg.glowRight} blur-[80px]`} />

        <h2 className="relative z-10 text-3xl font-black text-center italic tracking-tighter leading-none mb-5">
          {cfg.headline.map((line, i) => (
            <span key={i} className={`block text-transparent bg-clip-text bg-gradient-to-b ${cfg.headlineGradient} ${cfg.headlineGlow}`}>
              {line}
            </span>
          ))}
        </h2>

        <div className="relative z-10 w-full aspect-video bg-zinc-800 rounded-lg border border-zinc-700 shadow-xl flex overflow-hidden">
          <div className="w-1/2 border-r border-zinc-700 p-2 bg-zinc-900/60">
            <div className="h-1.5 w-10 bg-zinc-700 rounded mb-2" />
            <div className="space-y-1.5">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className={`h-1 rounded ${i === 2 ? 'w-2/3' : 'w-full'} bg-zinc-800`} />
              ))}
            </div>
            <div className="mt-3 space-y-1">
              {[70, 85, 55, 90].map((w, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div className={`h-1.5 rounded bg-gradient-to-r ${cfg.headlineGradient} opacity-60`} style={{ width: `${w}%` }} />
                </div>
              ))}
            </div>
          </div>
          <div className="w-1/2 p-2 bg-zinc-900/80">
            <div className={`h-10 w-full ${cfg.mockHighlight} border rounded mb-2 flex items-center justify-center`}>
              <MousePointerClick size={14} className={cfg.badgeText} />
            </div>
            <div className="h-16 w-full bg-zinc-800 rounded" />
          </div>

          <div className={`absolute bottom-3 right-3 bg-black/85 border-2 ${cfg.badgeBorder} p-1.5 rounded ${cfg.badgeGlow} animate-pulse`}>
            <p className={`${cfg.badgeText} font-mono text-[9px] font-bold leading-tight text-center whitespace-pre`}>
              {cfg.stat}
            </p>
          </div>
        </div>

        <p className="relative z-10 mt-4 text-zinc-500 text-[10px] font-bold tracking-widest uppercase">
          Here's Proof
        </p>
      </div>

      <div className="bg-zinc-800/60 px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-zinc-500 text-[9px] uppercase tracking-widest">marketersassets.com</p>
          <p className="text-white font-semibold text-xs mt-0.5">2026 Just Changed Affiliate Marketing</p>
        </div>
        <a
          href="https://marketersassets.com/claw"
          target="_blank"
          rel="noopener noreferrer"
          className={`text-[10px] font-black tracking-wider px-3 py-1.5 rounded-lg border ${cfg.badgeBorder} ${cfg.badgeText} hover:bg-white/5 transition-colors`}
        >
          Learn more
        </a>
      </div>
    </div>
  )
}
