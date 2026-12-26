---
title: Doppelbot
subtitle: Fine-tuning Llama 3 with QLoRA to reply the way a person does
summary: Llama 3 8B fine-tuned on WhatsApp conversations to answer messages the way you do, with a chat app and a Big Five test to see if it picks up your personality.
category: ai
year: '2025'
tags: [Python, Llama 3, LLM fine-tuning, QLoRA, Hugging Face, PEFT, TRL, Big Five]
repo: https://github.com/Goldenkiuren/Doppelbot
image: /images/doppelbot.jpg
imageAlt: The Doppelbot chat window in demo mode, with personas in the sidebar and a conversation in Portuguese
order: 4
---

## The idea

Can a language model learn to answer messages the way a specific person does, with the same length, slang and sense of humor? Doppelbot fine-tunes Llama 3 8B Instruct on someone's WhatsApp conversations and then tests whether it also picks up their personality.

## The app

You talk to your Doppelbot in a WhatsApp-style pixel chat window in the browser, in Portuguese or English. Each relationship, like friend or romantic interest, is a persona in the sidebar. Switching between trained models takes seconds, since only the LoRA adapters change, the small set of extra weights each training adds. The app can also train a new model with a live loss curve and file new chat exports into categories. It only runs on your own machine.

<figure class="demo">
<video autoplay muted loop playsinline preload="metadata" width="960" height="600" poster="../../../video/doppelbot-demo.jpg" aria-label="The Doppelbot chat window in use, switching the language, chatting as a friend, an unread reply in another chat, training a new model with its loss curve, switching to it, and conversation mode">
<source src="../../../video/doppelbot-demo.mp4" type="video/mp4" />
</video>
<figcaption>Demo mode, with canned replies, made-up chats and a simulated training run, sped up 3×. No model or GPU is involved.</figcaption>
</figure>

## An example

The same message sent to two models, in reply mode. These are real outputs.

<div class="chat-example">
<div class="chat-msg">
<p class="chat-label">Message</p>
<p class="bubble bubble--in">viu que o show foi cancelado?<span class="tr">did you see the show got cancelled?</span></p>
</div>
<div class="chat-replies">
<div class="chat-col">
<p class="chat-label">Base Llama 3 with the persona prompt</p>
<p class="bubble bubble--base">Ahhh! Sim, eu vi! Eu estava esperando para ver a próxima temporada desse show, mas parece que foi cortado pela rede... É sempre triste quando isso acontece. Mas vamos falar sobre algo melhor - você tem alguma sugestão de novo show ou série que devemos assistir?!<span class="tr">Ahhh! Yes, I saw it! I was waiting to see the next season of that show, but it looks like the network cut it... It's always sad when that happens. But let's talk about something better - do you have any suggestions for a new show or series we should watch?!</span></p>
</div>
<div class="chat-col">
<p class="chat-label">Doppelbot trained on one friend's chat</p>
<p class="bubble bubble--bot">Sim<span class="tr">Yeah</span></p>
<p class="bubble bubble--bot">Não sei pq mas parece ser verdade<span class="tr">Dunno why but it seems to be true</span></p>
</div>
</div>
</div>

The Doppelbot answers in two short messages, while the base Llama 3 writes a paragraph and changes the subject.

## How it works

1. **Anonymize.** Sender names become labels, and chats are kept in folders by relationship. The folder name, like friend or romantic interest, goes into the prompt as who the model is talking to, so it can learn to answer each kind of person differently. Each persona in the app is one of these folders.
2. **Build pairs.** Consecutive messages from one person are merged into a turn, and each contact turn followed by one of yours becomes a training pair. Slow replies, very long inputs, media, stickers, links and emoji are filtered out.
3. **Chat format.** Each pair becomes a Llama 3 conversation with a persona system prompt, the contact's message and your reply.
4. **Fine-tune.** QLoRA keeps a compressed copy of the model fixed and trains only a small set of extra weights, which is what lets an 8B model train on one consumer GPU. Here they cover all attention and MLP projections (rank 64, alpha 128), trained for one epoch with the loss only on the reply. It fits in 16 GB of GPU memory, and one epoch over 32,938 pairs from 103 chats took about 6 hours.

Besides replying to one message at a time, a second mode learns how a two-person conversation continues from the last three turns.

## Evaluation

- **Style.** On held-out pairs, the bot's reply is compared with the real one by length, lines per reply, lexical richness and semantic similarity with MiniLM embeddings.
- **Personality.** The Doppelbot, plain Llama 3 and Llama 3 with the same persona prompt answer the 120 statements of the IPIP-NEO-120 Big Five test. A local Qwen2.5 judge maps each free-text answer to a score, and each model is compared with the person's own result by distance over the five traits. The judge was checked against hand scoring of 240 answers.

## Results

In the first version of the project, the Doppelbot's personality landed much closer to the author's than plain Llama 3, with a distance of 7.01 against 10.56, mostly in neuroticism and extraversion. Its replies ran about six times longer than the author's real ones.

That version had problems the current code fixes, like a training format different from the one used to prompt the model and a model that never learned to end its reply. The current code has not been retrained on the full dataset yet, so these numbers describe the first version.
