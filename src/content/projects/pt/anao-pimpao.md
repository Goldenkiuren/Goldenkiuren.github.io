---
title: Anão Pimpão contra o Cavaleiro que roubou o arco-íris
subtitle: Um jogo de ação visto de cima feito em GameMaker
summary: Um anão minera, corta madeira e enfrenta ondas de monstros. Quando morre, gasta tudo em upgrades e aliados até conseguir vencer o Cavaleiro.
category: game
year: '2026'
team: [Augusto Mattei Grohmann, '@jGp34', Emma Beatriz (music)]
tags: [Ação vista de cima, Roguelite, Sobrevivência em ondas, GameMaker, GML]
repo: https://github.com/Goldenkiuren/Anao-Pimpao-contra-o-Cavaleiro-que-roubou-o-arco-iris
image: /images/games/anao-pimpao.jpg
imageAlt: O anão, com a fada e o hambúrguer ao lado, enfrenta uma matilha de cães e o Cavaleiro com a espada do arco-íris roubado
order: 1
---
## O jogo

Um anão minera, corta madeira e enfrenta monstros para recuperar um arco-íris roubado. Ondas de monstros chegam a cada 15 segundos enquanto você junta carvão, ferro, ouro e madeira e recolhe as almas dos monstros que derrota. Quando você morre, uma deusa deixa você gastar tudo em upgrades e aliados antes de voltar, até você ficar forte o bastante para vencer o Cavaleiro.

<figure class="demo yt">
<a class="yt-play" href="https://youtu.be/1DYIJFKEkRY" data-yt="1DYIJFKEkRY" data-title="Demo de gameplay de Anão Pimpão contra o Cavaleiro que roubou o arco-íris" target="_blank" rel="noopener">
<img src="../../../video/anao-pimpao-gameplay.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async" />
<span class="yt-button" aria-hidden="true"></span>
<span class="sr-only">Assistir à demo de gameplay de Anão Pimpão contra o Cavaleiro que roubou o arco-íris</span>
</a>
<figcaption>Demo de gameplay. O vídeo toca aqui, pelo YouTube.</figcaption>
</figure>

| Você vê | O que é |
|---|---|
| Minas de carvão, ferro e ouro | Mineradas ficando ao lado delas. Cada minério paga upgrades diferentes |
| Árvores | Cortadas para dar madeira, e crescem de novo depois de um tempo |
| Cães, esqueletos e golens | As ondas. Esqueletos e golens atacam à distância, e os golens vagam em vez de te perseguir e disparam em quatro direções |
| Goblins, orcs e ogros | Saem de pontos fixos do mapa, poucos por vez |
| Kobold | Corre de uma mina para outra e fica mais rápido depois do primeiro golpe. Acerte para soltar minério, ou ele foge |
| Gênio | Aparece em algum lugar a cada minuto mais ou menos, por alguns segundos, e dá 15% a mais de um recurso aleatório |
| O Cavaleiro | O chefe que roubou o arco-íris, na onda 9, com 3000 de vida. Ele golpeia quando você está do lado e dispara um raio quando você está acima ou abaixo, e a cada três ataques se ajoelha e faz cair sete rajadas de arco-íris onde você está. Com 1000 ele muda de forma, cospe Sahurs e deixa os outros monstros mais fortes |
| Sahurs | Cuspidos pelo Cavaleiro na segunda forma. Cada um solta quatro tiros quando morre |

Tudo o que você juntou fica salvo quando você morre, e você acorda no Santuário de Upgrades. Além dos seus próprios atributos, dá para liberar dois aliados, uma fada que atira nos monstros perto de você e um hambúrguer que cura. A maioria dos upgrades tem um limite até você vencer o Cavaleiro pela primeira vez, o que mostra o final e os créditos e tira os limites. Depois disso o Cavaleiro volta a cada 10 ondas, e a partir da onda 20, a cada cinco ondas, uma vem em dobro.

O jogo é em inglês e português, e o menu de pausa troca entre os dois.

## Como funciona

O jogo é feito de objetos do GameMaker, com uma sala para cada tela. Um gerenciador de ondas manda cada onda para pontos de surgimento aleatórios, e todo monstro é filho de um objeto de inimigo que cuida de perseguir, atacar, levar dano e soltar almas. Cada filho define seus atributos e animações, e os que agem diferente substituem partes dele com código próprio. Minas e árvores são filhas de seus próprios objetos pai.

As cenas e os créditos compartilham um gerenciador de cenas que passa as imagens no ritmo da música, e o menu de pausa continua ativo entre as salas, então também funciona no Santuário e no final. O progresso e o idioma ficam em arquivos separados, então zerar o save mantém o idioma, e uma única função de tradução devolve cada texto no idioma escolhido.

## Enredo

<details class="spoiler">
<summary>Contém spoilers. Clique para ver o enredo</summary>

A introdução mostra o Anão Pimpão vivendo com a Fada, o Hambúrguer e os animais da floresta debaixo de um arco-íris, até que um Cavaleiro sombrio chega numa tempestade, rouba o arco-íris para dentro da espada, encurrala e mata Pimpão com ela, enquanto monstros surgem por todo lado. A Deusa o recebe nas nuvens e o manda de volta com uma tarefa, minerar e salvar o arco-íris. Esse é o próprio jogo. Cada vez que Pimpão morre, a Deusa o traz de volta e deixa que ele gaste o que juntou para ficar mais forte, até conseguir vencer o Cavaleiro. No final, Pimpão arranca o arco-íris do Cavaleiro derrotado, e ele dispara de volta para o céu, onde a Deusa comemora. O arco-íris volta a brilhar sobre a terra, a Deusa dá a Pimpão poderes de arco-íris que permitem que ele evolua ainda mais, e um ogro que estava por perto explode. Uma árvore cresce do corpo do Cavaleiro com a magia do Gênio, enquanto o próprio Cavaleiro vai parar no inferno entre demônios. A última cena mostra Pimpão, a Fada, o Hambúrguer, o Gênio e um Sahur purificado com os animais da floresta debaixo da árvore e do arco-íris, e a Deusa olhando das nuvens.

</details>
