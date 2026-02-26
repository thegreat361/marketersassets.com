import { useState, useEffect, useRef } from 'react'
import { Shield, ChevronLeft, Lock, ArrowRight } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { scoreVettedHouse, VettingSubmission } from '../lib/qualification-scorecard'

const GOLD = '#B8860B'
const GOLD_LIGHT = '#d4a832'
const GOLD_DIM = 'rgba(184,134,11,0.15)'

const EMIRATES = [
  'أبوظبي',
  'دبي',
  'الشارقة',
  'رأس الخيمة',
  'عجمان',
  'الفجيرة',
  'أم القيوين',
]

const ENTITY_RANGES = [
  '1–5 كيانات',
  '6–20 كياناً',
  '21–50 كياناً',
  '+50 كياناً',
]

const SECTORS = [
  'العقارات',
  'الطاقة والبنية التحتية',
  'المالية والاستثمار الخاص',
  'التكنولوجيا والذكاء الاصطناعي',
  'الرعاية الصحية',
  'الإعلام والاتصالات',
  'الخدمات اللوجستية والتجارة',
  'الضيافة والسياحة',
  'الزراعة والأمن الغذائي',
  'الدفاع والأمن',
]

const SOVEREIGNTY_OPTIONS = [
  'تفضيل قوي للبنية التحتية السيادية المملوكة للعائلة',
  'جزئي – منفتح على السحابة الهجينة مع الإشراف',
  'مرن – النتيجة أهم من البنية',
  'في مرحلة الاستكشاف، لا موقف محدد بعد',
]

const INTENDED_USE_OPTIONS = [
  'الإرث العائلي الخاص والحفاظ على الأجيال',
  'التوزيع الإقليمي للحلفاء والشركاء',
  'النشر بالعلامة البيضاء عبر شركات المحفظة',
  'البنية التحتية القيادية الداخلية للمجموعة القابضة',
  'بناء منظومة ذكاء اصطناعي سيادية للإمارة',
  'هبة أو نقل للبيوت الحليفة والشركاء المؤسسيين',
]

const TIMELINE_OPTIONS = [
  'فوري – خلال 30 يوماً',
  'الربع الثاني 2026 – خلال 90 يوماً',
  'النصف الثاني 2026 – خلال 6 أشهر',
  'استكشافي – لا جدول زمني محدد',
]

interface FormData {
  houseName: string
  emirate: string
  entities: string
  sectors: string[]
  sovereigntyStatus: string
  intendedUse: string
  timeline: string
}

const EMPTY_FORM: FormData = {
  houseName: '',
  emirate: '',
  entities: '',
  sectors: [],
  sovereigntyStatus: '',
  intendedUse: '',
  timeline: '',
}

const QUESTIONS = [
  { id: 'houseName', label: 'اسم البيت', subtitle: 'اسم مكتبك العائلي أو المجموعة القابضة أو الكيان السيادي.' },
  { id: 'emirate', label: 'الإمارة الأم', subtitle: 'حدد الإمارة التي يدير منها هذا البيت شؤونه الرئيسية.' },
  { id: 'entities', label: 'حجم المحفظة', subtitle: 'كم عدد الكيانات القانونية الواقعة تحت مظلة هذا البيت؟' },
  { id: 'sectors', label: 'قطاعات العمل', subtitle: 'حدد جميع القطاعات التي يحتفظ فيها هذا البيت بمراكز نشطة.' },
  { id: 'sovereigntyStatus', label: 'موقف السيادة', subtitle: 'صف موقفك المفضل تجاه السيادة الرقمية وملكية البنية التحتية.' },
  { id: 'intendedUse', label: 'التوجيه المقصود', subtitle: 'كيف ينوي هذا البيت نشر محرك المها؟' },
  { id: 'timeline', label: 'الجدول الزمني للنشر', subtitle: 'حدد النافذة الزمنية المفضلة للتفعيل الكامل.' },
]

type Phase = 'form' | 'encrypting' | 'confirmed'

export default function AlignmentReviewAr() {
  const [visible, setVisible] = useState(false)
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormData>(EMPTY_FORM)
  const [phase, setPhase] = useState<Phase>('form')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (phase === 'form' && inputRef.current) {
      inputRef.current.focus()
    }
  }, [step, phase])

  const current = QUESTIONS[step]
  const isLast = step === QUESTIONS.length - 1

  function canAdvance(): boolean {
    const val = (form as any)[current.id]
    if (Array.isArray(val)) return val.length > 0
    return typeof val === 'string' && val.trim().length > 0
  }

  function handleNext() {
    if (!canAdvance()) return
    if (isLast) {
      handleSubmit()
    } else {
      setStep(s => s + 1)
    }
  }

  function handleBack() {
    if (step > 0) setStep(s => s - 1)
  }

  function setField(key: keyof FormData, value: string | string[]) {
    setForm(f => ({ ...f, [key]: value }))
  }

  function toggleSector(sector: string) {
    setForm(f => {
      const cur = f.sectors
      return {
        ...f,
        sectors: cur.includes(sector)
          ? cur.filter(s => s !== sector)
          : [...cur, sector],
      }
    })
  }

  async function handleSubmit() {
    setPhase('encrypting')
    const submission: VettingSubmission = {
      houseName: form.houseName,
      emirate: form.emirate,
      entities: form.entities,
      sectors: form.sectors,
      sovereigntyStatus: form.sovereigntyStatus,
      intendedUse: form.intendedUse,
      timeline: form.timeline,
    }
    const result = scoreVettedHouse(submission)
    await supabase.from('vetting_submissions').insert({
      house_name: submission.houseName,
      emirate: submission.emirate,
      entities: submission.entities,
      sectors: submission.sectors,
      sovereignty_status: submission.sovereigntyStatus,
      intended_use: submission.intendedUse,
      timeline: submission.timeline,
      score: result.score,
      tier: result.tier,
      score_breakdown: result.breakdown,
    })
    await new Promise(r => setTimeout(r, 2800))
    setPhase('confirmed')
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      dir="rtl"
      style={{ background: '#080808', fontFamily: "'Tajawal', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,600&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes pulseGold {
          0%, 100% { box-shadow: 0 0 0 0 rgba(184,134,11,0); }
          50%       { box-shadow: 0 0 12px 3px rgba(184,134,11,0.35); }
        }
        @keyframes encryptSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes borderBreath {
          0%, 100% { border-color: rgba(184,134,11,0.25); }
          50%       { border-color: rgba(184,134,11,0.55); box-shadow: 0 0 30px rgba(184,134,11,0.12); }
        }

        .vetting-card-ar {
          animation: borderBreath 4s ease-in-out infinite;
        }

        .vetting-input-ar {
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(184,134,11,0.3);
          color: #e8d5a3;
          font-family: 'Tajawal', sans-serif;
          font-size: 1.125rem;
          outline: none;
          width: 100%;
          padding: 0.5rem 0;
          text-align: right;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .vetting-input-ar:focus {
          border-bottom-color: ${GOLD_LIGHT};
          box-shadow: 0 2px 0 0 rgba(212,168,50,0.4);
        }
        .vetting-input-ar::placeholder {
          color: rgba(232,213,163,0.25);
        }

        .radio-option-ar {
          cursor: pointer;
          border: 1px solid rgba(184,134,11,0.2);
          border-radius: 8px;
          padding: 0.875rem 1.25rem;
          transition: all 0.25s ease;
          background: rgba(184,134,11,0.02);
        }
        .radio-option-ar:hover {
          border-color: rgba(184,134,11,0.45);
          background: rgba(184,134,11,0.05);
        }
        .radio-option-ar.selected {
          border-color: ${GOLD};
          background: rgba(184,134,11,0.1);
          animation: pulseGold 2s ease-in-out 1;
          box-shadow: 0 0 0 1px rgba(184,134,11,0.3) inset;
        }

        .sector-chip-ar {
          cursor: pointer;
          border: 1px solid rgba(184,134,11,0.2);
          border-radius: 6px;
          padding: 0.5rem 0.875rem;
          font-size: 0.85rem;
          font-family: 'Tajawal', sans-serif;
          font-weight: 400;
          transition: all 0.2s ease;
          background: rgba(184,134,11,0.02);
          color: rgba(232,213,163,0.65);
        }
        .sector-chip-ar:hover {
          border-color: rgba(184,134,11,0.4);
          color: #e8d5a3;
          background: rgba(184,134,11,0.06);
        }
        .sector-chip-ar.selected {
          border-color: ${GOLD};
          background: rgba(184,134,11,0.12);
          color: #d4a832;
          box-shadow: 0 0 8px rgba(184,134,11,0.2);
        }

        .step-dot-ar {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(184,134,11,0.2);
          transition: all 0.35s ease;
        }
        .step-dot-ar.active {
          background: ${GOLD};
          box-shadow: 0 0 6px rgba(184,134,11,0.6);
          width: 20px;
          border-radius: 3px;
        }
        .step-dot-ar.done {
          background: rgba(184,134,11,0.5);
        }

        .submit-btn-ar {
          background: transparent;
          border: 1px solid rgba(184,134,11,0.5);
          color: #d4a832;
          font-family: 'Tajawal', sans-serif;
          font-weight: 600;
          font-size: 0.85rem;
          padding: 0.875rem 2rem;
          cursor: pointer;
          transition: all 0.35s cubic-bezier(0.23,1,0.32,1);
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
        }
        .submit-btn-ar:hover:not(:disabled) {
          background: rgba(184,134,11,0.1);
          border-color: ${GOLD};
          box-shadow: 0 0 24px rgba(184,134,11,0.25);
          color: #e8c64a;
        }
        .submit-btn-ar:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .encrypt-ring-ar {
          width: 56px;
          height: 56px;
          border: 2px solid transparent;
          border-top-color: ${GOLD};
          border-right-color: rgba(184,134,11,0.3);
          border-radius: 50%;
          animation: encryptSpin 1s linear infinite;
        }
      `}</style>

      <header
        className="flex items-center justify-between px-8 py-6 border-b"
        style={{ borderColor: 'rgba(184,134,11,0.12)' }}
      >
        <div style={{ width: 80 }} />

        <div
          className="flex items-center gap-2 text-xs tracking-widest"
          style={{ color: 'rgba(184,134,11,0.4)', fontFamily: 'Tajawal, sans-serif' }}
        >
          <Lock size={11} />
          بروتوكول فحص البيت &bull; وصول مقيد
        </div>

        <a
          href="/"
          className="flex items-center gap-2 text-xs tracking-widest"
          style={{ color: 'rgba(184,134,11,0.5)', fontFamily: 'Tajawal, sans-serif', textDecoration: 'none', transition: 'color 0.2s' }}
          onMouseEnter={e => (e.currentTarget.style.color = GOLD)}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.5)')}
        >
          رجوع
          <ArrowRight size={13} />
        </a>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div
          className="w-full max-w-2xl"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          {phase === 'form' && (
            <div
              className="vetting-card-ar rounded-2xl border p-10 sm:p-14"
              style={{
                background: 'linear-gradient(160deg, rgba(16,13,8,0.99) 0%, rgba(8,8,8,0.99) 100%)',
                borderColor: 'rgba(184,134,11,0.25)',
              }}
            >
              <div className="flex items-center gap-2 mb-10 flex-row-reverse">
                {QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className={`step-dot-ar ${i === step ? 'active' : i < step ? 'done' : ''}`}
                  />
                ))}
                <span
                  className="mr-3 text-xs tracking-widest"
                  style={{ color: 'rgba(184,134,11,0.4)', fontFamily: 'Tajawal, sans-serif' }}
                >
                  {step + 1} / {QUESTIONS.length}
                </span>
              </div>

              <div
                key={step}
                style={{ animation: 'fadeUp 0.4s ease forwards' }}
              >
                <div
                  className="text-xs tracking-widest mb-2 text-right"
                  style={{ color: GOLD, fontFamily: 'Tajawal, sans-serif', opacity: 0.7 }}
                >
                  السؤال {step + 1}
                </div>
                <h2
                  className="text-2xl sm:text-3xl font-bold mb-2 leading-snug text-right"
                  style={{ color: '#e8d5a3', letterSpacing: '0.01em', fontFamily: 'Tajawal, sans-serif' }}
                >
                  {current.label}
                </h2>
                <p
                  className="mb-8 text-sm text-right"
                  style={{ color: 'rgba(200,185,168,0.55)', fontFamily: 'Tajawal, sans-serif' }}
                >
                  {current.subtitle}
                </p>

                {current.id === 'houseName' && (
                  <input
                    ref={inputRef}
                    type="text"
                    className="vetting-input-ar"
                    placeholder="مثال: مجموعة المراقبات القابضة"
                    value={form.houseName}
                    onChange={e => setField('houseName', e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleNext() }}
                  />
                )}

                {current.id === 'emirate' && (
                  <div className="flex flex-col gap-2">
                    {EMIRATES.map(em => (
                      <div
                        key={em}
                        className={`radio-option-ar flex items-center gap-3 flex-row-reverse ${form.emirate === em ? 'selected' : ''}`}
                        onClick={() => setField('emirate', em)}
                      >
                        <div
                          style={{
                            width: 14,
                            height: 14,
                            borderRadius: '50%',
                            border: `1.5px solid ${form.emirate === em ? GOLD : 'rgba(184,134,11,0.35)'}`,
                            background: form.emirate === em ? GOLD : 'transparent',
                            flexShrink: 0,
                            transition: 'all 0.2s',
                            boxShadow: form.emirate === em ? `0 0 8px ${GOLD}` : 'none',
                          }}
                        />
                        <span
                          style={{
                            color: form.emirate === em ? '#e8d5a3' : 'rgba(200,185,168,0.6)',
                            fontFamily: 'Tajawal, sans-serif',
                            fontSize: '0.95rem',
                            transition: 'color 0.2s',
                          }}
                        >
                          {em}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {current.id === 'entities' && (
                  <div className="flex flex-col gap-2">
                    {ENTITY_RANGES.map(r => (
                      <div
                        key={r}
                        className={`radio-option-ar flex items-center gap-3 flex-row-reverse ${form.entities === r ? 'selected' : ''}`}
                        onClick={() => setField('entities', r)}
                      >
                        <div
                          style={{
                            width: 14,
                            height: 14,
                            borderRadius: '50%',
                            border: `1.5px solid ${form.entities === r ? GOLD : 'rgba(184,134,11,0.35)'}`,
                            background: form.entities === r ? GOLD : 'transparent',
                            flexShrink: 0,
                            transition: 'all 0.2s',
                            boxShadow: form.entities === r ? `0 0 8px ${GOLD}` : 'none',
                          }}
                        />
                        <span
                          style={{
                            color: form.entities === r ? '#e8d5a3' : 'rgba(200,185,168,0.6)',
                            fontFamily: 'Tajawal, sans-serif',
                            fontSize: '0.95rem',
                            transition: 'color 0.2s',
                          }}
                        >
                          {r}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {current.id === 'sectors' && (
                  <div className="flex flex-wrap gap-2 justify-end">
                    {SECTORS.map(s => (
                      <div
                        key={s}
                        className={`sector-chip-ar ${form.sectors.includes(s) ? 'selected' : ''}`}
                        onClick={() => toggleSector(s)}
                      >
                        {s}
                      </div>
                    ))}
                    {form.sectors.length > 0 && (
                      <div
                        className="mt-3 w-full text-xs text-right"
                        style={{ color: 'rgba(184,134,11,0.5)', fontFamily: 'Tajawal, sans-serif' }}
                      >
                        {form.sectors.length} {form.sectors.length === 1 ? 'قطاع' : 'قطاعات'} محددة
                      </div>
                    )}
                  </div>
                )}

                {current.id === 'sovereigntyStatus' && (
                  <div className="flex flex-col gap-2">
                    {SOVEREIGNTY_OPTIONS.map(opt => (
                      <div
                        key={opt}
                        className={`radio-option-ar flex items-start gap-3 flex-row-reverse ${form.sovereigntyStatus === opt ? 'selected' : ''}`}
                        onClick={() => setField('sovereigntyStatus', opt)}
                      >
                        <div
                          style={{
                            width: 14,
                            height: 14,
                            borderRadius: '50%',
                            border: `1.5px solid ${form.sovereigntyStatus === opt ? GOLD : 'rgba(184,134,11,0.35)'}`,
                            background: form.sovereigntyStatus === opt ? GOLD : 'transparent',
                            flexShrink: 0,
                            marginTop: 2,
                            transition: 'all 0.2s',
                            boxShadow: form.sovereigntyStatus === opt ? `0 0 8px ${GOLD}` : 'none',
                          }}
                        />
                        <span
                          style={{
                            color: form.sovereigntyStatus === opt ? '#e8d5a3' : 'rgba(200,185,168,0.6)',
                            fontFamily: 'Tajawal, sans-serif',
                            fontSize: '0.95rem',
                            lineHeight: '1.6',
                            transition: 'color 0.2s',
                          }}
                        >
                          {opt}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {current.id === 'intendedUse' && (
                  <div className="flex flex-col gap-2">
                    {INTENDED_USE_OPTIONS.map(opt => (
                      <div
                        key={opt}
                        className={`radio-option-ar flex items-start gap-3 flex-row-reverse ${form.intendedUse === opt ? 'selected' : ''}`}
                        onClick={() => setField('intendedUse', opt)}
                      >
                        <div
                          style={{
                            width: 14,
                            height: 14,
                            borderRadius: '50%',
                            border: `1.5px solid ${form.intendedUse === opt ? GOLD : 'rgba(184,134,11,0.35)'}`,
                            background: form.intendedUse === opt ? GOLD : 'transparent',
                            flexShrink: 0,
                            marginTop: 2,
                            transition: 'all 0.2s',
                            boxShadow: form.intendedUse === opt ? `0 0 8px ${GOLD}` : 'none',
                          }}
                        />
                        <span
                          style={{
                            color: form.intendedUse === opt ? '#e8d5a3' : 'rgba(200,185,168,0.6)',
                            fontFamily: 'Tajawal, sans-serif',
                            fontSize: '0.95rem',
                            lineHeight: '1.6',
                            transition: 'color 0.2s',
                          }}
                        >
                          {opt}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {current.id === 'timeline' && (
                  <div className="flex flex-col gap-2">
                    {TIMELINE_OPTIONS.map(opt => (
                      <div
                        key={opt}
                        className={`radio-option-ar flex items-center gap-3 flex-row-reverse ${form.timeline === opt ? 'selected' : ''}`}
                        onClick={() => setField('timeline', opt)}
                      >
                        <div
                          style={{
                            width: 14,
                            height: 14,
                            borderRadius: '50%',
                            border: `1.5px solid ${form.timeline === opt ? GOLD : 'rgba(184,134,11,0.35)'}`,
                            background: form.timeline === opt ? GOLD : 'transparent',
                            flexShrink: 0,
                            transition: 'all 0.2s',
                            boxShadow: form.timeline === opt ? `0 0 8px ${GOLD}` : 'none',
                          }}
                        />
                        <span
                          style={{
                            color: form.timeline === opt ? '#e8d5a3' : 'rgba(200,185,168,0.6)',
                            fontFamily: 'Tajawal, sans-serif',
                            fontSize: '0.95rem',
                            transition: 'color 0.2s',
                          }}
                        >
                          {opt}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between mt-10 pt-8 flex-row-reverse" style={{ borderTop: '1px solid rgba(184,134,11,0.1)' }}>
                <button
                  onClick={handleBack}
                  disabled={step === 0}
                  className="flex items-center gap-2 text-xs tracking-widest"
                  style={{
                    color: step === 0 ? 'rgba(184,134,11,0.15)' : 'rgba(184,134,11,0.45)',
                    fontFamily: 'Tajawal, sans-serif',
                    background: 'none',
                    border: 'none',
                    cursor: step === 0 ? 'not-allowed' : 'pointer',
                    transition: 'color 0.2s',
                    padding: 0,
                  }}
                >
                  <ChevronLeft size={12} />
                  رجوع
                </button>

                <button
                  className="submit-btn-ar"
                  onClick={handleNext}
                  disabled={!canAdvance()}
                >
                  {isLast ? (
                    <>
                      <Shield size={13} />
                      إرسال للمراجعة المعمارية
                    </>
                  ) : (
                    <>
                      متابعة
                      <ChevronLeft size={13} />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {phase === 'encrypting' && (
            <div
              className="flex flex-col items-center justify-center text-center py-24"
              style={{ animation: 'fadeIn 0.5s ease forwards' }}
            >
              <div className="encrypt-ring-ar mb-8" />
              <div
                className="text-xs tracking-widest mb-3"
                style={{ color: GOLD, fontFamily: 'Tajawal, sans-serif', opacity: 0.8 }}
              >
                جارٍ المعالجة
              </div>
              <p
                className="text-xl"
                style={{ color: '#c8bfa8', letterSpacing: '0.02em', fontFamily: 'Tajawal, sans-serif' }}
              >
                تشفير بيانات السيادة...
              </p>
              <p
                className="mt-3 text-xs tracking-wider"
                style={{ color: 'rgba(184,134,11,0.35)', fontFamily: 'Tajawal, sans-serif' }}
              >
                تم تأمين الإرسال. لا تغلق هذه النافذة.
              </p>
            </div>
          )}

          {phase === 'confirmed' && (
            <div
              className="flex flex-col items-center justify-center text-center py-16"
              style={{ animation: 'fadeUp 0.7s ease forwards' }}
            >
              <div
                className="mb-8 flex items-center justify-center"
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  border: `1px solid ${GOLD}`,
                  boxShadow: `0 0 30px rgba(184,134,11,0.3)`,
                }}
              >
                <Shield size={26} style={{ color: GOLD }} />
              </div>

              <div
                className="text-xs tracking-widest mb-4"
                style={{ color: GOLD, fontFamily: 'Tajawal, sans-serif', opacity: 0.7 }}
              >
                تم استلام الإرسال
              </div>

              <h2
                className="text-3xl sm:text-4xl font-bold mb-5 leading-tight"
                style={{ color: '#e8d5a3', letterSpacing: '0.01em', maxWidth: 480, fontFamily: 'Tajawal, sans-serif' }}
              >
                تم تسجيل بيتكم.
              </h2>

              <p
                className="text-base mb-8"
                style={{ color: '#c8bfa8', maxWidth: 400, lineHeight: 1.8, fontFamily: 'Tajawal, sans-serif' }}
              >
                توقعوا تواصلاً آمناً خلال{' '}
                <span style={{ color: GOLD_LIGHT }}>نافذة الـ 72 ساعة.</span>
              </p>

              <div
                className="text-xs tracking-widest px-5 py-3 rounded"
                style={{
                  color: 'rgba(184,134,11,0.45)',
                  border: '1px solid rgba(184,134,11,0.15)',
                  fontFamily: 'Tajawal, sans-serif',
                  background: GOLD_DIM,
                  letterSpacing: '0.05em',
                }}
              >
                الوصول مقتصر على الشركاء المؤسسيين عبر مراجعة المهندس الخاص
              </div>

              <p className="mt-6 text-sm font-bold" style={{ color: 'rgba(184,134,11,0.6)', fontFamily: 'Tajawal, sans-serif' }}>
                تفعيل واحد. بيت واحد. إلى الأبد. 🦌🇦🇪
              </p>

              <a
                href="/"
                className="mt-8 text-xs tracking-widest flex items-center gap-2"
                style={{ color: 'rgba(184,134,11,0.4)', fontFamily: 'Tajawal, sans-serif', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = GOLD)}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.4)')}
              >
                العودة إلى البيت
                <ArrowRight size={12} />
              </a>
            </div>
          )}
        </div>
      </main>

      <div className="h-px w-full" style={{ background: 'linear-gradient(to right, transparent, rgba(184,134,11,0.2), transparent)' }} />
    </div>
  )
}
