# Portfolio

My personal site, in English (`/en/`) and Portuguese (`/pt/`), built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:4321. The page reloads when you save a file.

`npm run build` writes the finished site to `dist/`, and `npm run preview` serves that build.

## Where things are

| What | File |
| --- | --- |
| Name, links and the visit counter (GoatCounter, cookie-free) | `src/data/profile.ts` |
| Menu, buttons, section titles and other short texts | `src/i18n/ui.ts` |
| Projects (one file per project and language) | `src/content/projects/en/*.md` and `src/content/projects/pt/*.md` |
| Project screenshots, gameplay posters and demo videos | `public/images/` and `public/video/` |
| Home page | `src/pages/[lang]/index.astro` |
| Project page | `src/pages/[lang]/projects/[slug].astro` |
| Project cards | `src/components/ProjectCard.astro` |
| Hero (sky, sea, fish, grass) | `src/components/Hero.astro`, with its pieces in `src/components/aero/` |
| Link preview images (made at build time from each project's screenshot) | `src/pages/og/[lang]/[slug].png.ts` |
| Colors and fonts | `src/styles/global.css` |
| Sitemap for search engines (made at build time) and the robots file | `astro.config.mjs` and `public/robots.txt` |

### Adding or editing a project

Create the same file name in both `en/` and `pt/`, for example `src/content/projects/en/my-game.md` and `src/content/projects/pt/my-game.md`. The file name becomes the address, `/en/projects/my-game/`.

```markdown
---
title: My Game
subtitle: One line under the title
summary: Two sentences shown on the card.
category: game          # ai, research, game or other
year: '2025'
context: Bachelor's thesis, UFRGS   # optional, shown on the page
team: [Augusto Mattei Grohmann, Someone Else]   # optional
tags: [Godot, GDScript]   # the card shows the first 5
repo: https://github.com/Goldenkiuren/my-game   # optional
demo: https://goldenkiuren.itch.io/my-game      # optional, shows a "Try it" button
image: /images/games/my-game.jpg   # required screenshot in public/, a JPEG, also used for the link preview
imageAlt: Screenshot of the first level
imageFull: /images/games/my-game-large.jpg   # optional larger version shown when the image is opened
order: 4                # position inside its section
placeholder: false      # true shows a "Coming soon" card with no page
---

## A heading

The page text, in Markdown.
```

Every section shows its projects as equal cards, in the order set by `order`. AI projects and games go newest first. Images inside a page's text go in `src/content/projects/images/` and are linked from the Markdown with a relative path, like `![alt](../images/photo.jpg)`, so Astro optimizes them and adds the base path.

### Videos and spoilers

A gameplay video from YouTube, shown as its thumbnail until it is clicked. Save the thumbnail as `public/video/my-game-gameplay.jpg`.

```html
<figure class="demo yt">
<a class="yt-play" href="https://youtu.be/VIDEO_ID" data-yt="VIDEO_ID" data-title="Gameplay demo of My Game" target="_blank" rel="noopener">
<img src="../../../video/my-game-gameplay.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async" />
<span class="yt-button" aria-hidden="true"></span>
<span class="sr-only">Play the gameplay demo of My Game</span>
</a>
<figcaption>Gameplay demo. It plays here, from YouTube.</figcaption>
</figure>
```

A short screen recording that plays on its own, kept in `public/video/`.

```html
<figure class="demo">
<video autoplay muted loop playsinline preload="metadata" width="960" height="600" poster="../../../video/my-app-demo.jpg" aria-label="What happens in the video">
<source src="../../../video/my-app-demo.mp4" type="video/mp4" />
</video>
<figcaption>What the video shows.</figcaption>
</figure>
```

A plot hidden until it is clicked. Leave a blank line after `<summary>` and before `</details>` so the text inside is read as Markdown.

```html
<details class="spoiler">
<summary>Spoilers ahead. Click to show the plot</summary>

The plot, in Markdown.

</details>
```

## Deploy to GitHub Pages

1. Create a new **public** repository on GitHub.
   - Named `Goldenkiuren.github.io`, the site will be at `https://goldenkiuren.github.io/`.
   - Named anything else (for example `portfolio`), it will be at `https://goldenkiuren.github.io/portfolio/`.

   Both work without changing any file. The workflow picks the right address.

2. Push this folder to it (change the URL in the `git remote` line if you picked another name).

   ```bash
   cd ~/Desktop/portfolio
   git init -b main
   git add .
   git commit -m "First version of the portfolio"
   git remote add origin https://github.com/Goldenkiuren/Goldenkiuren.github.io.git
   git push -u origin main
   ```

3. On GitHub, open the repository's **Settings → Pages** and set **Source** to **GitHub Actions**.

4. Open the **Actions** tab. The "Deploy to GitHub Pages" run takes about a minute. When it turns green, the site is live. If the first run failed because Pages was not enabled yet, click **Re-run all jobs**.

After that, every `git push` to `main` publishes the site again.

### Links for LinkedIn

- English profile (Featured, Contact info): `https://goldenkiuren.github.io/en/`
- Portuguese profile: `https://goldenkiuren.github.io/pt/`
- One project: `https://goldenkiuren.github.io/en/projects/tcc/` (or `/pt/projects/tcc/`)

The bare address `https://goldenkiuren.github.io/` sends visitors to Portuguese if their browser is in Portuguese, and to English otherwise. The language button remembers their choice.
