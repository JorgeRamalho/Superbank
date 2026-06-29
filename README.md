# SuperBank · Banco Digital

Landing page de inauguração de um banco digital fictício, com formulário de cadastro para cupons de desconto. Construída com **React + Vite**, focada em efeitos dinâmicos, gradientes, tipografia e identidade visual sofisticada.

## Identidade visual

- **Marca:** SuperBank
- **Slogan:** _"Seu dinheiro, com brilho próprio."_
- **Paleta:** índigo profundo (`#0b0b16`) + violeta/magenta (`#8b6bff` → `#c04cfc`) + dourado (`#f5c66b`) para o toque de requinte.
- **Tipografia:** Sora (títulos) + Inter (texto).
- **Logo, favicon, avatares e ilustrações:** SVG gerados inline (sem dependências externas).

## Como rodar

```bash
npm install
npm run dev      # ambiente de desenvolvimento (http://localhost:5173)
npm run build    # build de produção (pasta dist/)
npm run preview  # pré-visualizar o build
```

## Estrutura

```
superbank/
├── index.html              # HTML base (fontes, meta tags, SEO)
├── public/favicon.svg
└── src/
    ├── main.jsx            # ponto de entrada React
    ├── App.jsx             # composição das seções
    ├── styles.css          # design system completo (cores, gradientes, animações)
    ├── hooks.js            # scroll reveal, count-up, navbar ao rolar
    └── components/
        ├── Icons.jsx       # ícones SVG, logo e gerador de avatares
        ├── Navbar.jsx
        ├── Hero.jsx        # cartão 3D flutuante + badges animados
        ├── Sections.jsx    # faixa, estatísticas, benefícios, cartão, segurança, depoimentos
        ├── CouponForm.jsx  # formulário de cadastro de cupons
        └── Footer.jsx
```

## Formulário de cadastro

Coleta **nome, data de nascimento, cidade, telefone, e-mail e endereço**, com:

- Validação em tempo real (idade mínima de 18 anos, e-mail válido, campos obrigatórios).
- Máscara automática de telefone `(11) 99999-9999`.
- Geração de um cupom personalizado ao concluir o cadastro.
- Os leads ficam salvos no `localStorage` do navegador (`superbank_leads`) — em produção, conecte a um backend/CRM.

> Projeto demonstrativo. Não é uma instituição financeira real.
