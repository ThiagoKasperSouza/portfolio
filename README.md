# Portfólio — MVP

Site navegável derivado dos 6 frames do wireframe. React + Vite + TypeScript, com uma única folha de estilos (`src/styles.css`) que contém os design tokens no topo e todos os componentes.

## Figma
Disponível em: `https://www.figma.com/design/b2rp6wudEMCzFaV3BOivFJ/Portfolio?node-id=0-1&t=PPI4mC2M62aFNzhb-1`

## Rotas

- `/` — Sobre
- `/projetos` — Projetos (filtro por categoria)
- `/contato` — Contato (formulário com validação)

Rotas desconhecidas redirecionam para `/`.

## Comandos

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # checagem de tipos + build de produção
npm run lint     # ESLint
npm test         # Vitest + Testing Library (execução única)
npm run test:watch
```

## Estrutura

- `src/styles.css` — única folha de estilos; tokens em `:root`.
- `src/App.tsx` — rotas; o shell vive em `components/templates/SiteLayout.tsx`.
- `src/components/atoms/` — primitivos visuais (tipografia, botão, chips, campos, placeholder).
- `src/components/molecules/` — combinações simples (listas de chips, campo de formulário, links de ação, item de estatística).
- `src/components/organisms/` — seções completas (cabeçalho, rodapé, hero, cards de projeto, formulário de contato).
- `src/components/templates/` — layout do site e moldura das páginas.
- `src/pages/` — SobrePage, ProjetosPage e ContatoPage, compostas pelos níveis acima.
- `src/assets/portrait.jpg` — retrato usado no hero.
- `src/data/projects.ts` — dados e filtros dos projetos.
- `src/App.test.tsx` — testes de navegação, cards/filtros e formulário.
- `eslint.config.js` — configuração plana do ESLint com TypeScript, react-hooks e react-refresh.
- `docs/` — artefatos de design (design system, tokens, canvas do wireframe e SVGs para Figma).

Os conteúdos entre colchetes (`[Seu nome]`, `[Nome do projeto 1]`, etc.) são placeholders do wireframe, mantidos para substituição.

O botão de contato é um link `mailto:`. A constante `destination` em `src/components/organisms/ContactForm.tsx` guarda o e-mail de destino — troque `[seu@email.com]` pelo endereço real. O link já preenche assunto e corpo com o que foi digitado; não há envio via servidor.

## Deploy no Render

### Static Site (recomendado para este projeto)

| Configuração | Valor |
| --- | --- |
| Branch | `main` |
| Root Directory | **vazio** (não use `src/`) |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |

Depois, em **Settings → Redirects/Rewrites**, adicione uma regra: Source `/*`, Destination `/index.html`, Action **Rewrite**. Sem ela, um refresh em `/projetos` ou `/contato` retorna 404.

O Render detecta e instala as dependências automaticamente; o `npm ci` no build command é explícito e não faz mal.

### Web Service com Docker (alternativa)

O `Dockerfile` usa build multi-stage (Node 22) e serve o `dist` com nginx; o `try_files` do nginx já resolve as rotas do React Router.

1. Crie um **Web Service**, selecione **Docker** e deixe Root Directory vazio; o Dockerfile usado é o da raiz.
2. Não há Build Command nem Publish Directory nesse modo, e não é preciso definir `PORT` — o Render injeta o valor. Health check: `/`.

Para testar localmente:

```bash
docker build -t portfolio-mvp .
docker run --rm -p 8080:8080 -e PORT=8080 portfolio-mvp
```

