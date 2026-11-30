# Deploying the portfolio on Cloudflare

This guide puts the portfolio (`github.com/Janesh-e/portfolio-v1`) on Cloudflare for free. Once it's set up, every push to `main` goes live on its own.

Cloudflare now sends new projects to **Workers** by default. A Worker can serve a static site like this one for free, with unlimited requests for static files. The repo already has the config it needs (`wrangler.jsonc`), so the main path below uses Workers. If you'd rather use classic **Pages**, see [the Pages alternative](#alternative-cloudflare-pages) at the end; either way works.

Cloudflare reorganises its dashboard from time to time, so a button may be worded a little differently from what's written here. The settings themselves stay the same.

## What you need

- A Cloudflare account (free): https://dash.cloudflare.com/sign-up
- Access to the `Janesh-e/portfolio-v1` repository on GitHub
- The code you want live on the `main` branch, including `wrangler.jsonc`

## What's in the repo for this

`wrangler.jsonc` tells Cloudflare what to serve:

```jsonc
{
  "name": "janesh-portfolio",
  "compatibility_date": "2025-06-01",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application"
  }
}
```

- `directory`: the built site that `npm run build` writes to `dist/`.
- `not_found_handling: "single-page-application"`: the site is one React app with routes (`/`, `/studio`). This sends any unknown path to `index.html`, so `/studio` loads directly and survives a refresh, and made-up paths show the site's own "not found" page.
- `name`: the Worker's name, and the start of its address (`janesh-portfolio.<your-subdomain>.workers.dev`). **It must match the name you give the project in the dashboard.** If you pick a different name there, change it here too and push.

This was checked locally with `wrangler deploy --dry-run` (81 files found) and `wrangler dev`: `/`, `/studio` and unknown paths all load the app, and `/cv.pdf` is served as a PDF.

## Step 1: Create the project

1. Sign in to the Cloudflare dashboard.
2. Open **Workers & Pages** and click **Create application**.
3. Choose **Import a repository** (or **Connect to Git**) and connect your GitHub account. When GitHub asks for access, choose **Only select repositories** and pick `portfolio-v1`.
4. Select `portfolio-v1`.

## Step 2: Build settings

| Field | Value | Notes |
| --- | --- | --- |
| Project name | `janesh-portfolio` | Must match `name` in `wrangler.jsonc` |
| Build command | `npm ci && npm run build` | Installs with npm from `package-lock.json`, then builds |
| Deploy command | `npx wrangler deploy` | Keep the prefilled value |
| Non-production branch deploy command | `npx wrangler versions upload` | Keep whatever is prefilled. It builds previews for other branches without touching the live site |
| Path / root directory | `/` *(leave as is)* | The app is at the top of the repo |
| Production branch | `main` | |

Under **Advanced settings → Build variables**, add:

| Variable | Value | Why |
| --- | --- | --- |
| `NODE_VERSION` | `22` | A current Node version for Vite |
| `SKIP_DEPENDENCY_INSTALL` | `1` | The repo has both `bun.lockb` and `package-lock.json`. This stops the builder from installing with Bun, so the build command's `npm ci` does it instead |

These are **build** variables, not runtime variables, and the site doesn't need any runtime variables.

Click **Deploy**. The first build takes a minute or two. When it finishes, Cloudflare shows the live URL, something like `https://janesh-portfolio.<your-subdomain>.workers.dev`.

## Step 3: Check the live site

- [ ] The home page loads, and the hero dot animation runs.
- [ ] `/studio` loads when typed straight into the address bar, and still works after a refresh.
- [ ] A made-up path such as `/does-not-exist` shows the site's own "not found" page.
- [ ] "Download CV" downloads `cv.pdf`.
- [ ] Certificate images open in the record section.
- [ ] On `/studio`, the client map draws, and the demo site screenshots and links work.
- [ ] On a phone, neither page scrolls sideways.

## Step 4: How deploys work from now on

- **Push to `main`** → Cloudflare builds and deploys the live site automatically.
- **Push to any other branch** (for example `studio-page`) → Cloudflare builds and uploads a **preview version** with its own URL, shown on the build in the dashboard. The live site isn't touched.
- Builds and their logs are under the Worker's **Deployments** tab, and build settings are under **Settings → Build**.
- **Rolling back:** in **Deployments**, pick an earlier version and choose **Rollback** (or **Deploy** that version).

## Step 5 (optional): Your own domain

The `workers.dev` address is free and works fine. A custom domain such as `janesh.dev` costs roughly ₹700–1,000 a year from a domain registrar. Hosting stays free.

1. Add the domain to Cloudflare (**Add a domain** on the dashboard home, free plan) and change its nameservers at your registrar to the two Cloudflare gives you.
2. In the Worker, open **Settings → Domains & Routes → Add → Custom domain**, and enter `janesh.dev` or `www.janesh.dev`.
3. Cloudflare creates the DNS record and the HTTPS certificate. It can take a few minutes to a few hours.

## After it's live

- Put the new address on your GitHub profile, LinkedIn and CV.
- When you move the demo sites (`demo-websites`) to Cloudflare too, update the `/studio` links in `src/data/content.ts`: `demoBase`, each site's `urlLabel`, and the `url` on Gaming Fever's portal screens. If that repository becomes private, the current `janesh-e.github.io/demo-websites/...` links stop working, because GitHub Pages on the free plan only serves public repositories.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Build log shows `bun install` or a Bun error | Check that `SKIP_DEPENDENCY_INSTALL=1` is set under build variables, then retry the build. |
| Error about the Node version, or "Unsupported engine" | Check that `NODE_VERSION=22` is set. |
| `npm ci` says the lockfile is out of date | Run `npm install` locally, commit the updated `package-lock.json`, and push. |
| Deploy fails saying the Worker name doesn't match | Make `name` in `wrangler.jsonc` the same as the project name in the dashboard, then push. |
| Deploy says it can't find a config or an entry point | Check that `wrangler.jsonc` is committed on the branch being built. |
| `/studio` shows a blank 404 | Check that `not_found_handling` is `"single-page-application"` in `wrangler.jsonc`. |
| Live site still shows old content | Hard-refresh the browser (Ctrl+Shift+R). |

## Cost

The free plan covers this site. Requests for static files are free and unlimited on Workers, and the free build allowance is far more than one build per push needs.

## Alternative: Cloudflare Pages

If you prefer Pages (the screen with only a build command and an output directory, no deploy command):

1. **Workers & Pages → Create application → Pages** tab → **Import an existing Git repository** → pick `portfolio-v1`.
2. **Framework preset** `None`, **Build command** `npm ci && npm run build`, **Build output directory** `dist`, **Production branch** `main`.
3. Same environment variables: `NODE_VERSION=22`, `SKIP_DEPENDENCY_INSTALL=1`.
4. **Save and Deploy**. The site appears at `<project-name>.pages.dev`.

Pages ignores `wrangler.jsonc` for routing. It sends unknown paths to `index.html` on its own, as long as the build has no `404.html`, so don't add one. Each branch push gets a preview at `<branch>.<project-name>.pages.dev`.
