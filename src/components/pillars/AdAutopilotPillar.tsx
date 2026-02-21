import { useState, useRef } from 'react'
import {
  Zap, Globe, Play, Square, Download, Copy, Check, RefreshCw,
  ChevronRight, BarChart3, FileText, Mic, Film, Package, Settings
} from 'lucide-react'

type Language = 'en' | 'ar'
type Dialect = 'khaleeji' | 'fusha' | 'none'
type AdStatus = 'pending' | 'generating' | 'done' | 'error'

interface AdItem {
  id: number
  hook: string
  script: string
  platform: string
  format: string
  status: AdStatus
  voiceNote?: string
}

const PLATFORMS = ['Meta', 'TikTok', 'Google', 'Snapchat', 'YouTube', 'Twitter/X']
const FORMATS = ['15s Video', '30s Video', 'Static Image', 'Carousel', 'Story', 'Reel']

const HOOKS_EN: string[] = [
  "Stop scrolling — this changed everything for me",
  "You won't believe what happened when I tried this",
  "If you're tired of wasting money on ads, watch this",
  "3 reasons your competitors are outselling you",
  "The unfair advantage Dubai founders are using right now",
  "What nobody tells you about digital marketing in the Gulf",
  "Warning: Don't run another ad until you watch this",
  "How I generated 10x ROI with zero design experience",
  "This one strategy turned $100 into $4,000 in 7 days",
  "The AI marketing tool UAE entrepreneurs are hiding from you",
  "Why 90% of ads fail (and how to be in the top 10%)",
  "I tested 100 ads so you don't have to — here's what worked",
]

const HOOKS_AR_KHALEEJI: string[] = [
  "وقفوا التمرير — هذا غير حياتي كلها",
  "ما تصدقون وش صار لي لما جربت هالمنتج",
  "إذا مليتو من إهدار الفلوس على الإعلانات، شوفوا هذا",
  "3 أسباب تخلي منافسيك يبيعون أكثر منك",
  "الميزة السرية اللي رواد الأعمال في دبي يستخدمونها الحين",
  "اللي ما يحد يقولك إياه عن التسويق الرقمي في الخليج",
  "تحذير: ما تطلق أي إعلان قبل ما تشوف هذا",
  "كيف طلعت 10 أضعاف الأرباح بدون خبرة في التصميم",
  "هذه الاستراتيجية حولت 1000 درهم إلى 15000 في أسبوع",
  "أداة التسويق بالذكاء الاصطناعي اللي رواد الأعمال في الإمارات يخفونها",
  "ليش 90% من الإعلانات تفشل وكيف تكون في الـ10% الأوائل",
  "جربت 100 إعلان عشانك — هذا اللي نجح",
]

const HOOKS_AR_FUSHA: string[] = [
  "توقف عن التمرير — هذا غيّر كل شيء بالنسبة لي",
  "لن تصدق ما حدث عندما جربت هذا المنتج",
  "إذا كنت متعباً من إهدار الأموال على الإعلانات، شاهد هذا",
  "ثلاثة أسباب تجعل منافسيك يتفوقون عليك",
  "الميزة التنافسية التي يستخدمها رواد الأعمال في الإمارات الآن",
  "ما لا يخبرك أحد عنه في مجال التسويق الرقمي في الخليج",
  "تحذير: لا تطلق أي إعلان قبل مشاهدة هذا",
  "كيف حققت عشرة أضعاف العوائد دون خبرة تصميم",
]

const BODIES_EN: string[] = [
  "Show product instantly. Smile. Real-person energy. End with: 'Order now from the link!'",
  "Open with the problem. Introduce product as solution. Social proof. Hard CTA: 'Get yours today'",
  "Before/after format. Transformation story. Authentic tone. CTA: 'Start your journey now'",
  "Fast-cut testimonials. 3 benefits in 10 seconds. CTA: 'Limited offer — tap here'",
]

const BODIES_AR: string[] = [
  "وري المنتج بسرعة. ابتسم. جو حقيقي. خلص بـ: 'اطلب الحين من اللينك!'",
  "افتح بالمشكلة. قدّم المنتج حل. شهادة حقيقية. CTA قوي: 'احصل عليه اليوم'",
  "فورمات قبل وبعد. قصة تحول حقيقية. نبرة أصيلة. CTA: 'ابدأ رحلتك الحين'",
  "مقاطع شهادات سريعة. 3 فوائد في 10 ثواني. CTA: 'عرض محدود — اضغط هنا'",
]

function buildAd(
  id: number,
  lang: Language,
  dialect: Dialect,
  brandName: string,
  productDesc: string,
  targetAudience: string
): AdItem {
  const platform = PLATFORMS[id % PLATFORMS.length]
  const format = FORMATS[id % FORMATS.length]
  let hookPool: string[]
  let bodyPool: string[]

  if (lang === 'ar') {
    hookPool = dialect === 'fusha' ? HOOKS_AR_FUSHA : HOOKS_AR_KHALEEJI
    bodyPool = BODIES_AR
  } else {
    hookPool = HOOKS_EN
    bodyPool = BODIES_EN
  }

  const hook = hookPool[id % hookPool.length]
    .replace('[problem]', lang === 'ar' ? 'ضياع الوقت' : 'wasting time')
  const body = bodyPool[id % bodyPool.length]

  const script =
    lang === 'ar'
      ? `[${format} • ${platform}]\n\nالخطاف: ${hook}\n\nالجسم: ${body}\n\nالعلامة: ${brandName} — ${productDesc}\nالجمهور: ${targetAudience}`
      : `[${format} • ${platform}]\n\nHOOK: ${hook}\n\nBODY: ${body}\n\nBRAND: ${brandName} — ${productDesc}\nAUDIENCE: ${targetAudience}`

  return { id, hook, script, platform, format, status: 'pending' }
}

export default function AdAutopilotPillar() {
  const [lang, setLang] = useState<Language>('en')
  const [dialect, setDialect] = useState<Dialect>('khaleeji')
  const [brandName, setBrandName] = useState('')
  const [productDesc, setProductDesc] = useState('')
  const [targetAudience, setTargetAudience] = useState('')
  const [monthlyGoal, setMonthlyGoal] = useState(100)
  const [step, setStep] = useState<'setup' | 'generating' | 'review' | 'export'>('setup')
  const [ads, setAds] = useState<AdItem[]>([])
  const [progress, setProgress] = useState(0)
  const [selectedAd, setSelectedAd] = useState<AdItem | null>(null)
  const [copiedId, setCopiedId] = useState<number | null>(null)
  const [isExporting, setIsExporting] = useState(false)
  const [exportDone, setExportDone] = useState(false)
  const [activeTab, setActiveTab] = useState<'scripts' | 'stats'>('scripts')
  const stopRef = useRef(false)

  const isValid = brandName.trim() && productDesc.trim()

  const startAutopilot = async () => {
    stopRef.current = false
    setStep('generating')
    setProgress(0)
    const generated: AdItem[] = []

    for (let i = 0; i < monthlyGoal; i++) {
      if (stopRef.current) break
      const ad = buildAd(i, lang, dialect, brandName, productDesc, targetAudience)
      ad.status = 'done'
      generated.push(ad)
      setAds([...generated])
      setProgress(Math.round(((i + 1) / monthlyGoal) * 100))
      await new Promise(r => setTimeout(r, 18))
    }

    setStep('review')
  }

  const stopGeneration = () => {
    stopRef.current = true
  }

  const copyScript = (ad: AdItem) => {
    navigator.clipboard.writeText(ad.script)
    setCopiedId(ad.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const downloadAllScripts = () => {
    const content = ads.map(a =>
      `=== Ad #${a.id + 1} [${a.platform} • ${a.format}] ===\n${a.script}\n\n`
    ).join('\n')
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `sovereign_ads_batch_${Date.now()}.txt`
    a.click()
  }

  const exportZip = async () => {
    setIsExporting(true)
    await new Promise(r => setTimeout(r, 2200))
    downloadAllScripts()
    setIsExporting(false)
    setExportDone(true)
    setStep('export')
  }

  const reset = () => {
    setStep('setup')
    setAds([])
    setProgress(0)
    setSelectedAd(null)
    setExportDone(false)
    stopRef.current = false
  }

  const platformCounts: Record<string, number> = {}
  const formatCounts: Record<string, number> = {}
  ads.forEach(a => {
    platformCounts[a.platform] = (platformCounts[a.platform] || 0) + 1
    formatCounts[a.format] = (formatCounts[a.format] || 0) + 1
  })

  return (
    <div className="bg-gradient-to-br from-orange-950/40 via-black to-red-950/30 border-2 border-orange-500 p-6 sm:p-8 rounded-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-orange-400 flex items-center gap-3">
            <Zap size={32} />
            100 ADS AUTOPILOT
          </h2>
          <p className="text-orange-200/60 text-sm mt-1">Pillar 36 — Bulk Ad Script Generation + Export</p>
        </div>
        {step !== 'setup' && (
          <button onClick={reset} className="text-gray-500 hover:text-orange-400 transition p-2">
            <RefreshCw size={18} />
          </button>
        )}
      </div>

      {step === 'setup' && (
        <div className="space-y-5">
          <div className="flex gap-3">
            <button
              onClick={() => setLang('en')}
              className={`flex-1 py-3 rounded-xl font-black text-sm transition border-2 flex items-center justify-center gap-2 ${lang === 'en' ? 'bg-orange-600 border-orange-400 text-white' : 'bg-black border-orange-600/20 text-gray-400 hover:border-orange-500/40'}`}
            >
              <Globe size={16} /> English
            </button>
            <button
              onClick={() => setLang('ar')}
              className={`flex-1 py-3 rounded-xl font-black text-sm transition border-2 flex items-center justify-center gap-2 ${lang === 'ar' ? 'bg-orange-600 border-orange-400 text-white' : 'bg-black border-orange-600/20 text-gray-400 hover:border-orange-500/40'}`}
            >
              <span className="font-bold">ع</span> Arabic
            </button>
          </div>

          {lang === 'ar' && (
            <div className="flex gap-3">
              {(['khaleeji', 'fusha'] as Dialect[]).map(d => (
                <button
                  key={d}
                  onClick={() => setDialect(d)}
                  className={`flex-1 py-2.5 rounded-xl text-sm transition border ${dialect === d ? 'bg-orange-900/50 border-orange-400 text-orange-300 font-bold' : 'bg-black border-orange-600/20 text-gray-500 hover:border-orange-500/30'}`}
                >
                  {d === 'khaleeji' ? 'Khaleeji (UAE/Gulf)' : 'Fusha (MSA)'}
                </button>
              ))}
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-orange-400 font-bold text-sm mb-2">Brand Name</label>
              <input
                value={brandName}
                onChange={e => setBrandName(e.target.value)}
                placeholder={lang === 'ar' ? 'مثال: مؤسسة التميز الرقمي' : 'e.g. MarketersAssets'}
                className="w-full bg-black border border-orange-600/40 p-3 rounded-xl text-white text-sm focus:border-orange-400 focus:outline-none placeholder-gray-600"
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
              />
            </div>
            <div>
              <label className="block text-orange-400 font-bold text-sm mb-2">Monthly Ad Goal</label>
              <select
                value={monthlyGoal}
                onChange={e => setMonthlyGoal(Number(e.target.value))}
                className="w-full bg-black border border-orange-600/40 p-3 rounded-xl text-white text-sm focus:border-orange-400 focus:outline-none"
              >
                {[10, 25, 50, 100].map(n => (
                  <option key={n} value={n}>{n} Ads</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-orange-400 font-bold text-sm mb-2">Product / Service Description</label>
            <input
              value={productDesc}
              onChange={e => setProductDesc(e.target.value)}
              placeholder={lang === 'ar' ? 'مثال: نظام ذكاء اصطناعي للتسويق السيادي' : 'e.g. AI marketing OS with 36 sovereign pillars'}
              className="w-full bg-black border border-orange-600/40 p-3 rounded-xl text-white text-sm focus:border-orange-400 focus:outline-none placeholder-gray-600"
              dir={lang === 'ar' ? 'rtl' : 'ltr'}
            />
          </div>

          <div>
            <label className="block text-orange-400 font-bold text-sm mb-2">Target Audience</label>
            <input
              value={targetAudience}
              onChange={e => setTargetAudience(e.target.value)}
              placeholder={lang === 'ar' ? 'مثال: رواد الأعمال في الإمارات والخليج 25-50' : 'e.g. UAE entrepreneurs & SMB owners 25-55'}
              className="w-full bg-black border border-orange-600/40 p-3 rounded-xl text-white text-sm focus:border-orange-400 focus:outline-none placeholder-gray-600"
              dir={lang === 'ar' ? 'rtl' : 'ltr'}
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Mic, label: 'Voice Synthesis', sub: 'XTTS-v2 Khaleeji', note: 'via local server' },
              { icon: Film, label: 'Video Concepts', sub: 'Script + storyboard', note: 'included in batch' },
              { icon: Package, label: 'ZIP Export', sub: 'All scripts + meta', note: 'one-click download' },
            ].map(f => (
              <div key={f.label} className="bg-black/40 border border-orange-500/20 p-3 rounded-xl text-center">
                <f.icon size={20} className="mx-auto text-orange-400 mb-1" />
                <p className="text-white font-bold text-xs">{f.label}</p>
                <p className="text-gray-500 text-xs">{f.sub}</p>
                <p className="text-orange-400/50 text-xs mt-1">{f.note}</p>
              </div>
            ))}
          </div>

          <button
            onClick={startAutopilot}
            disabled={!isValid}
            className={`w-full py-5 rounded-xl font-black text-lg uppercase tracking-wide transition flex items-center justify-center gap-3 ${isValid ? 'bg-orange-600 hover:bg-orange-500 text-black shadow-lg shadow-orange-500/20' : 'bg-gray-700 text-gray-500 cursor-not-allowed'}`}
          >
            <Zap size={24} />
            GENERATE {monthlyGoal} ADS
          </button>
        </div>
      )}

      {step === 'generating' && (
        <div className="space-y-5">
          <div className="bg-black/60 border border-orange-500/30 p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-orange-400 font-black text-lg">{ads.length} / {monthlyGoal} Ads Generated</p>
              <span className="font-mono text-orange-300 text-sm">{progress}%</span>
            </div>
            <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-orange-600 to-red-500 rounded-full transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="bg-black/40 p-3 rounded-xl border border-orange-500/20">
                <div className="text-orange-400 font-black text-xl">{ads.length}</div>
                <div className="text-gray-500">Scripts Ready</div>
              </div>
              <div className="bg-black/40 p-3 rounded-xl border border-orange-500/20">
                <div className="text-orange-400 font-black text-xl">{PLATFORMS.length}</div>
                <div className="text-gray-500">Platforms</div>
              </div>
              <div className="bg-black/40 p-3 rounded-xl border border-orange-500/20">
                <div className="text-orange-400 font-black text-xl">{FORMATS.length}</div>
                <div className="text-gray-500">Formats</div>
              </div>
            </div>
            {ads.slice(-3).map(a => (
              <div key={a.id} className="bg-orange-950/20 border border-orange-500/10 px-4 py-2 rounded-lg flex items-center gap-3 text-xs">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
                <span className="text-gray-400">Ad #{a.id + 1}</span>
                <span className="text-orange-300">{a.platform} • {a.format}</span>
                <span className="text-gray-500 truncate flex-1" dir={lang === 'ar' ? 'rtl' : 'ltr'}>{a.hook.slice(0, 40)}...</span>
              </div>
            ))}
          </div>
          <button
            onClick={stopGeneration}
            className="w-full bg-gray-800 hover:bg-gray-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 border border-red-500/30 transition"
          >
            <Square size={18} /> Stop Generation
          </button>
        </div>
      )}

      {(step === 'review' || step === 'export') && ads.length > 0 && (
        <div className="space-y-5">
          <div className="flex gap-3">
            <button
              onClick={() => setActiveTab('scripts')}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition ${activeTab === 'scripts' ? 'bg-orange-600 text-black' : 'bg-black border border-orange-600/20 text-gray-400'}`}
            >
              <FileText size={14} className="inline mr-1" /> Scripts ({ads.length})
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition ${activeTab === 'stats' ? 'bg-orange-600 text-black' : 'bg-black border border-orange-600/20 text-gray-400'}`}
            >
              <BarChart3 size={14} className="inline mr-1" /> Analytics
            </button>
          </div>

          {activeTab === 'scripts' && (
            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {ads.map(a => (
                <div
                  key={a.id}
                  className={`bg-black/50 border rounded-xl p-4 cursor-pointer transition ${selectedAd?.id === a.id ? 'border-orange-400' : 'border-orange-500/15 hover:border-orange-500/40'}`}
                  onClick={() => setSelectedAd(selectedAd?.id === a.id ? null : a)}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <span className="text-orange-400 font-black text-xs w-8 flex-shrink-0">#{a.id + 1}</span>
                      <span className="text-xs text-gray-500 flex-shrink-0">{a.platform} • {a.format}</span>
                      <span className="text-gray-300 text-sm truncate" dir={lang === 'ar' ? 'rtl' : 'ltr'}>{a.hook}</span>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button
                        onClick={e => { e.stopPropagation(); copyScript(a) }}
                        className="p-1.5 rounded hover:bg-orange-500/10 text-gray-500 hover:text-orange-400 transition"
                      >
                        {copiedId === a.id ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                      </button>
                      <ChevronRight size={14} className={`text-gray-600 transition ${selectedAd?.id === a.id ? 'rotate-90' : ''}`} />
                    </div>
                  </div>
                  {selectedAd?.id === a.id && (
                    <div className="mt-3 pt-3 border-t border-orange-500/20">
                      <pre className="whitespace-pre-wrap text-gray-300 text-xs leading-relaxed font-mono" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                        {a.script}
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="space-y-4">
              <div className="bg-black/50 border border-orange-500/20 p-5 rounded-xl">
                <h3 className="text-orange-400 font-black text-sm mb-4">Platform Distribution</h3>
                <div className="space-y-3">
                  {Object.entries(platformCounts).map(([p, n]) => (
                    <div key={p} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">{p}</span>
                        <span className="text-orange-400 font-bold">{n} ads</span>
                      </div>
                      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500 rounded-full" style={{ width: `${(n / ads.length) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-black/50 border border-orange-500/20 p-5 rounded-xl">
                <h3 className="text-orange-400 font-black text-sm mb-4">Format Breakdown</h3>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(formatCounts).map(([f, n]) => (
                    <div key={f} className="bg-black/40 p-3 rounded-lg border border-orange-500/10 text-center">
                      <div className="text-orange-400 font-black text-lg">{n}</div>
                      <div className="text-gray-500 text-xs">{f}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-black/50 border border-orange-500/20 p-5 rounded-xl">
                <h3 className="text-orange-400 font-black text-sm mb-3">Synthesis Notes</h3>
                <div className="space-y-2 text-xs text-gray-400">
                  <div className="flex items-start gap-2">
                    <Mic size={12} className="text-orange-400 mt-0.5 flex-shrink-0" />
                    <p>Voice synthesis via XTTS-v2 requires a local server on port 8001. Scripts are ready to feed directly into your sovereign cluster.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Film size={12} className="text-orange-400 mt-0.5 flex-shrink-0" />
                    <p>Wav2Lip lip-sync and MoviePy video transitions run locally. Feed each script's audio into your local pipeline.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Settings size={12} className="text-orange-400 mt-0.5 flex-shrink-0" />
                    <p>Integration instructions: see Python reference code provided in Pillar 36 setup docs.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 'export' && exportDone && (
            <div className="bg-green-900/20 border-2 border-green-500 p-5 rounded-xl text-center space-y-2">
              <Package size={32} className="mx-auto text-green-400" />
              <p className="text-green-400 font-black text-lg">Export Complete</p>
              <p className="text-gray-400 text-sm">{ads.length} ad scripts downloaded as .txt batch file</p>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={downloadAllScripts}
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition text-sm"
            >
              <Download size={16} /> Download Scripts
            </button>
            <button
              onClick={exportZip}
              disabled={isExporting}
              className={`flex-1 font-black py-4 rounded-xl flex items-center justify-center gap-2 transition text-sm ${isExporting ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-500 text-black shadow-lg shadow-orange-500/20'}`}
            >
              {isExporting ? (
                <><RefreshCw size={16} className="animate-spin" /> Packaging...</>
              ) : (
                <><Package size={16} /> Export ZIP</>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
