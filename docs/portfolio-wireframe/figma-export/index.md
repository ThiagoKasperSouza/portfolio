---
kind: spec
title: "Exportação Figma — wireframe do portfólio"
comments: none
---

# Exportação Figma

Os arquivos `.svg` nesta pasta são as mesmas seis telas do canvas, em vetor. Importe-os no Figma com **File → Place** (ou arraste para o canvas). Cada SVG entra como um frame editável: retângulos, linhas, arcos, hachuras e textos continuam selecionáveis como camadas.

Correspondência dos arquivos:

- `sobre-desktop.svg`, `projetos-desktop.svg`, `contato-desktop.svg` — frames de 1280 × 900.
- `sobre-mobile.svg`, `projetos-mobile.svg`, `contato-mobile.svg` — frames de 390 × 844.

## Tokens aplicados

A paleta vem do retrato (image#2) e a direção visual da colagem (image#1):

- fundo `#171618`, fundo profundo `#131010`, superfície de card `#22211F`
- texto `#D7D4CF`, secundário `#BDB9AE`, linhas `#C5A88A` a 28%
- acento `#D48D70`, acento em hover `#A98662`, detalhes `#C5A88A`
- hachura diagonal em `#C5A88A` sobre `#131010`, arcos concêntricos em `#C5A88A`

## Fontes

Os textos usam **Anton** (títulos condensados) e **Archivo** (interface). Instale as duas fontes no Figma antes de importar para manter a aparência; sem elas, o Figma aplica a fonte de fallback indicada em cada `<text>`.

Conteúdos entre colchetes, como `[Seu nome]` e `[Nome do projeto 1]`, são placeholders a substituir.
