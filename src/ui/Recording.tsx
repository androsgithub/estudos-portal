import { Pause, Play, Undo2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Recording } from '@/lib/recordings'
import { Button } from './bits'

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

/** Grava pelo microfone e para sozinho no limite. `failed`: o navegador não tem ou não liberou o microfone. */
export function useRecorder(limit: number, onDone: (r: Recording) => void) {
  const [state, setState] = useState<'idle' | 'asking' | 'on' | 'failed'>('idle')
  const [seconds, setSeconds] = useState(0)
  const stopNow = useRef(() => {})
  const gone = useRef(false)
  useEffect(() => {
    gone.current = false
    return () => {
      gone.current = true
      stopNow.current()
    }
  }, [])

  const start = async () => {
    setState('asking')
    setSeconds(0)
    let stream: MediaStream | undefined
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mic = stream
      const off = () => mic.getTracks().forEach((t) => t.stop())
      // Saiu da tela enquanto o navegador perguntava: solta o microfone.
      if (gone.current) return off()
      const recorder = new MediaRecorder(mic)
      const parts: Blob[] = []
      const began = performance.now()
      const elapsed = () => Math.min(limit, (performance.now() - began) / 1000)
      // Sem isto, a tela do celular apaga no meio e a gravação para.
      const awake = navigator.wakeLock?.request('screen').catch(() => undefined)
      const timer = setInterval(() => {
        setSeconds(elapsed())
        if (elapsed() >= limit) stopNow.current()
      }, 200)
      let length = 0
      recorder.ondataavailable = (e) => parts.push(e.data)
      recorder.onstop = () => {
        clearInterval(timer)
        off()
        void awake?.then((lock) => lock?.release())
        if (gone.current) return
        setState('idle')
        onDone({ audio: new Blob(parts, { type: recorder.mimeType }), seconds: length || elapsed() })
      }
      stopNow.current = () => {
        if (recorder.state === 'inactive') return
        length = elapsed()
        recorder.stop()
      }
      recorder.start()
      setState('on')
    } catch {
      stream?.getTracks().forEach((t) => t.stop())
      if (!gone.current) setState('failed')
    }
  }
  return { state, seconds, start, stop: () => stopNow.current() }
}

export const RecordingTime = ({ seconds, limit }: { seconds: number; limit: number }) => (
  <p role="timer" aria-live="off" className="flex items-center gap-3 text-lg font-medium tabular-nums big:text-2xl">
    <span aria-hidden="true" className="size-3 animate-pulse rounded-full bg-bad" />
    Gravando {clock(seconds)} de {clock(limit)}
  </p>
)

/** Ouvir a gravação. O tempo vem de fora: o arquivo do gravador não diz quanto dura. */
export function RecordingPlayer({ recording, name = 'a gravação', main, onEnd }: { recording: Recording; name?: string; main?: boolean; onEnd?: () => void }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [at, setAt] = useState(0)
  const [broken, setBroken] = useState(false)
  useEffect(() => {
    const url = URL.createObjectURL(recording.audio)
    if (audio.current) audio.current.src = url
    return () => URL.revokeObjectURL(url)
  }, [recording])
  const { seconds } = recording
  if (broken) return <p role="status" className="text-bad">Este navegador não conseguiu tocar a gravação.</p>
  return (
    <div className="flex items-center gap-3">
      <audio
        ref={audio}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setAt(Math.min(seconds, e.currentTarget.currentTime))}
        onEnded={() => { setPlaying(false); setAt(seconds); onEnd?.() }}
        onError={() => { setBroken(true); onEnd?.() }}
      />
      <Button main={main} aria-label={`${playing ? 'Pausar' : 'Ouvir'} ${name}`} onClick={() => (playing ? audio.current?.pause() : void audio.current?.play().catch(() => {}))} className="size-13 flex-none rounded-full px-0">
        {playing ? <Pause className="size-5" fill="currentColor" /> : <Play className="size-5" fill="currentColor" />}
      </Button>
      <div className="h-1 flex-1 overflow-hidden rounded-full bg-strong">
        <div className="h-full origin-left bg-acc" style={{ transform: `scaleX(${at / Math.max(0.1, seconds)})` }} />
      </div>
      <span className="flex-none text-sm text-mute tabular-nums">{clock(at)} de {clock(seconds)}</span>
      <Button aria-label={`Voltar 5 segundos em ${name}`} onClick={() => { if (audio.current) audio.current.currentTime = Math.max(0, audio.current.currentTime - 5) }} className="flex-none px-3">
        <Undo2 strokeWidth={1.75} />5 s
      </Button>
    </div>
  )
}
