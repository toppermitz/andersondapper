'use client'

import { useEffect, useRef, useState } from 'react'
import { FiArrowRight, FiBookOpen, FiLayers } from 'react-icons/fi'
import { chapters } from '@/lib/copy'
import { WatchStory } from './StoryPlayer'

export default function History() {
  const [active, setActive] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const timeline = useRef<HTMLElement>(null)

  useEffect(() => {
    function followLink() {
      if (!location.hash) {
        setActive(0)
        return
      }
      const index = chapters.findIndex(({ year }) => location.hash === `#ano-${year}`)
      if (index === -1) return
      setActive(index)
      if (!expanded) timeline.current?.scrollIntoView()
    }
    followLink()
    window.addEventListener('hashchange', followLink)
    return () => window.removeEventListener('hashchange', followLink)
  }, [expanded])

  const next = chapters[active + 1]

  return (
    <section id="historia" className="wrap section history" aria-labelledby="history-title">
      <div className="section-heading">
        <h2 id="history-title">Minha história<span>.</span></h2>
        <button
          className="reading-mode"
          type="button"
          aria-controls="chapters"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <FiLayers aria-hidden="true" /> : <FiBookOpen aria-hidden="true" />}
          {expanded ? 'Por capítulo' : 'Ler tudo'}
        </button>
      </div>

      <nav ref={timeline} className="timeline" aria-label="Linha do tempo">
        {chapters.map(({ year }, index) => (
          <a
            key={year}
            href={`#ano-${year}`}
            aria-current={!expanded && index === active ? 'step' : undefined}
          >
            {year}
          </a>
        ))}
      </nav>

      <div id="chapters" className="chapters" data-expanded={expanded} aria-live={expanded ? 'off' : 'polite'}>
        {chapters.map(({ year, title, art, body }, index) => (
          <article
            key={year}
            className="chapter"
            id={`ano-${year}`}
            data-visible={expanded || index === active}
          >
            <div
              className="chapter-art"
              style={{
                backgroundImage: `url(/img/pixel/${index < 4 ? '1998-2005' : '2007-2026'}.webp)`,
                backgroundPosition: `${(index % 2) * 100}% ${index % 4 < 2 ? 0 : 100}%`,
              }}
            >
              <span className="sr-only">{art}</span>
              <WatchStory episode={index} />
            </div>
            <div className="chapter-copy">
              <p className="eyebrow">
                Capítulo {String(index + 1).padStart(2, '0')} · {year}
              </p>
              <h3>{title}</h3>
              {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {!expanded && index === active && (
                <a className="chapter-next" href={next ? `#ano-${next.year}` : '#fora'}>
                  {next ? `Próximo capítulo · ${next.year}` : 'Fora do trabalho'}
                  <FiArrowRight aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
