# Changelog

Histórico de alterações do projeto **SuperBank**, registrado a partir da sessão de desenvolvimento assistida por IA.
O formato segue, de forma simplificada, o padrão [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/)
e o versionamento [SemVer](https://semver.org/lang/pt-BR/).

## [Não lançado]

### Adicionado
- **Estrutura do projeto** com Vite + React 18, incluindo `index.html` com metatags de SEO,
  pré-conexão e carregamento das fontes (Sora + Inter) e ponto de entrada React.
- **Design system** completo em `src/styles.css`: paleta índigo profundo + violeta/magenta + dourado,
  gradientes e degradês, tipografia, glassmorphism, fundo animado com malha de gradientes e grão,
  além de animações (scroll reveal, float, shine, marquee, count-up).
- **Identidade visual**: logo em SVG (monograma), favicon, conjunto de ícones e gerador de avatares,
  todos self-contained (sem dependências externas).
- **Hooks** utilitários (`src/hooks.js`): scroll reveal via `IntersectionObserver`,
  contadores animados (count-up) e navbar reativa ao scroll.
- **Seções de marketing**: navbar com menu mobile, hero com cartão 3D flutuante e badges animados,
  faixa de confiança, estatísticas, benefícios, showcase do cartão, segurança e depoimentos.
- **Formulário de cadastro de cupons** com os campos nome, data de nascimento, cidade, telefone,
  e-mail e endereço; validação em tempo real (idade mínima, e-mail válido, campos obrigatórios),
  máscara de telefone, geração de cupom personalizado e persistência em `localStorage`.
- **README** com instruções de uso, estrutura e descrição do projeto.

### Alterado
- **Identidade da marca** renomeada de *Lúmina* → *Banco Yona* → **SuperBank**, atualizando
  textos, metadados de SEO, logo/favicon (monograma), prefixo dos cupons e chave de `localStorage`.
- **Responsividade mobile**: ajustes de centralização do hero, showcase, segurança, oferta de cupom,
  benefícios, depoimentos e footer; correção do transbordamento horizontal dos chips do cartão
  em telas pequenas.

### Removido
- **Efeito de cursor customizado** (rastro/anel/partículas), que havia sido adicionado e
  posteriormente removido a pedido, retornando o cursor ao comportamento padrão do navegador.

### Infraestrutura
- Adicionado `.gitignore` (node_modules, dist, logs, variáveis de ambiente, caches e arquivos de editor/SO).
- Inicializado o repositório Git com histórico de commits organizado por etapas e publicação no GitHub.
