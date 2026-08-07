# Plano de Organização e Documentação — SuperBank

**Versão:** 1.0  
**Data:** 07/08/2026  
**Objetivo:** Estruturar o projeto para manutenção profissional, onboarding rápido e evolução de produto.

---

## Fase 1 — Estrutura de pastas (concluída nesta auditoria)

### Ações realizadas

- [x] Criar `docs/` na raiz do repositório
- [x] Criar `docs/auditoria/` para relatórios
- [x] Criar `docs/estrutura/` para mapas e planos
- [x] Criar `docs/assets/` para capturas e diagramas

### Ações recomendadas (próximos passos)

- [ ] Mover repositório Git de `Superbank/.git` para `Projeto-SuperBank/.git`
- [ ] Adicionar `README.md` na raiz do repositório apontando para `Superbank/` e `docs/`
- [ ] Revisar `.gitignore`: decidir se `assets/` (build) será versionado ou gerado no CI
- [ ] Padronizar nome da pasta: `Superbank` → `superbank` (kebab-case) ou manter consistência

---

## Fase 2 — Documentação profissional

### Documentos obrigatórios

| Documento | Local | Responsável |
|-----------|-------|-------------|
| README raiz | `/README.md` | Dev lead |
| README da app | `/Superbank/README.md` | Dev (existente) |
| Changelog | `/Superbank/CHANGELOG.md` | Dev (existente) |
| Relatório de auditoria | `/docs/auditoria/` | Auditoria 07/08/2026 |
| Mapa de estrutura | `/docs/estrutura/MAPA-PROJETO.md` | Auditoria 07/08/2026 |
| Plano de organização | `/docs/estrutura/PLANO-ORGANIZACAO.md` | Este documento |

### Documentos sugeridos (futuro)

- `docs/IDENTIDADE-VISUAL.md` — paleta, tipografia, componentes
- `docs/SEO-GUIDE.md` — checklist de meta tags e structured data
- `docs/DEPLOY.md` — instruções de publicação (Vercel, Netlify, etc.)
- `docs/LGPD.md` — política de privacidade real para o formulário

---

## Fase 3 — Padronização de código

### Convenções atuais (manter)

- Componentes React em `src/components/`
- Hooks utilitários em `src/hooks.js`
- Design system em `src/styles.css` (CSS variables)
- Ícones e assets SVG inline em `Icons.jsx`
- Build com saída em `assets/` (entry: `app.js`, CSS: `style.css`)

### Melhorias sugeridas

1. **Separar concerns do CSS** — considerar módulos por seção quando passar de 1000 linhas
2. **Tipagem** — migrar para TypeScript se o projeto crescer
3. **Testes** — adicionar Vitest para validação do formulário
4. **Lint** — ESLint + Prettier para consistência

---

## Fase 4 — Pesquisa e estratégia de mercado

### Benchmarking recomendado

| Concorrente | Foco de análise |
|-------------|-----------------|
| Nubank | Tom de voz, simplicidade, confiança |
| Inter | Ofertas de inauguração, cashback |
| C6 Bank | Identidade premium, cartão metálico |
| Neon | Landing page de conversão |
| PicPay | Gamificação e cupons |

### Métricas de sucesso (KPIs sugeridos)

- Taxa de conversão do formulário de cupom
- Tempo médio na página
- Taxa de rejeição (bounce rate)
- Core Web Vitals (LCP, FID, CLS)
- Leads capturados (`localStorage` → CRM)

---

## Fase 5 — Cronograma sugerido

| Semana | Entrega |
|--------|---------|
| 1 | Reorganizar Git na raiz + README raiz |
| 2 | Implementar melhorias SEO (og:image, JSON-LD, canonical) |
| 3 | Conectar formulário a backend/CRM |
| 4 | Deploy em produção + monitoramento analytics |

---

## Matriz de priorização

| Prioridade | Item | Impacto | Esforço |
|------------|------|---------|---------|
| 🔴 Alta | og:image e Twitter Cards | SEO social | Baixo |
| 🔴 Alta | Política de privacidade real (#privacidade) | LGPD | Médio |
| 🟡 Média | JSON-LD (FinancialService) | SEO rich results | Baixo |
| 🟡 Média | Backend para leads | Conversão real | Alto |
| 🟢 Baixa | Renomear pasta Superbank | Consistência | Baixo |
| 🟢 Baixa | Migrar para TypeScript | Manutenção | Alto |
