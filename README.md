# Portfólio — MVP

Site navegável derivado dos 6 frames do wireframe. React + Vite + TypeScript, com uma única folha de estilos (`src/styles.css`) que contém os design tokens no topo e todos os componentes.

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

## Deploy no Render

O `Dockerfile` usa build multi-stage (Node 22) e serve o `dist` com nginx. O Render define a variável `PORT`, e o template em `docker/nginx.conf.template` faz o nginx escutar nela; as rotas do React Router caem no `index.html` via `try_files`.

1. Crie um **Web Service** no Render apontando para este repositório.
2. Selecione **Docker** como runtime de build (a imagem é construída a partir do `Dockerfile` da raiz).
3. Não é preciso definir `PORT` — o Render injeta o valor. Opcionalmente, configure o health check com o caminho `/`.

Para testar localmente:

```bash
docker build -t portfolio-mvp .
docker run --rm -p 8080:8080 -e PORT=8080 portfolio-mvp
```

