# Vite + React GitHub Pages Migration Plan

## Current Structure
- 24 HTML files (MyResume v4.2.0 template)
- `/assets/` folder (`css/`, `img/`, `js/`, `vendor/`)

## Target Structure
```text
src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   └── Layout.jsx
├── pages/
│   ├── Home.jsx                  # From index.html
│   ├── AlrDetails.jsx            # From alr-details.html
│   └── ...                       # Separate .jsx file for every .html page
├── App.jsx                       # HashRouter routes for all pages
└── main.jsx
```

## Execution Steps
1. **Scaffold Vite + React:** Initialize Vite + React (`react-router-dom`), configure `vite.config.js` with `base: './'` for GitHub Pages, and add `.github/workflows/deploy.yml` to build `dist/` and deploy to GitHub Pages on push to `main`.
2. **Scripted Migration (`migrate.py`):** Write and run a Python script `migrate.py` via `bash` to:
   - Move `/assets/` into `public/assets/`.
   - Extract the shared header/nav and footer into `src/components/Header.jsx`, `src/components/Footer.jsx`, and `src/components/Layout.jsx`.
   - Convert every `.html` file into its own corresponding `.jsx` page component inside `src/pages/` wrapped in `<Layout>`.
   - Auto-generate `src/App.jsx` using `HashRouter` with routes for all 24 pages.
3. **Clean Up & Verify:** Delete `migrate.py`, remove the old unmigrated root `.html` files (keeping Vite's root `index.html`), and run `npm run build` (piped through `tail -n 30`) to verify everything compiles cleanly.
