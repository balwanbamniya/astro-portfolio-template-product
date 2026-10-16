# Deploying to Cloudflare Pages

Folio builds to plain static files (`dist/`), so it runs on Cloudflare Pages' free plan
with no adapter or server code. There are two ways to deploy:

- **A. Connect a Git repository** (recommended) — every push deploys automatically, and
  every branch or pull request gets its own preview URL.
- **B. Direct upload with Wrangler** — deploy from your computer with one command.

---

## Before you start

1. Set your production URL in `src/site.config.ts`:

   ```ts
   site: { url: 'https://yourdomain.com', … }
   ```

   If you don't have a domain yet, deploy once, copy the `*.pages.dev` address Cloudflare
   gives you, set it here and deploy again. (Canonical URLs, the sitemap, RSS and social
   images all use this value.)

2. Make sure the project builds locally:

   ```bash
   pnpm install
   pnpm build
   ```

3. Have a free Cloudflare account: <https://dash.cloudflare.com/sign-up>.

---

## A. Deploy from GitHub or GitLab

### 1. Push the project to a repository

```bash
git init            # skip if already a repository
git add -A
git commit -m "My portfolio"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

A private repository is fine.

### 2. Create the Pages project

1. In the Cloudflare dashboard, open **Workers & Pages**.
2. Choose **Create application → Pages → Connect to Git**.
3. Authorise GitHub/GitLab and pick your repository. Click **Begin setup**.

### 3. Configure the build

| Setting                    | Value         |
| -------------------------- | ------------- |
| Project name               | anything — it becomes `<name>.pages.dev` |
| Production branch          | `main`        |
| Framework preset           | **Astro**     |
| Build command              | `pnpm build`  |
| Build output directory     | `dist`        |
| Root directory             | *(leave empty)* |

Under **Environment variables (advanced)** add:

| Variable        | Value    | Why                                                        |
| --------------- | -------- | ---------------------------------------------------------- |
| `NODE_VERSION`  | `24`     | Astro needs Node 22.22 or newer (the repo also has `.nvmrc`). |
| `PNPM_VERSION`  | `12.5.1` | Match the version that wrote `pnpm-lock.yaml` (see `packageManager` in `package.json`). |

### 4. Deploy

Click **Save and Deploy**. The first build takes a minute or two. When it finishes you'll
get a URL like `https://your-portfolio.pages.dev`.

From now on, every push to `main` updates the live site, and every other branch gets a
preview URL — useful for reviewing a new case study before it goes live.

---

## B. Deploy from your computer (Direct Upload)

```bash
pnpm build
npx wrangler pages deploy dist --project-name=your-portfolio
```

The first run opens a browser window to log in to Cloudflare and creates the project.
Run the same two commands whenever you want to publish changes.

> A project created by direct upload can't later be switched to Git integration — create
> a new project if you change your mind.

---

## Add your custom domain

1. Open your Pages project → **Custom domains → Set up a custom domain**.
2. Enter `yourdomain.com` (and repeat for `www.yourdomain.com` if you want both).
3. - **Domain already on Cloudflare:** the DNS record is created for you.
   - **Domain elsewhere:** Cloudflare shows a `CNAME` record to add at your registrar.
4. Wait for the status to show **Active** (usually minutes; DNS can take longer). HTTPS
   certificates are issued automatically.
5. Make sure `site.url` in `src/site.config.ts` matches the domain you'll use as primary,
   then redeploy.

To redirect `www` to the bare domain (or the reverse), add a **Bulk Redirect** or a
**Redirect Rule** for the zone in the Cloudflare dashboard.

---

## Headers, redirects and caching

These files in `public/` are copied into the build and read by Cloudflare Pages:

- **`public/_headers`** — security headers for every page and long-term caching for
  fingerprinted assets in `/_astro/*`. Edit freely.
- **`public/_redirects`** — add redirects, one per line:

  ```
  /portfolio    /work             301
  /blog/*       /journal/:splat   301
  ```

The custom 404 page (`src/pages/404.astro`) is served automatically for unknown URLs.

---

## Analytics (optional)

Open your Pages project → **Metrics → Web Analytics → Enable**. It's free, cookieless
and needs no code changes. Alternatively, paste a Web Analytics token into
`analytics.cloudflareToken` in `site.config.ts` (useful if you host elsewhere).

---

## Contact form on Cloudflare

The form posts directly to your form provider (Formspree, Web3Forms, Basin…), so nothing
extra is needed on Cloudflare. See [CUSTOMIZATION.md → Contact form](CUSTOMIZATION.md#6-contact-form).

---

## Troubleshooting

| Problem | Fix |
| ------- | --- |
| Build fails with a Node version error | Set `NODE_VERSION` to `24` (or at least `22.22`) in the project's environment variables and retry the deployment. |
| `ERR_PNPM_…` / lockfile errors | Set `PNPM_VERSION` to the version in `package.json` → `packageManager`, or run `pnpm install` locally and commit the updated `pnpm-lock.yaml`. |
| Social previews show the wrong domain | `site.url` doesn't match your live domain. Fix it and redeploy. |
| Changes don't appear | Check the deployment finished under **Deployments**; then hard-refresh. Pages caches HTML briefly at the edge. |
| A page is missing in production but works in `pnpm dev` | It's probably `draft: true`. |
| Fonts look different after changing preset | Run `pnpm install` (the font packages are dependencies) and redeploy. |

---

## Other hosts

The `dist/` folder works on any static host — Netlify, Vercel, GitHub Pages, S3. Use
`pnpm build` as the build command and `dist` as the output directory. `_headers` and
`_redirects` use the same format on Netlify; elsewhere, configure headers in the host's
own settings.
