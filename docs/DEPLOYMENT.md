# Deployment — Vercel (confirmed)
Owner: github.com/shabbah2030
Repo: github.com/shabbah2030/africastream (create as Private)
Hosting: Vercel, region jnb1 (Johannesburg) if available on plan, else default
Database: Neon Postgres (Vercel Marketplace integration) — DATABASE_URL auto-injected
Redis (Phase 2+): Upstash via Vercel Marketplace
Video (Phase 2): Mux or Cloudflare Stream
Payments (Phase 3): Paystack
Domain: africastream.net in Vercel Project > Settings > Domains; DNS at registrar/Cloudflare

## Environments
- Production: branch main -> africastream.net
- Preview/Staging: every PR + every non-main branch -> unique preview URL
- Development: local .env.local (vercel env pull)

## Env vars (Vercel Project > Settings > Environment Variables)
DATABASE_URL, AUTH_SECRET, APP_URL=https://africastream.net
Later: MUX_*/CLOUDFLARE_STREAM_*, PAYSTACK_SECRET_KEY, PAYSTACK_PUBLIC_KEY, UPSTASH_REDIS_*
Never commit .env. Use .env.example as template.

## Flow
feature/* branch -> PR -> CI (GitHub Actions) + Vercel Preview -> review -> merge main -> Production
