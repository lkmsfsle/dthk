# Auth flows — quick reference

## Client actions (Appwrite Account API)

```text
/register
  -> account.create(email, password, name)
  -> create session (if required by configured flow)
  -> request email verification
  -> profile.bootstrap (authenticated, low-privilege only)
  -> /pending or /verify-email

/login
  -> createEmailPasswordSession(email, password)
  -> account.get()
  -> profile.get() from trusted Function
  -> check email verified + profile status + role
  -> route to allowed dashboard

/logout
  -> delete current session
  -> clear caches/subscriptions

/forgot-password
  -> createRecovery(email, exact callback URL)
  -> generic confirmation message

/reset-password
  -> updateRecovery(userId, secret, newPassword)
  -> login again
```

SDK method names and parameters may evolve. Follow the currently pinned Appwrite JS SDK version and official docs when implementing; do not copy positional/object signatures from a different SDK version blindly.

## Role handling

- Never include `role` in untrusted signup payload as an accepted field.
- `profile.bootstrap` derives Appwrite caller ID from verified session and sets only pending/default low role.
- `admin.user.updateRole` checks current role from trusted profile, validates allowed transition, writes audit.
- `admin` role is created out-of-band once and bootstrap credential is removed.

## Redirect security

- Exact allowlisted absolute URLs only.
- Do not accept arbitrary `returnTo` or redirect URL from query input.
- Verification/recovery `secret` is a one-time credential; never log or share it.
- Strip secrets from browser history after successful verification/recovery where practical.
