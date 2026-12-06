# Tools — Single-Page HTML Web Apps

A fast, high-density directory and launcher for standalone single-page HTML web apps, hosted on Cloudflare Workers Static Assets at **https://tools.wyattdave.com**.

## Adding a New App

1. Drop your standalone `.html` file into the repository root.
2. Add a screenshot image into `screenshots/` (for example, `screenshots/my-app.png`).
3. Register the app in `apps.json`:

```json
{
  "id": "my-app",
  "name": "My App",
  "file": "my-app.html",
  "screenshot": "screenshots/my-app.png",
  "category": "Productivity",
  "tags": ["Offline", "Utility"],
  "description": "Brief one-sentence summary of what the app does."
}
```

4. Push or merge to `main` — Cloudflare Workers Builds automatically runs `npm run build` and deploys the clean `dist/` output to `tools.wyattdave.com`.

## Local Build & Verification

```bash
npm run build
npm run deploy:dry-run
```

`scripts/build.mjs` validates every `file` and `screenshot` referenced in `apps.json` and copies only the runtime files (`index.html`, `apps.json`, the app `.html` files, and `screenshots/`) into `dist/`.
