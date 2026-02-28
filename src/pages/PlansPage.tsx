import { useEffect, useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Check, Shield, ChevronRight, ArrowLeft, Zap, Crown, Star, Building2 } from 'lucide-react'
import Logo from '../components/Logo'
import Footer from '../components/Footer'
import ClawAssistant from '../components/ClawAssistant'
import AffiliatePromoCard from '../components/AffiliatePromoCard'
import { PLANS } from '../data/plans'
import { useLanguage } from '../context/LanguageContext'

declare function gtag(...args: unknown[]): void
declare function gtag_report_conversion(url?: string): boolean

const PLAN_ICONS = {
  starter: Zap,
  pro: Star,
  elite: Crown,
  agency: Building2,
}

const COMPARISON = [
  { feature: 'AI Image Generator', featureAr: 'مولد صور AI', starter: true, pro: true, elite: true, agency: true },
  { feature: 'AI Video Creator', featureAr: 'منشئ فيديو AI', starter: true, pro: true, elite: true, agency: true },
  { feature: 'AI Script Writer', featureAr: 'كاتب نصوص AI', starter: true, pro: true, elite: true, agency: true },
  { feature: 'Sovereign CRM', featureAr: 'CRM سيادي', starter: false, pro: true, elite: true, agency: true },
  { feature: 'Lead Pipeline Tracking', featureAr: 'تتبع العملاء', starter: false, pro: true, elite: true, agency: true },
  { feature: 'Predictive Content Engine', featureAr: 'محرك محتوى تنبؤي', starter: false, pro: false, elite: true, agency: true },
  { feature: 'The Vault (Anti-Spyware)', featureAr: 'الخزينة (أمان)', starter: false, pro: false, elite: true, agency: true },
  { feature: 'Custom Domain Integration', featureAr: 'نطاق مخصص', starter: false, pro: false, elite: true, agency: true },
  { feature: 'White-Label Sub-Accounts', featureAr: 'حسابات فرعية', starter: false, pro: false, elite: false, agency: true },
  { feature: 'API Access', featureAr: 'وصول API', starter: false, pro: false, elite: false, agency: true },
  { feature: 'Dedicated Account Architect', featureAr: 'معماري حساب مخصص', starter: false, pro: false, elite: false, agency: true },
  { feature: 'Unlimited User Seats', featureAr: 'مقاعد غير محدودة', starter: false, pro: false, elite: false, agency: true },
]

export default function PlansPage() {
  const { isArabic } = useLanguage()
  const location = useLocation()

  const isAdTraffic = useMemo(() => {
    const params = new URLSearchParams(location.search)
    const adParams = ['utm_source', 'utm_medium', 'utm_campaign', 'gclid', 'fbclid', 'ref', 'ad', 'src']
    return adParams.some(p => params.has(p))
  }, [location.search])

  useEffect(() => {
    if (typeof gtag === 'function') {
      gtag('event', 'conversion', { send_to: 'AW-17813267647/64mvCNfCiOIbEL_Jg65C' })
    }
  }, [])

  return (
    <div className="min-h-screen bg-black" dir={isArabic ? 'rtl' : 'ltr'}>
      <nav className="py-5 px-4 sm:px-8 border-b border-gold-500/20 sticky top-0 bg-black/95 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/">
            <Logo size="md" />
          </Link>
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-400 hover:text-gold-400 text-sm font-bold transition"
          >
            <ArrowLeft size={14} />
            {isArabic ? 'الرئيسية' : 'Home'}
          </Link>
        </div>
      </nav>

      <section className="pt-20 pb-12 px-4 sm:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold-500/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-gold-500/40 to-transparent" />

        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
            <span className="text-gold-400 text-xs font-bold tracking-widest uppercase">
              {isArabic ? 'اختر مستواك' : 'Choose Your Tier'}
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-black text-white mb-4 leading-none tracking-tight">
            {isArabic ? (
              <>خطط <span className="text-gold-400">السيادة</span></>
            ) : (
              <>Sovereign <span className="text-gold-400">Plans</span></>
            )}
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic
              ? 'من المبدع المنفرد إلى الوكالة المؤسسية — اختر المستوى الذي يناسب طموحك.'
              : 'From solo creator to institutional agency — every tier engineered for sovereign dominance.'}
          </p>

          <div className="flex items-center justify-center gap-6 mt-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-gold-500" />
              <span style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'ضمان 30 يوم' : '30-Day Guarantee'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-gold-500" />
              <span style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'إلغاء في أي وقت' : 'Cancel Anytime'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-gold-500" />
              <span style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'دفع آمن' : 'Secure Payment'}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PLANS.map((plan) => {
              const PlanIcon = PLAN_ICONS[plan.id as keyof typeof PLAN_ICONS] || Zap
              const isRed = plan.accentColor === 'red'
              const isElite = plan.slug === 'elite'
              const isAgency = plan.slug === 'agency'

              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col rounded-2xl border transition-all duration-300 group ${
                    isElite
                      ? 'border-gold-500 bg-gradient-to-b from-gold-500/8 to-black'
                      : isAgency
                      ? 'border-red-500/60 bg-gradient-to-b from-red-500/5 to-black'
                      : 'border-white/10 bg-black/60 hover:border-gold-500/40'
                  }`}
                >
                  {isElite && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <div className="bg-gold-500 text-black text-xs font-black tracking-widest px-4 py-1 rounded-full whitespace-nowrap">
                        {isArabic ? 'الأكثر شعبية' : 'MOST POPULAR'}
                      </div>
                    </div>
                  )}
                  {plan.badge && !isElite && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <div className={`text-xs font-black tracking-widest px-4 py-1 rounded-full whitespace-nowrap ${
                        plan.badgeColor === 'red' ? 'bg-red-600 text-white' : 'bg-gold-500 text-black'
                      }`}>
                        {isArabic ? plan.badgeAr : plan.badge}
                      </div>
                    </div>
                  )}

                  <div className="p-7 flex-1 flex flex-col">
                    <div className="mb-5">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                        isRed ? 'bg-red-500/10' : 'bg-gold-500/10'
                      }`}>
                        <PlanIcon size={20} className={isRed ? 'text-red-400' : 'text-gold-400'} />
                      </div>

                      <h2 className={`text-2xl font-black mb-1 ${isRed ? 'text-red-400' : 'text-gold-400'}`} style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                        {isArabic ? plan.nameAr : plan.name}
                      </h2>
                      <p className="text-gray-500 text-sm leading-snug" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                        {isArabic ? plan.taglineAr : plan.tagline}
                      </p>
                    </div>

                    <div className="mb-6">
                      <div className={`text-4xl font-black ${isRed ? 'text-red-400' : 'text-white'}`}>
                        ${plan.price}
                      </div>
                      <div className="text-gray-600 text-sm mt-0.5">
                        {isArabic ? 'دولار/شهر' : 'USD / month'}
                      </div>
                    </div>

                    <ul className="space-y-2.5 mb-6 flex-1">
                      {(isArabic ? plan.featuresAr : plan.features).map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm">
                          <Check size={14} className={`flex-shrink-0 mt-0.5 ${isRed ? 'text-red-400' : 'text-gold-500'}`} />
                          <span className="text-gray-300 leading-snug" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mb-6">
                      <AffiliatePromoCard tier={plan.id as 'starter' | 'pro' | 'elite' | 'agency'} />
                    </div>

                    <Link
                      to={`/plans/${plan.slug}`}
                      className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-black text-sm tracking-wide transition-all duration-200 group-hover:gap-3 ${
                        isElite
                          ? 'bg-gold-500 text-black hover:bg-gold-400'
                          : isAgency
                          ? 'bg-red-600 text-white hover:bg-red-500'
                          : 'border border-gold-500/40 text-gold-400 hover:bg-gold-500/10 hover:border-gold-500'
                      }`}
                      style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}
                    >
                      {isArabic ? 'ابدأ الآن' : 'Get Started'}
                      <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 pb-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center text-white font-black text-2xl sm:text-3xl mb-2 tracking-tight">
            {isArabic ? 'مقارنة المميزات' : 'Feature Comparison'}
          </h2>
          <p className="text-center text-gray-600 text-sm mb-10" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic ? 'اعرف بالضبط ما تحصل عليه في كل مستوى' : 'Know exactly what you get at every tier'}
          </p>

          <div className="rounded-2xl border border-white/8 overflow-hidden">
            <div className="grid grid-cols-5 bg-black/80 border-b border-white/8">
              <div className="p-4 text-xs font-bold text-gray-600 uppercase tracking-widest col-span-1">
                {isArabic ? 'الميزة' : 'Feature'}
              </div>
              {PLANS.map(plan => {
                const isRed = plan.accentColor === 'red'
                return (
                  <div key={plan.id} className="p-4 text-center">
                    <div className={`text-xs font-black tracking-widest uppercase ${isRed ? 'text-red-400' : 'text-gold-400'}`} style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                      {isArabic ? plan.nameAr : plan.name}
                    </div>
                    <div className="text-white font-bold text-sm mt-0.5">${plan.price}</div>
                  </div>
                )
              })}
            </div>

            {COMPARISON.map((row, i) => (
              <div
                key={i}
                className={`grid grid-cols-5 border-b border-white/4 last:border-0 ${
                  i % 2 === 0 ? 'bg-black/20' : 'bg-transparent'
                }`}
              >
                <div className="p-4 text-gray-400 text-sm col-span-1" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? row.featureAr : row.feature}
                </div>
                {(['starter', 'pro', 'elite', 'agency'] as const).map(tier => (
                  <div key={tier} className="p-4 flex items-center justify-center">
                    {row[tier] ? (
                      <div className="w-5 h-5 rounded-full bg-gold-500/10 flex items-center justify-center">
                        <Check size={11} className="text-gold-500" />
                      </div>
                    ) : (
                      <div className="w-1.5 h-0.5 bg-white/10 rounded-full" />
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 pb-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-gradient-to-br from-gold-500/8 via-black to-red-500/5 border border-gold-500/20 rounded-2xl p-10">
            <div className="text-gold-500 text-xs font-black tracking-widest uppercase mb-3" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'الضمان' : 'The Guarantee'}
            </div>
            <h3 className="text-white font-black text-2xl sm:text-3xl mb-3">
              {isArabic ? 'خيارات حزمة التطبيقات' : 'App Bundle Options'}
            </h3>

            <p className="text-gray-400 leading-relaxed mb-6" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic
                ? 'اشترك اليوم. إذا لم تكن راضياً خلال 30 يوماً، احصل على استرداد كامل — واحتفظ بكل الأصول التي أنشأتها.'
                : 'Subscribe today. If you\'re not satisfied within 30 days, get a full refund — and keep every asset you created.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {PLANS.map(plan => (
                <Link
                  key={plan.id}
                  to={`/plans/${plan.slug}`}
                  className={`px-5 py-2.5 rounded-xl text-sm font-black tracking-wide transition-all ${
                    plan.accentColor === 'red'
                      ? 'bg-red-600 text-white hover:bg-red-500'
                      : plan.slug === 'elite'
                      ? 'bg-gold-500 text-black hover:bg-gold-400'
                      : 'border border-gold-500/30 text-gold-400 hover:bg-gold-500/10 hover:border-gold-500/60'
                  }`}
                  style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}
                >
                  {isArabic ? plan.nameAr : plan.name} — ${plan.price}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ClawAssistant autoOpen={isAdTraffic} mdpMode={isAdTraffic} />
    </div>
  )
}
