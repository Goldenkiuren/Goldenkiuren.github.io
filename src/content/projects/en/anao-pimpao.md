---
title: Anão Pimpão contra o Cavaleiro que roubou o arco-íris
subtitle: Pimpão the Dwarf vs. the Knight Who Stole the Rainbow, a top-down action game in GameMaker
summary: A dwarf mines, chops wood and fights waves of monsters. When he dies, he spends it all on upgrades and allies until he can beat the Knight.
category: game
year: '2026'
team: [Augusto Mattei Grohmann, '@jGp34', Emma Beatriz (music)]
tags: [Top-down action, Roguelite, Wave survival, GameMaker, GML]
repo: https://github.com/Goldenkiuren/Anao-Pimpao-contra-o-Cavaleiro-que-roubou-o-arco-iris
image: /images/games/anao-pimpao.jpg
imageAlt: The dwarf, with the fairy and the burger beside him, faces a pack of hounds and the Knight with the stolen rainbow sword
order: 1
---
## The game

A dwarf mines, chops wood and fights off monsters to win back a stolen rainbow. Waves of monsters come every 15 seconds while you gather coal, iron, gold and wood and collect the souls of the monsters you kill. When you die, a goddess lets you spend all of it on upgrades and allies before you go back in, until you are strong enough to beat the Knight.

<figure class="demo yt">
<a class="yt-play" href="https://youtu.be/1DYIJFKEkRY" data-yt="1DYIJFKEkRY" data-title="Gameplay demo of Anão Pimpão contra o Cavaleiro que roubou o arco-íris" target="_blank" rel="noopener">
<img src="../../../video/anao-pimpao-gameplay.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async" />
<span class="yt-button" aria-hidden="true"></span>
<span class="sr-only">Play the gameplay demo of Anão Pimpão contra o Cavaleiro que roubou o arco-íris</span>
</a>
<figcaption>Gameplay demo. It plays here, from YouTube.</figcaption>
</figure>

| You see | It is |
|---|---|
| Coal, iron and gold mines | Mined by standing next to them. Each ore pays for different upgrades |
| Trees | Chopped down for wood, and they grow back a while later |
| Hounds, skeletons and golems | The waves. Skeletons and golems attack from a distance, and golems wander instead of chasing you and fire in four directions |
| Goblins, orcs and ogres | Come out of fixed spots on the map, a few at a time |
| Kobold | Runs from one mine to another and speeds up after the first hit. Hit it to knock ore loose, or it gets away |
| Genie | Shows up somewhere every minute or so for a few seconds, and grants 15% more of a random resource |
| The Knight | The boss who stole the rainbow, in wave 9, with 3000 health. He slashes when you're beside him and fires a beam when you're above or below, and after every three attacks he kneels and calls down seven rainbow blasts where you stand. At 1000 he changes form, spits out Sahurs and makes the other monsters stronger |
| Sahurs | Spat out by the Knight in his second form. Each one bursts into four shots when it dies |

Everything you gathered is saved when you die, and you wake up in the Upgrade Sanctuary. Besides your own stats, you can unlock two allies, a fairy who shoots the monsters near you and a burger who heals you. Most upgrades have a limit until you beat the Knight for the first time, which plays the ending and the credits and removes the limits. After that the Knight comes back every 10 waves, and from wave 20 on every fifth wave comes in twice.

The game is in English and Portuguese, and the pause menu switches between them.

## How it works

The game is built from GameMaker objects, with one room for each screen. A wave manager sends each wave to random spawn points, and every monster is a child of one enemy object that handles chasing, attacking, taking hits and dropping souls. Each child sets its own stats and animations, and the ones that act differently replace parts of it with code of their own. Mines and trees are children of their own parent objects.

The cutscenes and credits share one cutscene manager that rolls the images in time with the music, and the pause menu stays alive between rooms so it also works in the Sanctuary and the ending. Progress and the language are saved in separate files, so resetting the save keeps the language, and one translation function returns every text in the chosen language.

## Plot

<details class="spoiler">
<summary>Spoilers ahead. Click to show the plot</summary>

The intro shows Pimpão the Dwarf living with Fairy, Burger and the forest animals under a rainbow, until a dark Knight arrives in a storm, steals the rainbow into his sword, corners and kills Pimpão with it while monsters appear all around. The Goddess catches him in the clouds and sends him back with one task, mine ore and save the rainbow. That is the game itself. Every time Pimpão dies, the Goddess brings him back and lets him spend what he gathered on getting stronger, until he can beat the Knight. In the ending, Pimpão cuts the rainbow out of the defeated Knight, and it shoots back up to the sky, where the Goddess celebrates. The rainbow returns over the land, the Goddess grants Pimpão rainbow powers that let him upgrade further, and an ogre standing nearby bursts apart. A tree grows from the Knight's body with the Genie's magic, while the Knight himself ends up in hell among demons. The last scene shows Pimpão, Fairy, Burger, the Genie and a purified Sahur with the forest animals under the tree and the rainbow, and the Goddess watching from the clouds.

</details>
