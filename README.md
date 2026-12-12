# thomasglasser.dev

Personal portfolio site built around a Minecraft Java Edition menu theme, using plain HTML, CSS, and JavaScript.

**Live site:** [thomasglasser.dev](https://thomasglasser.dev)

## Features

- **WebGL Cubemap Panorama:** Full-site rotating 6-face skybox (`assets/panorama/panorama_0.png` through `panorama_5.png`).
- **Data-Driven Content:** All text, links, splashes, skills, experience, education, and project entries live in `data.js`.
- **Detail Modals & Deep Links:** Clicking any card opens a showcase popup with media galleries and direct URL hash support (e.g. `thomasglasser.dev/#mineraculous`).
- **Live Modrinth Icons:** Automatically pulls project icons from the Modrinth API when `modrinthSlug` is set.

## Project Structure

- `index.html`: Page layout and modal shell.
- `styles.css`: Minecraft-inspired button bevels, dark twilight palette, and responsive rules.
- `data.js`: Single source of truth for all site content and configuration.
- `app.js`: DOM rendering, WebGL panorama, modal logic, and Modrinth icon hydration.
- `assets/`: University/project icons (`assets/icons/`) and panorama cubemap faces (`assets/panorama/`).

## Updating Content

Edit `data.js` directly to add or modify entries, swap links, or drop in screenshots and YouTube trailer IDs.

To preview locally (required so the WebGL panorama textures and `fetch` calls aren't blocked by browser `file://` restrictions), run any static server from the repo root.
