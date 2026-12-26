---
title: Corrida da Freira
subtitle: A 2D platformer in C where a nun fights her way through eight levels
summary: A nun punches through walls, throws objects at monsters and dodges spikes to bring back the relic hidden in each of eight levels.
category: game
year: '2023'
team: [Augusto Mattei Grohmann, '@jGp34', '@crisSantosF']
tags: [2D platformer, Multiple endings, Score attack, C, raylib]
repo: https://github.com/Goldenkiuren/Corrida-da-Freira
image: /images/games/corrida-da-freira.jpg
imageAlt: The nun at the start of level 1, with coins, spikes and cracked blocks around her
order: 6
---
## The game

My first game project. A nun fights her way through eight levels to recover the relic hidden in each one. She punches through cracked blocks, throws objects at monsters, dodges red spikes and reaches the portal at the end of every level. The relics decide the ending. Bring back all eight for the good one, miss any and you see the other.

<figure class="demo yt">
<a class="yt-play" href="https://youtu.be/BB_copLFgwk" data-yt="BB_copLFgwk" data-title="Gameplay demo of Corrida da Freira" target="_blank" rel="noopener">
<img src="../../../video/corrida-da-freira-gameplay.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async" />
<span class="yt-button" aria-hidden="true"></span>
<span class="sr-only">Play the gameplay demo of Corrida da Freira</span>
</a>
<figcaption>Gameplay demo. It plays here, from YouTube.</figcaption>
</figure>

| You see | It is |
|---|---|
| Stone wall | Solid, nothing gets through |
| Cracked block | Breaks with a punch or a thrown object and leaves a coin behind |
| Red spikes | Cost a life |
| Coin | Points, and the ammunition for the super throw |
| Monster | Walks back and forth, turning at walls and ledges |
| Relic | One per level |
| Portal | Ends the level |

You start with 3 lives and get one more for every level you finish. Losing a life restarts the level and takes away what you collected in it, plus 100 points. Coins are worth 25 to 50 points, monsters 50, relics 300 and finishing a level 250.

On Hard, monsters move twice as fast, a single hit is game over and a super throw costs 20 coins instead of 10. There are three save slots, a top 10 scoreboard where you type your name, and a god mode in the settings that keeps runs off the scoreboard. Finishing with all eight relics unlocks the Celestial Nun skin.

The game is in Portuguese, and the settings switch it to English.

## How it works

The whole game is one C file built on raylib. The game runs at 60 FPS in a 1200×800 window, with a HUD bar at the top and bottom and a 60×30 grid of 20-pixel squares between them.

Each level is a text file with that grid drawn in characters, `#` for walls, `B` for breakable blocks, `X` for spikes, `C` for coins, `Z` for monsters, `J` for the nun, `H` for the relic and `P` for the portal. The game counts the level files when it starts, so adding a ninth file adds a ninth level, and the good ending then asks for nine relics.

## Plot

<details class="spoiler">
<summary>Spoilers ahead. Click to show the plot</summary>

The scenery tells the journey. The nun sets out from a cathedral, passes an old chapel and its graveyard, crosses a forest and goes down through crystal caves to a lake of lava, then climbs out past an erupting volcano, up to islands floating in the sky and finally the stairs to the gates of heaven. The relics decide how it ends. With all eight, the nun rides a rainbow unicorn up to heaven, and with any missing, the world is left in flames.

</details>
