interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showText?: boolean
}

export default function Logo({ className = '', size = 'md', showText = true }: LogoProps) {
  const sizes = {
    sm: { icon: 32, text: 'text-sm' },
    md: { icon: 48, text: 'text-xl' },
    lg: { icon: 64, text: 'text-2xl' },
    xl: { icon: 80, text: 'text-4xl' }
  }

  const { icon: iconSize, text: textSize } = sizes[size]

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
          <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Shield base */}
        <path
          d="M50 5 L85 20 L85 45 Q85 75 50 95 Q15 75 15 45 L15 20 Z"
          fill="url(#purpleGradient)"
          opacity="0.3"
          stroke="url(#goldGradient)"
          strokeWidth="2"
        />

        {/* Inner shield */}
        <path
          d="M50 15 L75 25 L75 45 Q75 65 50 80 Q25 65 25 45 L25 25 Z"
          fill="rgba(0,0,0,0.8)"
          stroke="url(#goldGradient)"
          strokeWidth="2.5"
          filter="url(#glow)"
        />

        {/* Letter M stylized as fortress towers */}
        <g fill="url(#goldGradient)" filter="url(#glow)">
          {/* Left tower */}
          <rect x="32" y="35" width="8" height="30" rx="1" />
          <rect x="32" y="32" width="8" height="5" rx="1" />

          {/* Center peak */}
          <polygon points="45,30 50,25 55,30 53,65 47,65" />

          {/* Right tower */}
          <rect x="60" y="35" width="8" height="30" rx="1" />
          <rect x="60" y="32" width="8" height="5" rx="1" />

          {/* Connecting elements */}
          <rect x="38" y="45" width="9" height="3" />
          <rect x="53" y="45" width="9" height="3" />
        </g>

        {/* Crown accent on top */}
        <circle cx="50" cy="25" r="3" fill="#fbbf24" filter="url(#glow)" />

        {/* Corner accents */}
        <circle cx="30" cy="30" r="2" fill="#ef4444" opacity="0.8" />
        <circle cx="70" cy="30" r="2" fill="#ef4444" opacity="0.8" />
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span className={`font-black tracking-widest text-gold-500 ${textSize} leading-none`}>
            MARKETERS
          </span>
          <span className={`font-black tracking-widest text-gold-400 ${size === 'sm' ? 'text-xs' : 'text-sm'} leading-none`}>
            ASSETS.COM
          </span>
        </div>
      )}
    </div>
  )
}
