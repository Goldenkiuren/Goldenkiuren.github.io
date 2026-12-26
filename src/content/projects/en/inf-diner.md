---
title: INF Diner
subtitle: A time-management cooking game set in the restaurant of UFRGS's Instituto de Informática
summary: Run between the kitchen and the restaurant, cook the professors' orders and serve them before they give up and leave.
category: game
year: '2024'
team: [Augusto Mattei Grohmann, '@minguell', '@Angelsolist', '@acrodrigues2001']
tags: [Time management, Cooking, Java, libGDX, Object-oriented programming]
repo: https://github.com/Goldenkiuren/INF-Diner
image: /images/games/inf-diner.jpg
imageAlt: The kitchen, with a pizza ready to serve
order: 4
---
## The game

You are the cook in the restaurant of UFRGS's Instituto de Informática. Professors walk in, line up at the counter and order a dish. You run between the kitchen and the restaurant, take ingredients from their boxes, cook them, assemble the recipe on a plate and bring it out before they give up and leave. A match lasts five minutes.

<figure class="demo yt">
<a class="yt-play" href="https://youtu.be/NmGPef4j66I" data-yt="NmGPef4j66I" data-title="Gameplay demo of INF Diner" target="_blank" rel="noopener">
<img src="../../../video/inf-diner-gameplay.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async" />
<span class="yt-button" aria-hidden="true"></span>
<span class="sr-only">Play the gameplay demo of INF Diner</span>
</a>
<figcaption>Gameplay demo. It plays here, from YouTube.</figcaption>
</figure>

The kitchen has ten ingredient boxes and a counter with a plate, a stove and a trash can on each side. Ingredients stack on the plate in the order you add them, and picking up two or more turns them into a Mistura, a mix. The stove cooks a raw ingredient once. Cooking it again burns it to ashes, a Mistura that matches a recipe becomes that dish, and any other Mistura becomes Gororoba, a slop nobody orders.

| Customer | Waits | Orders | Pays |
|---|---|---|---|
| Professor | 35 s | 1 dish | 2 per ingredient |
| Rich professor | 55 s | 2 dishes, one after the other | 2 per ingredient of the first, 1 of the second, plus a tip |
| Dean | 70 s | 3 dishes | 2 per ingredient of each, plus a bigger tip |

There are eleven recipes, from Pão com Ovo to A La Minuta, and three difficulty levels that change which customers come in. The recipe book also hides a secret one, the Pizza Demoníaca, which turns the cook into a demon and makes a new customer arrive every 3 seconds instead of every 30.

The game is in Portuguese.

## How it works

It is written in Java with libGDX, which runs the render loop 60 times a second, and the main menu class decides which screen is drawn. The screen is 1920×1080, scaled to fit any window or monitor.

The kitchen class owns the restaurant, the cook and the clock, so customers keep arriving, waiting and leaving while you are in the kitchen. Each kind of customer is a subclass of an abstract customer class, with its own patience, orders and payment.
