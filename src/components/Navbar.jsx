import { useState } from 'react'
import { Logo, Icon } from './Icons.jsx'
import { useScrolled } from '../hooks.js'

const links = [
  { href: '#beneficios', label: 'Benefícios' },
  { href: '#cartao', label: 'Cartão' },
  { href: '#seguranca', label: 'Segurança' },
  { href: '#depoimentos', label: 'Clientes' },
]

export default function Navbar() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="brand" aria-label="SuperBank, página inicial">
          <Logo />
          SuperBank
        </a>

        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-cta">
          <a href="#cupom" className="btn btn-ghost">Entrar</a>
          <a href="#cupom" className="btn btn-primary">
            Quero meu cupom
          </a>
          <button
            className="nav-toggle"
            aria-label="Abrir menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon.menu width={20} height={20} />
          </button>
        </div>
      </div>
    </nav>
  )
}
