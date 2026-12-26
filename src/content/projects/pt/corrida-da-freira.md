---
title: Corrida da Freira
subtitle: Um jogo de plataforma 2D em C em que uma freira atravessa oito fases
summary: Uma freira quebra paredes no soco, arremessa objetos nos monstros e desvia de espinhos para recuperar a relíquia escondida em cada uma das oito fases.
category: game
year: '2023'
team: [Augusto Mattei Grohmann, '@jGp34', '@crisSantosF']
tags: [Plataforma 2D, Múltiplos finais, Score attack, C, raylib]
repo: https://github.com/Goldenkiuren/Corrida-da-Freira
image: /images/games/corrida-da-freira.jpg
imageAlt: A freira no começo da fase 1, com moedas, espinhos e blocos rachados em volta
order: 6
---
## O jogo

Meu primeiro projeto de jogo. Uma freira atravessa oito fases para recuperar a relíquia escondida em cada uma. Ela quebra blocos rachados no soco, arremessa objetos nos monstros, desvia dos espinhos vermelhos e chega ao portal no fim de cada fase. As relíquias decidem o final. Traga as oito para ver o final bom, deixe alguma para trás e você vê o outro.

<figure class="demo yt">
<a class="yt-play" href="https://youtu.be/BB_copLFgwk" data-yt="BB_copLFgwk" data-title="Demo de gameplay de Corrida da Freira" target="_blank" rel="noopener">
<img src="../../../video/corrida-da-freira-gameplay.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async" />
<span class="yt-button" aria-hidden="true"></span>
<span class="sr-only">Assistir à demo de gameplay de Corrida da Freira</span>
</a>
<figcaption>Demo de gameplay. O vídeo toca aqui, pelo YouTube.</figcaption>
</figure>

| Você vê | O que é |
|---|---|
| Parede de pedra | Sólida, nada passa |
| Bloco rachado | Quebra com um soco ou um objeto arremessado e deixa uma moeda |
| Espinhos vermelhos | Custam uma vida |
| Moeda | Pontos e munição para o arremesso especial |
| Monstro | Anda de um lado para o outro, virando nas paredes e beiradas |
| Relíquia | Uma por fase |
| Portal | Termina a fase |

Você começa com 3 vidas e ganha mais uma a cada fase concluída. Perder uma vida reinicia a fase e tira o que você coletou nela, mais 100 pontos. Moedas valem de 25 a 50 pontos, monstros 50, relíquias 300 e terminar uma fase 250.

No Difícil, os monstros andam duas vezes mais rápido, um único golpe é game over e o arremesso especial custa 20 moedas em vez de 10. São três espaços de save, um placar dos 10 melhores em que você digita seu nome e um modo deus nas configurações, que deixa a partida fora do placar. Terminar com as oito relíquias libera a skin Freira Celestial.

O jogo é em português, e as configurações trocam para inglês.

## Como funciona

O jogo inteiro é um arquivo em C feito com raylib. O jogo roda a 60 FPS numa janela de 1200×800, com uma faixa de HUD em cima e embaixo e uma grade de 60×30 quadrados de 20 pixels entre elas.

Cada fase é um arquivo de texto com essa grade desenhada em caracteres, `#` para paredes, `B` para blocos quebráveis, `X` para espinhos, `C` para moedas, `Z` para monstros, `J` para a freira, `H` para a relíquia e `P` para o portal. O jogo conta os arquivos de fase ao abrir, então um nono arquivo vira uma nona fase, e o final bom passa a pedir nove relíquias.

## Enredo

<details class="spoiler">
<summary>Contém spoilers. Clique para ver o enredo</summary>

O cenário conta a jornada. A freira parte de uma catedral, passa por uma capela antiga e seu cemitério, atravessa uma floresta e desce por cavernas de cristal até um lago de lava, depois sai por um vulcão em erupção, sobe até ilhas flutuando no céu e por fim chega à escadaria dos portões do céu. As relíquias decidem como termina. Com as oito, a freira sobe ao céu montada num unicórnio de arco-íris, e se faltar alguma, o mundo fica em chamas.

</details>
