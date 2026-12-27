<p align="center">
  <a href="https://radio.afran.io">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/readme/banner-dark.svg">
      <img src="assets/readme/banner-light.svg" width="100%" alt="Radio Browser: live radio from all over the world, on the desktop and on your phone">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://radio.afran.io">Open the app</a> ·
  <a href="DESIGN.md">Design notes</a> ·
  <a href="https://www.radio-browser.info/">Station directory</a>
</p>

Radio Browser is a web app to find, play and keep live radio stations. It runs in the browser, installs as an app, and
takes its colours from the station you are listening to.

- [Highlights](#highlights)
- [Run it](#run-it)
- [How the code is organized](#how-the-code-is-organized)
- [Where the data comes from](#where-the-data-comes-from)

![Discover on the desktop](assets/readme/desktop.png)

## Highlights

| | |
|---|---|
| **Discover** | Search by name, country and genre, with infinite scrolling |
| **Listening** | Sound fades in and out, and a dropped station reconnects on its own |
| **Favorites** | Save, edit, import and export stations |
| **Sharing** | Every station has a link with its own preview image |
| **What's playing** | Shows the current song and its cover when the station reports it, and keeps the songs found |
| **Sleep timer** | Turns the radio off after 15, 30 or 60 minutes |
| **Your layout** | Sidebar or floating navigation, with the player at the bottom or on the side |
| **Keyboard** | Play, skip, search, save and share without the mouse; press `?` for the list |
| **Languages** | English, Portuguese, Spanish, French and German |

<p align="center">
  <img src="assets/readme/mobile.png" width="280" alt="Discover on a phone">
  &nbsp;&nbsp;
  <img src="assets/readme/now-playing.png" width="280" alt="Now playing on a phone">
</p>

## Run it

You need Node.js 22.12 or newer.

```sh
git clone https://github.com/AfranioCaires/radio-browser.git
cd radio-browser
npm install
npm run dev
```

The app opens at `http://localhost:5173` and uses the public API. To use another server, copy `.env.example` to `.env`
and change `VITE_RADIO_CLIENT_URL`.

| Command | What it does |
|---|---|
| `npm run build` | Builds for production |
| `npm run start` | Serves the production build |
| `npm run check` | Checks formatting, lint and types |
| `npm run test:run` | Runs the tests once |

With Docker, `docker compose up --build` serves the app at `http://localhost`.

## How the code is organized

The code is split by feature, with one component per file. Logic lives in hooks, and tests sit next to what they test.

| Folder | What is in it |
|---|---|
| `src/routes` | Pages and server routes, including the preview images |
| `src/features` | `discover`, `favorites`, `i18n`, `player`, `settings`, `sharing`, `shell`, `songs` and `stations` |
| `src/components` | Icons and interface pieces with no business rules |
| `src/server` | Code that only runs on the server |

Built with [TanStack Start](https://tanstack.com/start), React, TypeScript, Tailwind CSS, [Base UI](https://base-ui.com),
Zustand and Zod. Tested with Vitest, linted and formatted with Oxlint and Oxfmt.

## Where the data comes from

- Stations come from the community directory at [radio-browser.info](https://www.radio-browser.info/).
- Song names come from the stream itself, and not every station sends them. Covers come from Apple’s public search, which receives the song and the artist.
- Only stations with a secure address (`https`) are listed, because browsers block the others.

> This is a challenge by [Coodesh](https://coodesh.com/)
