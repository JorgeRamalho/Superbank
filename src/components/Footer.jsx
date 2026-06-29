import { Logo, Icon } from './Icons.jsx'

const cols = [
  { title: 'Produtos', items: ['Conta digital', 'Cartão metálico', 'Investimentos', 'Pix & transferências'] },
  { title: 'Empresa', items: ['Sobre nós', 'Carreiras', 'Imprensa', 'Blog'] },
  { title: 'Ajuda', items: ['Central de ajuda', 'Segurança', 'Contato', 'Status'] },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#top" className="brand"><Logo /> SuperBank</a>
            <p>O banco digital com brilho próprio. Conta sem tarifas, cashback de verdade e atendimento humano.</p>
            <div className="footer-social">
              <a href="#" aria-label="Instagram"><Icon.instagram width={18} height={18} /></a>
              <a href="#" aria-label="X"><Icon.twitter width={18} height={18} /></a>
              <a href="#" aria-label="LinkedIn"><Icon.linkedin width={18} height={18} /></a>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="footer-col">
              <h4>{c.title}</h4>
              <ul>
                {c.items.map((it) => (
                  <li key={it}><a href="#">{it}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} SuperBank Instituição de Pagamento S.A. · Projeto demonstrativo.</span>
          <span>Feito com requinte · CNPJ 00.000.000/0001-00</span>
        </div>
      </div>
    </footer>
  )
}
