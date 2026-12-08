# Forkya website: audit and implementation plan

> **Replaced by `IMPLEMENTATION-PLAN.md`** (same folder), which is the full plan. This first version is kept for history.

- **Date:** 8 December 2026
- **Source:** Google Drive folder `forkya-website` (shared as "anyone with the link")
  https://drive.google.com/drive/folders/1hFQNiJI7T-8knUlim-qTBGyoJ440UGnT
- **Local copy of the Drive files, unchanged:** `d:\Downloads\forkya-website\drive-original\` (19 files; each size matches Drive)
- **Goal:** move the site into Git, host it on Vercel, connect the domain `forkya.in`, and make sure every WhatsApp order link works.

---

## 1. Summary

| Question | Answer |
|---|---|
| Is the site fully static? | **Yes.** 2 HTML pages, 1 CSS file, 1 JS file, 14 images. There is no server code, no database, no API, no build step, and no secrets. |
| Can it go on Vercel as it is? | **Yes.** It would deploy and run today. 3 issues should be fixed before launch (section 4, High). |
| Does WhatsApp ordering work? | **Yes, with gaps.** The buttons only work after JavaScript loads (H1). The page can freeze if a CDN file fails (H2). An order can be lost if the browser blocks the WhatsApp window (H3). |
| Domain status | `forkya.in` is registered. Its DNS is at **Hostinger**, and it shows Hostinger's "Parked Domain" page. It has **no email records**, so changing DNS will not break any email. |
| Effort | About **1.5–2 working days**, plus DNS wait time (usually minutes, at most 48 hours). |

---

## 2. What is in the Drive

| File | Size | What it does |
|---|---|---|
| `index.html` | 54.6 KB | Home page: loader animation, hero, "How it works", menu cards, numbers, footer |
| `menu.html` | 51.1 KB | Menu page: Veg / Non-veg filter, full dish list with nutrition |
| `style.css` | 20.9 KB | All styles. Brand colours: coral `#F65B62`, petrol `#006C76`, citron `#D9E66B`, forest `#17392D`, cream `#FBF8EE` |
| `main.js` | 21.1 KB | Menu data (9 dishes), cart, WhatsApp order message, dish popup, all animations |
| `README.md` | 0.5 KB | Hosting notes |
| `img/` | 14 files, 1.4 MB | 9 dish photos (WebP, 900×900, 100–155 KB each), `hero.webp` (1402×1122), 4 SVGs (logo, wordmark, 2 background patterns) |

**Total size:** 1.6 MB.

**Outside services the site loads in the browser** (all returned HTTP 200 on 8 Dec 2026):

| Service | Used for |
|---|---|
| Google Fonts | Fredoka and DM Sans fonts |
| cdn.jsdelivr.net | GSAP 3.13.0 (core, ScrollTrigger, SplitText, DrawSVGPlugin) and Lenis 1.1.20 (smooth scrolling) |
| wa.me | WhatsApp order links to **+91 81478 41485** |
| instagram.com | Footer link to `@forkya.in` |

GSAP 3.13 and all its plugins are free for commercial use. The licence only excludes products that compete with Webflow, which does not apply to a restaurant site.

### How ordering works today

1. The customer adds bowls to a cart. The cart is saved in the browser (`localStorage`, key `fk-cart`).
2. They enter name, phone, delivery location (they can tap "Use my current location" to get a Google Maps link) and address.
3. "Order on WhatsApp" opens `wa.me/918147841485` with the full order typed in:

```
Hi FORKYA! New order:

1. Fajita Flirt x 3 = ₹657
...
Total: ₹5133

Name: ...
Phone: ...
Location: https://maps.google.com/?q=...
Address: ...
```

4. The customer's details are saved in the browser (`fk-me`) for their next order. Nothing is sent to any server.

Tested: the largest realistic order (all 9 bowls × 3, with a long address) makes an 820-character link. That is well within what WhatsApp accepts.

The other WhatsApp buttons (nav "Order now", hero, footer) open a chat with the text "Hi FORKYA! I'd like to place an order."

---

## 3. What is already good

- **Every file reference works:** all 14 local links in the HTML and CSS, and all 9 dish image names that `main.js` builds.
- **No secrets** (no API keys, tokens or passwords) anywhere in the code.
- **SVG files are clean:** no scripts and no outside links inside them.
- **Images are already optimised:** WebP, sensibly sized.
- **Safe with customer input:** what the customer types only goes into the WhatsApp link, and it is properly encoded. The menu HTML is built from fixed data, so there is no injection risk.
- **Accessibility basics are in place:** a reduced-motion mode (no animations for users who turn motion off), keyboard access to dish cards, native `<dialog>` popups, and labelled form fields.
- **"Use my current location" needs HTTPS**, and Vercel provides HTTPS automatically.

---

## 4. Findings

**High** = fix before launch. **Medium** = should fix before launch. **Low** = can wait.

### High

**H1. WhatsApp buttons do nothing until JavaScript has loaded**
- **Where:** `index.html` lines 35, 48, 104 and `menu.html` lines 36, 60 all have `href="#"`. The real link is only added by `main.js` line 22.
- **Effect:** on a slow phone connection, or if the script fails, tapping "Order now" does nothing.
- **Fix:** put the full `wa.me` link directly in the HTML. Keep the JS line as a backup.

**H2. The whole page can freeze behind the loading screen if one CDN file fails**
- **Where:** `main.js` line 139 only checks that GSAP loaded. Line 141 uses SplitText and DrawSVGPlugin, and line 142 uses Lenis. If any of those 4 files fails to load, the script stops with an error.
- **Effect:** the loader covers the full screen and blocks every tap (`z-index:100; pointer-events:all`), and it never hides. The site is unusable until the visitor reloads.
- **Fix:**
  1. Host the 5 library files ourselves in `/vendor/` instead of loading them from jsDelivr.
  2. Check that every library exists before starting the animations.
  3. Add a safety timer that always hides the loader after about 6 seconds.

**H3. An order can be lost if the WhatsApp window is blocked**
- **Where:** `main.js` lines 103–104. The code opens WhatsApp with `window.open(...)` and then **empties the cart straight away**.
- **Effect:** in-app browsers (Instagram, Facebook) often handle new windows badly. Most of Forkya's visitors will probably come from the Instagram bio. If WhatsApp does not open, the cart is already gone. *How each in-app browser behaves is **not verified**; it must be tested on real phones.*
- **Fix:**
  - On phones, open WhatsApp in the same tab.
  - Do not empty the cart automatically. When the customer comes back, show "Order sent? Start a new order."

### Medium

**M1. No link preview when someone shares the site**
- There are no Open Graph tags. When someone pastes `forkya.in` into WhatsApp or Instagram, no image or title card appears.
- **Fix:** add `og:title`, `og:description`, `og:image` (a 1200×630 image), `og:url`, `twitter:card`, and a canonical URL to both pages.

**M2. Missing standard website files**
- There is no `404.html`, `robots.txt` or `sitemap.xml`.
- **Fix:**
  - Add all 3 files.
  - Optionally add Google "Restaurant" structured data. This needs the business address and opening hours, which are **not in the Drive**.

**M3. Home page numbers are typed in by hand**
- `index.html` lines 78 and 93–95 say "9 bowls", "₹139" and "44g". These are correct today, but they are not linked to the menu data in `main.js`. If a price changes, the home page will be wrong.
- **Fix:** calculate them from the menu data, or note in the README that both places need updating.

**M4. The favicon is SVG only**
- iPhone "Add to Home Screen" and some browsers need a PNG.
- **Fix:** add a 180×180 `apple-touch-icon.png` and a 32×32 PNG favicon.

**M5. Health claim wording**
- The "PCOS-conscious option" badge has a disclaimer. Even so, the client should confirm the wording is acceptable under Indian food advertising rules. *This is **not verified** and is not legal advice.*

### Low

| # | Finding | Fix |
|---|---|---|
| L1 | The logo SVG (about 45 KB) is copied inline into both pages, so browsers cannot cache it | Move it to one shared file |
| L2 | Fonts load from Google's servers | Host the fonts ourselves (faster, no third party) |
| L3 | The phone field says "10-digit" but accepts 10–15 characters | Match the message to the rule |
| L4 | Name, phone and address are saved in the browser with no notice | Add one line: "Saved on this device for your next order." |
| L5 | No visitor statistics | Optional: Vercel Web Analytics (no cookies) |
| L6 | `.dish .no{display:none}` appears twice in `style.css` | Clean up |
| L7 | "© 2026" is typed in by hand | Fine for now; update yearly or set it from JS |

---

## 5. Domain check (`forkya.in`, checked 8 Dec 2026)

| Item | Current value |
|---|---|
| Nameservers | `aurora.dns-parking.com`, `nebula.dns-parking.com` (Hostinger) |
| A record `@` | `2.57.91.91`, which shows Hostinger's "Parked Domain" page |
| `www` | Alias of `forkya.in` |
| MX (email) | **None** |
| TXT | **None** |

Write these values down before changing anything; they are needed for a rollback (section 8).

---

## 6. Target setup

### Repository structure

```
forkya-website/                 (GitHub repo)
├── public/                     ← the only folder Vercel serves
│   ├── index.html
│   ├── menu.html
│   ├── 404.html                (new)
│   ├── style.css
│   ├── main.js
│   ├── robots.txt              (new)
│   ├── sitemap.xml             (new)
│   ├── vendor/gsap-3.13.0/     (new: gsap, ScrollTrigger, SplitText, DrawSVGPlugin)
│   ├── vendor/lenis-1.1.20/    (new: lenis.min.js)
│   └── img/                    (14 existing files + og-image.jpg + apple-touch-icon.png)
├── vercel.json
├── README.md                   (how to edit the menu, deploy, roll back)
└── docs/AUDIT-AND-PLAN.md      (this file)
```

The site files go in `public/` so that `README.md`, `docs/` and `vercel.json` are never served to the public.

### Draft `vercel.json`

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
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
    { "source": "/vendor/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] },
    { "source": "/img/(.*)",    "headers": [{ "key": "Cache-Control", "value": "public, max-age=604800" }] },
    { "source": "/(.*)", "headers": [
      { "key": "X-Content-Type-Options", "value": "nosniff" },
      { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
      { "key": "Permissions-Policy", "value": "geolocation=(self), camera=(), microphone=()" },
      { "key": "Content-Security-Policy", "value": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'" }
    ]}
  ]
}
```

What each part does:
- **Short links:** `forkya.in/order`, `/whatsapp` and `/wa` all open the WhatsApp chat with the order text. `/instagram` opens the Instagram page. These are good for the Instagram bio, flyers and QR codes. They are temporary redirects (307), so the number can be changed later without old copies being cached.
- **Clean URLs:** the menu page becomes `forkya.in/menu`, and `menu.html` redirects there. This means updating the internal links and the page-transition selector in `main.js` line 169, which currently only matches links ending in `.html`.
- **Content-Security-Policy:** written for the self-hosted libraries (H2). If the fonts are also self-hosted (L2), remove the Google entries.
- **Caching:** vendor files never change because their folder names include the version, so they can be cached forever. Images are cached for 1 week. **If you replace an image, give it a new file name.**

### Vercel project settings

| Setting | Value |
|---|---|
| Framework preset | Other |
| Build command | none (leave empty) |
| Output directory | `public` (also set in `vercel.json`) |
| Production branch | `main` |
| Preview deployments | On: every pull request gets its own test link |

---

## 7. Implementation plan

### Phase 0: Decisions and access (before starting)
These are listed in section 9. Nothing else should start until the owners of the GitHub, Vercel and Hostinger accounts are confirmed.

### Phase 1: Create the Git repository (about 1 hour)
1. Create the GitHub repo `forkya-website`.
2. **First commit:** the Drive files exactly as they are, placed in `public/`. This gives a clean starting point, so every later change is visible in history.
3. **Second commit:** `vercel.json`, `README.md`, `.gitignore`, `docs/AUDIT-AND-PLAN.md`.
4. Tell the designer that **Git is now the source of truth**. Further edits in the Drive will not reach the website.
5. Optionally, change the Drive folder to "Restricted" after the move.

### Phase 2: Fixes before launch (4–6 hours, one pull request each)
1. **H1:** static `wa.me` links in all 5 buttons.
2. **H2:**
   - Download GSAP and Lenis into `public/vendor/` and update the `<script>` tags.
   - Check that every library exists before starting the animations.
   - Add the loader safety timer.
3. **H3:** a safer WhatsApp hand-off (same tab on phones; keep the cart until the customer confirms).
4. **M1, M4:** Open Graph tags, `og-image.jpg`, PNG icons.
5. **M2:** `404.html` (in the site's style), `robots.txt`, `sitemap.xml`, canonical links.
6. **Clean URLs:** update links to `/` and `/menu`, and update the page-transition selector.
7. **M3:** calculate the home page numbers from the menu data.

Each pull request gets a Vercel preview link. Check it on a phone before merging.

### Phase 3: Vercel project (about 30 minutes)
1. In Vercel: **Add New → Project → Import** the GitHub repo.
2. Apply the settings from section 6.
3. Deploy. The site is now live at `forkya-website.vercel.app` (or similar).
4. Run the full test list in section 8 on this address **before touching DNS**.

### Phase 4: Connect `forkya.in` (about 30 minutes of work, plus DNS wait)
1. **In Vercel:** Project → Settings → Domains.
   - Add `forkya.in` and make it the **main** address.
   - Add `www.forkya.in`, set to **redirect (308) to `forkya.in`**.
2. **In Hostinger:** hPanel → Domains → `forkya.in` → DNS / Nameservers → DNS records.
   - **Delete:** A record `@ → 2.57.91.91`, and the `www` CNAME/alias.
   - **Add:** A record `@` → the IP Vercel shows (usually `76.76.21.21`).
   - **Add:** CNAME `www` → the value Vercel shows (usually `cname.vercel-dns.com`).
   - Always use the exact values on the Vercel Domains screen. Newer Vercel projects can show project-specific values.
3. Keep Hostinger's nameservers. Only the records change. This is the simplest option, and email can still be added at Hostinger later.
4. Wait until Vercel shows **"Valid Configuration"** and the SSL certificate is issued (usually a few minutes).
5. *Not verified:* whether the domain is attached to a Hostinger hosting plan or parking feature that adds the parking record back. Check this in hPanel during the change.

### Phase 5: WhatsApp short links (included in `vercel.json`, about 30 minutes of testing)
- Test `forkya.in/order`, `/whatsapp`, `/wa` and `/instagram` on Android and iPhone.
- Optional: make a QR code that points to `forkya.in/order` for packaging and flyers.

### Phase 6: Launch and handover (about 2 hours)
1. Run the full test list again on `https://forkya.in`.
2. Paste `forkya.in` into a WhatsApp chat and check that the preview card appears.
3. Update the Instagram bio link to `forkya.in` (or `forkya.in/order`).
4. Hand over the README, which explains:
   - how to change a price or dish (the `MENU` list at the top of `main.js`);
   - how to replace a photo (same name pattern, `NN_name.webp`, 900×900);
   - how to roll back.

---

## 8. Test list and rollback

### Test on

- Android Chrome
- iPhone Safari
- Instagram in-app browser (open the link from the `@forkya.in` bio)
- WhatsApp in-app browser (tap the link inside a chat)
- Desktop Chrome and Safari

### Check

| # | Check | Expected result |
|---|---|---|
| 1 | Each of the 5 "Order" buttons | WhatsApp opens a chat with +91 81478 41485 and the greeting text |
| 2 | Add, remove and change quantities; move between Home and Menu | Cart stays correct on both pages |
| 3 | Send an order | WhatsApp message lists every item, the total, name, phone, location and address correctly |
| 4 | "Use my current location" | Asks for permission and fills in a Google Maps link |
| 5 | `/order`, `/whatsapp`, `/wa`, `/instagram` | Each opens the right app or page |
| 6 | `http://forkya.in`, `www.forkya.in`, `/menu.html` | Each redirects to `https://forkya.in` and `/menu` |
| 7 | An unknown address such as `/abc` | Shows the Forkya 404 page |
| 8 | Paste the link into WhatsApp | Preview card with image and title |
| 9 | JavaScript turned off | Order buttons still open WhatsApp (after H1) |
| 10 | Reduced motion turned on | Page works with no animations and no stuck loader |
| 11 | Lighthouse (mobile) | Target: Performance 85+, Accessibility 90+, SEO 95+ (targets; not yet measured) |

### Rollback

- **Bad code change:** Vercel → Deployments → choose the last good deployment → **Instant Rollback**. This takes seconds.
- **Domain problem:** in Hostinger, put back A `@ → 2.57.91.91` and `www → forkya.in` (values from section 5).

---

## 9. Decisions needed

| # | Question | Recommendation |
|---|---|---|
| 1 | Which GitHub account or organisation owns the repo? Private or public? | A Zedex or client organisation, **private**, named `forkya-website` |
| 2 | Which Vercel account? | **Important:** Vercel's free Hobby plan is for **non-commercial use only**. A restaurant ordering site is commercial, so it needs **Vercel Pro (about $20 per user per month)** on the client's or Zedex's team. |
| 3 | Who has the Hostinger login for `forkya.in`? | Needed for Phase 4 |
| 4 | Is **+91 81478 41485** the correct WhatsApp Business number? | Confirm with the client before launch |
| 5 | Main address: `forkya.in` or `www.forkya.in`? | `forkya.in`, with `www` redirecting to it |
| 6 | Which short links are wanted? | `/order`, `/whatsapp`, `/wa`, `/instagram` |
| 7 | Business address and opening hours for Google search results? | Optional; needed only for the structured data in M2 |
| 8 | Who approves the "PCOS-conscious" wording? | The client |
| 9 | Clean URLs (`/menu`) or keep `menu.html`? | Clean URLs |

---

## 10. Effort summary

| Phase | Work | Time |
|---|---|---|
| 0 | Decisions and access | Depends on people |
| 1 | Git repository | 1 hour |
| 2 | Fixes before launch | 4–6 hours |
| 3 | Vercel project and preview testing | 2 hours |
| 4 | Domain connection | 30 minutes + DNS wait |
| 5 | WhatsApp short links | 30 minutes |
| 6 | Launch testing and handover | 2 hours |
| | **Total** | **About 1.5–2 working days** |

---

*Not verified in this audit:* how the site looks and behaves in a real browser (this audit read the code and tested links but did not run the pages in a browser), how each in-app browser behaves (H3), and the Hostinger account settings. All three are covered by the tests in Phase 3 and Phase 6.
