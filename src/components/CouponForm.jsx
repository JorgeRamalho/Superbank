import { useState } from 'react'
import { Icon } from './Icons.jsx'

const EMPTY = {
  nome: '',
  nascimento: '',
  cidade: '',
  telefone: '',
  email: '',
  endereco: '',
}

// Máscara (xx) xxxxx-xxxx
function maskPhone(v) {
  const d = v.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d.replace(/(\d{0,2})/, '($1')
  if (d.length <= 7) return d.replace(/(\d{2})(\d{0,5})/, '($1) $2')
  return d.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
}

function validate(form) {
  const e = {}
  if (form.nome.trim().length < 3) e.nome = 'Informe seu nome completo.'
  if (!form.nascimento) e.nascimento = 'Informe sua data de nascimento.'
  else {
    const d = new Date(form.nascimento)
    const age = (Date.now() - d.getTime()) / 3.15576e10
    if (age < 18) e.nascimento = 'É necessário ter 18 anos ou mais.'
    if (age > 120 || d > new Date()) e.nascimento = 'Data inválida.'
  }
  if (form.cidade.trim().length < 2) e.cidade = 'Informe sua cidade.'
  if (form.telefone.replace(/\D/g, '').length < 10) e.telefone = 'Telefone incompleto.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'E-mail inválido.'
  if (form.endereco.trim().length < 5) e.endereco = 'Informe seu endereço completo.'
  return e
}

function couponCode(name) {
  const base = (name.trim().split(' ')[0] || 'SUPER').toUpperCase().slice(0, 5)
  const n = Math.floor(1000 + Math.random() * 9000)
  return `SUPERBANK-${base}${n}`
}

export default function CouponForm() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [consent, setConsent] = useState(false)
  const [touched, setTouched] = useState({})
  const [done, setDone] = useState(null)

  const update = (key) => (ev) => {
    const value = key === 'telefone' ? maskPhone(ev.target.value) : ev.target.value
    setForm((f) => ({ ...f, [key]: value }))
    if (touched[key]) {
      setErrors((er) => ({ ...er, [key]: validate({ ...form, [key]: value })[key] }))
    }
  }

  const blur = (key) => () => {
    setTouched((t) => ({ ...t, [key]: true }))
    setErrors((er) => ({ ...er, [key]: validate(form)[key] }))
  }

  const submit = (ev) => {
    ev.preventDefault()
    const eMap = validate(form)
    setErrors(eMap)
    setTouched({ nome: 1, nascimento: 1, cidade: 1, telefone: 1, email: 1, endereco: 1 })
    if (!consent) {
      setErrors((er) => ({ ...er, consent: 'É necessário aceitar os termos.' }))
      return
    }
    if (Object.values(eMap).some(Boolean)) return

    const code = couponCode(form.nome)
    try {
      const list = JSON.parse(localStorage.getItem('superbank_leads') || '[]')
      list.push({ ...form, code, createdAt: new Date().toISOString() })
      localStorage.setItem('superbank_leads', JSON.stringify(list))
    } catch {
      /* armazenamento opcional */
    }
    setDone({ code, nome: form.nome.split(' ')[0] })
  }

  const fields = [
    { key: 'nome', label: 'Nome completo', type: 'text', ph: 'Maria Eduarda da Silva', col2: true, ac: 'name' },
    { key: 'nascimento', label: 'Data de nascimento', type: 'date', ph: '', ac: 'bday' },
    { key: 'telefone', label: 'Telefone', type: 'tel', ph: '(11) 99999-9999', ac: 'tel', inputMode: 'numeric' },
    { key: 'cidade', label: 'Cidade', type: 'text', ph: 'São Paulo', ac: 'address-level2' },
    { key: 'email', label: 'E-mail', type: 'email', ph: 'voce@email.com', ac: 'email' },
    { key: 'endereco', label: 'Endereço', type: 'text', ph: 'Rua, número, bairro', col2: true, ac: 'street-address' },
  ]

  return (
    <section id="cupom" className="cupom">
      <div className="container">
        <div className="cupom-card reveal">
          {/* Lado esquerdo: oferta */}
          <aside className="cupom-aside">
            <span className="tag">🎉 Oferta de inauguração</span>
            <h2>
              Cadastre-se e ganhe <span className="gradient-text">cupons</span> exclusivos
            </h2>
            <p style={{ color: 'var(--text)' }}>
              As primeiras pessoas da lista recebem benefícios que ninguém mais terá.
              Garanta o seu antes que esgote.
            </p>

            <ul className="cupom-perks">
              {[
                'Até 30% de desconto na anuidade premium',
                'Cashback em dobro nos 3 primeiros meses',
                'Cartão metálico com frete grátis',
                'Acesso antecipado ao app',
              ].map((p) => (
                <li key={p}>
                  <span className="tick"><Icon.check width={13} height={13} /></span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="coupon-ticket">
              <div>
                <div className="pct">30%</div>
                <small>de desconto na inauguração</small>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="code">INAUGURA30</div>
                <small>válido por tempo limitado</small>
              </div>
            </div>
          </aside>

          {/* Lado direito: formulário ou sucesso */}
          <div className="cupom-form">
            {done ? (
              <div className="form-success">
                <div className="success-check">
                  <Icon.check width={42} height={42} style={{ color: '#fff' }} />
                </div>
                <h3>Parabéns, {done.nome}! 🎉</h3>
                <p>Seu cadastro foi confirmado. Use o cupom abaixo na inauguração:</p>
                <div className="success-coupon">
                  <span className="code">{done.code}</span>
                  <small>Enviamos uma cópia para o seu e-mail</small>
                </div>
                <div>
                  <button
                    className="btn btn-ghost"
                    onClick={() => {
                      setForm(EMPTY)
                      setErrors({})
                      setTouched({})
                      setConsent(false)
                      setDone(null)
                    }}
                  >
                    Cadastrar outra pessoa
                  </button>
                </div>
              </div>
            ) : (
              <form className="form" onSubmit={submit} noValidate>
                <div className="form-head">
                  <h3>Garanta seu cupom</h3>
                  <p>Leva menos de 1 minuto. É grátis e sem compromisso.</p>
                </div>

                <div className="form-grid">
                  {fields.map((f) => (
                    <div key={f.key} className={`field ${f.col2 ? 'col-2' : ''}`}>
                      <label htmlFor={f.key}>
                        {f.label} <span className="req">*</span>
                      </label>
                      <input
                        id={f.key}
                        type={f.type}
                        inputMode={f.inputMode}
                        autoComplete={f.ac}
                        placeholder={f.ph}
                        value={form[f.key]}
                        onChange={update(f.key)}
                        onBlur={blur(f.key)}
                        className={errors[f.key] && touched[f.key] ? 'invalid' : ''}
                        aria-invalid={!!(errors[f.key] && touched[f.key])}
                      />
                      <span className={`err ${errors[f.key] && touched[f.key] ? 'show' : ''}`}>
                        {errors[f.key]}
                      </span>
                    </div>
                  ))}

                  <label className="form-consent">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked)
                        if (e.target.checked) setErrors((er) => ({ ...er, consent: undefined }))
                      }}
                    />
                    <span>
                      Autorizo o SuperBank a usar meus dados para envio dos cupons e
                      novidades, conforme a <a href="#privacidade">Política de Privacidade</a>.
                      {errors.consent && (
                        <span style={{ color: '#ff8fa3', display: 'block' }}>{errors.consent}</span>
                      )}
                    </span>
                  </label>

                  <div className="form-submit">
                    <button type="submit" className="btn btn-primary btn-lg">
                      <Icon.gift width={18} height={18} /> Quero meu cupom de desconto
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
