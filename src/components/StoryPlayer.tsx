'use client'

import { createContext, use, useRef, useState } from 'react'
import { FiX } from 'react-icons/fi'
import { chapters } from '@/lib/copy'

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
  const music = useRef<HTMLAudioElement>(null)
  const resumeMusic = useRef(false)
  const [episode, setEpisode] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  function toggleMusic() {
    const audio = music.current!
    if (audio.paused) audio.play().catch(() => setPlaying(false))
    else audio.pause()
  }

  function watch(index: number) {
    const video = film.current!
    const dialog = modal.current!
    if (!dialog.open) {
      resumeMusic.current = !music.current!.paused
      music.current!.pause()
      dialog.showModal()
    }
    setEpisode(index)
    video.currentTime = chapters[index].start
    video.play().catch(() => {
      if (video.error) setFailed(true)
    })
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
          film.current!.pause()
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
        <video
          ref={film}
          playsInline
          controls
          preload="none"
          src="/media/minha-historia.mp4"
          aria-label="Anderson Dapper, de 1998 até hoje"
          onTimeUpdate={(event) => {
            const seconds = event.currentTarget.currentTime
            setEpisode(chapters.findLastIndex(({ start }) => start <= seconds))
          }}
          onError={() => setFailed(true)}
        >
          <track kind="captions" src="/media/minha-historia.vtt" srcLang="pt-BR" label="Português (Brasil)" default />
        </video>
        {failed && (
          <p role="alert">O vídeo não carregou. <a href="/media/minha-historia.mp4">Abrir o arquivo MP4</a></p>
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
