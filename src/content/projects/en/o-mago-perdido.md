---
title: O Mago Perdido
subtitle: A top-down puzzle game in C about pushing boxes onto buttons
summary: A wizard finds his way out through eleven rooms by pushing boxes onto buttons, jumping through portals and melting ice with fire.
category: game
year: '2023'
team: [Augusto Mattei Grohmann, '@Gigio2077', '@jGp34']
tags: [Puzzle, Sokoban-like, Top-down, C, raylib]
repo: https://github.com/Goldenkiuren/O-Mago-Perdido
image: /images/games/o-mago-perdido.jpg
imageAlt: Room 8, with boxes, buttons, ice, a fire chest and a pair of portals
order: 5
---
## The game

A wizard finds his way out through eleven rooms. Each room opens when every button on its floor has a box pushed onto it, and the later rooms add new pieces to think around.

<figure class="demo yt">
<a class="yt-play" href="https://youtu.be/UiG3-ntXdLM" data-yt="UiG3-ntXdLM" data-title="Gameplay demo of O Mago Perdido" target="_blank" rel="noopener">
<img src="../../../video/o-mago-perdido-gameplay.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async" />
<span class="yt-button" aria-hidden="true"></span>
<span class="sr-only">Play the gameplay demo of O Mago Perdido</span>
</a>
<figcaption>Gameplay demo. It plays here, from YouTube.</figcaption>
</figure>

| You see | It is |
|---|---|
| Box | Pushed one tile at a time, and it won't move if a wall, ice or another box is behind it |
| Button | A mark on the floor. Cover every button with a box and you go on to the next room |
| Portal | Comes in pairs of the same color. Stand on one to jump to its twin, unless something is on either one |
| Ice cube | Solid, until you melt it |
| Fire chest | Gives you fire for the rest of the room, to breathe forward and melt the ice in front of you |

Pushing a box off a button frees that button again, and you can restart a room whenever you get stuck. Finishing the eleventh room plays the ending and unlocks the God Skin (Caneta Azul), a second look for the wizard with its own music, which stays unlocked between sessions.

The game is in Portuguese, and the settings menu switches it to English.

## How it works

The game is split into three C files built on raylib. One only opens the main menu, one holds the menus, the controls screen and the skins, and one holds the rooms, from loading and drawing them to pushing boxes, teleporting, melting ice and the cutscenes. It draws a 1600×896 picture, a grid of 50×28 tiles of 32 pixels, and scales it to fit any window size.

Rooms are text files with that grid drawn in characters, with separate characters for grass and stone floors, water outside the walls, boxes, buttons, ice, the fire chest, four portal pairs and each kind of wall piece. The game opens the next file each time a room is cleared and plays the ending when there is none, so adding a file adds a room.

## Plot

<details class="spoiler">
<summary>Spoilers ahead. Click to show the plot</summary>

In the intro, a sorceress tells the young wizard that the spirit of an ancient god is imprisoned at the end of many labyrinths and wishes him luck. When he clears the last room, the god appears as an old wizard on a throne, thanks him for his freedom, calls him a true wizard and, above all, a genius, and offers him part of his power as thanks, which is the God Skin (Caneta Azul) waiting in the skins menu.

</details>
