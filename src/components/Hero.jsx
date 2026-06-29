import { Icon, avatar } from './Icons.jsx'

const people = ['Ana Prado', 'Léo Martins', 'Bia Costa', 'Caio Reis']

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow reveal">
            <Icon.spark width={16} height={16} /> Inauguração · vagas limitadas
          </span>

          <h1 className="display reveal d1">
            Seu dinheiro,
            <br />
            com <span className="gradient-text">brilho próprio.</span>
          </h1>

          <p className="hero-sub reveal d2">
            A conta digital SuperBank une cashback de verdade, cartão metálico e
            zero tarifas. Entre para a lista de inauguração e desbloqueie
            cupons exclusivos.
          </p>

          <div className="hero-actions reveal d3">
            <a href="#cupom" className="btn btn-primary btn-lg">
              <Icon.gift width={18} height={18} /> Resgatar cupom
            </a>
            <a href="#beneficios" className="btn btn-ghost btn-lg">
              Conhecer benefícios <Icon.arrow width={18} height={18} />
            </a>
          </div>

          <div className="hero-trust reveal d4">
            <div className="avatars">
              {people.map((n) => (
                <img key={n} src={avatar(n)} alt={n} loading="lazy" />
              ))}
            </div>
            <span>
              <strong>+38 mil</strong> pessoas já na lista de espera
            </span>
          </div>
        </div>

        <div className="hero-stage reveal d2">
          <div className="hero-orb" />

          <div className="credit-card float">
            <div className="cc-top">
              <span className="cc-brand">
                <Icon.spark width={18} height={18} /> SuperBank
              </span>
              <Icon.bolt width={22} height={22} />
            </div>
            <div className="cc-chip" />
            <div className="cc-number">5412 •••• •••• 8 9 0 4</div>
            <div className="cc-bottom">
              <div>
                <small>Titular</small>
                JORGE A. SOUZA
              </div>
              <div>
                <small>Validade</small>
                12/30
              </div>
              <span className="cc-flag">VÍSA</span>
            </div>
          </div>

          <div className="chip-badge chip-1 float" style={{ animationDelay: '0.6s' }}>
            <span className="dot" style={{ background: 'rgba(87,230,191,0.2)', color: '#57e6bf' }}>
              <Icon.cash width={15} height={15} />
            </span>
            +R$ 1.240 em cashback
          </div>

          <div className="chip-badge chip-2 float" style={{ animationDelay: '1.2s' }}>
            <span className="dot" style={{ background: 'rgba(139,107,255,0.25)', color: '#a78bff' }}>
              <Icon.bell width={15} height={15} />
            </span>
            Pix recebido · agora
          </div>

          <div className="chip-badge chip-3 float" style={{ animationDelay: '1.8s' }}>
            <span className="dot" style={{ background: 'rgba(245,198,107,0.22)', color: '#f5c66b' }}>
              <Icon.chart width={15} height={15} />
            </span>
            Rende 110% do CDI
          </div>
        </div>
      </div>
    </header>
  )
}
