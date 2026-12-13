# 17. Operations, backup, restore and deployment

## 1. Deployment profile

- Build React/Vite static assets locally/CI.
- Deploy to Cloudflare Pages Free from GitHub only after approval.
- Configure Appwrite Web platform with exact Pages hostname and production origin.
- Keep separate Appwrite dev/staging/prod projects when quota allows; Free allows a small number of projects, so plan project usage carefully.
- No server-side secrets in Pages environment for static app. Backend secrets live in Appwrite Function/provider configuration.
- Do not use Workers paid plan, R2 pay-as-you-go, paid add-ons or billing without owner approval (default no).

## 2. Backup scope

A database export alone is incomplete. Backup plan includes:

1. TablesDB rows: users/profiles, classes, question bank, exams, assignments, attempts, grades, audit metadata.
2. Storage files: avatar/submission files and metadata mapping.
3. Project configuration: table schemas/indexes, bucket settings, function source/version, auth policies, provider config names (not passwords), environment variable names (not secret values).
4. Code and migrations: Git source + lockfiles + schema reference.
5. Recovery assets: admin ownership and key rotation procedure (not secret values in backup archive).

## 3. Zero-cost backup approach

- Export via Appwrite CLI/API with a dedicated least-scope server credential only in a trusted local environment.
- Encrypt archive locally before copying anywhere; use an established encryption tool and keep key separate/offline.
- Keep one local encrypted copy and, if permitted, one separate offline copy under responsible owner control.
- Avoid committing backups to GitHub or uploading to public drives.
- Verify checksums and counts; retain versioned schema metadata.
- Define RPO/RTO with school/admin; no backup plan is complete without restore testing.

If no provider offers free, private, durable backup with no billing path, use encrypted offline backup rather than claim “free cloud backup”.

## 4. Restore drill

1. Create isolated staging/test project.
2. Restore table schemas and indexes.
3. Restore users/profiles mapping without copying live sessions/passwords.
4. Restore dependent rows in dependency order.
5. Restore files and rewrite references if IDs change.
6. Run referential/count checks and permission tests.
7. Test login, class roster, attempt history and file authorization with synthetic accounts.
8. Record duration, missing items and checksum.
9. Never overwrite production without owner approval and a fresh backup.

## 5. Monitoring without paid observability

- Use Appwrite Console project usage, Function execution logs and provider dashboards.
- Cloudflare Pages deployment/build status and built-in analytics where included.
- Local health checklist and redacted app error IDs.
- Do not add analytics SDK by default. If introduced, verify privacy, age-appropriate policy, data residency and quota.
- Keep logs short-lived, no session/JWT/password/answer key/PII payloads.

## 6. Incident response

- Auth breach: lock affected account, revoke sessions, reset credentials through official flow, inspect audit.
- Data leak: disable affected access/bucket/Function, preserve sanitized evidence, notify responsible operator/organization according to applicable policy.
- Quota exhaustion: stop noncritical writes/features; keep local pending drafts; do not auto-switch backend or upgrade.
- Appwrite outage/paused project: static status page, no claim that submit/save succeeded; reconcile only through idempotent server state.
- Provider email failure: keep pending/queue state and show retry; never bypass verification silently.

## 7. Before production

- Data processing/privacy notice, retention and guardian/school approvals completed by responsible operator.
- Region/data residency reviewed.
- Backup restore drill passed.
- Role/IDOR tests pass.
- Load test stays inside free quotas with safety margin.
- Alert process and owner contact established.
- Deployment and production data migration explicitly approved.
