import { useState, useRef } from 'react'
import { Mic, Play, Download, Upload, Globe } from 'lucide-react'

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'Arabic' },
  { code: 'fr', label: 'French' },
  { code: 'es', label: 'Spanish' },
  { code: 'de', label: 'German' },
  { code: 'zh-cn', label: 'Chinese' },
  { code: 'ja', label: 'Japanese' },
  { code: 'ko', label: 'Korean' },
  { code: 'pt', label: 'Portuguese' },
  { code: 'hi', label: 'Hindi' },
]

const VOICE_TEMPLATES = [
  'Welcome to our exclusive offer. This is your one chance to own the most powerful AI marketing system ever built.',
  'مرحباً بكم في نظام التسويق الذكي. هذه فرصتك للامتلاك الكامل لأقوى نظام تسويق بالذكاء الاصطناعي.',
  'Dear investor, the opportunity before you is unprecedented. Join the sovereign marketing revolution today.',
  'Custom voice-over text goes here...',
]

export default function VoiceTTSPillar() {
  const [text, setText] = useState('')
  const [language, setLanguage] = useState('en')
  const [speed, setSpeed] = useState(1.0)
  const [isGenerating, setIsGenerating] = useState(false)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [speakerFile, setSpeakerFile] = useState<File | null>(null)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  const generate = async () => {
    if (!text.trim()) return
    setIsGenerating(true)
    setError('')
    setAudioUrl(null)

    try {
      const formData = new FormData()
      formData.append('text', text)
      formData.append('language', language)
      formData.append('speed', String(speed))
      if (speakerFile) formData.append('speaker_wav', speakerFile)

      const res = await fetch('http://localhost:8001/tts', {
        method: 'POST',
        body: formData,
      })

      if (!res.ok) throw new Error('Connection failed')
      const blob = await res.blob()
      setAudioUrl(URL.createObjectURL(blob))
    } catch {
      setError('LOCAL_NOT_DETECTED')
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadAudio = () => {
    if (!audioUrl) return
    const a = document.createElement('a')
    a.href = audioUrl
    a.download = `marketersassets_voice_${Date.now()}.wav`
    a.click()
  }

  return (
    <div className="bg-gradient-to-br from-emerald-950/40 to-black border-2 border-emerald-500 p-6 sm:p-8 rounded-2xl space-y-6">
      <h2 className="text-2xl sm:text-3xl font-black text-emerald-400 flex items-center gap-3">
        <Mic size={32} />
        VOICE FORGE — TTS + CLONING
      </h2>

      <div className="bg-emerald-900/20 border border-emerald-500/30 p-4 rounded-xl text-sm">
        <p className="text-emerald-200 font-bold mb-2">Local XTTS-v2 Setup (one-time):</p>
        <div className="font-mono text-xs text-gray-300 bg-black/40 p-3 rounded-lg space-y-1">
          <div className="text-green-400">pip install TTS torch</div>
          <div className="text-green-400">python voice_generator.py --serve --port 8001</div>
        </div>
        <p className="text-gray-400 text-xs mt-2">Multilingual • Voice cloning with 3s sample • 100% local</p>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-emerald-400 font-bold text-sm">Voice Templates</label>
        </div>
        <div className="grid sm:grid-cols-2 gap-2">
          {VOICE_TEMPLATES.map((t, i) => (
            <button
              key={i}
              onClick={() => setText(t)}
              className="text-left text-xs p-3 bg-black/40 border border-emerald-500/20 hover:border-emerald-400/50 rounded-lg text-gray-400 hover:text-gray-200 transition line-clamp-2"
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-emerald-400 font-bold mb-2">Script / Text</label>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Type or paste your voice-over script here..."
          className="w-full h-36 bg-black border border-emerald-600/50 p-4 rounded-xl text-white placeholder-emerald-400/30 font-mono text-sm focus:outline-none focus:border-emerald-400 resize-none"
        />
        <div className="text-xs text-gray-500 mt-1">{text.length} characters</div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-emerald-400 font-bold mb-2 text-sm flex items-center gap-2">
            <Globe size={14} /> Language
          </label>
          <select
            value={language}
            onChange={e => setLanguage(e.target.value)}
            className="w-full bg-black border border-emerald-600/50 p-3 rounded-xl text-white text-sm focus:border-emerald-400 focus:outline-none"
          >
            {LANGUAGES.map(l => (
              <option key={l.code} value={l.code}>{l.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-emerald-400 font-bold mb-2 text-sm">Speed: {speed.toFixed(1)}x</label>
          <input
            type="range"
            min={0.5}
            max={2.0}
            step={0.1}
            value={speed}
            onChange={e => setSpeed(Number(e.target.value))}
            className="w-full mt-3 accent-emerald-500"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0.5x Slow</span>
            <span>2.0x Fast</span>
          </div>
        </div>
      </div>

      <div className="bg-black/40 border border-emerald-500/20 p-4 rounded-xl">
        <label className="block text-emerald-400 font-bold mb-3 text-sm flex items-center gap-2">
          <Upload size={14} /> Voice Clone Sample (optional — 3-6s clean audio)
        </label>
        <div className="flex items-center gap-3">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-emerald-900/30 hover:bg-emerald-800/40 border border-emerald-500/40 text-emerald-300 text-sm font-bold px-4 py-2 rounded-lg transition"
          >
            {speakerFile ? speakerFile.name : 'Upload WAV/MP3'}
          </button>
          {speakerFile && (
            <button
              onClick={() => setSpeakerFile(null)}
              className="text-xs text-gray-400 hover:text-red-400 transition"
            >
              Remove
            </button>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={e => setSpeakerFile(e.target.files?.[0] ?? null)}
          />
        </div>
        <p className="text-xs text-gray-500 mt-2">Upload a reference voice to clone that speaker's style and tone</p>
      </div>

      <button
        onClick={generate}
        disabled={isGenerating || !text.trim()}
        className={`w-full py-5 rounded-xl font-black text-lg uppercase tracking-wide transition-all flex items-center justify-center gap-3 ${
          isGenerating
            ? 'bg-gray-700 cursor-not-allowed text-gray-400'
            : 'bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-500/20 text-white'
        }`}
      >
        <Mic size={24} />
        {isGenerating ? 'Generating Voice...' : 'GENERATE VOICE'}
      </button>

      {error === 'LOCAL_NOT_DETECTED' && (
        <div className="bg-orange-900/20 border border-orange-500/40 p-5 rounded-xl text-sm space-y-2">
          <p className="text-orange-300 font-bold">Local XTTS server not detected on port 8001</p>
          <div className="font-mono text-xs text-green-400 bg-black/40 p-3 rounded-lg space-y-1">
            <div>pip install TTS torch</div>
            <div>python voice_generator.py --serve --port 8001</div>
          </div>
        </div>
      )}

      {audioUrl && (
        <div className="bg-black/50 border border-emerald-500/30 p-5 rounded-xl space-y-4">
          <h3 className="text-emerald-400 font-black text-lg">Generated Audio</h3>
          <audio ref={audioRef} src={audioUrl} controls className="w-full" />
          <div className="flex gap-3">
            <button
              onClick={downloadAudio}
              className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition"
            >
              <Download size={18} />
              Download WAV
            </button>
            <button
              onClick={() => { setAudioUrl(null); setText('') }}
              className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold py-3 rounded-xl transition"
            >
              New Voice
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
