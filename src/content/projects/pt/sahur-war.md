---
title: Sahur War
subtitle: Um jogo de plataforma em arena 2D, feito em GameMaker, com quarenta personagens do meme Italian brainrot
summary: Pegue gemas enquanto esqueletos, morcegos e ceifadores saem dos portais. Cada gema transforma você num personagem diferente com um ataque próprio.
category: game
year: '2025'
team: [Augusto Mattei Grohmann, '@jGp34']
tags: [Plataforma em arena, Score attack, Meme, GameMaker, GML]
repo: https://github.com/Goldenkiuren/Sahur-War
image: /images/games/sahur-war.jpg
imageAlt: Um míssil voa em direção aos esqueletos enquanto morcegos rondam e um ceifador anda na plataforma de cima
order: 2
---
## O jogo

Um jogo de plataforma em arena 2D com quarenta personagens do meme Italian brainrot. Os inimigos saem dos portais enquanto você procura gemas num dos nove mapas. Cada gema vale um ponto e transforma você num personagem aleatório com um ataque próprio, do taco do Tung Tung Tung Sahur às bombas do Bombardiro Crocodilo. Encostou num inimigo ou caiu na lava, a partida acaba.

<figure class="demo yt">
<a class="yt-play" href="https://youtu.be/pNkH60NKPYo" data-yt="pNkH60NKPYo" data-title="Demo de gameplay de Sahur War" target="_blank" rel="noopener">
<img src="../../../video/sahur-war-gameplay.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async" />
<span class="yt-button" aria-hidden="true"></span>
<span class="sr-only">Assistir à demo de gameplay de Sahur War</span>
</a>
<figcaption>Demo de gameplay. O vídeo toca aqui, pelo YouTube.</figcaption>
</figure>

| Você vê | O que é |
|---|---|
| Gema | Um ponto. Transforma você num personagem aleatório diferente, e uma gema nova aparece em outro lugar |
| Esqueleto | Anda pelas plataformas e vira nas paredes |
| Morcego | Voa pelo mapa, quicando nas paredes |
| Ceifador | Maior que o esqueleto, e anda pelas plataformas do mesmo jeito, com metade da velocidade |
| Portal | De onde vêm os inimigos. Os verdes mandam qualquer tipo, os vermelhos só os que andam, os azuis só morcegos, e eles aceleram de um inimigo a cada 4 segundos para um por segundo |
| Lava | Mata você. Mata os inimigos também, mas cada um volta enfurecido, vermelho e duas vezes mais rápido |

Cada personagem ataca do seu jeito, com seu próprio tempo de recarga. Tem bombas, cocos orbitais, uma investida, um raio que vai até a parede mais próxima, uma bala que teletransporta você para onde acertar e muito mais. A maioria dos ataques destrói os inimigos, mas alguns atordoam, congelam, envenenam, deixam lentos, fazem dançar no lugar ou encantam para que ataquem os outros. O seu recorde vale para todos os mapas e fica salvo entre sessões.

O jogo é em inglês, e o menu troca para português.

## Como funciona

O jogo é feito de objetos do GameMaker. Todo personagem é filho de um objeto de jogador, que cuida de andar, pular e da gravidade, e cada filho acrescenta seu tempo de recarga e chama seu ataque. Cada ataque é um objeto próprio que se move, colide e se remove sozinho. Os inimigos funcionam do mesmo jeito, com todos os efeitos de status no objeto pai e cada tipo definindo seu próprio movimento.

Trocar de personagem cria o novo onde o antigo estava, copia a direção para onde ele olhava e o empurra para fora de qualquer parede em que caia, e então destrói o antigo. Adicionar um personagem leva três passos, um objeto filho novo, uma função de ataque nova e uma entrada na lista de personagens.
