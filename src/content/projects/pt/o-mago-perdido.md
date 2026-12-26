---
title: O Mago Perdido
subtitle: Um jogo de puzzle visto de cima, em C, sobre empurrar caixas até botões
summary: Um mago passa por onze salas para achar a saída, empurrando caixas até os botões, atravessando portais e derretendo gelo com fogo.
category: game
year: '2023'
team: [Augusto Mattei Grohmann, '@Gigio2077', '@jGp34']
tags: [Puzzle, Estilo Sokoban, Visão de cima, C, raylib]
repo: https://github.com/Goldenkiuren/O-Mago-Perdido
image: /images/games/o-mago-perdido.jpg
imageAlt: A sala 8, com caixas, botões, gelo, um baú de fogo e um par de portais
order: 5
---
## O jogo

Um mago precisa atravessar onze salas para achar a saída. Cada sala abre quando todos os botões do chão têm uma caixa em cima, e as salas seguintes trazem peças novas para pensar.

<figure class="demo yt">
<a class="yt-play" href="https://youtu.be/UiG3-ntXdLM" data-yt="UiG3-ntXdLM" data-title="Demo de gameplay de O Mago Perdido" target="_blank" rel="noopener">
<img src="../../../video/o-mago-perdido-gameplay.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async" />
<span class="yt-button" aria-hidden="true"></span>
<span class="sr-only">Assistir à demo de gameplay de O Mago Perdido</span>
</a>
<figcaption>Demo de gameplay. O vídeo toca aqui, pelo YouTube.</figcaption>
</figure>

| Você vê | O que é |
|---|---|
| Caixa | Empurrada um quadrado por vez, e não se move se houver parede, gelo ou outra caixa atrás |
| Botão | Uma marca no chão. Cubra todos os botões com caixas e você passa para a próxima sala |
| Portal | Vem em pares da mesma cor. Fique sobre um para pular para o outro, a não ser que haja algo em cima de algum deles |
| Cubo de gelo | Sólido, até você derretê-lo |
| Baú de fogo | Dá fogo pelo resto da sala, para soprar à frente e derreter o gelo |

Tirar uma caixa de um botão libera o botão de novo, e dá para reiniciar a sala sempre que você travar. Terminar a décima primeira sala mostra o final e libera a Skin Deus (Caneta Azul), um segundo visual para o mago com música própria, que continua liberada entre sessões.

O jogo é em português, e o menu de configurações troca para inglês.

## Como funciona

O jogo é dividido em três arquivos em C feitos com raylib. Um só abre o menu principal, um guarda os menus, a tela de controles e as skins, e o outro guarda as salas, com o carregamento e o desenho delas, as caixas empurradas, os teletransportes, o gelo derretendo e as cenas. Ele desenha uma imagem de 1600×896, uma grade de 50×28 quadrados de 32 pixels, e ajusta a imagem a qualquer tamanho de janela.

As salas são arquivos de texto com essa grade desenhada em caracteres, com caracteres próprios para chão de grama e de pedra, água fora das paredes, caixas, botões, gelo, o baú de fogo, quatro pares de portais e cada tipo de peça de parede. O jogo abre o próximo arquivo a cada sala concluída e mostra o final quando não há mais nenhum, então um arquivo novo vira uma sala nova.

## Enredo

<details class="spoiler">
<summary>Contém spoilers. Clique para ver o enredo</summary>

Na introdução, uma maga conta ao jovem mago que o espírito de um deus antigo está aprisionado no fim de muitos labirintos e deseja boa sorte. Quando ele termina a última sala, o deus aparece como um velho mago num trono, agradece pela liberdade, diz que ele se mostrou um mago de verdade e, acima de tudo, um gênio, e oferece um pouco do seu poder como agradecimento, que é a Skin Deus (Caneta Azul) esperando no menu de skins.

</details>
