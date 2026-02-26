interface MacOSFrameProps {
  children: React.ReactNode
  url?: string
  className?: string
}

export function MacOSFrame({ children, url = 'marketersassets.com', className = '' }: MacOSFrameProps) {
  return (
    <div className={`frame-macos ${className}`}>
      <div className="bg-[#1c1c1e] px-4 py-3 flex items-center gap-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex-1 bg-[#2c2c2e] rounded-md px-3 py-1 flex items-center gap-2 max-w-xs mx-auto">
          <div className="w-2 h-2 rounded-full bg-white/20 flex-shrink-0" />
          <span className="text-white/40 text-xs font-mono truncate">{url}</span>
        </div>
      </div>
      <div className="relative">{children}</div>
    </div>
  )
}

interface iPhoneFrameProps {
  children: React.ReactNode
  className?: string
}

export function iPhoneFrame({ children, className = '' }: iPhoneFrameProps) {
  return (
    <div className={`relative frame-iphone ${className}`} style={{ maxWidth: 280 }}>
      <div className="bg-[#0a0a0a] pt-12 pb-8 px-1 relative">
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full border border-white/10 flex items-center justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-white/20" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#333]" />
        </div>
        <div className="rounded-2xl overflow-hidden">{children}</div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-1 bg-white/20 rounded-full" />
      </div>
    </div>
  )
}
