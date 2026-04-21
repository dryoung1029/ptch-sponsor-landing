# PTCH Sponsor Landing Page

A standalone sponsor conversion landing page for The PTCH Podcast.

**Live at:** https://sponsors.ptchpodcast.com (after deploy)
**Purpose:** Convert sponsor prospects into booked discovery calls.
**Built with:** Astro 4 + Tailwind CSS, deployed to Vercel.

---

## What you need to do before going live

Three placeholder values to swap out. All three live at the top of `src/pages/index.astro`:

```js
const site = {
  calendlyUrl: "https://savvycal.com/ptchpodcast",  // ✓ already set
  contactEmail: "sponsors@ptchpodcast.com",         // ✓ already set
  web3formsKey: "8f66c91b-a016-4b31-9562-c970533415c1", // ✓ already set
  siteUrl: "https://sponsors.ptchpodcast.com",      // ✓ already set
  mediaKitUrl: "/media-kit/PTCH-MediaKit-2026.pptx", // ✓ already set
};
```

### Action items before deploy

1. **Verify the email forwarding for `sponsors@ptchpodcast.com`** if not done already — either as a Google Workspace group alias or a forward from your domain registrar. Web3Forms will send media-kit lead emails to the email you used when generating your access key; verify that address is monitored.

2. **(Optional but recommended) Customize the Web3Forms email routing.** By default, Web3Forms sends notifications to the email you signed up with. If you want them to go to `sponsors@ptchpodcast.com` instead, log into your Web3Forms account and change the notification email.

3. **Verify your SavvyCal link slug is correct.** The embed uses `link: 'ptchpodcast'` — this assumes your SavvyCal account is `savvycal.com/ptchpodcast` and the scheduler picks your default event type. If you want a specific event type (e.g., "Sponsor Discovery Call"), you can change the link to `ptchpodcast/sponsor-discovery` or whatever slug SavvyCal generated for that event.

---

## Deployment

### Step 1: Upload to GitHub (via web UI)

1. Go to github.com and create a new repository called `ptch-sponsor-landing`. Keep it private or public — your call. Do NOT initialize with README or .gitignore (the project already has these).

2. In the GitHub web UI on the new empty repo, click **"uploading an existing file"**.

3. Drag the entire contents of this folder (except `node_modules/` and `dist/`) onto the upload area. That's: `src/`, `public/`, `package.json`, `astro.config.mjs`, `tailwind.config.mjs`, `.gitignore`, `README.md`.

4. Commit message: "Initial commit"

### Step 2: Connect to Vercel

1. Go to vercel.com and sign in with GitHub.
2. Click **"Add New Project"** → import `ptch-sponsor-landing`.
3. Framework preset: Vercel will auto-detect Astro. Leave all defaults.
4. Click **Deploy**. First build takes ~90 seconds.
5. You'll get a temporary URL like `ptch-sponsor-landing.vercel.app`. Visit it to verify everything works.

### Step 3: Connect the custom domain

1. In Vercel → your project → **Settings → Domains**.
2. Add `sponsors.ptchpodcast.com`.
3. Vercel will give you a CNAME target like `cname.vercel-dns.com`.
4. Go to your DNS provider (wherever you registered ptchpodcast.com — likely Squarespace, Namecheap, or GoDaddy).
5. Add a CNAME record:
   - **Type:** CNAME
   - **Name:** `sponsors`
   - **Value:** `cname.vercel-dns.com` (exact value from Vercel)
   - **TTL:** Automatic or 3600
6. Wait 5-30 minutes for DNS to propagate. Vercel will show "Valid Configuration" when ready.
7. Vercel auto-issues an SSL cert for HTTPS. Your site is live at `https://sponsors.ptchpodcast.com`.

---

## Maintenance

### Changing copy

All content is in `src/pages/index.astro`. Edit directly via GitHub's web UI:
1. Navigate to `src/pages/index.astro` in your repo
2. Click the pencil icon
3. Edit the text you want to change
4. Commit with a message like "Update hero copy"
5. Vercel auto-deploys within 60 seconds

### Changing prices

Package pricing is hardcoded in the packages section. Search for `$600`, `$1,200`, `$2,000`, `$2,500+` in `src/pages/index.astro` and change inline.

### Swapping the Calendly/SavvyCal link

Change `site.calendlyUrl` in the config block at the top of `src/pages/index.astro`.

### Adding or changing FAQ items

FAQ items live inside the `<details>` blocks in `src/pages/index.astro`. To add a new one, copy an existing `<details>` block and edit the question and answer.

### Adding or swapping episode thumbnails

1. Add your new thumbnail image to `public/thumbnails/`
2. In `src/pages/index.astro`, find the "Content that connects" section
3. Change the `src` path in the `<img>` tag

### Swapping the media kit file

Replace `public/media-kit/PTCH-MediaKit-2026.pptx` with the new version. Filename can change; if it does, also update `site.mediaKitUrl` in the config block.

### Changing brand colors

Tailwind brand colors live in `tailwind.config.mjs`. Change the hex values in the `colors` object. Common ones:
- `navy.DEFAULT` (#1E3A5F) — dominant brand color
- `sky.DEFAULT` (#4FB3D9) — accent from logo
- `rust` (#D97757) — warm accent

### Running locally (optional, for testing)

If you want to preview changes before committing:

```bash
npm install
npm run dev
```

Opens at http://localhost:4321. Changes live-reload. Not required — you can edit directly in GitHub and let Vercel deploy each commit.

---

## Cost summary

- **Vercel hosting:** Free tier (100GB bandwidth/month, far more than you'll use)
- **Formspree:** Free tier = 50 submissions/month. $10/month if you outgrow it.
- **SavvyCal:** You already pay for this
- **Domain:** You already own ptchpodcast.com; subdomain is free
- **Total new monthly cost:** $0–10

---

## Performance & SEO baseline

Built as a fully static site, served from Vercel's edge CDN. Expected Lighthouse scores:
- Performance: 95+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

Schema.org `PodcastSeries` structured data is embedded in the page head for Google.

---

## If something breaks

The site is dead simple by design — one HTML page, no database, no backend, no user accounts. The most likely failure modes:

1. **SavvyCal embed blank or showing error** — open your browser's developer console (F12 → Console tab) and look for SavvyCal-related errors. Common issue: wrong link slug. The embed expects just the path portion ("ptchpodcast" or "ptchpodcast/discovery"), not the full URL. Edit `src/pages/index.astro`, find `SavvyCal('inline'` and adjust the `link:` value.
2. **Media kit 404** — make sure `public/media-kit/PTCH-MediaKit-2026.pptx` actually exists and is committed to GitHub
3. **Web3Forms not sending emails** — log into your Web3Forms dashboard, verify your access key is active, check notification email address is set correctly, and check spam folder
4. **Deploy failing** — check Vercel's deploy logs. Build should succeed with `npm install && npm run build`

---

Questions on any of this, ask.
