# Pratik Moyde — Portfolio

Personal portfolio for Pratik Moyde, Senior React Native Developer.

## Setup

```bash
npm install
cp .env.example .env
```

Edit `.env`:

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_WEB3FORMS_ACCESS_KEY` | For the contact form | Access key from [Web3Forms](https://web3forms.com). If empty, the form shows a mailto fallback. |
| `VITE_SITE_URL` | For production SEO | Canonical origin with no trailing slash, e.g. `https://your-domain.com`. Used for canonical URLs, Open Graph, `robots.txt`, and `sitemap.xml`. |
| `VITE_ANALYTICS_DOMAIN` | Optional | Plausible site domain, e.g. `your-domain.com`. If unset, no analytics script is loaded. |

Vite only exposes env vars that start with `VITE_`. Restart `npm run dev` after changing `.env`. Production hosts must set the same variables in the project dashboard, then rebuild.

Place the resume at `public/Pratik_Moyde_Resume.pdf` so the download links resolve.

## Scripts

```bash
npm run dev      # local development
npm run build    # typecheck + production build
npm run preview  # serve the production build
npm run lint     # ESLint
```

## Deploy

This is a static Vite SPA. Client routes such as `/projects/community-platform` need a rewrite to `index.html`. That rewrite is already in:

- `vercel.json` (Vercel)
- `public/_redirects` (Netlify and Cloudflare Pages)
- `netlify.toml` (Netlify build settings)

Build command: `npm run build`  
Publish directory: `dist`

### Netlify (free)

1. Push the repo and create a new Netlify site from Git.
2. Build command `npm run build`, publish directory `dist`.
3. Add environment variables `VITE_WEB3FORMS_ACCESS_KEY`, `VITE_SITE_URL`, and optionally `VITE_ANALYTICS_DOMAIN`.
4. Deploy. SPA routing is handled by `public/_redirects`.

### Cloudflare Pages (free)

1. Create a Pages project from the Git repo.
2. Framework preset: Vite. Build command `npm run build`. Output directory `dist`.
3. Add the same environment variables.
4. Deploy. Cloudflare Pages reads `public/_redirects` for SPA fallbacks.

### Vercel (alternative)

1. Import the repo in Vercel.
2. Framework preset Vite is detected automatically.
3. Add the same environment variables.
4. Deploy. `vercel.json` rewrites unknown paths to `index.html`.

### Custom domain

1. Add the domain in the host dashboard and follow its DNS instructions.
2. Set `VITE_SITE_URL` to the final `https://` origin.
3. Trigger a new production build so canonical tags, Open Graph URLs, `robots.txt`, and `sitemap.xml` use that domain.
4. After DNS is live, submit `https://your-domain.com/sitemap.xml` in Google Search Console.

## Content

Copy, projects, and profile data live in `src/data/*.ts`. Do not hardcode UI strings in components.

`public/og-image.png` is a 1200×630 placeholder. Replace it with a final share image when you have one, keeping the same filename and size.

## Privacy

The visitor's IP is sent once per session to ipwho.is to infer the country for the phone-code default.
