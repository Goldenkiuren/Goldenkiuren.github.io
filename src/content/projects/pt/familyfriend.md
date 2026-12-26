---
title: FamilyFriend
subtitle: Censura de falas tóxicas em áudio, offline, com clonagem de voz
summary: Censura falas tóxicas em áudio, totalmente offline, com um bipe, uma palavra mais leve ou uma reescrita por LLM dita de novo com a voz clonada de quem falou.
category: ai
year: '2026'
tags: [Python, Reconhecimento de fala, Clonagem de voz, Whisper, Qwen2.5, unbiased-toxic-roberta, F5-TTS]
repo: https://github.com/Goldenkiuren/FamilyFriend
image: /images/familyfriend.jpg
imageAlt: A interface do FamilyFriend com um áudio censurado de três jeitos, cada um com sua forma de onda e transcrição censurada
order: 2
---

## A ideia

Dá para censurar uma gravação sem ouvir tudo de novo e editar cada palavra manualmente? O FamilyFriend recebe um arquivo de áudio ou uma gravação do microfone e censura as partes tóxicas de três jeitos, de um simples bipe até reescrever um trecho de ódio e dizê-lo de novo com a voz de quem falou. Funciona com falas em inglês, e tudo roda offline na sua máquina com uma GPU NVIDIA.

| Modo | O que faz | Motor |
|---|---|---|
| Bipe | Coloca um bipe sobre cada palavrão, começando e terminando junto com a palavra | Dicionário e DSP |
| Sinônimo clonado | Troca cada palavrão por um mais leve e diz a frase de novo com a voz de quem falou | Dicionário e F5-TTS |
| Reescrita contextual | Encontra frases de ódio ou ofensivas, reescreve sem o ódio e diz de novo com a voz de quem falou | unbiased-toxic-roberta, Qwen 2.5 e F5-TTS |

## O app

Uma interface web local, em português ou inglês. Você arrasta um arquivo de áudio ou grava pelo microfone, escolhe qualquer combinação dos três modos e aperta Censurar. Cada modo tem um cartão com player, uma forma de onda com as edições marcadas, um download e a transcrição censurada.

<figure class="demo">
<video autoplay muted loop playsinline preload="metadata" width="960" height="600" poster="../../../video/familyfriend-demo.jpg" aria-label="Um áudio arrastado para a interface do FamilyFriend, duas palavras adicionadas à lista, o áudio censurado de três jeitos, duas edições corrigidas com cliques e a interface trocada para português">
<source src="../../../video/familyfriend-demo.mp4" type="video/mp4" />
</video>
<figcaption>Uma sessão real com os modelos de verdade. A espera dos modelos está acelerada 3× e o resto 1,25×, e o áudio é um desabafo inventado na voz de exemplo do F5-TTS.</figcaption>
</figure>

- **Suas palavras.** Acrescente palavras que faltam no dicionário, escolha o que o sinônimo clonado diz no lugar ou marque palavras que nunca devem ser censuradas.
- **Corrigir clicando.** Clique numa palavra da transcrição para censurar ou restaurar, ou clique numa reescrita para trazer de volta o que foi dito. Aplicar as correções costuma levar poucos segundos, já que a transcrição e a análise são reaproveitadas.
- **Todos os arquivos.** Um zip com o original, cada versão censurada e uma transcrição por modo.

## Um exemplo

Um desabafo curto sobre um roteador de Wi-Fi que vive caindo, censurado por cada modo. São resultados reais.

<div class="audio-example">
<div class="audio-item">
<p class="chat-label">Bipe</p>
<audio controls preload="none" src="../../../audio/familyfriend-beep.mp3"></audio>
<p class="audio-note">Os palavrões levam bipe. "Useless idiot" continua, já que "idiot" não está no dicionário embutido.</p>
</div>
<div class="audio-item">
<p class="chat-label">Sinônimo clonado</p>
<audio controls preload="none" src="../../../audio/familyfriend-clone.mp3"></audio>
<p class="audio-note">Os palavrões viram "darn" e "lousy", ditos com a mesma voz.</p>
</div>
<div class="audio-item">
<p class="chat-label">Reescrita contextual</p>
<audio controls preload="none" src="../../../audio/familyfriend-rewrite.mp3"></audio>
<p class="audio-note">O desabafo vira um comentário calmo de que o Wi-Fi vive caindo mas o roteador é confiável, e o insulto vira elogio ao técnico.</p>
</div>
</div>

## Como funciona

1. **Transcrição.** O faster-whisper `large-v3` gera marcações de tempo por palavra. O Whisper recebe uma cópia em 16 kHz enquanto toda a edição acontece na taxa de amostragem original da gravação, então a saída mantém a qualidade. O Whisper também confere o idioma e mostra um aviso quando a fala não parece ser em inglês.
2. **Detecção.** O bipe e o sinônimo clonado usam um dicionário de palavrões que você pode ampliar com as suas palavras. A reescrita foi feita para discurso de ódio, que nem sempre tem palavrão, então em vez de uma lista de palavras ela avalia o texto em sete rótulos, como ataques à identidade, insultos e ameaças, com o `unbiased-toxic-roberta`, um modelo RoBERTa que a Unitary ajustou para pontuar comentários tóxicos, e cada rótulo tem seu controle de sensibilidade.
3. **Edição.** Só os trechos tóxicos são alterados. Os cortes são feitos onde a fala faz uma pausa, a fala nova tem o volume igualado ao que substitui, e tudo é emendado com crossfades de potência constante para que o áudio em volta fique intacto.
4. **Correções.** As correções feitas clicando na transcrição voltam direto para a etapa de edição, então só o áudio que mudou é gerado de novo.

Na reescrita, as palavras são agrupadas em frases nas pausas, e cada frase é avaliada inteira e em janelas sobrepostas de cerca de dez palavras, para que um trecho curto de ódio não se dilua numa frase longa. Frases tóxicas vizinhas viram um único trecho, e o Qwen2.5-3B o reescreve usando as frases em volta como contexto. A reescrita passa de novo pelo dicionário e pelo modelo de toxicidade e é refeita se ainda estiver tóxica. Depois o F5-TTS clona a voz a partir de cerca de seis segundos do próprio trecho. Os modelos se revezam na GPU e esperam na memória do sistema, então a reescrita cabe em cerca de 11 GB de memória da GPU.

## Resultados

No áudio de 29 segundos do vídeo acima, o bipe cobriu 5 palavras, o sinônimo clonado trocou 5 palavras e a reescrita substituiu um trecho.

| Execução | Tempo |
|---|---|
| Primeira execução depois de iniciar o servidor, três modos | 22 a 26 s |
| O mesmo, com os pesos dos modelos carregados do disco pela primeira vez | 70 s |
| Gerar de novo depois de uma correção, só bipe | menos de 0,1 s |
| Gerar de novo depois de uma correção, bipe e sinônimo clonado | 4,3 s |

A reescrita trabalha com frases inteiras, então um palavrão leve ao lado de um insulto é reescrito junto, e na demonstração quatro das seis frases do áudio viraram um único trecho animado. O bipe e o sinônimo clonado são os modos mais previsíveis. Um conjunto de 38 testes cobre a lista de palavras, as funções da transcrição, as emendas de áudio e a API da interface com modelos falsos, sem GPU.
