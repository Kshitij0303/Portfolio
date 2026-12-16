# Kshitij Tungar · Portfolio

Next.js 16 (App Router), TypeScript, Tailwind CSS v4 and Framer Motion. Every page is prerendered as static HTML.

## Edit content

**All text lives in [`src/content/site.ts`](src/content/site.ts).** No other file holds content.

- Anything still missing is written as `todo("...")`. In `npm run dev` each one shows as a dashed yellow **TODO** badge; in production it is hidden. Search the file for `todo(` to see what's left.
- **Resume:** put the PDF at `public/resume.pdf`, then set `links.resume = "/resume.pdf"`. Until you do, the hero shows "Email me" instead of "Download resume".
- **Screenshots:** add images to `public/projects/<slug>/` and list them in that project's `screenshots` array (`src`, `alt`, `width`, `height`, optional `caption`).
- **Skills:** confirmed skills go in `skills`. Skills found in your repos but not yet confirmed are in `skillsToConfirm`, which shows only in dev.
- **Case studies:** any project with a `caseStudy` gets a page at `/projects/<slug>`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000 (TODO badges visible)
npm run build    # production build
npm start        # serve the production build
```

## Deploy free on Vercel

1. Create an empty GitHub repository (e.g. `portfolio`) and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/Kshitij0303/portfolio.git
   git push -u origin main
   ```
2. Sign in at https://vercel.com with GitHub, choose **Add New → Project** and import the repo.
   Vercel detects Next.js; keep the defaults and click **Deploy**.
3. The live URL (e.g. `https://<project>.vercel.app`) is used automatically for SEO tags, the sitemap and the social preview image.
4. **Custom domain (optional):** Project → Settings → Domains → add it and follow the DNS steps. Then add the environment variable
   `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` (Settings → Environment Variables) and redeploy.
5. Every later `git push` to `main` redeploys automatically.

After deploying, test the social preview with https://www.opengraph.xyz and submit `/sitemap.xml` in Google Search Console.
