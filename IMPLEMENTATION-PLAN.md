# Forkya website: full implementation plan

**What this is:** a self-contained plan to move the Forkya website from Google Drive into a Git repository, finish it as a static site with WhatsApp ordering and WhatsApp short links, host it on Vercel, and connect the domain `forkya.in`.

**Who it is for:** whoever builds it, whether a developer or a new Claude Code session opened in this folder. Everything learned in the first session (8 December 2026) is written down here. You should not need any earlier chat.

**This file replaces** `AUDIT-AND-PLAN.md` (the first, shorter version). If the two disagree, follow this file.

---

## Contents

1. Background: what was asked and what was done
2. Facts: the site, the domain, the tools
3. Audit results: what is good, what must change
4. Decisions needed before starting (fill in the answers)
5. Final target: folder, repository and hosting layout
6. Phase 1: Create the project and the Git repository
7. Phase 2: Code changes (exact edits)
8. Phase 3: Vercel configuration (`vercel.json`)
9. Phase 4: Create the Vercel project and test the preview
10. Phase 5: Connect the domain `forkya.in`
11. Phase 6: WhatsApp short links and QR code
12. Phase 7: Launch, handover and README
13. Full test list (acceptance criteria)
14. Rollback
15. Optional later improvements
16. Timeline and who does what
17. Not verified
18. Appendix A: Drive file IDs (to download again)
19. Appendix B: Menu data
20. Progress checklist

---

## 1. Background: what was asked and what was done

**The request:**
- Take the website files from a Google Drive folder.
- Turn them into code in a Git repository.
- Check that the site is fully static.
- Host it on Vercel with the already-purchased domain.
- Make sure every WhatsApp message and redirect works.
- First, audit the Drive in detail and write a proper plan.

**Done in the first session (8 Dec 2026):**
1. Listed the public Drive folder and downloaded all 19 files with `curl`. Each file's size matches Drive exactly.
2. Saved an untouched copy in `d:\Downloads\forkya-website\drive-original\`.
3. Read every file in full: `index.html`, `menu.html`, `main.js`, `style.css`, `README.md`.
4. Checked automatically that:
   - every local file link resolves;
   - the 9 dish image names built in code exist;
   - the SVGs contain no scripts or outside links;
   - the image sizes are as listed;
   - there are no secrets in the code;
   - all CDN links return HTTP 200;
   - the WhatsApp link opens;
   - the domain's DNS records are as described in section 2.4.
5. Built the largest realistic WhatsApp order message (all 9 bowls × 3, long address). Its link is **820 characters**, which WhatsApp accepts.
6. Wrote the audit and this plan.

**Not done yet:** no Git repository, no code changes, no Vercel project, no DNS change. All of those wait for the decisions in section 4.

---

## 2. Facts

### 2.1 The business

| Item | Value |
|---|---|
| Name | Forkya ("FORKYA" in WhatsApp messages) |
| What | Balanced rice, grain and salad bowls |
| Where | Kochi, Kerala, India |
| WhatsApp / phone | **+91 81478 41485** (`wa.me/918147841485`). *Not yet confirmed as the WhatsApp Business number; see decision D4.* |
| Instagram | `@forkya.in`, https://www.instagram.com/forkya.in/ |
| Domain | `forkya.in` |
| Brand colours | coral `#F65B62`, petrol `#006C76`, citron `#D9E66B`, forest `#17392D`, deep `#0F2A21`, cream `#FBF8EE` |
| Fonts | Fredoka (headings), DM Sans (text) |
| Tagline | "Good food. Good vibes." |

### 2.2 The Drive folder

- **URL:** https://drive.google.com/drive/folders/1hFQNiJI7T-8knUlim-qTBGyoJ440UGnT
- **Folder name:** `forkya-website`
- **Sharing:** anyone with the link
- **Contents:** 19 files, 1.6 MB in total. File IDs are in Appendix A.

| File | Size | Purpose |
|---|---|---|
| `index.html` | 54,617 B | Home page |
| `menu.html` | 51,090 B | Menu page |
| `main.js` | 21,138 B | Menu data, cart, WhatsApp message, popups, all animations |
| `style.css` | 20,919 B | All styles |
| `README.md` | 529 B | Short hosting notes |
| `img/01_quinoa_club.webp` … `img/09_garden_grilled.webp` | 103–156 KB each | 9 dish photos, WebP, 900×900 |
| `img/hero.webp` | 139,936 B | Hero image, 1402×1122, shown when the hero scrolls away |
| `img/fork-o.svg` | 4,029 B | "O" logo mark, used as the favicon |
| `img/wordmark.svg` | 20,260 B | Wordmark logo (the pages use an inline copy instead) |
| `img/squiggle-hero.svg` | 30,033 B | Dark green background pattern |
| `img/squiggle-petrol.svg` | 26,639 B | Footer background pattern |

### 2.3 How the site works today

**Pages:**
- **Home** (`index.html`):
  - loader animation (logo letters pop in, then a coral sweep);
  - hero with 4 spinning bowls and the logo;
  - scrolling ribbons;
  - an "About" statement;
  - a "How it works" road with 4 steps;
  - a "Bowls built your way" horizontal card deck;
  - numbers ("9 Bowls", "₹139 Starting at", "44g Protein, max");
  - footer.
- **Menu** (`menu.html`):
  - All / Veg / Non-veg filter chips;
  - two categories (Rice & Grain Bowls, Fresh Salad Bowls) with photo, description, nutrition and price for each dish;
  - a fine-print note about nutrition estimates.

**Ordering, on both pages:**
1. "Add +" or the −/+ buttons put dishes into a cart. The cart is saved in the browser under `localStorage` key `fk-cart`.
2. When the cart has items, a coral "Your order" bar appears at the bottom.
3. The cart drawer (`<dialog id="cart">`) shows the items and total, and asks for:
   - Name
   - Phone number
   - Delivery location (the "Use my current location" button fills in a Google Maps link using the browser's location)
   - Address
4. "Order on WhatsApp" builds this message and opens `https://wa.me/918147841485?text=<message>`:

```
Hi FORKYA! New order:

1. Fajita Flirt x 2 = ₹438
2. Garden Glow x 1 = ₹139

Total: ₹577

Name: ...
Phone: ...
Location: ...
Address: ...
```

5. The customer's details are saved under `localStorage` key `fk-me` and filled in next time. Nothing is ever sent to a server.
6. Tapping a dish opens a details popup (`<dialog id="dish">`).

**Other WhatsApp buttons:** "Order now" in the nav, "Order on WhatsApp" in the hero, and "Order on WhatsApp" in the footer. All open WhatsApp with the text **"Hi FORKYA! I'd like to place an order."** On the home page there are 3 such buttons and on the menu page 2 (nav and footer).

**Outside services loaded by the browser** (all returned HTTP 200 on 8 Dec 2026):

| URL | Size | Purpose |
|---|---|---|
| `https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js` | 72,435 B | Animation core |
| `https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js` | 44,157 B | Scroll animations |
| `https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js` | 7,247 B | Letter-by-letter text animation |
| `https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/DrawSVGPlugin.min.js` | 4,351 B | Line-drawing animation |
| `https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js` | 14,242 B | Smooth scrolling |
| Google Fonts CSS (Fredoka 500/600/700, DM Sans 400/500/700) | — | Fonts |

**GSAP licence:** since version 3.13, GSAP and all its plugins (SplitText, DrawSVG) are free, including for commercial use. The only exclusion is products that compete with Webflow, which does not apply here.

### 2.4 The domain (checked 8 Dec 2026)

| Record | Current value |
|---|---|
| Nameservers | `aurora.dns-parking.com`, `nebula.dns-parking.com` (these mean Hostinger) |
| A `@` | `2.57.91.91` (page title: "Parked Domain name on Hostinger DNS system") |
| `www` | Alias (CNAME) of `forkya.in` |
| MX (email) | **None** |
| TXT | **None** |

There is no email on this domain, so changing these records breaks nothing. **Keep this table:** it is the rollback information.

### 2.5 The computer this was planned on

- Windows 11, with Git Bash and PowerShell available
- Node **22.19.0**, npm **10.9.3**
- `git` installed
- GitHub CLI `gh` installed and logged in
- **No Python** (so use `npx serve`, not `python -m http.server`)
- **No Vercel CLI** (not needed if Vercel is set up from the dashboard)

---

## 3. Audit results

### 3.1 What is already good (keep it)

- **Fully static:** 2 HTML pages, 1 CSS file, 1 JS file and images. No server code, database, API, build step or environment variables.
- **No secrets** anywhere in the code.
- **All 14 local file links** and **all 9 code-built dish image names** resolve.
- **SVGs are clean:** no scripts and no outside links.
- **Images are already optimised:** WebP at sensible sizes.
- **Safe:** customer input only goes into the WhatsApp link, through `encodeURIComponent`. All HTML is built from the fixed menu data, so there is no injection risk.
- **Reduced-motion users** get the static page. Dish cards work from the keyboard, popups use the native `<dialog>`, and form fields have labels.
- **The design and animation are finished work.** Do **not** redesign or restyle anything. Change only what this plan lists.

### 3.2 Findings

Each finding lists where it is, what goes wrong, and which step fixes it. **High** = must fix before launch. **Medium** = should fix before launch. **Low** = can wait.

| ID | Level | Finding | Where | What goes wrong | Fixed in |
|---|---|---|---|---|---|
| H1 | High | WhatsApp buttons have `href="#"`; the real link is only added by JavaScript | `index.html` 35, 48, 104; `menu.html` 36, 60; `main.js` 22 | On a slow phone, or if the script fails, tapping "Order" does nothing | Step 2.2 |
| H2 | High | The page freezes behind the loader if any one library fails to load | `main.js` 139–142 | Only `window.gsap` is checked. If Lenis, SplitText or DrawSVG is missing, an error stops the script, and the full-screen loader (`z-index:100; pointer-events:all`) never hides | Step 2.3 |
| H3 | High | The cart is emptied the moment WhatsApp is opened | `main.js` 103–104 | If the WhatsApp window is blocked (in-app browsers such as Instagram's, *not verified*), the order is lost | Step 2.4 |
| M1 | Medium | No Open Graph tags | `<head>` of both pages | Sharing `forkya.in` in WhatsApp or Instagram shows no preview card | Step 2.6 |
| M2 | Medium | No `404.html`, `robots.txt`, `sitemap.xml` or canonical link | — | Plain Vercel error page; weaker search results | Steps 2.6, 2.7 |
| M3 | Medium | Home page numbers are typed in by hand | `index.html` 78, 93–95 | "9 bowls / ₹139 / 44g" will be wrong after a menu change | Step 2.8 |
| M4 | Medium | The favicon is SVG only | `<head>` of both pages | No icon for iPhone "Add to Home Screen" | Step 2.6 |
| M5 | Medium | "PCOS-conscious option" health wording | `main.js` 6, 16 | The client must approve the wording (Indian food advertising rules; *not legal advice*) | Decision D8 |
| L1 | Low | The 45 KB logo SVG is inline in both pages | Line 17 of both pages | Cannot be cached between pages | Section 15 |
| L2 | Low | Fonts load from Google | `<head>` | Extra third party; slightly slower | Section 15 |
| L3 | Low | The phone field says "10-digit" but accepts 10–15 characters | `pattern`/`title` in both pages | Confusing message | Step 2.9 |
| L4 | Low | Details are saved in the browser with no notice | Cart form | Privacy courtesy | Step 2.9 |
| L5 | Low | No visitor statistics | — | No data on visits or clicks | Section 15 |
| L6 | Low | `.dish .no{display:none}` appears twice | `style.css` 199, 235 | Cosmetic only | Step 2.9 |
| L7 | Low | "© 2026" is typed in by hand | Footer of both pages | Out of date next year | Step 2.9 |

---

## 4. Decisions needed before starting

Fill in the **Answer** column. Phases 1–4 need D1–D3. Launch (Phases 5–7) needs D4.

| # | Question | Recommendation | Answer |
|---|---|---|---|
| D1 | Which GitHub account or organisation owns the repo? | A company or client organisation (not a personal account). Name it `forkya-website` and make it **private**. | **Decided 8 Dec 2026:** the user's personal GitHub account, private repo `forkya-website`. |
| D2 | Which Vercel account or team? | **Vercel Pro** (about $20 per user per month) on the client's or company's team. The free Hobby plan is for **non-commercial use only**, and an ordering site is commercial. | **Decided 8 Dec 2026: Cloudflare Pages (free, commercial use allowed) instead of Vercel.** See section 4A. |
| D3 | Who has the Hostinger login for `forkya.in`? | Needed in Phase 5 | |
| D4 | Is **+91 81478 41485** the correct WhatsApp (Business) number? | Confirm with the client | Confirmed 8 Dec 2026; **changed to +91 70121 69990 on 9 Dec 2026** (user). |
| D5 | Main address: `forkya.in` or `www.forkya.in`? | `forkya.in`; `www` redirects to it | |
| D6 | Which short links? | `/order`, `/whatsapp`, `/wa`, `/instagram`. Optional per-dish links: `/order/<dish>`. | |
| D7 | Clean URLs (`forkya.in/menu`) or keep `menu.html`? | Clean URLs | |
| D8 | Who approves the "PCOS-conscious option" wording? | The client | |
| D9 | Business address and opening hours (for Google results, optional)? | Only needed for the optional structured data | |
| D10 | Delivery fee, minimum order, delivery area? | The order message has none today. Ask the client whether the site should mention them. | |
| D11 | Who supplies the link-preview image (1200×630) and app icon? | Generate placeholders from existing images (step 2.6); the designer can replace them later | |

**Note on D2, Vercel's free Hobby plan:**
- **It works technically.** Its limits (bandwidth, requests) are far more than this site needs, and custom domains and HTTPS are included.
- **The catch is the terms.** Vercel says Hobby is for personal, non-commercial use. A restaurant site that takes orders is commercial. Vercel can pause or remove a project that breaks the terms, and the site would go offline.
- **Private repo:** Hobby only deploys commits from the account owner. If anyone else pushes to the private repo, Vercel will not deploy their commit. Today only one person pushes, so this is fine.
- **Free options that allow commercial use:** Cloudflare Pages and Netlify's free plan. The same repo and the same `public/` folder work on either. Only `vercel.json` would be replaced by their own redirect file (`_redirects`, plus `_headers` for the headers).
- **Upgrade path:** start on Hobby and move to Pro later. This needs no code change; upgrade the account and the project stays.

---

## 4A. Hosting decision: Cloudflare Pages (replaces Vercel)

**Decided 8 Dec 2026.** The site is hosted on **Cloudflare Pages, Free plan**. It is free and allows commercial use, with unlimited static requests and bandwidth and 500 builds per month.

This replaces everything Vercel-specific in this plan:
- **Section 8 (`vercel.json`):** replaced by `public/_redirects` and `public/_headers`. Do not create `vercel.json`.
- **Section 9 (Vercel project):** replaced by step 4A.2.
- **Section 10 (domain):** replaced by steps 4A.3–4A.5. **Note:** Cloudflare needs the domain's nameservers moved to Cloudflare, because Pages can only use a root domain (`forkya.in`) that is active on Cloudflare. That is fine here: the domain has no email or other records to keep (section 2.4).
- **Everything else stays the same:** the Phase 2 code changes, the tests and the README.
- **Wording to change:** wherever this plan says "Vercel preview", read "Cloudflare Pages preview". In section 14, "Instant Rollback" becomes Pages → Deployments → "Rollback to this deployment".

> **Update, 8 Dec 2026: deployed as a Cloudflare *Worker* with static assets, not a Pages project.**
> - **Why:** the dashboard's "Create app" flow now creates a Worker. Static asset requests on Workers are free and unlimited, commercial use is allowed, and `_redirects` and `_headers` work the same way.
> - **Settings file:** `wrangler.jsonc` in the repo root, which publishes **only** `public/`.
>   - `"name": "forkya-website"` must match the project name in the dashboard.
>   - `html_handling: "auto-trailing-slash"` makes `/menu` serve `menu.html` and redirects `/menu.html` to `/menu`.
>   - `not_found_handling: "404-page"` serves `public/404.html` once it exists.
> - **Dashboard values:** Build command **empty**. Deploy command `npx wrangler deploy`. Non-production branch deploy command `npx wrangler versions upload` (for preview builds).
> - **Live address:** `https://forkya-website.<account-subdomain>.workers.dev`.
> - **Custom domain:** Worker → Settings → **Domains & Routes** → Add → Custom domain → `forkya.in`, and `www.forkya.in`. This replaces step 4A.5 point 1. The domain still has to be active on Cloudflare first (steps 4A.3–4A.4).
> - **Rollback:** Worker → **Deployments** → choose an earlier version → **Rollback**.
>
> Steps 4A.2 and 4A.5 below describe the Pages way and are kept for reference.

### 4A.1 Settings files (inside `public/`; Cloudflare reads them and never serves them)

| File | Purpose |
|---|---|
| `public/_redirects` | Short links `/order`, `/whatsapp` and `/wa` go to WhatsApp with the greeting; `/instagram` goes to Instagram. All are 302 (temporary). |
| `public/_headers` | Security headers (nosniff, Referrer-Policy, Permissions-Policy with `geolocation=(self)`, CSP) and a 7-day cache for `/img/*` |

Built-in Pages behaviour, so no settings are needed:
- `/menu.html` redirects to `/menu`, and `/menu` serves `menu.html`.
- `404.html` (step 2.7) is used for unknown addresses.
- HTTPS is automatic.

Two follow-ups in `_headers`:
- After step 2.3 moves the libraries into `/vendor/`, remove `https://cdn.jsdelivr.net` from `script-src`.
- Add `/vendor/*` with `Cache-Control: public, max-age=31536000, immutable`.

### 4A.2 Create the Pages project (Cloudflare dashboard)

1. Go to **Compute (Workers & Pages)** → **Create** (or "Create app" on the home page).
2. Choose the **Pages** option, then **Import an existing Git repository**.
   - In the current dashboard the default flow is for Workers. Look for the **Pages** tab or a "Looking to deploy Pages? Get started" link.
3. Connect GitHub. This installs the Cloudflare GitHub app. Give it access to **only** `Rahulph-2001/forkya-website`.
4. Build settings:

| Setting | Value |
|---|---|
| Project name | `forkya` (gives `forkya.pages.dev`) or `forkya-website` |
| Production branch | `main` |
| Framework preset | **None** |
| Build command | *(leave empty)* |
| Build output directory | `public` |
| Root directory | *(leave empty)* |
| Environment variables | none |

5. **Save and Deploy.** The site goes live at `https://<project>.pages.dev`.
6. Every other branch gets a preview URL, `https://<branch>.<project>.pages.dev`. Use these to check each pull request on a phone.

### 4A.3 Add `forkya.in` to Cloudflare

1. On the dashboard home, use **Add a domain** → type `forkya.in` → choose the **Free** plan.
2. Cloudflare imports the existing DNS records. **Delete** the parking records it found: A `@ → 2.57.91.91` and `www → forkya.in`. Add nothing else; step 4A.5 adds the records.
3. Cloudflare shows **two nameservers** (for example `xxx.ns.cloudflare.com` and `yyy.ns.cloudflare.com`). Copy them exactly.

### 4A.4 Change the nameservers at Hostinger

1. Go to hPanel → **Domains** → `forkya.in` → **DNS / Nameservers** → **Change nameservers** → "Use custom nameservers" → enter the two Cloudflare nameservers → Save.
2. If DNSSEC is on at Hostinger, turn it **off** first. If it stays on, the domain can stop working after the switch.
3. Wait until Cloudflare marks the domain **Active**. You will get an email. This is usually under an hour and at most 24 hours.
4. Check with: `nslookup -type=NS forkya.in`. It should list the `*.ns.cloudflare.com` names.

### 4A.5 Connect the domain to the Pages project

1. Pages project → **Custom domains** → **Set up a custom domain** → `forkya.in` → Activate. Cloudflare creates the DNS record by itself.
2. Repeat for `www.forkya.in`.
3. Send `www` to the main address: in the `forkya.in` zone, go to **Rules** → **Redirect Rules** (or "Rules → Templates") → **"Redirect from WWW to root"** → deploy. This makes `https://www.forkya.in/*` redirect (301) to `https://forkya.in/*`.
4. **SSL/TLS** → Edge Certificates → turn **Always Use HTTPS** on.
5. Leave Rocket Loader and other features that inject scripts **off**. The CSP would block them, and the site does not need them.

### 4A.6 Rollback for Cloudflare

| Problem | What to do |
|---|---|
| Bad code change | Pages → Deployments → pick the last good deployment → **Rollback** |
| Domain problem | At Hostinger, put back nameservers `aurora.dns-parking.com` and `nebula.dns-parking.com`. The site stays reachable at `*.pages.dev`. |

---

## 5. Final target layout

### 5.1 Project folder (on this computer)

`d:\Downloads\forkya-website\` is the project folder **and** the Git repository root:

```
d:\Downloads\forkya-website\
├── .git/
├── .gitignore
├── CLAUDE.md                 short notes for Claude Code sessions in this folder
├── IMPLEMENTATION-PLAN.md    this file (later moved to docs/)
├── README.md                 how to run, edit, deploy and roll back (written in Phase 7)
├── vercel.json               Vercel settings, short links, headers
├── drive-original/           untouched Drive copy; NOT committed (in .gitignore)
├── tools/                    one-off helper scripts, not deployed
│   └── make-images.mjs       makes og-image.jpg and the PNG icons (step 2.6)
├── docs/
│   └── AUDIT-AND-PLAN.md     first version of the plan, kept for history
└── public/                   THE WEBSITE: the only folder Vercel serves
    ├── index.html
    ├── menu.html
    ├── 404.html              new
    ├── style.css
    ├── main.js
    ├── robots.txt            new
    ├── sitemap.xml           new
    ├── vendor/
    │   ├── gsap-3.13.0/      gsap.min.js, ScrollTrigger.min.js, SplitText.min.js, DrawSVGPlugin.min.js
    │   └── lenis-1.1.20/     lenis.min.js
    └── img/
        ├── (14 existing files, unchanged)
        ├── og-image.jpg          new, 1200×630, under 300 KB
        ├── apple-touch-icon.png  new, 180×180
        └── favicon-32.png        new, 32×32
```

**Why `public/`:** Vercel serves only that folder, so `README.md`, `docs/`, `tools/`, `CLAUDE.md` and `vercel.json` are never visible on the website.

### 5.2 Hosting flow

```
GitHub repo (main branch)  ──push──▶  Vercel (Production)  ──▶  https://forkya.in
       │                                    ▲
       └── pull request ──▶ Vercel Preview (its own test URL, checked on a phone before merging)

Hostinger DNS:  A @ → Vercel IP     CNAME www → Vercel     (nameservers stay at Hostinger)
```

### 5.3 Final web addresses

| Address | Result |
|---|---|
| `https://forkya.in/` | Home |
| `https://forkya.in/menu` | Menu |
| `https://forkya.in/order`, `/whatsapp`, `/wa` | Redirect (307) to WhatsApp with "Hi FORKYA! I'd like to place an order." |
| `https://forkya.in/instagram` | Redirect (307) to Instagram |
| `https://www.forkya.in/*` | Redirect (308) to `https://forkya.in/*` |
| `http://…` | Redirect to `https://…` (automatic on Vercel) |
| `/menu.html`, `/index.html` | Redirect to `/menu` and `/` (because of `cleanUrls`) |
| Anything else | `404.html` |

---

## 6. Phase 1: Create the project and the Git repository

**Needs:** D1 answered. **Time:** about 1 hour.

### Step 1.1: Check the starting state

```bash
cd /d/Downloads/forkya-website
ls drive-original drive-original/img      # expect 5 files + img/ with 14 files
git --version && node --version && gh auth status
```

If `drive-original/` is missing, download it again with the commands in Appendix A.

### Step 1.2: Create the folders and copy the site, unchanged

```bash
cd /d/Downloads/forkya-website
mkdir -p public docs tools
cp -r drive-original/img drive-original/index.html drive-original/menu.html \
      drive-original/style.css drive-original/main.js public/
mv AUDIT-AND-PLAN.md docs/
```

`drive-original/README.md` is not copied into `public/`. Its notes are replaced by the new root `README.md` written in Phase 7.

### Step 1.3: Create `.gitignore`

```
drive-original/
node_modules/
.vercel/
.DS_Store
Thumbs.db
*.log
```

### Step 1.4: First commit: the baseline, exactly as it came from Drive

```bash
git init -b main
git add .gitignore public docs IMPLEMENTATION-PLAN.md CLAUDE.md
git commit -m "Import Forkya site from Google Drive, unchanged"
```

This commit must contain the Drive files **without any edits**, so every later change shows up clearly in history.

### Step 1.5: Create the GitHub repo (private) and push

Use the owner from D1:

```bash
gh repo create <OWNER>/forkya-website --private --source . --remote origin --push
```

### Step 1.6: Tell the designer

**Git is now the source of truth.** Edits made in the Drive will no longer reach the website. Optionally, set the Drive folder to "Restricted".

### Step 1.7: Way of working from here

- One branch and one pull request per change, for example:
  - `fix/whatsapp-static-links`
  - `fix/loader-safety`
  - `fix/order-handoff`
  - `feat/seo-meta`
  - `feat/404-robots-sitemap`
  - `feat/clean-urls`
  - `feat/menu-stats`
  - `chore/small-fixes`
  - `chore/vercel-config`
- Each pull request gets a Vercel preview link once Phase 4 is done. Check it on a real phone before merging.
- Do not push straight to `main` after the first commit.

### Local preview (any time)

```bash
npx serve public -l 8000      # then open http://localhost:8000
```

- `serve` supports clean URLs (`/menu`).
- The redirects and headers in `vercel.json` only work on Vercel, so test them on a preview deployment.
- Double-clicking `index.html` will **not** work after step 2.5, because the paths become absolute.

---

## 7. Phase 2: Code changes (exact edits)

**Time:** 4–6 hours. **Rules:**
- Change nothing that is not listed here.
- Keep the design, colours, text and animations exactly as they are.
- Line numbers refer to the **original** Drive files. After each edit, search for the text rather than trusting the line numbers.

The WhatsApp greeting link, used in several places:

```
https://wa.me/918147841485?text=Hi%20FORKYA!%20I%27d%20like%20to%20place%20an%20order.
```

### Step 2.1: Branch per step

```bash
git switch -c fix/whatsapp-static-links    # and so on, one per step
```

### Step 2.2: H1, static WhatsApp links

In **all 5** `<a class="btn … wa" href="#" …>` tags (`index.html` lines 35, 48, 104; `menu.html` lines 36, 60):
- replace `href="#"` with the greeting link above;
- keep `target="_blank" rel="noopener"`.

Keep `main.js` line 22 as it is, as a backup. It sets the same link.

**Check:**
- `grep -n 'href="#"' public/*.html` returns nothing.
- With JavaScript turned off in the browser, every Order button opens WhatsApp.

### Step 2.3: H2, the page must never freeze

**a) Download the libraries into the repo:**

```bash
cd /d/Downloads/forkya-website
mkdir -p public/vendor/gsap-3.13.0 public/vendor/lenis-1.1.20
for f in gsap ScrollTrigger SplitText DrawSVGPlugin; do
  curl -fsSL "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/$f.min.js" -o "public/vendor/gsap-3.13.0/$f.min.js"
done
curl -fsSL "https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js" -o "public/vendor/lenis-1.1.20/lenis.min.js"
ls -l public/vendor/*/
```

The expected sizes are 72,435 / 44,157 / 7,247 / 4,351 / 14,242 bytes.

**b) Replace the 5 CDN `<script>` tags** (`index.html` 138–142, `menu.html` 94–98) with:

```html
<script src="/vendor/gsap-3.13.0/gsap.min.js"></script>
<script src="/vendor/gsap-3.13.0/ScrollTrigger.min.js"></script>
<script src="/vendor/gsap-3.13.0/SplitText.min.js"></script>
<script src="/vendor/gsap-3.13.0/DrawSVGPlugin.min.js"></script>
<script src="/vendor/lenis-1.1.20/lenis.min.js"></script>
<script src="/main.js"></script>
```

**c) In `main.js`, replace line 139** (`if (matchMedia(...).matches || !window.gsap) $('.loader').classList.add('done'); else {`) and wrap the whole animation block (lines 140–295) like this:

```js
// ---------- Motion: only if every library loaded; never leave the loader on screen ----------
const loaderEl = $('.loader');
const libsOK = ['gsap', 'ScrollTrigger', 'SplitText', 'DrawSVGPlugin', 'Lenis'].every(k => window[k]);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let introTL = null;   // set inside the block below so the safety timer can finish it

const showStaticPage = () => {
  try {
    window.ScrollTrigger?.getAll().forEach(t => t.kill(true));   // undo pins/spacers
    window.gsap?.globalTimeline.clear();
    window.gsap?.set('.hero-logo, .hero-logo svg, .tagline, .bowl, .bowl img, .hero-cta > *, .reveal, .mask > span, .step h3, .step p, .gcard, .cat, .dish', { clearProps: 'all' });
  } catch (e) {}
  loaderEl?.classList.add('done');
};

if (reduceMotion || !libsOK) showStaticPage();
else {
  try {
    /* ... original lines 141–294, unchanged, except:
         const intro = gsap.timeline(...)   →   const intro = introTL = gsap.timeline(...)
    */
  } catch (err) {
    console.error('Forkya motion failed, showing static page', err);
    showStaticPage();
  }
}

// Safety net: after 8 s the loader must be gone, whatever happened.
setTimeout(() => {
  if (!loaderEl || loaderEl.classList.contains('done')) return;
  if (introTL) introTL.progress(1);      // finish the intro normally (also starts the hero intro)
  if (!loaderEl.classList.contains('done')) showStaticPage();
}, 8000);
```

**Check:**
- **Normal load:** the intro looks exactly as before.
- **Blocked library:** in DevTools → Network, right-click `lenis.min.js` → "Block request URL" and reload. There should be no frozen loader, and the page must be usable.
- Repeat the blocked-library check for `SplitText.min.js`.
- **Reduced motion:** the static page shows.
- **Slow 3G** (DevTools throttling): the loader disappears within 8 seconds at the latest.

### Step 2.4: H3, safe WhatsApp hand-off (never lose an order)

**a) Markup.** In both pages, inside `<dialog id="cart">` → `<form>`, add this right after the `<header>…</header>` line:

```html
<div class="sent" hidden>
  <p class="sent-t display">Order sent?</p>
  <p>Finish sending the message in WhatsApp. If WhatsApp didn’t open, tap the button below.</p>
  <a class="btn wide" data-sent-link href="#" target="_blank" rel="noopener">Open WhatsApp again <span class="dot"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span></a>
  <button type="button" class="btn light wide" data-new-order>Yes, start a new order</button>
</div>
```

**b) CSS** (add to `style.css` next to the other `#cart` rules):

```css
#cart .sent{display:flex;flex-direction:column;gap:14px}
#cart .sent[hidden]{display:none}
#cart .sent-t{font-size:clamp(26px,7vw,34px);color:var(--citron)}
#cart.is-sent .items,#cart.is-sent .sum,#cart.is-sent fieldset,#cart.is-sent [type=submit]{display:none}
```

**c) JS.** In `main.js`, replace the submit handler (lines 95–105) with:

```js
const sentBox = cartUI.querySelector('.sent');
const setSent = url => {                       // url = pending WhatsApp link, or null to clear
  url ? sessionStorage.setItem('fk-sent', url) : sessionStorage.removeItem('fk-sent');
  cartUI.classList.toggle('is-sent', !!url);
  sentBox.hidden = !url;
  if (url) sentBox.querySelector('[data-sent-link]').href = url;
};
cartUI.querySelector('form').addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const msg = [ /* unchanged message lines */ ].join('\n');
  localStorage.setItem('fk-me', JSON.stringify({ name: f.name, phone: f.phone, location: f.location, address: f.address }));
  const url = wa(msg);
  setSent(url);                                  // cart is kept until the customer confirms
  if (matchMedia('(pointer: coarse)').matches) location.href = url;   // phones: same tab, most reliable in in-app browsers
  else window.open(url, '_blank', 'noopener');                        // desktop: new tab, cart drawer stays open
});
sentBox.querySelector('[data-new-order]').addEventListener('click', () => {
  cart = {}; setSent(null); render(); cartUI.close();
});
// Coming back from WhatsApp (new load or back/forward cache): ask whether the order was sent.
const resumeSent = () => { const u = sessionStorage.getItem('fk-sent'); if (u) { setSent(u); if (!cartUI.open) cartUI.showModal(); } };
resumeSent();
addEventListener('pageshow', e => { if (e.persisted) resumeSent(); });
```

Also make sure that changing the cart (+/−) while in the "sent" state calls `setSent(null)`, so an edited order can be sent again. Add `setSent(null);` at the start of the `[data-d]` click handler, inside `if (b)`.

**Check:**
- **Android Chrome:** send an order, WhatsApp opens with the full message, come back, and "Order sent?" shows. "Start a new order" empties the cart.
- **iPhone Safari:** the same.
- **Instagram in-app browser** (open the site from the Instagram bio): the same, *or* "Open WhatsApp again" works.
- **Desktop:** a new tab opens WhatsApp Web, and the drawer shows "Order sent?".

### Step 2.5: Clean URLs and absolute paths (if D7 = clean URLs)

**a) Links:**
- `index.html` lines 29 and 31: `href="index.html"` → `href="/"`.
- `menu.html` lines 30 and 32: `href="index.html"` → `href="/"`.
- `menu.html` line 33: `href="menu.html"` → `href="/menu"`.
- `index.html` lines 32, 49 and 87: `href="menu.html"` → `href="/menu"`.
- `main.js` line 29 (the "Full menu" card): `href="menu.html"` → `href="/menu"`.

**b) Asset paths in both HTML pages:**
- `href="style.css"` → `href="/style.css"`
- `href="img/fork-o.svg"` → `href="/img/fork-o.svg"`
- every `src="img/…"` → `src="/img/…"`
- In `main.js` line 18, ``img/${no}_…`` → ``/img/${no}_…``.
- `style.css` `url(img/…)` stays as it is; it is relative to `/style.css`.

**c) Page transition.** In `main.js` line 169, the selector `'a[href$=".html"], a[href*=".html#"]'` no longer matches the new links. Change it to:

```js
$$('a[href="/"], a[href^="/menu"]').forEach(a => a.addEventListener('click', e => {
```

The rest of the handler stays the same. Never add the short links (`/order` etc.) to this selector: they leave the site.

**Check:**
- Home ↔ Menu still plays the coral sweep transition.
- `/menu.html` redirects to `/menu` on the preview.
- Images load on `/menu`.

### Step 2.6: M1 + M4, link preview, canonical and icons

**a) Make the images.** Use the one-off script `tools/make-images.mjs`. It uses `sharp` through `npx`, so nothing is added to the site:

```js
// Run: npx -y -p sharp@0.33 node tools/make-images.mjs   (from the repo root)
import sharp from 'sharp';
// Link preview: hero photo cropped to 1200×630.
await sharp('public/img/hero.webp').resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82 }).toFile('public/img/og-image.jpg');
// Icons: fork-O mark on cream circle background.
const icon = size => sharp({ create: { width: size, height: size, channels: 4, background: '#FBF8EE' } })
  .composite([{ input: await sharp('public/img/fork-o.svg').resize(Math.round(size * .78)).png().toBuffer(), gravity: 'center' }]).png();
await (await icon(180)).toFile('public/img/apple-touch-icon.png');
await (await icon(32)).toFile('public/img/favicon-32.png');
```

- If `npx -p` cannot resolve `sharp` for the ES module import, run `npm i --no-save sharp` in a temporary folder and run the script from there.
- Check that `og-image.jpg` is under 300 KB.
- Look at all three images. If they do not look right, ask the designer (D11).
- **Note:** `fork-o.svg` uses `currentColor`. If the mark renders black, set the fill to coral `#F65B62` in a copy before converting.

**b) Add to `<head>` in `index.html`** (after `<meta name="theme-color">`):

```html
<link rel="canonical" href="https://forkya.in/">
<link rel="icon" href="/img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Forkya">
<meta property="og:title" content="Forkya · Good food. Good vibes.">
<meta property="og:description" content="Balanced bowls in Kochi. Premium ingredients, balanced nutrition, honest prices. Order on WhatsApp.">
<meta property="og:url" content="https://forkya.in/">
<meta property="og:image" content="https://forkya.in/img/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
```

**c) Same in `menu.html`, with these differences:**
- canonical and `og:url`: `https://forkya.in/menu`
- `og:title`: `Menu · Forkya`
- `og:description`: `Rice & grain bowls and fresh salad bowls in Kochi, from ₹139. Order on WhatsApp.`

Keep the existing SVG icon line, `<link rel="icon" href="/img/fork-o.svg">`, as well.

**Note:** WhatsApp caches link previews. Test the preview with a new link (for example `https://forkya.in/?v=1`) after launch.

### Step 2.7: M2, 404 page, robots.txt, sitemap.xml

**`public/404.html`:**
- Use absolute paths (`/style.css`, `/img/…`).
- Do **not** load `main.js`: it expects the loader and cart markup.
- Starting point:

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found · Forkya</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#17392D">
<link rel="icon" href="/img/fork-o.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Fredoka:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<main class="page-head" style="min-height:80svh;align-items:center">
  <div>
    <p class="kicker">404</p>
    <h1 class="display">This bowl<br><em>isn’t on the menu.</em></h1>
    <p style="margin:24px 0;display:flex;gap:10px;flex-wrap:wrap">
      <a class="btn" href="/menu">See the menu</a>
      <a class="btn ghost" href="/">Home</a>
      <a class="btn light" href="https://wa.me/918147841485?text=Hi%20FORKYA!%20I%27d%20like%20to%20place%20an%20order." target="_blank" rel="noopener">Order on WhatsApp</a>
    </p>
  </div>
</main>
</body>
</html>
```

**`public/robots.txt`:**

```
User-agent: *
Allow: /
Sitemap: https://forkya.in/sitemap.xml
```

**`public/sitemap.xml`:**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://forkya.in/</loc></url>
  <url><loc>https://forkya.in/menu</loc></url>
</urlset>
```

If D7 = keep `.html`, use `/menu.html` in the sitemap, canonical links and `og:url`.

### Step 2.8: M3, home page numbers from the menu data

**a) In `index.html`:**
- Line 78: change `<p>9 bowls. Rice, grain or salad.</p>` to `<p><span data-stat="bowls">9</span> bowls. Rice, grain or salad.</p>`.
- Lines 93–95: add `data-stat="bowls"`, `data-stat="from"` and `data-stat="protein"` to the three `<b data-n=…>` elements.

**b) In `main.js`, right after the `MENU` constant:**

```js
const ALL_DISHES = MENU.flatMap(c => c[2]);
const STATS = {
  bowls: ALL_DISHES.length,
  from: Math.min(...ALL_DISHES.map(d => d[4])),
  protein: Math.max(...ALL_DISHES.map(d => d[8])),
};
document.querySelectorAll('[data-stat]').forEach(el => {
  const v = STATS[el.dataset.stat];
  if (el.dataset.n !== undefined) el.dataset.n = v;           // the counting animation reads data-n
  el.textContent = (el.dataset.pre || '') + v + (el.dataset.post || '');
});
```

This must run **before** the numbers animation block (`// ---------- NUMBERS ----------`). Placing it near the top of the file guarantees that.

**Check:** today's values stay 9 / ₹139 / 44g. Temporarily change one price in `MENU`; the home page should follow.

### Step 2.9: Small fixes (L3, L4, L6, L7)

- **L3:** in both pages, phone input `title="10-digit phone number"` → `title="Phone number, 10–15 digits (spaces and + allowed)"`.
- **L4:** in both pages, add `<p class="fine" style="padding:0">Your details are saved only on this device for your next order.</p>` under the Address field, inside the `<fieldset>`.
- **L6:** delete the first `.dish .no{display:none}` in `style.css` (original line 199). The one in the media query stays.
- **L7:**
  - In both pages, change `<span>© 2026 Forkya</span>` to `<span>© <span data-year>2026</span> Forkya</span>`.
  - In `main.js`, add: `$$('[data-year]').forEach(e => e.textContent = new Date().getFullYear());`

### Step 2.10: Final check of Phase 2

- `npx serve public -l 8000`, then click through every page, button, popup and filter, and send a test order.
- The browser console shows **no errors** on Home, Menu and the 404 page.
- `grep -rn "cdn.jsdelivr" public/` returns nothing.
- `grep -rn 'href="#"' public/` returns nothing.

---

## 8. Phase 3: Vercel configuration (`vercel.json`)

Create `vercel.json` in the **repo root**, on branch `chore/vercel-config`:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": null,
  "buildCommand": "",
  "installCommand": "",
  "outputDirectory": "public",
  "cleanUrls": true,
  "trailingSlash": false,
  "redirects": [
    { "source": "/order",     "destination": "https://wa.me/918147841485?text=Hi%20FORKYA!%20I%27d%20like%20to%20place%20an%20order.", "permanent": false },
    { "source": "/whatsapp",  "destination": "https://wa.me/918147841485?text=Hi%20FORKYA!%20I%27d%20like%20to%20place%20an%20order.", "permanent": false },
    { "source": "/wa",        "destination": "https://wa.me/918147841485?text=Hi%20FORKYA!%20I%27d%20like%20to%20place%20an%20order.", "permanent": false },
    { "source": "/instagram", "destination": "https://www.instagram.com/forkya.in/", "permanent": false }
  ],
  "headers": [
    {
      "source": "/vendor/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    },
    {
      "source": "/img/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=604800" }]
    },
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "geolocation=(self), camera=(), microphone=(), payment=()" },
        { "key": "Content-Security-Policy", "value": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" }
      ]
    }
  ]
}
```

What each part means:
- **No build:** `framework: null` and empty build and install commands tell Vercel to serve `public/` as it is.
- **Short links:** `"permanent": false` gives a **307** (temporary) redirect, so browsers do not cache it forever and the number can be changed later.
- **Content-Security-Policy:**
  - It only allows our own scripts, which works because of step 2.3. If the CDN scripts were still used, the page would break, so step 2.3 must be merged first or together.
  - `'unsafe-inline'` for styles is needed because the pages use `<noscript><style>`, `style="…"` attributes and GSAP inline styles.
  - Google Fonts is allowed. If the fonts are self-hosted later (section 15), remove the two Google entries.
  - `geolocation=(self)` keeps "Use my current location" working.
- **Caching:** vendor files are versioned by folder name, so they are cached for a year. Images are cached for a week. **Rule: if you replace an image, give it a new file name**, or visitors may see the old one for up to 7 days. HTML, CSS and JS use Vercel's default, which always checks for a new version.
- **If D7 = keep `.html`:** set `"cleanUrls": false` and skip step 2.5.
- **Optional per-dish short links (D6).** Add this redirect:
  `{ "source": "/order/:dish", "destination": "https://wa.me/918147841485?text=Hi%20FORKYA!%20I%27d%20like%20to%20order%3A%20:dish", "permanent": false }`
  The message then contains the slug, for example `quinoa-club`. Test it before relying on it.

---

## 9. Phase 4: Create the Vercel project and test the preview

**Needs:** D2. **Time:** about 30 minutes plus testing. This is done in the **Vercel dashboard** by the account owner; no CLI is needed.

1. https://vercel.com → the team from D2 → **Add New… → Project**.
2. **Import Git Repository** → connect GitHub if asked → choose `forkya-website`.
   - If the repo is in an organisation, the Vercel GitHub app must be allowed on that organisation.
3. Settings on the import screen:

| Setting | Value |
|---|---|
| Framework Preset | **Other** |
| Root Directory | `./` (repo root) |
| Build Command | empty (override on, leave blank) |
| Output Directory | `public` |
| Install Command | empty (override on, leave blank) |
| Environment Variables | **none** (the site has no secrets) |

4. **Deploy.** The site goes live at something like `forkya-website.vercel.app` (or `forkya-website-<team>.vercel.app`).
5. Project → Settings → Git: **Production Branch = `main`**. Preview deployments are on for all other branches and pull requests (the default).
6. Optional: Settings → Deployment Protection. Vercel can password-protect preview links, which is useful while building.
7. Run the **full test list (section 13)** on the `.vercel.app` address. **Do not touch DNS until everything passes.**

**If using the CLI instead** (not installed today): `npm i -g vercel`, `vercel login`, `vercel link`, then `vercel` for a preview or `vercel --prod` for production. The dashboard Git import is still recommended, because then every push deploys automatically.

---

## 10. Phase 5: Connect the domain `forkya.in`

**Needs:** D3, D5, and a fully passing preview. **Time:** about 30 minutes of work, plus DNS wait (usually minutes, at most 48 hours).

### Step 5.1: In Vercel

Project → Settings → **Domains**:
1. Add `forkya.in` → choose **"Redirect www.forkya.in to forkya.in"** if offered (or add `www.forkya.in` separately with Redirect to `forkya.in`, 308).
2. Vercel now shows the DNS records it needs, with an "Invalid Configuration" warning. **Copy the exact values shown.** They are usually:
   - `A @ 76.76.21.21`
   - `CNAME www cname.vercel-dns.com`
   Newer projects may show a different IP or a project-specific CNAME. Always use what the screen shows.

### Step 5.2: In Hostinger (keep Hostinger's nameservers; only change records)

hPanel → **Domains** → `forkya.in` → **DNS / Nameservers** → **DNS records**:
1. **Delete:**
   - A record `@` → `2.57.91.91`
   - any AAAA record on `@`
   - the `www` CNAME/alias that points to `forkya.in` (or to parking)
2. **Add:**
   - Type `A`, Name `@`, Points to: the Vercel IP from step 5.1, TTL default (or the lowest allowed).
   - Type `CNAME`, Name `www`, Target: the Vercel value from step 5.1, TTL default.
3. Do **not** add MX records. There is no email today. If email is wanted later, add it at Hostinger; it does not affect Vercel.
4. *Not verified:* whether `forkya.in` is attached to a Hostinger hosting plan or a "parking" feature that recreates the parking record. If the old A record comes back, detach the domain from parking or hosting in hPanel.

### Step 5.3: Wait and check

```bash
nslookup forkya.in            # should show the Vercel IP, not 2.57.91.91
nslookup www.forkya.in        # should show the Vercel CNAME
curl -sI https://forkya.in | head -3
curl -sI https://www.forkya.in | head -5     # expect 308 → https://forkya.in/
```

When Vercel shows **"Valid Configuration"**, it issues the SSL certificate automatically, usually within minutes. There are no CAA records today, so nothing blocks the certificate.

**Why not move the nameservers to Vercel?** It works too, but then every DNS record lives at Vercel. Changing two records at Hostinger is simpler and easy to undo.

---

## 11. Phase 6: WhatsApp short links and QR code

The short links come from `vercel.json` (Phase 3). Test them on Android and iPhone:

| Link | Expected |
|---|---|
| `forkya.in/order` | WhatsApp opens a chat with +91 81478 41485 with "Hi FORKYA! I'd like to place an order." |
| `forkya.in/whatsapp` | Same |
| `forkya.in/wa` | Same |
| `forkya.in/instagram` | Instagram profile `@forkya.in` |

**Uses:**
- Instagram bio: `forkya.in` (site) or `forkya.in/order` (straight to WhatsApp).
- Packaging and flyers: a QR code pointing to `https://forkya.in/order`. Make it with any QR generator, or `npx -y qrcode -o tools/qr-order.png "https://forkya.in/order"`, and keep it outside `public/`.
- Because the QR code points to our domain and not to `wa.me` directly, the number can be changed later in `vercel.json` without reprinting.

---

## 12. Phase 7: Launch, handover and README

1. Run the **full test list (section 13)** on `https://forkya.in`.
2. Paste `https://forkya.in/?v=1` into a WhatsApp chat and check the preview card (image, title, description).
3. Update the Instagram bio link.
4. Move `IMPLEMENTATION-PLAN.md` into `docs/` and commit.
5. Write `README.md` in the repo root with these sections:
   - **What this is:** the static Forkya site, hosted on Vercel, at `forkya.in`.
   - **Run locally:** `npx serve public -l 8000`.
   - **Change a dish or price:** edit the `MENU` list at the top of `public/main.js`. The field order is `[no, name, product, description, price, veg(1/0), badge, kcal, protein, carbs, fat, fibre]`. Home page numbers update by themselves.
   - **Add or replace a photo:**
     - Name it `NN_name_in_lowercase_with_underscores.webp`, for example `10_new_bowl.webp`, at 900×900 in WebP.
     - It must match the `no` and `name` in `MENU`.
     - When replacing a photo, use a new number or name because of the 7-day image cache, or accept up to 7 days of the old photo.
   - **Change the WhatsApp number:** `main.js` (`wa` function), the 5 order buttons in `index.html` and `menu.html`, `404.html`, and the redirects in `vercel.json`. Search for `918147841485`.
   - **Deploy:** open a pull request → check the preview link → merge to `main` → live in about a minute.
   - **Roll back:** see section 14.
   - **Accounts:** GitHub repo owner, Vercel team, Hostinger (DNS). Write down names only, never passwords.
6. Hand over to the client: the site URL, the short links, the QR code and the README.

---

## 13. Full test list (acceptance criteria)

**Devices and browsers:**
- Android Chrome
- iPhone Safari
- **Instagram in-app browser** (open from the `@forkya.in` bio or a DM)
- **WhatsApp in-app browser** (tap the link inside a chat)
- Facebook in-app browser
- Desktop Chrome, Safari and Edge

| # | Test | Pass when |
|---|---|---|
| T1 | Home loads | Loader plays once per visit (later page loads show only the sweep); no console errors |
| T2 | Menu loads | All 9 dishes with photo, price, nutrition; Veg / Non-veg filter works |
| T3 | Each of the 5 Order buttons | WhatsApp opens a chat with +91 81478 41485 and the greeting text |
| T4 | Order buttons with JavaScript off | Still open WhatsApp (H1) |
| T5 | Cart | Add, remove and change quantities; the bar shows count and total; the cart is kept between Home and Menu and after a reload |
| T6 | Send an order | The WhatsApp message lists every item × quantity = amount, the correct total, name, phone, location and address |
| T7 | Return after sending | "Order sent?" shows; "Start a new order" empties the cart; "Open WhatsApp again" works (H3) |
| T8 | Details remembered | The next order has name, phone, location and address filled in |
| T9 | "Use my current location" | Asks for permission and fills in a `maps.google.com/?q=` link; if refused, shows "Couldn't get location, type it instead" |
| T10 | Dish popup | Opens from card or row, by click or Enter; +/− works; "View your order" opens the cart |
| T11 | Library blocked (DevTools) | The page is usable; no frozen loader (H2) |
| T12 | Slow 3G | The loader is gone within 8 seconds |
| T13 | Reduced motion on | Static page, everything works |
| T14 | `/order`, `/whatsapp`, `/wa`, `/instagram` | Correct redirect (Phase 6) |
| T15 | `http://forkya.in`, `https://www.forkya.in/menu`, `/menu.html`, `/menu/` | All end at `https://forkya.in/menu` (or `/`) |
| T16 | `/does-not-exist` | Forkya 404 page with working buttons |
| T17 | Link preview | Pasting the link into WhatsApp shows `og-image.jpg`, the title and the description |
| T18 | Home page numbers | 9 / ₹139 / 44g (match `MENU`) |
| T19 | Response headers | `curl -sI https://forkya.in` shows the CSP, nosniff, Referrer-Policy and Permissions-Policy headers |
| T20 | Lighthouse (mobile, Chrome DevTools) | Targets: Performance 85+, Accessibility 90+, Best Practices 95+, SEO 95+ (targets only; not measured yet) |
| T21 | `robots.txt`, `sitemap.xml` | Both load and are correct |
| T22 | Keyboard only | Tab reaches nav, buttons, cards, cart and form; Esc closes popups |

---

## 14. Rollback

| Problem | What to do | How long |
|---|---|---|
| A bad code change is live | Vercel → Project → **Deployments** → last good deployment → **⋯ → Instant Rollback**. Then fix it in a new pull request. | Seconds |
| A wrong commit | `git revert <commit>` → pull request → merge | Minutes |
| Domain or SSL problem | In Hostinger, put back A `@ → 2.57.91.91` and CNAME `www → forkya.in` (the values from section 2.4). The site stays reachable at the `.vercel.app` address. | Minutes to hours (DNS) |
| Wrong WhatsApp number | Fix it in the places listed in the README (search for `918147841485`), then merge. The short links update on the next deploy. | Minutes |

---

## 15. Optional later improvements (not needed for launch)

| Item | What | Notes |
|---|---|---|
| Self-host fonts (L2) | Download the Fredoka and DM Sans `woff2` files into `public/fonts/`, add `@font-face` to `style.css`, remove the Google Fonts links, remove the Google entries from the CSP | Faster; no third party |
| Shared logo sprite (L1) | Move the inline `<svg>` sprite (line 17 of both pages) into `public/img/sprite.svg` and use `<use href="/img/sprite.svg#wm">` | Saves about 45 KB on the second page view. Test carefully: the masks inside the sprite must still work. |
| Visitor statistics (L5) | Vercel → Project → **Analytics** → Enable, then add `<script defer src="/_vercel/insights/script.js"></script>` to both pages | No cookies; works with the CSP because it is served from the same site |
| Google business data | JSON-LD `Restaurant` block with name, address, phone, hours, menu URL and price range | Needs D9 |
| Google Search Console | Verify `forkya.in` (DNS TXT record at Hostinger) and submit the sitemap | After launch |
| Per-dish order links | `/order/:dish` redirect (section 8) | D6 |

---

## 16. Timeline and who does what

| Day | Work | Who |
|---|---|---|
| Before Day 1 | Answer D1–D4 (and D5–D11 if possible) | Owner, client |
| Day 1 morning | Phase 1 (repo) and steps 2.2–2.4 (H1–H3) | Developer or Claude |
| Day 1 afternoon | Steps 2.5–2.10; Phase 3 (`vercel.json`) | Developer or Claude |
| Day 1 end | Phase 4: Vercel project, preview test on real phones | Vercel account owner, tester |
| Day 2 morning | Fix anything found; Phase 5 (DNS) | Developer, Hostinger account owner |
| Day 2 afternoon | Phases 6–7: short links, launch tests, README, handover | Developer, tester |

**Total: about 1.5–2 working days.**

**What Claude Code can do in this folder:**
- all file edits, Git commits and branches;
- creating the GitHub repo with `gh` (once D1 is answered);
- writing `vercel.json`, the README and the image script;
- checking DNS and HTTP with `nslookup` and `curl`.

**What needs a person:**
- the Vercel dashboard (login and billing);
- the Hostinger DNS change (login);
- testing on real phones and in-app browsers;
- confirming the WhatsApp number and the wording;
- approving each push, deploy and DNS change.

---

## 17. Not verified

- How the pages look and run in a real browser. The first session read the code and tested links but did not run the pages in a browser. Phase 4 testing covers this.
- How Instagram, Facebook and WhatsApp in-app browsers handle opening WhatsApp (H3). Covered by T7 on real phones.
- Hostinger account settings (parking or hosting attachment). Check during Phase 5.
- That +91 81478 41485 is the WhatsApp Business number (D4).
- The exact Vercel DNS values for this project. Read them from the Vercel Domains screen.
- Lighthouse scores. Measured in T20.
- Whether the health wording is acceptable (D8).

---

## 18. Appendix A: Drive file IDs (to download again)

Use these if `drive-original/` is lost. The folder is public, so no login is needed. Each file downloads with:

```bash
curl -sL -A "Mozilla/5.0" "https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t" -o "<path>"
```

| Path | File ID |
|---|---|
| `index.html` | `1YFYQmxztvQj5kXOxX0IlEj_YouFSPvlt` |
| `main.js` | `1UKWF2JPpyF8TDcjz8BU4Lo4ZAYTqnOxt` |
| `menu.html` | `1IfEYdSMBOnNJShbI_MJb-77LdhLxM2Xd` |
| `README.md` | `1HaN9oFbM7o4lPtINHEoyyff05wYcxzP-` |
| `style.css` | `1DQd58BLuRCpFhK_XZ-eykC4XMKFH_nqy` |
| `img/` (folder) | `1IV-SRFkjW_W3EpTP3_2WohIGfEOjrSFF` |
| `img/01_quinoa_club.webp` | `1GxTPiy-fwtVyQupeYc4Pfzg5rgq4_lvK` |
| `img/02_egg_theory.webp` | `1eLz7Bj7DfNol9qKiQOXFCeqlmST1kkF7` |
| `img/03_med_club.webp` | `1ra9sN_ktJ4qfb10_yyYYM1PtQUAmVFRO` |
| `img/04_green_room.webp` | `1w7AcY5dLRON66evZwejK4RLZfJ3H1jpE` |
| `img/05_pepperd.webp` | `1SknOPoYchiaX7QbDYx5RU7ANWlm9ToYx` |
| `img/06_spaghetti_twist.webp` | `1aL5CBjuMAk7x4sUhPrOUqCi6p-6s7wty` |
| `img/07_fajita_flirt.webp` | `1CNVXOcWgv-CfyzN2GCAIuCgl170w2Rsb` |
| `img/08_garden_glow.webp` | `1bz8q6uQ1l6eYP8KKfiY1vq08JxVw2Ulu` |
| `img/09_garden_grilled.webp` | `1PfJGi_ur_mpSozDrFr-LW8E2IqsMz6-7` |
| `img/fork-o.svg` | `1pzmgL7J4KB-gc3J0XWKr23emf_zCZS_k` |
| `img/hero.webp` | `1NiPSX_dTlhsjTx5Atq17TYR_-KoV0blu` |
| `img/squiggle-hero.svg` | `1h_GLCnUHDUTHanXRJncNXZZtdGJHlp1y` |
| `img/squiggle-petrol.svg` | `1KBxPVVxadsq9f6dGkje-okraUOuHCDPQ` |
| `img/wordmark.svg` | `1NhrYqPTwNFh4vyJHpsmRZZUCwRLZEUC2` |

After downloading, check the sizes against section 2.2. If the Drive files have changed since 8 Dec 2026, compare them with this plan before continuing.

---

## 19. Appendix B: Menu data (from `main.js`, 8 Dec 2026)

| No | Name | Product | Price | Veg | Badge | kcal | Protein | Carbs | Fat | Fibre |
|---|---|---|---|---|---|---|---|---|---|---|
| **Rice & Grain Bowls** | | | | | | | | | | |
| 07 | Fajita Flirt | Chicken Fajita Rice Bowl | ₹219 | No | House favourite | 440 | 33g | 53g | 12g | 6g |
| 01 | Quinoa Club | Quinoa Chicken Bowl | ₹239 | No | PCOS-conscious option | 500 | 44g | 50g | 14g | 9g |
| 02 | Egg Theory | Egg Protein Rice Bowl | ₹159 | No | — | 525 | 36g | 48g | 17g | 9g |
| 03 | Med Club | Mediterranean Chicken Rice Bowl | ₹219 | No | — | 490 | 37g | 48g | 13g | 4g |
| 04 | Green Room | Healthy Vegetable Rice Bowl | ₹149 | Yes | — | 410 | 25g | 48g | 16g | 7g |
| 05 | PepperD | Pepper Chicken Rice Bowl | ₹179 | No | — | 460 | 32g | 48g | 14g | 6g |
| 06 | Spaghetti Twist | Garlic Chicken Spaghetti | ₹239 | No | — | 555 | 43g | 64g | 14g | 7g |
| **Fresh Salad Bowls** | | | | | | | | | | |
| 08 | Garden Glow | Healthy Vegetable Salad | ₹139 | Yes | — | 415 | 23g | 48g | 16g | 14g |
| 09 | Garden Grilled | Grilled Chicken Salad | ₹169 | No | Core | 430 | 34g | 50g | 13g | 15g |

From this data: 9 bowls, lowest price ₹139 (Garden Glow), highest protein 44g (Quinoa Club). These match the numbers on the home page today.

---

## 20. Progress checklist

**Phase 0: Decisions**
- [x] D1 GitHub owner: user's personal account, private repo `forkya-website`
- [x] D2 Hosting: Cloudflare Pages, Free plan (section 4A)
- [ ] D3 Hostinger access
- [x] D4 WhatsApp number confirmed (+91 81478 41485)
- [ ] D5–D11 answered or deferred

**Cloudflare (section 4A; replaces Phases 3–5 below)**
- [x] `_redirects` and `_headers` merged to `main` (PR #1)
- [ ] Pages project created from GitHub, `<project>.pages.dev` works
- [ ] `forkya.in` added to Cloudflare (Free), parking records deleted
- [ ] Hostinger nameservers changed to Cloudflare (DNSSEC off); zone Active
- [ ] Custom domains `forkya.in` and `www.forkya.in`, www → root redirect, Always Use HTTPS

**Phase 1: Repo**
- [x] Folders created, site copied into `public/`
- [x] `.gitignore` and `.gitattributes` (LF line endings; the Drive files used CRLF, content otherwise identical)
- [x] Baseline commit `83780ec` (unchanged Drive files)
- [x] Private GitHub repo created and pushed: https://github.com/Rahulph-2001/forkya-website
- [ ] Designer told: Git is now the source of truth

**Phase 2: Code**
- [ ] 2.2 H1 static WhatsApp links
- [ ] 2.3 H2 self-hosted libraries + loader safety
- [ ] 2.4 H3 safe WhatsApp hand-off
- [ ] 2.5 Clean URLs + absolute paths
- [ ] 2.6 Open Graph, canonical, icons
- [ ] 2.7 404, `robots.txt`, `sitemap.xml`
- [ ] 2.8 Home page numbers from `MENU`
- [ ] 2.9 Small fixes
- [ ] 2.10 Local check: no console errors

**Phase 3: `vercel.json`**
- [ ] Committed

**Phase 4: Vercel**
- [ ] Project imported
- [ ] Settings applied
- [ ] Preview passes T1–T22 (except domain tests)

**Phase 5: Domain**
- [ ] Domains added in Vercel
- [ ] Hostinger records changed
- [ ] "Valid Configuration" + SSL

**Phase 6: Short links**
- [ ] `/order`, `/whatsapp`, `/wa`, `/instagram` tested on phones
- [ ] QR code made

**Phase 7: Launch**
- [ ] Full test list on `forkya.in`
- [ ] Preview card checked
- [ ] Instagram bio updated
- [ ] README written
- [ ] Plan moved to `docs/`
- [ ] Handover done
