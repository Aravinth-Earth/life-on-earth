# Life on Earth

An interactive art piece: a drifting field of shapes, Tamil and English
quotes, and a summer forest sound. Own theme, own origin.

**Live:** https://life.332321.xyz · Source: this repository

## What it is

Plain HTML, CSS and JavaScript. No build step, no framework, no runtime
dependencies. The repository is the deployable artifact.

- `index.html` — the piece
- `privacy.html` — what it stores
- `main.js`, `shapes.js`, `quotes.js`, `utils.js`, `config.js` — the scene, the quotes, the audio
- `main.css` — the stage and its frame
- `edge-summer-forest.opus` — the local forest loop
- `assets/` — shared tokens, base, themes, accessibility, shell, icons

The sound is *Edge summer forest* by klankbeeld, licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Run locally

```bash
python3 -m http.server 8197
# http://127.0.0.1:8197/
```

## Deploy

Cloudflare Workers static assets. `wrangler.jsonc` sets the asset directory and
the custom domain, so a merge to `main` deploys through Workers Builds;
`npx wrangler deploy` does the same by hand.

---

## License

Copyright (C) 2026 Aravinth Shanmugam ([@Aravinth-Earth](https://github.com/Aravinth-Earth))

This program is free software: you can redistribute it and/or modify it under the
terms of the GNU Affero General Public License as published by the Free Software
Foundation, either version 3 of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY
WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A
PARTICULAR PURPOSE. See the GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License along
with this program. If not, see <https://www.gnu.org/licenses/>.

Full text: [LICENSE](LICENSE).
