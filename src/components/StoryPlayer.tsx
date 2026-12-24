'use client'

import { createContext, use, useRef, useState } from 'react'
import type Hls from 'hls.js'
import { FiX } from 'react-icons/fi'
import { chapters } from '@/lib/copy'
import Logo from './Logo'

const playlist = '/media/hls/master.m3u8'
const mp4 = '/media/minha-historia.mp4'

const Media = createContext<{
  watch: (index: number) => void
  toggleMusic: () => void
  playing: boolean
} | null>(null)

export function MusicToggle() {
  const { playing, toggleMusic } = use(Media)!
  const label = playing ? 'Pausar música de 8 bits' : 'Tocar música de 8 bits'

  return (
    <button
      type="button"
      className="music-toggle"
      aria-label="Som 8 bits"
      title={label}
      aria-pressed={playing}
      onClick={toggleMusic}
    >
      <span className="equalizer" aria-hidden="true"><i /><i /><i /><i /><i /></span>
      <span>Som 8 bits</span>
    </button>
  )
}

export function WatchStory({ episode }: { episode?: number }) {
  const { watch } = use(Media)!
  const play = (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M2 0h3v2h3v2h3v2h3v4h-3v2H8v2H5v2H2z" />
    </svg>
  )

  if (episode === undefined) {
    return (
      <button className="watch-story" type="button" aria-haspopup="dialog" onClick={() => watch(0)}>
        {play} Assistir à série <span>3:19</span>
      </button>
    )
  }

  return (
    <button
      className="watch-episode"
      type="button"
      aria-haspopup="dialog"
      aria-label={`Ver episódio de ${chapters[episode].year}`}
      onClick={() => watch(episode)}
    >
      <span>{play} Ver episódio</span>
    </button>
  )
}

export default function StoryPlayer({ children }: { children: React.ReactNode }) {
  const modal = useRef<HTMLDialogElement>(null)
  const film = useRef<HTMLVideoElement>(null)
  const stream = useRef<Hls | null>(null)
  const startAt = useRef(0)
  const music = useRef<HTMLAudioElement>(null)
  const resumeMusic = useRef(false)
  const [episode, setEpisode] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'failed'>('idle')

  function toggleMusic() {
    const audio = music.current!
    if (audio.paused) audio.play().catch(() => setPlaying(false))
    else audio.pause()
  }

  function play(seconds?: number) {
    const video = film.current!
    // No HLS nativo do Chrome, buscar para trás antes de retomar um vídeo
    // pausado pode invalidar o buffer e abortar a reprodução.
    video.play().catch(error => {
      // Se o navegador exigir um novo toque, mostre os controles nativos.
      if (error.name === 'NotAllowedError') setStatus('ready')
    })
    if (seconds !== undefined) video.currentTime = seconds
  }

  function fallback() {
    const video = film.current!
    if (!modal.current?.open) return
    if (video.src.endsWith(mp4)) {
      setStatus('failed')
      return
    }
    const seconds = video.currentTime || startAt.current
    const rate = video.playbackRate
    stream.current?.destroy()
    stream.current = null
    video.src = mp4
    video.playbackRate = rate
    play(seconds)
  }

  async function watch(index: number) {
    const dialog = modal.current!
    const video = film.current!
    startAt.current = chapters[index].start
    setEpisode(index)
    if (dialog.open) {
      if (video.src) play(startAt.current)
      return
    }

    resumeMusic.current = !music.current!.paused
    music.current!.pause()
    setStatus('loading')
    dialog.showModal()

    // Ao abrir no meio da série, o HLS nativo do Chrome baixa também a abertura.
    const native = index === 0 || 'ManagedMediaSource' in window || !window.MediaSource
    if (native && video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = playlist
      play(startAt.current)
      return
    }

    const Hls = await import('hls.js/light').then(module => module.default).catch(() => null)
    if (!dialog.open || video.src) return
    if (!Hls?.isSupported()) return fallback()

    const hls = new Hls({
      startPosition: startAt.current,
      startLevel: 0,
      capLevelToPlayerSize: true,
      maxMaxBufferLength: 12,
      backBufferLength: 8,
      enableWorker: false,
    })
    stream.current = hls
    hls.on(Hls.Events.ERROR, (_, data) => {
      if (data.fatal) fallback()
    })
    hls.loadSource(playlist)
    hls.attachMedia(video)
    play()
  }

  return (
    <Media value={{ watch, playing, toggleMusic }}>
      {children}
      <audio
        ref={music}
        loop
        preload="none"
        src="/media/trilha.mp3"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <dialog
        ref={modal}
        aria-labelledby="player-title"
        className="cinema"
        onClose={() => {
          const video = film.current!
          video.pause()
          stream.current?.destroy()
          stream.current = null
          video.removeAttribute('src')
          video.load()
          setStatus('idle')
          if (resumeMusic.current) toggleMusic()
        }}
      >
        <div className="cinema-bar">
          <h2 id="player-title">
            Minha história <span>EP. {String(episode + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}</span>
          </h2>
          <button type="button" aria-label="Fechar vídeo" onClick={() => modal.current?.close()}>
            <FiX aria-hidden="true" />
          </button>
        </div>
        <div className="cinema-screen">
          <video
            ref={film}
            playsInline
            controls
            preload="none"
            aria-label="Anderson Dapper, de 1998 até hoje"
            onLoadedData={() => setStatus('ready')}
            onTimeUpdate={(event) => {
              if (!event.currentTarget.readyState) return
              const seconds = event.currentTarget.currentTime
              setEpisode(chapters.findLastIndex(({ start }) => start <= seconds))
            }}
            onError={fallback}
          >
            {status !== 'idle' && (
              <track kind="captions" src="/media/minha-historia.vtt" srcLang="pt-BR" label="Português (Brasil)" default />
            )}
          </video>
          {status === 'loading' && (
            <div className="cinema-loading" role="status">
              <Logo />
              Carregando {chapters[episode].year}…
            </div>
          )}
        </div>
        {status === 'failed' && (
          <p role="alert">O vídeo não carregou. <a href={mp4}>Abrir o arquivo MP4</a></p>
        )}
        <nav aria-label="Episódios" className="episodes">
          {chapters.map(({ year, title }, index) => (
            <button
              key={year}
              type="button"
              title={title}
              aria-current={index === episode ? 'step' : undefined}
              onClick={() => watch(index)}
            >
              {year}
            </button>
          ))}
        </nav>
      </dialog>
    </Media>
  )
}
