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
      'AI Image Generator (Ultra-HD) — replaces Midjourney, Adobe Firefly',
      'AI Video Creator — replaces Runway, Synthesia',
      'AI Script Writer — replaces Jasper, Copy.ai',
      'Sovereign Voice TTS — replaces ElevenLabs, Murf',
      'Uncensored AI Chat — replaces ChatGPT Plus',
      'Ghost Protocol Automation',
      'Standard Support',
      '1 User Seat',
    ],
    featuresAr: [
      'مولد صور AI (فائق الدقة) — يستبدل Midjourney',
      'منشئ فيديو AI — يستبدل Runway, Synthesia',
      'كاتب نصوص AI — يستبدل Jasper, Copy.ai',
      'تحويل النص لصوت السيادي — يستبدل ElevenLabs',
      'ذكاء اصطناعي غير مقيد — يستبدل ChatGPT Plus',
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
      'Sovereign CRM — replaces HubSpot, GoHighLevel',
      'Lead Capture & Pipeline Tracking — replaces Pipedrive',
      'On-site Marketing Automation — replaces ActiveCampaign',
      'Ad Launcher (Meta, Google, TikTok) — replaces AdEspresso',
      'Priority Rendering Queue',
      '1 User Seat',
    ],
    featuresAr: [
      'كل شيء في الخطة المبتدئة',
      'نظام CRM سيادي — يستبدل HubSpot',
      'تتبع العملاء وخط الأنابيب — يستبدل Pipedrive',
      'أتمتة التسويق — يستبدل ActiveCampaign',
      'منصة إطلاق الإعلانات — يستبدل AdEspresso',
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
      'Predictive Content Engine — replaces Lately, Persado',
      'The Vault Anti-Spyware Security Suite',
      'Custom Domain Integration',
      'AI Music & Audio Gen — replaces Suno, Artlist',
      'Text-to-Visual Charts — replaces Napkin AI, ChartGen',
      'Single User (Unrestricted)',
    ],
    featuresAr: [
      'كل شيء في الخطة الاحترافية',
      'محرك محتوى تنبؤي — يستبدل Lately, Persado',
      'مجموعة أمان الخزينة ضد التجسس',
      'تكامل نطاق مخصص',
      'توليد الموسيقى والصوت — يستبدل Suno, Artlist',
      'مخططات بصرية نصية — يستبدل Napkin AI',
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
      'White-Label Sub-Accounts (unlimited clients)',
      'Team Collaboration — replaces Notion, Slack AI',
      'API Access for Custom Builds',
      'Ad Autopilot — 100 ads across 6 platforms in 1 click',
      'Reaction Video Forge — replaces Camtasia, Descript',
      'Dedicated Account Architect',
      'Unlimited User Seats',
    ],
    featuresAr: [
      'كل شيء في خطة النخبة',
      'حسابات فرعية ذات علامة بيضاء (عملاء غير محدودين)',
      'تعاون الفريق — يستبدل Notion, Slack AI',
      'وصول API للبناء المخصص',
      'الإعلانات التلقائية — 100 إعلان على 6 منصات',
      'صياغة الفيديو التفاعلي — يستبدل Descript',
      'معماري حساب مخصص',
      'مقاعد مستخدمين غير محدودة',
    ],
    accentColor: 'red',
  },
]

export function getPlanBySlug(slug: string): Plan | undefined {
  return PLANS.find(p => p.slug === slug)
}
