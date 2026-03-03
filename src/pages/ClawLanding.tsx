import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Globe, ChevronDown } from 'lucide-react'
import { useLanguage, LANGUAGES, Lang } from '../context/LanguageContext'

type Translations = {
  headline: string
  sub: string
  caption: string
  sectionSubs: string
  sectionOwn: string
  viewPlans: string
  home: string
  badge: string
  vsl: string[]
  tiers: { name: string; features: string[] }[]
  ownership: { name: string; desc: string }[]
  modal: {
    title: string
    cred: string
    spend: string
    useCase: string
    submit: string
    processing: string
    certTitle: string
    certBody: string
    secureBtn: string
  }
  modalSpeak: (name: string, price: string) => string
  modalSuccess: string
}

const T: Record<Lang, Translations> = {
  en: {
    headline: 'Boost Sales',
    sub: 'Smart Recommendations. Zero SaaS Debt.',
    caption: 'Tap to initiate Sovereign Diagnosis.',
    sectionSubs: 'Consolidated Tiers // 1 Subscription replaces 6 Apps',
    sectionOwn: 'Ownership Upgrade // Permanent Asset',
    viewPlans: 'View All Plans',
    home: 'Home',
    badge: 'Most Recommended',
    vsl: [
      "Stop. If you're renting 10 different apps, you're bleeding cash. Why pay for separate tools when you can have the Sovereign Engine in one place?",
      "This breakthrough collapses your overhead. You get AI Video, Image Generation, and CRM in one OS. It is a no-brainer consolidation.",
      "You are currently a digital sharecropper. The Pro tier at $179 replaces over $800 worth of SaaS tools. You start winning the moment you align.",
      "Choose a tier below. Rent the power monthly — or claim the deed to the source code forever.",
    ],
    tiers: [
      { name: 'Starter', features: ['AI Image Gen (Ultra-HD)', 'AI Video Creator', 'AI Script Writer'] },
      { name: 'Pro', features: ['Everything in Starter', 'Sovereign CRM', 'Marketing Automation'] },
      { name: 'Elite', features: ['Everything in Pro', 'Active Intelligence', 'The Vault (Anti-Spyware)'] },
      { name: 'Agency', features: ['Everything in Elite', 'White-Label Sub-Accounts', 'Unlimited User Seats'] },
    ],
    ownership: [
      { name: 'Source Code', desc: 'Complete download of all assets + Legal Deed.' },
      { name: 'Hosted + Ownership', desc: 'Everything in Source + 12 months managed hosting.' },
      { name: 'Lifetime Enterprise', desc: 'Lifetime updates + Source Code + Priority Deployment.' },
    ],
    modal: {
      title: 'Alignment Review',
      cred: 'Operator Credentials Required',
      spend: 'Monthly SaaS Spend ($)',
      useCase: 'Main Use Case (e.g. Lead Gen)',
      submit: 'Submit for Review',
      processing: 'Processing Alignment...',
      certTitle: 'Official Certificate of Ownership',
      certBody: 'This certifies the legal transfer of the Sovereign OS engine to the bearer for private operation.',
      secureBtn: 'Secure Asset Now',
    },
    modalSpeak: (n, p) => `Alignment initiated for the ${n} tier at ${p}. Provide your credentials.`,
    modalSuccess: 'Alignment successful. I have generated your Sovereign Deed. You are no longer a renter. You are an owner.',
  },

  ar: {
    headline: 'عزّز مبيعاتك',
    sub: 'توصيات ذكية. صفر ديون SaaS.',
    caption: 'اضغط لبدء التشخيص السيادي.',
    sectionSubs: 'الباقات الموحدة // اشتراك واحد يستبدل 6 تطبيقات',
    sectionOwn: 'ترقية الملكية // أصل دائم',
    viewPlans: 'عرض جميع الخطط',
    home: 'الرئيسية',
    badge: 'الأكثر توصية',
    vsl: [
      'توقف. إذا كنت تستأجر 10 تطبيقات مختلفة، فأنت تُنزف المال. لماذا تدفع لأدوات منفصلة وبإمكانك امتلاك المحرك السيادي في مكان واحد؟',
      'هذا الاختراق يُقلص تكاليفك. تحصل على فيديو ذكي، توليد صور، وإدارة علاقات عملاء في نظام واحد.',
      'أنت حالياً مستأجر رقمي. الباقة الاحترافية بـ 179$ تستبدل أدوات بقيمة أكثر من 800$.',
      'اختر باقة أدناه. استأجر القوة شهرياً — أو احصل على ملكية الكود المصدري للأبد.',
    ],
    tiers: [
      { name: 'مبتدئ', features: ['توليد صور بدقة عالية', 'منشئ فيديو بالذكاء الاصطناعي', 'كاتب نصوص ذكي'] },
      { name: 'احترافي', features: ['كل ما في المبتدئ', 'إدارة علاقات عملاء سيادية', 'أتمتة التسويق'] },
      { name: 'نخبة', features: ['كل ما في الاحترافي', 'الذكاء النشط', 'القبو (مكافح التجسس)'] },
      { name: 'وكالة', features: ['كل ما في النخبة', 'حسابات بعلامتك البيضاء', 'مقاعد مستخدمين غير محدودة'] },
    ],
    ownership: [
      { name: 'الكود المصدري', desc: 'تنزيل كامل لجميع الأصول + صك قانوني.' },
      { name: 'استضافة + ملكية', desc: 'كل شيء في المصدر + 12 شهراً من الاستضافة المُدارة.' },
      { name: 'مؤسسة مدى الحياة', desc: 'تحديثات مدى الحياة + الكود المصدري + نشر ذو أولوية.' },
    ],
    modal: {
      title: 'مراجعة التوافق',
      cred: 'بيانات المشغل مطلوبة',
      spend: 'الإنفاق الشهري على SaaS ($)',
      useCase: 'حالة الاستخدام الرئيسية',
      submit: 'إرسال للمراجعة',
      processing: 'جاري معالجة التوافق...',
      certTitle: 'شهادة الملكية الرسمية',
      certBody: 'يُشهد هذا بالنقل القانوني لمحرك Sovereign OS إلى حامله للتشغيل الخاص.',
      secureBtn: 'تأمين الأصل الآن',
    },
    modalSpeak: (n, p) => `تم بدء التوافق للباقة ${n} بسعر ${p}. قدّم بياناتك.`,
    modalSuccess: 'التوافق ناجح. لقد أنشأت صك ملكيتك السيادي. لم تعد مستأجراً. أنت مالك الآن.',
  },

  es: {
    headline: 'Aumenta tus Ventas',
    sub: 'Recomendaciones Inteligentes. Cero Deuda SaaS.',
    caption: 'Toca para iniciar el Diagnóstico Soberano.',
    sectionSubs: 'Niveles Consolidados // 1 Suscripción reemplaza 6 Apps',
    sectionOwn: 'Mejora de Propiedad // Activo Permanente',
    viewPlans: 'Ver Todos los Planes',
    home: 'Inicio',
    badge: 'Más Recomendado',
    vsl: [
      '¡Para! Si estás alquilando 10 apps diferentes, estás perdiendo dinero. ¿Por qué pagar por herramientas separadas cuando puedes tener el Motor Soberano en un solo lugar?',
      'Este avance colapsa tus gastos generales. Obtienes Video IA, Generación de Imágenes y CRM en un solo OS.',
      'Actualmente eres un aparcero digital. El nivel Pro a $179 reemplaza más de $800 en herramientas SaaS.',
      'Elige un nivel abajo. Renta el poder mensualmente — o reclama el título del código fuente para siempre.',
    ],
    tiers: [
      { name: 'Inicial', features: ['Generación de Imágenes IA', 'Creador de Video IA', 'Escritor de Guiones IA'] },
      { name: 'Pro', features: ['Todo en Inicial', 'CRM Soberano', 'Automatización de Marketing'] },
      { name: 'Elite', features: ['Todo en Pro', 'Inteligencia Activa', 'El Vault (Anti-Spyware)'] },
      { name: 'Agencia', features: ['Todo en Elite', 'Sub-cuentas White-Label', 'Usuarios Ilimitados'] },
    ],
    ownership: [
      { name: 'Código Fuente', desc: 'Descarga completa de activos + Escritura Legal.' },
      { name: 'Alojado + Propiedad', desc: 'Todo en Fuente + 12 meses de hosting gestionado.' },
      { name: 'Empresa de por Vida', desc: 'Actualizaciones de por vida + Código Fuente + Despliegue Prioritario.' },
    ],
    modal: {
      title: 'Revisión de Alineación',
      cred: 'Credenciales de Operador Requeridas',
      spend: 'Gasto Mensual en SaaS ($)',
      useCase: 'Caso de Uso Principal',
      submit: 'Enviar para Revisión',
      processing: 'Procesando Alineación...',
      certTitle: 'Certificado Oficial de Propiedad',
      certBody: 'Esto certifica la transferencia legal del motor Sovereign OS al portador para operación privada.',
      secureBtn: 'Asegurar Activo Ahora',
    },
    modalSpeak: (n, p) => `Alineación iniciada para el nivel ${n} a ${p}. Proporciona tus credenciales.`,
    modalSuccess: 'Alineación exitosa. He generado tu Escritura Soberana. Ya no eres un arrendatario. Eres un propietario.',
  },

  fr: {
    headline: 'Boostez vos Ventes',
    sub: 'Recommandations Intelligentes. Zéro Dette SaaS.',
    caption: 'Appuyez pour lancer le Diagnostic Souverain.',
    sectionSubs: 'Niveaux Consolidés // 1 Abonnement remplace 6 Apps',
    sectionOwn: 'Mise à Niveau de Propriété // Actif Permanent',
    viewPlans: 'Voir Tous les Plans',
    home: 'Accueil',
    badge: 'Plus Recommandé',
    vsl: [
      "Arrêtez. Si vous louez 10 applications différentes, vous perdez de l'argent. Pourquoi payer pour des outils séparés quand vous pouvez avoir le Moteur Souverain en un seul endroit ?",
      "Cette percée réduit vos frais généraux. Vous obtenez Vidéo IA, Génération d'Images et CRM dans un seul OS.",
      "Vous êtes actuellement un métayer numérique. Le niveau Pro à 179$ remplace plus de 800$ d'outils SaaS.",
      "Choisissez un niveau ci-dessous. Louez le pouvoir mensuellement — ou revendiquez le titre du code source pour toujours.",
    ],
    tiers: [
      { name: 'Débutant', features: ["Génération d'Images IA", 'Créateur Vidéo IA', 'Rédacteur de Scripts IA'] },
      { name: 'Pro', features: ['Tout en Débutant', 'CRM Souverain', 'Automatisation Marketing'] },
      { name: 'Élite', features: ['Tout en Pro', 'Intelligence Active', 'Le Vault (Anti-Spyware)'] },
      { name: 'Agence', features: ['Tout en Élite', 'Sous-comptes White-Label', 'Utilisateurs Illimités'] },
    ],
    ownership: [
      { name: 'Code Source', desc: 'Téléchargement complet des actifs + Acte Légal.' },
      { name: 'Hébergé + Propriété', desc: "Tout en Source + 12 mois d'hébergement géré." },
      { name: 'Entreprise à Vie', desc: 'Mises à jour à vie + Code Source + Déploiement Prioritaire.' },
    ],
    modal: {
      title: "Revue d'Alignement",
      cred: "Identifiants d'Opérateur Requis",
      spend: 'Dépense SaaS Mensuelle ($)',
      useCase: "Cas d'Usage Principal",
      submit: 'Soumettre pour Revue',
      processing: "Traitement de l'Alignement...",
      certTitle: 'Certificat Officiel de Propriété',
      certBody: "Ceci certifie le transfert légal du moteur Sovereign OS au porteur pour une exploitation privée.",
      secureBtn: "Sécuriser l'Actif Maintenant",
    },
    modalSpeak: (n, p) => `Alignement initié pour le niveau ${n} à ${p}. Fournissez vos identifiants.`,
    modalSuccess: "Alignement réussi. J'ai généré votre Acte Souverain. Vous n'êtes plus locataire. Vous êtes propriétaire.",
  },

  de: {
    headline: 'Umsatz Steigern',
    sub: 'Intelligente Empfehlungen. Null SaaS-Schulden.',
    caption: 'Tippen Sie, um die Sovereign-Diagnose zu starten.',
    sectionSubs: 'Konsolidierte Stufen // 1 Abonnement ersetzt 6 Apps',
    sectionOwn: 'Eigentums-Upgrade // Dauerhaftes Asset',
    viewPlans: 'Alle Pläne anzeigen',
    home: 'Startseite',
    badge: 'Meistempfohlen',
    vsl: [
      'Stopp. Wenn Sie 10 verschiedene Apps mieten, verlieren Sie Geld. Warum für separate Tools zahlen, wenn Sie die Sovereign Engine an einem Ort haben können?',
      'Dieser Durchbruch reduziert Ihren Overhead. Sie erhalten KI-Video, Bildgenerierung und CRM in einem OS.',
      'Sie sind derzeit ein digitaler Pächter. Die Pro-Stufe für 179$ ersetzt über 800$ an SaaS-Tools.',
      'Wählen Sie unten eine Stufe. Mieten Sie die Leistung monatlich — oder erwerben Sie das Eigentum am Quellcode für immer.',
    ],
    tiers: [
      { name: 'Starter', features: ['KI-Bildgenerierung', 'KI-Videoersteller', 'KI-Skriptschreiber'] },
      { name: 'Pro', features: ['Alles im Starter', 'Sovereign CRM', 'Marketing-Automatisierung'] },
      { name: 'Elite', features: ['Alles im Pro', 'Aktive Intelligenz', 'The Vault (Anti-Spyware)'] },
      { name: 'Agentur', features: ['Alles im Elite', 'White-Label-Unterkonten', 'Unbegrenzte Benutzer'] },
    ],
    ownership: [
      { name: 'Quellcode', desc: 'Vollständiger Download aller Assets + Rechtsurkunde.' },
      { name: 'Gehostet + Eigentum', desc: 'Alles in Quelle + 12 Monate verwaltetes Hosting.' },
      { name: 'Lebenszeit-Enterprise', desc: 'Lebenslange Updates + Quellcode + Prioritätsbereitstellung.' },
    ],
    modal: {
      title: 'Ausrichtungsprüfung',
      cred: 'Betreiber-Anmeldedaten erforderlich',
      spend: 'Monatliche SaaS-Ausgaben ($)',
      useCase: 'Hauptanwendungsfall',
      submit: 'Zur Überprüfung einreichen',
      processing: 'Ausrichtung wird verarbeitet...',
      certTitle: 'Offizielles Eigentumszertifikat',
      certBody: 'Dies zertifiziert die rechtliche Übertragung der Sovereign OS Engine an den Inhaber für den privaten Betrieb.',
      secureBtn: 'Asset jetzt sichern',
    },
    modalSpeak: (n, p) => `Ausrichtung für Stufe ${n} bei ${p} eingeleitet. Geben Sie Ihre Anmeldedaten an.`,
    modalSuccess: 'Ausrichtung erfolgreich. Ich habe Ihre Sovereign-Urkunde erstellt. Sie sind kein Mieter mehr. Sie sind Eigentümer.',
  },

  pt: {
    headline: 'Impulsione suas Vendas',
    sub: 'Recomendações Inteligentes. Zero Dívida SaaS.',
    caption: 'Toque para iniciar o Diagnóstico Soberano.',
    sectionSubs: 'Níveis Consolidados // 1 Assinatura substitui 6 Apps',
    sectionOwn: 'Atualização de Propriedade // Ativo Permanente',
    viewPlans: 'Ver Todos os Planos',
    home: 'Início',
    badge: 'Mais Recomendado',
    vsl: [
      'Pare. Se você está alugando 10 apps diferentes, está sangrando dinheiro. Por que pagar por ferramentas separadas quando pode ter o Motor Soberano em um só lugar?',
      'Esse avanço colapsa seus custos gerais. Você obtém Vídeo IA, Geração de Imagens e CRM em um único OS.',
      'Você é atualmente um meeiro digital. O nível Pro a $179 substitui mais de $800 em ferramentas SaaS.',
      'Escolha um nível abaixo. Alugue o poder mensalmente — ou reivindique a escritura do código-fonte para sempre.',
    ],
    tiers: [
      { name: 'Inicial', features: ['Geração de Imagens IA', 'Criador de Vídeo IA', 'Escritor de Scripts IA'] },
      { name: 'Pro', features: ['Tudo no Inicial', 'CRM Soberano', 'Automação de Marketing'] },
      { name: 'Elite', features: ['Tudo no Pro', 'Inteligência Ativa', 'O Vault (Anti-Spyware)'] },
      { name: 'Agência', features: ['Tudo no Elite', 'Sub-contas White-Label', 'Usuários Ilimitados'] },
    ],
    ownership: [
      { name: 'Código Fonte', desc: 'Download completo de todos os ativos + Escritura Legal.' },
      { name: 'Hospedado + Propriedade', desc: 'Tudo na Fonte + 12 meses de hospedagem gerenciada.' },
      { name: 'Empresa Vitalícia', desc: 'Atualizações vitalícias + Código Fonte + Implantação Prioritária.' },
    ],
    modal: {
      title: 'Revisão de Alinhamento',
      cred: 'Credenciais do Operador Necessárias',
      spend: 'Gasto Mensal em SaaS ($)',
      useCase: 'Caso de Uso Principal',
      submit: 'Enviar para Revisão',
      processing: 'Processando Alinhamento...',
      certTitle: 'Certificado Oficial de Propriedade',
      certBody: 'Isso certifica a transferência legal do motor Sovereign OS ao portador para operação privada.',
      secureBtn: 'Garantir Ativo Agora',
    },
    modalSpeak: (n, p) => `Alinhamento iniciado para o nível ${n} a ${p}. Forneça suas credenciais.`,
    modalSuccess: 'Alinhamento bem-sucedido. Gerei sua Escritura Soberana. Você não é mais inquilino. Você é proprietário.',
  },

  zh: {
    headline: '提升销售额',
    sub: '智能推荐。零SaaS债务。',
    caption: '点击启动主权诊断。',
    sectionSubs: '整合套餐 // 1个订阅替代6个应用',
    sectionOwn: '所有权升级 // 永久资产',
    viewPlans: '查看所有计划',
    home: '首页',
    badge: '最推荐',
    vsl: [
      '停止。如果您正在租用10个不同的应用程序，您就在流失金钱。为什么要为单独的工具付费，而您可以在一个地方拥有主权引擎？',
      '这一突破性进展降低了您的运营成本。您可以在一个OS中获得AI视频、图像生成和CRM。',
      '您目前是数字佃农。179美元的Pro套餐替代了价值超过800美元的SaaS工具。',
      '在下面选择一个套餐。按月租用能力——或者永久拥有源代码的所有权。',
    ],
    tiers: [
      { name: '入门版', features: ['AI图像生成（超高清）', 'AI视频创作者', 'AI脚本写作'] },
      { name: '专业版', features: ['入门版所有功能', '主权CRM', '营销自动化'] },
      { name: '精英版', features: ['专业版所有功能', '主动智能', '保险库（反间谍软件）'] },
      { name: '机构版', features: ['精英版所有功能', '白标子账户', '无限用户席位'] },
    ],
    ownership: [
      { name: '源代码', desc: '完整下载所有资产 + 法律契约。' },
      { name: '托管 + 所有权', desc: '源代码所有内容 + 12个月托管服务。' },
      { name: '终身企业版', desc: '终身更新 + 源代码 + 优先部署。' },
    ],
    modal: {
      title: '对齐审查',
      cred: '需要操作员凭证',
      spend: '每月SaaS支出（$）',
      useCase: '主要用例',
      submit: '提交审查',
      processing: '正在处理对齐...',
      certTitle: '官方所有权证书',
      certBody: '这证明了将主权OS引擎合法转让给持有人进行私人运营。',
      secureBtn: '立即保护资产',
    },
    modalSpeak: (n, p) => `已为${n}套餐（${p}）启动对齐流程。请提供您的凭证。`,
    modalSuccess: '对齐成功。我已生成您的主权契约。您不再是租户，您是所有者。',
  },

  hi: {
    headline: 'बिक्री बढ़ाएं',
    sub: 'स्मार्ट सिफारिशें। शून्य SaaS ऋण।',
    caption: 'सॉवरेन डायग्नोसिस शुरू करने के लिए टैप करें।',
    sectionSubs: 'एकीकृत टियर // 1 सदस्यता 6 ऐप्स की जगह लेती है',
    sectionOwn: 'स्वामित्व अपग्रेड // स्थायी संपत्ति',
    viewPlans: 'सभी प्लान देखें',
    home: 'होम',
    badge: 'सर्वाधिक अनुशंसित',
    vsl: [
      'रुकिए। अगर आप 10 अलग-अलग ऐप्स किराए पर ले रहे हैं, तो आप पैसा बर्बाद कर रहे हैं। अलग-अलग टूल्स के लिए क्यों भुगतान करें जब आप एक ही जगह पर सॉवरेन इंजन पा सकते हैं?',
      'यह सफलता आपके ओवरहेड को कम करती है। आपको एक OS में AI वीडियो, इमेज जनरेशन और CRM मिलता है।',
      'आप वर्तमान में एक डिजिटल बटाईदार हैं। $179 पर Pro टियर $800 से अधिक के SaaS टूल्स की जगह लेता है।',
      'नीचे एक टियर चुनें। मासिक रूप से शक्ति किराए पर लें — या हमेशा के लिए सोर्स कोड का स्वामित्व दावा करें।',
    ],
    tiers: [
      { name: 'स्टार्टर', features: ['AI इमेज जनरेशन (अल्ट्रा-HD)', 'AI वीडियो क्रिएटर', 'AI स्क्रिप्ट राइटर'] },
      { name: 'प्रो', features: ['स्टार्टर में सब कुछ', 'सॉवरेन CRM', 'मार्केटिंग ऑटोमेशन'] },
      { name: 'एलीट', features: ['प्रो में सब कुछ', 'एक्टिव इंटेलिजेंस', 'वॉल्ट (एंटी-स्पाईवेयर)'] },
      { name: 'एजेंसी', features: ['एलीट में सब कुछ', 'व्हाइट-लेबल सब-अकाउंट', 'असीमित यूजर सीट'] },
    ],
    ownership: [
      { name: 'सोर्स कोड', desc: 'सभी असेट्स का पूर्ण डाउनलोड + कानूनी डीड।' },
      { name: 'होस्टेड + स्वामित्व', desc: 'सोर्स में सब कुछ + 12 महीने प्रबंधित होस्टिंग।' },
      { name: 'लाइफटाइम एंटरप्राइज', desc: 'आजीवन अपडेट + सोर्स कोड + प्राथमिकता तैनाती।' },
    ],
    modal: {
      title: 'अलाइनमेंट रिव्यू',
      cred: 'ऑपरेटर क्रेडेंशियल आवश्यक',
      spend: 'मासिक SaaS खर्च ($)',
      useCase: 'मुख्य उपयोग केस',
      submit: 'समीक्षा के लिए सबमिट करें',
      processing: 'अलाइनमेंट प्रोसेस हो रहा है...',
      certTitle: 'आधिकारिक स्वामित्व प्रमाणपत्र',
      certBody: 'यह Sovereign OS इंजन के कानूनी हस्तांतरण को धारक को निजी संचालन के लिए प्रमाणित करता है।',
      secureBtn: 'अभी असेट सुरक्षित करें',
    },
    modalSpeak: (n, p) => `${n} टियर के लिए ${p} पर अलाइनमेंट शुरू हुई। अपने क्रेडेंशियल प्रदान करें।`,
    modalSuccess: 'अलाइनमेंट सफल। मैंने आपका सॉवरेन डीड जनरेट कर दिया है। आप अब किरायेदार नहीं हैं। आप मालिक हैं।',
  },

  ja: {
    headline: '売上を上げる',
    sub: 'スマートな推薦。SaaS負債ゼロ。',
    caption: 'タップしてソブリン診断を開始。',
    sectionSubs: '統合ティア // 1つのサブスクで6アプリを置換',
    sectionOwn: 'オーナーシップアップグレード // 永続的な資産',
    viewPlans: 'すべてのプランを見る',
    home: 'ホーム',
    badge: '最もおすすめ',
    vsl: [
      '止まれ。10種類のアプリをレンタルしているなら、お金を無駄にしています。ソブリンエンジンを1か所で持てるのに、なぜ別々のツールにお金を払うのですか？',
      'この革新があなたのオーバーヘッドを削減します。1つのOSでAIビデオ、画像生成、CRMが手に入ります。',
      'あなたは今、デジタルな小作農です。179ドルのProティアは800ドル以上のSaaSツールを置き換えます。',
      '下からティアを選んでください。毎月パワーをレンタル—またはソースコードの権利を永遠に取得。',
    ],
    tiers: [
      { name: 'スターター', features: ['AI画像生成（超高精細）', 'AI動画クリエイター', 'AIスクリプトライター'] },
      { name: 'プロ', features: ['スターターの全機能', 'ソブリンCRM', 'マーケティング自動化'] },
      { name: 'エリート', features: ['プロの全機能', 'アクティブインテリジェンス', 'ヴォルト（アンチスパイウェア）'] },
      { name: 'エージェンシー', features: ['エリートの全機能', 'ホワイトラベルサブアカウント', '無制限ユーザー席'] },
    ],
    ownership: [
      { name: 'ソースコード', desc: '全資産の完全ダウンロード＋法的権利書。' },
      { name: 'ホスト＋オーナーシップ', desc: 'ソースの全て＋12ヶ月のマネージドホスティング。' },
      { name: 'ライフタイムエンタープライズ', desc: '生涯アップデート＋ソースコード＋優先展開。' },
    ],
    modal: {
      title: 'アライメントレビュー',
      cred: 'オペレーター認証が必要',
      spend: '月次SaaS支出（$）',
      useCase: '主なユースケース',
      submit: 'レビューに送信',
      processing: 'アライメント処理中...',
      certTitle: '公式所有権証明書',
      certBody: 'これはSovereign OSエンジンの保有者への法的移転を個人運営のために証明します。',
      secureBtn: '今すぐ資産を確保',
    },
    modalSpeak: (n, p) => `${n}ティア（${p}）のアライメントを開始しました。認証情報を提供してください。`,
    modalSuccess: 'アライメント成功。あなたのソブリン権利書を生成しました。もはやレンタルではありません。あなたはオーナーです。',
  },

  ko: {
    headline: '매출 향상',
    sub: '스마트 추천. SaaS 부채 제로.',
    caption: '탭하여 소버린 진단 시작.',
    sectionSubs: '통합 티어 // 구독 1개로 앱 6개 대체',
    sectionOwn: '소유권 업그레이드 // 영구 자산',
    viewPlans: '모든 플랜 보기',
    home: '홈',
    badge: '가장 추천',
    vsl: [
      '멈추세요. 10개의 앱을 대여하고 있다면 돈을 낭비하는 것입니다. 소버린 엔진을 한 곳에서 사용할 수 있는데 왜 따로 결제하나요?',
      '이 혁신은 운영 비용을 줄여줍니다. 하나의 OS에서 AI 영상, 이미지 생성, CRM을 모두 사용할 수 있습니다.',
      '당신은 현재 디지털 소작농입니다. $179의 Pro 티어는 $800 이상의 SaaS 도구를 대체합니다.',
      '아래에서 티어를 선택하세요. 매월 렌탈 — 또는 영구적으로 소스 코드 소유권을 획득하세요.',
    ],
    tiers: [
      { name: '스타터', features: ['AI 이미지 생성 (Ultra-HD)', 'AI 영상 크리에이터', 'AI 스크립트 작성'] },
      { name: '프로', features: ['스타터의 모든 것', '소버린 CRM', '마케팅 자동화'] },
      { name: '엘리트', features: ['프로의 모든 것', '액티브 인텔리전스', '볼트 (안티스파이웨어)'] },
      { name: '에이전시', features: ['엘리트의 모든 것', '화이트라벨 서브계정', '무제한 사용자'] },
    ],
    ownership: [
      { name: '소스 코드', desc: '모든 자산 완전 다운로드 + 법적 증서.' },
      { name: '호스팅 + 소유권', desc: '소스의 모든 것 + 12개월 관리형 호스팅.' },
      { name: '평생 엔터프라이즈', desc: '평생 업데이트 + 소스 코드 + 우선 배포.' },
    ],
    modal: {
      title: '정렬 검토',
      cred: '운영자 자격 증명 필요',
      spend: '월간 SaaS 지출 ($)',
      useCase: '주요 사용 사례',
      submit: '검토 제출',
      processing: '정렬 처리 중...',
      certTitle: '공식 소유권 증명서',
      certBody: 'Sovereign OS 엔진의 법적 이전을 보유자에게 개인 운영을 위해 증명합니다.',
      secureBtn: '지금 자산 확보',
    },
    modalSpeak: (n, p) => `${n} 티어 ${p}에 대한 정렬이 시작되었습니다. 자격 증명을 제공하세요.`,
    modalSuccess: '정렬 성공. 소버린 증서를 생성했습니다. 당신은 더 이상 임차인이 아닙니다. 당신은 소유자입니다.',
  },

  ru: {
    headline: 'Увеличьте Продажи',
    sub: 'Умные Рекомендации. Ноль долгов SaaS.',
    caption: 'Нажмите для начала Суверенной Диагностики.',
    sectionSubs: 'Консолидированные Тарифы // 1 Подписка заменяет 6 приложений',
    sectionOwn: 'Обновление до Собственности // Постоянный Актив',
    viewPlans: 'Все тарифы',
    home: 'Главная',
    badge: 'Самый рекомендуемый',
    vsl: [
      'Стоп. Если вы арендуете 10 разных приложений, вы теряете деньги. Зачем платить за отдельные инструменты, когда можно иметь Суверенный Движок в одном месте?',
      'Этот прорыв сокращает ваши накладные расходы. Вы получаете AI-видео, генерацию изображений и CRM в одной OS.',
      'В настоящее время вы цифровой арендатор. Тариф Pro за $179 заменяет инструменты SaaS на сумму более $800.',
      'Выберите тариф ниже. Арендуйте возможности ежемесячно — или приобретите право собственности на исходный код навсегда.',
    ],
    tiers: [
      { name: 'Стартер', features: ['AI-генерация изображений', 'AI-создатель видео', 'AI-автор сценариев'] },
      { name: 'Про', features: ['Всё из Стартера', 'Суверенная CRM', 'Автоматизация маркетинга'] },
      { name: 'Элит', features: ['Всё из Про', 'Активный интеллект', 'Хранилище (Анти-шпионаж)'] },
      { name: 'Агентство', features: ['Всё из Элит', 'Белые подаккаунты', 'Неограниченные пользователи'] },
    ],
    ownership: [
      { name: 'Исходный код', desc: 'Полная загрузка всех активов + юридический документ.' },
      { name: 'Хостинг + Собственность', desc: 'Всё в источнике + 12 месяцев управляемого хостинга.' },
      { name: 'Бессрочное предприятие', desc: 'Вечные обновления + исходный код + приоритетное развёртывание.' },
    ],
    modal: {
      title: 'Проверка выравнивания',
      cred: 'Требуются учётные данные оператора',
      spend: 'Ежемесячные расходы SaaS ($)',
      useCase: 'Основной сценарий использования',
      submit: 'Отправить на проверку',
      processing: 'Обработка выравнивания...',
      certTitle: 'Официальный сертификат собственности',
      certBody: 'Это удостоверяет законную передачу движка Sovereign OS владельцу для частной эксплуатации.',
      secureBtn: 'Защитить актив сейчас',
    },
    modalSpeak: (n, p) => `Выравнивание инициировано для тарифа ${n} на ${p}. Предоставьте свои учётные данные.`,
    modalSuccess: 'Выравнивание успешно. Я создал ваш Суверенный документ. Вы больше не арендатор. Вы собственник.',
  },

  tr: {
    headline: 'Satışları Artır',
    sub: 'Akıllı Öneriler. Sıfır SaaS Borcu.',
    caption: 'Egemen Teşhisi başlatmak için dokunun.',
    sectionSubs: 'Konsolide Kademeler // 1 Abonelik 6 Uygulamanın Yerini Alır',
    sectionOwn: 'Mülkiyet Yükseltme // Kalıcı Varlık',
    viewPlans: 'Tüm Planları Gör',
    home: 'Ana Sayfa',
    badge: 'En Çok Önerilen',
    vsl: [
      'Dur. 10 farklı uygulama kiralıyorsanız para kaybediyorsunuz. Egemen Motor\'u tek bir yerde kullanabiliyorken neden ayrı araçlara para ödeyesiniz?',
      'Bu atılım genel giderlerinizi azaltır. Tek bir OS\'da AI Video, Görüntü Oluşturma ve CRM elde edersiniz.',
      'Şu anda dijital bir ortakçısınız. 179$\'lık Pro kademesi, 800$\'dan fazla SaaS aracının yerini alır.',
      'Aşağıdan bir kademe seçin. Gücü aylık olarak kiralayın — ya da kaynak kodunun tapusunu sonsuza dek alın.',
    ],
    tiers: [
      { name: 'Başlangıç', features: ['AI Görüntü Oluşturma (Ultra-HD)', 'AI Video Yaratıcı', 'AI Senaryo Yazarı'] },
      { name: 'Pro', features: ["Başlangıç'taki Her Şey", 'Egemen CRM', 'Pazarlama Otomasyonu'] },
      { name: 'Elit', features: ["Pro'daki Her Şey", 'Aktif Zeka', 'Kasa (Casus Yazılım Önleyici)'] },
      { name: 'Ajans', features: ["Elit'teki Her Şey", 'Beyaz Etiketli Alt Hesaplar', 'Sınırsız Kullanıcı'] },
    ],
    ownership: [
      { name: 'Kaynak Kodu', desc: 'Tüm varlıkların tam indirmesi + Yasal Senet.' },
      { name: 'Barındırılan + Mülkiyet', desc: "Kaynaktaki her şey + 12 aylık yönetilen barındırma." },
      { name: 'Ömür Boyu Kurumsal', desc: 'Ömür boyu güncellemeler + Kaynak Kodu + Öncelikli Dağıtım.' },
    ],
    modal: {
      title: 'Hizalama İncelemesi',
      cred: 'Operatör Kimlik Bilgileri Gerekli',
      spend: 'Aylık SaaS Harcaması ($)',
      useCase: 'Ana Kullanım Durumu',
      submit: 'İnceleme için Gönder',
      processing: 'Hizalama İşleniyor...',
      certTitle: 'Resmi Mülkiyet Sertifikası',
      certBody: "Bu, Sovereign OS motorunun yasal olarak taşıyıcıya özel işletim için devredildiğini onaylar.",
      secureBtn: 'Varlığı Şimdi Güvence Altına Al',
    },
    modalSpeak: (n, p) => `${n} kademesi için ${p} fiyatıyla hizalama başlatıldı. Kimlik bilgilerinizi sağlayın.`,
    modalSuccess: 'Hizalama başarılı. Egemen Senedinizi oluşturdum. Artık kiracı değilsiniz. Siz bir sahipsiniz.',
  },
}

const TIER_PRICES = ['$120', '$179', '$220', '$500']
const OWNERSHIP_PRICES = ['$499', '$999', '$1,999']
const TIER_HIGHLIGHT = [false, true, false, false]
const TIER_SLUGS = ['starter', 'pro', 'elite', 'agency']
const OWNERSHIP_SLUGS = ['source-code', 'hosted-ownership', 'lifetime-enterprise']
const TIER_BADGES = ['VALUE KING', 'MOST POPULAR', '', '']

const TIER_FULL_FEATURES: string[][] = [
  [
    'AI Image Generator (Ultra-HD)',
    'AI Video Creator',
    'AI Script Writer',
    'Sovereign Voice TTS',
    'Uncensored AI Chat',
    'Ghost Protocol Automation',
    'Standard Support',
    '1 User Seat',
  ],
  [
    'Everything in Starter',
    'Sovereign CRM',
    'Lead Capture & Pipeline Tracking',
    'Marketing Automation',
    'Ad Launcher (Meta, Google, TikTok)',
    'AI Office Manager',
    'Priority Rendering Queue',
    '1 User Seat',
  ],
  [
    'Everything in Pro',
    'Predictive Content Engine',
    'The Vault — Anti-Spyware Security',
    'Custom Domain Integration',
    'AI Music & Audio Generator',
    'Text-to-Visual Charts',
    'Single User (Unrestricted)',
  ],
  [
    'Everything in Elite',
    'White-Label Sub-Accounts',
    'Team Collaboration Tools',
    'API Access for Custom Builds',
    'Ad Autopilot — 100 ads, 6 platforms, 1 click',
    'Reaction Video Forge',
    'Dedicated Account Architect',
    'Unlimited User Seats',
  ],
]

const TIER_SUBTITLES = [
  'The Creative Engine for solo architects.',
  'Full creative suite with on-site CRM integration.',
  'The complete Sovereign OS for power users.',
  'Institutional scale for multi-client Houses.',
]

const OWNERSHIP_FULL_FEATURES: string[][] = [
  [
    'Complete source code download',
    'All assets and files included',
    'Legal ownership deed document',
    'Deploy on any server forever',
  ],
  [
    'Everything in source code',
    '12 months managed hosting',
    'Custom domain configuration',
    'SSL + CDN included',
  ],
  [
    'Everything in hosted',
    'Lifetime software updates',
    'Priority support',
    'Full migration assistance',
  ],
]

const OWNERSHIP_SUBTITLES = [
  'Source Code Package',
  'Hosted + Ownership',
  'Lifetime Enterprise',
]

function generateSerial() {
  return `SR-MA-${Math.floor(100000 + Math.random() * 900000)}`
}

function speakWithLocaleVoice(text: string, voiceLang: string, onEnd?: () => void) {
  if (!window.speechSynthesis) { onEnd?.(); return }
  window.speechSynthesis.cancel()

  const trySpeak = () => {
    const voices = window.speechSynthesis.getVoices()
    const msg = new SpeechSynthesisUtterance(text)
    msg.pitch = 0.75
    msg.rate = 0.95

    const langBase = voiceLang.split('-')[0].toLowerCase()
    const maleVoice =
      voices.find(v => v.lang.toLowerCase().startsWith(langBase) && /male|man|david|james|daniel|mark|jorge|pierre|hans|kenji|jun|yuna/i.test(v.name)) ||
      voices.find(v => v.lang.toLowerCase().startsWith(langBase) && !v.name.toLowerCase().includes('female')) ||
      voices.find(v => v.lang.toLowerCase().startsWith(langBase)) ||
      voices.find(v => v.lang === 'en-US')

    if (maleVoice) msg.voice = maleVoice
    msg.lang = voiceLang
    if (onEnd) msg.onend = onEnd
    window.speechSynthesis.speak(msg)
  }

  if (window.speechSynthesis.getVoices().length === 0) {
    window.speechSynthesis.onvoiceschanged = () => { trySpeak() }
  } else {
    trySpeak()
  }
}

interface AlignmentModalProps {
  tierName: string
  tierPrice: string
  t: Translations
  voiceLang: string
  onClose: () => void
}

function AlignmentModal({ tierName, tierPrice, t, voiceLang, onClose }: AlignmentModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serial] = useState(generateSerial)
  const spendRef = useRef<HTMLInputElement>(null)
  const useCaseRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      speakWithLocaleVoice(t.modalSuccess, voiceLang)
    }, 2500)
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-6"
      style={{ background: 'rgba(0,0,0,0.96)', backdropFilter: 'blur(20px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="w-full max-w-md p-8 sm:p-10 relative"
        style={{
          background: '#0a0a0a',
          border: '1px solid rgba(234,179,8,0.3)',
          borderRadius: '2rem',
          boxShadow: '0 25px 80px rgba(0,0,0,0.8)',
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-5 text-zinc-600 hover:text-zinc-300 text-lg transition-colors"
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}
        >
          ×
        </button>

        {!submitted ? (
          <>
            <h2 className="text-xl font-black text-center uppercase tracking-tight mb-1 italic" style={{ color: '#fff' }}>
              {t.modal.title}
            </h2>
            <p className="text-center mb-1" style={{ fontSize: 11, color: '#d97706', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              {t.modal.cred}
            </p>
            <p className="text-center mb-8" style={{ fontSize: 10, color: '#555', letterSpacing: '0.1em' }}>
              {tierName} — {tierPrice}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                ref={spendRef}
                type="number"
                required
                placeholder={t.modal.spend}
                className="w-full outline-none transition-all"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '1rem', padding: '14px 18px', color: '#fff', fontSize: 14, fontFamily: 'inherit' }}
                onFocus={e => (e.target.style.borderColor = 'rgba(234,179,8,0.6)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
              />
              <input
                ref={useCaseRef}
                type="text"
                required
                placeholder={t.modal.useCase}
                className="w-full outline-none transition-all"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '1rem', padding: '14px 18px', color: '#fff', fontSize: 14, fontFamily: 'inherit' }}
                onFocus={e => (e.target.style.borderColor = 'rgba(234,179,8,0.6)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full font-black uppercase transition-opacity"
                style={{ background: loading ? '#78350f' : '#d97706', border: 'none', borderRadius: '0.875rem', padding: '16px', color: '#fff', fontSize: 11, letterSpacing: '0.2em', cursor: loading ? 'wait' : 'pointer', fontFamily: 'inherit' }}
              >
                {loading ? t.modal.processing : t.modal.submit}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center relative py-4" style={{ border: '8px double #b8860b', padding: '2rem', background: '#050505' }}>
            <div
              className="absolute -top-6 -right-6 flex items-center justify-center font-black text-black uppercase"
              style={{ background: 'radial-gradient(circle, #ffd700, #b8860b)', width: 52, height: 52, borderRadius: '50%', boxShadow: '0 0 20px #b8860b', fontSize: 7, letterSpacing: 1 }}
            >
              SOVEREIGN
            </div>
            <p className="mb-4" style={{ fontSize: 11, color: '#b8860b', fontStyle: 'italic', letterSpacing: '0.05em' }}>
              {t.modal.certTitle}
            </p>
            <p className="leading-loose" style={{ fontSize: 10, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              {t.modal.certBody}
            </p>
            <div style={{ borderTop: '1px solid #3a2a00', marginTop: '1.5rem', paddingTop: '1rem' }}>
              <div style={{ fontSize: 9, fontFamily: 'monospace', color: '#7a5c00' }}>{serial}</div>
            </div>
            <a
              href="https://marketersassets.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block font-black uppercase mt-8 transition-opacity hover:opacity-80"
              style={{ background: '#fff', color: '#000', borderRadius: '0.5rem', padding: '14px', fontSize: 10, letterSpacing: '0.2em', textDecoration: 'none' }}
            >
              {t.modal.secureBtn}
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

export default function ClawLanding() {
  const navigate = useNavigate()
  const { lang, meta, setLang } = useLanguage()
  const t = T[lang] || T['en']

  const [vslStep, setVslStep] = useState(0)
  const [caption, setCaption] = useState('')
  const [waveActive, setWaveActive] = useState(false)
  const [waveHeights, setWaveHeights] = useState([4, 16, 40, 56, 28, 8])
  const [modal, setModal] = useState<{ name: string; price: string } | null>(null)
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const waveIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    setCaption(t.caption)
    setVslStep(0)
  }, [lang, t.caption])

  const animateWave = useCallback((active: boolean) => {
    if (waveIntervalRef.current) clearInterval(waveIntervalRef.current)
    if (active) {
      waveIntervalRef.current = setInterval(() => {
        setWaveHeights(Array.from({ length: 6 }, () => Math.floor(Math.random() * 56) + 4))
      }, 120)
    } else {
      setWaveHeights([4, 16, 40, 56, 28, 8])
    }
  }, [])

  const handleAvatarClick = useCallback(() => {
    if (vslStep >= t.vsl.length) return
    const text = t.vsl[vslStep]
    setCaption(text)
    setWaveActive(true)
    animateWave(true)
    speakWithLocaleVoice(text, meta.voiceLang, () => {
      setWaveActive(false)
      animateWave(false)
    })
    setVslStep(s => s + 1)
  }, [vslStep, animateWave, t.vsl, meta.voiceLang])

  useEffect(() => {
    const timer = setTimeout(() => { handleAvatarClick() }, 1500)
    return () => clearTimeout(timer)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang])

  useEffect(() => {
    return () => {
      if (waveIntervalRef.current) clearInterval(waveIntervalRef.current)
    }
  }, [])

  const openModal = (name: string, price: string) => {
    speakWithLocaleVoice(t.modalSpeak(name, price), meta.voiceLang)
    setModal({ name, price })
  }

  const isRtl = meta.dir === 'rtl'

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700;900&display=swap');
        .claw-root { font-family: 'Inter', sans-serif; background: #000; color: #fff; overflow-x: hidden; min-height: 100vh; }
        ::-webkit-scrollbar { display: none; }
        .tier-card { transition: border-color 0.2s, transform 0.2s; }
        .tier-card:hover { transform: translateY(-2px); }
        .avatar-glow { box-shadow: 0 0 50px rgba(234,179,8,0.35); border: 2px solid #d97706; }
        .avatar-glow:hover { transform: scale(1.05); }
        .wave-bar { width: 4px; border-radius: 2px; background: #d97706; transition: height 0.1s ease; }
        .gradient-text { background: linear-gradient(90deg, #f59e0b, #d97706); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .lang-btn:hover { background: rgba(255,255,255,0.08) !important; }
      `}</style>

      <div className="claw-root flex flex-col items-center" dir={isRtl ? 'rtl' : 'ltr'}>

        <div
          className="w-full px-5 py-4 flex items-center justify-between fixed top-0 z-50"
          style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
        >
          <span style={{ fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#555', fontWeight: 900 }}>
            MarketersAssets.com // Sovereign OS
          </span>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#22c55e' }} />
              <span style={{ fontSize: 9, textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.2em', color: '#22c55e' }}>Connected</span>
            </div>
            <div className="relative">
              <button
                className="lang-btn flex items-center gap-1.5 transition-colors"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.5rem', padding: '5px 10px', cursor: 'pointer', color: '#aaa', fontSize: 11, fontFamily: 'inherit' }}
                onClick={() => setLangMenuOpen(o => !o)}
              >
                <Globe size={12} />
                <span>{meta.label}</span>
                <ChevronDown size={10} />
              </button>
              {langMenuOpen && (
                <div
                  className="absolute right-0 top-full mt-1 z-50 overflow-hidden"
                  style={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.75rem', minWidth: 140, boxShadow: '0 10px 40px rgba(0,0,0,0.8)' }}
                >
                  {(Object.keys(LANGUAGES) as Lang[]).map(lk => (
                    <button
                      key={lk}
                      className="w-full text-left transition-colors"
                      style={{
                        background: lang === lk ? 'rgba(217,119,6,0.15)' : 'transparent',
                        border: 'none',
                        padding: '8px 14px',
                        color: lang === lk ? '#f59e0b' : '#999',
                        fontSize: 12,
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        display: 'block',
                      }}
                      onMouseEnter={e => { if (lang !== lk) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.05)' }}
                      onMouseLeave={e => { if (lang !== lk) (e.currentTarget as HTMLButtonElement).style.background = 'transparent' }}
                      onClick={() => { setLang(lk); setLangMenuOpen(false) }}
                    >
                      {LANGUAGES[lk].label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center w-full max-w-lg px-6 pt-28 pb-10">
          <h1
            className="text-5xl sm:text-6xl font-black text-center mb-2 tracking-tighter uppercase italic"
            style={{ lineHeight: 1.05 }}
          >
            <span className="gradient-text">{t.headline}</span>
          </h1>
          <p style={{ color: '#555', fontSize: 11, textAlign: 'center', marginBottom: '3rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
            {t.sub}
          </p>

          <div className="flex flex-col items-center gap-0 mb-10">
            <div
              className="relative cursor-pointer"
              onClick={handleAvatarClick}
              style={{ transition: 'transform 0.2s' }}
            >
              <img
                src="https://i.pravatar.cc/300?img=12"
                alt="Sovereign AI"
                className="w-36 h-36 rounded-full avatar-glow"
                style={{ display: 'block', transition: 'transform 0.2s', objectFit: 'cover' }}
              />
            </div>
            <div className="flex items-end gap-1.5 mt-3" style={{ height: 64 }}>
              {waveHeights.map((h, i) => (
                <div
                  key={i}
                  className="wave-bar"
                  style={{ height: waveActive ? h : (i === 3 ? 8 : i === 2 || i === 4 ? 5 : 3) }}
                />
              ))}
            </div>
          </div>

          <div
            className="text-center text-sm font-medium italic max-w-xs leading-relaxed"
            style={{ color: '#d1d5db', minHeight: '3rem' }}
          >
            "{caption}"
          </div>
        </div>

        <div className="w-full max-w-5xl px-5 pb-24">

          <div className="text-center mb-10">
            <h2
              className="font-black uppercase tracking-tight"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', color: '#fff', marginBottom: '0.5rem' }}
            >
              Choose Your Access Tier
            </h2>
            <p style={{ fontSize: 11, color: '#555', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              All configurations include unlimited generations across all 41 AI modules
            </p>
            <p style={{ fontSize: 10, color: '#3a3a3a', marginTop: '0.5rem', fontStyle: 'italic', maxWidth: 480, margin: '0.5rem auto 0' }}>
              These are entry indicators only. Final access, ownership deeds, and terms issued exclusively via private Architect Review. Not available for general purchase.
            </p>
          </div>

          <p style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.25em', color: '#555', marginBottom: '1.25rem', fontWeight: 700 }}>
            {t.sectionSubs}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
            {t.tiers.map((tier, idx) => (
              <div
                key={TIER_SLUGS[idx]}
                className="tier-card relative flex flex-col"
                style={{
                  background: TIER_HIGHLIGHT[idx] ? 'rgba(217,119,6,0.08)' : idx === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.02)',
                  border: TIER_HIGHLIGHT[idx] ? '2px solid #d97706' : '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '1.5rem',
                  padding: '1.5rem',
                }}
              >
                {TIER_BADGES[idx] && (
                  <span
                    className="absolute font-black uppercase"
                    style={{
                      top: -12,
                      left: '1.25rem',
                      background: idx === 0 ? '#1a5c1a' : '#d97706',
                      color: '#fff',
                      fontSize: 8,
                      letterSpacing: '0.12em',
                      padding: '3px 10px',
                      borderRadius: 999,
                    }}
                  >
                    {TIER_BADGES[idx]}
                  </span>
                )}
                <h3
                  className="font-black text-sm uppercase italic mb-0.5"
                  style={{ color: TIER_HIGHLIGHT[idx] ? '#fbbf24' : '#fff' }}
                >
                  {tier.name}
                </h3>
                <div className="flex items-baseline gap-1 my-1">
                  <span className="font-black" style={{ fontSize: 26, color: TIER_HIGHLIGHT[idx] ? '#fbbf24' : '#fff' }}>
                    {TIER_PRICES[idx]}
                  </span>
                  <span style={{ fontSize: 10, color: '#555' }}>USD / month</span>
                </div>
                <p style={{ fontSize: 10, color: TIER_HIGHLIGHT[idx] ? '#9ca3af' : '#444', marginBottom: '1rem', fontStyle: 'italic' }}>
                  {TIER_SUBTITLES[idx]}
                </p>
                <ul className="space-y-2 flex-1 mb-4">
                  {TIER_FULL_FEATURES[idx].map(f => (
                    <li key={f} className="flex items-start gap-2" style={{ fontSize: 10, color: TIER_HIGHLIGHT[idx] ? '#9ca3af' : '#555' }}>
                      <span style={{ color: TIER_HIGHLIGHT[idx] ? '#d97706' : '#333', marginTop: 1, flexShrink: 0 }}>—</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openModal(tier.name, TIER_PRICES[idx] + '/mo')}
                  style={{
                    background: TIER_HIGHLIGHT[idx] ? '#d97706' : 'transparent',
                    border: TIER_HIGHLIGHT[idx] ? 'none' : '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '0.75rem',
                    padding: '11px',
                    color: TIER_HIGHLIGHT[idx] ? '#fff' : '#888',
                    fontSize: 9,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    fontWeight: 900,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    width: '100%',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => {
                    if (!TIER_HIGHLIGHT[idx]) {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.35)'
                      ;(e.currentTarget as HTMLButtonElement).style.color = '#fff'
                    }
                  }}
                  onMouseLeave={e => {
                    if (!TIER_HIGHLIGHT[idx]) {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.15)'
                      ;(e.currentTarget as HTMLButtonElement).style.color = '#888'
                    }
                  }}
                >
                  BUY NOW
                </button>
              </div>
            ))}
          </div>

          <div className="mb-6">
            <p style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.25em', color: '#555', marginBottom: '0.25rem', fontWeight: 700 }}>
              {t.sectionOwn}
            </p>
            <p style={{ fontSize: 10, color: '#333', fontStyle: 'italic', marginBottom: '1.25rem' }}>
              Pay once → source code + deed → self-host forever → no platform fees. True ownership, not access.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {OWNERSHIP_SUBTITLES.map((subtitle, idx) => (
              <div
                key={OWNERSHIP_SLUGS[idx]}
                className="tier-card flex flex-col"
                style={{ background: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '1.5rem', padding: '1.5rem' }}
                onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.borderColor = '#b8860b')}
                onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.borderColor = '#1a1a1a')}
              >
                <h3 className="font-black text-sm uppercase italic mb-0.5" style={{ color: '#d97706' }}>
                  {subtitle}
                </h3>
                <div className="flex items-baseline gap-1 my-1 mb-3">
                  <span className="font-black" style={{ fontSize: 26, color: '#d97706' }}>
                    {OWNERSHIP_PRICES[idx]}
                  </span>
                </div>
                <ul className="space-y-2 flex-1 mb-4">
                  {OWNERSHIP_FULL_FEATURES[idx].map(f => (
                    <li key={f} className="flex items-start gap-2" style={{ fontSize: 10, color: '#444' }}>
                      <span style={{ color: '#5a3a00', marginTop: 1, flexShrink: 0 }}>—</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openModal(subtitle, OWNERSHIP_PRICES[idx])}
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(180,130,0,0.3)',
                    borderRadius: '0.75rem',
                    padding: '11px',
                    color: '#9a7000',
                    fontSize: 9,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    fontWeight: 900,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    width: '100%',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = '#d97706'
                    ;(e.currentTarget as HTMLButtonElement).style.color = '#d97706'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(180,130,0,0.3)'
                    ;(e.currentTarget as HTMLButtonElement).style.color = '#9a7000'
                  }}
                >
                  BUY NOW
                </button>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => navigate('/plans')}
              style={{ background: 'transparent', border: '1px solid #333', color: '#888', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '10px 20px', borderRadius: '0.5rem', cursor: 'pointer', fontFamily: 'inherit' }}
            >
              {t.viewPlans}
            </button>
            <button
              onClick={() => navigate('/')}
              style={{ background: 'transparent', border: '1px solid #222', color: '#555', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '10px 20px', borderRadius: '0.5rem', cursor: 'pointer', fontFamily: 'inherit' }}
            >
              {t.home}
            </button>
          </div>
        </div>
      </div>

      {modal && (
        <AlignmentModal
          tierName={modal.name}
          tierPrice={modal.price}
          t={t}
          voiceLang={meta.voiceLang}
          onClose={() => setModal(null)}
        />
      )}
    </>
  )
}
