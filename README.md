# Memory Game

A two-player memory game for the browser, built with TypeScript, SCSS and Vite.
Two players (Orange and Blue) take turns flipping cards and looking for matching pairs. A match scores a point and the player goes again. The player with the most pairs wins.

## Features

- **Two themes:** "Code vibes" and "Gaming", each with its own cards, icons, colors and fonts. The preview on the settings page changes on hover and selection.
- **Three board sizes:** 16, 24 or 36 cards.
- **Choose who starts:** Orange or Blue.
- **Live score:** The points of both players and the current player are always visible.
- **Exit popup:** The game can be left at any time and returns to the start page.
- **Game over and winner screen:** Final score, winner or draw, with animations.
- **Widescreen layout:** From 1440 px the content stays 1440 px wide and centered while the background fills the whole screen.

## How to play

1. Click **Play** on the start page.
2. Choose a theme, the starting player and the board size on the settings page. The start button stays disabled until everything is chosen (the Code theme is preselected).
3. Click **Start** and flip the cards.
4. After the last pair the game over screen and the winner screen appear. From there you can return to the start page.

## Getting started

### Just play

The game is already built. If the contents of `dist/` are uploaded to a web server (FTP), open the page in the browser and play. No installation and no Vite are needed.

### Run it locally (development)

Vite and Node.js are only needed if you want to run the project locally, change the code, or create a new build. Requires [Node.js](https://nodejs.org/).

```bash
npm install        # install dependencies (once)
npm run dev        # start the dev server (stop with Ctrl + C)
npm run build      # type-check and create the production build in dist/
npm run preview    # preview the production build locally
```

### Deploy

After every change, run `npm run build` and upload the **contents of `dist/`** (`index.html`, `assets/`, `fonts/`) to your server. Opening `dist/index.html` directly from the file system does not work, because browsers block module scripts there. Use `npm run preview` or a web server instead.

## Project structure

```
.
├── index.html              All screens (start, settings, game, result)
├── public/                 Images and fonts (served as they are)
│   ├── assets/
│   └── fonts/
├── src/
│   ├── main.ts             Entry point: navigation, settings, start and exit
│   ├── game.ts             Game logic: cards, pairs, score, result
│   ├── themes.ts           Theme data (images, texts)
│   ├── interfaces.ts       TypeScript type GameThemes
│   ├── elements.ts         Central DOM references
│   └── styles/
│       ├── style.scss      Base styles and entry point
│       ├── abstract/       Mixins (e.g. the widescreen breakpoint)
│       ├── base/           Fonts
│       └── components/     Start page, settings, themes and game screens
└──  vite.config.ts          Vite configuration (relative paths for the build)
```

## Themes

The active theme is set as an attribute on the body (`<body data-theme="code">` or `"gaming"`). All theme-specific styles live in `src/styles/components/_themes.scss` under `body[data-theme="..."]`. The data the code needs (card images, card back, winner icons, button text) is defined in `src/themes.ts`.

**Adding a new theme:**
1. Add an entry to `src/themes.ts` (type `GameThemes`, at least 18 card images).
2. Add a radio button in `index.html` and a style block in `_themes.scss`.

## Built with

- [Vite](https://vite.dev/)
- TypeScript (strict mode)
- SCSS with `@use` / `@forward`
- No framework, plain DOM scripting
