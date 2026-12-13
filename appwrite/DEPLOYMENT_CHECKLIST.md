# Deployment checklist — Cloudflare Pages + Appwrite

## Before connecting Git

- [ ] `npm run typecheck`, lint, test and build pass locally.
- [ ] No `.env.local`, credential, test student data, export or backup in Git.
- [ ] Appwrite project is configured and test auth works.
- [ ] Web app platform has `localhost` and expected Pages hostname.
- [ ] `VITE_*` variables contain only public IDs/endpoints.

## Cloudflare Pages

1. Create a Pages project from the repository only with owner approval.
2. Set build command/root directory/output directory matching the actual Vite app (confirm after scaffold; do not guess).
3. Add public `VITE_*` variables per environment.
4. Deploy preview first; verify Appwrite CORS/platform origin.
5. Add production hostname as Web platform only after owner confirms.
6. No Workers Paid, R2 pay-as-you-go, image add-on or custom domain purchase.

## Smoke tests

- Load route direct and refresh (SPA fallback).
- Signup/login/logout/verify/recovery.
- Role guard after refresh.
- One student cannot access other student's data.
- One teacher cannot access other teacher's class.
- Private file URL without session is denied.
- Function error response contains requestId but no stack/secret.
- Quota simulation and Appwrite unavailable state are safe.
- Mobile 320/360/390, tablet 768/1024, desktop 1280/1440; keyboard and zoom.

Do not execute actual production deployment without the owner's explicit approval.
