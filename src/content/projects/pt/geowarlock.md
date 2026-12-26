---
title: GeoWarlock
subtitle: Descobrindo a cidade de uma foto de rua com Vision Transformers e DINOv2
summary: Adivinha em que cidade uma foto de rua foi tirada, comparando um ViT com o DINOv2 congelado e com fine-tuning em 286 mil imagens de 28 cidades, e aprende cidades novas a partir de uma pasta de fotos em segundos.
category: ai
year: '2025'
tags: [Python, PyTorch, Visão computacional, Vision Transformers, DINOv2, K-Means, scikit-learn, Mapillary]
repo: https://github.com/Goldenkiuren/GeoWarlock
image: /images/geowarlock.jpg
imageAlt: A interface do GeoWarlock, com quatro modelos tentando adivinhar uma foto de rua de Nairóbi e os palpites marcados num mapa-múndi em pixel art
order: 3
---

## A ideia

A partir de uma foto de rua, o GeoWarlock tenta adivinhar em qual de 28 cidades ela foi tirada, de Amsterdã e Tóquio a São Paulo e Buenos Aires. Ele se guia só pela aparência do lugar, sem ler placas ou nomes de lojas. Ele compara três Vision Transformers treinados com 286 mil imagens de rua. Um é um ViT-B/16 pré-treinado no ImageNet, e os outros dois são o DINOv2, congelado, em que só um pequeno classificador no topo aprende as cidades, e com fine-tuning, em que a rede inteira aprende. Ele também consegue aprender cidades novas a partir de uma pasta de fotos em poucos segundos.

## O app

Uma interface web local, em português ou inglês, roda os modelos lado a lado.

<figure class="demo">
<video autoplay muted loop playsinline preload="metadata" width="960" height="600" poster="../../../video/geowarlock-demo.jpg" aria-label="Três modelos adivinham uma foto de exemplo, um mapa de calor mostra onde eles olharam, duas cidades novas são ensinadas a partir de uma pasta de fotos, o modelo novo reconhece uma rua de Nairóbi que os outros erram e um lote de fotos recebe nota">
<source src="../../../video/geowarlock-demo.mp4" type="video/mp4" />
</video>
<figcaption>Uma sessão real com os modelos publicados numa GPU, sem nada simulado. As esperas estão aceleradas 3× e o resto 1,25×. Fotos do Google Street View e do Mapillary.</figcaption>
</figure>

- **Adivinhar uma foto.** Arraste ou cole uma foto e cada modelo responde com suas três cidades mais prováveis, com os primeiros palpites marcados num mapa-múndi em pixel art. Dá para marcar onde a foto foi tirada de verdade para ver quem acertou.
- **Onde ele olhou.** Um mapa de calor borra cada parte da foto por vez e mede quanto a confiança do modelo cai, o que mostra de quais partes a resposta depende.
- **Testar várias de uma vez.** Arraste uma pasta de fotos com o nome das cidades e cada modelo recebe uma nota.
- **Ensinar uma cidade.** Arraste uma pasta com fotos de cidades novas. O DINOv2 congelado aprende essas cidades em segundos, e a nota dele nas cidades que já conhecia continua a mesma.

## Um exemplo

Uma das 140 capturas do Street View do conjunto de teste, tirada em Boston.

<div class="geo-example">

![Uma esquina de Boston com prédios de tijolo vermelho, uma faixa de pedestres e a fachada da Gary Drug Co.](../images/geowarlock-boston.jpg)

<p class="geo-caption">Boston · Imagens © Google</p>

| Modelo | 1º palpite | 2º | 3º |
|---|---|---|---|
| DINOv2 congelado | **Boston 17,0% ✓** | Toronto 14,5% | Londres 12,3% |
| DINOv2 com fine-tuning | Toronto 25,7% | Copenhague 10,3% | Londres 8,7% |
| ViT-B/16 | Copenhague 46,2% | Buenos Aires 33,4% | Paris 3,5% |

</div>

Só o DINOv2 congelado acerta, por pouco à frente de Toronto. O DINOv2 com fine-tuning deixa Boston fora das três primeiras, e o ViT é o mais confiante dos três enquanto coloca a foto na Europa.

Qualquer lugar fora das 28 recebe a cidade mais parecida que o modelo conhece, até ser ensinado como cidade nova. Porto Alegre não é uma das 28, e para uma foto do Campus do Vale, da UFRGS, o DINOv2 congelado responde São Paulo.

## Como funciona

1. **Dados.** As imagens vêm do dataset Mapillary Street-Level Sequences. Imagens noturnas e capturas de painel de carro são filtradas, então os modelos aprendem com vistas de rua durante o dia. Cidades com menos de 200 imagens aproveitáveis ficam de fora, o que deixa 233 mil imagens para treino e 53 mil para validação.
2. **Sem vazamento entre os conjuntos.** As imagens do Mapillary vêm em sequências pela mesma rua, então uma divisão aleatória colocaria quase duplicatas dos dois lados e inflaria os resultados. As coordenadas de GPS de cada cidade são agrupadas com K-Means, e um grupo inteiro vira o conjunto de validação.
3. **Equilíbrio entre classes.** O número de imagens por cidade varia muito, então um amostrador com pesos deixa todas as cidades igualmente prováveis em cada lote.
4. **Modelos.** Cada modelo tem duas partes, um backbone grande e pré-treinado que transforma a foto em features e uma cabeça de classificação pequena que escolhe a cidade a partir delas. Os três usam a mesma cabeça. Congelado quer dizer que o backbone fica exatamente como foi pré-treinado e só a cabeça é treinada, enquanto o fine-tuning ajusta a rede inteira.
5. **Inferência.** Cada foto é cortada em cinco recortes, os quatro cantos e o centro, e a média das previsões dos recortes dá as três cidades mais prováveis.

| | ViT-B/16 | DINOv2 congelado | DINOv2 com fine-tuning |
|---|---|---|---|
| Backbone | ViT-B/16, ImageNet-1k | DINOv2 ViT-B/14 | DINOv2 ViT-B/14 |
| Parâmetros treinados | todos | só a cabeça | todos |
| Taxa de aprendizado | 10⁻⁴ | 10⁻³ | 5 × 10⁻⁶ no backbone, 10⁻⁴ na cabeça |

Os três usam AdamW com decaimento cosseno da taxa de aprendizado, label smoothing, precisão mista e aumento de dados com recortes aleatórios, variação de cor, rotações e espelhamento.

Para ensinar uma cidade nova, só uma saída nova por cidade é adicionada à cabeça, e tudo o que já foi treinado continua exatamente igual. As saídas novas aprendem com as suas fotos e também com 120 exemplos guardados de cada cidade original, para que elas não tomem as respostas das cidades antigas. Os exemplos ficam guardados na forma compacta do backbone, então o conjunto de treino de 57 GB não é necessário.

## Resultados

Cada modelo foi treinado por 5 épocas e testado de duas formas, numa divisão de validação dos dados de treino e em 140 capturas do Google Street View, 5 por cidade. As capturas são o teste mais difícil, porque vêm de uma fonte diferente das imagens de treino.

| Modelo | Acurácia na validação | Street View top-1 |
|---|---|---|
| ViT-B/16 | 83,5% | 45,0% |
| DINOv2 congelado | 92,6% | **73,6%** |
| DINOv2 com fine-tuning | **94,6%** | 72,9% |

- **O DINOv2 ganha com folga.** Fica cerca de 9 pontos à frente do ViT na validação e cerca de 28 pontos à frente no Street View.
- **O fine-tuning do DINOv2 não compensou.** Teve a melhor nota na validação, mas foi um pouco pior no Street View, e, quando errava, também errava o continente com mais frequência. Treinar só a cabeça saiu mais barato e generalizou melhor.
- **O DINOv2 congelado acertou as 60 capturas da Europa.** A América do Norte foi o continente mais fraco, com 83%.

Ensinar Amã e Nairóbi, duas cidades que ficaram fora do treino, com 40 fotos cada leva cerca de 3 segundos numa GPU. O modelo novo acertou 14 de 16 fotos separadas para teste, e a nota nas 28 cidades originais continua exatamente a mesma.
