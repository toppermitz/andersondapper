import type { IconType } from 'react-icons'
import { FaGithub, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'
import { FiMail } from 'react-icons/fi'
import { email, profileLinks } from '@/lib/site'

const icons: Record<(typeof profileLinks)[number]['label'], IconType> = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  X: FaXTwitter,
  'E-mail': FiMail,
}

export default function ProfileLinks({ showEmail = false }: { showEmail?: boolean }) {
  return (
    <ul className="profile-links">
      {profileLinks.map(({ href, label }) => {
        const Icon = icons[label]
        const text = showEmail && label === 'E-mail' ? email : label
        return (
          <li key={label}>
            <a href={href} aria-label={text} title={text}>
              <Icon aria-hidden="true" />
              <span>{text}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
