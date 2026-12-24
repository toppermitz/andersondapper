import { FiChevronDown, FiPauseCircle, FiPlayCircle } from 'react-icons/fi'
import Desk from '@/components/Desk'
import History from '@/components/History'
import HobbyCards from '@/components/HobbyCards'
import ProfileLinks from '@/components/ProfileLinks'
import { WatchStory } from '@/components/StoryPlayer'
import Technologies from '@/components/Technologies'
import VideoStore from '@/components/VideoStore'
import { email } from '@/lib/site'

export default function HomePage() {
  return (
    <>
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <Desk />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">
              <svg aria-hidden="true" width="24" height="20" viewBox="0 0 24 20" fill="currentColor">
                <path d="M1 1h3v3H1zm3 3h3v3H4zm3 3h3v3H7zm-3 3h3v3H4zm-3 3h3v3H1zm10 1h12v3H11z" />
              </svg>
              Desenvolvedor Full Stack
            </p>
            <h1 id="hero-title">Anderson<br /> Dapper<span className="cursor" aria-hidden="true" /></h1>
            <p className="intro">Programo desde 1998. Já fiz de tudo um pouco, e <em>quase</em> tudo funcionou.</p>
            <div className="hero-actions">
              <WatchStory />
              <noscript><a href="/media/minha-historia.mp4">Assistir à série</a></noscript>
              <ProfileLinks />
            </div>
          </div>
          <div className="hero-foot">
            <a className="read-story" href="#historia">
              <FiChevronDown aria-hidden="true" /> Minha história
            </a>
            <label className="scene-toggle" title="Pausar ou retomar as animações da capa">
              <input className="sr-only" type="checkbox" role="switch" aria-label="Animações da capa" defaultChecked />
              <FiPauseCircle aria-hidden="true" />
              <FiPlayCircle aria-hidden="true" />
            </label>
            <VideoStore />
          </div>
        </div>
      </section>

      <History />
      <Technologies />

      <section id="fora" className="wrap section" aria-labelledby="fora-title">
        <div className="section-heading">
          <h2 id="fora-title">Fora do trabalho<span>.</span></h2>
        </div>
        <HobbyCards />
      </section>

      <section id="contato" className="contact" aria-labelledby="contato-title">
        <div className="wrap">
          <p className="eyebrow">Contato</p>
          <h2 id="contato-title">Quer trocar uma ideia?<br /><a href={`mailto:${email}`}>Me chama.</a></h2>
          <ProfileLinks showEmail />
        </div>
      </section>
    </>
  )
}
