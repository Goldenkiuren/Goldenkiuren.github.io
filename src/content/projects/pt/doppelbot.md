---
title: Doppelbot
subtitle: Fine-tuning do Llama 3 com QLoRA para responder do jeito de uma pessoa
summary: Llama 3 8B ajustado com conversas do WhatsApp para responder mensagens do seu jeito, com um app de chat e um teste Big Five para ver se ele pega a sua personalidade.
category: ai
year: '2025'
tags: [Python, Llama 3, Fine-tuning de LLMs, QLoRA, Hugging Face, PEFT, TRL, Big Five]
repo: https://github.com/Goldenkiuren/Doppelbot
image: /images/doppelbot.jpg
imageAlt: A janela de chat do Doppelbot no modo demo, com personas na barra lateral e uma conversa em português
order: 4
---

## A ideia

Um modelo de linguagem consegue aprender a responder mensagens do jeito de uma pessoa específica, com o mesmo tamanho, as mesmas gírias e o mesmo humor? O Doppelbot faz fine-tuning do Llama 3 8B Instruct com as conversas de WhatsApp de alguém e depois testa se ele também pega a personalidade da pessoa.

## O app

Você conversa com o seu Doppelbot numa janela de chat em pixel art no navegador, no estilo do WhatsApp, em português ou inglês. Cada relação, como amigo ou interesse romântico, é uma persona na barra lateral. Trocar entre modelos treinados leva segundos, porque só mudam os adaptadores LoRA, o pequeno conjunto de pesos extras que cada treino adiciona. O app também treina um modelo novo com a curva de loss ao vivo e organiza novas exportações de conversas em categorias. Ele roda só na sua máquina.

<figure class="demo">
<video autoplay muted loop playsinline preload="metadata" width="960" height="600" poster="../../../video/doppelbot-demo.jpg" aria-label="A janela de chat do Doppelbot em uso, trocando o idioma, conversando como um amigo, uma resposta não lida em outra conversa, treinando um modelo novo com sua curva de loss, trocando para ele e o modo conversa">
<source src="../../../video/doppelbot-demo.mp4" type="video/mp4" />
</video>
<figcaption>Modo demo, com respostas prontas, conversas inventadas e um treino simulado, acelerado 3×. Nenhum modelo ou GPU é usado.</figcaption>
</figure>

## Um exemplo

A mesma mensagem enviada para dois modelos, no modo de resposta. São respostas reais.

<div class="chat-example">
<div class="chat-msg">
<p class="chat-label">Mensagem</p>
<p class="bubble bubble--in">viu que o show foi cancelado?</p>
</div>
<div class="chat-replies">
<div class="chat-col">
<p class="chat-label">Llama 3 base com o prompt de persona</p>
<p class="bubble bubble--base">Ahhh! Sim, eu vi! Eu estava esperando para ver a próxima temporada desse show, mas parece que foi cortado pela rede... É sempre triste quando isso acontece. Mas vamos falar sobre algo melhor - você tem alguma sugestão de novo show ou série que devemos assistir?!</p>
</div>
<div class="chat-col">
<p class="chat-label">Doppelbot treinado em conversa com amigo</p>
<p class="bubble bubble--bot">Sim</p>
<p class="bubble bubble--bot">Não sei pq mas parece ser verdade</p>
</div>
</div>
</div>

O Doppelbot responde em duas mensagens curtas, enquanto o Llama 3 base escreve um parágrafo e muda de assunto.

## Como funciona

1. **Anonimizar.** Os nomes de quem envia viram rótulos, e as conversas ficam em pastas por tipo de relação. O nome da pasta, como amigo ou interesse romântico, entra no prompt como a pessoa com quem o modelo está falando, então ele pode aprender a responder cada tipo de pessoa de um jeito. Cada persona do app é uma dessas pastas.
2. **Montar pares.** Mensagens seguidas da mesma pessoa viram uma só fala, e cada fala do contato seguida de uma sua vira um par de treino. Respostas demoradas, mensagens muito longas, mídia, figurinhas, links e emojis são filtrados.
3. **Formato de chat.** Cada par vira uma conversa do Llama 3 com um prompt de sistema de persona, a mensagem do contato e a sua resposta.
4. **Fine-tuning.** O QLoRA mantém fixa uma cópia comprimida do modelo e treina só um pequeno conjunto de pesos extras, o que permite treinar um modelo de 8B numa única GPU de consumo. Aqui eles cobrem todas as projeções de atenção e MLP (rank 64, alpha 128), treinados por uma época com a loss só na resposta. Cabe em 16 GB de memória da GPU, e uma época com 32.938 pares de 103 conversas levou cerca de 6 horas.

Além de responder uma mensagem por vez, um segundo modo aprende como uma conversa entre duas pessoas continua a partir das últimas três falas.

## Avaliação

- **Estilo.** Em pares separados para teste, a resposta do bot é comparada com a real em tamanho, linhas por resposta, riqueza lexical e similaridade semântica com embeddings MiniLM.
- **Personalidade.** O Doppelbot, o Llama 3 puro e o Llama 3 com o mesmo prompt de persona respondem às 120 afirmações do teste Big Five IPIP-NEO-120. Um juiz local, o Qwen2.5, transforma cada resposta em texto livre numa pontuação, e cada modelo é comparado com o resultado da própria pessoa pela distância nos cinco traços. O juiz foi conferido contra a correção manual de 240 respostas.

## Resultados

Na primeira versão do projeto, a personalidade do Doppelbot ficou bem mais perto da do autor que a do Llama 3 puro, com distância de 7,01 contra 10,56, principalmente em neuroticismo e extroversão. As respostas dele ficaram cerca de seis vezes mais longas que as reais do autor.

Essa versão tinha problemas que o código atual corrige, como um formato de treino diferente do usado para conversar com o modelo e um modelo que nunca aprendeu a terminar a resposta. O código atual ainda não foi retreinado com o conjunto completo, então esses números descrevem a primeira versão.
