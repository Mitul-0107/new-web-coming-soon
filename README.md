# MASTER TECH with exploit.eductor — Coming Soon

Standalone Coming Soon landing page built with React, Vite, and Tailwind CSS, ready for deployment on Cloudflare Pages via GitHub.

## Brand Logo

The original, unmodified Exploit Eductor logo is stored at:

```text
public/assets/aistudio/logo1_81bc246c.PNG
```

Vite copies everything inside `public/` directly to the build output (`dist/assets/aistudio/logo1_81bc246c.PNG`) without resizing, compressing, or modifying it.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

The static output is generated in `dist/`.

## Deploying to Cloudflare Pages

1. Push this repository to a dedicated GitHub repository.
2. Open **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repository and configure:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Deploy. No backend, database, or environment variables are required.
