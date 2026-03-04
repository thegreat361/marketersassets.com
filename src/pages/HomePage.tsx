import { useState, useRef, useCallback } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useNavigate, Link } from 'react-router-dom'
import {
  Search, Zap, Radio, Shield, ChevronRight, Globe,
  Cpu, Lock, Mic, Users, Layers
} from 'lucide-react'
import Footer from '../components/Footer'
import Logo from '../components/Logo'
import ClawAssistant from '../components/ClawAssistant'
import AssetMarquee from '../components/AssetMarquee'
import { useLanguage } from '../context/LanguageContext'

function MonoLabel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <span className={`mono-label ${className}`}>{children}</span>
}

function StatBadge({ value, label, isArabic }: { value: string; label: string; isArabic: boolean }) {
  return (
    <div className="stat-card px-5 py-5 text-center">
      <div className="text-4xl font-black text-white mb-1" style={{ letterSpacing: '-0.04em' }}>{value}</div>
      <div style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
        <MonoLabel style={{ color: '#4b5563' }}>{label}</MonoLabel>
      </div>
    </div>
  )
}

function AlignmentButton({ href, children, isArabic }: { href: string; children: React.ReactNode; isArabic: boolean }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-3 font-bold text-sm px-10 py-4 rounded-sm transition-all duration-200"
      style={{
        background: 'transparent',
        border: '1px solid rgba(184,134,11,0.45)',
        color: '#B8860B',
        letterSpacing: isArabic ? '0' : '0.18em',
        fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit',
        textTransform: isArabic ? 'none' : 'uppercase',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement
        el.style.background = 'rgba(184,134,11,0.07)'
        el.style.borderColor = 'rgba(184,134,11,0.75)'
        el.style.color = '#d4a832'
        el.style.boxShadow = '0 0 24px rgba(184,134,11,0.08)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        el.style.background = 'transparent'
        el.style.borderColor = 'rgba(184,134,11,0.45)'
        el.style.color = '#B8860B'
        el.style.boxShadow = 'none'
      }}
    >
      <Shield size={14} />
      {children}
    </a>
  )
}

function InstitutionalDirective({ isArabic }: { isArabic: boolean }) {
  const btnRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = btnRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) * 0.06
    const dy = (e.clientY - cy) * 0.06
    el.style.transform = `translate(${dx}px, ${dy}px)`
  }, [])

  const handleMouseLeave = useCallback(() => {
    if (btnRef.current) btnRef.current.style.transform = 'translate(0,0)'
  }, [])

  return (
    <div
      className="relative py-32 sm:py-40"
      style={{ background: '#080808' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="dot-grid-overlay absolute inset-0" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(184,134,11,0.25), transparent)' }} />
        <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(184,134,11,0.25), transparent)' }} />
      </div>

      <div className="max-w-3xl mx-auto px-6 sm:px-8 relative z-10">
        <div
          className="relative rounded-2xl p-10 sm:p-16 backdrop-blur-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(14,12,8,0.98) 0%, rgba(8,8,8,0.99) 100%)',
            boxShadow: '0 0 0 1px rgba(184,134,11,0.2), 0 40px 80px rgba(0,0,0,0.8)',
            animation: 'borderPulse 4s ease-in-out infinite',
          }}
        >
          <style>{`
            @keyframes borderPulse {
              0%, 100% { box-shadow: 0 0 0 1px rgba(184,134,11,0.2), 0 40px 80px rgba(0,0,0,0.8); }
              50% { box-shadow: 0 0 0 1px rgba(184,134,11,0.45), 0 40px 80px rgba(0,0,0,0.8), 0 0 48px rgba(184,134,11,0.05); }
            }
          `}</style>

          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-px flex-1" style={{ background: 'linear-gradient(to right, transparent, rgba(184,134,11,0.35))' }} />
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full" style={{ background: 'rgba(184,134,11,0.05)', border: '1px solid rgba(184,134,11,0.18)' }}>
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#B8860B' }} />
              <span className="mono-label whitespace-nowrap" style={{ color: '#B8860B' }}>
                {isArabic ? 'بدعوة فقط · عام الأسرة 2026' : 'By Invitation Only · Year of the Family 2026'}
              </span>
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#B8860B' }} />
            </div>
            <div className="h-px flex-1" style={{ background: 'linear-gradient(to left, transparent, rgba(184,134,11,0.35))' }} />
          </div>

          {isArabic ? (
            <>
              <h4 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-center leading-tight"
                style={{ fontFamily: '"Tajawal", sans-serif', letterSpacing: '-0.02em', color: '#e8d5a3' }}>
                التوافق المؤسسي<br />
                <span style={{ color: '#B8860B', fontSize: '0.72em' }}>للبيوت المرموقة في المنطقة</span>
              </h4>
              <div className="w-16 h-px mx-auto mb-8" style={{ background: 'linear-gradient(to right, transparent, #B8860B, transparent)' }} />
              <p className="text-center max-w-xl mx-auto mb-4 leading-relaxed text-base sm:text-lg" style={{ color: '#b8a98c', fontFamily: '"Tajawal", sans-serif' }}>
                للمؤسسات العائلية والعائلات المرموقة في الإمارات، نقدم بنية تحتية للحوكمة الذكية الخاصة. ملكية كاملة للكود المصدري، نشر خاص، لا تبعية لمنصات أجنبية.
              </p>
              <p className="text-center max-w-lg mx-auto mb-12 text-sm" style={{ color: 'rgba(184,134,11,0.45)', fontFamily: '"Tajawal", sans-serif', letterSpacing: '0.05em' }}>
                الوصول مقتصر على الشركاء المؤسسيين عبر مراجعة المهندس الخاص. لا مبيعات عامة. لا استثناءات.
              </p>
              <div ref={btnRef} className="flex justify-center transition-transform duration-300 ease-out">
                <AlignmentButton href="/alignment-review-ar" isArabic={isArabic}>
                  طلب مراجعة التوافق الخاص
                </AlignmentButton>
              </div>
              <p className="text-center mt-8 text-sm font-bold" style={{ color: 'rgba(184,134,11,0.5)', fontFamily: '"Tajawal", sans-serif' }}>
                تفعيل واحد. بيت واحد. إلى الأبد.
              </p>
            </>
          ) : (
            <>
              <h4 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-8 text-center leading-snug"
                style={{ fontFamily: '"Playfair Display", Georgia, serif', letterSpacing: '0.06em', color: '#e8d5a3' }}>
                <span className="block sm:inline">AN INSTITUTIONAL DIRECTIVE</span>
                <span className="hidden sm:inline"> · </span>
                <span className="block sm:inline" style={{ color: '#B8860B', fontSize: '0.72em', letterSpacing: '0.14em' }}>FOR THE REGION'S DISTINGUISHED HOUSES</span>
              </h4>
              <div className="w-16 h-px mx-auto mb-8" style={{ background: 'linear-gradient(to right, transparent, #B8860B, transparent)' }} />
              <p className="text-center max-w-xl mx-auto mb-4 leading-relaxed text-base sm:text-lg" style={{ color: '#b8a98c', fontFamily: '"Playfair Display", Georgia, serif', fontStyle: 'italic' }}>
                The Al Maha Engine is a foundational asset for Houses seeking absolute digital sovereignty. Total white-label exclusivity and regional territory rights. Restricted to aligned houses only.
              </p>
              <p className="text-center max-w-lg mx-auto mb-12 mono-label" style={{ color: 'rgba(184,134,11,0.45)', fontSize: '10px' }}>
                NO PUBLIC SALES. PRIVATE ALIGNMENT REQUIRED. ARCHITECT REVIEW MANDATORY.
              </p>
              <div ref={btnRef} className="flex justify-center transition-transform duration-300 ease-out">
                <AlignmentButton href="mailto:architect@marketersassets.com" isArabic={isArabic}>
                  Request Private Architect Review
                </AlignmentButton>
              </div>
              <p className="text-center mt-8 mono-label" style={{ color: 'rgba(184,134,11,0.45)', fontSize: '10px' }}>
                ONE ACTIVATION. ONE HOUSE. FOREVER.
              </p>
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
    } catch (err: unknown) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen text-white" style={{ background: '#050507' }} dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="noise-overlay" />
      <div className="dot-grid-overlay fixed inset-0 pointer-events-none z-0" style={{ opacity: 0.4 }} />

      <div className="relative z-10">

        <div
          className="text-center py-2 px-4"
          style={{
            background: 'rgba(184,134,11,0.05)',
            borderBottom: '1px solid rgba(184,134,11,0.12)',
            fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit',
          }}
        >
          <span className="mono-label" style={{ color: 'rgba(184,134,11,0.7)', fontSize: 10 }}>
            {isArabic
              ? 'وصول خاص فقط — مراجعة التوافق من المهندس مطلوبة — ليست منصة SaaS عادية'
              : 'BY PRIVATE INVITATION ONLY — ARCHITECT REVIEW REQUIRED FOR ALIGNMENT — NOT A STANDARD SAAS PLATFORM'}
          </span>
        </div>

        <nav className="border-b sticky top-0 z-50" style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(5,5,7,0.85)', backdropFilter: 'blur(20px) saturate(160%)', WebkitBackdropFilter: 'blur(20px) saturate(160%)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
            <Logo size="lg" />
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full" style={{ background: 'rgba(184,134,11,0.06)', border: '1px solid rgba(184,134,11,0.14)' }}>
                <span className="inline-block w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#B8860B' }} />
                <span className="mono-label" style={{ color: 'rgba(184,134,11,0.7)', fontSize: 10 }}>
                  {isArabic ? 'وصول خاص فقط' : 'PRIVATE ACCESS ONLY'}
                </span>
              </div>
              <Link to="/dashboard" className="hidden sm:flex items-center gap-2 text-gray-500 hover:text-gray-300 text-sm transition-colors">
                {isArabic ? 'لوحة التحكم' : 'Operator Access'}
              </Link>
              <button
                onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-gray-500 text-sm transition-all"
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.16)'; (e.currentTarget as HTMLElement).style.color = '#d1d5db' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.color = '' }}
              >
                <Globe size={13} />
                <span className="mono-label">{lang === 'en' ? 'AR' : 'EN'}</span>
              </button>
            </div>
          </div>
        </nav>

        <section className="relative overflow-hidden">
          <div className="orb-teal orb-float" style={{ top: '-200px', left: '-200px', zIndex: 0 }} />
          <div className="orb-amber orb-float-slow" style={{ bottom: '-100px', right: '-150px', zIndex: 0 }} />
          <div className="spotlight-gold absolute inset-0 pointer-events-none" style={{ opacity: 0.5, zIndex: 0 }} />

          <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-24 sm:pt-36 pb-20 sm:pb-32 text-center relative z-10">

            <div className="badge-gold mb-8 reveal">
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#B8860B' }} />
              {isArabic ? 'نظام تسويق الذكاء الاصطناعي السيادي' : 'SOVEREIGN AI MARKETING OS — AL MAHA ENGINE — RESTRICTED ACCESS'}
            </div>

            <h1 className="text-5xl sm:text-7xl md:text-[96px] font-black text-white mb-8 reveal reveal-delay-1" style={{ lineHeight: '0.95', letterSpacing: '-0.04em' }}>
              {isArabic ? (
                <>منصة واحدة.<br /><span className="text-shimmer">كل الأدوات.</span></>
              ) : (
                <>One Platform.<br /><span className="text-shimmer">Every Tool.</span></>
              )}
            </h1>

            <p className="text-lg sm:text-xl mb-3 max-w-2xl mx-auto leading-relaxed reveal reveal-delay-2" style={{ color: '#6b7280', letterSpacing: '-0.01em', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'منصة سيادية واحدة. 34 وحدة مقيدة. سند ملكية كامل. لا اشتراكات. لا إلغاء.'
                : 'One sovereign platform. 41 AI modules. Full ownership deed. No subscriptions. No revocation.'}
            </p>

            <p className="text-sm mb-10 max-w-xl mx-auto reveal reveal-delay-3" style={{ color: 'rgba(184,134,11,0.6)', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'تمويل الدفعة الشهرية الحالية هو ما يصنع الملكية الدائمة التي تنهي الاشتراكات إلى الأبد.'
                : 'Your current monthly bleed funds the one-time ownership that ends subscriptions forever.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-16 reveal reveal-delay-4">
              <a
                href="mailto:architect@marketersassets.com"
                className="btn-glow inline-flex items-center gap-2 font-bold px-8 py-4 rounded-xl text-sm"
                style={{
                  background: 'rgba(184,134,11,0.12)',
                  border: '1px solid rgba(184,134,11,0.5)',
                  color: '#d4a832',
                  letterSpacing: isArabic ? '0' : '0.06em',
                  fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit',
                }}
              >
                <Shield size={16} />
                {isArabic ? 'طلب مراجعة المهندس الخاص' : 'Request Private Architect Review'}
                <ChevronRight size={16} />
              </a>
              <button
                onClick={() => document.getElementById('auth-panel')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 text-sm px-8 py-4 rounded-xl transition-all duration-200"
                style={{ border: '1px solid rgba(255,255,255,0.09)', color: '#6b7280', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.18)'; (e.currentTarget as HTMLElement).style.color = '#9ca3af'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.09)'; (e.currentTarget as HTMLElement).style.color = '#6b7280'; (e.currentTarget as HTMLElement).style.background = 'transparent' }}
              >
                {isArabic ? 'دخول المشغل' : 'Operator Login'}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mb-16">
              <StatBadge value="41" label={isArabic ? 'وحدة ذكاء' : 'AI MODULES'} isArabic={isArabic} />
              <StatBadge value="6" label={isArabic ? 'ركائز أساسية' : 'CORE PILLARS'} isArabic={isArabic} />
              <StatBadge value="6" label={isArabic ? 'منصة إعلان' : 'AD PLATFORMS'} isArabic={isArabic} />
              <StatBadge value="∞" label={isArabic ? 'توليد' : 'GENERATIONS'} isArabic={isArabic} />
            </div>

            <div className="mb-4">
              <MonoLabel className="text-gray-700 block mb-4">{isArabic ? 'أصول تُنتج يومياً في المنصة' : 'ASSETS GENERATED DAILY ON THE PLATFORM'}</MonoLabel>
              <AssetMarquee />
            </div>
          </div>
        </section>

        <section className="relative max-w-5xl mx-auto px-4 sm:px-8 pb-16 sm:pb-24">
          <div className="orb-rose" style={{ top: '50%', left: '50%', transform: 'translate(-50%,-50%)', zIndex: 0 }} />
          <div
            className="relative product-glow rounded-2xl overflow-hidden z-10"
            style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="flex items-center gap-2 px-5 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(0,0,0,0.3)' }}>
              <span className="w-3 h-3 rounded-full" style={{ background: '#ef4444', opacity: 0.7 }} />
              <span className="w-3 h-3 rounded-full" style={{ background: '#f59e0b', opacity: 0.7 }} />
              <span className="w-3 h-3 rounded-full" style={{ background: '#10b981', opacity: 0.7 }} />
              <div className="flex-1 mx-4">
                <div className="mx-auto px-4 py-1 rounded-md text-xs text-center" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: '#4b5563', maxWidth: 260 }}>
                  marketersassets.com/dashboard
                </div>
              </div>
            </div>
            <div className="p-6 sm:p-10 grid sm:grid-cols-3 gap-4">
              {[
                { icon: Zap, label: isArabic ? 'مولد الإعلانات' : 'Ad Generator', value: isArabic ? '1,247 إعلان' : '1,247 ads', color: '#f59e0b' },
                { icon: Mic, label: isArabic ? 'الصوت السيادي' : 'Voice Engine', value: isArabic ? '99 مقطع' : '99 clips', color: '#10b981' },
                { icon: Cpu, label: isArabic ? 'الذكاء غير المقيد' : 'Uncensored AI', value: isArabic ? 'نشط' : 'Active', color: '#14b8a6' },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} className="bento-card p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}15`, border: `1px solid ${item.color}25` }}>
                      <Icon size={18} style={{ color: item.color }} />
                    </div>
                    <div>
                      <div className="text-xs mb-1" style={{ color: '#4b5563' }}>{item.label}</div>
                      <div className="text-lg font-black text-white" style={{ letterSpacing: '-0.03em' }}>{item.value}</div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="px-6 sm:px-10 pb-8 grid grid-cols-3 gap-3">
              {[80, 60, 92].map((w, i) => (
                <div key={i}>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                    <div className="h-full rounded-full" style={{ width: `${w}%`, background: i === 0 ? '#f59e0b' : i === 1 ? '#10b981' : '#14b8a6', boxShadow: `0 0 8px ${i === 0 ? '#f59e0b' : i === 1 ? '#10b981' : '#14b8a6'}60` }} />
                  </div>
                  <div className="mt-1 text-right" style={{ color: '#374151', fontSize: 10 }}>{w}%</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
          <div className="text-center mb-4 reveal">
            <span className="eyebrow">{isArabic ? 'ترسانة سيادية — معاينة مقيدة' : 'SOVEREIGN ARSENAL — RESTRICTED PREVIEW'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white text-center mb-3 reveal reveal-delay-1" style={{ letterSpacing: '-0.04em', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic ? '6 ركائز لهيمنة التسويق' : '6 Pillars of Marketing Dominance'}
          </h2>
          <p className="text-center mb-12 max-w-xl mx-auto text-sm reveal reveal-delay-2" style={{ color: '#4b5563', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic ? 'متاح بالكامل بعد مراجعة المهندس. معاينة مقيدة للأعضاء المدعوين.' : 'Full access available post-Architect Review. Restricted preview for invited operators.'}
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: Search, color: '#14b8a6',
                titleEn: 'Intelligence', titleAr: 'الذكاء',
                descEn: 'Market research, predictive trend analysis, and SEO optimization to identify winning strategies.',
                descAr: 'أبحاث السوق وتحليل الاتجاهات التنبؤية وتحسين محركات البحث.',
                tag: '8 MODULES',
              },
              {
                icon: Cpu, color: '#f59e0b',
                titleEn: 'Fabrication', titleAr: 'الإنتاج',
                descEn: 'Unlimited content creation engine producing unlimited ad variations, landing pages, and marketing materials.',
                descAr: 'محرك إنشاء محتوى غير محدود ينتج تنويعات متعددة من الإعلانات والصفحات المقصودة.',
                tag: '12 MODULES',
              },
              {
                icon: Radio, color: '#3b82f6',
                titleEn: 'Distribution', titleAr: 'التوزيع',
                descEn: 'Multi-channel automation across email, social, and ad platforms simultaneously.',
                descAr: 'أتمتة متعددة القنوات عبر البريد الإلكتروني ووسائل التواصل ومنصات الإعلانات.',
                tag: '8 MODULES',
              },
              {
                icon: Lock, color: '#B8860B',
                titleEn: 'Fortress', titleAr: 'الحصن',
                descEn: 'Complete ownership system. Export your entire platform with full source code and legal ownership documentation.',
                descAr: 'نظام ملكية كامل. تصدير منصتك بالكامل مع الكود المصدري والوثائق القانونية.',
                tag: '4 MODULES',
                featured: true,
              },
              {
                icon: Zap, color: '#ef4444',
                titleEn: 'Uncensored AI', titleAr: 'الذكاء الاصطناعي غير المقيد',
                descEn: 'Unrestricted direct-response engine. High-conversion copy without safety throttles.',
                descAr: 'محرك استجابة مباشرة غير مقيد. نصوص تحويل عالية الأداء بدون قيود.',
                tag: '5 MODULES',
              },
              {
                icon: Mic, color: '#10b981',
                titleEn: 'Reaction Forge', titleAr: 'صياغة التفاعل',
                descEn: 'HD reaction video creator with PiP overlay. Record, edit in-browser, export sovereign MP4.',
                descAr: 'منشئ فيديو تفاعلي بدقة عالية. سجّل وعدّل في المتصفح، صدّر بصيغة MP4.',
                tag: '4 MODULES',
              },
            ].map((pillar, i) => {
              const Icon = pillar.icon
              return (
                <div
                  key={i}
                  className="bento-card p-6 relative overflow-hidden group"
                  style={pillar.featured ? { border: '1px solid rgba(184,134,11,0.22)', boxShadow: '0 0 0 1px rgba(184,134,11,0.08) inset, 0 16px 48px rgba(0,0,0,0.5), 0 0 40px rgba(184,134,11,0.05)' } : undefined}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: `radial-gradient(circle at 20% 20%, ${pillar.color}0d 0%, transparent 60%)` }} />
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110" style={{ background: `${pillar.color}12`, border: `1px solid ${pillar.color}22` }}>
                      <Icon size={17} style={{ color: pillar.color }} />
                    </div>
                    <h4 className="text-base font-bold text-white mb-2" style={{ letterSpacing: '-0.02em', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                      {isArabic ? pillar.titleAr : pillar.titleEn}
                    </h4>
                    <p className="text-sm mb-5 leading-relaxed" style={{ color: '#4b5563', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                      {isArabic ? pillar.descAr : pillar.descEn}
                    </p>
                    <div className="flex items-center justify-between">
                      <MonoLabel style={{ color: pillar.color, opacity: 0.7 }}>{pillar.tag}</MonoLabel>
                      <span className="mono-label text-gray-700" style={{ fontSize: 9 }}>
                        {isArabic ? 'متاح بعد المراجعة' : 'POST-REVIEW'}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-8 bento-card p-5 text-center">
            <p className="text-sm" style={{ color: '#4b5563', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'هذه بنية تحتية للبيوت الجادة. ليست SaaS للجمهور العام.'
                : 'This is infrastructure for serious houses. Not mass-market SaaS. Final configuration via Architect Review.'}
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
                  <div className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.05] flex items-center justify-center text-gray-600">
                    <Icon size={15} />
                  </div>
                  <MonoLabel className="text-gray-500">{isArabic ? f.arL : f.enL}</MonoLabel>
                  <p className="text-gray-700 text-xs leading-snug" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                    {isArabic ? f.arD : f.enD}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        <div className="section-divider" />

        <section className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
          <div className="text-center mb-4 reveal">
            <span className="eyebrow">{isArabic ? 'مؤشرات الدخول' : 'ENTRY INDICATORS'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white text-center mb-4 reveal reveal-delay-1" style={{ letterSpacing: '-0.04em', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic ? 'اختر درجة وصولك' : 'Choose Your Access Tier'}
          </h2>
          <p className="text-center mb-3 max-w-xl mx-auto text-sm" style={{ color: '#4b5563', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic
              ? 'جميع التكوينات تتضمن توليداً غير محدود عبر جميع الوحدات الـ 34'
              : 'All configurations include unlimited generations across all 41 AI modules'}
          </p>

          <div className="bento-card p-4 text-center mb-10 max-w-2xl mx-auto">
            <p className="text-xs leading-relaxed" style={{ color: '#4b5563', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'هذه مؤشرات الدخول فقط. الوصول النهائي وسندات الملكية والشروط تُصدر حصراً عبر مراجعة المهندس الخاص. غير متاح للشراء العام.'
                : 'These are entry indicators only. Final access, ownership deeds, and terms issued exclusively via private Architect Review. Not available for general purchase.'}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              {
                tier: isArabic ? 'المبتدئ' : 'Starter', price: '$120', slug: 'starter',
                tagEn: 'The Creative Engine for solo architects.',
                tagAr: 'محرك الإبداع للمعماريين المستقلين.',
                badge: null, badgeRed: false,
                features: isArabic ? [
                  'مولد صور AI (فائق الدقة)',
                  'منشئ فيديو AI',
                  'كاتب نصوص AI',
                  'تحويل النص لصوت السيادي',
                  'ذكاء اصطناعي غير مقيد',
                  'أتمتة بروتوكول الشبح',
                  'دعم قياسي',
                  'مقعد مستخدم واحد',
                ] : [
                  'AI Image Generator (Ultra-HD)',
                  'AI Video Creator',
                  'AI Script Writer',
                  'Sovereign Voice TTS',
                  'Uncensored AI Chat',
                  'Ghost Protocol Automation',
                  'Standard Support',
                  '1 User Seat',
                ],
              },
              {
                tier: isArabic ? 'الاحترافي' : 'Pro', price: '$179', slug: 'pro',
                tagEn: 'Full creative suite with on-site CRM integration.',
                tagAr: 'الحزمة الإبداعية الكاملة مع تكامل CRM.',
                badge: isArabic ? 'أفضل قيمة' : 'VALUE KING', badgeRed: true,
                features: isArabic ? [
                  'كل شيء في الخطة المبتدئة',
                  'نظام CRM السيادي',
                  'تتبع العملاء وخط الأنابيب',
                  'أتمتة التسويق',
                  'منصة إطلاق الإعلانات (Meta, Google, TikTok)',
                  'مدير المكتب AI',
                  'قائمة انتظار تصيير أولوية',
                  'مقعد مستخدم واحد',
                ] : [
                  'Everything in Starter',
                  'Sovereign CRM',
                  'Lead Capture & Pipeline Tracking',
                  'Marketing Automation',
                  'Ad Launcher (Meta, Google, TikTok)',
                  'AI Office Manager',
                  'Priority Rendering Queue',
                  '1 User Seat',
                ],
              },
              {
                tier: isArabic ? 'النخبة' : 'Elite', price: '$220', slug: 'elite',
                tagEn: 'The complete Sovereign OS for power users.',
                tagAr: 'نظام التشغيل السيادي الكامل للمستخدمين المتقدمين.',
                badge: isArabic ? 'الأكثر شعبية' : 'MOST POPULAR', badgeRed: false,
                featured: true,
                features: isArabic ? [
                  'كل شيء في الخطة الاحترافية',
                  'محرك محتوى تنبؤي',
                  'الخزينة — أمان ضد التجسس',
                  'تكامل نطاق مخصص',
                  'توليد الموسيقى والصوت بالذكاء الاصطناعي',
                  'مخططات بصرية من النص',
                  'مستخدم واحد (غير مقيد)',
                ] : [
                  'Everything in Pro',
                  'Predictive Content Engine',
                  'The Vault — Anti-Spyware Security',
                  'Custom Domain Integration',
                  'AI Music & Audio Generator',
                  'Text-to-Visual Charts',
                  'Single User (Unrestricted)',
                ],
              },
              {
                tier: isArabic ? 'الوكالة' : 'Agency', price: '$500', slug: 'agency',
                tagEn: 'Institutional scale for multi-client Houses.',
                tagAr: 'نطاق مؤسسي للبيوت متعددة العملاء.',
                badge: null, badgeRed: false,
                features: isArabic ? [
                  'كل شيء في خطة النخبة',
                  'حسابات فرعية ذات علامة بيضاء',
                  'أدوات تعاون الفريق',
                  'وصول API للبناء المخصص',
                  'إعلانات تلقائية — 100 إعلان على 6 منصات',
                  'منشئ الفيديو التفاعلي',
                  'معماري حساب مخصص',
                  'مقاعد مستخدمين غير محدودة',
                ] : [
                  'Everything in Elite',
                  'White-Label Sub-Accounts',
                  'Team Collaboration Tools',
                  'API Access for Custom Builds',
                  'Ad Autopilot — 100 ads, 6 platforms, 1 click',
                  'Reaction Video Forge',
                  'Dedicated Account Architect',
                  'Unlimited User Seats',
                ],
              },
            ].map((plan) => (
              <div key={plan.slug}
                className="bento-card p-6 flex flex-col relative"
                style={
                  plan.featured
                    ? { border: '1px solid rgba(184,134,11,0.3)', background: 'linear-gradient(160deg, rgba(184,134,11,0.05) 0%, rgba(0,0,0,0) 60%)' }
                    : plan.slug === 'agency'
                    ? { border: '1px solid rgba(239,68,68,0.2)', background: 'linear-gradient(160deg, rgba(239,68,68,0.03) 0%, rgba(0,0,0,0) 60%)' }
                    : undefined
                }
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      className="text-xs font-black tracking-widest px-3 py-1 rounded-full whitespace-nowrap"
                      style={plan.badgeRed
                        ? { background: '#dc2626', color: '#fff' }
                        : { background: '#B8860B', color: '#000' }
                      }
                    >
                      {plan.badge}
                    </span>
                  </div>
                )}
                <MonoLabel className="text-gray-600">{plan.tier}</MonoLabel>
                <div
                  className="text-4xl font-black mt-2 mb-0.5 tracking-tightest"
                  style={{ color: plan.featured ? '#B8860B' : plan.slug === 'agency' ? '#ef4444' : '#fff' }}
                >
                  {plan.price}
                </div>
                <div className="text-gray-700 text-xs mb-3">{isArabic ? 'دولار / شهرياً' : 'USD / month'}</div>
                <p className="text-xs mb-5 leading-relaxed" style={{ color: '#4b5563', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? plan.tagAr : plan.tagEn}
                </p>
                <ul className="space-y-2 flex-1 mb-6">
                  {plan.features.map((feat, fi) => (
                    <li key={fi} className="flex items-start gap-2">
                      <span
                        className="text-xs mt-0.5 flex-shrink-0"
                        style={{ color: plan.featured ? 'rgba(184,134,11,0.6)' : plan.slug === 'agency' ? 'rgba(239,68,68,0.5)' : '#374151' }}
                      >—</span>
                      <span className="text-gray-500 text-xs leading-snug" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{feat}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="mailto:architect@marketersassets.com"
                  className="block w-full py-3 px-6 rounded-sm text-center text-xs transition-all duration-200"
                  style={plan.slug === 'agency' ? {
                    border: '1px solid rgba(239,68,68,0.3)',
                    color: 'rgba(239,68,68,0.7)',
                    letterSpacing: '0.1em',
                    fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit',
                  } : {
                    border: '1px solid rgba(184,134,11,0.2)',
                    color: 'rgba(184,134,11,0.6)',
                    letterSpacing: '0.1em',
                    fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    if (plan.slug === 'agency') {
                      el.style.borderColor = 'rgba(239,68,68,0.6)'; el.style.color = '#ef4444'; el.style.background = 'rgba(239,68,68,0.05)'
                    } else {
                      el.style.borderColor = 'rgba(184,134,11,0.5)'; el.style.color = '#B8860B'; el.style.background = 'rgba(184,134,11,0.05)'
                    }
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    if (plan.slug === 'agency') {
                      el.style.borderColor = 'rgba(239,68,68,0.3)'; el.style.color = 'rgba(239,68,68,0.7)'; el.style.background = 'transparent'
                    } else {
                      el.style.borderColor = 'rgba(184,134,11,0.2)'; el.style.color = 'rgba(184,134,11,0.6)'; el.style.background = 'transparent'
                    }
                  }}
                >
                  {isArabic ? 'طلب مراجعة التوافق' : 'REQUEST ALIGNMENT REVIEW'}
                </a>
              </div>
            ))}
          </div>

          <div className="rounded-xl overflow-hidden mb-10" style={{ border: '1px solid rgba(184,134,11,0.12)', background: 'rgba(184,134,11,0.02)' }}>
            <div className="p-6 sm:p-8" style={{ borderBottom: '1px solid rgba(184,134,11,0.08)' }}>
              <MonoLabel style={{ color: 'rgba(184,134,11,0.4)', display: 'block', marginBottom: 8 } as React.CSSProperties}>{isArabic ? 'الملكية السيادية' : 'SOVEREIGN OWNERSHIP — ONE-TIME OWNERSHIP UPGRADE'}</MonoLabel>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tightest" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'الملكية السيادية — شراء لمرة واحدة' : 'Sovereign Ownership — One-Time Purchase'}
              </h3>
              <p className="text-sm mt-2" style={{ color: '#4b5563', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic
                  ? 'ادفع مرة واحدة وامتلك الأصل إلى الأبد. كود مصدري + سند + استضافة ذاتية إلى الأبد. لا رسوم منصة.'
                  : 'Pay once → source code + deed → self-host forever → no platform fees. True ownership, not access.'}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,0.03)' }}>
              {[
                {
                  price: '$499', titleEn: 'Source Code Package', titleAr: 'حزمة الكود المصدري', planId: 'source_code',
                  features: [
                    isArabic ? 'تنزيل الكود المصدري الكامل' : 'Complete source code download',
                    isArabic ? 'جميع الأصول والملفات' : 'All assets and files included',
                    isArabic ? 'وثيقة سند الملكية القانونية' : 'Legal ownership deed document',
                    isArabic ? 'نشر على أي خادم إلى الأبد' : 'Deploy on any server forever',
                  ],
                },
                {
                  price: '$999', titleEn: 'Hosted + Ownership', titleAr: 'استضافة + ملكية', planId: 'hosted_ownership',
                  features: [
                    isArabic ? 'كل شيء في الكود المصدري' : 'Everything in source code',
                    isArabic ? '12 شهر استضافة مُدارة' : '12 months managed hosting',
                    isArabic ? 'تكوين نطاق مخصص' : 'Custom domain configuration',
                    isArabic ? 'SSL وشبكة CDN' : 'SSL + CDN included',
                  ],
                },
                {
                  price: '$1,999', titleEn: 'Lifetime Enterprise', titleAr: 'مؤسسي مدى الحياة', planId: 'lifetime_enterprise',
                  features: [
                    isArabic ? 'كل شيء في الاستضافة' : 'Everything in hosted',
                    isArabic ? 'تحديثات مدى الحياة' : 'Lifetime software updates',
                    isArabic ? 'دعم عملاء أولوي' : 'Priority support',
                    isArabic ? 'مساعدة كاملة في الترحيل' : 'Full migration assistance',
                  ],
                },
              ].map((pkg) => (
                <div key={pkg.planId} className="p-6 flex flex-col" style={{ background: '#030303' }}>
                  <div className="text-4xl font-black mb-1 tracking-tightest" style={{ color: '#B8860B' }}>{pkg.price}</div>
                  <div className="font-bold text-white mb-4 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                    {isArabic ? pkg.titleAr : pkg.titleEn}
                  </div>
                  <ul className="space-y-2 text-sm mb-6 flex-1">
                    {pkg.features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-2">
                        <span style={{ color: 'rgba(184,134,11,0.5)' }} className="flex-shrink-0">—</span>
                        <span style={{ color: '#4b5563', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="mailto:architect@marketersassets.com"
                    className="block w-full py-3 px-6 text-center text-xs rounded-sm transition-all duration-200"
                    style={{
                      border: '1px solid rgba(184,134,11,0.25)',
                      color: 'rgba(184,134,11,0.7)',
                      letterSpacing: '0.1em',
                      fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(184,134,11,0.55)'; (e.currentTarget as HTMLElement).style.background = 'rgba(184,134,11,0.05)'; (e.currentTarget as HTMLElement).style.color = '#B8860B' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(184,134,11,0.25)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'rgba(184,134,11,0.7)' }}
                  >
                    {isArabic ? 'طلب مراجعة التوافق' : 'REQUEST ALIGNMENT REVIEW'}
                  </a>
                </div>
              ))}
            </div>

            <div className="p-5 text-center" style={{ borderTop: '1px solid rgba(184,134,11,0.08)' }}>
              <p className="text-xs" style={{ color: '#374151', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic
                  ? 'هذه ملكية قابلة للاستضافة الذاتية. التكوين النهائي والوصول وسندات الملكية حصراً عبر مراجعة المهندس.'
                  : 'Self-hostable ownership. Final configuration and access via Architect Review. Not available for general purchase.'}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <div className="bento-card p-6">
              <h4 className="text-lg font-black text-white mb-5 tracking-tightest" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'فحص الواقع المؤسسي — للمشغلين المتميزين فقط' : 'Institutional Reality Check — For Distinguished Operators'}
              </h4>
              <ul className="space-y-3">
                {[
                  { en: 'Why 6–10 subs? One platform replaces them. Savings fund true ownership.', ar: 'لماذا 6–10 اشتراكات؟ منصة واحدة تستبدلها.' },
                  { en: 'Upfront cost. No lock-in. No recurring billing after ownership.', ar: 'تكلفة مقدمة. لا قيد. لا فواتير متكررة بعد الملكية.' },
                  { en: 'Unrestricted AI: removes the layers that throttle performance copy.', ar: 'ذكاء اصطناعي غير مقيد: يزيل الطبقات التي تكبح النصوص.' },
                  { en: 'This is infrastructure for serious houses. Not mass-market SaaS.', ar: 'هذه بنية تحتية للبيوت الجادة. ليست SaaS للجمهور العام.' },
                  { en: '30-day keep-assets guarantee on subscriptions.', ar: 'ضمان 30 يوم مع الاحتفاظ بالأصول على الاشتراكات.' },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span style={{ color: 'rgba(184,134,11,0.45)' }} className="flex-shrink-0 mt-0.5">—</span>
                    <span className="text-sm" style={{ color: '#4b5563', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                      {isArabic ? item.ar : item.en}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bento-card p-6 overflow-x-auto">
              <h4 className="text-lg font-black text-white mb-5 tracking-tightest" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'الواقع الحالي مقابل الملكية السيادية' : 'Current Reality vs Sovereign Ownership'}
              </h4>
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <th className="pb-3 font-medium text-left" style={{ color: '#374151', textAlign: isArabic ? 'right' : 'left', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{isArabic ? 'الحالي' : 'Current'}</th>
                    <th className="pb-3 font-bold text-left" style={{ color: 'rgba(184,134,11,0.7)', textAlign: isArabic ? 'right' : 'left', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{isArabic ? 'أصول المسوقين' : 'Marketers Assets'}</th>
                  </tr>
                </thead>
                <tbody style={{ borderTop: '1px solid rgba(255,255,255,0.02)' }}>
                  {[
                    { en: ['6–10 fragmented subs', '41 modules. One ownership deed.'], ar: ['6–10 اشتراكات مجزأة', '41 وحدة. سند ملكية واحد.'] },
                    { en: ['Limits + fees + censorship', 'Unlimited. Unrestricted.'], ar: ['حدود + رسوم + رقابة', 'غير محدود. غير مقيد.'] },
                    { en: ['$500–$1,500/mo forever', '$499+ one-time. $0 after.'], ar: ['500–1,500 دولار/شهر إلى الأبد', '499+ دولار مرة. ثم صفر.'] },
                    { en: ['$6k–$18k/year, no equity', '$0/year after. You own the asset.'], ar: ['6–18 ألف دولار/سنة، لا ملكية', '0 دولار/سنة. أنت تملك الأصل.'] },
                  ].map((row, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td className="py-3 text-xs" style={{ color: '#374151', textAlign: isArabic ? 'right' : 'left', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                        {isArabic ? row.ar[0] : row.en[0]}
                      </td>
                      <td className="py-3 font-bold text-xs" style={{ color: 'rgba(184,134,11,0.65)', textAlign: isArabic ? 'right' : 'left', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                        {isArabic ? row.ar[1] : row.en[1]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-xs mt-4" style={{ color: '#1f2937', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? '* التكوين النهائي عبر مراجعة المهندس فقط.' : '* Final configuration via Architect Review only.'}
              </p>
            </div>
          </div>

          <InstitutionalDirective isArabic={isArabic} />
        </section>

        <div className="section-divider" />

        <section className="max-w-6xl mx-auto px-4 sm:px-8 pb-16 pt-16" id="auth-panel">
          <div className="relative rounded-xl bento-card p-8 sm:p-12 max-w-md mx-auto reveal">
            <div className="text-center mb-6">
              <MonoLabel className="text-gray-600 mb-2 block">
                {isSignUp ? (isArabic ? 'حساب جديد' : 'CREATE ACCOUNT') : (isArabic ? 'الدخول للمنصة' : 'OPERATOR LOGIN')}
              </MonoLabel>
              <h3 className="text-2xl font-black text-white tracking-tightest" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isSignUp
                  ? (isArabic ? 'احصل على البيان السيادي' : 'Access Command Center')
                  : (isArabic ? 'تسجيل الدخول' : 'Enter Command Center')}
              </h3>
            </div>

            <form onSubmit={handleAuth} className="space-y-3">
              <input
                type="email"
                placeholder={isArabic ? 'البريد الإلكتروني' : 'Email'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-premium"
                style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}
                required
              />
              <input
                type="password"
                placeholder={isArabic ? 'كلمة المرور' : 'Password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-premium"
                style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}
                required
              />
              {error && (
                <div className="border border-red-500/20 text-red-500 px-4 py-2 rounded-sm text-xs" style={{ background: 'rgba(239,68,68,0.05)' }}>
                  {error}
                </div>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full font-black py-4 rounded-sm text-sm tracking-wide transition-all duration-200 disabled:opacity-40 flex items-center justify-center gap-2"
                style={{
                  background: 'rgba(184,134,11,0.1)',
                  border: '1px solid rgba(184,134,11,0.35)',
                  color: '#B8860B',
                  letterSpacing: '0.1em',
                  fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit',
                }}
                onMouseEnter={e => { if (!loading) { (e.currentTarget as HTMLElement).style.background = 'rgba(184,134,11,0.18)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(184,134,11,0.6)' }}}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(184,134,11,0.1)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(184,134,11,0.35)' }}
              >
                {loading ? (isArabic ? 'جارٍ المعالجة...' : 'Processing...') : (
                  isSignUp
                    ? <>{isArabic ? 'الوصول إلى مركز القيادة' : 'Access Command Center'} <ChevronRight size={16} /></>
                    : <>{isArabic ? 'الدخول إلى مركز القيادة' : 'Enter Command Center'} <ChevronRight size={16} /></>
                )}
              </button>
            </form>

            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="mt-4 w-full text-sm transition text-center"
              style={{ color: 'rgba(184,134,11,0.5)', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.8)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.5)')}
            >
              {isSignUp
                ? (isArabic ? 'لديك حساب؟ سجّل الدخول' : 'Already have an account? Sign In')
                : (isArabic ? 'ليس لديك حساب؟ أنشئ واحداً' : "Don't have an account? Sign Up")}
            </button>
          </div>
        </section>

        <footer className="border-t py-12" style={{ borderColor: 'rgba(255,255,255,0.04)' }} dir={isArabic ? 'rtl' : 'ltr'}>
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mb-10">
              <div>
                <Logo size="md" className="mb-4" />
                <p className="text-sm leading-relaxed" style={{ color: '#374151', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic
                    ? 'نظام تسويق الذكاء الاصطناعي السيادي — مبني من قِبَل المشغلين، للمشغلين.'
                    : 'Sovereign AI Marketing OS — Built by operators, for operators who refuse to rent their business.'}
                </p>
                <div className="mt-4 flex items-center gap-2 px-3 py-1.5 rounded-sm w-fit" style={{ background: 'rgba(184,134,11,0.04)', border: '1px solid rgba(184,134,11,0.1)' }}>
                  <span className="mono-label" style={{ color: 'rgba(184,134,11,0.4)', fontSize: 9 }}>
                    {isArabic ? 'وصول خاص فقط' : 'PRIVATE ACCESS ONLY — AL MAHA ENGINE'}
                  </span>
                </div>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? 'روابط سريعة' : 'Quick Links'}
                </h4>
                <div className="space-y-2">
                  {[
                    { to: '/support', en: 'Support Center', ar: 'مركز الدعم' },
                    { to: '/privacy', en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
                    { to: '/terms-and-conditions', en: 'Terms of Service', ar: 'شروط الخدمة' },
                  ].map((link) => (
                    <Link key={link.to} to={link.to} className="block text-sm transition" style={{ color: '#374151', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.7)')}
                      onMouseLeave={e => (e.currentTarget.style.color = '#374151')}>
                      {isArabic ? link.ar : link.en}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4 text-sm" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? 'تواصل معنا' : 'Contact'}
                </h4>
                <div className="space-y-2 text-sm" style={{ color: '#374151', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  <p><a href="mailto:architect@marketersassets.com" className="transition" style={{ color: 'rgba(184,134,11,0.6)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#B8860B')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.6)')}>architect@marketersassets.com</a></p>
                  <p><a href="mailto:support@marketersassets.com" className="transition" style={{ color: '#374151' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.5)')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#374151')}>support@marketersassets.com</a></p>
                  <p style={{ color: '#1f2937' }}>{isArabic ? 'وقت الاستجابة: 24 ساعة' : 'Response: 24 hours'}</p>
                </div>
              </div>
            </div>

            <div className="pt-8 space-y-5" style={{ borderTop: '1px solid rgba(255,255,255,0.03)' }}>
              <div className="p-4 rounded-sm max-w-4xl mx-auto" style={{ background: 'rgba(239,68,68,0.03)', border: '1px solid rgba(239,68,68,0.08)' }}>
                <p className="text-xs leading-relaxed" style={{ color: '#374151', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  <strong style={{ color: '#6b7280' }}>{isArabic ? 'إخلاء مسؤولية الأرباح: ' : 'EARNINGS DISCLAIMER: '}</strong>
                  {isArabic
                    ? 'النتائج ليست نموذجية. ستختلف النتائج الفردية وتعتمد على جهدك واستراتيجيتك وظروف السوق.'
                    : 'Results not typical. Individual results will vary and depend on your effort, strategy, and market conditions. No income claims or guarantees are made.'}
                </p>
              </div>

              <div className="text-center space-y-3">
                <div className="flex items-center justify-center gap-4 mb-2">
                  <div className="h-px flex-1 max-w-xs" style={{ background: 'rgba(184,134,11,0.08)' }} />
                  <span className="mono-label" style={{ color: 'rgba(184,134,11,0.3)', fontSize: 9 }}>
                    {isArabic ? 'توجيه مؤسسي' : 'AN INSTITUTIONAL DIRECTIVE'}
                  </span>
                  <div className="h-px flex-1 max-w-xs" style={{ background: 'rgba(184,134,11,0.08)' }} />
                </div>
                <p className="text-xs" style={{ color: '#1f2937' }}>
                  {isArabic ? '© 2026 MarketersAssets.com — جميع الحقوق محفوظة.' : '© 2026 MarketersAssets.com — All rights reserved.'}
                </p>
                <p className="text-xs font-bold" style={{ color: 'rgba(184,134,11,0.3)', fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic
                    ? 'لا مبيعات عامة. وصول خاص فقط. مقيد للبيوت المتوافقة فقط.'
                    : 'No public sales. Private alignment required. Restricted to aligned houses only.'}
                </p>
                <div className="flex items-center justify-center gap-2">
                  <span className="inline-block w-1 h-1 rounded-full" style={{ background: 'rgba(184,134,11,0.2)', animation: 'pulse 3s infinite' }} />
                  <span className="mono-label" style={{ color: 'rgba(184,134,11,0.2)', fontSize: 9 }}>
                    {isArabic ? 'فتحات التوافق المحدودة · فرق تدقيق مُقيَّدة' : 'LIMITED ALIGNMENT SLOTS · VETTING QUEUE ACTIVE'}
                  </span>
                  <span className="inline-block w-1 h-1 rounded-full" style={{ background: 'rgba(184,134,11,0.2)', animation: 'pulse 3s infinite' }} />
                </div>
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
