---
title: HTQRCodeGen
subtitle: Uma imagem dentro de um QR code que ainda funciona
summary: Coloca uma imagem dentro de um QR code que ainda funciona, e confere se o código é lido mesmo.
category: other
year: '2024'
team: ['@Tiago-Vier-Preto', Augusto Mattei Grohmann]
tags: [Códigos QR, Python, segno, zxing-cpp, NumPy, Pillow, CustomTkinter]
repo: https://github.com/Goldenkiuren/HTQRCodeGen
image: /images/htqrcodegen.jpg
imageAlt: Uma foto de uma astronauta ao lado dos seus QR codes em preto e branco e colorido
order: 1
---

## A ideia

Dá para um QR code mostrar uma imagem e ainda funcionar? O HTQRCodeGen transforma cada módulo do código num bloco de 3 × 3. O pixel do centro guarda a informação, os oito em volta mostram a imagem, e os padrões de localização e de temporização são desenhados inteiros para que os leitores ainda encontrem o código. De longe parece uma impressão em meio-tom, e de perto os dados continuam lá.

Meu amigo [Tiago-Vier-Preto](https://github.com/Tiago-Vier-Preto) fez a primeira versão, que já tinha os blocos 3 × 3 em meio-tom, o dithering, o modo colorido e a janela de desktop. Eu continuei em cima do código dele e acrescentei o preenchimento que combina com a imagem, os pontos coloridos ajustados para a câmera, o teste de leitura, a prévia ao vivo em dois idiomas e a suíte de testes.

## O app

<figure class="demo">
<video autoplay muted loop playsinline preload="metadata" width="760" height="540" poster="../../../video/htqrcodegen-demo.jpg" aria-label="Uma foto e uma URL viram um QR code em preto e branco, o brilho é ajustado, ele passa para colorido, os pontos ficam fracos demais e o teste fica vermelho, depois a janela troca para português e uma segunda foto ganha um código com correção de erros baixa">
<source src="../../../video/htqrcodegen-demo.mp4" type="video/mp4" />
</video>
<figcaption>Uma sessão real com o app, capturada quadro a quadro. Fotos da NASA (domínio público) e de Rachel Michetti / Pikolo Espresso Bar (CC0).</figcaption>
</figure>

Uma janela de desktop em português ou inglês. Você escolhe uma imagem e digita o texto ou a URL, e a prévia se atualiza a cada mudança.

- **O teste.** Embaixo da prévia aparece "Lê bem", "Lê, mas é sensível a desfoque", "Só lê quando está nítido" ou "Não lê", com quanto desfoque o código aguenta.
- **Os controles.** Nível de correção de erros, detalhe da imagem, colorido ou preto e branco, uma margem branca para fundos escuros, brilho para o preto e branco e força dos pontos para o colorido, que troca pontos mais suaves por robustez.
- **Pelo Python.** A mesma coisa funciona com uma chamada a `generate`, com opções para o método de dithering e para manter o preenchimento padrão.

## Um exemplo

Os dois códigos de cada linha guardam a URL do repositório. Aponte o celular para eles.

![O logo do LinkedIn e uma foto de uma xícara de café, cada um ao lado dos seus QR codes em preto e branco e colorido](../images/htqrcodegen-linkedin-coffee-pt.png)

## Como funciona

1. **Módulos em meio-tom.** Os blocos 3 × 3, com imagens não quadradas recortadas em vez de esticadas e logos transparentes sobre branco. A versão 6 (41 × 41 módulos) é a menor usada, então a imagem mantém os detalhes.
2. **Preenchimento que combina com a imagem.** Depois que a mensagem acaba, o QR code é completado com um preenchimento que os leitores ignoram. Cada módulo do código pronto é uma combinação XOR dos bits da mensagem, então dá para resolver o preenchimento, por eliminação gaussiana em GF(2), para que os módulos escolhidos batam com a imagem. As áreas uniformes da imagem, onde um ponto errado aparece mais, são resolvidas primeiro. É a ideia dos QArt codes de Russ Cox, mas só o preenchimento muda, então a leitura devolve exatamente o que foi digitado.
3. **Pontos coloridos.** Cada ponto de dado mantém a cor da imagem e é escurecido ou clareado só o bastante para uma câmera um pouco desfocada ler. Onde a imagem já bate, o ponto quase não muda.
4. **Teste de leitura.** Cada prévia é decodificada com o zxing-cpp e depois desfocada aos poucos até falhar, o que mostra quanto desfoque o código aguenta.

## Resultados

Medido em 11 imagens (6 fotos e 5 logos) no nível de correção H, com códigos de 492 px de largura. Cada código é decodificado com o zxing-cpp e depois desfocado aos poucos, após redimensionamento e compressão JPEG, até não ser mais lido.

| | Preto e branco | Colorido |
|---|---|---|
| Códigos lidos | 11/11 | 11/11 |
| Desfoque aguentado | 1,45 px | 1,55 px, ou 1,91 px com força 40 |

Resolver o preenchimento reduz a parte dos pontos de dado que não batem com a imagem de 49% para 42% no nível H, e para 32% no M e 26% no L. Os pontos coloridos padrão mudam as cores da imagem cerca de um terço menos que pontos comuns, o que custa um pouco de tolerância ao desfoque, e o controle de força dos pontos troca a aparência mais suave de volta por robustez. Todos os 56 testes de gerar e ler de volta, de dígitos a emoji em quatro níveis nos dois modos, devolvem exatamente o que foi codificado, e danos aleatórios quebram os códigos no mesmo ponto que os códigos padrão.

Duas outras ferramentas foram testadas nas mesmas imagens. Os códigos do pyqart são lidos como a URL com dígitos acrescentados depois de um `#`, então nenhum dos 11 sai exato. O amzqr sai exato e aguenta um pouco mais de desfoque, mas não adapta o código à imagem. Uma suíte de 42 testes cobre o gerador, o cálculo do preenchimento, o teste de leitura e as traduções.

Tudo é medido com um único leitor e desfoque simulado, e câmeras de celular ainda enfrentam inclinação, reflexo e luz desigual, então vale ler o código com um celular antes de imprimir.
