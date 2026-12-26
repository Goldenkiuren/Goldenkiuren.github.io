---
title: Creature Rancher
subtitle: A first-person 3D game in C++ and OpenGL about catching slimes
summary: Catch slimes with a vacuum gun, trade them for upgrades and hear the story to the end. A 3D game inspired by Slime Rancher.
category: game
year: '2024'
team: [Augusto Mattei Grohmann, '@Tiago-Vier-Preto']
tags: [First-person 3D, Creature collecting, C++, OpenGL, GLSL, GLFW, GLM, miniaudio]
repo: https://github.com/Goldenkiuren/CreatureRancher
image: /images/games/creature-rancher.jpg
imageAlt: Slimes of every type in front of the store creature, with the vacuum gun on the right
order: 3
---

## The game

The island is a 3×3 grid of biomes inside a force field. The store creature lives in the middle one, and each of the other eight has its own kind of slime, Anemo, Cryo, Dendro, Plasma, Fire, Geo, Electro and Water, which differ in how high and how often they hop. The game starts with 100 slimes, and a new one appears every 10 seconds.

<figure class="demo yt">
<a class="yt-play" href="https://youtu.be/5oMQtSEBoKs" data-yt="5oMQtSEBoKs" data-title="Gameplay demo of Creature Rancher" target="_blank" rel="noopener">
<img src="../../../video/creature-rancher-gameplay.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async" />
<span class="yt-button" aria-hidden="true"></span>
<span class="sr-only">Play the gameplay demo of Creature Rancher</span>
</a>
<figcaption>Gameplay demo. It plays here, from YouTube.</figcaption>
</figure>

Hold the right mouse button and the slimes in front of you spiral into the gun. Your inventory holds 4 at first, and catching one while it is full kills it. Walk into the store creature to hand over what you carry and open the shop, where each upgrade has three levels and is paid for with particular kinds of slime.

| Upgrade | Each level |
|---|---|
| Movement speed | +1 speed |
| Stamina | +3 seconds of sprint, and it refills faster |
| Slime spawn rate | A new slime 2 seconds sooner |
| Inventory | +1 slot |
| Progress lore | The next part of the story |

## How it works

- Slimes hop in a random direction, turn smoothly towards it and fall back with gravity, all scaled by the frame time. The eight kinds share one base class and set their own hop height, gravity and hop chance.
- A slime inside the gun's cone moves along a spiral-shaped cubic Bézier curve, with a little random wobble so it looks pulled in.
- Bounding boxes find what might be touching, then sphere, plane and cylinder tests decide, so slimes nudge you aside and the force field and the store creature stop you.
- One pair of shaders draws everything. Most objects get Lambert lighting per pixel, the god on the win screen is lit per vertex, and the vacuum gun uses Blinn-Phong highlights with its own color, normal and roughness maps. The sky is a cubemap, and shadows are each model flattened onto the ground.
- Music, sound effects and the spoken story play with miniaudio, and slime hops get louder the closer the slime is.

## Plot

<details class="spoiler">
<summary>Spoilers ahead. Click to show the plot</summary>

You wake up on an island full of slimes with no memory of how you got there, only a feeling that you should bring them to the giant bird creature in the middle. The story comes back in four spoken parts. The first plays when the game starts, and the next two come with the first two levels of Progress lore. You remember that this is Slime Island in the Pacific, and that an Ivanholian, a creature from Ivanholand, a civilization in another galaxy, asked you to gather the slimes, because its planet runs on them as fuel and Earth will be destroyed if you fail. The third level plays the ending, where the Ivanholian thanks you, says its people will leave Earth in peace and gives you the power to travel between the heavens and Earth.

</details>
