# 15. Login, registration and account lifecycle

## 1. Provider decision

Default authentication is **Appwrite email + password**. Appwrite Account API creates accounts/sessions on the client. The Appwrite Users API is privileged and only used from trusted server-side Functions/admin tooling. Never include server API keys in browser code.

Important product decision: email/password requires a usable email address for verification and recovery. If every student does not have a school-managed or otherwise appropriate email account, do not invent fake emails or silently disable recovery. Before production, choose one explicit policy:

- school-managed email per learner (preferred with Appwrite email/password); or
- invite-only account creation plus a documented admin-assisted recovery process that still uses valid unique Appwrite email identifiers and has tested identity verification; or
- a separately designed username-based authentication service, which is a different auth architecture and must not be improvised by mixing password hashes with Appwrite sessions.

Do not enable SMS OTP by default; SMS generally has a provider cost. OAuth is optional and not required for student accounts.

## 2. Required screens and flows

### Signup

1. User enters email, full name, password; accepts school privacy/terms policy.
2. Client calls Appwrite Account create.
3. Create email/password session if the SDK flow requires it, then request email verification.
4. Create a minimal profile via authenticated `profile.bootstrap` Function. Initial `status=pending` or approved low-privilege role only according to signup policy; role cannot come from client input.
5. User sees a clear pending/verify state. Do not show teacher/admin dashboard.
6. After email verification, update profile activation only through server-side trusted process.

### Login

1. Validate form client-side for usability; server provider remains authoritative.
2. Appwrite creates an email/password session.
3. Fetch current account and server profile.
4. Check email verification and `profile.status`.
5. Route according to server role; handle `pending`, `locked`, missing profile and service errors separately.
6. Never store password in localStorage, IndexedDB, cookie written by app code or logs.

### Logout

- Delete the current Appwrite session.
- Clear React Query/cache and in-memory profile.
- Clear user-scoped Realtime subscriptions.
- Clear sensitive local ephemeral data; keep only encrypted, explicitly recoverable draft according to exam policy.
- For “logout all devices” use privileged server operation after verifying admin/self-service policy.

### Email verification

- Request verification email with exact absolute URL `https://<domain>/verify-email`.
- On landing page parse `userId` and `secret`; call Account verification update; validate error/expiry/replay.
- Remove the secret from visible URL/history after successful processing where possible.
- Do not trust query params alone; let Appwrite API validate token.

### Password recovery

- Recovery request response must not reveal whether an email is registered.
- Send recovery link to exact absolute URL `https://<domain>/reset-password`.
- Page uses `userId` + `secret` to set new password; let Appwrite validate one-time secret.
- After reset, require new login; invalidate old sessions according to configured security policy.
- Do not send temporary passwords through email or show passwords to admin.

### OAuth (optional)

- Only enable Google/GitHub when the target users can use those accounts and the school policy allows it.
- Configure provider secrets in Appwrite Console, never Vite env.
- Register callback/redirect URLs exactly; test cancelled login, provider denial, new account and account-linking collision.
- Never make a social account the only admin recovery route.

### MFA

- Require MFA for admin; use available non-SMS methods (for example authenticator/TOTP if supported by project plan/version).
- Store recovery codes securely offline; do not log them.
- Test lost-device recovery with owner before production.

## 3. Appwrite API mapping

| User action | Appwrite API family | Trust boundary |
|---|---|---|
| account signup | Account API / Client SDK | client user session; server assigns role/profile policy |
| login | Account API email/password session | Appwrite validates credential |
| current user | Account API get | current session |
| logout | Account API delete current session | current session |
| verify email | Account API createVerification/updateVerification | one-time server-issued secret |
| recovery | Account API createRecovery/updateRecovery | one-time recovery secret |
| OAuth | Account API OAuth2 session | provider configuration in console |
| set/change role | Users API/profile Function | trusted server only |
| lock/disable user | Users API/session management | trusted server only + audit |

## 4. Session and browser security

- Use official Appwrite SDK session management; do not write custom auth token storage.
- Configure session maximum age and concurrent session limit deliberately.
- On 401/expired session, clear user state and route to login without retry loop.
- Do not include session JWT in query params, analytics, crash logs or external links.
- Use HTTPS only in staging/production; exact origin allowlist; strict CSP compatible with Appwrite endpoint.
- Do not put secret values in frontend environment variables; `VITE_` variables are public after build.
- Use CSRF controls for any custom cookie-based backend; do not create custom cookie auth unnecessarily.

## 5. Password policy

- Enforce strong password policy using Appwrite policy controls available in current plan/version.
- No weak fixed temp password shared by a whole class.
- No plaintext, reversible encryption or custom MD5/SHA1 password storage.
- Rate-limit login/recovery/signup and challenge suspicious bursts.
- Generic error messages for wrong credentials and unknown recovery email; monitor abuse without storing passwords.

## 6. Role provisioning

- Sign-up never takes `role` as trusted data.
- New profile defaults to pending until approval/invite policy passes.
- Admin role assigned only by bootstrap process or admin Function after re-auth/MFA.
- Teacher role requires active teacher assignment and subject mapping.
- Student role requires class enrollment or approved student onboarding.
- Locking a profile must also block new business requests and revoke sessions where policy requires.

## 7. Auth acceptance tests

- [ ] Signup and duplicate email behavior.
- [ ] Password mismatch/weak-password validation.
- [ ] Valid/invalid login; rate limit; account pending/locked.
- [ ] Session persists safely across refresh; no session means no protected data.
- [ ] Current logout and revoke all sessions.
- [ ] Verification valid, expired, replayed and wrong-user cases.
- [ ] Recovery valid, expired, replayed and unknown email response parity.
- [ ] OAuth success/cancel/identity collision if enabled.
- [ ] Admin MFA enabled and recovery process tested.
- [ ] User cannot modify role/status through UI, prefs, direct API or malicious payload.
- [ ] User A cannot load User B profile/attempt/file.
