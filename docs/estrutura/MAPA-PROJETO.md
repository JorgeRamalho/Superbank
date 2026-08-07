# Mapa de Estrutura — Projeto SuperBank

**Data do mapeamento:** 07/08/2026  
**Escopo:** Pasta raiz do repositório e contexto externo

---

## 1. Hierarquia de diretórios

```
Projeto-SuperBank/                    ← RAIZ DO REPOSITÓRIO (workspace)
│
├── docs/                             ← Documentação profissional (criada na auditoria)
│   ├── auditoria/                    ← Relatórios e evidências de auditoria
│   ├── estrutura/                    ← Mapas, planos e arquitetura
│   └── assets/                       ← Recursos visuais da documentação
│
└── Superbank/                        ← APLICAÇÃO PRINCIPAL (único componente ativo)
    ├── .git/                         ← Repositório Git (aninhado na aplicação)
    ├── .gitignore
    ├── index.html                    ← Ponto de entrada HTML (SEO, fontes, meta)
    ├── package.json                  ← Dependências e scripts npm
    ├── package-lock.json
    ├── vite.config.js                ← Configuração de build (saída → assets/)
    ├── README.md                     ← Documentação técnica da aplicação
    ├── CHANGELOG.md                  ← Histórico de alterações (Keep a Changelog)
    │
    ├── public/                       ← Arquivos estáticos públicos
    │   └── favicon.svg
    │
    ├── src/                          ← CÓDIGO-FONTE (desenvolvimento)
    │   ├── main.jsx                  ← Bootstrap React
    │   ├── App.jsx                   ← Composição das seções
    │   ├── styles.css                ← Design system completo
    │   ├── hooks.js                  ← Scroll reveal, count-up, navbar
    │   └── components/
    │       ├── Icons.jsx             ← SVG inline, logo, avatares
    │       ├── Navbar.jsx
    │       ├── Hero.jsx
    │       ├── Sections.jsx          ← Marquee, Stats, Features, Showcase, Security, Testimonials
    │       ├── CouponForm.jsx
    │       └── Footer.jsx
    │
    ├── assets/                       ← BUILD DE PRODUÇÃO (gerado por Vite)
    │   ├── app.js                    ← Bundle React minificado
    │   ├── style.css                 ← CSS compilado
    │   └── favicon.svg
    │
    └── node_modules/                 ← Dependências npm (não versionar)
```

---

## 2. Pastas fora da raiz do repositório

### 2.1 Contexto imediato — `Projetos/`

O projeto **Projeto-SuperBank** está localizado em:

```
j:\area de trabalho\Fron_End\Projetos\Projeto-SuperBank\
```

**Projetos irmãos** (mesmo diretório `Projetos/`, total: ~55 projetos):

| Categoria | Projetos relacionados |
|-----------|----------------------|
| **Fintech / Pagamentos** | Projeto-BancoYona, Projeto-VivaPay, Projeto-MundialCard |
| **Varejo / Serviços** | Projeto-Mercadolar, Projeto-DahoraAtacadista, Projeto-Pharmadroga |
| **Imobiliário** | Projeto-Vivaimobiliaria, Projeto-Locar |
| **Saúde / Bem-estar** | Projeto-Saudemais, Projeto-Fitlife, Projeto-ClinicaLeFle |
| **Tecnologia** | Projeto-Tecboard, Projeto-Upservicetech, Projeto-MyNotebook |
| **Entretenimento** | Projeto-Cinefly, Projeto-Gamebook, Projeto-Betshow |

### 2.2 Contexto superior — `Fron_End/`

```
j:\area de trabalho\Fron_End\
├── Arquivos/          ← Arquivos gerais (fora do escopo de projetos)
└── Projetos/          ← Portfólio de projetos front-end
```

---

## 3. Fluxo de build e deploy

```
src/ (React + JSX)
    │
    ▼  npm run build / postinstall
assets/ (app.js + style.css)
    │
    ▼  Live Server / hospedagem estática
index.html → carrega ./assets/app.js e ./assets/style.css
```

**URL de teste auditada:** `http://127.0.0.1:5502/Superbank/index.html`

---

## 4. Observações estruturais

| Item | Status | Recomendação |
|------|--------|--------------|
| Git na subpasta `Superbank/` | ⚠️ Aninhado | Mover `.git` para raiz `Projeto-SuperBank/` |
| `assets/` no `.gitignore` | ⚠️ Conflito | Build ignorado mas usado em produção local |
| Duplicata `src/styles.css` vs `assets/style.css` | ℹ️ Esperado | Fonte vs artefato de build |
| `docs/` na raiz | ✅ Novo | Centralizar documentação fora da app |
| README desatualizado | ⚠️ | Estrutura não menciona `assets/` nem `docs/` |

---

## 5. Dependências do projeto

| Pacote | Versão | Função |
|--------|--------|--------|
| react | ^18.3.1 | UI declarativa |
| react-dom | ^18.3.1 | Renderização DOM |
| vite | ^5.4.10 | Bundler e dev server |
| @vitejs/plugin-react | ^4.3.4 | Suporte JSX no Vite |
