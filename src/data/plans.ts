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
      'AI Video Creator (Sovereign Engine)',
      'AI Script Writer (Conversion-Optimized)',
      'Unlimited Ghost Protocols',
      'Standard Support',
      '1 User Seat',
    ],
    featuresAr: [
      'مولد صور بذكاء اصطناعي (فائق الدقة)',
      'منشئ فيديو بذكاء اصطناعي',
      'كاتب نصوص بذكاء اصطناعي',
      'بروتوكولات غير محدودة',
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
      'Built-in Sovereign CRM',
      'Lead Capture & Pipeline Tracking',
      'On-site Marketing Automation',
      'Priority Rendering Queue',
      '1 User Seat',
    ],
    featuresAr: [
      'كل شيء في الخطة المبتدئة',
      'نظام CRM سيادي مدمج',
      'تتبع العملاء المحتملين وخط الأنابيب',
      'أتمتة التسويق الموقعية',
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
      'Unlimited Active Intelligence',
      'Predictive Content Engine',
      'Custom Domain Integration',
      'The Vault (Anti-Spyware Security)',
      'Single User (Unrestricted)',
    ],
    featuresAr: [
      'كل شيء في الخطة الاحترافية',
      'ذكاء نشط غير محدود',
      'محرك محتوى تنبؤي',
      'تكامل نطاق مخصص',
      'الخزينة (أمان ضد التجسس)',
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
      'Dedicated Account Architect',
      'Unlimited User Seats',
    ],
    featuresAr: [
      'كل شيء في خطة النخبة',
      'حسابات فرعية ذات علامة بيضاء',
      'أدوات تعاون الفريق',
      'وصول API للبناء المخصص',
      'معماري حساب مخصص',
      'مقاعد مستخدمين غير محدودة',
    ],
    accentColor: 'red',
  },
]

export function getPlanBySlug(slug: string): Plan | undefined {
  return PLANS.find(p => p.slug === slug)
}
