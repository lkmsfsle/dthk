# Implementation status (update during coding)

Status at packaging: **architecture/runbook only; Appwrite project and application auth UI are not provisioned/implemented in this repo**.

| Item | Status | Evidence / next step |
|---|---|---|
| Core domain logic | Partial | `packages/core`; run existing tests |
| Appwrite project | Not created | owner create via `docs/14-appwrite-setup.md` |
| Auth screens | Not implemented | Phase 1 in `docs/06-workflow.md` |
| Auth backend | Provider is specified, not wired | implement Appwrite SDK per `appwrite/AUTH_FLOWS.md` |
| TablesDB | Model specified, not provisioned | use `appwrite/DATA_MODEL.md` |
| Row Security | Matrix specified, not tested against project | `appwrite/PERMISSIONS_MATRIX.md` |
| Functions | API contract specified, not deployed | create `lopbai-api` after tests and approval |
| Storage | Bucket policy specified, not provisioned | `docs/14-appwrite-setup.md` |
| Frontend hosting | target Cloudflare Pages | no deployment performed |
| Email/Turnstile | optional provider plan | configure only after sender/domain/need reviewed |
| Backup/restore | procedure specified | run staging restore drill before production |

When implementation starts, update this file with commit/hash, versions, tests actually run, deployment IDs only if safe to disclose, outstanding risks, and next exact task. Never write API keys or personal information here.
