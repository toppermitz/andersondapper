import { FiArrowUpRight } from 'react-icons/fi'
import { foraCards } from '@/lib/copy'

export default function HobbyCards() {
  return (
    <ul className="hobbies">
      {foraCards.map(({ title, text, href }, index) => (
        <li className="hobby" key={title}>
          <div className="hobby-frame" aria-hidden="true">
            <div
              className="hobby-art"
              style={{ backgroundPosition: `${(index % 3) * 50}% ${index < 3 ? 0 : 100}%` }}
            />
          </div>
          <h3>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {title} <FiArrowUpRight aria-hidden="true" />
              </a>
            ) : title}
          </h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  )
}
