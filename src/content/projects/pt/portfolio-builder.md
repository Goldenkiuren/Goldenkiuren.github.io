---
title: Portfolio Builder
subtitle: Um estúdio no navegador que monta e exporta um portfólio estático para o GitHub Pages
summary: Monte um portfólio estático direto no navegador com 40 temas animados, 20 idiomas, edição na prévia ao vivo e exportação em ZIP para o GitHub Pages.
category: other
year: '2026'
tags: [Astro, TypeScript, Satori, GitHub Pages, i18n, RTL]
repo: https://github.com/Goldenkiuren/portfolio-builder
demo: https://goldenkiuren.github.io/portfolio-builder/
image: /images/portfolio-builder.jpg
imageAlt: O estúdio do Portfolio Builder buscando por Studio Ghibli na barra lateral enquanto a prévia ao vivo à direita exibe o tema com céu animado e moinho costeiro
order: 1
---

## A ideia

Este site começou como um portfólio pessoal em Astro com visual Frutiger Aero. Depois de montá-lo, quis transformar a base numa ferramenta para que qualquer pessoa pudesse montar um portfólio estático rápido no GitHub Pages, com o próprio tema, seções e idiomas, sem precisar mexer em arquivos de configuração ou código Astro logo de cara.

O Portfolio Builder transforma esse molde em um estúdio no navegador. Você escolhe um tema, edita textos e imagens direto na prévia do site e baixa um repositório ZIP limpo, sem nenhum arquivo do editor sobrando, pronto para publicar no GitHub Pages.

## O estúdio

<figure class="demo">
<video autoplay muted loop playsinline preload="metadata" width="960" height="574" poster="../../../video/portfolio-builder-demo.jpg" aria-label="O estúdio do Portfolio Builder em uso: buscando e percorrendo temas animados incluindo Studio Ghibli, GTA VI Vice City, Stardew Valley, Hotline Miami, Undertale, Aperture Science, Celeste, Cyberpunk, BIT.TRIP RUNNER, Ukiyo-e, Azulejo Modernista, Cordel, Sky e Frutiger Aero; editando campos de perfil e foto no painel lateral e direto na prévia ao vivo; rolando pelas seções temáticas; alternando para português e árabe da direita para a esquerda; e testando o modo celular e o guia de publicação no GitHub Pages">
<source src="../../../video/portfolio-builder-demo.mp4" type="video/mp4" />
</video>
<figcaption>Uma sessão real com o estúdio, capturada quadro a quadro, com a duração dos quadros ajustada para facilitar a visualização; nada é simulado.</figcaption>
</figure>

O estúdio incorpora o site real do Astro dentro de um iframe ao vivo e sincroniza as edições por `postMessage`, então o que aparece na prévia usa exatamente o mesmo CSS e os mesmos componentes de cenário do site exportado.

- **40 temas incluídos.** Começa em Minimalista Claro e Minimalista Escuro e traz outros 38 temas animados, de Frutiger Aero, Studio Ghibli, Stardew Valley, Celeste, Undertale, Aperture Science e Hotline Miami a Azulejo Modernista, Cordel, Ukiyo-e, Bauhaus, Jornal Clássico e Terminal Retrô. Cada tema vem com marca própria, favicon, 4 cenários de seção e cartão Open Graph combinando.
- **Edição direta.** Dê duplo clique em qualquer texto na prévia para editar ali mesmo, clique duas vezes ou arraste uma imagem para trocar capas ou a foto de perfil, arraste a foto para centralizar e use o scroll para dar zoom. Os rascunhos salvam automaticamente no `localStorage` com desfazer/refazer, e as imagens ficam no `IndexedDB`.
- **20 idiomas e suporte a RTL.** Toda a interface para visitantes e os textos de exemplo iniciais estão traduzidos em 20 idiomas, com layout da direita para a esquerda e cenários espelhados em árabe (`dir="rtl"`). A interface do estúdio funciona em português e inglês.
- **Otimização de imagens e ZIP no navegador.** Capas enviadas são recortadas em 16:9 e convertidas no próprio navegador para JPEG `1280×720`, WebP `1280w` e WebP mobile `640w`. Clicar em Baixar ZIP empacota um projeto Astro independente (com `src/data/site.json`, arquivos Markdown por idioma, imagens e workflow do GitHub Pages) usando um gerador de ZIP sem dependências externas.

## Como funciona

- **Um único contrato de temas.** Todos os 40 temas estilizam o mesmo HTML semântico sob `html[data-theme='<id>']`. Cenários fora da tela pausam automaticamente via `IntersectionObserver`, e em telas pequenas (`<= 700px`) efeitos pesados de GPU como `backdrop-filter` ao vivo e filtros decorativos de cenário são desativados para manter a rolagem leve no celular.
- **Cartões Open Graph no build.** Durante o build, o Satori e o `@resvg/resvg-js` geram um PNG `1200×630` para cada página e idioma, usando fontes Inter locais para latim, cirílico e vietnamita e carregando subconjuntos da Noto Sans sob demanda para árabe, hindi, japonês, coreano e chinês.
- **Skills portáteis para IA.** O repositório traz as skills `create-theme` e `fill-portfolio` (no padrão `SKILL.md` para Claude Code, Gemini CLI / Antigravity e Codex / GPT), junto de templates prontos e do script `npm run check-themes`, que valida registro de temas, escopo estrito de CSS, segurança mobile em SVGs e paridade nos 20 idiomas.
