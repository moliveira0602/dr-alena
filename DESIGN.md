---
name: Dr. Alena
description: Gestão clínica para medicina geral e familiar
colors:
  primary: "hsl(208 75% 29%)"
  foreground: "hsl(210 40% 18%)"
  background: "hsl(0 0% 98%)"
  app-background: "hsl(216 24% 94%)"
  card: "hsl(0 0% 100%)"
  secondary: "hsl(210 20% 95%)"
  muted-foreground: "hsl(210 10% 40%)"
  border: "hsl(210 20% 88%)"
  success: "hsl(140 40% 45%)"
  warning: "hsl(30 90% 55%)"
  destructive: "hsl(0 70% 50%)"
  info: "hsl(200 60% 70%)"
typography:
  display:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
rounded:
  control: "9999px"
  item: "0.75rem"
  card: "1rem"
  panel: "1rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.card}"
    rounded: "{rounded.control}"
  card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.card}"
---

# Design System: Dr. Alena

## Overview

Interface clara e calma, com um único azul de marca sobre branco suave. A landing convence; a aplicação serve para trabalhar, por isso privilegia leitura rápida.

## Colors

O azul `primary` marca ações, seleção e foco. `foreground` é o texto principal e `muted-foreground` o secundário, sem opacidade reduzida. Cores semânticas só indicam estado. O bloco `.dark` existe em `src/index.css`, mas não há forma de o ativar.

## Typography

Montserrat nos títulos, Inter no texto e nos números. Texto nunca abaixo de 11px. Títulos em cor sólida.

## Layout

Na aplicação, fundo cinza-gelo com cartões brancos; menu agrupado em Clínica, Gestão e Sistema. No dashboard, um indicador e o gráfico principal em azul sólido, agenda do dia e notificações na coluna direita.

Largura máxima de 1440px. Na aplicação, menu lateral fixo a partir de 1024px e menu deslizante abaixo disso. Conteúdo largo (agenda semanal, abas, tabelas) desliza dentro do próprio contentor.

## Elevation & Depth

Bordas finas e sombras suaves. A sombra mais forte fica reservada ao que flutua: menus, diálogos e botão principal.

## Shapes

Botões e campos em pílula; cartões com cantos de 1rem. Sem contornos nos cartões: a separação vem do fundo e de uma sombra leve.

## Components

Base em `src/components/ui`. Ícones `lucide-react`.

## Do's and Don'ts

- Mostrar o conteúdo por omissão; a animação não pode escondê-lo.
- Não pôr etiquetas acima dos títulos.
- Não usar gradiente no texto.
- Na aplicação, não usar maiúsculas espaçadas nem pesos acima de `bold`.
- Não mostrar números fixos a clínicas reais; dados de exemplo só no modo demo, identificados.
- Escrever em português de Portugal.
