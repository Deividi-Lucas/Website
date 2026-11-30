import { Main } from './style'
import logoEmail from '../../images/email.png'
import logoZap from '../../images/zap.png'
import logoLink from '../../images/linkedin.png'
import logoGit from '../../images/github.png'

const contacts = [
  { href: 'mailto:deividilucas21@gmail.com', icon: logoEmail, text: 'deividilucas21@gmail.com' },
  { href: 'https://wa.me/5565992921634', icon: logoZap, text: '(65) 99292-1634' },
  { href: 'https://www.linkedin.com/in/deividi-lucas-a60612254/', icon: logoLink, text: 'LinkedIn' },
  { href: 'https://github.com/Deividi-Lucas', icon: logoGit, text: 'GitHub' }
]

export default function Footer() {
  return (
    <Main>
      <div className="signature">
        <p className="name">Deividi Lucas</p>
        <p className="meta">Front-end · Cuiabá-MT · {new Date().getFullYear()}</p>
      </div>

      <nav aria-label="Contatos">
        <ul>
          {contacts.map(c => (
            <li key={c.href}>
              <a href={c.href} target="_blank" rel="noreferrer">
                <img src={c.icon} alt="" />
                {c.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </Main>
  )
}
