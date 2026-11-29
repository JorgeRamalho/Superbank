# SuperBank

Landing page de um banco digital fictício, para apresentar a conta e cadastrar quem quer entrar na lista de inauguração.

📂 **Repositório:** [github.com/JorgeRamalho/Superbank](https://github.com/JorgeRamalho/Superbank)

## Sobre

O SuperBank é um projeto demonstrativo de front-end. A página apresenta uma conta digital sem tarifas, com cashback, cartão ilustrado e Pix, e convida o visitante a se cadastrar na inauguração. O formulário valida os dados, gera um cupom personalizado e guarda o cadastro apenas no navegador.

## Funcionalidades

- Menu com atalhos para benefícios, cartão, segurança e depoimentos, também em tela pequena
- Abertura da página com cartão ilustrado, faixa de confiança e contadores que animam ao aparecer
- Benefícios da conta (cashback, Pix, rendimento, cartão, uso no exterior e avisos) e bloco de segurança
- Depoimentos de clientes
- Formulário de cupom com validação de nome, idade mínima de 18 anos, cidade, telefone com máscara, e-mail, endereço e aceite dos termos
- Código de cupom no formato `SUPERBANK-` e gravação do cadastro no `localStorage` do navegador

## Tecnologias

- HTML, CSS e JavaScript
- React 18
- Vite 5

## Como executar

É preciso ter o Node.js instalado.

```bash
git clone https://github.com/JorgeRamalho/Superbank.git
cd Superbank
npm install
npm run dev
```

O `npm install` já gera a pasta `assets/`, porque o script `postinstall` executa `npm run build:live`. O site abre em `http://localhost:5173`.

Abrir o `index.html` direto no navegador pode falhar, porque o script é um módulo. Use o servidor acima.

## Estrutura do projeto

A documentação complementar está em [`docs/`](docs/).

| Pasta ou arquivo | Função |
| --- | --- |
| `index.html` | Entrada do site, com título, descrição e fontes |
| `src/` | Componentes React, estilos e hooks |
| `public/` | Ícone do site |
| `vite.config.js` | Servidor local na porta 5173 e geração de `assets/` |
| `docs/` | Auditoria, mapa e plano do projeto |
| `CHANGELOG.md` | Histórico de alterações |

## Autor

**Jorge R. Barbosa**  
💼 LinkedIn: [jorge-ramalho-barbosa-aabb0417b](https://www.linkedin.com/in/jorge-ramalho-barbosa-aabb0417b/)  
👾 GitHub: [JorgeRamalho](https://github.com/JorgeRamalho)  
☎️ Contato: (41) 99143-4153

## Licença

Este projeto está sob a licença MIT.
