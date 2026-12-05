# QNVO Technologies website

Next.js 15 site for https://qnvotech.com/. Public contact is info@qnvotech.com.

## Run locally

```bash
npm ci
npm run dev
```

Checks:

```bash
npm run lint
npm run typecheck
npm run build
npm run start
# in another terminal, against the running server:
npm run verify:prod
npm run analyze:a11y
npm run analyze:perf
```

Committed `.env` holds non-secret defaults shared by local and production (`NEXT_PUBLIC_SITE_URL`, `CONTACT_EMAIL`, `RESEND_FROM_EMAIL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`). Put secrets in `.env.local` (local) or cPanel Node.js env (production). Empty secrets are safe: the site renders, and the contact form points people to info@qnvotech.com until Turnstile + Resend are configured.

## Production readiness (manual deploy)

Do not deploy from CI automatically. Before a release:

1. Deploy with committed `.env` defaults. Add secrets in cPanel (Turnstile, Resend, Sentry, Upstash) — do not duplicate the non-secret keys unless you intend to override them.
2. Run the checks above against `next start`.
3. Confirm hosting rollback (previous deployment / image tag) and that `SENTRY_DSN` is set if you want server error pings.
4. Legal pages (`/privacy/`, `/terms/`, `/cookies/`, `/accessibility/`) are published when `legalPagesIndexable` is true in `lib/site.ts`.
5. Prefer Upstash for contact rate limits on multi-instance hosts.

## Intentionally unfinished

- Legal pages live at `/privacy/`, `/terms/`, `/cookies/` and `/accessibility/`. Cookie consent gates Google Analytics and Microsoft Clarity. Older `/privacy-policy/`, `/terms-of-use/`, `/accessibility-statement/` and `/cookie-policy/` paths redirect to the short routes.
- Case studies describe the BMS and CSM platforms. They do not name organizations or publish measured results. Draft insights stay unlinked/`noindex` until approved.
- GA4 (`G-74RGST97D7`) loads via `@next/third-parties/google` with a CSP nonce. An empty cPanel `NEXT_PUBLIC_GA_MEASUREMENT_ID` falls back to that ID. GTM is not used. Set `NEXT_PUBLIC_ANALYTICS_DISABLED=1` only to turn tags off.
- Turnstile, Resend, Sanity, Sentry and Upstash run only when their variables are set.
- The hero is CSS motion, paused for reduced-motion. A WebGL scene was not added, so the first load stays inside a small JavaScript budget.
