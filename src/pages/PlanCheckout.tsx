import { useParams, Link, Navigate } from 'react-router-dom'
import { Shield, ChevronRight, ArrowLeft } from 'lucide-react'
import PayPalButton from '../components/PayPalButton'
import Logo from '../components/Logo'
import Footer from '../components/Footer'
import { getPlanBySlug, PLANS } from '../data/plans'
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

export default function PlanCheckout() {
  const { slug } = useParams<{ slug: string }>()
  const { isArabic } = useLanguage()
  const plan = getPlanBySlug(slug || '')

  if (!plan) return <Navigate to="/" replace />

  const isRed = plan.accentColor === 'red'
  const borderColor = isRed ? 'border-red-500' : 'border-gold-500'
  const textColor = isRed ? 'text-red-400' : 'text-gold-400'
  const checkColor = isRed ? 'text-red-400' : 'text-gold-500'

  const otherPlans = PLANS.filter(p => p.slug !== plan.slug)

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900/20 to-red-900/10">
      <nav className="py-6 px-4 sm:px-8 border-b border-gold-500/20">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Logo size="lg" />
          <Link
            to="/plans"
            className="flex items-center gap-2 text-gray-400 hover:text-gold-400 text-sm font-bold transition"
          >
            <ArrowLeft size={15} />
            {isArabic ? 'العودة للخطط' : 'Back to Plans'}
          </Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-12 sm:py-20" dir={isArabic ? 'rtl' : 'ltr'}>
        <div className="text-center mb-12">
          {plan.badge && (
            <div
              className={`inline-block mb-4 px-4 py-1 rounded-full text-xs font-black tracking-widest ${
                plan.badgeColor === 'gold'
                  ? 'bg-gold-500 text-black'
                  : 'bg-red-600 text-white'
              }`}
            >
              {isArabic ? plan.badgeAr : plan.badge}
            </div>
          )}
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-3">
            {isArabic ? plan.nameAr : plan.name}
            <span className={`ml-4 ${textColor}`}>${plan.price}<span className="text-lg font-normal text-gray-500">/mo</span></span>
          </h1>
          <p className={`text-lg ${textColor} max-w-xl mx-auto`} style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic ? plan.taglineAr : plan.tagline}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div className={`bg-black/60 border-2 ${borderColor} rounded-2xl p-8`}>
            <h2 className={`text-xl font-black ${textColor} mb-6 tracking-widest uppercase`} style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
              {isArabic ? 'ما تحصل عليه' : "What's Included"}
            </h2>
            <ul className="space-y-4">
              {(isArabic ? plan.featuresAr : plan.features).map((f, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className={`${checkColor} mt-0.5 flex-shrink-0 text-lg`}>&#10003;</span>
                  <span className="text-gray-200 text-base" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Shield size={14} className={textColor} />
                <span style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{isArabic ? 'دفع آمن' : 'Secure Payment'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={14} className={textColor} />
                <span style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{isArabic ? 'ضمان 30 يوم' : '30-Day Guarantee'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={14} className={textColor} />
                <span style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>{isArabic ? 'إلغاء في أي وقت' : 'Cancel Anytime'}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="bg-black/60 border border-gold-500/20 rounded-2xl p-8">
              <div className="mb-2">
                <div className="text-gray-400 text-sm mb-1" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? 'الإجمالي الشهري' : 'Monthly Total'}
                </div>
                <div className={`text-5xl font-black ${textColor}`}>
                  ${plan.price}
                  <span className="text-lg font-normal text-gray-500 ml-1">{isArabic ? 'دولار/شهر' : 'USD/month'}</span>
                </div>
                <p className="text-gray-500 text-xs mt-2" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? 'يُجدَّد تلقائياً — إلغاء في أي وقت' : 'Auto-renews monthly — cancel anytime'}
                </p>
              </div>

              <div className="mt-6 space-y-3">
                <PayPalButton planId={plan.id} label={`${isArabic ? 'الاشتراك' : 'Subscribe'} — $${plan.price}/mo`} />
                <CardButton
                  href={`mailto:info@marketersassets.com?subject=${encodeURIComponent(plan.name + ' Plan - Card Payment')}`}
                  color={isRed ? 'red' : 'gold'}
                >
                  {isArabic ? 'الدفع ببطاقة' : 'Pay by Card'}
                </CardButton>
              </div>
            </div>

            <div className="bg-gradient-to-r from-gold-600 to-gold-500 text-black p-5 rounded-xl text-center">
              <div className="font-black text-sm mb-1" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic ? 'ضمان الاحتفاظ بالأصول' : 'KEEP THE ASSETS GUARANTEE'}
              </div>
              <p className="text-xs leading-relaxed" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                {isArabic
                  ? 'ضمان استرداد 30 يوماً. غير راضٍ؟ احصل على استرداد كامل واحتفظ بكل ما أنشأته.'
                  : '30-day money-back guarantee. Not satisfied? Full refund, keep everything you created.'}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12">
          <h3 className="text-center text-white font-black text-lg mb-6 tracking-widest uppercase" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
            {isArabic ? 'الخطط الأخرى' : 'Other Plans'}
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {otherPlans.map(p => (
              <Link
                key={p.id}
                to={`/plans/${p.slug}`}
                className="bg-black/40 border border-gold-500/20 hover:border-gold-500/50 rounded-xl p-5 transition group"
              >
                <div className={`text-sm font-black tracking-widest uppercase mb-1 ${p.accentColor === 'red' ? 'text-red-400' : 'text-gold-400'}`} style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? p.nameAr : p.name}
                </div>
                <div className="text-white font-black text-2xl mb-1">${p.price}<span className="text-sm text-gray-500 font-normal">/mo</span></div>
                <p className="text-gray-500 text-xs mb-3" style={{ fontFamily: isArabic ? '"Tajawal", sans-serif' : 'inherit' }}>
                  {isArabic ? p.taglineAr : p.tagline}
                </p>
                <span className="text-gold-500 text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  {isArabic ? 'اختر هذه الخطة' : 'Select this plan'} <ChevronRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
