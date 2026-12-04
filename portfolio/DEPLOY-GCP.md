# Deploy shifiamittal.com on Google Cloud

Hosting: **Firebase Hosting** inside your Google Cloud project `portfolio-515820`. It's Google Cloud infrastructure, with free SSL and a global CDN, and it serves a static site with no servers to run. The free tier covers a portfolio.

## One-time setup (on your computer, about 15 minutes)

1. Install the Google Cloud CLI and Node 18+.
2. Sign in and select the project:
   ```bash
   gcloud auth login
   gcloud config set project portfolio-515820
   ```
3. Add Firebase to the existing project:
   ```bash
   npx firebase-tools login
   npx firebase-tools projects:addfirebase portfolio-515820
   ```
4. Build and deploy from the `portfolio/` folder:
   ```bash
   npm run deploy
   ```
   You'll get a test URL like `https://portfolio-515820.web.app`. Check it before connecting the domain.

## Connect the Squarespace domain

1. Firebase console → Hosting → **Add custom domain** → `shifiamittal.com`. Add `www.shifiamittal.com` too and set it to redirect to the apex.
2. Firebase shows a **TXT** record (for verification) and **A** record(s). Use the exact values it shows.
3. In Squarespace: Domains → shifiamittal.com → **DNS settings**:
   - Delete the Squarespace default A/CNAME records for `@` and `www` (the "Squarespace Defaults" preset).
   - Add the TXT record (host `@`).
   - Add the A record(s) (host `@`), and the record Firebase gives for `www`.
4. Wait for DNS to propagate (usually under an hour, up to 24 hours). Firebase provisions the SSL certificate automatically.

Keep the domain registered at Squarespace. Only the DNS records change.

## Updating the site later
Edit `content/*.mjs`, then run `npm run preview` to check it locally and `npm run deploy` to publish.
