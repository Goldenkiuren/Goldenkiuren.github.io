---
title: INF Diner
subtitle: Um jogo de culinária e gerenciamento de tempo no restaurante do Instituto de Informática da UFRGS
summary: Corra entre a cozinha e o restaurante, prepare os pedidos dos professores e sirva antes que eles desistam e vão embora.
category: game
year: '2024'
team: [Augusto Mattei Grohmann, '@minguell', '@Angelsolist', '@acrodrigues2001']
tags: [Gerenciamento de tempo, Culinária, Java, libGDX, Orientação a objetos]
repo: https://github.com/Goldenkiuren/INF-Diner
image: /images/games/inf-diner.jpg
imageAlt: A cozinha, com uma pizza pronta para servir
order: 4
---
## O jogo

Você é o cozinheiro do restaurante do Instituto de Informática da UFRGS. Os professores entram, fazem fila no balcão e pedem um prato. Você corre entre a cozinha e o restaurante, pega os ingredientes nas caixas, cozinha, monta a receita no prato e leva o pedido antes que eles desistam e vão embora. Uma partida dura cinco minutos.

<figure class="demo yt">
<a class="yt-play" href="https://youtu.be/NmGPef4j66I" data-yt="NmGPef4j66I" data-title="Demo de gameplay de INF Diner" target="_blank" rel="noopener">
<img src="../../../video/inf-diner-gameplay.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async" />
<span class="yt-button" aria-hidden="true"></span>
<span class="sr-only">Assistir à demo de gameplay de INF Diner</span>
</a>
<figcaption>Demo de gameplay. O vídeo toca aqui, pelo YouTube.</figcaption>
</figure>

A cozinha tem dez caixas de ingredientes e um balcão com prato, fogão e lixeira de cada lado. Os ingredientes se empilham no prato na ordem em que você coloca, e pegar dois ou mais transforma tudo numa Mistura. O fogão cozinha um ingrediente cru uma vez. Cozinhar de novo vira cinzas, uma Mistura que bate com uma receita vira aquele prato, e qualquer outra Mistura vira Gororoba, que ninguém pede.

| Cliente | Espera | Pede | Paga |
|---|---|---|---|
| Professor | 35 s | 1 prato | 2 por ingrediente |
| Professor rico | 55 s | 2 pratos, um depois do outro | 2 por ingrediente do primeiro, 1 do segundo, mais gorjeta |
| Diretor | 70 s | 3 pratos | 2 por ingrediente de cada, mais uma gorjeta maior |

São onze receitas, do Pão com Ovo ao A La Minuta, e três níveis de dificuldade que mudam quais clientes aparecem. O livro de receitas também esconde uma secreta, a Pizza Demoníaca, que transforma o cozinheiro num demônio e faz um cliente novo chegar a cada 3 segundos em vez de 30.

O jogo é em português.

## Como funciona

É escrito em Java com libGDX, que roda o loop de desenho 60 vezes por segundo, e a classe do menu principal decide qual tela é desenhada. A tela tem 1920×1080 e se ajusta a qualquer janela ou monitor.

A classe da cozinha controla o restaurante, do cozinheiro e do relógio, então os clientes continuam chegando, esperando e indo embora enquanto você está na cozinha. Cada tipo de cliente é uma subclasse de uma classe abstrata de cliente, com paciência, pedidos e pagamento próprios.
