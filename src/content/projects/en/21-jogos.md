---
title: 21 Jogos
subtitle: A match viewer and playable board for the 21 games of a logic games book
summary: Plays back written matches of the 21 games in a logic games book, or lets you play them with the mouse.
category: other
year: '2026'
tags: [Board games, JavaScript, SVG, Automated testing, Fuzz testing, Web Animations API, Headless Chrome]
repo: https://github.com/Goldenkiuren/visualizador-21-jogos-logicos
demo: https://www.inf.ufrgs.br/lobogames/superapp/visualizador-21-alquerque/
image: /images/21-jogos.jpg
imageFull: /images/21-jogos-2x.jpg
imageAlt: The viewer at the end of an Alquerque match, where a white piece has just captured three black pieces in one turn, with the captured pieces marked on the board and the move explained in the commentary
order: 2
---

## The idea

[LoBoGames](https://www.inf.ufrgs.br/lobogames/) is a UFRGS outreach program that brings logic board games to schools and communities. The book *Divirta-se com 21 Jogos Lógicos no Mesmo Tabuleiro* (vol. 2), by Renato Perez Ribas, teaches 21 games that are all played on the same board, the 5 × 5 grid of Alquerque.

The book writes its matches down in a notation, move by move. This viewer reads that notation and plays the match back on the board. I made it for LoBoGames, and it's published in the program's [SuperApp](https://www.inf.ufrgs.br/lobogames/superapp/), next to games and apps by other UFRGS students.

## Using it

- **Watch.** Paste a match, or pick one of the examples, and step through it move by move. Pieces slide, jump, enter and leave the board, each move can carry a comment, and the move list marks broken rules, notes and the result.
- **Play.** Tick Play on the board and play a match with the mouse. Only legal moves can be clicked, a hint line says what the next click is for, and every move is written into the record in the book's notation.
- **Start anywhere.** Headers at the top of a record set up any position, so a figure from the book can be loaded and played on from there.

The games come in the order of the book, from simple placement games to capture and hunt games like Fanorona and Bagh Chal. Some games are played in more than one way, so there are 29 entries in all. Each one has its starting position, its rules shown on the page, a scoreline with what matters in that game, and a commented demo match.

## Viewer, not referee

A move that breaks a rule is still played as written and flagged, so a record with a typo keeps playing instead of stopping. Every game checks its own rules, like a dog moving backward in Raposa e Cachorros or a goat moving before all twenty are in, and anything those checks let through is still compared with the full list of legal moves.

## How it works

It's plain HTML, CSS and JavaScript, with no framework, no dependencies and no build step, so any static server can host it.

- Each game is one module that describes it twice, once as the list of legal moves and once as the code that carries out whatever a record says. Fuzz tests play thousands of random matches to keep the two in agreement.
- After every move the viewer stores the whole state of the match, a 25-cell board and a few numbers. Jumping to any move is a single lookup, and nothing is replayed.
- The board is one SVG drawn once, and the pieces are at most 25 elements moved with the Web Animations API. A multiple capture is animated leg by leg along its real path.
- Demo matches come from the book wherever it prints one. The others came from a small minimax engine that plays each game against itself, and were then commented by hand.

## Tested against the book

There are 379 automated tests, and they run in about 3 seconds. One file replays every figure and every match printed in the book, chapter by chapter. Others check every way a move can be written, that every legal move can be made by clicking and nothing else can, and that random matches never create or lose pieces. A last set opens the page in headless Chrome and plays each game with real mouse clicks at three screen widths.

Replaying the whole book this way turned up seven misprints, like a capture that names the wrong piece and a move credited to the wrong player. The viewer includes both the printed and the corrected versions, and each misprint has its own test.
