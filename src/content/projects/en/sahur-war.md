---
title: Sahur War
subtitle: A 2D arena platformer in GameMaker with forty characters from the Italian brainrot meme
summary: Grab gems while skeletons, bats and reapers pour out of portals. Every gem turns you into a different character with its own attack.
category: game
year: '2025'
team: [Augusto Mattei Grohmann, '@jGp34']
tags: [Arena platformer, Score attack, Meme, GameMaker, GML]
repo: https://github.com/Goldenkiuren/Sahur-War
image: /images/games/sahur-war.jpg
imageAlt: A missile flies at the skeletons while bats circle and a reaper walks the top platform
order: 2
---
## The game

A 2D arena platformer starring forty characters from the Italian brainrot meme. Enemies pour out of portals while you hunt for gems on one of nine maps. Every gem is a point and turns you into a different random character with its own attack, from Tung Tung Tung Sahur's bat to Bombardiro Crocodilo's bombs. Touch an enemy or fall in the lava and the run is over.

<figure class="demo yt">
<a class="yt-play" href="https://youtu.be/pNkH60NKPYo" data-yt="pNkH60NKPYo" data-title="Gameplay demo of Sahur War" target="_blank" rel="noopener">
<img src="../../../video/sahur-war-gameplay.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async" />
<span class="yt-button" aria-hidden="true"></span>
<span class="sr-only">Play the gameplay demo of Sahur War</span>
</a>
<figcaption>Gameplay demo. It plays here, from YouTube.</figcaption>
</figure>

| You see | It is |
|---|---|
| Gem | A point. It changes you into a random different character, and a new gem appears somewhere else |
| Skeleton | Walks along the platforms and turns around at walls |
| Bat | Flies around the map, bouncing off walls |
| Reaper | Bigger than a skeleton, and walks the platforms the same way at half the speed |
| Portal | Where enemies come from. Green ones send any kind, red ones only walkers, blue ones only bats, and they speed up from one enemy every 4 seconds to one a second |
| Lava | Kills you. It kills enemies too, but each one comes back enraged, red and twice as fast |

Each character attacks its own way, with its own cooldown. There are bombs, coconut orbitals, a dash, a beam that runs to the nearest wall, a bullet that teleports you to whatever it hits and much more. Most attacks destroy enemies, but some stun, freeze, poison or slow them, make them dance in place or charm them so they turn on each other. Your best score is shared by every map and kept between sessions.

The game is in English, and the menu switches it to Portuguese.

## How it works

The game is built from GameMaker objects. Every character is a child of one player object, which handles walking, jumping and gravity, and each child adds its own cooldown and calls its attack. Each attack is an object of its own that moves, collides and cleans up after itself. Enemies work the same way, with all the status effects in their parent object and each kind filling in its own movement.

Changing character creates the new one where the old one stood, copies its facing and pushes it out of any wall it lands in, then destroys the old one. Adding a character takes three steps, a new child object, a new attack function and an entry in the list of characters.
