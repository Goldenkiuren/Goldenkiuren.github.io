---
title: Creature Rancher
subtitle: Um jogo 3D em primeira pessoa, em C++ e OpenGL, sobre capturar slimes
summary: Capture slimes com uma arma de sucção, troque por upgrades e ouça a história até o fim. Um jogo 3D inspirado em Slime Rancher.
category: game
year: '2024'
team: [Augusto Mattei Grohmann, '@Tiago-Vier-Preto']
tags: [3D em primeira pessoa, Coleta de criaturas, C++, OpenGL, GLSL, GLFW, GLM, miniaudio]
repo: https://github.com/Goldenkiuren/CreatureRancher
image: /images/games/creature-rancher.jpg
imageAlt: Slimes de todos os tipos na frente da criatura vendedora, com a arma de sucção à direita
order: 3
---

## O jogo

A ilha é uma grade 3×3 de biomas dentro de um campo de força. A criatura vendedora fica no do meio, e cada um dos outros oito tem seu tipo de slime, Anemo, Cryo, Dendro, Plasma, Fire, Geo, Electro e Water. Cada tipo pula com altura e frequência diferentes. O jogo começa com 100 slimes, e um novo aparece a cada 10 segundos.

<figure class="demo yt">
<a class="yt-play" href="https://youtu.be/5oMQtSEBoKs" data-yt="5oMQtSEBoKs" data-title="Demo de gameplay de Creature Rancher" target="_blank" rel="noopener">
<img src="../../../video/creature-rancher-gameplay.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async" />
<span class="yt-button" aria-hidden="true"></span>
<span class="sr-only">Assistir à demo de gameplay de Creature Rancher</span>
</a>
<figcaption>Demo de gameplay. O vídeo toca aqui, pelo YouTube.</figcaption>
</figure>

Segure o botão direito do mouse e os slimes na sua frente entram na arma em espiral. O inventário começa com 4 espaços, e capturar um slime com ele cheio mata o slime. Encoste na criatura vendedora para entregar o que você carrega e abrir a loja, onde cada upgrade tem três níveis e é pago com tipos específicos de slime.

| Upgrade | Cada nível |
|---|---|
| Velocidade | +1 de velocidade |
| Estamina | +3 segundos de corrida, e ela recarrega mais rápido |
| Surgimento de slimes | Um slime novo 2 segundos mais cedo |
| Inventário | +1 espaço |
| Progresso da história | A próxima parte da história |

## Como funciona

- Os slimes pulam numa direção aleatória, viram suavemente para ela e caem de volta com gravidade, tudo ajustado pelo tempo de cada quadro. Os oito tipos compartilham uma classe base e definem a própria altura de pulo, gravidade e chance de pular.
- Um slime dentro do cone da arma segue uma curva de Bézier cúbica em espiral, com uma pequena oscilação aleatória para parecer puxado.
- Caixas delimitadoras acham o que pode estar encostando, e testes de esfera, plano e cilindro decidem, então os slimes empurram você para o lado e o campo de força e a criatura vendedora bloqueiam a passagem.
- Um par de shaders desenha tudo. A maioria dos objetos tem iluminação Lambert por pixel, o deus da tela de vitória é iluminado por vértice, e a arma de sucção usa brilho Blinn-Phong com mapas próprios de cor, normal e rugosidade. O céu é um cubemap, e as sombras são cada modelo achatado no chão.
- Música, efeitos sonoros e a história narrada tocam com miniaudio, e o som dos pulos fica mais alto quanto mais perto está o slime.

## Enredo

<details class="spoiler">
<summary>Contém spoilers. Clique para ver o enredo</summary>

Você acorda numa ilha cheia de slimes sem lembrar como chegou ali, só com a sensação de que precisa levá-los até a criatura gigante parecida com um pássaro no meio dela. A história volta em quatro partes narradas. A primeira toca quando o jogo começa, e as duas seguintes vêm com os dois primeiros níveis de Progresso da história. Você lembra que ali é a Ilha dos Slimes, no Pacífico, e que um Ivanholian, uma criatura de Ivanholand, uma civilização de outra galáxia, pediu que você juntasse os slimes, porque o planeta dele usa slimes como combustível e a Terra será destruída se você falhar. O terceiro nível mostra o final, em que o Ivanholian agradece, diz que o povo dele vai deixar a Terra em paz e dá a você o poder de viajar entre os céus e a Terra.

</details>
