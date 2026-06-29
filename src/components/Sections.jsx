import { Icon, avatar } from './Icons.jsx'
import { useCountUp } from '../hooks.js'

/* ---------- Faixa rolante ---------- */
export function Marquee() {
  const items = [
    ['shield', 'Banco autorizado BACEN'],
    ['lock', 'Criptografia ponta a ponta'],
    ['bolt', 'Pix em 0,2s'],
    ['coin', 'Conta 100% sem tarifa'],
    ['globe', 'Use em 180 países'],
    ['fingerprint', 'Login biométrico'],
  ]
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map(([ic, txt], idx) => {
          const I = Icon[ic]
          return (
            <span key={idx}>
              <I width={18} height={18} /> {txt}
            </span>
          )
        })}
      </div>
    </div>
  )
}

/* ---------- Estatísticas com count-up ---------- */
function Stat({ to, decimals, prefix = '', suffix = '', label }) {
  const [ref, val] = useCountUp(to, { decimals })
  return (
    <div className="stat glass">
      <div className="num gradient-text" ref={ref}>
        {prefix}
        {val}
        {suffix}
      </div>
      <div className="lbl">{label}</div>
    </div>
  )
}

export function Stats() {
  return (
    <section aria-label="Números do SuperBank">
      <div className="container stats-grid">
        <div className="reveal"><Stat to={38} suffix=" mil" label="Na lista de inauguração" /></div>
        <div className="reveal d1"><Stat to={4.9} decimals={1} label="Nota média nas lojas" /></div>
        <div className="reveal d2"><Stat to={0} label="Tarifas escondidas" /></div>
        <div className="reveal d3"><Stat to={110} suffix="%" label="Do CDI rendendo" /></div>
      </div>
    </section>
  )
}

/* ---------- Benefícios ---------- */
const features = [
  { ic: 'pig', title: 'Cashback de verdade', text: 'Receba até 5% de volta em compras no crédito e no débito, creditado na hora.' },
  { ic: 'bolt', title: 'Pix instantâneo', text: 'Transferências em milissegundos, 24h por dia, sem limite e sem custo.' },
  { ic: 'chart', title: 'Investimentos inteligentes', text: 'Seu saldo rende automaticamente 110% do CDI, com resgate a qualquer momento.', wide: true },
  { ic: 'card', title: 'Cartão metálico', text: 'Um cartão Visa Infinite com acabamento premium e benefícios de viagem.' },
  { ic: 'globe', title: 'Sem IOF no exterior', text: 'Pague em qualquer moeda com câmbio comercial e zero taxas escondidas.' },
  { ic: 'bell', title: 'Controle total', text: 'Notificações em tempo real, limites por categoria e metas inteligentes.' },
]

export function Features() {
  return (
    <section id="beneficios">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Por que SuperBank</span>
          <h2>Um banco completo, pensado nos mínimos detalhes</h2>
          <p>Tudo o que você espera de um banco premium — sem as tarifas e a burocracia de sempre.</p>
        </div>

        <div className="features-grid">
          {features.map((f, idx) => {
            const I = Icon[f.ic]
            return (
              <article
                key={f.title}
                className={`feature glass reveal ${f.wide ? 'wide' : ''} d${(idx % 3) + 1}`}
              >
                <div className="ic"><I width={26} height={26} style={{ color: '#c9b8ff' }} /></div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- Showcase do cartão ---------- */
export function Showcase() {
  const points = [
    ['Material premium', 'Cartão metálico com 18g e acabamento fosco que impressiona.'],
    ['Aprovação na hora', 'Solicite pelo app e use o cartão virtual em segundos.'],
    ['Salas VIP e seguros', 'Acesso a lounges de aeroporto e seguro viagem incluso.'],
  ]
  return (
    <section id="cartao">
      <div className="container showcase">
        <div className="reveal">
          <span className="eyebrow">O cartão SuperBank</span>
          <h2 style={{ fontSize: 'clamp(1.9rem,4vw,3rem)', margin: '0.9rem 0 0.6rem' }}>
            Um cartão à altura do seu <span className="gradient-text">estilo</span>
          </h2>
          <p style={{ color: 'var(--text-mut)' }}>
            Desenhado para quem valoriza experiência e requinte em cada detalhe.
          </p>
          <ul>
            {points.map(([t, d]) => (
              <li key={t}>
                <span className="tick"><Icon.check width={14} height={14} /></span>
                <span><strong>{t}</strong>{d}</span>
              </li>
            ))}
          </ul>
          <a href="#cupom" className="btn btn-violet" style={{ marginTop: '1.8rem' }}>
            Quero esse cartão <Icon.arrow width={18} height={18} />
          </a>
        </div>

        <div className="showcase-art reveal d2">
          <div className="credit-card float" style={{ transform: 'rotateY(14deg) rotateX(4deg)' }}>
            <div className="cc-top">
              <span className="cc-brand"><Icon.spark width={18} height={18} /> SuperBank</span>
              <Icon.bolt width={22} height={22} />
            </div>
            <div className="cc-chip" />
            <div className="cc-number">5412 •••• •••• 2 0 3 0</div>
            <div className="cc-bottom">
              <div><small>Titular</small>VOCÊ</div>
              <div><small>Edição</small>INFINITE</div>
              <span className="cc-flag">VÍSA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Segurança ---------- */
export function Security() {
  const badges = [
    ['shield', 'Autorizado BACEN'],
    ['lock', 'Criptografia AES-256'],
    ['fingerprint', 'Biometria + 2FA'],
    ['check', 'PCI-DSS nível 1'],
  ]
  return (
    <section id="seguranca">
      <div className="container">
        <div className="security reveal">
          <div className="security-grid">
            <div>
              <span className="eyebrow">Confiança em primeiro lugar</span>
              <h2 style={{ fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', margin: '0.9rem 0 0.8rem' }}>
                Seu dinheiro protegido por tecnologia de nível bancário
              </h2>
              <p style={{ color: 'var(--text-mut)' }}>
                Monitoramento antifraude 24/7, criptografia de ponta a ponta e
                proteção do seu saldo. Você no controle, sempre.
              </p>
              <div className="badges">
                {badges.map(([ic, txt]) => {
                  const I = Icon[ic]
                  return (
                    <span key={txt} className="badge">
                      <I width={16} height={16} style={{ color: '#57e6bf' }} /> {txt}
                    </span>
                  )
                })}
              </div>
            </div>

            <div className="shield-wrap">
              <div className="shield float">
                <Icon.shield width={84} height={84} style={{ color: '#57e6bf' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Depoimentos ---------- */
const reviews = [
  { name: 'Mariana Lopes', role: 'Designer · São Paulo', text: 'Migrei tudo para o SuperBank e nunca mais paguei tarifa. O cashback já pagou meu streaming do ano inteiro!' },
  { name: 'Rafael Antunes', role: 'Empreendedor · Recife', text: 'O cartão metálico é lindo e o app é o mais rápido que já usei. Atendimento humano em segundos.' },
  { name: 'Júlia Ferraz', role: 'Médica · Curitiba', text: 'Uso no exterior sem medo do IOF e o rendimento automático do saldo é simplesmente perfeito.' },
]

export function Testimonials() {
  return (
    <section id="depoimentos">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Quem usa, ama</span>
          <h2>Histórias de quem já tem brilho próprio</h2>
        </div>
        <div className="tst-grid">
          {reviews.map((r, idx) => (
            <article key={r.name} className={`tst glass reveal d${idx + 1}`}>
              <div className="stars">★★★★★</div>
              <p>“{r.text}”</p>
              <div className="who">
                <img src={avatar(r.name)} alt={r.name} loading="lazy" />
                <div>
                  <strong>{r.name}</strong>
                  <span>{r.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
