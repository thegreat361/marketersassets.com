import { useState, useEffect, useRef } from 'react'
import { Shield, ChevronRight, Lock, ArrowLeft } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { scoreVettedHouse, VettingSubmission } from '../lib/qualification-scorecard'

const GOLD = '#B8860B'
const GOLD_LIGHT = '#d4a832'
const GOLD_DIM = 'rgba(184,134,11,0.15)'

const EMIRATES = [
  'Abu Dhabi',
  'Dubai',
  'Sharjah',
  'Ras Al Khaimah',
  'Ajman',
  'Fujairah',
  'Umm Al Quwain',
]

const ENTITY_RANGES = [
  '1–5 entities',
  '6–20 entities',
  '21–50 entities',
  '50+ entities',
]

const SECTORS = [
  'Real Estate',
  'Energy & Infrastructure',
  'Finance & Private Equity',
  'Technology & AI',
  'Healthcare',
  'Media & Communications',
  'Logistics & Trade',
  'Hospitality & Tourism',
  'Agriculture & Food Security',
  'Defense & Security',
]

const SOVEREIGNTY_OPTIONS = [
  'Strong preference for sovereign, family-owned infrastructure',
  'Partial – open to hybrid cloud with oversight',
  'Flexible – outcome matters more than architecture',
  'Exploring options, no defined stance yet',
]

const INTENDED_USE_OPTIONS = [
  'Private family legacy & generational preservation',
  'Regional network distribution to allies & affiliates',
  'White-label deployment across portfolio companies',
  'Internal command infrastructure for the holding group',
  'Build a sovereign AI ecosystem for the emirate',
  'Gift or transfer to allied houses & institutional partners',
]

const TIMELINE_OPTIONS = [
  'Immediate – within 30 days',
  'Q2 2026 – within 90 days',
  'H2 2026 – within 6 months',
  'Exploratory – no fixed timeline',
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
  { id: 'houseName', label: 'House Name', subtitle: 'The name of your family office, holding group, or sovereign entity.' },
  { id: 'emirate', label: 'Home Emirate', subtitle: 'Select the emirate from which this House operates its principal affairs.' },
  { id: 'entities', label: 'Portfolio Scale', subtitle: 'How many legal entities fall under the umbrella of this House?' },
  { id: 'sectors', label: 'Sectors of Operation', subtitle: 'Select all sectors in which this House holds active positions.' },
  { id: 'sovereigntyStatus', label: 'Sovereignty Stance', subtitle: 'Describe your preferred posture regarding data sovereignty and infrastructure ownership.' },
  { id: 'intendedUse', label: 'Intended Directive', subtitle: 'How does this House intend to deploy the Al Maha Engine?' },
  { id: 'timeline', label: 'Deployment Timeline', subtitle: 'Indicate the preferred window for full activation.' },
]

type Phase = 'form' | 'encrypting' | 'confirmed'

export default function AlignmentReview() {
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
      const current = f.sectors
      return {
        ...f,
        sectors: current.includes(sector)
          ? current.filter(s => s !== sector)
          : [...current, sector],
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
      style={{ background: '#080808', fontFamily: "'Playfair Display', Georgia, serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,600&family=Inter:wght@300;400;500&display=swap');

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

        .vetting-card {
          animation: borderBreath 4s ease-in-out infinite;
        }

        .vetting-input {
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(184,134,11,0.3);
          color: #e8d5a3;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.125rem;
          outline: none;
          width: 100%;
          padding: 0.5rem 0;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .vetting-input:focus {
          border-bottom-color: ${GOLD_LIGHT};
          box-shadow: 0 2px 0 0 rgba(212,168,50,0.4);
        }
        .vetting-input::placeholder {
          color: rgba(232,213,163,0.25);
          font-style: italic;
        }

        .radio-option {
          cursor: pointer;
          border: 1px solid rgba(184,134,11,0.2);
          border-radius: 8px;
          padding: 0.875rem 1.25rem;
          transition: all 0.25s ease;
          background: rgba(184,134,11,0.02);
        }
        .radio-option:hover {
          border-color: rgba(184,134,11,0.45);
          background: rgba(184,134,11,0.05);
        }
        .radio-option.selected {
          border-color: ${GOLD};
          background: rgba(184,134,11,0.1);
          animation: pulseGold 2s ease-in-out 1;
          box-shadow: 0 0 0 1px rgba(184,134,11,0.3) inset;
        }

        .sector-chip {
          cursor: pointer;
          border: 1px solid rgba(184,134,11,0.2);
          border-radius: 6px;
          padding: 0.5rem 0.875rem;
          font-size: 0.78rem;
          letter-spacing: 0.05em;
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          transition: all 0.2s ease;
          background: rgba(184,134,11,0.02);
          color: rgba(232,213,163,0.65);
        }
        .sector-chip:hover {
          border-color: rgba(184,134,11,0.4);
          color: #e8d5a3;
          background: rgba(184,134,11,0.06);
        }
        .sector-chip.selected {
          border-color: ${GOLD};
          background: rgba(184,134,11,0.12);
          color: #d4a832;
          box-shadow: 0 0 8px rgba(184,134,11,0.2);
        }

        .step-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(184,134,11,0.2);
          transition: all 0.35s ease;
        }
        .step-dot.active {
          background: ${GOLD};
          box-shadow: 0 0 6px rgba(184,134,11,0.6);
          width: 20px;
          border-radius: 3px;
        }
        .step-dot.done {
          background: rgba(184,134,11,0.5);
        }

        .submit-btn {
          background: transparent;
          border: 1px solid rgba(184,134,11,0.5);
          color: #d4a832;
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          letter-spacing: 0.15em;
          font-size: 0.72rem;
          text-transform: uppercase;
          padding: 0.875rem 2rem;
          cursor: pointer;
          transition: all 0.35s cubic-bezier(0.23,1,0.32,1);
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
        }
        .submit-btn:hover:not(:disabled) {
          background: rgba(184,134,11,0.1);
          border-color: ${GOLD};
          box-shadow: 0 0 24px rgba(184,134,11,0.25);
          color: #e8c64a;
        }
        .submit-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .encrypt-ring {
          width: 56px;
          height: 56px;
          border: 2px solid transparent;
          border-top-color: ${GOLD};
          border-right-color: rgba(184,134,11,0.3);
          border-radius: 50%;
          animation: encryptSpin 1s linear infinite;
        }
      `}</style>

      {/* Header */}
      <header
        className="flex items-center justify-between px-8 py-6 border-b"
        style={{ borderColor: 'rgba(184,134,11,0.12)' }}
      >
        <a
          href="/"
          className="flex items-center gap-2 text-xs tracking-widest uppercase"
          style={{ color: 'rgba(184,134,11,0.5)', fontFamily: 'Inter, sans-serif', textDecoration: 'none', transition: 'color 0.2s' }}
          onMouseEnter={e => (e.currentTarget.style.color = GOLD)}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.5)')}
        >
          <ArrowLeft size={13} />
          Return
        </a>

        <div
          className="flex items-center gap-2 text-xs tracking-widest uppercase"
          style={{ color: 'rgba(184,134,11,0.4)', fontFamily: 'Inter, sans-serif' }}
        >
          <Lock size={11} />
          House Vetting Protocol &bull; Restricted Access
        </div>

        <div style={{ width: 80 }} />
      </header>

      {/* Main */}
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
              className="vetting-card rounded-2xl border p-10 sm:p-14"
              style={{
                background: 'linear-gradient(160deg, rgba(16,13,8,0.99) 0%, rgba(8,8,8,0.99) 100%)',
                borderColor: 'rgba(184,134,11,0.25)',
              }}
            >
              {/* Step progress */}
              <div className="flex items-center gap-2 mb-10">
                {QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className={`step-dot ${i === step ? 'active' : i < step ? 'done' : ''}`}
                  />
                ))}
                <span
                  className="ml-3 text-xs tracking-widest"
                  style={{ color: 'rgba(184,134,11,0.4)', fontFamily: 'Inter, sans-serif' }}
                >
                  {step + 1} / {QUESTIONS.length}
                </span>
              </div>

              {/* Question block */}
              <div
                key={step}
                style={{ animation: 'fadeUp 0.4s ease forwards' }}
              >
                <div
                  className="text-xs tracking-widest uppercase mb-2"
                  style={{ color: GOLD, fontFamily: 'Inter, sans-serif', opacity: 0.7 }}
                >
                  Question {step + 1}
                </div>
                <h2
                  className="text-2xl sm:text-3xl font-bold mb-2 leading-snug"
                  style={{ color: '#e8d5a3', letterSpacing: '0.02em' }}
                >
                  {current.label}
                </h2>
                <p
                  className="mb-8 text-sm italic"
                  style={{ color: 'rgba(200,185,168,0.55)', fontFamily: 'Playfair Display, serif' }}
                >
                  {current.subtitle}
                </p>

                {/* Inputs */}
                {current.id === 'houseName' && (
                  <input
                    ref={inputRef}
                    type="text"
                    className="vetting-input"
                    placeholder="e.g. Al Muraqqabat Holding Group"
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
                        className={`radio-option flex items-center gap-3 ${form.emirate === em ? 'selected' : ''}`}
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
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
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
                        className={`radio-option flex items-center gap-3 ${form.entities === r ? 'selected' : ''}`}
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
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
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
                  <div className="flex flex-wrap gap-2">
                    {SECTORS.map(s => (
                      <div
                        key={s}
                        className={`sector-chip ${form.sectors.includes(s) ? 'selected' : ''}`}
                        onClick={() => toggleSector(s)}
                      >
                        {s}
                      </div>
                    ))}
                    {form.sectors.length > 0 && (
                      <div
                        className="mt-3 w-full text-xs italic"
                        style={{ color: 'rgba(184,134,11,0.5)', fontFamily: 'Inter, sans-serif' }}
                      >
                        {form.sectors.length} sector{form.sectors.length > 1 ? 's' : ''} selected
                      </div>
                    )}
                  </div>
                )}

                {current.id === 'sovereigntyStatus' && (
                  <div className="flex flex-col gap-2">
                    {SOVEREIGNTY_OPTIONS.map(opt => (
                      <div
                        key={opt}
                        className={`radio-option flex items-start gap-3 ${form.sovereigntyStatus === opt ? 'selected' : ''}`}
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
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
                            lineHeight: '1.5',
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
                        className={`radio-option flex items-start gap-3 ${form.intendedUse === opt ? 'selected' : ''}`}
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
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
                            lineHeight: '1.5',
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
                        className={`radio-option flex items-center gap-3 ${form.timeline === opt ? 'selected' : ''}`}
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
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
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

              {/* Navigation */}
              <div className="flex items-center justify-between mt-10 pt-8" style={{ borderTop: '1px solid rgba(184,134,11,0.1)' }}>
                <button
                  onClick={handleBack}
                  disabled={step === 0}
                  className="flex items-center gap-2 text-xs tracking-widest uppercase"
                  style={{
                    color: step === 0 ? 'rgba(184,134,11,0.15)' : 'rgba(184,134,11,0.45)',
                    fontFamily: 'Inter, sans-serif',
                    background: 'none',
                    border: 'none',
                    cursor: step === 0 ? 'not-allowed' : 'pointer',
                    transition: 'color 0.2s',
                    padding: 0,
                  }}
                >
                  <ArrowLeft size={12} />
                  Back
                </button>

                <button
                  className="submit-btn"
                  onClick={handleNext}
                  disabled={!canAdvance()}
                >
                  {isLast ? (
                    <>
                      <Shield size={13} />
                      Submit to Architect for Review
                    </>
                  ) : (
                    <>
                      Continue
                      <ChevronRight size={13} />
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
              <div className="encrypt-ring mb-8" />
              <div
                className="text-xs tracking-widest uppercase mb-3"
                style={{ color: GOLD, fontFamily: 'Inter, sans-serif', opacity: 0.8 }}
              >
                Processing
              </div>
              <p
                className="text-xl italic"
                style={{ color: '#c8bfa8', letterSpacing: '0.04em' }}
              >
                Encrypting Sovereignty Data...
              </p>
              <p
                className="mt-3 text-xs tracking-wider"
                style={{ color: 'rgba(184,134,11,0.35)', fontFamily: 'Inter, sans-serif' }}
              >
                Submission secured. Do not close this window.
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
                className="text-xs tracking-widest uppercase mb-4"
                style={{ color: GOLD, fontFamily: 'Inter, sans-serif', opacity: 0.7 }}
              >
                Transmission Received
              </div>

              <h2
                className="text-3xl sm:text-4xl font-bold mb-5 leading-tight"
                style={{ color: '#e8d5a3', letterSpacing: '0.02em', maxWidth: 480 }}
              >
                Your House has been logged.
              </h2>

              <p
                className="text-base italic mb-8"
                style={{ color: '#c8bfa8', maxWidth: 400, lineHeight: 1.75 }}
              >
                Expect a secure ping within the{' '}
                <span style={{ color: GOLD_LIGHT }}>72-hour landing window.</span>
              </p>

              <div
                className="text-xs tracking-widest uppercase px-5 py-3 rounded"
                style={{
                  color: 'rgba(184,134,11,0.45)',
                  border: '1px solid rgba(184,134,11,0.15)',
                  fontFamily: 'Inter, sans-serif',
                  background: GOLD_DIM,
                  letterSpacing: '0.2em',
                }}
              >
                Access is restricted to institutional partners via private Architect Review
              </div>

              <a
                href="/"
                className="mt-10 text-xs tracking-widest uppercase flex items-center gap-2"
                style={{ color: 'rgba(184,134,11,0.4)', fontFamily: 'Inter, sans-serif', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = GOLD)}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(184,134,11,0.4)')}
              >
                <ArrowLeft size={12} />
                Return to House
              </a>
            </div>
          )}
        </div>
      </main>

      {/* Footer hairline */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(to right, transparent, rgba(184,134,11,0.2), transparent)' }} />
    </div>
  )
}
