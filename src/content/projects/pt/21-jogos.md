---
title: 21 Jogos
subtitle: Um visualizador de partidas e tabuleiro jogável para os 21 jogos de um livro de jogos lógicos
summary: Reproduz partidas registradas dos 21 jogos de um livro de jogos lógicos, ou deixa você jogar com o mouse.
category: other
year: '2026'
tags: [Jogos de tabuleiro, JavaScript, SVG, Testes automatizados, Fuzzing, Web Animations API, Chrome headless]
repo: https://github.com/Goldenkiuren/visualizador-21-jogos-logicos
demo: https://www.inf.ufrgs.br/lobogames/superapp/visualizador-21-alquerque/
image: /images/21-jogos.jpg
imageFull: /images/21-jogos-2x.jpg
imageAlt: O visualizador no fim de uma partida de Alquerque, em que uma peça branca acabou de capturar três peças pretas num só turno, com as peças capturadas marcadas no tabuleiro e o lance explicado no comentário
order: 1
---

## A ideia

O [LoBoGames](https://www.inf.ufrgs.br/lobogames/) é um programa de extensão da UFRGS que leva jogos lógicos de tabuleiro a escolas e comunidades. O livro *Divirta-se com 21 Jogos Lógicos no Mesmo Tabuleiro* (vol. 2), de Renato Perez Ribas, ensina 21 jogos que usam o mesmo tabuleiro, a grade 5 × 5 do Alquerque.

O livro registra as partidas numa notação, lance a lance. Este visualizador lê essa notação e reproduz a partida no tabuleiro. Fiz o visualizador para o LoBoGames, e ele está publicado no [SuperApp](https://www.inf.ufrgs.br/lobogames/superapp/) do programa, junto com jogos e apps de outros estudantes da UFRGS.

## Como usar

- **Assistir.** Cole uma partida, ou escolha um dos exemplos, e acompanhe lance a lance. As peças deslizam, saltam, entram e saem do tabuleiro, cada lance pode ter um comentário, e a lista de lances marca regras quebradas, observações e o resultado.
- **Jogar.** Marque Play on the board e jogue uma partida com o mouse. Só os lances válidos podem ser clicados, uma linha de dica diz para que serve o próximo clique, e cada lance é escrito no registro na notação do livro.
- **Começar de qualquer posição.** Cabeçalhos no início do registro montam qualquer posição, então dá para carregar uma figura do livro e continuar jogando a partir dela.

Os jogos aparecem na ordem do livro, dos jogos de posicionamento mais simples até jogos de captura e de caça como Fanorona e Bagh Chal. Alguns jogos têm mais de uma forma de jogar, então são 29 opções ao todo. Cada uma tem sua posição inicial, suas regras na própria página, um placar com o que importa naquele jogo e uma partida de demonstração comentada. A interface da página é em inglês.

## Visualizador, não árbitro

Um lance que quebra uma regra ainda é jogado como está escrito e fica marcado, então um registro com erro de digitação continua sendo reproduzido em vez de parar. Cada jogo confere as próprias regras, como um cachorro voltando para trás em Raposa e Cachorros ou uma cabra se mexendo antes de as vinte entrarem, e o que passar por essas verificações ainda é comparado com a lista completa de lances válidos.

## Como funciona

É HTML, CSS e JavaScript puros, sem framework, sem dependências e sem etapa de build, então pode ser hospedado em qualquer servidor estático.

- Cada jogo é um módulo que o descreve duas vezes, uma como a lista de lances válidos e outra como o código que executa o que o registro disser. Testes de fuzzing jogam milhares de partidas aleatórias para garantir que as duas versões concordem.
- Depois de cada lance, o visualizador guarda o estado inteiro da partida, um tabuleiro de 25 casas e alguns números. Ir para qualquer lance é uma única consulta, e nada é reproduzido de novo.
- O tabuleiro é um SVG desenhado uma vez só, e as peças são no máximo 25 elementos movidos com a Web Animations API. Uma captura múltipla é animada salto por salto, pelo caminho real.
- As partidas de demonstração vêm do livro sempre que ele imprime uma. As outras saíram de um pequeno motor minimax que joga cada jogo contra si mesmo, e depois foram comentadas à mão.

## Testado contra o livro

São 379 testes automáticos, que rodam em cerca de 3 segundos. Um arquivo reproduz cada figura e cada partida impressa no livro, capítulo por capítulo. Outros conferem todas as formas de escrever um lance, que todo lance válido pode ser feito com cliques e nenhum outro pode, e que partidas aleatórias nunca criam nem perdem peças. Um último conjunto abre a página no Chrome headless e joga cada jogo com cliques de mouse de verdade, em três larguras de tela.

Reproduzir o livro inteiro assim revelou sete erros de impressão, como uma captura que indica a peça errada e um lance atribuído ao jogador errado. O visualizador traz as versões impressa e corrigida, e cada erro tem um teste próprio.
