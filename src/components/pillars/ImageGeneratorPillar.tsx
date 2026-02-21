import { useState } from 'react'
import { Image, Download, Copy, Check, Wand2, Settings } from 'lucide-react'

const STYLE_PRESETS: Record<string, string> = {
  'Facebook Ad': 'high-converting Facebook ad style, clean minimal background, professional product photography, 4K, dramatic lighting',
  'Instagram Story': 'vertical Instagram story format, bold typography, vibrant colors, lifestyle photography, 9:16 ratio',
  'YouTube Thumbnail': 'YouTube thumbnail style, high contrast, bold text overlay space, shocked expression, bright colors, clickbait aesthetic',
  'Luxury Product': 'luxury product photography, black background, gold accents, dramatic spotlight, premium brand feel, 4K',
  'Direct Response': 'direct response ad style, benefit headline space, before/after layout, clean white background, conversion-focused',
  'Gulf/Arabic Market': 'Arabian luxury aesthetic, gold and white palette, mosque architecture elements, premium lifestyle, Gulf market appeal',
  'Custom': '',
}

const ASPECT_RATIOS = [
  { label: '1:1 Square', w: 1024, h: 1024 },
  { label: '16:9 Landscape', w: 1344, h: 768 },
  { label: '9:16 Portrait', w: 768, h: 1344 },
  { label: '4:3 Standard', w: 1152, h: 896 },
]

export default function ImageGeneratorPillar() {
  const [prompt, setPrompt] = useState('')
  const [stylePreset, setStylePreset] = useState('Facebook Ad')
  const [aspectRatio, setAspectRatio] = useState(ASPECT_RATIOS[0])
  const [steps, setSteps] = useState(28)
  const [guidance, setGuidance] = useState(3.5)
  const [seed, setSeed] = useState(-1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  const buildFullPrompt = () => {
    const style = STYLE_PRESETS[stylePreset]
    return style ? `${prompt}, ${style}` : prompt
  }

  const generate = async () => {
    if (!prompt.trim()) return
    setIsGenerating(true)
    setError('')
    setGeneratedImage(null)

    try {
      const res = await fetch('http://localhost:7860/sdapi/v1/txt2img', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: buildFullPrompt(),
          negative_prompt: 'blurry, low quality, deformed, bad anatomy, watermark, text, logo, nsfw',
          width: aspectRatio.w,
          height: aspectRatio.h,
          steps,
          cfg_scale: guidance,
          seed,
        }),
      })

      if (!res.ok) throw new Error('Connection failed')
      const data = await res.json()
      setGeneratedImage(`data:image/png;base64,${data.images[0]}`)
    } catch {
      try {
        const res2 = await fetch('http://localhost:8000/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: buildFullPrompt(),
            width: aspectRatio.w,
            height: aspectRatio.h,
            num_inference_steps: steps,
            guidance_scale: guidance,
            seed,
          }),
        })
        if (!res2.ok) throw new Error('Connection failed')
        const blob = await res2.blob()
        setGeneratedImage(URL.createObjectURL(blob))
      } catch {
        setError('LOCAL_NOT_DETECTED')
      }
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadImage = () => {
    if (!generatedImage) return
    const a = document.createElement('a')
    a.href = generatedImage
    a.download = `marketersassets_img_${Date.now()}.png`
    a.click()
  }

  const copyPrompt = () => {
    navigator.clipboard.writeText(buildFullPrompt())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-gradient-to-br from-blue-950/40 to-black border-2 border-blue-500 p-6 sm:p-8 rounded-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl sm:text-3xl font-black text-blue-400 flex items-center gap-3">
          <Image size={32} />
          AI IMAGE FORGE
        </h2>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className={`p-2 rounded-lg transition ${showSettings ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
        >
          <Settings size={20} />
        </button>
      </div>

      <div className="bg-blue-900/20 border border-blue-500/30 p-4 rounded-xl text-sm">
        <p className="text-blue-200 font-bold mb-2">Local Flux.1 Setup (one-time, 2 min):</p>
        <ol className="text-gray-300 space-y-1 font-mono text-xs list-decimal list-inside">
          <li>Install: <span className="text-green-400">pip install diffusers transformers accelerate torch</span></li>
          <li>Run your local Flux server on port 8000 or use Automatic1111 on port 7860</li>
          <li>Alternatively: use ComfyUI with Flux.1-dev model</li>
        </ol>
        <p className="text-gray-400 text-xs mt-2">100% local — no API keys, no rate limits, unlimited generations</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-blue-400 font-bold mb-2 text-sm">Style Preset</label>
          <select
            value={stylePreset}
            onChange={e => setStylePreset(e.target.value)}
            className="w-full bg-black border border-blue-600/50 p-3 rounded-xl text-white text-sm focus:border-blue-400 focus:outline-none"
          >
            {Object.keys(STYLE_PRESETS).map(k => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-blue-400 font-bold mb-2 text-sm">Aspect Ratio</label>
          <div className="grid grid-cols-2 gap-2">
            {ASPECT_RATIOS.map(r => (
              <button
                key={r.label}
                onClick={() => setAspectRatio(r)}
                className={`text-xs px-2 py-2 rounded-lg border transition ${
                  aspectRatio.label === r.label
                    ? 'bg-blue-600 border-blue-400 text-white'
                    : 'bg-black border-blue-600/30 text-gray-400 hover:border-blue-500/60'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {showSettings && (
        <div className="grid sm:grid-cols-3 gap-4 bg-black/40 p-4 rounded-xl border border-blue-500/20">
          <div>
            <label className="block text-gray-400 text-xs font-bold mb-2">Steps: {steps}</label>
            <input type="range" min={10} max={50} value={steps} onChange={e => setSteps(Number(e.target.value))}
              className="w-full accent-blue-500" />
          </div>
          <div>
            <label className="block text-gray-400 text-xs font-bold mb-2">Guidance: {guidance}</label>
            <input type="range" min={1} max={10} step={0.5} value={guidance} onChange={e => setGuidance(Number(e.target.value))}
              className="w-full accent-blue-500" />
          </div>
          <div>
            <label className="block text-gray-400 text-xs font-bold mb-2">Seed (-1 = random)</label>
            <input
              type="number"
              value={seed}
              onChange={e => setSeed(Number(e.target.value))}
              className="w-full bg-black border border-blue-600/30 p-2 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      )}

      <div>
        <label className="block text-blue-400 font-bold mb-2">Your Prompt</label>
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="Describe your marketing image... (e.g. 'luxury watch on black velvet, dramatic lighting, premium product shot')"
          className="w-full h-32 bg-black border border-blue-600/50 p-4 rounded-xl text-white placeholder-blue-400/40 font-mono text-sm focus:outline-none focus:border-blue-400 resize-none"
        />
        <button
          onClick={copyPrompt}
          className="mt-2 flex items-center gap-1 text-xs text-gray-400 hover:text-blue-400 transition"
        >
          {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
          {copied ? 'Copied' : 'Copy full prompt'}
        </button>
      </div>

      <button
        onClick={generate}
        disabled={isGenerating || !prompt.trim()}
        className={`w-full py-5 rounded-xl font-black text-lg uppercase tracking-wide transition-all flex items-center justify-center gap-3 ${
          isGenerating
            ? 'bg-gray-700 cursor-not-allowed text-gray-400'
            : 'bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-500/20 text-white'
        }`}
      >
        <Wand2 size={24} />
        {isGenerating ? 'Generating...' : 'GENERATE IMAGE'}
      </button>

      {error === 'LOCAL_NOT_DETECTED' && (
        <div className="bg-orange-900/20 border border-orange-500/40 p-5 rounded-xl text-sm space-y-2">
          <p className="text-orange-300 font-bold">Local Flux server not detected</p>
          <p className="text-gray-400">Start your local Flux/Automatic1111/ComfyUI server and try again.</p>
          <div className="font-mono text-xs text-green-400 bg-black/40 p-3 rounded-lg space-y-1">
            <div># Option 1: Automatic1111 (port 7860)</div>
            <div>python launch.py --api --listen</div>
            <div className="mt-2"># Option 2: Custom Flux server (port 8000)</div>
            <div>python image_generator.py --serve</div>
          </div>
        </div>
      )}

      {generatedImage && (
        <div className="space-y-4">
          <div className="relative rounded-xl overflow-hidden border border-blue-500/30">
            <img src={generatedImage} alt="Generated" className="w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition flex items-end justify-center pb-4">
              <button
                onClick={downloadImage}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition"
              >
                <Download size={18} />
                Download PNG
              </button>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={downloadImage}
              className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition"
            >
              <Download size={18} />
              Download
            </button>
            <button
              onClick={() => setGeneratedImage(null)}
              className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold py-3 rounded-xl transition"
            >
              Generate New
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
