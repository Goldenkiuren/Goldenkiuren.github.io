---
title: Portfolio Builder
subtitle: A browser studio that builds and exports a themed static portfolio for GitHub Pages
summary: Build a static portfolio in your browser with 40 animated themes, 20 languages, inline preview editing, and one-click GitHub Pages ZIP export.
category: other
year: '2026'
tags: [Astro, TypeScript, Satori, GitHub Pages, i18n, RTL]
repo: https://github.com/Goldenkiuren/portfolio-builder
demo: https://goldenkiuren.github.io/portfolio-builder/
image: /images/portfolio-builder.jpg
imageAlt: The Portfolio Builder studio searching for Studio Ghibli in the sidebar while the live preview on the right shows the animated sky and coastal windmill theme
order: 1
---

## The idea

This site started as a custom Frutiger Aero portfolio in Astro. After putting it together, I wanted a way for anyone to get the same kind of fast, static GitHub Pages portfolio, with their own theme, sections, and languages, without having to edit config files or touch Astro code first.

Portfolio Builder turns that template into a browser studio. You pick a theme, edit text and images directly on the live site, and download a clean ZIP repository with all studio code stripped out, ready to push to GitHub Pages.

## The studio

<figure class="demo">
<video autoplay muted loop playsinline preload="metadata" width="960" height="574" poster="../../../video/portfolio-builder-demo.jpg" aria-label="Portfolio Builder studio in use: searching and touring animated themes including Studio Ghibli, GTA VI Vice City, Stardew Valley, Hotline Miami, Undertale, Aperture Science, Celeste, Cyberpunk, BIT.TRIP RUNNER, Ukiyo-e, Azulejo Modernism, Cordel, Sky, and Frutiger Aero; editing profile fields and avatar in the sidebar and inline on the live preview; scrolling themed sections; switching to Portuguese and right-to-left Arabic; and checking mobile layout and the GitHub Pages publish guide">
<source src="../../../video/portfolio-builder-demo.mp4" type="video/mp4" />
</video>
<figcaption>A real session with the studio, captured frame by frame, with frame times set for viewing; nothing is simulated.</figcaption>
</figure>

The studio embeds the actual Astro site inside a live iframe and syncs changes over `postMessage`, so what you see in the preview uses the exact same CSS and scene components as the exported build.

- **40 built-in themes.** Starts with Clean Minimal and Clean Dark and includes 38 animated themes, from Frutiger Aero, Studio Ghibli, Stardew Valley, Celeste, Undertale, Aperture Science, and Hotline Miami to Azulejo Modernism, Cordel, Ukiyo-e, Bauhaus, Broadsheet Press, and Retro Terminal. Each theme ships with its own brand mark, favicon, 4 section backdrops, and matching Open Graph link-preview card.
- **Direct editing.** Double-click any text on the preview to edit it inline, double-click or drop an image onto a cover or profile photo to swap it, drag your photo to recenter it, and scroll over it to zoom. Text drafts auto-save to `localStorage` with undo/redo, and uploaded images stay in `IndexedDB`.
- **20 languages and RTL.** Visitor UI labels and starter sample copy are localized across 20 languages, with right-to-left layout and mirrored scenery for Arabic (`dir="rtl"`). The studio UI itself switches between English and Portuguese.
- **Browser-side image & ZIP export.** Uploaded covers are center-cropped to 16:9 and encoded in the browser into `1280×720` JPEG, `1280w` WebP, and `640w` mobile WebP. Clicking Download ZIP packs a standalone Astro repo (including `src/data/site.json`, localized Markdown project files, images, and the GitHub Actions Pages workflow) using a zero-dependency client-side ZIP writer.

## How it works

- **One shared theme contract.** All 40 themes style the same semantic HTML strictly under `html[data-theme='<id>']`. Off-screen scenes pause automatically with an `IntersectionObserver`, and on mobile screens (`<= 700px`) expensive live backdrop blurs and decorative scene filters are disabled globally to keep scrolling smooth.
- **Build-time Open Graph cards.** At build time, Satori and `@resvg/resvg-js` render a `1200×630` PNG for every page and language, loading local Inter subsets for Latin, Cyrillic, and Vietnamese and fetching on-demand Noto Sans subsets for Arabic, Hindi, Japanese, Korean, and Chinese.
- **Portable AI skills.** The repository includes `create-theme` and `fill-portfolio` skills (following the open `SKILL.md` layout for Claude Code, Gemini CLI / Antigravity, and Codex / GPT) alongside starter templates and a `npm run check-themes` validator that verifies registration parity, strict CSS scoping, mobile SVG safety, and 20-language completeness.
