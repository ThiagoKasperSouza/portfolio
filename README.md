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
