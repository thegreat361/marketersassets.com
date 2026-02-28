export interface Plan {
  id: string
  slug: string
  name: string
  nameAr: string
  price: number
  tagline: string
  taglineAr: string
  badge?: string
  badgeAr?: string
  badgeColor?: 'red' | 'gold'
  features: string[]
  featuresAr: string[]
  accentColor: 'gold' | 'red'
}

export const PLANS: Plan[] = [
  {
    id: 'starter',
    slug: 'starter',
    name: 'Starter',
    nameAr: 'المبتدئ',
    price: 120,
    tagline: 'The Creative Engine for solo architects.',
    taglineAr: 'محرك الإبداع للمعماريين المستقلين.',
    features: [
      'AI Image Generator (Ultra-HD)',
      'AI Video Creator',
      'AI Script Writer',
      'Sovereign Voice TTS',
      'Uncensored AI Chat',
      'Ghost Protocol Automation',
      'Standard Support',
      '1 User Seat',
    ],
    featuresAr: [
      'مولد صور AI (فائق الدقة)',
      'منشئ فيديو AI',
      'كاتب نصوص AI',
      'تحويل النص لصوت السيادي',
      'ذكاء اصطناعي غير مقيد',
      'أتمتة بروتوكول الشبح',
      'دعم قياسي',
      'مقعد مستخدم واحد',
    ],
    accentColor: 'gold',
  },
  {
    id: 'pro',
    slug: 'pro',
    name: 'Pro',
    nameAr: 'الاحترافي',
    price: 179,
    tagline: 'Full creative suite with on-site CRM integration.',
    taglineAr: 'الحزمة الإبداعية الكاملة مع تكامل CRM.',
    badge: 'VALUE KING',
    badgeAr: 'أفضل قيمة',
    badgeColor: 'red',
    features: [
      'Everything in Starter',
      'Sovereign CRM',
      'Lead Capture & Pipeline Tracking',
      'Marketing Automation',
      'Ad Launcher (Meta, Google, TikTok)',
      'Priority Rendering Queue',
      '1 User Seat',
    ],
    featuresAr: [
      'كل شيء في الخطة المبتدئة',
      'نظام CRM السيادي',
      'تتبع العملاء وخط الأنابيب',
      'أتمتة التسويق',
      'منصة إطلاق الإعلانات (Meta, Google, TikTok)',
      'قائمة انتظار تصيير أولوية',
      'مقعد مستخدم واحد',
    ],
    accentColor: 'gold',
  },
  {
    id: 'elite',
    slug: 'elite',
    name: 'Elite',
    nameAr: 'النخبة',
    price: 220,
    tagline: 'The complete Sovereign OS for power users.',
    taglineAr: 'نظام التشغيل السيادي الكامل للمستخدمين المتقدمين.',
    badge: 'MOST POPULAR',
    badgeAr: 'الأكثر شعبية',
    badgeColor: 'gold',
    features: [
      'Everything in Pro',
      'Predictive Content Engine',
      'The Vault — Anti-Spyware Security',
      'Custom Domain Integration',
      'AI Music & Audio Generator',
      'Text-to-Visual Charts',
      'Single User (Unrestricted)',
    ],
    featuresAr: [
      'كل شيء في الخطة الاحترافية',
      'محرك محتوى تنبؤي',
      'الخزينة — أمان ضد التجسس',
      'تكامل نطاق مخصص',
      'توليد الموسيقى والصوت بالذكاء الاصطناعي',
      'مخططات بصرية من النص',
      'مستخدم واحد (غير مقيد)',
    ],
    accentColor: 'gold',
  },
  {
    id: 'agency',
    slug: 'agency',
    name: 'Agency',
    nameAr: 'الوكالة',
    price: 500,
    tagline: 'Institutional scale for multi-client Houses.',
    taglineAr: 'نطاق مؤسسي للبيوت متعددة العملاء.',
    features: [
      'Everything in Elite',
      'White-Label Sub-Accounts',
      'Team Collaboration Tools',
      'API Access for Custom Builds',
      'Ad Autopilot — 100 ads, 6 platforms, 1 click',
      'Reaction Video Forge',
      'Dedicated Account Architect',
      'Unlimited User Seats',
    ],
    featuresAr: [
      'كل شيء في خطة النخبة',
      'حسابات فرعية ذات علامة بيضاء',
      'أدوات تعاون الفريق',
      'وصول API للبناء المخصص',
      'إعلانات تلقائية — 100 إعلان على 6 منصات',
      'منشئ الفيديو التفاعلي',
      'معماري حساب مخصص',
      'مقاعد مستخدمين غير محدودة',
    ],
    accentColor: 'red',
  },
]

export function getPlanBySlug(slug: string): Plan | undefined {
  return PLANS.find(p => p.slug === slug)
}
