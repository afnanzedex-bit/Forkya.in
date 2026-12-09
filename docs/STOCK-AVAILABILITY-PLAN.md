# Stock availability ("out of stock") plan

Written 9 Dec 2026, against main at `8fef557`.

**Status, 9 Dec 2026:** the user chose to **hide** out-of-stock bowls (decision S2) rather than grey them out. Built as `public/availability.js`: a list of bowl ids that are removed from `FORKYA_DATA` after `data.js` loads, so every page drops them at once. Stale cart lines are removed with a message; the home bowl count and hero images adjust. Quinoa Club is on the list. The phases below are still the path to live toggles; the greyed-out behaviour in section 4 is not built.

Trigger: Quinoa Club (`quinoa_club`, bowl 01) is out of stock. Today the site has no way to show that, and customers can still order it from the menu, the questionnaire picks, the meal plan calendar and the cart.

---

## 1. The honest constraint

The site has no backend. Orders leave the browser as a WhatsApp message, and FORKYA confirms each one by hand. That means:

- **The website cannot *enforce* stock.** Anyone can edit a WhatsApp message before sending it. The website's job is to stop honest customers from choosing something we can't make, and to explain why.
- **FORKYA's WhatsApp confirmation stays the final gate.** This plan reduces the number of "sorry, that's out" replies to almost zero; it does not replace the human check.
- **True inventory (counts, reservations, "only 3 left") needs real orders.** That only becomes possible when orders are recorded somewhere other than WhatsApp (phase 4).

Everything below runs on Cloudflare's free tier and needs no new paid service.

## 2. Design principles

1. **One source of truth.** A single availability document. Every page and every feature (menu, home, questionnaire, plans, cart) reads the same thing through the same function.
2. **Stock lives outside `data.js`.** `data.js` is copied whole from the shared design file, and gets replaced whenever a new version arrives; stock changes daily. Mixing them would lose stock state on every menu update. `engine.js` also stays untouched; its results are post-processed.
3. **Availability is date-aware.** "Out today" must not block a meal plan that starts next Monday. Every check asks "is this bowl available **on this date, for this meal**?"
4. **Self-expiring by default.** Staff set "sold out today" or "off until 15 Dec". The item comes back by itself; no one has to remember to switch it on again. Open-ended "off" exists but the admin view flags it after 3 days.
5. **Fail open, safely.** If availability can't be loaded, use the last copy the browser saw (if under 12 hours old), otherwise treat everything as available. The WhatsApp check catches the rest. Failing closed would hide the whole menu because of a network blip.
6. **Kitchen time, not device time.** All dates are evaluated in India time (Asia/Kolkata). From phase 2 the server sends its own "today", so a wrong phone clock can't change the answer.
7. **Visible, not hidden.** Out-of-stock bowls stay on the menu, greyed, with a clear label and return date. Customers learn the menu, and nothing "disappears". Only `discontinued` bowls are hidden.
8. **Accessible.** The state is in text ("Out of stock · back Mon 15 Dec"), not colour alone. Disabled buttons say why, and screen readers hear it.

## 3. Data contract

File: `public/availability.json` (phases 0–1). From phase 2 the same URL is served by the Worker, so **the browser code never changes between phases.**

```json
{
  "schema": 1,
  "updatedAt": "2026-12-09T10:30:00+05:30",
  "updatedBy": "rahul",
  "kitchen": {
    "open": true,
    "message": "",
    "closedDates": ["2026-12-25"]
  },
  "products": {
    "quinoa_club": {
      "status": "off",
      "until": null,
      "meals": null,
      "note": "Quinoa supply delayed"
    }
  },
  "ingredients": {}
}
```

| Field | Meaning |
| --- | --- |
| `status` | `available` (default when a bowl isn't listed), `off` (not orderable), `discontinued` (hidden everywhere). |
| `until` | ISO date. `off` applies **up to and including the day before** `until`; the bowl is back on that date. `null` = until switched back. "Sold out today" is simply `off` with `until` = tomorrow. |
| `meals` | `null` = all meals. `["Dinner"]` = only dinner is affected (e.g. sold out for dinner after lunch rush). |
| `note` | Internal reason. Never shown to customers. |
| `kitchen.open: false` | Ordering paused on every page, with `message` shown in a banner. |
| `kitchen.closedDates` | Dates nothing can be delivered (holidays). Cart date picker and plan calendar skip them. |
| `ingredients` | Phase 3: `{ "quinoa": { "status": "off", "until": null } }` turns off every bowl whose `ingredients` list in `data.js` contains quinoa. |

Unknown product ids in the file are ignored. A bowl missing from the file is available. Malformed file → treated as missing (principle 5), and the build check in section 8 stops a malformed file from ever deploying.

### The one function

New file `public/stock.js`, loaded before `main.js`:

```js
// Pure: no DOM, no fetch. Unit-tested.
FkStock.check(productId, dateISO, meal, doc, todayISO)
  // → { ok: true }
  // → { ok: false, reason: 'off' | 'closed' | 'discontinued' | 'ingredient', backOn: '2026-12-15' | null }
FkStock.label(result)   // → "Out of stock" · "Out of stock · back Mon 15 Dec" · "Kitchen closed that day"
FkStock.load()          // fetch + cache in localStorage 'fk-stock'; resolves within 1.5 s, else last-known
```

## 4. What the customer sees, surface by surface

| Surface | Behaviour when a bowl is off |
| --- | --- |
| **Menu cards and rows** (`menu.html`) | Image dimmed, "Out of stock" badge on the image, the + stepper replaced by a disabled button "Out of stock · back Mon 15 Dec". Still clickable to read the dish details. |
| **Dish popup** | Details shown; "Add to cart" disabled with the same label. |
| **Home glance cards** (`index.html`) | Same badge. |
| **Questionnaire top picks** | Off bowls are removed from `quiz.result.ranked` before drawing; the next best match moves up. If the customer's #1 match was removed, one quiet line says "Your closest match, Quinoa Club, is out of stock today." If every match is off, show the kitchen's message and the full menu link. |
| **Plans page compare section** (the screenshot) | Bowl column keeps its bars but dimmed, with an "Out of stock" chip, so comparisons still make sense. |
| **Plan calendar autofill** (`plans.js`) | A wrapper around the existing rotation picks, for each slot, the best-ranked bowl **available on that slot's date and meal**. `engine.js` autofill is not changed. Quinoa Club comes back into the rotation automatically from its `until` date. |
| **Plan meal picker** (`#pick`) | Off bowls listed but disabled, with the reason. Closed dates show "Kitchen closed". |
| **Cart** | Lines are checked against the chosen **delivery date and meal**. An off line shows "Out of stock on Tue 10 Dec · Remove", and Send is disabled until it is removed or the date changes. Changing the date re-checks. A bowl left in `fk-cart` from yesterday is caught here too. |
| **Just before sending** | Cart and plan review both re-fetch availability (1.5 s timeout) right before opening WhatsApp. If something went off while the tab was open, the send stops and the line is flagged. Also re-checked when the tab regains focus. |
| **Kitchen closed** | Banner on every page; all add and send buttons disabled with the message. Menu still browsable. |
| **WhatsApp message** | Unchanged. |

## 5. Who updates stock, and how

### Phase 0–1: edit the file on GitHub (works today)

1. Open `public/availability.json` in the GitHub repo and click the pencil.
2. Change the status, e.g. `"status": "off"` with `"until": "2026-12-15"`. Commit to `main`.
3. Cloudflare deploys in about a minute. The site picks it up on the next page load.

The git history is the audit log (who, when, what). Rollback is "revert commit". Downside: staff need GitHub access and a minute of patience, and editing JSON on a phone is error-prone (mitigated by the build check).

### Phase 2: one-tap admin page (`/admin`)

A phone-first page listing every bowl with three buttons: **Available · Sold out today · Off until [date]**, plus a "Kitchen closed" switch and "last changed by Rahul at 10:30". Changes are live in seconds. See section 6.

## 6. Phases

### Phase 0 — Quinoa Club out, now (≈1 day incl. tests)

- `public/stock.js` (pure functions + loader) and `public/availability.json` with Quinoa Club `off`.
- Wire every surface in section 4 in `main.js` and `plans.js`. `data.js` and `engine.js` untouched.
- `_headers`: `/availability.json` → `Cache-Control: no-cache` so browsers revalidate every load (cheap 304s). *Not verified* that Workers static assets apply this header to JSON; check with `curl -I` after deploy.
- Build check (section 8) wired into the Workers Builds build command.
- Tests (section 8). One PR.

### Phase 1 — Operating procedure (≈½ day, mostly docs)

- One-page "How to mark a bowl out of stock" with screenshots, for whoever runs the kitchen.
- Decide who has GitHub write access.

### Phase 2 — Live toggles without GitHub (≈3–4 days)

Needs forkya.in on Cloudflare first (pending nameserver switch), because Cloudflare Access protects the custom domain.

- **Worker script** added to the existing Worker: `main: "src/worker.js"`, `assets.binding: "ASSETS"`, `run_worker_first: ["/availability.json", "/api/*", "/admin*"]`. Every other path keeps being served as plain static files, free and uncounted.
- **Cloudflare KV** namespace `STOCK` holds the availability document. `GET /availability.json` reads KV through the Cache API (30 s cache, `stale-while-revalidate=300`), adds the server's India-time `today`, and falls back to the static file in `ASSETS` if KV fails.
- **`POST /api/stock`** applies one change `{ id, status, until, meals }`:
  - validates the id against the product list in `data.js` (read through `ASSETS`), the status against the enum, the date format and range;
  - optimistic locking: the request carries the version it saw; a stale version is rejected so two staff can't overwrite each other;
  - writes the new document and an audit entry (`log:<timestamp>`, kept 90 days).
- **Auth:** Cloudflare Access (Zero Trust free plan, up to 50 users) in front of `/admin*` and `/api/*`, login by email one-time code, allow-list of staff emails. The Worker **also** verifies the `Cf-Access-Jwt-Assertion` token against the team's public keys, so a misconfigured Access rule can't open the API. Requests must be same-origin JSON (Origin check) to block cross-site posts.
- **`/admin` page:** static HTML + JS under the same CSP (`connect-src 'self'` already allows it). No secrets in the page.
- Free-tier headroom: Workers 100k requests/day, KV 100k reads and 1k writes/day. With the 30 s edge cache, reads stay in the hundreds per day; writes are a handful of toggles. *Limits as last known; re-check on Cloudflare's pricing page before building.*

### Phase 3 — Finer control (≈2 days)

- Ingredient switches ("quinoa out" turns off every quinoa bowl).
- Per-meal and per-date scheduling from the admin page (e.g. off every Sunday dinner).
- Kitchen closed dates edited from admin.
- No cron job needed: expiry is computed from `until` at read time.
- Optional "order intent" beacon: when a customer presses Send, the browser posts `{ items, date }` (no name or phone) to `/api/intent`. It counts intents, not confirmed orders, so it's for forecasting only, never for stock decisions.

### Phase 4 — Real inventory (when orders get a backend)

Only meaningful once orders are stored (Cloudflare D1, or a proper order system with payment or the WhatsApp Business API). Then: daily portion counts per bowl, decrement on confirmed order, "only 3 left", hold on checkout, release on timeout. Out of scope until orders stop being plain WhatsApp text.

## 7. Edge cases covered

| Case | Handling |
| --- | --- |
| Bowl in cart from yesterday, now off | Cart flags the line; Send disabled until removed. |
| Tab left open for hours | Re-check on tab focus, on cart open, and immediately before send. |
| Ordering for a later date when the bowl is back | Allowed: check uses the delivery date. |
| Plan spans the return date | Calendar uses the bowl only from its `until` date onwards. |
| Every recommended bowl is off | Message + link to the full menu; no empty panel. |
| Network fails | Last-known copy under 12 h old, else all available; WhatsApp check catches the rest. |
| Wrong phone clock | Phase 0–1: India time from the device clock. Phase 2: server's `today` is used. |
| Staff forget to switch it back | `until` expires by itself; open-ended "off" flagged in admin after 3 days. |
| Malformed JSON edit | Build check fails the deploy; the live site keeps the previous good file. |
| Two staff toggle at once | Phase 2 version check rejects the stale write with "refresh and try again". |
| Customer edits the WhatsApp text to add an off bowl | Not preventable on a static site; FORKYA replies by hand (section 1). |

## 8. Quality, release and rollback

- **Unit tests** (`node --test`, no dependencies) for `FkStock.check`: available, off open-ended, off with `until` today / tomorrow / past, meal-specific, closed dates, discontinued, ingredient rule, unknown id, malformed doc, India-time boundaries at 23:59 and 00:01.
- **Build check** `tools/check-stock.js`: parses `availability.json`, validates it against the contract (schema version, known ids, enum, ISO dates), exits non-zero on error. Set as the Workers Builds build command so a broken edit never deploys.
- **End-to-end** (existing puppeteer setup): with Quinoa Club off, the menu shows the badge and blocks adding; the questionnaire never recommends it; plan autofill and picker exclude it for affected dates and include it after `until`; a stale cart line blocks Send; kitchen-closed disables all ordering.
- **Staging:** PR preview builds currently fail instantly (cause unknown, needs the Cloudflare build log). Fixing that gives a preview URL per PR to test stock changes before main.
- **Rollback:** phase 0–1 revert the commit (or delete the file: everything becomes available). Phase 2 the static file is the fallback; removing `run_worker_first` returns to phase 1 behaviour.
- **Observability (phase 2):** `wrangler tail` for live logs, Workers analytics for error rates, the audit log for "who turned this off".

## 9. Decisions needed

| # | Question | Default if no answer |
| --- | --- | --- |
| S1 | When is Quinoa Club back? | Open-ended `off` until switched back. |
| S2 | Show out-of-stock bowls greyed, or hide them? | **Answered 9 Dec: hide.** Built in `availability.js`. |
| S3 | Who will update stock, and do they have GitHub access? | Rahul, via GitHub, until phase 2. |
| S4 | If Quinoa Club is back next week, may meal plans starting next Monday include it? | Yes, from its `until` date. |
| S5 | Build phase 2 (admin page) now or after forkya.in is on Cloudflare? | After; it depends on Cloudflare Access. |

## 10. Recommendation

Build phase 0 now: it fixes Quinoa Club today, costs nothing, and sets the contract that phase 2 slots into without touching the browser code. Build phase 2 once forkya.in is on Cloudflare and someone other than a developer needs to flip stock daily.
