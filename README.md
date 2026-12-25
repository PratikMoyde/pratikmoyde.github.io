# Pratik Moyde — Portfolio

Personal portfolio for Pratik Moyde, Senior React Native Developer.

Live site: [https://pratikmoyde.github.io](https://pratikmoyde.github.io)

## Setup

```bash
npm install
cp .env.example .env
```

Edit `.env`:

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_WEB3FORMS_ACCESS_KEY` | For the contact form | Access key from [Web3Forms](https://web3forms.com). If empty, the form shows a mailto fallback. |
| `VITE_SITE_URL` | For production SEO | Canonical origin with no trailing slash. Use `https://pratikmoyde.github.io` for GitHub Pages. |
| `VITE_BASE_PATH` | For asset paths | Use `/` for `https://pratikmoyde.github.io`. Use `/<repo>/` only if you deploy a project site. |
| `VITE_ANALYTICS_DOMAIN` | Optional | Plausible site domain. If unset, no analytics script is loaded. |

Vite only exposes env vars that start with `VITE_`. Restart `npm run dev` after changing `.env`.

A starter resume is at `public/Pratik_Moyde_Resume.pdf`. Replace that file with your final resume, keeping the same filename.

## Scripts

```bash
npm run dev      # local development
npm run build    # typecheck + production build
npm run preview  # serve the production build
npm run lint     # ESLint
```

## Content

Copy, projects, skills, experience, and profile data live in `src/data/*.ts`. Update those files instead of hardcoding UI strings in components.

Add more projects in `src/data/projects.ts` with `placeholder: true` if you need a temporary card while details are incomplete.

`public/og-image.png` is a 1200×630 share image. Keep the same filename and size if you replace it.

## GitHub Pages

This site is configured as a user site at `https://pratikmoyde.github.io`.

### Repository

1. Create a GitHub repository named `PratikMoyde/pratikmoyde.github.io`.
2. Push this project to the `main` branch of that repository.
3. In the repository, open **Settings → Pages**.
4. Set **Source** to **GitHub Actions**.

The workflow in `.github/workflows/deploy.yml` builds the Vite app and publishes `dist`.

### Production build settings

- `base` defaults to `/`, which is correct for a user site.
- `VITE_SITE_URL` is set to `https://pratikmoyde.github.io` in the workflow.
- The build writes `404.html` as a copy of `index.html` so client routes such as `/projects/community-platform` load the SPA.
- `.nojekyll` is included so GitHub Pages does not ignore files that start with `_`.

### Secrets

Add these in **Settings → Secrets and variables → Actions** if you use them:

- `VITE_WEB3FORMS_ACCESS_KEY` as a repository secret
- `VITE_ANALYTICS_DOMAIN` as a repository variable

Then rerun the workflow.

### Manual production check

```bash
npm run build
npm run preview
```

Open the preview URL and confirm the home page, a project route, resume download, and the contact form.

## Other hosts

The production build is a static SPA. Unknown client routes still need a fallback to `index.html`.

- Vercel: `vercel.json`
- Netlify: `netlify.toml` and `public/_redirects`
- Cloudflare Pages: `public/_redirects`

Build command: `npm run build`  
Publish directory: `dist`

## Privacy

The visitor's IP is sent once per session to ipwho.is to infer the country for the phone-code default.
