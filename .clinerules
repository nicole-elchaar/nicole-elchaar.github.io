# Project & Context Rules (Strict 32K Context Limit)

## 1. Tool & Context Efficiency
- **Never read entire large files:** Use `bash` with `rg` (ripgrep), `head`, or `sed -n '1,100p'` to inspect sections, or pass `offset` and `limit` (< 100 lines) to the `read` tool.
- **Ignore heavy or binary directories:** Never read or list `node_modules/`, `.git/`, `dist/`, `package-lock.json`, or binary assets (`*.svg`, `*.png`, `*.jpg`, `*.webp`, `*.woff2`).
- **Use scripts for bulk edits:** When extracting repeated HTML blocks, migrating multiple pages, or moving assets, write a temporary Python script (`migrate.py`), run it via `bash`, and delete it afterward rather than streaming large file rewrites in chat.
- **Keep command output concise:** Always pipe verbose CLI output through `head -n 40` or `tail -n 40` so terminal logs do not flood context.

## 2. Architecture & Portability Conventions
- **Stack:** Standard Vite + React (`.jsx`/`.tsx`) targeting static deployment on GitHub Pages (`dist/`). Avoid framework-specific lock-in.
- **Assets & Paths:** Keep static assets in `public/` and reference them with relative paths or `import.meta.env.BASE_URL` so subpath deployments on GitHub Pages work without broken links.
- **Verification:** Before finishing any task, verify changes with `npm run build` via `bash` (piping through `tail -n 30`).
