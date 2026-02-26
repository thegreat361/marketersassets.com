import { useState, useRef, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'

declare global {
  interface Window {
    paypal?: {
      Buttons: (config: PayPalButtonConfig) => { render: (selector: string) => void }
    }
  }
}

interface PayPalButtonConfig {
  createSubscription: (data: unknown, actions: PayPalActions) => Promise<string>
  onApprove: (data: { subscriptionID: string }) => void
  onError: (err: unknown) => void
  style?: Record<string, unknown>
}

interface PayPalActions {
  subscription: {
    create: (config: { plan_id: string }) => Promise<string>
  }
}

interface Message {
  id: number
  sender: 'CLAW' | 'USER' | 'SYSTEM'
  text: string
  isHtml?: boolean
}

interface Package {
  name: string
  price: number
  planId: string
  type: 'one-time' | 'subscription'
  monthlyEquivalent?: number
  tagline: string
}

const PACKAGES: Package[] = [
  { name: 'Starter Sovereign', price: 499, planId: 'P-STARTER-499', type: 'one-time', tagline: 'Solo operators. Full platform. Zero rent.' },
  { name: 'Managed Hybrid', price: 1499, planId: 'P-HYBRID-1499', type: 'one-time', monthlyEquivalent: 99, tagline: 'Ownership deed + managed infrastructure layer.' },
  { name: 'Pro Freedom', price: 999, planId: 'P-PRO-999', type: 'one-time', tagline: 'Complete creative and distribution suite.' },
  { name: 'Elite Operator', price: 1999, planId: 'P-ELITE-1999', type: 'one-time', tagline: 'Full sovereign OS. Every module unlocked.' },
  { name: 'Agency Empire', price: 2999, planId: 'P-AGENCY-2999', type: 'one-time', tagline: 'Multi-client. White-label. Institutional.' },
  { name: 'Dubai Fortress', price: 4999, planId: 'P-FORTRESS-4999', type: 'one-time', tagline: 'UAE-compliant. Private deployment. Sovereign deed.' },
]

const TRANSLATIONS: Record<string, Record<string, string>> = {
  ar: {
    session_title: 'جلسة التدقيق السيادي – وضع الاستجواب',
    node_status: '● حالة العقدة: نشطة',
    nodes_remaining: 'العقد المتبقية',
    send: 'إرسال',
    placeholder: 'أدخل ردك...',
    privacy: 'سياسة الخصوصية',
    contact: 'اتصل بنا',
    secured: 'محمي بتشفير 256-bit',
    or: 'أو',
    pay_now: 'ادفع الآن عبر PayPal',
  },
  en: {
    session_title: 'SOVEREIGN AUDIT SESSION – INTERROGATION MODE',
    node_status: '● NODE STATUS: ACTIVE',
    nodes_remaining: 'NODES REMAINING',
    send: 'SEND',
    placeholder: 'Enter response...',
    privacy: 'Privacy Policy',
    contact: 'Contact',
    secured: 'SECURED · 256-BIT ENCRYPTION',
    or: 'OR',
    pay_now: 'Pay Now via PayPal',
  },
  fr: {
    session_title: 'SESSION D\'AUDIT SOUVERAIN – MODE INTERROGATOIRE',
    node_status: '● STATUT DU NŒUD: ACTIF',
    nodes_remaining: 'NŒUDS RESTANTS',
    send: 'ENVOYER',
    placeholder: 'Entrez votre réponse...',
    privacy: 'Politique de confidentialité',
    contact: 'Contact',
    secured: 'SÉCURISÉ · CHIFFREMENT 256-BIT',
    or: 'OU',
    pay_now: 'Payer via PayPal',
  },
  de: {
    session_title: 'SOUVERÄNE PRÜFUNGSSITZUNG – VERHÖRMODUS',
    node_status: '● KNOTENSTATUS: AKTIV',
    nodes_remaining: 'VERBLEIBENDE KNOTEN',
    send: 'SENDEN',
    placeholder: 'Antwort eingeben...',
    privacy: 'Datenschutzrichtlinie',
    contact: 'Kontakt',
    secured: 'GESICHERT · 256-BIT-VERSCHLÜSSELUNG',
    or: 'ODER',
    pay_now: 'Jetzt via PayPal zahlen',
  },
  es: {
    session_title: 'SESIÓN DE AUDITORÍA SOBERANA – MODO INTERROGATORIO',
    node_status: '● ESTADO DEL NODO: ACTIVO',
    nodes_remaining: 'NODOS RESTANTES',
    send: 'ENVIAR',
    placeholder: 'Ingrese su respuesta...',
    privacy: 'Política de privacidad',
    contact: 'Contacto',
    secured: 'SEGURO · CIFRADO DE 256 BITS',
    or: 'O',
    pay_now: 'Pagar vía PayPal',
  },
  pt: {
    session_title: 'SESSÃO DE AUDITORIA SOBERANA – MODO INTERROGATÓRIO',
    node_status: '● STATUS DO NÓ: ATIVO',
    nodes_remaining: 'NÓS RESTANTES',
    send: 'ENVIAR',
    placeholder: 'Digite sua resposta...',
    privacy: 'Política de privacidade',
    contact: 'Contato',
    secured: 'SEGURO · CRIPTOGRAFIA 256-BIT',
    or: 'OU',
    pay_now: 'Pagar via PayPal',
  },
  zh: {
    session_title: '主权审计会议 – 询问模式',
    node_status: '● 节点状态：活跃',
    nodes_remaining: '剩余节点',
    send: '发送',
    placeholder: '输入您的回复...',
    privacy: '隐私政策',
    contact: '联系我们',
    secured: '安全 · 256位加密',
    or: '或',
    pay_now: '通过PayPal立即支付',
  },
  ja: {
    session_title: '主権審査セッション – 尋問モード',
    node_status: '● ノードステータス：アクティブ',
    nodes_remaining: '残りノード数',
    send: '送信',
    placeholder: '返答を入力...',
    privacy: 'プライバシーポリシー',
    contact: 'お問い合わせ',
    secured: 'セキュア · 256ビット暗号化',
    or: 'または',
    pay_now: 'PayPalで今すぐ支払う',
  },
  ko: {
    session_title: '주권 감사 세션 – 심문 모드',
    node_status: '● 노드 상태: 활성',
    nodes_remaining: '남은 노드',
    send: '전송',
    placeholder: '응답을 입력하세요...',
    privacy: '개인정보 보호정책',
    contact: '문의',
    secured: '보안 · 256비트 암호화',
    or: '또는',
    pay_now: 'PayPal로 지금 결제',
  },
  ru: {
    session_title: 'СУВЕРЕННАЯ СЕССИЯ АУДИТА – РЕЖИМ ДОПРОСА',
    node_status: '● СТАТУС УЗЛА: АКТИВЕН',
    nodes_remaining: 'ОСТАВШИХСЯ УЗЛОВ',
    send: 'ОТПРАВИТЬ',
    placeholder: 'Введите ответ...',
    privacy: 'Политика конфиденциальности',
    contact: 'Контакты',
    secured: 'ЗАЩИЩЕНО · 256-БИТНОЕ ШИФРОВАНИЕ',
    or: 'ИЛИ',
    pay_now: 'Оплатить через PayPal',
  },
  tr: {
    session_title: 'EGEMENLİK DENETİM OTURUMU – SORGULAMA MODU',
    node_status: '● DÜĞÜM DURUMU: AKTİF',
    nodes_remaining: 'KALAN DÜĞÜMLER',
    send: 'GÖNDER',
    placeholder: 'Yanıtınızı girin...',
    privacy: 'Gizlilik Politikası',
    contact: 'İletişim',
    secured: 'GÜVENLİ · 256-BİT ŞİFRELEME',
    or: 'VEYA',
    pay_now: 'PayPal ile Şimdi Öde',
  },
  hi: {
    session_title: 'संप्रभु ऑडिट सत्र – पूछताछ मोड',
    node_status: '● नोड स्थिति: सक्रिय',
    nodes_remaining: 'शेष नोड',
    send: 'भेजें',
    placeholder: 'अपना जवाब दर्ज करें...',
    privacy: 'गोपनीयता नीति',
    contact: 'संपर्क',
    secured: 'सुरक्षित · 256-बिट एन्क्रिप्शन',
    or: 'या',
    pay_now: 'PayPal के माध्यम से अभी भुगतान करें',
  },
  id: {
    session_title: 'SESI AUDIT BERDAULAT – MODE INTEROGASI',
    node_status: '● STATUS NODE: AKTIF',
    nodes_remaining: 'NODE TERSISA',
    send: 'KIRIM',
    placeholder: 'Masukkan respons...',
    privacy: 'Kebijakan Privasi',
    contact: 'Kontak',
    secured: 'AMAN · ENKRIPSI 256-BIT',
    or: 'ATAU',
    pay_now: 'Bayar via PayPal',
  },
  ms: {
    session_title: 'SESI AUDIT BERDAULAT – MOD SOAL SIASAT',
    node_status: '● STATUS NOD: AKTIF',
    nodes_remaining: 'NOD TINGGAL',
    send: 'HANTAR',
    placeholder: 'Masukkan respons...',
    privacy: 'Dasar Privasi',
    contact: 'Hubungi',
    secured: 'SELAMAT · PENYULITAN 256-BIT',
    or: 'ATAU',
    pay_now: 'Bayar melalui PayPal',
  },
}

function t(lang: string, key: string): string {
  return TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS['en'][key] ?? key
}

function detectLang(): string {
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const l of langs) {
    const code = l?.split('-')[0]?.toLowerCase()
    if (code && TRANSLATIONS[code]) return code
  }
  return 'en'
}

function matchPackage(spend: number, teamSize: number, goal: string): Package {
  const lower = goal.toLowerCase()
  if (lower.includes('dubai') || lower.includes('uae') || lower.includes('privacy') || lower.includes('fortress')) {
    return PACKAGES.find(p => p.name === 'Dubai Fortress')!
  }
  if (teamSize > 5 || spend > 1200) return PACKAGES.find(p => p.name === 'Agency Empire')!
  if (teamSize > 2 || spend > 600) return PACKAGES.find(p => p.name === 'Elite Operator')!
  if (spend > 300) return PACKAGES.find(p => p.name === 'Pro Freedom')!
  return PACKAGES.find(p => p.name === 'Starter Sovereign')!
}

function calcBreakEven(price: number, monthlySpend: number): number {
  if (monthlySpend <= 0) return 0
  return Math.ceil(price / monthlySpend)
}

const WHALE_SIGNALS = ['DUBAI', 'UAE', 'HOUSE', 'FAMILY OFFICE', 'PRIVATE', 'AGENCY', 'MIGRATION', 'ENTERPRISE', 'FORTRESS']

let msgCounter = 0
function mkMsg(sender: Message['sender'], text: string, isHtml = false): Message {
  return { id: ++msgCounter, sender, text, isHtml }
}

export default function ClawLanding() {
  const lang = useRef(detectLang())
  const L = (key: string) => t(lang.current, key)

  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [step, setStep] = useState(0)
  const [nodes, setNodes] = useState(7)
  const [showPayment, setShowPayment] = useState(false)
  const [selectedPkg, setSelectedPkg] = useState<Package | null>(null)
  const [savingsSummary, setSavingsSummary] = useState('')
  const [paypalRendered, setPaypalRendered] = useState(false)
  const [userData, setUserData] = useState({ spend: 0, tools: 0, team: 0, frustration: '', goal: '' })

  const chatBodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const paypalContainerRef = useRef<HTMLDivElement>(null)

  const addMsg = useCallback((msg: Message) => {
    setMessages(prev => [...prev, msg])
  }, [])

  const typeMsg = useCallback((sender: Message['sender'], text: string, delay = 0, isHtml = false) => {
    setTimeout(() => addMsg(mkMsg(sender, text, isHtml)), delay)
  }, [addMsg])

  useEffect(() => {
    const isAr = lang.current === 'ar'
    const opener = isAr
      ? 'توقف. إذا كنت تنزف نقوداً على 6–10 أدوات ذكاء اصطناعي الآن، هذا هو المخرج.'
      : 'STOP. If you\'re bleeding cash on 6–10 AI tools right now, this is the exit.'
    const q1 = isAr
      ? 'ما هو إجمالي إنفاقك الشهري على أدوات SaaS؟ ($)'
      : 'What is your exact monthly SaaS spend? ($)'

    typeMsg('CLAW', opener, 400)
    typeMsg('CLAW', q1, 1200)
  }, [typeMsg])

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight
    }
  }, [messages, showPayment])

  useEffect(() => {
    const interval = setInterval(() => {
      setNodes(n => n > 3 ? n - 1 : n)
    }, 42000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (showPayment && selectedPkg && !paypalRendered && paypalContainerRef.current) {
      if (window.paypal) {
        setPaypalRendered(true)
        window.paypal.Buttons({
          createSubscription: (_data, actions) => {
            return actions.subscription.create({ plan_id: selectedPkg.planId })
          },
          onApprove: (data) => {
            typeMsg('CLAW', `DEPLOYMENT CONFIRMED. Subscription ID: ${data.subscriptionID}. Access credentials dispatched. Welcome to the House.`)
            setShowPayment(false)
          },
          onError: () => {
            typeMsg('CLAW', 'Payment gateway encountered an issue. Contact support@marketersassets.com to complete your deployment.')
          },
          style: {
            layout: 'vertical',
            color: 'black',
            shape: 'rect',
            label: 'pay',
          },
        }).render('#paypal-button-container')
      }
    }
  }, [showPayment, selectedPkg, paypalRendered, typeMsg])

  const isAr = lang.current === 'ar'

  const isWhaleProfile = useCallback((spend: number, team: number, textUpper: string): boolean => {
    return spend >= 1000 || team >= 5 || WHALE_SIGNALS.some(s => textUpper.includes(s))
  }, [])

  const triggerFirefly = useCallback(() => {
    typeMsg('CLAW', isAr
      ? 'الملف الشخصي يستوفي معايير <strong style="color:#10b981">بروتوكول FIREFLY — الحوت</strong>.'
      : 'Profile qualifies for <strong style="color:#10b981">WHATSAPP PIGGY BANK FIREFLY</strong> protocol.', 400, true)
    typeMsg('CLAW', isAr
      ? 'كشف مستوى الحوت. تعطّل الدفع الاعتيادي. تتطلب هجرة المهندس المباشرة.'
      : 'Whale-tier detected. Standard checkout disabled. You require direct Architect migration.', 1200)
    typeMsg('CLAW', isAr
      ? `أجب بـ <span style="color:#f59e0b;font-weight:bold">'FIREFLY'</span> للتواصل مع المهندس عبر واتساب.`
      : `Reply <span style="color:#f59e0b;font-weight:bold">'FIREFLY'</span> to engage the Architect on WhatsApp.`, 2200, true)
    setStep(99)
  }, [typeMsg, isAr])

  const handleStep = useCallback((val: string) => {
    const lower = val.toLowerCase().trim()
    const upper = val.toUpperCase()

    if (step === 99) {
      if (upper.includes('FIREFLY')) {
        typeMsg('CLAW', isAr
          ? 'بروتوكول FIREFLY مُفعَّل. جارٍ التحويل إلى واتساب الآمن...'
          : 'FIREFLY PROTOCOL ENGAGED. Redirecting to secure WhatsApp channel...')
        setTimeout(() => {
          window.location.href = 'https://wa.me/971000000000?text=ACTIVATE_FIREFLY_AUDIT'
        }, 1500)
      } else {
        typeMsg('CLAW', isAr
          ? 'هذا المسار يتطلب بروتوكول FIREFLY. أجب بـ FIREFLY للمتابعة.'
          : 'This pathway requires FIREFLY protocol. Reply FIREFLY to proceed.')
      }
      return
    }

    if (step === 0) {
      const spend = parseFloat(val.replace(/[$,]/g, '')) || 0
      setUserData(prev => ({ ...prev, spend }))

      if (spend <= 0) {
        typeMsg('CLAW', isAr ? 'أدخل رقماً صحيحاً لمتابعة التدقيق.' : 'Enter a valid number to proceed with the audit.')
        return
      }

      const annual = spend * 12
      const fiveYear = spend * 60
      const auditHtml = `
        <div style="border-left: 2px solid #10b981; padding-left: 12px; margin: 4px 0; line-height: 1.8;">
          <div style="color: #10b981; font-weight: bold; margin-bottom: 6px;">${isAr ? 'التدقيق المالي' : 'FINANCIAL AUDIT'}</div>
          <div>${isAr ? 'الحرق الشهري:' : 'MONTHLY BURN:'} <span style="color: #f59e0b; font-weight: bold;">$${spend.toLocaleString()}</span></div>
          <div>${isAr ? 'ضريبة SaaS السنوية:' : 'ANNUAL SAAS TAX:'} <span style="color: #ef4444; font-weight: bold;">$${annual.toLocaleString()}</span></div>
          <div>${isAr ? 'التبديد على 5 سنوات:' : '5-YEAR HEMORRHAGE:'} <span style="color: #ef4444; font-weight: bold;">$${fiveYear.toLocaleString()}</span></div>
        </div>
      `
      typeMsg('CLAW', auditHtml, 300, true)
      typeMsg('CLAW', isAr ? 'هذا ما تدفعه مقابل الوصول — لا ملكية، لا رمز مصدر، لا سند ملكية. فقط اشتراك لا نهاية له.' : "That's what you pay for access — no ownership, no source code, no deed. Just endless subscriptions.", 900)
      typeMsg('CLAW', isAr ? 'كم عدد الأدوات التي تدفع مقابلها حالياً؟' : 'How many tools are you currently paying for?', 1800)
      setStep(1)

    } else if (step === 1) {
      const tools = parseInt(val) || 1
      setUserData(prev => ({ ...prev, tools }))
      typeMsg('CLAW', isAr
        ? `${tools} أدوات. كل واحدة منها تملكها الشركة المُصنِّعة. أنت مجرد مستأجر في البنية التحتية لشخص آخر.`
        : `${tools} tools. Every one of them owned by the vendor. You're a tenant in someone else's infrastructure.`, 300)
      typeMsg('CLAW', isAr ? 'ما أكبر إحباط لك؟ (رقابة، تكلفة، حدود، خصوصية...)' : 'Biggest frustration right now? (censorship, cost, limits, privacy...)', 1100)
      setStep(2)

    } else if (step === 2) {
      setUserData(prev => ({ ...prev, frustration: val }))
      typeMsg('CLAW', isAr ? 'مسجّل.' : 'Logged.', 200)
      typeMsg('CLAW', isAr ? 'حجم الفريق؟ (عدد المستخدمين الذين سيعملون على المنصة)' : 'Team size? (number of operators who will run on the platform)', 800)
      setStep(3)

    } else if (step === 3) {
      const team = parseInt(val) || 1
      setUserData(prev => ({ ...prev, team }))
      const isAgency = team > 3
      typeMsg('CLAW', isAr
        ? `فريق من ${team}. ${isAgency ? 'يتطلب هذا وصولاً على مستوى الوكالة.' : 'رصيد مُدار مناسب.'}`
        : `${team}-person operation. ${isAgency ? 'That warrants agency-level access.' : 'Lean and efficient.'}`, 300)
      typeMsg('CLAW', isAr ? 'ما هدفك الرئيسي هذا العام؟' : 'Primary goal this year?', 1000)
      setStep(4)

    } else if (step === 4) {
      setUserData(prev => ({ ...prev, goal: val }))
      const { spend, team } = userData

      if (isWhaleProfile(spend, team, upper)) {
        typeMsg('CLAW', isAr ? 'جاري تحليل ملفك الشخصي...' : 'Profiling complete. Scanning tier classification...', 400)
        setTimeout(() => triggerFirefly(), 1400)
        return
      }

      const pkg = matchPackage(spend, team, lower)
      const breakEven = calcBreakEven(pkg.price, spend)
      const annual = spend * 12
      const savings5yr = Math.max(0, (annual * 5) - pkg.price)

      setSavingsSummary(isAr
        ? `نقطة التعادل: ${breakEven} شهر | المدخرات على 5 سنوات: $${savings5yr.toLocaleString()}`
        : `Break-even: ${breakEven} months | 5-year savings: $${savings5yr.toLocaleString()}`)

      setSelectedPkg(pkg)

      typeMsg('CLAW', isAr ? 'جاري تحليل ملفك الشخصي...' : 'Profiling complete. Cross-referencing sovereign packages...', 400)
      typeMsg('CLAW', isAr
        ? 'أنظمة SaaS تُقيّدك لأن العقد ينتهي صلاحيتها. نحن نُسلِّم الكود. أنت تملك البنية التحتية. الأمر مختلف بشكل جوهري.'
        : 'SaaS locks you in because contracts expire. We deliver the code. You own the infrastructure. That\'s a fundamentally different category.', 1200)
      typeMsg('CLAW', isAr
        ? 'المشغلون الذين انضموا في الربع الأول وصلوا إلى التعادل خلال 3 أشهر. البعض في 6 أسابيع.'
        : 'Operators who joined in Q1 broke even in under 3 months. Some in 6 weeks.', 2400)
      typeMsg('CLAW', isAr ? 'تسعير الشراكة المبكرة ينتهي هذا الربع.' : 'Early partner pricing closes this quarter. The Architect has confirmed no extensions.', 3400)

      const matchHtml = `
        <div style="border: 1px solid rgba(16,185,129,0.4); border-radius: 8px; padding: 16px; margin: 8px 0; background: rgba(16,185,129,0.05);">
          <div style="color: #10b981; font-weight: bold; font-size: 14px; letter-spacing: 0.1em; margin-bottom: 10px;">
            ▶ ${isAr ? 'المطابقة:' : 'MATCH FOUND:'}
          </div>
          <div style="font-size: 18px; font-weight: bold; color: #fff; margin-bottom: 4px;">${pkg.name}</div>
          <div style="color: #9ca3af; font-size: 12px; margin-bottom: 12px;">${pkg.tagline}</div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 12px; margin-bottom: 12px;">
            <div><span style="color: #6b7280;">${isAr ? 'السعر:' : 'PRICE:'}</span> <span style="color: #f59e0b; font-weight: bold;">$${pkg.price.toLocaleString()}</span> <span style="color: #6b7280;">${isAr ? 'مرة واحدة' : 'one-time'}</span></div>
            <div><span style="color: #6b7280;">${isAr ? 'التعادل:' : 'BREAK-EVEN:'}</span> <span style="color: #10b981; font-weight: bold;">${breakEven} ${isAr ? 'شهر' : 'mo'}</span></div>
            <div><span style="color: #6b7280;">${isAr ? 'مدخرات 5 سنوات:' : '5-YR SAVINGS:'}</span> <span style="color: #10b981; font-weight: bold;">$${savings5yr.toLocaleString()}</span></div>
            <div><span style="color: #6b7280;">${isAr ? 'الرسوم الشهرية بعد ذلك:' : 'AFTER THAT:'}</span> <span style="color: #10b981; font-weight: bold;">$0</span></div>
          </div>
        </div>
      `
      setTimeout(() => {
        addMsg(mkMsg('CLAW', matchHtml, true))
        typeMsg('CLAW', isAr ? 'أجب بـ "نعم" أو انقر أدناه للمتابعة.' : 'Reply YES or click below to deploy your sovereign stack.', 600)
        setTimeout(() => setShowPayment(true), 800)
      }, 4600)

      setStep(5)

    } else if (step === 5) {
      if (lower === 'yes' || lower === 'نعم' || lower === 'y') {
        typeMsg('CLAW', isAr ? 'تم تأكيد التوجيه. إطار الدفع نشط أدناه.' : 'Directive confirmed. Payment frame is active below.')
        setShowPayment(true)
      } else {
        typeMsg('CLAW', isAr ? 'ما الذي يمنعك؟ أخبرني وسأعالج أي حاجز.' : 'What\'s holding you back? Tell me and I\'ll address the blocker directly.')
        setStep(6)
      }

    } else {
      const isObjection = lower.includes('expensive') || lower.includes('cost') || lower.includes('غال')
      const isTimingObjection = lower.includes('later') || lower.includes('think') || lower.includes('لاحق')
      if (isObjection) {
        typeMsg('CLAW', isAr
          ? `$${userData.spend}/شهر × 12 = $${(userData.spend * 12).toLocaleString()} هذا العام وحده. التكلفة الوحيدة المرتفعة هي الاستمرار في الدفع بدون امتلاك أي شيء.`
          : `$${userData.spend}/mo × 12 = $${(userData.spend * 12).toLocaleString()} this year alone. The only expensive option is continuing to pay without owning anything.`)
      } else if (isTimingObjection) {
        typeMsg('CLAW', isAr
          ? 'تسعير الشراكة المبكرة ثابت حتى نهاية الربع. بعد ذلك، السعر ارتفع. التوقيت لا يعمل لصالحك هنا.'
          : 'Early partner pricing is fixed through end of quarter. After that, price increases. Timing doesn\'t work in your favor here.')
      } else {
        typeMsg('CLAW', isAr ? 'سجّلت ذلك. هل تريد المتابعة بالحزمة الموصى بها؟' : 'Noted. Shall I proceed with the recommended package?')
      }
    }
  }, [step, userData, typeMsg, addMsg, isAr, isWhaleProfile, triggerFirefly])

  const handleSend = () => {
    const val = input.trim()
    if (!val) return
    addMsg(mkMsg('USER', val))
    setInput('')
    setTimeout(() => handleStep(val), 100)
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend()
  }

  const dir = isAr ? 'rtl' : 'ltr'

  return (
    <div
      className="min-h-screen flex flex-col overflow-hidden"
      style={{ background: '#000000', color: '#e5e7eb', fontFamily: "'Courier New', monospace" }}
      dir={dir}
    >
      <header
        className="w-full flex-shrink-0 flex items-center justify-between px-5 py-3"
        style={{ borderBottom: '1px solid rgba(16,185,129,0.2)', background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(8px)' }}
      >
        <div
          style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.05em', color: '#10b981', textShadow: '0 0 10px rgba(16,185,129,0.5)' }}
        >
          MARKETERS ASSETS // SOVEREIGN OS
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div
            className="flex items-center gap-2"
            style={{ fontSize: 11, color: '#10b981' }}
          >
            <span
              className="inline-block w-1.5 h-1.5 rounded-full"
              style={{ background: '#10b981', animation: 'pulse 2s infinite', boxShadow: '0 0 6px #10b981' }}
            />
            {L('node_status')}
            <span style={{ color: 'rgba(16,185,129,0.6)', fontSize: 10 }}>(USA | UAE | GLOBAL)</span>
          </div>
          <div
            style={{
              fontSize: 11,
              color: nodes <= 4 ? '#ef4444' : '#10b981',
              border: `1px solid ${nodes <= 4 ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.3)'}`,
              padding: '2px 10px',
              letterSpacing: '0.1em',
            }}
          >
            {L('nodes_remaining')}: <span style={{ fontWeight: 700 }}>{nodes}</span>
          </div>
        </div>

        <div className="md:hidden flex items-center gap-3">
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{ background: '#10b981', animation: 'pulse 2s infinite' }}
          />
          <span style={{ fontSize: 10, color: '#10b981', letterSpacing: '0.08em' }}>NODE ACTIVE</span>
          <span style={{
            fontSize: 10,
            color: nodes <= 4 ? '#ef4444' : '#6b7280',
            letterSpacing: '0.08em',
          }}>
            {nodes} {isAr ? 'متبقية' : 'LEFT'}
          </span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-3 md:p-6" style={{ minHeight: 0 }}>
        <div
          className="w-full flex flex-col"
          style={{
            maxWidth: 900,
            height: 'calc(100vh - 100px)',
            background: 'rgba(0,0,0,0.75)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(16,185,129,0.25)',
            borderRadius: 12,
            boxShadow: '0 0 60px rgba(16,185,129,0.05), 0 25px 50px rgba(0,0,0,0.8)',
            overflow: 'hidden',
          }}
        >
          <div
            className="flex-shrink-0 flex items-center justify-center gap-3 px-5 py-3"
            style={{
              borderBottom: '1px solid rgba(16,185,129,0.2)',
              background: 'rgba(0,0,0,0.9)',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: '#10b981',
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', animation: 'pulse 2s infinite', display: 'inline-block', boxShadow: '0 0 8px #10b981', flexShrink: 0 }} />
            {L('session_title')}
          </div>

          <div
            ref={chatBodyRef}
            className="flex-1 overflow-y-auto"
            style={{
              padding: '20px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              fontSize: 13,
              lineHeight: 1.7,
              scrollbarWidth: 'thin',
              scrollbarColor: 'rgba(16,185,129,0.2) transparent',
            }}
          >
            {messages.map(msg => (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  justifyContent: msg.sender === 'USER' ? 'flex-end' : 'flex-start',
                  alignItems: 'flex-start',
                  gap: 10,
                }}
              >
                {msg.sender === 'CLAW' && (
                  <span style={{ color: '#10b981', fontWeight: 700, flexShrink: 0, marginTop: 1, fontSize: 11, letterSpacing: '0.05em' }}>[CLAW]</span>
                )}
                {msg.isHtml ? (
                  <div
                    style={{ maxWidth: '85%' }}
                    dangerouslySetInnerHTML={{ __html: msg.text }}
                  />
                ) : (
                  <div
                    style={{
                      maxWidth: '85%',
                      color: msg.sender === 'USER' ? '#d1d5db' : '#e5e7eb',
                      background: msg.sender === 'USER' ? 'rgba(16,185,129,0.08)' : 'transparent',
                      border: msg.sender === 'USER' ? '1px solid rgba(16,185,129,0.15)' : 'none',
                      padding: msg.sender === 'USER' ? '8px 14px' : '0',
                      borderRadius: msg.sender === 'USER' ? 8 : 0,
                    }}
                  >
                    {msg.text}
                  </div>
                )}
                {msg.sender === 'USER' && (
                  <span style={{ color: '#4b5563', fontWeight: 700, flexShrink: 0, marginTop: 1, fontSize: 11 }}>[YOU]</span>
                )}
              </div>
            ))}
          </div>

          {showPayment && selectedPkg && (
            <div
              className="flex-shrink-0"
              style={{
                borderTop: '1px solid rgba(16,185,129,0.2)',
                background: 'rgba(0,0,0,0.95)',
                padding: '20px 24px',
                animation: 'fadeIn 0.4s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <div style={{ color: '#10b981', fontWeight: 700, fontSize: 16, letterSpacing: '0.05em' }}>{selectedPkg.name}</div>
                  <div style={{ color: '#6b7280', fontSize: 11, marginTop: 2 }}>{savingsSummary}</div>
                </div>
                <div style={{ color: '#f59e0b', fontWeight: 700, fontSize: 22 }}>
                  ${selectedPkg.price.toLocaleString()}
                  <span style={{ color: '#6b7280', fontSize: 11, marginLeft: 4 }}>{isAr ? 'مرة واحدة' : 'one-time'}</span>
                </div>
              </div>
              <div
                ref={paypalContainerRef}
                id="paypal-button-container"
                style={{ maxWidth: 480, margin: '0 auto' }}
              >
                <a
                  href="https://paypal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'block',
                    background: '#10b981',
                    color: '#000',
                    textAlign: 'center',
                    padding: '14px 24px',
                    fontWeight: 700,
                    fontSize: 13,
                    letterSpacing: '0.1em',
                    borderRadius: 6,
                    textDecoration: 'none',
                    transition: 'background 0.2s',
                  }}
                >
                  {L('pay_now')} — ${selectedPkg.price.toLocaleString()}
                </a>
              </div>
              <div style={{ textAlign: 'center', marginTop: 10, color: '#374151', fontSize: 10, letterSpacing: '0.1em' }}>
                {L('secured')}
              </div>
            </div>
          )}

          <div
            className="flex-shrink-0 flex items-center gap-3"
            style={{
              borderTop: '1px solid rgba(16,185,129,0.15)',
              padding: '12px 20px',
              background: 'rgba(0,0,0,0.9)',
            }}
          >
            <span style={{ color: '#10b981', fontWeight: 700, fontSize: 18, flexShrink: 0 }}>{'>'}</span>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder={L('placeholder')}
              autoComplete="off"
              spellCheck={false}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#e5e7eb',
                fontFamily: 'inherit',
                fontSize: 14,
                caretColor: '#10b981',
              }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              style={{
                background: input.trim() ? '#10b981' : 'rgba(16,185,129,0.1)',
                color: input.trim() ? '#000' : 'rgba(16,185,129,0.4)',
                border: 'none',
                padding: '8px 20px',
                fontFamily: 'inherit',
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: '0.1em',
                cursor: input.trim() ? 'pointer' : 'not-allowed',
                transition: 'all 0.15s',
                borderRadius: 4,
                flexShrink: 0,
              }}
            >
              {L('send')}
            </button>
          </div>
        </div>
      </main>

      <footer
        className="flex-shrink-0 text-center py-3 px-4"
        style={{ fontSize: 11, color: '#374151', borderTop: '1px solid rgba(255,255,255,0.04)' }}
      >
        <Link to="/privacy" style={{ color: '#4b5563', textDecoration: 'none', transition: 'color 0.15s' }}
          onMouseOver={e => (e.currentTarget.style.color = '#10b981')}
          onMouseOut={e => (e.currentTarget.style.color = '#4b5563')}>
          {L('privacy')}
        </Link>
        {' · '}
        <Link to="/support" style={{ color: '#4b5563', textDecoration: 'none', transition: 'color 0.15s' }}
          onMouseOver={e => (e.currentTarget.style.color = '#10b981')}
          onMouseOut={e => (e.currentTarget.style.color = '#4b5563')}>
          {L('contact')}
        </Link>
        {' · '}
        <span>© {new Date().getFullYear()} Marketers Assets. One Activation. One House. Forever.</span>
      </footer>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        #paypal-button-container a:hover { background: #059669 !important; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(16,185,129,0.2); border-radius: 2px; }
      `}</style>
    </div>
  )
}
