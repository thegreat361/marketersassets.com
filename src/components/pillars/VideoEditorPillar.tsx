import { useState, useRef, useEffect } from 'react'
import { Film, Plus, Trash2, Download, Play, Square, Type, Music } from 'lucide-react'

interface Caption {
  id: string
  text: string
  start: number
  end: number
  position: 'bottom' | 'top' | 'center'
  fontSize: number
  color: string
}

export default function VideoEditorPillar() {
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [musicFile, setMusicFile] = useState<File | null>(null)
  const [captions, setCaptions] = useState<Caption[]>([])
  const [isExporting, setIsExporting] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [exportProgress, setExportProgress] = useState(0)
  const [exportedUrl, setExportedUrl] = useState<string | null>(null)
  const [trimStart, setTrimStart] = useState(0)
  const [trimEnd, setTrimEnd] = useState(0)
  const [activeCaption, setActiveCaption] = useState<Caption | null>(null)

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)
  const musicInputRef = useRef<HTMLInputElement>(null)
  const animFrameRef = useRef<number>(0)

  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setVideoFile(file)
    const url = URL.createObjectURL(file)
    setVideoUrl(url)
    setExportedUrl(null)
    setCaptions([])
  }

  const onVideoLoaded = () => {
    const v = videoRef.current
    if (!v) return
    setDuration(v.duration)
    setTrimEnd(v.duration)
    if (canvasRef.current) {
      canvasRef.current.width = v.videoWidth
      canvasRef.current.height = v.videoHeight
    }
  }

  const onTimeUpdate = () => {
    if (!videoRef.current) return
    const t = videoRef.current.currentTime
    setCurrentTime(t)
    const cap = captions.find(c => t >= c.start && t <= c.end) ?? null
    setActiveCaption(cap)
  }

  const addCaption = () => {
    const newCap: Caption = {
      id: Math.random().toString(36).slice(2),
      text: 'Your caption here',
      start: Math.floor(currentTime),
      end: Math.min(Math.floor(currentTime) + 5, duration),
      position: 'bottom',
      fontSize: 40,
      color: '#ffffff',
    }
    setCaptions(prev => [...prev, newCap])
  }

  const updateCaption = (id: string, field: keyof Caption, value: string | number) => {
    setCaptions(prev => prev.map(c => c.id === id ? { ...c, [field]: value } : c))
  }

  const removeCaption = (id: string) => {
    setCaptions(prev => prev.filter(c => c.id !== id))
  }

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  const exportVideo = async () => {
    if (!videoRef.current || !canvasRef.current || !videoFile) return
    setIsExporting(true)
    setExportProgress(0)
    setExportedUrl(null)

    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    video.currentTime = trimStart
    await new Promise(r => setTimeout(r, 100))

    const stream = canvas.captureStream(30)
    const chunks: Blob[] = []

    let audioStream: MediaStream | undefined
    try {
      const audioCtx = new AudioContext()
      const source = audioCtx.createMediaElementSource(video)
      const dest = audioCtx.createMediaStreamDestination()
      source.connect(dest)
      source.connect(audioCtx.destination)
      audioStream = dest.stream
      stream.addTrack(audioStream.getAudioTracks()[0])
    } catch {
    }

    const recorder = new MediaRecorder(stream, {
      mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : 'video/webm',
    })

    recorder.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data) }
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' })
      setExportedUrl(URL.createObjectURL(blob))
      setIsExporting(false)
      setExportProgress(100)
    }

    recorder.start()
    video.play()

    const renderFrame = () => {
      if (!videoRef.current || !ctx || !canvas) return
      const v = videoRef.current
      if (v.currentTime >= (trimEnd || v.duration)) {
        recorder.stop()
        v.pause()
        return
      }
      ctx.drawImage(v, 0, 0, canvas.width, canvas.height)
      const t = v.currentTime
      const cap = captions.find(c => t >= c.start && t <= c.end)
      if (cap) {
        ctx.save()
        const fs = cap.fontSize || 40
        ctx.font = `bold ${fs}px Arial`
        ctx.textAlign = 'center'
        ctx.strokeStyle = 'black'
        ctx.lineWidth = fs / 12
        ctx.fillStyle = cap.color || '#ffffff'
        const x = canvas.width / 2
        const y = cap.position === 'top' ? fs * 1.5 : cap.position === 'center' ? canvas.height / 2 : canvas.height - fs
        ctx.strokeText(cap.text, x, y)
        ctx.fillText(cap.text, x, y)
        ctx.restore()
      }
      const prog = Math.min(100, ((t - trimStart) / ((trimEnd || duration) - trimStart)) * 100)
      setExportProgress(Math.round(prog))
      animFrameRef.current = requestAnimationFrame(renderFrame)
    }

    requestAnimationFrame(renderFrame)
  }

  const downloadExport = () => {
    if (!exportedUrl) return
    const a = document.createElement('a')
    a.href = exportedUrl
    a.download = `marketersassets_edited_${Date.now()}.webm`
    a.click()
  }

  return (
    <div className="bg-gradient-to-br from-orange-950/40 to-black border-2 border-orange-500 p-6 sm:p-8 rounded-2xl space-y-6">
      <h2 className="text-2xl sm:text-3xl font-black text-orange-400 flex items-center gap-3">
        <Film size={32} />
        VIDEO EDITOR — AUTO CAPTION + EXPORT
      </h2>

      {!videoUrl ? (
        <div
          onClick={() => videoInputRef.current?.click()}
          className="border-2 border-dashed border-orange-500/40 hover:border-orange-400/70 rounded-xl p-12 text-center cursor-pointer transition group"
        >
          <Film size={48} className="mx-auto mb-4 text-orange-400/50 group-hover:text-orange-400 transition" />
          <p className="text-gray-400 font-bold">Click to upload video</p>
          <p className="text-gray-500 text-sm mt-1">MP4, WebM, MOV supported</p>
          <input ref={videoInputRef} type="file" accept="video/*" className="hidden" onChange={handleVideoUpload} />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative bg-black rounded-xl overflow-hidden border border-orange-500/30">
            <video
              ref={videoRef}
              src={videoUrl}
              onLoadedMetadata={onVideoLoaded}
              onTimeUpdate={onTimeUpdate}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full max-h-72"
            />
            {activeCaption && (
              <div
                className={`absolute left-0 right-0 px-4 text-center pointer-events-none ${
                  activeCaption.position === 'top' ? 'top-4' : activeCaption.position === 'center' ? 'top-1/2 -translate-y-1/2' : 'bottom-4'
                }`}
              >
                <span
                  className="font-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
                  style={{ color: activeCaption.color, fontSize: `${activeCaption.fontSize * 0.5}px` }}
                >
                  {activeCaption.text}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => { videoRef.current?.paused ? videoRef.current?.play() : videoRef.current?.pause() }}
              className="bg-orange-600 hover:bg-orange-500 p-3 rounded-xl transition"
            >
              {isPlaying ? <Square size={18} /> : <Play size={18} />}
            </button>
            <div className="flex-1 bg-gray-800 rounded-full h-2 overflow-hidden cursor-pointer"
              onClick={e => {
                const rect = e.currentTarget.getBoundingClientRect()
                const pct = (e.clientX - rect.left) / rect.width
                if (videoRef.current) videoRef.current.currentTime = pct * duration
              }}
            >
              <div className="bg-orange-500 h-full transition-all" style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }} />
            </div>
            <span className="text-gray-400 text-xs font-mono">{formatTime(currentTime)} / {formatTime(duration)}</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-orange-400 font-bold text-xs mb-1">Trim Start: {formatTime(trimStart)}</label>
              <input type="range" min={0} max={duration} step={0.1} value={trimStart}
                onChange={e => setTrimStart(Number(e.target.value))} className="w-full accent-orange-500" />
            </div>
            <div>
              <label className="block text-orange-400 font-bold text-xs mb-1">Trim End: {formatTime(trimEnd || duration)}</label>
              <input type="range" min={0} max={duration} step={0.1} value={trimEnd || duration}
                onChange={e => setTrimEnd(Number(e.target.value))} className="w-full accent-orange-500" />
            </div>
          </div>

          <div>
            <label className="block text-orange-400 font-bold text-xs mb-2 flex items-center gap-1">
              <Music size={12} /> Background Music (optional)
            </label>
            <button
              onClick={() => musicInputRef.current?.click()}
              className="bg-black border border-orange-500/30 hover:border-orange-400/60 text-gray-400 hover:text-orange-300 text-sm px-4 py-2 rounded-lg transition"
            >
              {musicFile ? musicFile.name : 'Upload MP3/WAV'}
            </button>
            <input ref={musicInputRef} type="file" accept="audio/*" className="hidden" onChange={e => setMusicFile(e.target.files?.[0] ?? null)} />
          </div>
        </div>
      )}

      {videoUrl && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-orange-400 font-black flex items-center gap-2">
              <Type size={18} /> Captions ({captions.length})
            </h3>
            <button
              onClick={addCaption}
              className="bg-orange-600 hover:bg-orange-500 text-white font-bold px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition"
            >
              <Plus size={16} /> Add Caption
            </button>
          </div>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {captions.length === 0 && (
              <div className="text-center py-6 text-gray-500 text-sm">
                No captions yet. Add captions to overlay on your video.
              </div>
            )}
            {captions.map(cap => (
              <div key={cap.id} className="bg-black/50 border border-orange-500/20 p-4 rounded-xl space-y-3">
                <div className="flex items-center gap-2">
                  <input
                    value={cap.text}
                    onChange={e => updateCaption(cap.id, 'text', e.target.value)}
                    className="flex-1 bg-transparent border border-orange-500/30 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-orange-400"
                    placeholder="Caption text..."
                  />
                  <button onClick={() => removeCaption(cap.id)} className="text-gray-500 hover:text-red-400 transition p-1">
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <div>
                    <label className="text-gray-500 text-xs">Start (s)</label>
                    <input type="number" min={0} max={duration} step={0.5} value={cap.start}
                      onChange={e => updateCaption(cap.id, 'start', Number(e.target.value))}
                      className="w-full bg-black border border-gray-700 rounded-lg px-2 py-1 text-white text-xs focus:outline-none mt-1" />
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs">End (s)</label>
                    <input type="number" min={0} max={duration} step={0.5} value={cap.end}
                      onChange={e => updateCaption(cap.id, 'end', Number(e.target.value))}
                      className="w-full bg-black border border-gray-700 rounded-lg px-2 py-1 text-white text-xs focus:outline-none mt-1" />
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs">Position</label>
                    <select value={cap.position} onChange={e => updateCaption(cap.id, 'position', e.target.value)}
                      className="w-full bg-black border border-gray-700 rounded-lg px-2 py-1 text-white text-xs focus:outline-none mt-1">
                      <option value="bottom">Bottom</option>
                      <option value="top">Top</option>
                      <option value="center">Center</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs">Color</label>
                    <input type="color" value={cap.color}
                      onChange={e => updateCaption(cap.id, 'color', e.target.value)}
                      className="w-full h-8 bg-black border border-gray-700 rounded-lg mt-1 cursor-pointer" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {videoUrl && (
        <div className="space-y-3">
          <canvas ref={canvasRef} className="hidden" />

          {isExporting && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-gray-400">
                <span>Rendering video...</span>
                <span>{exportProgress}%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <div className="bg-orange-500 h-full rounded-full transition-all" style={{ width: `${exportProgress}%` }} />
              </div>
            </div>
          )}

          {!exportedUrl ? (
            <button
              onClick={exportVideo}
              disabled={isExporting}
              className={`w-full py-5 rounded-xl font-black text-lg uppercase tracking-wide transition-all flex items-center justify-center gap-3 ${
                isExporting ? 'bg-gray-700 cursor-not-allowed text-gray-400' : 'bg-orange-600 hover:bg-orange-500 shadow-lg shadow-orange-500/20 text-white'
              }`}
            >
              <Film size={24} />
              {isExporting ? `Rendering ${exportProgress}%...` : 'RENDER + EXPORT VIDEO'}
            </button>
          ) : (
            <div className="space-y-3">
              <div className="bg-green-900/20 border border-green-500/40 p-4 rounded-xl text-center">
                <p className="text-green-400 font-black">Video rendered successfully</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={downloadExport}
                  className="flex-1 bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition"
                >
                  <Download size={18} />
                  Download WebM
                </button>
                <button
                  onClick={() => { setExportedUrl(null); setVideoUrl(null); setVideoFile(null); setCaptions([]) }}
                  className="bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold px-6 py-4 rounded-xl transition"
                >
                  New Edit
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
