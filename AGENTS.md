# Project agent memory

This file is the project's committed home for project-intrinsic agent knowledge: build, test, release, architecture, and sharp-edge notes that should travel with the code.

- Add durable project-specific notes here as they are discovered through real work.

## Campaign site

- Static single-page site: open `index.html` or `python3 -m http.server` (see `README.md`).
- Authoritative candidate copy: `assets/copy.md`. Visual style reference only: `assets/style.webp` (not a page photo).
- Embedded video: `assets/videos/sunshine-protection-act.mp4`.
- Cloudflare Workers static assets: `wrangler.jsonc` (`assets.directory` = `.`). Deploy: `npx wrangler deploy`.

## Maintaining this file

Keep this file for knowledge useful to almost every future agent session in this project.
Do not repeat what the codebase already shows; point to the authoritative file or command instead.
Prefer rewriting or pruning existing entries over appending new ones.
When updating this file, preserve this bar for all agents and keep entries concise.
