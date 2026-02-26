import { useState, useRef, useCallback } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useNavigate, Link } from 'react-router-dom'
import {
  Search, Zap, Radio, Shield, ChevronRight, Globe,
  BarChart2, Cpu, Layers, Lock, Mic, Users
} from 'lucide-react'
import Footer from '../components/Footer'
import Logo from '../components/Logo'
import ClawAssistant from '../components/ClawAssistant'
import PayPalButton from '../components/PayPalButton'
import AssetMarquee from '../components/AssetMarquee'
import { useLanguage } from '../context/LanguageContext'

function PlanButton({ to, children, color = 'gold' }: { to: string; children: React.ReactNode; color?: 'gold' | 'red' }) {
  const base = color === 'red'
    ? 'bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white'
    : 'bg-gradient-to-r from-[#B8860B] to-[#d4a832] hover:from-[#d4a832] hover:to-[#e8c040] text-black'
  return (
    <Link
      to={to}
      className={`block w-full py-3 px-6 rounded-xl font-black text-center text-sm transition tracking-wide ${base}`}
    >
      {children}
    </Link>
  )
}

function CardButton({ href, children, color = 'gold' }: { href: string; children: React.ReactNode; color?: 'gold' | 'red' }) {
  const borderClass = color === 'red'
    ? 'border-red-500/40 text-red-400 hover:border-red-500/80'
    : 'border-gold-500/40 text-gold-400 hover:border-gold-500/80'
  return (
    <a
      href={href}
      className={`block w-full py-3 px-6 rounded-xl bg-transparent border ${borderClass} font-bold text-center text-sm transition tracking-wide`}
    >
      {children}
    </a>
  )
}

function MonoLabel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <span className={`mono-label ${className}`}>{children}</span>
}

function StatBadge({ value, label, isArabic }: { value: string; label: string; isArabic: boolean }) {
  return (
    <div className="bento-card px-5 py-4 text-center">
      <div className="text-3xl font-black text-white tracking-tightest">{value}</div>
      <div className="mt-1" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
        <MonoLabel className="text-silver-400">{label}</MonoLabel>
      </div>
    </div>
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
      <div className="dot-grid-overlay absolute inset-0" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B8860B]/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#B8860B]/30 to-transparent" />
      </div>

      <div className="max-w-3xl mx-auto px-6 sm:px-8 relative z-10">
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
              <span className="mono-label" style={{ color: '#B8860B' }}>
                By Invitation Only &bull; Year of the Family 2026
              </span>
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#B8860B' }} />
            </div>
            <div className="h-px flex-1" style={{ background: 'linear-gradient(to left, transparent, rgba(184,134,11,0.4))' }} />
          </div>

          {isArabic ? (
            <>
              <h4 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-center leading-tight"
                style={{ fontFamily: '"Tajawal", sans-serif', letterSpacing: '-0.02em', color: '#e8d5a3', textShadow: '0 2px 24px rgba(184,134,11,0.10)' }}>
                التوافق المؤسسي<br />
                <span style={{ color: '#B8860B', fontSize: '0.72em' }}>للبيوت المرموقة في المنطقة</span>
              </h4>
              <div className="w-16 h-px mx-auto mb-8" style={{ background: 'linear-gradient(to right, transparent, #B8860B, transparent)' }} />
              <p className="text-center max-w-xl mx-auto mb-4 leading-relaxed text-base sm:text-lg" style={{ color: '#c8bfa8', fontFamily: '"Tajawal", sans-serif' }}>
                للمؤسسات العائلية والعائلات المرموقة في الإمارات، نقدم بنية تحتية للحوكمة الذكية الخاصة. ملكية كاملة للكود المصدري، نشر خاص، لا تبعية لمنصات أجنبية.
              </p>
              <p className="text-center max-w-lg mx-auto mb-12 text-sm tracking-widest uppercase font-semibold" style={{ color: 'rgba(184,134,11,0.5)', fontFamily: '"Tajawal", sans-serif' }}>
                الوصول مقتصر على الشركاء المؤسسيين عبر مراجعة المهندس الخاص.
              </p>
              <div className="flex justify-center">
                <a ref={btnRef} href="/alignment-review-ar"
                  className="institutional-btn inline-flex items-center gap-3 font-bold text-sm px-10 py-4 rounded-sm"
                  style={{ background: 'transparent', border: '1px solid rgba(184,134,11,0.5)', color: '#B8860B', fontFamily: '"Tajawal", sans-serif' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(184,134,11,0.08)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(184,134,11,0.8)'; (e.currentTarget as HTMLElement).style.color = '#d4a832' }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(184,134,11,0.5)'; (e.currentTarget as HTMLElement).style.color = '#B8860B' }}>
                  <Shield size={15} />طلب مراجعة التوافق الخاص
                </a>
              </div>
              <p className="text-center mt-8 text-sm font-bold" style={{ color: 'rgba(184,134,11,0.6)', fontFamily: '"Tajawal", sans-serif' }}>
                تفعيل واحد. بيت واحد. إلى الأبد.
              </p>
            </>
          ) : (
            <>
              <h4 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-center leading-tight"
                style={{ fontFamily: '"Playfair Display", Georgia, serif', letterSpacing: '0.12em', color: '#e8d5a3', textShadow: '0 2px 24px rgba(184,134,11,0.10)' }}>
                AN INSTITUTIONAL DIRECTIVE<br />
                <span style={{ color: '#B8860B', fontSize: '0.72em', letterSpacing: '0.2em' }}>FOR THE REGION'S DISTINGUISHED HOUSES</span>
              </h4>
              <div className="w-16 h-px mx-auto mb-8" style={{ background: 'linear-gradient(to right, transparent, #B8860B, transparent)' }} />
              <p className="text-center max-w-xl mx-auto mb-4 leading-relaxed text-base sm:text-lg" style={{ color: '#c8bfa8', fontFamily: '"Playfair Display", Georgia, serif', fontStyle: 'italic' }}>
                The Al Maha Engine is a foundational asset for Houses seeking absolute digital sovereignty. For those who manage legacy across generations, we offer total white-label exclusivity and regional territory rights.
              </p>
              <p className="text-center max-w-lg mx-auto mb-12 mono-label" style={{ color: 'rgba(184,134,11,0.5)' }}>
                Access is restricted to Institutional Partners via private Architect Review.
              </p>
              <div className="flex justify-center">
                <a ref={btnRef} href="mailto:architect@marketersassets.com"
                  className="institutional-btn inline-flex items-center gap-3 font-bold text-sm tracking-[0.18em] uppercase px-10 py-4 rounded-sm"
                  style={{ background: 'transparent', border: '1px solid rgba(184,134,11,0.5)', color: '#B8860B', letterSpacing: '0.18em' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(184,134,11,0.08)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(184,134,11,0.8)'; (e.currentTarget as HTMLElement).style.color = '#d4a832' }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(184,134,11,0.5)'; (e.currentTarget as HTMLElement).style.color = '#B8860B' }}>
                  <Shield size={15} />Request Private Alignment Review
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
    <div className="min-h-screen bg-[#050505] text-white" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="dot-grid-overlay fixed inset-0 pointer-events-none z-0" />

      <div className="relative z-10">

        <div className="bg-gold-500 text-black px-4 py-2.5 text-center">
          <MonoLabel>{isArabic ? 'تنبيه: للمسوقين وأصحاب الوكالات الذين يرفضون استئجار أعمالهم' : 'Attention: Affiliates, Media Buyers & Agency Owners Tired of Renting Their Business'}</MonoLabel>
        </div>

        <nav className="border-b border-white/[0.06] bg-[#050505]/80 backdrop-blur-xl sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
            <Logo size="lg" />
            <div className="flex items-center gap-3">
              <Link to="/dashboard" className="hidden sm:flex items-center gap-2 text-silver-400 hover:text-white text-sm font-medium transition">
                {isArabic ? 'لوحة التحكم' : 'Dashboard'}
              </Link>
              <button
                onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 text-silver-400 text-sm font-medium hover:border-gold-500/40 hover:text-gold-400 transition"
              >
                <Globe size={13} />
                <span className="mono-label">{lang === 'en' ? 'AR' : 'EN'}</span>
              </button>
            </div>
          </div>
        </nav>

        <section className="relative overflow-hidden">
          <div className="spotlight-gold absolute inset-0 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-20 sm:pt-28 pb-16 sm:pb-20 text-center">
            <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 rounded-full px-4 py-2 mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
              <MonoLabel className="text-gold-400">{isArabic ? 'نظام تسويق الذكاء الاصطناعي السيادي' : 'SOVEREIGN AI MARKETING OS — V2.0'}</MonoLabel>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white leading-none mb-6 tracking-tightest">
              {isArabic ? (
                <>منصة واحدة.<br /><span className="text-shimmer">كل الأدوات.</span></>
              ) : (
                <>One Platform.<br /><span className="text-shimmer">Every Tool.</span></>
              )}
            </h1>

            <p className="text-lg sm:text-xl text-silver-400 mb-4 max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'لماذا تدفع رسوم 6–10 اشتراكات منفصلة كل شهر بينما يمكنك دمج كل شيء في نظام تسويق ذكاء اصطناعي سيادي واحد؟'
                : 'Why pay for 6–10 fragmented subscriptions when you can consolidate into one sovereign AI Marketing OS?'}
            </p>

            <p className="text-base text-gold-500/80 mb-10 max-w-xl mx-auto italic" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'تمويل الدفعة الشهرية الحالية هو ما يصنع الملكية الدائمة التي تنهي الاشتراكات إلى الأبد.'
                : 'Your current monthly bleed funds the one-time ownership that ends subscriptions forever.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-12 sm:mb-16">
              <Link
                to="/plans/elite"
                className="flex items-center gap-2 bg-gradient-to-r from-[#B8860B] to-[#d4a832] hover:from-[#d4a832] hover:to-[#e8c040] text-black font-black px-8 py-4 rounded-xl text-base transition"
              >
                {isArabic ? 'ابدأ الآن' : 'Get Instant Access'} <ChevronRight size={18} />
              </Link>
              <button
                onClick={() => document.getElementById('auth-panel')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 border border-white/15 text-silver-300 hover:border-gold-500/40 hover:text-gold-400 font-semibold px-8 py-4 rounded-xl text-base transition"
              >
                {isArabic ? 'تسجيل الدخول' : 'Operator Login'}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mb-16">
              <StatBadge value="34" label={isArabic ? 'وحدة ذكاء' : 'AI MODULES'} isArabic={isArabic} />
              <StatBadge value="7" label={isArabic ? 'ركائز أساسية' : 'CORE PILLARS'} isArabic={isArabic} />
              <StatBadge value="6+" label={isArabic ? 'منصة إعلان' : 'AD PLATFORMS'} isArabic={isArabic} />
              <StatBadge value="∞" label={isArabic ? 'توليد' : 'GENERATIONS'} isArabic={isArabic} />
            </div>

            <div className="mb-8">
              <div className="mb-4 text-center">
                <MonoLabel className="text-silver-600">{isArabic ? 'أصول تُنتج يومياً في المنصة' : 'ASSETS GENERATED DAILY ON THE PLATFORM'}</MonoLabel>
              </div>
              <AssetMarquee />
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
          <div className="text-center mb-4">
            <MonoLabel className="text-gold-500/60">{isArabic ? 'داخل المنصة' : 'INSIDE THE PLATFORM'}</MonoLabel>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white text-center mb-4 tracking-tightest" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic ? '6 ركائز لهيمنة التسويق' : '6 Pillars of Marketing Dominance'}
          </h2>
          <p className="text-center text-silver-400 mb-12 max-w-xl mx-auto" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic ? 'لقطات حقيقية من منصتنا الفعلية. هذا البرنامج حقق هذه النتائج لوكالتنا.' : 'Real screenshots from our actual platform. This software generated these results for our agency.'}
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: Search,
                colorClass: 'text-gold-400',
                borderHover: 'hover:border-gold-500/40',
                bgSpot: 'radial-gradient(circle at 20% 20%, rgba(245,158,11,0.08) 0%, transparent 60%)',
                titleEn: 'Intelligence', titleAr: 'الذكاء',
                descEn: 'Market research tools, predictive trend analysis, and SEO optimization to identify winning marketing strategies.',
                descAr: 'أدوات أبحاث السوق وتحليل الاتجاهات التنبؤية وتحسين محركات البحث.',
                tag: '8 MODULES',
              },
              {
                icon: Cpu,
                colorClass: 'text-gold-400',
                borderHover: 'hover:border-gold-500/40',
                bgSpot: 'radial-gradient(circle at 20% 20%, rgba(245,158,11,0.08) 0%, transparent 60%)',
                titleEn: 'Fabrication', titleAr: 'الإنتاج',
                descEn: 'Unlimited content creation engine that produces multiple variations of ads, landing pages, and marketing materials.',
                descAr: 'محرك إنشاء محتوى غير محدود ينتج تنويعات متعددة من الإعلانات والصفحات المقصودة.',
                tag: '12 MODULES',
              },
              {
                icon: Radio,
                colorClass: 'text-gold-400',
                borderHover: 'hover:border-gold-500/40',
                bgSpot: 'radial-gradient(circle at 20% 20%, rgba(245,158,11,0.08) 0%, transparent 60%)',
                titleEn: 'Distribution', titleAr: 'التوزيع',
                descEn: 'Multi-channel automation to deploy campaigns across email, social media, and ad platforms simultaneously.',
                descAr: 'أتمتة متعددة القنوات لنشر حملاتك عبر البريد الإلكتروني ووسائل التواصل ومنصات الإعلانات.',
                tag: '8 MODULES',
              },
              {
                icon: Lock,
                colorClass: 'text-gold-400',
                borderHover: 'hover:border-gold-500/40',
                bgSpot: 'radial-gradient(circle at 20% 20%, rgba(245,158,11,0.08) 0%, transparent 60%)',
                titleEn: 'Fortress', titleAr: 'الحصن',
                descEn: 'Complete ownership system. Export your entire platform with full source code and legal ownership documentation.',
                descAr: 'نظام ملكية كامل. تصدير منصتك بالكامل مع الكود المصدري والوثائق القانونية.',
                tag: '4 MODULES',
                featured: true,
              },
              {
                icon: Zap,
                colorClass: 'text-red-400',
                borderHover: 'hover:border-red-500/40',
                bgSpot: 'radial-gradient(circle at 20% 20%, rgba(220,38,38,0.08) 0%, transparent 60%)',
                titleEn: 'Uncensored AI', titleAr: 'الذكاء الاصطناعي غير المقيد',
                descEn: 'Unrestricted direct-response engine. High-conversion copy without safety throttles. Built for performance marketers.',
                descAr: 'محرك استجابة مباشرة غير مقيد. نصوص تحويل عالية الأداء بدون قيود أمان.',
                tag: '5 MODULES',
              },
              {
                icon: Mic,
                colorClass: 'text-silver-400',
                borderHover: 'hover:border-silver-500/40',
                bgSpot: 'radial-gradient(circle at 20% 20%, rgba(113,113,122,0.08) 0%, transparent 60%)',
                titleEn: 'Reaction Forge', titleAr: 'صياغة التفاعل',
                descEn: 'HD reaction video creator with PiP overlay. Record live reactions, edit in-browser, export sovereign MP4 files.',
                descAr: 'منشئ فيديو تفاعلي بدقة عالية مع تراكب PiP. سجّل التفاعلات وعدّلها في المتصفح.',
                tag: '4 MODULES',
              },
            ].map((pillar, i) => {
              const Icon = pillar.icon
              return (
                <div
                  key={i}
                  className={`bento-card p-6 ${pillar.borderHover} relative overflow-hidden ${pillar.featured ? 'ring-1 ring-gold-500/20' : ''}`}
                >
                  <div className="absolute inset-0 pointer-events-none" style={{ background: pillar.bgSpot }} />
                  <div className="relative z-10">
                    <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 ${pillar.colorClass}`}>
                      <Icon size={18} />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2 tracking-tight" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                      {isArabic ? pillar.titleAr : pillar.titleEn}
                    </h4>
                    <p className="text-silver-400 text-sm leading-relaxed mb-4" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                      {isArabic ? pillar.descAr : pillar.descEn}
                    </p>
                    <MonoLabel className={pillar.colorClass}>{pillar.tag}</MonoLabel>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-10 bento-card p-5 text-center">
            <p className="text-silver-300 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'مبني للمسوقين والوكالات ومشتري الإعلانات الذين سئموا من دفع 10 أدوات مختلفة. منصة واحدة. كل ما تحتاجه.'
                : 'Built for marketers, agencies, and media buyers tired of paying for 10 different tools. One platform. Everything you need.'}
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-8 pb-6">
          <div className="bento-card p-6 sm:p-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { enL: 'Ad Autopilot', arL: 'الإعلانات التلقائية', enD: '100 ads in one click — 6 platforms', arD: '100 إعلان بنقرة — 6 منصات', icon: Zap },
              { enL: 'Voice Forge', arL: 'صياغة الصوت', enD: 'TTS + voice cloning, 10+ languages', arD: 'تحويل نص + استنساخ الصوت', icon: Mic },
              { enL: 'Video Editor', arL: 'محرر الفيديو', enD: 'Auto captions, trim, music & export', arD: 'ترجمة تلقائية، قص، موسيقى', icon: Layers },
              { enL: 'Sovereign CRM', arL: 'إدارة العملاء', enD: 'Pipeline, leads, WhatsApp & email', arD: 'خط الأنابيب، العملاء المحتملون', icon: Users },
            ].map((f, i) => {
              const Icon = f.icon
              return (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 flex items-center justify-center text-gold-400">
                    <Icon size={15} />
                  </div>
                  <MonoLabel className="text-gold-400">{isArabic ? f.arL : f.enL}</MonoLabel>
                  <p className="text-silver-500 text-xs leading-snug" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                    {isArabic ? f.arD : f.enD}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
          <div className="text-center mb-4">
            <MonoLabel className="text-gold-500/60">{isArabic ? 'خطط الاشتراك' : 'SUBSCRIPTION PLANS'}</MonoLabel>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white text-center mb-4 tracking-tightest" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic ? 'اختر خطتك السيادية' : 'Choose Your Sovereign Plan'}
          </h2>
          <p className="text-center text-silver-400 mb-12 max-w-xl mx-auto text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic
              ? 'جميع الخطط تشمل توليداً غير محدود عبر جميع وحدات الذكاء الاصطناعي الـ 34، والوصول الكامل للوحة التحكم، والدعم الأولوي'
              : 'All plans include unlimited generations across all 34 AI modules, full dashboard access, and priority support'}
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              {
                tier: isArabic ? 'المبتدئ' : 'Starter', price: '$120', slug: 'starter',
                tagEn: 'The Creative Engine for solo architects.',
                tagAr: 'محرك الإبداع للمعماريين المستقلين.',
                features: [
                  [isArabic ? 'مولد صور بذكاء اصطناعي (فائق الدقة)' : 'AI Image Generator (Ultra-HD)', 'gold'],
                  [isArabic ? 'منشئ فيديو بذكاء اصطناعي' : 'AI Video Creator (Sovereign Engine)', 'gold'],
                  [isArabic ? 'كاتب نصوص بذكاء اصطناعي' : 'AI Script Writer (Conversion-Optimized)', 'gold'],
                  [isArabic ? 'بروتوكولات غير محدودة' : 'Unlimited Ghost Protocols', 'gold'],
                  [isArabic ? 'دعم قياسي' : 'Standard Support', 'silver'],
                  [isArabic ? 'مقعد مستخدم واحد' : '1 User Seat', 'silver'],
                ],
                accent: 'gold', badge: null,
              },
              {
                tier: isArabic ? 'الاحترافي' : 'Pro', price: '$179', slug: 'pro',
                tagEn: 'Full creative suite with on-site CRM.',
                tagAr: 'الحزمة الإبداعية الكاملة مع CRM.',
                features: [
                  [isArabic ? 'كل شيء في الخطة المبتدئة' : 'Everything in Starter', 'gold'],
                  [isArabic ? 'نظام CRM سيادي مدمج' : 'Built-in Sovereign CRM', 'gold'],
                  [isArabic ? 'تتبع العملاء المحتملين' : 'Lead Capture & Pipeline', 'gold'],
                  [isArabic ? 'أتمتة التسويق الموقعية' : 'Marketing Automation', 'gold'],
                  [isArabic ? 'قائمة انتظار تصيير أولوية' : 'Priority Rendering Queue', 'gold'],
                  [isArabic ? 'مقعد مستخدم واحد' : '1 User Seat', 'silver'],
                ],
                accent: 'gold', badge: { label: isArabic ? 'أفضل قيمة' : 'VALUE KING', color: 'red' },
              },
              {
                tier: isArabic ? 'النخبة' : 'Elite', price: '$220', slug: 'elite',
                tagEn: 'The complete Sovereign OS for power users.',
                tagAr: 'نظام التشغيل السيادي الكامل.',
                features: [
                  [isArabic ? 'كل شيء في الخطة الاحترافية' : 'Everything in Pro', 'gold'],
                  [isArabic ? 'ذكاء نشط غير محدود' : 'Unlimited Active Intelligence', 'gold'],
                  [isArabic ? 'محرك محتوى تنبؤي' : 'Predictive Content Engine', 'gold'],
                  [isArabic ? 'تكامل نطاق مخصص' : 'Custom Domain Integration', 'gold'],
                  [isArabic ? 'الخزينة (أمان ضد التجسس)' : 'The Vault (Anti-Spyware)', 'gold'],
                  [isArabic ? 'مستخدم واحد (غير مقيد)' : 'Single User (Unrestricted)', 'gold'],
                ],
                accent: 'gold', badge: { label: isArabic ? 'الأكثر شعبية' : 'MOST POPULAR', color: 'gold' },
                featured: true,
              },
              {
                tier: isArabic ? 'الوكالة' : 'Agency', price: '$500', slug: 'agency',
                tagEn: 'Institutional scale for multi-client Houses.',
                tagAr: 'نطاق مؤسسي للبيوت متعددة العملاء.',
                features: [
                  [isArabic ? 'كل شيء في خطة النخبة' : 'Everything in Elite', 'red'],
                  [isArabic ? 'حسابات فرعية ذات علامة بيضاء' : 'White-Label Sub-Accounts', 'red'],
                  [isArabic ? 'أدوات تعاون الفريق' : 'Team Collaboration Tools', 'red'],
                  [isArabic ? 'وصول API للبناء المخصص' : 'API Access for Custom Builds', 'red'],
                  [isArabic ? 'معماري حساب مخصص' : 'Dedicated Account Architect', 'red'],
                  [isArabic ? 'مقاعد مستخدمين غير محدودة' : 'Unlimited User Seats', 'red'],
                ],
                accent: 'red', badge: null,
              },
            ].map((plan) => (
              <div key={plan.slug}
                className={`bento-card p-6 flex flex-col relative ${plan.featured ? 'ring-1 ring-gold-500/40 bg-gold-500/[0.03]' : ''}`}
                style={plan.featured ? { background: 'linear-gradient(160deg, rgba(245,158,11,0.04) 0%, rgba(0,0,0,0) 60%)' } : undefined}
              >
                {plan.badge && (
                  <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full whitespace-nowrap ${plan.badge.color === 'gold' ? 'bg-gold-500 text-black' : 'bg-red-600 text-white'}`}>
                    <MonoLabel>{plan.badge.label}</MonoLabel>
                  </div>
                )}
                <MonoLabel className={plan.accent === 'red' ? 'text-red-400' : 'text-gold-400'}>{plan.tier}</MonoLabel>
                <div className={`text-4xl font-black mt-2 mb-0.5 tracking-tightest ${plan.featured ? 'text-gold-400' : 'text-white'}`}>{plan.price}</div>
                <div className="text-silver-600 text-xs mb-3">{isArabic ? 'دولار / شهرياً' : 'USD / month'}</div>
                <p className="text-silver-500 text-xs mb-5 leading-relaxed" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? plan.tagAr : plan.tagEn}
                </p>
                <ul className="space-y-2 flex-1 mb-6">
                  {plan.features.map(([feat, col], fi) => (
                    <li key={fi} className="flex items-start gap-2">
                      <span className={`text-xs mt-0.5 flex-shrink-0 ${col === 'red' ? 'text-red-400' : col === 'silver' ? 'text-silver-500' : 'text-gold-500'}`}>&#10003;</span>
                      <span className="text-silver-300 text-xs leading-snug" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{feat}</span>
                    </li>
                  ))}
                </ul>
                <PlanButton to={`/plans/${plan.slug}`} color={plan.accent === 'red' ? 'red' : 'gold'}>
                  {isArabic ? `اختر — ${plan.price}/mo` : `Select — ${plan.price}/mo`}
                </PlanButton>
              </div>
            ))}
          </div>

          <div className="bento-card p-4 text-center mb-10">
            <p className="text-silver-400 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'وكالة 500 دولار/شهر — مقاعد غير محدودة، اشتراكات ذات علامة بيضاء، وصول API.'
                : 'Agency $500/mo — unlimited seats, white-label subs, API access. Teams save thousands vs separate seats.'}
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-gold-500/20 mb-10"
            style={{ background: 'linear-gradient(160deg, rgba(245,158,11,0.04) 0%, rgba(0,0,0,0) 50%)' }}>
            <div className="p-6 sm:p-8 border-b border-gold-500/10">
              <div className="flex items-center gap-3 mb-2">
                <MonoLabel className="text-gold-500/60">{isArabic ? 'الملكية السيادية' : 'SOVEREIGN OWNERSHIP'}</MonoLabel>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tightest" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'الملكية السيادية (شراء لمرة واحدة)' : 'Sovereign Ownership — One-Time Purchase'}
              </h3>
              <p className="text-silver-400 text-sm mt-2" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'متاح على أي خطة — ادفع مرة واحدة وامتلك الأصل إلى الأبد. ادفع مرة واحدة ← كود مصدري + سند ← احتضن ذاتياً إلى الأبد ← لا رسوم منصة.' : 'Available on ANY plan — pay once and own the asset forever. Pay once → source code + deed → self-host forever → no platform fees.'}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-px bg-white/[0.04]">
              {[
                {
                  price: '$499', titleEn: 'Source Code Package', titleAr: 'حزمة الكود المصدري', planId: 'source_code',
                  features: [
                    [isArabic ? 'تنزيل الكود المصدري الكامل' : 'Complete source code download'],
                    [isArabic ? 'جميع الأصول والملفات مدرجة' : 'All assets and files included'],
                    [isArabic ? 'وثيقة سند الملكية القانونية' : 'Legal ownership deed document'],
                    [isArabic ? 'نشر على أي خادم إلى الأبد' : 'Deploy on any server forever'],
                  ],
                },
                {
                  price: '$999', titleEn: 'Hosted + Ownership', titleAr: 'استضافة + ملكية', planId: 'hosted_ownership',
                  features: [
                    [isArabic ? 'كل شيء في حزمة الكود المصدري' : 'Everything in source code package'],
                    [isArabic ? '12 شهرًا من الاستضافة المُدارة' : '12 months of managed hosting'],
                    [isArabic ? 'تكوين نطاق مخصص' : 'Custom domain configuration'],
                    [isArabic ? 'أمان SSL وشبكة توصيل المحتوى' : 'SSL security and CDN included'],
                  ],
                },
                {
                  price: '$1,999', titleEn: 'Lifetime Enterprise', titleAr: 'مؤسسي مدى الحياة', planId: 'lifetime_enterprise',
                  features: [
                    [isArabic ? 'كل شيء في حزمة الاستضافة' : 'Everything in hosted package'],
                    [isArabic ? 'تحديثات برنامج مدى الحياة' : 'Lifetime software updates'],
                    [isArabic ? 'دعم عملاء أولوي' : 'Priority customer support'],
                    [isArabic ? 'مساعدة كاملة في الترحيل' : 'Full migration assistance'],
                  ],
                },
              ].map((pkg) => (
                <div key={pkg.planId} className="bg-[#050505] p-6 flex flex-col">
                  <div className="text-4xl font-black text-gold-400 mb-1 tracking-tightest">{pkg.price}</div>
                  <div className="font-bold text-white mb-4 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                    {isArabic ? pkg.titleAr : pkg.titleEn}
                  </div>
                  <ul className="space-y-2 text-silver-400 text-sm mb-6 flex-1" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                    {pkg.features.map(([f], fi) => (
                      <li key={fi} className="flex items-start gap-2">
                        <span className="text-gold-500 flex-shrink-0">&#10003;</span>{f}
                      </li>
                    ))}
                  </ul>
                  <div className="space-y-2">
                    <PayPalButton planId={pkg.planId} label={`Buy Now — ${pkg.price}`} />
                    <CardButton href={`mailto:info@marketersassets.com?subject=${encodeURIComponent((isArabic ? pkg.titleAr : pkg.titleEn) + ' - Card Payment')}`}>
                      {isArabic ? 'الدفع ببطاقة' : 'Pay by Card'}
                    </CardButton>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 text-center border-t border-gold-500/10">
              <p className="text-silver-500 text-xs" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic
                  ? 'هذه ملكية قابلة للاستضافة الذاتية. أسعار مبكرة للشركاء الاستراتيجيين فقط.'
                  : 'Self-hostable ownership. You handle hosting/compute after one-time payment. Early pricing for strategic partners only.'}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-black to-red-900/10 border border-gold-500/20 p-8 sm:p-10 mb-10">
            <h3 className="text-2xl sm:text-3xl font-black text-gold-400 mb-4 text-center tracking-tightest" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'جاهز للتوقف عن الاستئجار والبدء في الامتلاك؟' : 'Ready to Stop Renting and Start Owning?'}
            </h3>
            <p className="text-silver-300 text-center mb-8 max-w-2xl mx-auto" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'انضم إلى المشغلين الذين يبنون إمبراطوريات تسويقية سيادية. احصل على وصول فوري لجميع الوحدات الـ 34.'
                : 'Join the operators building sovereign marketing empires. Get immediate access to all 34 modules and start generating unlimited marketing assets today.'}
            </p>
            <div className="text-center max-w-xs mx-auto mb-6">
              <PlanButton to="/plans/elite">
                {isArabic ? 'احصل على وصول فوري — $220/mo' : 'Get Instant Access — $220/mo'}
              </PlanButton>
              <p className="text-silver-500 text-xs mt-2" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'الخطة الأكثر شعبية — قم بالترقية أو التبديل في أي وقت' : 'Most popular plan — upgrade or switch anytime'}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              {[
                isArabic ? 'دفع آمن' : 'Secure Payment',
                isArabic ? 'ضمان 30 يوم' : '30-Day Guarantee',
                isArabic ? 'وصول فوري' : 'Instant Access',
              ].map((label) => (
                <div key={label} className="flex items-center gap-2 text-silver-300 text-sm">
                  <Shield size={14} className="text-gold-500" />
                  <span style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{label}</span>
                </div>
              ))}
            </div>
            <div className="bg-gradient-to-r from-gold-600 to-gold-500 text-black p-6 sm:p-8 rounded-xl text-center">
              <div className="font-black text-xl sm:text-2xl mb-3" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'ضمان الاحتفاظ بالأصول' : 'KEEP THE ASSETS GUARANTEE'}
              </div>
              <p className="text-base" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic
                  ? 'ضمان استرداد الأموال خلال 30 يوماً. غير راضٍ؟ احصل على استرداد كامل واحتفظ بكل ما أنشأته.'
                  : '30-day money-back guarantee. Export and keep all your code. Not satisfied? Full refund and keep everything you created.'}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <div className="bento-card p-6">
              <h4 className="text-lg font-black text-white mb-5 tracking-tightest" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'فحص الواقع' : 'The Reality Check'}
              </h4>
              <ul className="space-y-3">
                {[
                  { en: 'Why 6–10 subs? → One platform replaces them → savings buy true ownership.', ar: 'لماذا 6–10 اشتراكات؟ ← منصة واحدة تستبدلها.' },
                  { en: 'We charge upfront → no lock-in billing.', ar: 'نحن نفرض رسوماً مقدمًا ← لا فواتير قيد.' },
                  { en: 'Unrestricted: removes layers that kill copy.', ar: 'غير مقيد: يزيل الطبقات التي تقتل النصوص.' },
                  { en: 'Guarantee: 30-day keep-assets refund on subs.', ar: 'ضمان: استرداد 30 يوم مع الاحتفاظ بالأصول.' },
                  { en: 'No hidden catches.', ar: 'لا حيل خفية.' },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-gold-500 flex-shrink-0 mt-0.5">&#10003;</span>
                    <span className="text-silver-400 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                      {isArabic ? item.ar : item.en}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bento-card p-6 overflow-x-auto">
              <h4 className="text-lg font-black text-white mb-5 tracking-tightest" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'مجموعتك مقابل الملكية' : 'Your Stack vs Ownership'}
              </h4>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="pb-3 text-left text-silver-500 font-medium" style={{ textAlign: isArabic ? 'right' : 'left', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{isArabic ? 'الحالي' : 'Current'}</th>
                    <th className="pb-3 text-left text-gold-400 font-bold" style={{ textAlign: isArabic ? 'right' : 'left', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{isArabic ? 'أصول المسوقين' : 'Marketers Assets'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {[
                    { en: ['6–10 fragmented subs', '34 modules included'], ar: ['6–10 اشتراكات مجزأة', '34 وحدة مدرجة'] },
                    { en: ['Limits + fees', 'Unlimited everything'], ar: ['حدود + رسوم', 'كل شيء غير محدود'] },
                    { en: ['$500–$1,500/mo', '$499+ one-time'], ar: ['500–1,500 دولار/شهر', '499+ دولار مرة واحدة'] },
                    { en: ['$6k–$18k/year', '$0/year after'], ar: ['6,000–18,000 دولار/سنة', '0 دولار/سنة بعد ذلك'] },
                  ].map((row, i) => (
                    <tr key={i}>
                      <td className="py-3 text-silver-500 text-xs" style={{ textAlign: isArabic ? 'right' : 'left', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                        {isArabic ? row.ar[0] : row.en[0]}
                      </td>
                      <td className="py-3 text-gold-400 font-bold text-xs" style={{ textAlign: isArabic ? 'right' : 'left', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                        {isArabic ? row.ar[1] : row.en[1]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <InstitutionalDirective isArabic={isArabic} />
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-8 pb-16" id="auth-panel">
          <div className="spotlight-red relative rounded-2xl bento-card p-8 sm:p-12 max-w-md mx-auto">
            <div className="text-center mb-6">
              <MonoLabel className="text-silver-500 mb-2 block">
                {isSignUp ? (isArabic ? 'حساب جديد' : 'CREATE ACCOUNT') : (isArabic ? 'الدخول للمنصة' : 'OPERATOR LOGIN')}
              </MonoLabel>
              <h3 className="text-2xl font-black text-white tracking-tightest" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isSignUp
                  ? (isArabic ? 'احصل على البيان السيادي' : 'Get The Sovereign Manifesto')
                  : (isArabic ? 'تسجيل الدخول' : 'Enter Command Center')}
              </h3>
            </div>

            <form onSubmit={handleAuth} className="space-y-3">
              <input
                type="email"
                placeholder={isArabic ? 'البريد الإلكتروني' : 'Email'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/[0.04] border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-gold-500/50 transition text-sm"
                required
              />
              <input
                type="password"
                placeholder={isArabic ? 'كلمة المرور' : 'Password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/[0.04] border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-gold-500/50 transition text-sm"
                required
              />
              {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-2 rounded-lg text-sm">
                  {error}
                </div>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-black py-4 rounded-xl text-sm tracking-wide transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (isArabic ? 'جارٍ المعالجة...' : 'Processing...') : (
                  isSignUp
                    ? <>{isArabic ? 'إطلاق نظام التسويق' : 'Launch My Marketing OS'} <ChevronRight size={16} /></>
                    : <>{isArabic ? 'الدخول إلى مركز القيادة' : 'Enter Command Center'} <ChevronRight size={16} /></>
                )}
              </button>
            </form>

            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="mt-4 w-full text-gold-500 hover:text-gold-400 text-sm transition text-center underline underline-offset-4"
            >
              {isSignUp
                ? (isArabic ? 'لديك حساب؟ سجّل الدخول' : 'Already have an account? Sign In')
                : (isArabic ? 'ليس لديك حساب؟ أنشئ واحداً' : "Don't have an account? Sign Up")}
            </button>

            {isSignUp && (
              <p className="mt-4 text-silver-500 text-xs text-center" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'رد بـ "تم" على أول بريد → افتح الوحدة الإضافية' : 'Reply "Got it" to first email → unlock bonus module'}
              </p>
            )}
          </div>
        </section>

        <footer className="border-t border-white/[0.06] py-12" dir={isArabic ? 'rtl' : 'ltr'}>
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mb-10">
              <div>
                <Logo size="md" className="mb-4" />
                <p className="text-silver-500 text-sm leading-relaxed" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic
                    ? 'نظام تسويق الذكاء الاصطناعي السيادي — مبني من قِبَل المشغلين، للمشغلين.'
                    : 'Sovereign AI Marketing OS — Built by operators, for operators who refuse to rent their business.'}
                </p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4 text-sm tracking-tight" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? 'روابط سريعة' : 'Quick Links'}
                </h4>
                <div className="space-y-2">
                  {[
                    { to: '/support', en: 'Support Center', ar: 'مركز الدعم' },
                    { to: '/privacy', en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
                    { to: '/terms', en: 'Terms of Service', ar: 'شروط الخدمة' },
                  ].map((link) => (
                    <Link key={link.to} to={link.to} className="block text-silver-500 hover:text-gold-400 text-sm transition" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                      {isArabic ? link.ar : link.en}
                    </Link>
                  ))}
                  <a href="https://docs.marketersassets.com" target="_blank" rel="noopener noreferrer"
                    className="block text-silver-500 hover:text-gold-400 text-sm transition" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                    {isArabic ? 'التوثيق' : 'Documentation'}
                  </a>
                </div>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4 text-sm tracking-tight" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? 'تواصل معنا' : 'Contact'}
                </h4>
                <div className="space-y-2 text-silver-500 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  <p>{isArabic ? 'البريد: ' : 'Email: '}<a href="mailto:info@marketersassets.com" className="text-gold-400 hover:text-gold-300 transition">info@marketersassets.com</a></p>
                  <p>{isArabic ? 'الدعم: ' : 'Support: '}<a href="mailto:support@marketersassets.com" className="text-gold-400 hover:text-gold-300 transition">support@marketersassets.com</a></p>
                  <p>{isArabic ? 'وقت الاستجابة: 24 ساعة' : 'Response time: 24 hours'}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/[0.06] pt-8 space-y-6">
              <div className="bg-red-900/10 border border-red-500/20 p-4 rounded-xl max-w-4xl mx-auto">
                <p className="text-silver-400 text-xs leading-relaxed" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  <strong className="text-red-400 text-sm">{isArabic ? 'إخلاء مسؤولية الأرباح: ' : 'EARNINGS DISCLAIMER: '}</strong>
                  {isArabic
                    ? 'النتائج ليست نموذجية. ستختلف النتائج الفردية وتعتمد على جهدك واستراتيجيتك وظروف السوق. لا يتم تقديم أي مطالبات أو ضمانات دخل.'
                    : 'Results not typical. Individual results will vary and depend on your effort, strategy, and market conditions. No income claims or guarantees are made. All business involves risk and consistent effort.'}
                </p>
              </div>
              <div className="text-center space-y-2">
                <p className="text-silver-600 text-sm">
                  {isArabic ? '© 2026 MarketersAssets.com — جميع الحقوق محفوظة.' : '© 2026 MarketersAssets.com — All rights reserved.'}
                </p>
                <p className="text-gold-500/70 text-sm font-bold" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? 'ملاحظة: أسعار التصدير السيادي مقفلة للأعضاء الـ 100 التاليين فقط.' : 'P.S. Sovereign Export pricing locked for next 100 members only.'}
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <Footer />
      <ClawAssistant />
    </div>
  )
}
