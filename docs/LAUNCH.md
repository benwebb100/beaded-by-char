# Launch checklist

Supabase project: **Beadedbychar** (`bisyuxxbysvjvnbhfddq`, Sydney), in its own org.
Put keys in `.env` (gitignored), not in chat.

## Done
- [x] Supabase project created and this repo linked (Ben).
- [x] Database: tables, security rules and order/stock functions applied (`supabase db push`).
- [x] GHL data imported: 48 products, 108 prices, 10 categories, 89 past orders, 83 contacts.
- [x] Edge functions deployed (`checkout`, `stripe-webhook`, `newsletter`, `publish`) with `SITE_URL`, `ALLOWED_ORIGINS`, `EMAIL_FROM` set.
- [x] Auth: sign-ups off, 8-character passwords, site URL and `/admin/` redirect URLs.
- [x] GitHub secrets for the nightly backup and daily keep-alive; both run green.
- [x] New-order and newsletter alerts go to `info@beadedbychar.com.au, charleelowe05@gmail.com` (settings table; Charlee can edit under Settings).
- [x] Stripe **test mode**: key in `.env` and function secrets; webhook `we_1UUwKF…` (test) for the 4 events; checkout → Stripe → webhook verified end to end (order #1002 expired → cancelled), 2026-10-27.
- [x] Test purchase #1004 (4242 card) 2026-10-27: paid A$30.00, stock 5 → 4, webhook delivered, customer saved, alert email sent. Refund in Stripe → order Refunded via webhook ✓. Test stock restored.
- [x] Stripe **live mode** 2026-10-27: live key in `.env` (`STRIPE_LIVE_SECRET_KEY`) and function secrets; live webhook `we_1UUx00…`; test webhook paused; `SITE_URL=https://beadedbychar.com.au`. Live checkout → expire → webhook verified (no charge).
- [x] SendGrid: domain verified, key set as a function secret, password-reset emails sent via SendGrid SMTP.

## Ben
| # | What | Gives us |
|---|---|---|
| 1 | Send Charlee the message asking her to invite you to her Stripe (role **Developer**). Then copy the **test** secret key into `.env` as `STRIPE_SECRET_KEY=sk_test_…` | Card payments into her account |
| 2 | ✅ Verified 2026-10-21. SendGrid → Settings → Sender Authentication → **Authenticate Your Domain** → `beadedbychar.com.au` (DNS host: Other). Paste the CNAME records it shows into Squarespace DNS, then click Verify. They don't touch the Google email records | Emails from `orders@beadedbychar.com.au` that don't land in spam |
| 3 | ✅ Done 2026-10-21 (in `.env` and set as a Supabase function secret). SendGrid → Settings → API Keys → Create → Restricted → **Mail Send: Full Access** | Order and newsletter emails, password-reset emails |
| 4 | ⚠️ Service created but every URL 404s (2026-10-21). Check Publish Directory is `dist` and Build Command is `npm ci --omit=dev && npm run build`. Connect the repo on Render (dashboard.render.com/blueprint/new?repo=https://github.com/benwebb100/beaded-by-char). When it asks: `PUBLIC_SUPABASE_URL=https://bisyuxxbysvjvnbhfddq.supabase.co`, `PUBLIC_SUPABASE_ANON_KEY=` the project's publishable key (`PUBLIC_SUPABASE_ANON_KEY` in `.env`). Then Settings → Deploy Hook → copy into `.env` as `RENDER_DEPLOY_HOOK=…` | The `onrender.com` test site; admin saves rebuild it |

## Claude, once those are in `.env`
- Supabase secrets `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RENDER_DEPLOY_HOOK` (`SENDGRID_API_KEY` done); fix `SITE_URL` / `ALLOWED_ORIGINS` / auth redirect URLs if Render's URL isn't `beaded-by-char.onrender.com`.
- Create the Stripe webhook → `https://bisyuxxbysvjvnbhfddq.supabase.co/functions/v1/stripe-webhook` for `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired`, `charge.refunded`.
- ~~Supabase Auth SMTP via SendGrid~~ done 2026-10-21 (`supabase/config.toml`, pushed with `.env` loaded).
- ~~Charlee's login~~ done 2026-10-21: `charleelowe05@gmail.com` (corrected from an earlier wrong address), password chosen by Ben, kept in `discovery/charlee-admin-login.txt` (local only). Nothing was emailed to her.
- Test on the `onrender.com` URL with Stripe's test card `4242 4242 4242 4242`: order lands in the admin, both emails arrive, stock drops, refund shows.

## Waiting on Charlee
- Stripe invite.
- Instagram and TikTok profile links. The live site doesn't have them: its Instagram icon goes to instagram.com and the TikTok link is broken.
- The 13 old GHL orders still marked unfulfilled: the message assumes they were all sent. Mark them fulfilled unless she says otherwise.

## Decisions for Ben
- Stripe's own receipt emails: turn off (Stripe → Settings → Customer emails → Successful payments) so customers get one confirmation, not two?
- SendGrid has no free plan any more (60-day trial, then Essentials from US$19.95/mo). It costs nothing extra only if your account is already paid for another business. If it isn't, Resend's free tier (3,000 emails/month) also works: set `RESEND_API_KEY` instead and the functions use it.

## Cutover day: LIVE 2026-10-27
DNS switched (A @ → 216.24.57.1, CNAME www → beaded-by-char.onrender.com), HTTPS valid, www and http redirect to https://beadedbychar.com.au, noindex removed, old product and collection URLs work, MX/Google/SendGrid records intact, checkout and newsletter CORS OK, admin on the real project. `/home` and `/home522598` redirect via `astro.config.mjs` (needs push).

Still to do: one real purchase and refund; hand over to Charlee; check GHL for straggler orders over the next day or two (`ghl-*.sh` then `import-ghl.mjs --only=orders,order_items,contacts`); then the two-weeks-later steps below.

0. ✅ Done 2026-10-27: re-pulled GHL (no new orders or stock changes since 20 Oct; 1 more fulfilled, 1 new contact), deleted test orders #1001–#1004 and the example contact, re-imported orders and contacts with `--only=orders,order_items,contacts`. Deploy hook connected. Originally planned as: right before switching, GHL kept selling since the 2026-10-20 import, so stock and orders have moved. Re-pull (`scripts/ghl-pull.sh`, `scripts/ghl-catalog.sh`, `scripts/ghl-orders.sh`), rebuild the catalogue (`scripts/build-catalog.mjs`), re-import with `--force` (overwrites products, prices and stock; adds new GHL orders), and delete the test orders (#1002–#1004 and any later tests) and the `example@example.com` contact.
1. Day before: lower TTL on the `www` CNAME and the bare-domain A record in Squarespace.
2. ✅ Stripe live key, live webhook and `SITE_URL` done 2026-10-27.
3. Render: add custom domains `beadedbychar.com.au` and `www.beadedbychar.com.au`; remove `PUBLIC_NOINDEX`.
4. Squarespace DNS: point `www` and the bare domain at Render as Render instructs. **Leave MX and Google TXT records alone.**
5. Unpublish the GHL website / turn off its checkout.
6. Place one real order, refund it.
7. Send Charlee the admin link (`/admin`), her login, and point her at the Help tab.
8. Two weeks later: GHL snapshots and CSV exports done → cancel the agency → revoke the GHL token.
9. After GHL is cancelled, delete its email records from Squarespace DNS. They all sit on the `replies.` subdomain (GHL's Mailgun sender):
   `CNAME email.replies`, `MX replies` (×2, mailgun.org), `TXT replies` (spf1 mailgun), `TXT krs._domainkey.replies`, `TXT _dmarc.replies`.
   Keep the Google records (`MX @ smtp.google.com`, `TXT google._domainkey`, `TXT @ google-site-verification`) and SendGrid's (`em619`, `s1._domainkey`, `s2._domainkey`, `_dmarc`).
