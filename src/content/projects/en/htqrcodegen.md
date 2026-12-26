---
title: HTQRCodeGen
subtitle: A picture inside a QR code that still scans
summary: Puts a picture inside a QR code that still scans, and checks that it does.
category: other
year: '2024'
team: ['@Tiago-Vier-Preto', Augusto Mattei Grohmann]
tags: [QR codes, Python, segno, zxing-cpp, NumPy, Pillow, CustomTkinter]
repo: https://github.com/Goldenkiuren/HTQRCodeGen
image: /images/htqrcodegen.jpg
imageAlt: An astronaut photo next to its black-and-white and colorful QR codes
order: 1
---

## The idea

Can a QR code show a picture and still scan? HTQRCodeGen turns every module of the code into a 3 × 3 block. The center pixel carries the data, the eight around it show the picture, and the finder and timing patterns are drawn whole so scanners still find the code. From far away it reads like a halftone print, and up close the data is still there.

My friend [Tiago-Vier-Preto](https://github.com/Tiago-Vier-Preto) wrote the first version, which already had the 3 × 3 halftone blocks, the dithering, the colorful mode and the desktop window. I built on his code, adding the padding that matches the picture, the colorful dots tuned for a camera, the scan check, the live preview in two languages and the test suite.

## The app

<figure class="demo">
<video autoplay muted loop playsinline preload="metadata" width="760" height="540" poster="../../../video/htqrcodegen-demo.jpg" aria-label="A photo and a URL become a black-and-white QR code, the brightness is adjusted, it switches to colorful, the dots are made too faint and the check turns red, then the window switches to Portuguese and a second photo gets a Low error correction code">
<source src="../../../video/htqrcodegen-demo.mp4" type="video/mp4" />
</video>
<figcaption>A real session with the app, captured frame by frame. Photos from NASA (public domain) and Rachel Michetti / Pikolo Espresso Bar (CC0).</figcaption>
</figure>

A desktop window in English or Portuguese. You pick a picture and type the text or URL, and the preview updates as you change anything.

- **The check.** Under the preview it says "Scans well", "Scans, but sensitive to blur", "Scans only when sharp" or "Doesn't scan", with how much blur the code survives.
- **The controls.** Error correction level, image detail, colorful or black and white, a white margin for dark backgrounds, brightness for black and white, and dot strength for colorful, which trades softer dots for robustness.
- **From Python.** The same thing works as one `generate` call, with options for the dithering method and for keeping the standard padding.

## An example

Both codes in each row encode the repository's URL. Point a phone at them.

![The LinkedIn logo and a coffee cup photo, each next to its black-and-white and colorful QR code](../images/htqrcodegen-linkedin-coffee.png)

## How it works

1. **Halftone modules.** The 3 × 3 blocks, with non-square pictures cropped instead of stretched and transparent logos placed on white. Version 6 (41 × 41 modules) is the smallest used, so the picture keeps its detail.
2. **Padding that matches the picture.** After the message ends, a QR code is filled with padding that decoders skip. Every module of the finished code is an XOR combination of the message bits, so the padding can be solved for, by Gaussian elimination over GF(2), to make chosen modules agree with the picture. Flat areas of the picture, where a wrong dot shows most, are solved first. This is the idea behind Russ Cox's QArt codes, but only the padding changes, so the code decodes to exactly what was typed.
3. **Colorful dots.** Each data dot keeps the picture's color and is darkened or lightened just enough for a slightly blurred camera to read it. Where the picture already agrees, the dot barely changes.
4. **Scan check.** Every preview is decoded with zxing-cpp and then blurred step by step until it fails, which says how much blur the code survives.

## Results

Measured on 11 pictures (6 photos and 5 logos) at error correction level H, with codes 492 px wide. Each code is decoded with zxing-cpp and then blurred step by step, after resizing and JPEG compression, until it stops decoding.

| | Black and white | Colorful |
|---|---|---|
| Codes that decode | 11/11 | 11/11 |
| Blur survived | 1.45 px | 1.55 px, or 1.91 px at dot strength 40 |

Solving the padding cuts the share of data dots that disagree with the picture from 49% to 42% at level H, and to 32% at M and 26% at L. The default colorful dots change the picture's colors about a third less than plain dots, which costs them a little blur tolerance, and the dot strength slider trades the softer look back for robustness. All 56 round trips tried, from digits to emoji at four levels in both modes, decode to exactly what was encoded, and random damage breaks the codes at the same point as standard ones.

Two other tools were tested on the same pictures. The pyqart codes decode to the URL with digits appended after a `#`, so none of the 11 is exact. amzqr is exact and survives a little more blur, but it doesn't adapt the code to the picture. A suite of 42 tests covers the generator, the padding solver, the scan check and the translations.

Everything is measured with one decoder and simulated blur, and phone cameras add tilt, glare and uneven light, so it's worth scanning a code with a phone before printing it.
