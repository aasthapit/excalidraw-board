# excalidraw-board

A self-hosted, Excalidraw-style whiteboard built on the official
[`@excalidraw/excalidraw`](https://www.npmjs.com/package/@excalidraw/excalidraw)
React component, bundled with Vite and deployed to GitHub Pages.

Your drawing autosaves to the browser's `localStorage`, so it's there when you
come back — just like excalidraw.com.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
```

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site
and publishes it to GitHub Pages. The site is served from `/<repo>/`, so
`vite.config.js` sets `base` to `/excalidraw-board/`.

- **Custom domain or user/org page** (served from `/`): build with
  `BASE_PATH=/ npm run build`.

After the first push, enable Pages under **Settings → Pages → Build and
deployment → Source: GitHub Actions** (the setup script does this for you).
