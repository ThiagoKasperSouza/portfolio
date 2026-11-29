# Artefatos de design

Cópia dos artefatos produzidos durante o projeto, mantida na raiz do repositório para consulta e versionamento.

## Conteúdo

- `design-system/index.html` — especificação visual: paleta extraída do retrato, tipografia, motivos gráficos, componentes e prévia aplicada. As imagens de referência estão em `design-system/references/`.
- `design-tokens.css` — tokens em variáveis CSS.
- `design-tokens.json` — tokens em formato DTCG para importar no Figma.
- `portfolio-wireframe/` — canvas com os 6 frames (3 desktop, 3 mobile):
  - `canvas.json` — posições, páginas e ordem dos boards;
  - `boards/` — telas em HTML;
  - `assets/` — folha de estilos dos boards e cópia dos tokens;
  - `figma-export/` — 6 SVGs vetoriais para importar no Figma (`File → Place`).

## Relação com o código

A aplicação em `src/` usa os mesmos tokens, reunidos em `src/styles.css` (única folha de estilos). Se os Tokens aqui forem alterados, replique a mudança em `src/styles.css`.
