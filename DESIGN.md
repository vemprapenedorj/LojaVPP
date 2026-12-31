---
version: 2.0
name: VPP Store
description: E-commerce editorial romântico de moda feminina, vestidos fluidos e semijoias (Direção A inspirada em POSSE), mobile-first para celular e tablet, com conversão acolhedora via WhatsApp.
colors:
  primary: "#173E36"
  primary-hover: "#0F2D27"
  primary-soft: "#DCE7E1"
  secondary: "#A7AD91"
  accent: "#C9876C"
  accent-soft: "#E9CBC2"
  canvas: "#FCFAF7"
  surface: "#FFFFFF"
  surface-muted: "#F5F1EC"
  ink: "#211E1B"
  body: "#514C47"
  muted: "#6B645D"
  border: "#E7E0D8"
  white: "#FFFFFF"
  rating: "#B5792F"
  success: "#2E6A4E"
  error: "#A83E3E"
typography:
  display-xl:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: 80px
    fontWeight: 500
    lineHeight: 0.94
    letterSpacing: -0.035em
  display-lg:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: -0.02em
  headline-md:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.015em
  title-lg:
    fontFamily: "Manrope, Inter, sans-serif"
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: -0.01em
  title-md:
    fontFamily: "Manrope, Inter, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: -0.005em
  body-lg:
    fontFamily: "Manrope, Inter, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0
  body-md:
    fontFamily: "Manrope, Inter, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  body-sm:
    fontFamily: "Manrope, Inter, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  label-md:
    fontFamily: "Manrope, Inter, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.01em
  label-sm:
    fontFamily: "Manrope, Inter, sans-serif"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.14em
rounded:
  none: 0px
  sm: 6px
  md: 12px
  lg: 20px
  xl: 28px
  full: 9999px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section-sm: 56px
  section: 88px
  section-lg: 112px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 14px 26px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.white}"
    rounded: "{rounded.full}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 13px 23px
    height: 48px
  icon-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 44px
  product-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 10px
  category-card:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
  text-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.full}"
    padding: 13px 18px
    height: 48px
---

# VPP Store — Direção A (Editorial Romântico & Mobile-First)

## Overview

Vitrine digital de moda feminina, vestidos fluidos e semijoias com estética editorial acolhedora (referência de ritmo, protagonismo serifado e respiro inspirada em **POSSE**), mantendo 100% da paleta e identidade própria da loja. Projetada primeiro para **celular (`360–430px`) e tablet (`768–1024px`)**, onde acontece a maior parte da descoberta e dos pedidos via WhatsApp.

Todos os dados configuráveis de marca (nome, WhatsApp, Instagram opcional, cidade/endereço e horários) vivem em `src/lib/site.ts` para facilitar a troca quando a marca ganhar seu nome e `@` definitivos.

## Colors

- **Canvas / Marfim Claro (`#FCFAF7`)**: fundo principal luminoso e quente. Sempre tema claro.
- **Primary / Verde Floresta (`#173E36`)**: CTAs principais, faixa editorial de benefícios, selo WhatsApp refinado e rodapé.
- **Secondary / Sálvia (`#A7AD91`)**: apoio suave e composições editoriais.
- **Accent / Terracota (`#C9876C`)**: detalhes sutis e destaques sazonais.
- **Accent Soft / Rosa Argila (`#E9CBC2`)**: bloco editorial suave (como a jornada de compra).
- **Surface (`#FFFFFF`)** e **Surface Muted (`#F5F1EC`)**: respiro entre seções e fundo de fotografia.
- **Ink (`#211E1B`)**, **Body (`#514C47`)**, **Muted (`#6B645D`)**: contraste WCAG AA garantido.

Proporção: 70% neutros quentes, 20% verde/sálvia e até 10% terracota/rosa.

## Typography

- **Cormorant Garamond** (pesos 500, 600, 700, itálico editorial opcional) para headlines, títulos de seção e história da marca.
- **Manrope** para interface, preços, descrições, filtros e CTAs.
- **Prevenção de zoom no iOS Safari:** todos os `<input>`, `<select>` e `<textarea>` usam `16px` (`text-base md:text-sm`) no mobile.

## Layout

- Container fluido `max-width: 1280px` com gutters `16px` mobile, `24px` tablet e `32px` desktop.
- **Header editorial limpo:**
  - Mobile (`< 768px`): Logo à esquerda; **Busca · Sacola · Menu** à direita (sem ícones coloridos de redes sociais competindo com a marca).
  - Tablet (`768px–1023px`): Logo + links curtos visíveis (`Início`, `Catálogo`, `Semijoias`, `Dúvidas`, `Contato`) + utilitários compactos.
  - Desktop (`≥ 1024px`): barra completa arejada.
- **Grade responsiva:**
  - Produtos: `2` colunas mobile, **`3` colunas tablet (`md`)**, `4` colunas desktop (`lg`).
  - Categorias: `2` colunas mobile, `4` colunas tablet/desktop (`md`).
- **Ordem da Homepage (Direção A):**
  1. Barra fina de atendimento pelo WhatsApp.
  2. Header editorial fixo (`h-16` mobile, `h-[4.5rem]` tablet, `h-20` desktop).
  3. Hero editorial (headline serifada + itálico de encanto + CTA único + foto real do vestido enquadrada na primeira dobra mobile!).
  4. Categorias / Cápsulas (`Vestidos`, `Alfaiataria`, `Essenciais`, `Semijoias & Acessórios`).
  5. Favoritos da coleção (com seletor de cores em bolinhas sutis).
  6. Destaque Editorial: **Semijoias & Detalhes** (composição assimétrica estilo revista com scroll suave).
  7. Nossa História (*Manifesto* em composição foto ampla + texto poético).
  8. Faixa Verde de Confiança + Jornada de Compra em 3 passos.
  9. Cuidado & Atendimento (pronta para integrar avaliações reais do Google sem exibir placeholder cru).
  10. FAQ Anti-objeção (acordeão limpo + Schema `FAQPage`).
  11. Localização em Penedo + WhatsApp pré-preenchido.
  12. Newsletter & Rodapé completo (NAP).

## Motion Personality — Premium / Editorial

- **Intenção emocional:** leveza de tecido ao vento — sereno, fluido, sem pressa nem exageros.
- **Curva assinatura:** `cubic-bezier(0.22, 1, 0.36, 1)` (GSAP: `power3.out`).
- **Paleta de duração:** rápido `160ms` (tap/hover), padrão `420ms` (acordeão/reveals), editorial `850ms` (Hero 1x).
- **3 camadas disciplinadas:**
  1. **Entrada do Hero (1x no load):** texto e imagem assentam suavemente em `transform`/`opacity` sem esconder conteúdo nem travar o LCP.
  2. **1 Momento Memorável de Scroll:** revelação editorial suave na seção *Semijoias & Detalhes* e parallax leve na imagem principal de *Nossa História* (apenas desktop/tablet, simplificado no mobile via `gsap.matchMedia()`).
  3. **Micro-interações táteis:** hover/active sutis em botões, cards e acordeão de FAQ.
- **Travas obrigatórias:** `useGSAP` com cleanup, apenas propriedades GPU (`transform`, `opacity`/`autoAlpha`, `clip-path`), respeito total a `prefers-reduced-motion: reduce`, zero scroll-jacking.

## Elevation & Depth

Superfície predominantemente plana e tátil: separação por contraste tonal (`#FCFAF7` / `#FFFFFF` / `#F5F1EC`), bordas finas `#E7E0D8` e sombras suaves apenas no hover de card e no destaque flutuante do Hero.

## Shapes

- Botões, badges e campos: pill (`9999px`).
- Cards de produto e categoria: `12px`.
- Fotos editoriais e containers principais: `20–28px`.
- Botão de favorito sobre foto: pill translúcido (`bg-surface/90 backdrop-blur-sm`) garantindo contraste e área de toque `44px`.

## Components

- **Product Card:** foto `3:4` com `object-[center_18%]` (nunca corta rostos), selo discreto no canto inferior ou topo esquerdo afastado do rosto, botão de favorito com alto contraste, bolinhas de cor, preço legível e CTA tátil `44px`.
- **Sticky Mobile Purchase Bar (página de produto):** aparece em `< lg` ao rolar além do painel principal, com preço + botão `Adicionar` + atalho rápido para WhatsApp.
- **Floating WhatsApp:** botão refinado em Verde Floresta (`#173E36`) com borda sutil e `safe-area-inset-bottom`, posicionado sem cobrir botões de cards.
- **FAQ Accordion:** bordas finas horizontais, transição suave, ícone `+`/`−` girando com elegância.

## Do's and Don'ts

### Do
- Priorizar celular (`390px`) e tablet (`768px`) antes de desktop.
- Usar imagens otimizadas em `WebP` (`hero ≤ 250KB`, cards `≤ 100KB`).
- Colocar mensagem pré-preenchida (`?text=`) em todo link de WhatsApp.
- Centralizar dados da loja em `src/lib/site.ts`.

### Don't
- Não colocar ícones JPG neon de redes sociais no header mobile.
- Não usar `text-sm` (`< 16px`) em inputs/selects no mobile (evita zoom no iOS).
- Não exibir rótulos de *"Projeto demonstrativo"* ou caixas vazias de placeholder na vitrine.
- Não animar todos os blocos com o mesmo fade-up nem usar scroll-jacking.
