import { BarChart2, FileText, Image, Video, Mail, Target, TrendingUp, Layout, Mic, Zap, Globe, Shield } from 'lucide-react'

const ASSETS = [
  { icon: Image, label: 'Ultra-HD Ad Creative', tag: 'AI-POWERED', color: 'text-gold-400' },
  { icon: Video, label: 'Sovereign Video', tag: 'FABRICATION', color: 'text-red-400' },
  { icon: FileText, label: 'Conversion Script', tag: 'COPYWRITER', color: 'text-gold-400' },
  { icon: BarChart2, label: 'Strategy Deck', tag: 'ANALYTICS', color: 'text-silver-300' },
  { icon: Mail, label: 'Email Sequence', tag: 'AUTOMATION', color: 'text-gold-400' },
  { icon: Target, label: '100-Ad Campaign', tag: 'AUTOPILOT', color: 'text-red-400' },
  { icon: TrendingUp, label: 'Audience Report', tag: 'INTELLIGENCE', color: 'text-gold-400' },
  { icon: Layout, label: 'Landing Page Copy', tag: 'CRO', color: 'text-silver-300' },
  { icon: Mic, label: 'Voiceover Asset', tag: 'TTS ENGINE', color: 'text-gold-400' },
  { icon: Zap, label: 'Ad Launcher Config', tag: 'DISTRIBUTION', color: 'text-red-400' },
  { icon: Globe, label: 'Multilingual Post', tag: 'GLOBAL', color: 'text-gold-400' },
  { icon: Shield, label: 'Vault Export', tag: 'SECURED', color: 'text-silver-300' },
]

interface AssetChipProps {
  icon: React.ElementType
  label: string
  tag: string
  color: string
}

function AssetChip({ icon: Icon, label, tag, color }: AssetChipProps) {
  return (
    <div className="flex-shrink-0 flex items-center gap-3 bento-card px-5 py-3 mx-3 hover-peek cursor-default">
      <div className="peek-content flex items-center gap-3">
        <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center ${color}`}>
          <Icon size={15} />
        </div>
        <div>
          <div className="text-white text-sm font-semibold leading-tight">{label}</div>
          <div className={`mono-label ${color} opacity-70 mt-0.5`}>{tag}</div>
        </div>
      </div>
      <div className="peek-overlay rounded-xl">
        <span className="text-white text-xs font-bold mono-label">VIEW ASSET</span>
      </div>
    </div>
  )
}

export default function AssetMarquee() {
  const doubled = [...ASSETS, ...ASSETS]

  return (
    <div className="relative overflow-hidden py-2">
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #050505, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, #050505, transparent)' }} />
      <div className="marquee-track">
        {doubled.map((asset, i) => (
          <AssetChip key={i} {...asset} />
        ))}
      </div>
    </div>
  )
}
