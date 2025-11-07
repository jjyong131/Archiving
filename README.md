# ARCHIV — Fashion Archive MVP

React + Vite + Tailwind demo for a curated fashion archive & marketplace.
- Brand sidebar, archive grid, item detail (fit pics / info / seller tabs)
- Auth (localStorage demo), Seller Hub (upload items), Chat, PayPal flow (simulated)

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages
1. Rename the repo (e.g., `fashion-archive`), push all files to GitHub.
2. In `vite.config.js`, set:
   ```js
   base: '/YOUR_REPO_NAME/'
   ```
   Replace `YOUR_REPO_NAME` with the repo name.
3. Make sure Pages is set to **GitHub Actions** in the repo settings.
4. Commit the provided workflow (`.github/workflows/deploy.yml`). On push to `main`, it will build and deploy.
5. Your site will be available at `https://<username>.github.io/<YOUR_REPO_NAME>/`.

## Notes
- Images in the seed data are remote Unsplash URLs.
- PayPal is simulated. Replace with real PayPal JS SDK + server handlers for production.
