import { useState, useRef, useCallback } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useNavigate, Link } from 'react-router-dom'
import { Search, Zap, Radio, Shield, ChevronRight, Globe } from 'lucide-react'
import Footer from '../components/Footer'
import Logo from '../components/Logo'
import ClawAssistant from '../components/ClawAssistant'
import PayPalButton from '../components/PayPalButton'
import { useLanguage } from '../context/LanguageContext'

function CardButton({ href, children, color = 'gold' }: { href: string; children: React.ReactNode; color?: 'gold' | 'red' }) {
  const borderClass = color === 'red'
    ? 'border-red-500/50 text-red-400 hover:border-red-500'
    : 'border-gold-500/50 text-gold-400 hover:border-gold-500'
  return (
    <a
      href={href}
      className={`block w-full py-3 px-6 rounded-lg bg-black border ${borderClass} font-bold text-center text-sm hover:bg-black/80 transition tracking-wide`}
    >
      {children}
    </a>
  )
}

function InstitutionalDirective({ isArabic }: { isArabic: boolean }) {
  const btnRef = useRef<HTMLAnchorElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const btn = btnRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) * 0.18
    const dy = (e.clientY - cy) * 0.18
    btn.style.transform = `translate(${dx}px, ${dy}px)`
  }, [])

  const handleMouseLeave = useCallback(() => {
    const btn = btnRef.current
    if (!btn) return
    btn.style.transform = 'translate(0px, 0px)'
  }, [])

  return (
    <div
      className="relative py-32 sm:py-40 mb-4"
      style={{ background: '#0a0a0a' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B8860B]/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#B8860B]/30 to-transparent" />
      </div>

      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <div
          className="relative rounded-2xl p-10 sm:p-16 backdrop-blur-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(18,16,12,0.98) 0%, rgba(10,10,10,0.99) 100%)',
            boxShadow: '0 0 0 1px rgba(184,134,11,0.25), 0 40px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(184,134,11,0.08)',
            animation: 'borderPulse 4s ease-in-out infinite',
          }}
        >
          <style>{`
            @keyframes borderPulse {
              0%, 100% { box-shadow: 0 0 0 1px rgba(184,134,11,0.25), 0 40px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(184,134,11,0.08); }
              50% { box-shadow: 0 0 0 1px rgba(184,134,11,0.55), 0 40px 80px rgba(0,0,0,0.7), 0 0 40px rgba(184,134,11,0.06), inset 0 1px 0 rgba(184,134,11,0.12); }
            }
            .institutional-btn {
              transition: transform 0.25s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.25s ease, background 0.25s ease;
            }
            .institutional-btn:hover {
              box-shadow: 0 8px 32px rgba(184,134,11,0.18), 0 2px 8px rgba(184,134,11,0.10);
            }
          `}</style>

          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-px flex-1" style={{ background: 'linear-gradient(to right, transparent, rgba(184,134,11,0.4))' }} />
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full" style={{ background: 'rgba(184,134,11,0.06)', border: '1px solid rgba(184,134,11,0.2)' }}>
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#B8860B' }} />
              <span className="text-xs font-bold tracking-[0.3em] uppercase" style={{ color: '#B8860B', fontFamily: 'sans-serif' }}>
                By Invitation Only &bull; Year of the Family 2026
              </span>
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#B8860B' }} />
            </div>
            <div className="h-px flex-1" style={{ background: 'linear-gradient(to left, transparent, rgba(184,134,11,0.4))' }} />
          </div>

          {isArabic ? (
            <>
              <h4
                className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-center leading-tight"
                style={{
                  fontFamily: '"Tajawal", sans-serif',
                  letterSpacing: '0.05em',
                  color: '#e8d5a3',
                  textShadow: '0 2px 24px rgba(184,134,11,0.10)',
                }}
              >
                التوافق المؤسسي
                <br />
                <span style={{ color: '#B8860B', fontSize: '0.72em' }}>للبيوت المرموقة في المنطقة</span>
              </h4>

              <div className="w-16 h-px mx-auto mb-8" style={{ background: 'linear-gradient(to right, transparent, #B8860B, transparent)' }} />

              <p
                className="text-center max-w-xl mx-auto mb-4 leading-relaxed text-base sm:text-lg"
                style={{ color: '#c8bfa8', fontFamily: '"Tajawal", sans-serif', fontStyle: 'normal' }}
              >
                للمؤسسات العائلية والعائلات المرموقة في الإمارات، نقدم بنية تحتية للحوكمة الذكية الخاصة. ملكية كاملة للكود المصدري، نشر خاص، لا تبعية لمنصات أجنبية. مصممة لحفظ البيانات عبر الأجيال والسيادة الرقمية الإقليمية. الوصول حصرياً بمراجعة المهندس المعماري.
              </p>
              <p className="text-center max-w-lg mx-auto mb-12 text-sm tracking-widest uppercase font-semibold" style={{ color: 'rgba(184,134,11,0.5)', fontFamily: '"Tajawal", sans-serif' }}>
                الوصول مقتصر على الشركاء المؤسسيين عبر مراجعة المهندس الخاص.
              </p>

              <div className="flex justify-center">
                <a
                  ref={btnRef}
                  href="/alignment-review-ar"
                  className="institutional-btn inline-flex items-center gap-3 font-bold text-sm tracking-[0.1em] px-10 py-4 rounded-sm"
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(184,134,11,0.5)',
                    color: '#B8860B',
                    fontFamily: '"Tajawal", sans-serif',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(184,134,11,0.08)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(184,134,11,0.8)'
                    ;(e.currentTarget as HTMLElement).style.color = '#d4a832'
                  }}
                  onMouseOut={e => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(184,134,11,0.5)'
                    ;(e.currentTarget as HTMLElement).style.color = '#B8860B'
                  }}
                >
                  <Shield size={15} />
                  طلب مراجعة التوافق الخاص
                </a>
              </div>

              <p className="text-center mt-8 text-sm font-bold" style={{ color: 'rgba(184,134,11,0.6)', fontFamily: '"Tajawal", sans-serif' }}>
                تفعيل واحد. بيت واحد. إلى الأبد. 🦌🇦🇪
              </p>
            </>
          ) : (
            <>
              <h4
                className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-center leading-tight"
                style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  letterSpacing: '0.2em',
                  color: '#e8d5a3',
                  textShadow: '0 2px 24px rgba(184,134,11,0.10)',
                }}
              >
                AN INSTITUTIONAL DIRECTIVE<br />
                <span style={{ color: '#B8860B', fontSize: '0.72em', letterSpacing: '0.25em' }}>FOR THE REGION'S DISTINGUISHED HOUSES</span>
              </h4>

              <div className="w-16 h-px mx-auto mb-8" style={{ background: 'linear-gradient(to right, transparent, #B8860B, transparent)' }} />

              <p className="text-center max-w-xl mx-auto mb-4 leading-relaxed text-base sm:text-lg" style={{ color: '#c8bfa8', fontFamily: '"Playfair Display", Georgia, serif', fontStyle: 'italic' }}>
                The Al Maha Engine is a foundational asset for Houses seeking absolute digital sovereignty. For those who manage legacy across generations, we offer total white-label exclusivity and regional territory rights.
              </p>
              <p className="text-center max-w-lg mx-auto mb-12 text-sm tracking-widest uppercase font-semibold" style={{ color: 'rgba(184,134,11,0.5)' }}>
                Access is restricted to Institutional Partners via private Architect Review.
              </p>

              <div className="flex justify-center">
                <a
                  ref={btnRef}
                  href="mailto:architect@marketersassets.com"
                  className="institutional-btn inline-flex items-center gap-3 font-bold text-sm tracking-[0.18em] uppercase px-10 py-4 rounded-sm"
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(184,134,11,0.5)',
                    color: '#B8860B',
                    letterSpacing: '0.18em',
                    fontFamily: 'sans-serif',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(184,134,11,0.08)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(184,134,11,0.8)'
                    ;(e.currentTarget as HTMLElement).style.color = '#d4a832'
                  }}
                  onMouseOut={e => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(184,134,11,0.5)'
                    ;(e.currentTarget as HTMLElement).style.color = '#B8860B'
                  }}
                >
                  <Shield size={15} />
                  Request Private Alignment Review
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { lang, setLang, isArabic } = useLanguage()

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) throw error
        navigate('/dashboard')
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        navigate('/dashboard')
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900/20 to-red-900/20">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-gold-500 text-black px-4 sm:px-6 py-2 text-xs sm:text-sm font-bold tracking-wider animate-pulse max-w-[90vw] text-center z-10">
        {isArabic
          ? 'تنبيه: للمسوقين وأصحاب الوكالات الذين يرفضون استئجار أعمالهم'
          : 'Attention: Affiliates, Media Buyers & Agency Owners Tired of Renting Their Business'}
      </div>

      <nav className="pt-20 pb-8 px-4 sm:px-8 border-b border-gold-500/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Logo size="lg" />
          <button
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gold-500/40 text-gold-400 text-sm font-bold hover:border-gold-500 hover:text-gold-300 transition"
            style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}
          >
            <Globe size={15} />
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-20 text-center" dir={isArabic ? 'rtl' : 'ltr'}>
        <div className="inline-block bg-gray-800/50 border border-gold-500/50 px-6 py-2 mb-8 text-gold-400 text-sm font-bold tracking-wider">
          {isArabic ? 'نظام تسويق الذكاء الاصطناعي السيادي' : 'SOVEREIGN AI MARKETING OS'}
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-7xl font-black text-white mb-6 leading-tight" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
          {isArabic ? 'منصة واحدة. كل الأدوات.' : 'One Platform. Every Tool.'}
          <span className="block mt-4 text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-gold-500 to-yellow-400">
            {isArabic ? 'حزم التطبيقات في جميع الخطط.' : 'App Bundles on All Plans.'}
          </span>
        </h2>

        <p className="text-lg sm:text-xl text-white mb-6 max-w-4xl mx-auto leading-relaxed" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
          {isArabic ? (
            <>لماذا تدفع رسوم 6–10 اشتراكات منفصلة كل شهر بينما يمكنك دمج كل شيء في نظام تسويق ذكاء اصطناعي سيادي واحد؟<br /><br />أنت الآن تنزف 500–1,500 دولار أو أكثر شهرياً على أدوات مجزأة للنصوص والإبداعيات والصوت والفيديو وإدارة العملاء والإعلانات وغيرها.<br /><br />انتقل إلى الملكية: 34 وحدة، توليد غير محدود، كود مصدري كامل + سند ملكية. ألغِ الاشتراكات. احتفظ بالقوة. أعد توجيه المدخرات للتوسع.<br /><br />تفعيل واحد. بيت واحد. إلى الأبد.</>
          ) : (
            <>
              Why pay for 6–10 separate subscriptions every month when you can consolidate into one sovereign AI Marketing OS?
              <br /><br />
              You're currently bleeding $500–$1,500+/month on fragmented tools for copy, creatives, voice, video, CRM, ads, and more.
              <br /><br />
              Switch to ownership: 34 modules, unlimited generations, full source code + deed. Cancel the stack. Keep the power. Redirect the savings to scale.
              <br /><br />
              One activation. One house. Forever.
            </>
          )}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto mb-6">
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">{isArabic ? 'الإعلانات التلقائية' : 'Ad Autopilot'}</div>
            <div className="text-white text-xs text-gray-300">{isArabic ? '100 إعلان بنقرة — 6 منصات' : '100 ads in one click — 6 platforms'}</div>
          </div>
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">{isArabic ? 'صياغة الصوت' : 'Voice Forge'}</div>
            <div className="text-white text-xs text-gray-300">{isArabic ? 'تحويل نص + استنساخ الصوت' : 'TTS + voice cloning, 10+ languages'}</div>
          </div>
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">{isArabic ? 'محرر الفيديو' : 'Video Editor'}</div>
            <div className="text-white text-xs text-gray-300">{isArabic ? 'ترجمة تلقائية، قص، موسيقى' : 'Auto captions, trim, music & export'}</div>
          </div>
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">{isArabic ? 'صياغة الصور' : 'Image Forge'}</div>
            <div className="text-white text-xs text-gray-300">{isArabic ? 'إبداعيات Flux.1، 6 إعدادات' : 'Flux.1 ad creatives, 6 presets'}</div>
          </div>
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">{isArabic ? 'إدارة العملاء' : 'Sovereign CRM'}</div>
            <div className="text-white text-xs text-gray-300">{isArabic ? 'خط الأنابيب، العملاء المحتملون' : 'Pipeline, leads, WhatsApp & email'}</div>
          </div>
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">{isArabic ? 'منصة الإطلاق' : 'Ad Launch Pad'}</div>
            <div className="text-white text-xs text-gray-300">{isArabic ? 'بريف حملات Meta, Google, TikTok' : 'Meta, Google, TikTok campaign briefs'}</div>
          </div>
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">{isArabic ? 'الذكاء الصوتي العربي' : 'Arabic Vocal AI'}</div>
            <div className="text-white text-xs text-gray-300">{isArabic ? '4 لهجات خليجية، تحليل النبرة' : '4 Gulf dialects, pitch & tone analysis'}</div>
          </div>
          <div className="bg-black/60 border border-gold-500/40 px-4 py-3 rounded-lg text-center">
            <div className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1">{isArabic ? 'خزينة الأصول' : 'Asset Vault'}</div>
            <div className="text-white text-xs text-gray-300">{isArabic ? 'تصدير الكود + سند الملكية' : 'Source code export + ownership deed'}</div>
          </div>
        </div>

        <p className="text-base text-gray-300 mb-2 max-w-2xl mx-auto" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
          {isArabic
            ? 'صدّر الكود المصدري الكامل مع سند الملكية القانوني. انشر في أي مكان. امتلكه إلى الأبد. لا رسوم متكررة.'
            : 'Export complete source code with legal ownership deed. Deploy anywhere. Own it forever. No recurring fees.'}
        </p>
        <p className="text-sm text-gold-500/70 mb-8 max-w-2xl mx-auto italic" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
          {isArabic
            ? 'تمويل الدفعة الشهرية الحالية هو ما يصنع الملكية الدائمة التي تنهي الاشتراكات إلى الأبد.'
            : 'Your current monthly bleed funds the one-time ownership that ends the subscriptions forever.'}
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="bg-black/50 border border-gold-500/30 px-6 py-3 rounded-lg">
            <div className="text-gold-500 font-black text-2xl">34</div>
            <div className="text-gray-400 text-sm">{isArabic ? 'وحدة ذكاء اصطناعي' : 'AI Modules'}</div>
          </div>
          <div className="bg-black/50 border border-gold-500/30 px-6 py-3 rounded-lg">
            <div className="text-gold-500 font-black text-2xl">7</div>
            <div className="text-gray-400 text-sm">{isArabic ? 'ركائز أساسية' : 'Core Pillars'}</div>
          </div>
          <div className="bg-black/50 border border-gold-500/30 px-6 py-3 rounded-lg">
            <div className="text-gold-500 font-black text-2xl">6+</div>
            <div className="text-gray-400 text-sm">{isArabic ? 'منصات إعلانية' : 'Ad Platforms'}</div>
          </div>
          <div className="bg-black/50 border border-gold-500/30 px-6 py-3 rounded-lg">
            <div className="text-gold-500 font-black text-2xl">∞</div>
            <div className="text-gray-400 text-sm">{isArabic ? 'توليد غير محدود' : 'Generations'}</div>
          </div>
        </div>

        <div className="max-w-md mx-auto bg-black/50 border border-gold-500 p-8 rounded-xl backdrop-blur">
          <h3 className="text-gold-500 text-2xl font-bold mb-6" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isSignUp
              ? (isArabic ? 'احصل على البيان السيادي (مجاناً)' : 'GET THE SOVEREIGN MANIFESTO (FREE)')
              : (isArabic ? 'تسجيل الدخول' : 'OPERATOR LOGIN')}
          </h3>

          <form onSubmit={handleAuth} className="space-y-4">
            <input
              type="email"
              placeholder={isArabic ? 'البريد الإلكتروني' : 'Email'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/70 border border-gray-600/30 text-white px-4 py-3 rounded focus:outline-none focus:border-gold-500 transition"
              required
            />
            <input
              type="password"
              placeholder={isArabic ? 'كلمة المرور' : 'Password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/70 border border-gray-600/30 text-white px-4 py-3 rounded focus:outline-none focus:border-gold-500 transition"
              required
            />

            {error && (
              <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-2 rounded text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-bold py-4 rounded-xl uppercase tracking-wider transition disabled:opacity-50 flex items-center justify-center gap-2"
              style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}
            >
              {loading ? (isArabic ? 'جارٍ المعالجة...' : 'Processing...') : (isSignUp ? (
                <>{isArabic ? 'إطلاق نظام التسويق' : 'Launch My Marketing OS'} <ChevronRight size={20} /></>
              ) : (
                <>{isArabic ? 'الدخول إلى مركز القيادة' : 'Enter Command Center'} <ChevronRight size={20} /></>
              ))}
            </button>
          </form>

          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="mt-4 text-gold-500 hover:text-gold-400 text-sm underline"
            style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}
          >
            {isSignUp
              ? (isArabic ? 'لديك حساب؟ سجّل الدخول' : 'Already have an account? Sign In')
              : (isArabic ? 'ليس لديك حساب؟ أنشئ واحداً' : "Don't have an account? Sign Up")}
          </button>

          {isSignUp && (
            <p className="mt-6 text-gray-500 text-xs" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'رد بـ "تم" على أول بريد → افتح الوحدة الإضافية' : 'Reply "Got it" to first email → unlock bonus module'}
            </p>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-20 bg-black/30" dir={isArabic ? 'rtl' : 'ltr'}>
        <h3 className="text-center text-2xl sm:text-4xl font-black text-white mb-4" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
          {isArabic ? 'داخل المنصة: 6 ركائز لهيمنة التسويق' : 'Inside The Platform: 6 Pillars of Marketing Dominance'}
        </h3>
        <p className="text-center text-white mb-8 sm:mb-12 max-w-2xl mx-auto text-sm sm:text-base" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
          {isArabic ? 'لقطات حقيقية من منصتنا الفعلية. هذا البرنامج حقق هذه النتائج لوكالتنا.' : 'Real screenshots from our actual platform. This software generated these results for our agency.'}
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-6 rounded-xl hover:border-gold-400 transition">
            <Search className="text-gold-500 mb-4" size={40} />
            <h4 className="text-xl font-bold text-white mb-2" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'الذكاء' : 'Intelligence'}
            </h4>
            <p className="text-gray-300 text-sm mb-3" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'أدوات أبحاث السوق وتحليل الاتجاهات التنبؤية وتحسين محركات البحث لمساعدتك في تحديد استراتيجيات التسويق الرابحة.'
                : 'Market research tools, predictive trend analysis, and SEO optimization to help you identify winning marketing strategies.'}
            </p>
            <div className="text-gold-400 text-xs font-bold">8 MODULES</div>
          </div>

          <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-6 rounded-xl hover:border-gold-400 transition">
            <Zap className="text-gold-500 mb-4" size={40} />
            <h4 className="text-xl font-bold text-white mb-2" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'الإنتاج' : 'Fabrication'}
            </h4>
            <p className="text-gray-300 text-sm mb-3" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'محرك إنشاء محتوى غير محدود ينتج تنويعات متعددة من الإعلانات والصفحات المقصودة ومواد التسويق بدون تكاليف إضافية.'
                : 'Unlimited content creation engine that produces multiple variations of ads, landing pages, and marketing materials with no additional costs.'}
            </p>
            <div className="text-gold-400 text-xs font-bold">12 MODULES</div>
          </div>

          <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-6 rounded-xl hover:border-gold-400 transition">
            <Radio className="text-gold-500 mb-4" size={40} />
            <h4 className="text-xl font-bold text-white mb-2" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'التوزيع' : 'Distribution'}
            </h4>
            <p className="text-gray-300 text-sm mb-3" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'أتمتة تسويقية متعددة القنوات لنشر حملاتك عبر البريد الإلكتروني ووسائل التواصل الاجتماعي ومنصات الإعلانات دفعة واحدة.'
                : 'Multi-channel marketing automation to deploy your campaigns across email, social media, and advertising platforms all at once.'}
            </p>
            <div className="text-gold-400 text-xs font-bold">8 MODULES</div>
          </div>

          <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-6 rounded-xl hover:border-gold-400 transition animate-pulse">
            <Shield className="text-gold-500 mb-4" size={40} />
            <h4 className="text-xl font-bold text-white mb-2" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'الحصن' : 'Fortress'}
            </h4>
            <p className="text-gray-300 text-sm mb-3" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'نظام ملكية كامل يتيح لك تصدير منصتك بالكامل مع الكود المصدري الكامل والوثائق القانونية المثبتة للملكية.'
                : 'Complete ownership system that lets you export your entire platform with full source code and legal documentation proving ownership.'}
            </p>
            <div className="text-gold-400 text-xs font-bold">4 MODULES</div>
          </div>

          <div className="bg-gradient-to-br from-red-900/30 to-black border-2 border-red-500 p-6 rounded-xl hover:border-red-400 transition">
            <Zap className="text-red-500 mb-4" size={40} />
            <h4 className="text-xl font-bold text-white mb-2" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'الذكاء الاصطناعي غير المقيد' : 'Uncensored AI'}
            </h4>
            <p className="text-gray-300 text-sm mb-3" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'محرك استجابة مباشرة غير مقيد. نصوص تحويل عالية الأداء بدون قيود أمان. مبني للمسوقين المحترفين الذين يريدون نتائج، لا قيوداً.'
                : 'Unrestricted direct-response engine. High-conversion copy without safety throttles. Built for performance marketers who want results, not restrictions.'}
            </p>
            <p className="text-red-400 text-xs font-bold mb-2" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'تحكم كامل للمشغل.' : 'Full operator control.'}
            </p>
            <div className="text-red-400 text-xs font-bold">5 MODULES</div>
          </div>

          <div className="bg-gradient-to-br from-gray-900/50 to-black border-2 border-gray-600 p-6 rounded-xl hover:border-gray-500 transition">
            <Radio className="text-gray-400 mb-4" size={40} />
            <h4 className="text-xl font-bold text-white mb-2" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'صياغة التفاعل' : 'Reaction Forge'}
            </h4>
            <p className="text-gray-300 text-sm mb-3" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'منشئ فيديو تفاعلي بدقة عالية مع تراكب PiP. سجّل التفاعلات الحية وعدّلها في المتصفح وصدّر ملفات MP4 مع سند الملكية.'
                : 'HD reaction video creator with PiP overlay. Record live reactions to any media, edit in-browser, and export sovereign MP4 files with ownership deed.'}
            </p>
            <div className="text-gray-400 text-xs font-bold">4 MODULES</div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-gold-900/30 border border-gold-500 px-6 py-3 rounded-lg">
            <p className="text-gold-500 font-bold" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'مبني للمسوقين والوكالات ومشتري الإعلانات الذين سئموا من دفع 10 أدوات مختلفة. منصة واحدة. كل ما تحتاجه. بجزء من التكلفة.'
                : 'Built for marketers, agencies, and media buyers who are tired of paying for 10 different tools. One platform. Everything you need. A fraction of the cost.'}
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-20" dir={isArabic ? 'rtl' : 'ltr'}>
        <h3 className="text-center text-2xl sm:text-4xl font-black text-gold-500 mb-4" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
          {isArabic ? 'اختر خطتك السيادية' : 'Choose Your Sovereign Plan'}
        </h3>

        <p className="text-center text-gold-400/70 text-sm mb-4 max-w-2xl mx-auto" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
          {isArabic
            ? 'الخطط المتكررة: وصول شهري، إلغاء في أي وقت، توليد غير محدود على جميع 34 وحدة.'
            : 'Recurring plans: monthly access, cancel anytime, unlimited generations on all 34 modules.'}
        </p>

        <p className="text-center text-white mb-8 sm:mb-12 max-w-2xl mx-auto text-sm sm:text-base" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
          {isArabic
            ? 'جميع الخطط تشمل توليداً غير محدود عبر جميع وحدات الذكاء الاصطناعي الـ 34، والوصول الكامل للوحة التحكم، والدعم الأولوي'
            : 'All plans include unlimited generations across all 34 AI modules, full dashboard access, and priority support'}
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="bg-black/50 border border-gold-500/30 p-6 rounded-xl hover:border-gold-500 transition flex flex-col">
            <div className="text-gold-400 text-sm font-bold mb-2 tracking-widest uppercase" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'المبتدئ' : 'Starter'}
            </div>
            <div className="text-3xl font-black text-white mb-1">$120</div>
            <div className="text-gray-500 text-sm mb-1">{isArabic ? 'دولار / شهرياً' : 'USD / month'}</div>
            <p className="text-gray-400 text-xs mb-4" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'محرك الإبداع للمعماريين المستقلين.' : 'The Creative Engine for solo architects.'}
            </p>
            <ul className="space-y-2 text-xs text-gray-300 mb-6 flex-1" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'مولد صور بذكاء اصطناعي (فائق الدقة)' : 'AI Image Generator (Ultra-HD)'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'منشئ فيديو بذكاء اصطناعي' : 'AI Video Creator (Sovereign Engine)'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'كاتب نصوص بذكاء اصطناعي' : 'AI Script Writer (Conversion-Optimized)'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'بروتوكولات غير محدودة' : 'Unlimited Ghost Protocols'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'دعم قياسي' : 'Standard Support'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'مقعد مستخدم واحد' : '1 User Seat'}</li>
            </ul>
            <div className="mt-auto space-y-2">
              <PayPalButton planId="starter" label="Get Started — $120/mo" />
              <CardButton href="mailto:info@marketersassets.com?subject=Starter Plan - Card Payment">
                {isArabic ? 'الدفع ببطاقة' : 'Pay by Card'}
              </CardButton>
            </div>
          </div>

          <div className="bg-black/50 border border-gold-500/30 p-6 rounded-xl hover:border-gold-500 transition flex flex-col relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-black tracking-widest whitespace-nowrap">
              {isArabic ? 'أفضل قيمة' : 'VALUE KING'}
            </div>
            <div className="text-gold-400 text-sm font-bold mb-2 tracking-widest uppercase" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'الاحترافي' : 'Pro'}
            </div>
            <div className="text-3xl font-black text-white mb-1">$179</div>
            <div className="text-gray-500 text-sm mb-1">{isArabic ? 'دولار / شهرياً' : 'USD / month'}</div>
            <p className="text-gray-400 text-xs mb-4" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'الحزمة الإبداعية الكاملة مع تكامل CRM.' : 'Full creative suite with on-site CRM integration.'}
            </p>
            <ul className="space-y-2 text-xs text-gray-300 mb-6 flex-1" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'كل شيء في الخطة المبتدئة' : 'Everything in Starter'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'نظام CRM سيادي مدمج' : 'Built-in Sovereign CRM'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'تتبع العملاء المحتملين وخط الأنابيب' : 'Lead Capture & Pipeline Tracking'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'أتمتة التسويق الموقعية' : 'On-site Marketing Automation'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'قائمة انتظار تصيير أولوية' : 'Priority Rendering Queue'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'مقعد مستخدم واحد' : '1 User Seat'}</li>
            </ul>
            <div className="mt-auto space-y-2">
              <PayPalButton planId="pro" label="Get Started — $179/mo" />
              <CardButton href="mailto:info@marketersassets.com?subject=Pro Plan - Card Payment">
                {isArabic ? 'الدفع ببطاقة' : 'Pay by Card'}
              </CardButton>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gold-900/40 to-black border-2 border-gold-500 p-6 rounded-xl relative flex flex-col">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gold-500 text-black px-3 py-1 rounded-full text-xs font-black tracking-widest whitespace-nowrap">
              {isArabic ? 'الأكثر شعبية' : 'MOST POPULAR'}
            </div>
            <div className="text-gold-400 text-sm font-bold mb-2 tracking-widest uppercase" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'النخبة' : 'Elite'}
            </div>
            <div className="text-4xl font-black text-gold-500 mb-1">$220</div>
            <div className="text-gray-400 text-sm mb-1">{isArabic ? 'دولار / شهرياً' : 'USD / month'}</div>
            <p className="text-gray-400 text-xs mb-4" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'نظام التشغيل السيادي الكامل للمستخدمين المتقدمين.' : 'The complete Sovereign OS for power users.'}
            </p>
            <ul className="space-y-2 text-xs text-gray-300 mb-6 flex-1" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'كل شيء في الخطة الاحترافية' : 'Everything in Pro'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'ذكاء نشط غير محدود' : 'Unlimited Active Intelligence'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'محرك محتوى تنبؤي' : 'Predictive Content Engine'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'تكامل نطاق مخصص' : 'Custom Domain Integration'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'الخزينة (أمان ضد التجسس)' : 'The Vault (Anti-Spyware Security)'}</li>
              <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">&#10003;</span>{isArabic ? 'مستخدم واحد (غير مقيد)' : 'Single User (Unrestricted)'}</li>
            </ul>
            <div className="mt-auto space-y-2">
              <PayPalButton planId="elite" label="Get Started — $220/mo" />
              <CardButton href="mailto:info@marketersassets.com?subject=Elite Plan - Card Payment">
                {isArabic ? 'الدفع ببطاقة' : 'Pay by Card'}
              </CardButton>
            </div>
          </div>

          <div className="bg-black/50 border border-red-500/30 p-6 rounded-xl hover:border-red-500 transition flex flex-col">
            <div className="text-red-400 text-sm font-bold mb-2 tracking-widest uppercase" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'الوكالة' : 'Agency'}
            </div>
            <div className="text-3xl font-black text-white mb-1">$500</div>
            <div className="text-gray-500 text-sm mb-1">{isArabic ? 'دولار / شهرياً' : 'USD / month'}</div>
            <p className="text-gray-400 text-xs mb-4" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'نطاق مؤسسي للبيوت متعددة العملاء.' : 'Institutional scale for multi-client Houses.'}
            </p>
            <ul className="space-y-2 text-xs text-gray-300 mb-6 flex-1" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">&#10003;</span>{isArabic ? 'كل شيء في خطة النخبة' : 'Everything in Elite'}</li>
              <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">&#10003;</span>{isArabic ? 'حسابات فرعية ذات علامة بيضاء' : 'White-Label Sub-Accounts'}</li>
              <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">&#10003;</span>{isArabic ? 'أدوات تعاون الفريق' : 'Team Collaboration Tools'}</li>
              <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">&#10003;</span>{isArabic ? 'وصول API للبناء المخصص' : 'API Access for Custom Builds'}</li>
              <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">&#10003;</span>{isArabic ? 'معماري حساب مخصص' : 'Dedicated Account Architect'}</li>
              <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">&#10003;</span>{isArabic ? 'مقاعد مستخدمين غير محدودة' : 'Unlimited User Seats'}</li>
            </ul>
            <div className="mt-auto space-y-2">
              <PayPalButton planId="agency" label="Get Started — $500/mo" />
              <CardButton href="mailto:info@marketersassets.com?subject=Agency Plan - Card Payment" color="red">
                {isArabic ? 'الدفع ببطاقة' : 'Pay by Card'}
              </CardButton>
            </div>
          </div>
        </div>

        <div className="mb-8 p-4 bg-black/40 border border-gold-500/20 rounded-lg text-center">
          <p className="text-gray-300 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic
              ? 'وكالة 500 دولار/شهر — مقاعد غير محدودة، اشتراكات ذات علامة بيضاء، وصول API. الفرق يوفر الآلاف مقارنة بمقاعد منفصلة.'
              : 'Agency $500/mo – unlimited seats, white-label subs, API. Teams save thousands vs separate seats.'}
          </p>
        </div>

        <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-8 rounded-2xl mb-8">
          <div className="mb-6 p-4 bg-black/50 border border-gold-500/30 rounded-xl text-center">
            <p className="text-gold-400 font-bold text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'الملكية السيادية (مرة واحدة على أي خطة): ادفع مرة واحدة ← كود مصدري + سند ← احتضن ذاتياً إلى الأبد ← لا رسوم منصة.'
                : 'Sovereign Ownership (one-time on any plan): Pay once → source code + deed → self-host forever → no platform fees.'}
            </p>
          </div>

          <h4 className="text-2xl font-black text-gold-500 mb-6 text-center" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic ? 'الملكية السيادية (شراء لمرة واحدة)' : 'Sovereign Ownership (One-Time Purchase)'}
          </h4>
          <p className="text-white text-center mb-8 text-base" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic ? 'متاح على أي خطة — ادفع مرة واحدة وامتلك الأصل إلى الأبد' : 'Available on ANY plan — pay once and own the asset forever'}
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-6 rounded-xl flex flex-col">
              <div className="text-4xl font-black text-gold-500 mb-3">$499</div>
              <div className="text-white font-bold mb-3" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'حزمة الكود المصدري' : 'Source Code Package'}
              </div>
              <ul className="space-y-2 text-sm text-gray-300 mb-6" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                <li>&#10003; {isArabic ? 'تنزيل الكود المصدري الكامل' : 'Complete source code download'}</li>
                <li>&#10003; {isArabic ? 'جميع الأصول والملفات مدرجة' : 'All assets and files included'}</li>
                <li>&#10003; {isArabic ? 'وثيقة سند الملكية القانونية' : 'Legal ownership deed document'}</li>
                <li>&#10003; {isArabic ? 'نشر على أي خادم إلى الأبد' : 'Deploy on any server forever'}</li>
              </ul>
              <div className="mt-auto space-y-2">
                <PayPalButton planId="source_code" label="Buy Now — $499" />
                <CardButton href="mailto:info@marketersassets.com?subject=Source Code Package - Card Payment">
                  {isArabic ? 'الدفع ببطاقة' : 'Pay by Card'}
                </CardButton>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-6 rounded-xl flex flex-col">
              <div className="text-4xl font-black text-gold-500 mb-3">$999</div>
              <div className="text-white font-bold mb-3" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'استضافة + ملكية' : 'Hosted + Ownership'}
              </div>
              <ul className="space-y-2 text-sm text-gray-300 mb-6" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                <li>&#10003; {isArabic ? 'كل شيء في حزمة الكود المصدري' : 'Everything in source code package'}</li>
                <li>&#10003; {isArabic ? '12 شهرًا من الاستضافة المُدارة' : '12 months of managed hosting'}</li>
                <li>&#10003; {isArabic ? 'تكوين نطاق مخصص' : 'Custom domain configuration'}</li>
                <li>&#10003; {isArabic ? 'أمان SSL وشبكة توصيل المحتوى' : 'SSL security and CDN included'}</li>
              </ul>
              <div className="mt-auto space-y-2">
                <PayPalButton planId="hosted_ownership" label="Buy Now — $999" />
                <CardButton href="mailto:info@marketersassets.com?subject=Hosted + Ownership - Card Payment">
                  {isArabic ? 'الدفع ببطاقة' : 'Pay by Card'}
                </CardButton>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gold-900/30 to-black border-2 border-gold-500 p-6 rounded-xl flex flex-col">
              <div className="text-4xl font-black text-gold-500 mb-3">$1,999</div>
              <div className="text-white font-bold mb-3" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'مؤسسي مدى الحياة' : 'Lifetime Enterprise'}
              </div>
              <ul className="space-y-2 text-sm text-gray-300 mb-6" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                <li>&#10003; {isArabic ? 'كل شيء في حزمة الاستضافة' : 'Everything in hosted package'}</li>
                <li>&#10003; {isArabic ? 'تحديثات برنامج مدى الحياة' : 'Lifetime software updates'}</li>
                <li>&#10003; {isArabic ? 'دعم عملاء أولوي' : 'Priority customer support'}</li>
                <li>&#10003; {isArabic ? 'مساعدة كاملة في الترحيل' : 'Full migration assistance'}</li>
              </ul>
              <div className="mt-auto space-y-2">
                <PayPalButton planId="lifetime_enterprise" label="Buy Now — $1,999" />
                <CardButton href="mailto:info@marketersassets.com?subject=Lifetime Enterprise - Card Payment">
                  {isArabic ? 'الدفع ببطاقة' : 'Pay by Card'}
                </CardButton>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-black/60 border border-gold-500/30 rounded-xl text-center">
            <p className="text-gray-400 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'هذه ملكية قابلة للاستضافة الذاتية. أنت تتولى الاستضافة/الحوسبة بعد الدفع لمرة واحدة (استضافة مُدارة اختيارية 49–149 دولار/شهر). أسعار مبكرة للشركاء الاستراتيجيين فقط.'
                : 'This is self-hostable ownership. You handle hosting/compute after one-time payment (optional managed hosting $49–$149/mo). Early pricing for strategic partners only.'}
            </p>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'اختياري: استضافة مُدارة متاحة بـ 49–149 دولار شهرياً لكل مشروع (تشمل التوسع التلقائي والنسخ الاحتياطية والمراقبة)'
                : 'Optional: Managed hosting available for $49-$149 per month per project (includes automatic scaling, backups, and monitoring)'}
            </p>
          </div>

          <div className="mt-10 bg-gradient-to-br from-black/60 to-red-900/20 border border-gold-500/40 p-6 sm:p-8 rounded-2xl">
            <h3 className="text-2xl sm:text-3xl font-black text-gold-500 mb-4 text-center" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'جاهز للتوقف عن الاستئجار والبدء في الامتلاك؟' : 'Ready to Stop Renting and Start Owning?'}
            </h3>
            <p className="text-white text-center mb-8 max-w-2xl mx-auto" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'انضم إلى المشغلين الذين يبنون إمبراطوريات تسويقية سيادية. احصل على وصول فوري لجميع الوحدات الـ 34 وابدأ في توليد أصول تسويقية غير محدودة اليوم.'
                : 'Join the operators who are building sovereign marketing empires. Get immediate access to all 34 modules and start generating unlimited marketing assets today.'}
            </p>

            <div className="text-center mb-6 max-w-sm mx-auto space-y-2">
              <PayPalButton planId="elite" label="Get Instant Access — $220/mo" />
              <CardButton href="mailto:info@marketersassets.com?subject=Elite Plan - Card Payment">
                {isArabic ? 'الدفع ببطاقة' : 'Pay by Card'}
              </CardButton>
              <p className="text-gray-500 text-xs mt-2" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'الخطة الأكثر شعبية — قم بالترقية أو التبديل في أي وقت' : 'Most popular plan — upgrade or switch anytime'}
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-200 font-medium mb-8">
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-gold-500" />
                <span style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{isArabic ? 'دفع آمن' : 'Secure Payment'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-gold-500" />
                <span style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{isArabic ? 'ضمان 30 يوم' : '30-Day Guarantee'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-gold-500" />
                <span style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{isArabic ? 'وصول فوري' : 'Instant Access'}</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-gold-600 to-gold-500 text-black p-6 sm:p-8 rounded-2xl text-center">
              <div className="text-xl sm:text-2xl font-black mb-4" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'ضمان الاحتفاظ بالأصول' : 'KEEP THE ASSETS GUARANTEE'}
              </div>
              <p className="text-base sm:text-lg" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic
                  ? 'ضمان استرداد الأموال خلال 30 يوماً. صدّر واحتفظ بكل الكود. غير راضٍ؟ احصل على استرداد كامل واحتفظ بكل ما أنشأته.'
                  : '30-day money-back guarantee. Export and keep all your code. Not satisfied? Get a full refund and keep everything you created.'}
              </p>
            </div>
          </div>
        </div>

        <div className="mb-12 bg-black/60 border border-gold-500/30 rounded-2xl p-6 sm:p-8">
          <h3 className="text-xl sm:text-2xl font-black text-gold-500 mb-6 text-center" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic ? 'فحص الواقع: "هل هذا جيد جداً لدرجة يصعب تصديقه؟"' : 'The "Too Good to Be True" Reality Check'}
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {[
              {
                en: 'Why 6–10 subs? → One platform replaces them → savings buy true ownership.',
                ar: 'لماذا 6–10 اشتراكات؟ ← منصة واحدة تستبدلها ← المدخرات تشتري الملكية الحقيقية.',
              },
              {
                en: 'We charge upfront → no lock-in billing.',
                ar: 'نحن نفرض رسوماً مقدمًا ← لا فواتير قيد.',
              },
              {
                en: 'Unrestricted: removes layers that kill copy.',
                ar: 'غير مقيد: يزيل الطبقات التي تقتل النصوص.',
              },
              {
                en: 'Exclusive: Al Maha + Architect Review for serious operators only.',
                ar: 'حصري: المها + مراجعة المهندس للمشغلين الجادين فقط.',
              },
              {
                en: 'Guarantee: 30-day keep-assets refund on subs. One-time = final asset sale.',
                ar: 'ضمان: استرداد 30 يوم مع الاحتفاظ بالأصول للاشتراكات. الدفع لمرة واحدة = بيع أصل نهائي.',
              },
              {
                en: 'No hidden catches.',
                ar: 'لا حيل خفية.',
              },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-black/40 rounded-lg border border-gold-500/15">
                <span className="text-gold-500 mt-0.5 flex-shrink-0">&#10003;</span>
                <span className="text-gray-300 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? item.ar : item.en}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16 bg-black/60 border border-gold-500/30 rounded-2xl p-6 sm:p-8 overflow-x-auto">
          <h3 className="text-xl sm:text-2xl font-black text-gold-500 mb-6 text-center" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic ? 'مجموعتك مقابل الملكية' : 'Your Stack vs Ownership'}
          </h3>
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left p-3 text-gray-400 border-b border-gold-500/20" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit', textAlign: isArabic ? 'right' : 'left' }}>
                  {isArabic ? 'الحالي' : 'Current'}
                </th>
                <th className="text-left p-3 text-gold-500 border-b border-gold-500/20" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit', textAlign: isArabic ? 'right' : 'left' }}>
                  {isArabic ? 'أصول المسوقين' : 'Marketers Assets'}
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                { en: ['6–10 fragmented subs', '34 modules included'], ar: ['6–10 اشتراكات مجزأة', '34 وحدة مدرجة'] },
                { en: ['Limits + fees', 'Unlimited everything'], ar: ['حدود + رسوم', 'كل شيء غير محدود'] },
                { en: ['$500–$1,500/mo', '$499+ one-time'], ar: ['500–1,500 دولار/شهر', '499+ دولار مرة واحدة'] },
                { en: ['$6k–$18k/year', '$0/year after'], ar: ['6,000–18,000 دولار/سنة', '0 دولار/سنة بعد ذلك'] },
              ].map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-black/20' : ''}>
                  <td className="p-3 text-gray-400" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit', textAlign: isArabic ? 'right' : 'left' }}>
                    {isArabic ? row.ar[0] : row.en[0]}
                  </td>
                  <td className="p-3 text-gold-400 font-bold" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit', textAlign: isArabic ? 'right' : 'left' }}>
                    {isArabic ? row.ar[1] : row.en[1]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-gray-600 text-xs mt-4 text-center italic" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic ? 'إنفاق نموذجي للمشغل. أعد توجيه المدخرات نحو النمو.' : 'Note: Typical operator spend. Redirect savings to growth.'}
          </p>
        </div>

        <InstitutionalDirective isArabic={isArabic} />

      </section>

      <footer className="border-t border-gold-500/20 py-8 sm:py-12" dir={isArabic ? 'rtl' : 'ltr'}>
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-8">
            <div>
              <Logo size="md" className="mb-4" />
              <p className="text-gray-400 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic
                  ? 'نظام تسويق الذكاء الاصطناعي السيادي — مبني من قِبَل المشغلين، للمشغلين الذين يرفضون استئجار أعمالهم.'
                  : 'Sovereign AI Marketing OS — Built by operators, for operators who refuse to rent their business.'}
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'روابط سريعة' : 'Quick Links'}
              </h4>
              <div className="space-y-2">
                <Link to="/support" className="block text-gray-400 hover:text-gold-500 text-sm transition" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? 'مركز الدعم' : 'Support Center'}
                </Link>
                <Link to="/privacy" className="block text-gray-400 hover:text-gold-500 text-sm transition" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </Link>
                <Link to="/terms" className="block text-gray-400 hover:text-gold-500 text-sm transition" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? 'شروط الخدمة' : 'Terms of Service'}
                </Link>
                <a href="https://docs.marketersassets.com" target="_blank" rel="noopener noreferrer" className="block text-gray-400 hover:text-gold-500 text-sm transition" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? 'التوثيق' : 'Documentation'}
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'تواصل معنا' : 'Contact'}
              </h4>
              <div className="space-y-2 text-gray-400 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                <p>{isArabic ? 'البريد: ' : 'Email: '}<a href="mailto:info@marketersassets.com" className="text-gold-500 hover:text-gold-400 transition">info@marketersassets.com</a></p>
                <p>{isArabic ? 'الدعم: ' : 'Support: '}<a href="mailto:support@marketersassets.com" className="text-gold-500 hover:text-gold-400 transition">support@marketersassets.com</a></p>
                <p>{isArabic ? 'وقت الاستجابة: 24 ساعة' : 'Response time: 24 hours'}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gold-500/20 pt-8 space-y-6">
            <div className="bg-red-900/20 border border-red-500/50 p-4 rounded-xl max-w-4xl mx-auto">
              <p className="text-gray-300 text-sm leading-relaxed" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                <strong className="text-red-400 text-base">{isArabic ? 'إخلاء مسؤولية الأرباح: ' : 'EARNINGS DISCLAIMER: '}</strong>
                {isArabic
                  ? 'النتائج ليست نموذجية. الشهادات والأمثلة الموضحة تمثل تجربتنا الخاصة مع هذا البرنامج. ستختلف النتائج الفردية وتعتمد على جهدك واستراتيجيتك وظروف السوق ونموذج عملك. لا يتم تقديم أي مطالبات أو ضمانات دخل. ينطوي كل عمل تجاري على مخاطر وجهد مستمر.'
                  : 'Results not typical. The testimonials and examples shown represent our own experience with this software. Individual results will vary and depend on your effort, strategy, market conditions, and business model. No income claims or guarantees are made. All business involves risk and consistent effort.'}
              </p>
            </div>

            <div className="text-center space-y-3">
              <p className="text-gray-400 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? '© 2026 MarketersAssets.com — جميع الحقوق محفوظة.' : '© 2026 MarketersAssets.com — All rights reserved.'}
              </p>
              <p className="text-gold-500 text-sm font-bold" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'ملاحظة: أسعار التصدير السيادي مقفلة للأعضاء الـ 100 التاليين فقط.' : 'P.S. Sovereign Export pricing locked for next 100 members only.'}
              </p>
            </div>
          </div>
        </div>
      </footer>
      <Footer />
      <ClawAssistant />
    </div>
  )
}
