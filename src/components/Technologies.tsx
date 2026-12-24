import {
  SiDelphi,
  SiDocker,
  SiGit,
  SiGithub,
  SiGitlab,
  SiGo,
  SiJest,
  SiLinux,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiRabbitmq,
  SiRedis,
  SiSwagger,
  SiTailwindcss,
  SiTerraform,
  SiTraefikproxy,
  SiTypescript,
} from 'react-icons/si'
import { FaAws, FaCloud, FaServer } from 'react-icons/fa'
import { FiPlus } from 'react-icons/fi'
import type { IconType } from 'react-icons'

const items: { name: string; icon: IconType }[] = [
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'NestJS', icon: SiNestjs },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'Prisma', icon: SiPrisma },
  { name: 'CI/CD', icon: FaCloud },
  { name: 'Docker', icon: SiDocker },
  { name: 'Redis', icon: SiRedis },
  { name: 'REST API', icon: FaServer },
  { name: 'Tailwind', icon: SiTailwindcss },
  { name: 'Git', icon: SiGit },
  { name: 'GitHub', icon: SiGithub },
  { name: 'GitLab', icon: SiGitlab },
  { name: 'Delphi', icon: SiDelphi },
  { name: 'AWS', icon: FaAws },
  { name: 'Golang', icon: SiGo },
  { name: 'Terraform', icon: SiTerraform },
  { name: 'Linux', icon: SiLinux },
  { name: 'RabbitMQ', icon: SiRabbitmq },
  { name: 'Jest', icon: SiJest },
  { name: 'Swagger', icon: SiSwagger },
  { name: 'Python', icon: SiPython },
  { name: 'Traefik', icon: SiTraefikproxy },
]

export default function Technologies() {
  return (
    <details className="wrap technologies">
      <summary>
        Tecnologias que uso
        <FiPlus aria-hidden="true" />
      </summary>
      <ul>
        {items.map(({ name, icon: Icon }) => (
          <li key={name}>
            <Icon aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
    </details>
  )
}
