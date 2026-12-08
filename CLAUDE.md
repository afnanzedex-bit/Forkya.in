# Forkya website

Static website for Forkya, a bowls restaurant in Kochi. Orders go through WhatsApp to +91 81478 41485. The site is being moved from Google Drive into Git (private repo `Rahulph-2001/forkya-website`), onto **Cloudflare Pages** (Free plan; this replaced Vercel, see plan section 4A), and onto the domain `forkya.in`.

**Start by reading `IMPLEMENTATION-PLAN.md`** (later moved to `docs/IMPLEMENTATION-PLAN.md`). It holds every fact, decision, exact code change and test from the planning session on 8 Dec 2026. Use its section 20 checklist to see what is done.

## Rules
- `drive-original/` is the untouched copy from Google Drive. Never edit it and never commit it.
- The website is `public/`, the only folder Cloudflare Pages serves. Short links and headers live in `public/_redirects` and `public/_headers`; there is no `vercel.json`. Keep docs, tools and notes outside it.
- Keep the design, text and animations as they are. Change only what the plan lists.
- Before creating the GitHub repo, pushing, deploying, or changing DNS, check that the plan's decisions D1–D4 are answered, and get the user's OK first.
- Never write passwords, tokens or other secrets into files. The site needs none.
- Mark anything you could not check as "Not verified".
- This Windows machine has no Python. For a local preview, use `npx serve public -l 8000`.
