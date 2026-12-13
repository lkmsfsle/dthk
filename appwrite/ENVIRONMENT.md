# Environment variable policy

## Browser-visible values — permitted

These are public identifiers, not secrets, and become visible in the built JavaScript bundle:

```env
VITE_APPWRITE_ENDPOINT=https://<REGION>.cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=<PROJECT_ID>
VITE_APPWRITE_DATABASE_ID=<DATABASE_ID>
VITE_APPWRITE_FUNCTION_ID=<FUNCTION_ID>
VITE_APPWRITE_AVATAR_BUCKET_ID=<BUCKET_ID>
VITE_REQUIRE_EMAIL_VERIFICATION=true
```

Never store an API key, SMTP password, Turnstile secret, database credential or admin bootstrap secret under `VITE_*`.

## Function/provider secrets — server only

Examples of secret names (values configured only in Appwrite Function/Provider settings):

```env
APPWRITE_API_KEY=<server-only-least-scope-key>
TURNSTILE_SECRET_KEY=<server-only>
EMAIL_PROVIDER_PASSWORD=<server-only-if-function-needs-it>
BOOTSTRAP_ADMIN_USER_ID=<one-time-then-remove>
BOOTSTRAP_NONCE=<one-time-then-remove>
```

Prefer Appwrite Function's automatically generated ephemeral API key with minimum configured scopes when appropriate; do not create broad permanent keys by default. `APPWRITE_*` variables injected by Appwrite must not be overwritten. Never print env values into logs.

## Files

- `apps/web/.env.example`: only public frontend values.
- `.env.local`: local actual public config; gitignored.
- Appwrite Console Function variables: private secrets.
- GitHub secrets: only if a CI workflow genuinely requires a secret; no production data or deploy token by default.

## Startup validation

The frontend must fail with an actionable configuration error if endpoint/project ID is missing; it must not silently switch to a fake auth system. Dev mode may use local mock auth only in isolated unit tests, never in deployed builds.
