# Newsletter auto-refresh (Substack feed)

The Resources page's "newsletters" section (`app/resources/page.tsx` → `getFilterFmPosts()` in `lib/substack.ts`) is populated from the FilterFM Substack RSS feed at **build time**. Because `next.config.ts` sets `output: "export"`, the site is a fully static export with no server at request time — the feed can't be re-fetched on each page view, and Substack's feed/API don't send CORS headers, so fetching it client-side from the browser isn't possible either.

To keep new Substack issues showing up without a manual rebuild, `.github/workflows/refresh-newsletters.yml` pings your host's deploy hook every 6 hours (and can be run on demand via the Actions tab → "Refresh newsletters" → "Run workflow"). That triggers a normal rebuild + redeploy, which re-runs `getFilterFmPosts()` and bakes in whatever is currently published on Substack.

## One-time setup

1. Create a deploy/build hook in your host:
   - **Netlify:** Site settings → Build & deploy → Build hooks → Add build hook
   - **Cloudflare Pages:** Workspace → your project → Settings → Builds & deployments → Deploy hooks
2. Copy the generated URL.
3. In this GitHub repo: Settings → Secrets and variables → Actions → New repository secret
   - Name: `DEPLOY_HOOK_URL`
   - Value: the URL from step 2

Once the secret is set, the workflow will trigger fresh builds automatically. Adjust the cadence by editing the `cron` schedule in the workflow file if 6 hours is too frequent or not frequent enough.
