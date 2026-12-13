# 14. Appwrite — hướng dẫn thiết lập từ số 0

> Đây là checklist triển khai, không phải trạng thái đã provision. Chủ dự án tự tạo project và giữ quyền sở hữu. Agent không đăng nhập, không tạo cloud resource hoặc deploy thay người dùng.

## A. Chọn môi trường

### Khuyến nghị bắt đầu: Appwrite Cloud Free

1. Tạo Appwrite account theo điều khoản và yêu cầu tuổi/tổ chức của nhà cung cấp.
2. Tạo Personal Projects Free organization/project; chỉ cần 1 project cho local/staging trong giai đoạn đầu. Khi tách production, kiểm tra giới hạn 2 projects.
3. Chọn region phù hợp yêu cầu dữ liệu và người dùng; ghi lại region trong `IMPLEMENTATION_STATUS.md`.
4. Không nâng cấp, add card, bật billing hoặc tạo add-on.
5. Lưu Project ID và endpoint; đây không phải secret. API key mới là secret.

### Appwrite local/self-host

Chỉ dùng local development hoặc máy chủ mà chủ dự án quản lý. Docs Appwrite hiện nêu tối thiểu 2 CPU cores, 4GB RAM, 2GB swap, Docker Compose v2. Production còn cần HTTPS, rate limits, SMTP, logging, backups, updates và capacity planning. Không coi máy cá nhân hoặc free web service ephemeral là production server.

## B. Tạo project Web Platform

1. Appwrite Console → Project → Add platform → Web.
2. Development hostname: `localhost`.
3. Production: thêm hostname chính xác của Cloudflare Pages (`<site>.pages.dev`) và custom domain nếu sau này có.
4. Không dùng wildcard origin nếu không bắt buộc.
5. Vite env public chỉ gồm endpoint/project ID/database ID/function IDs/bucket IDs. Không có API key, SMTP password hoặc server token trong `VITE_*`.

Mẫu local `apps/web/.env.example`:

```env
VITE_APPWRITE_ENDPOINT=https://<REGION>.cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=replace-with-project-id
VITE_APPWRITE_DATABASE_ID=lopbai-main
VITE_APPWRITE_FUNCTION_ID=lopbai-api
VITE_APPWRITE_AVATAR_BUCKET_ID=avatars
VITE_APPWRITE_SUBMISSION_BUCKET_ID=submissions
VITE_REQUIRE_EMAIL_VERIFICATION=true
```

## C. Auth policies

- Enable email/password.
- Disable phone/SMS auth unless a funded/approved sender exists (zero-cost default: off).
- Disable anonymous auth for real school data.
- Configure password strength/history; require strong password; do not impose unrealistic rotation without compromise signal.
- Set session max age/limit to policy; enable invalidate sessions after password change if available.
- Enable email verification before accessing student/class/attempt data.
- Configure recovery URL and verification URL to exact app routes.
- Add OAuth provider only if there is a real use case; configure client ID/secret in Appwrite Console only.
- Require MFA for admin accounts; do not make MFA a mandatory external SMS flow.
- Review signup/email policy, disposable domains and abuse limits without blocking legitimate school-managed addresses.

## D. Email provider

Appwrite Messaging requires a configured provider for custom email messages. For self-host, SMTP must be set up for production delivery. Brevo Free currently lists 300 emails/day; this quota may be enough for a prototype but not guaranteed for a school-wide launch. Steps:

1. Decide whether Auth system emails use built-in configured delivery or custom SMTP for this project/version; verify in staging.
2. If using Brevo, create sender and verify identity/domain according to provider rules.
3. Add SMTP provider in Appwrite Messaging; store SMTP username/password only in provider settings.
4. Send verify, recovery and invite test emails to controlled test inboxes.
5. Confirm SPF/DKIM/DMARC where domain configuration is available; check spam folder and link host.
6. Set daily internal budget below 300/day; no marketing blasts.
7. When provider unavailable, keep accounts pending and show retry path; do not skip verification silently.

## E. Create database/tables

1. Create one TablesDB: `lopbai-main`.
2. Create tables listed in `appwrite/DATA_MODEL.md`.
3. Add typed columns and required indexes before feature implementation.
4. Enable Row Security on every table with user/teacher/class/attempt/private data.
5. Default table permissions to no client access. Open only the minimum safe read/create scope; prefer Function-mediated writes.
6. Keep answers/answer_key in server-only table or server-only projection. Student endpoint must return a sanitized snapshot without answer keys or teacher notes.
7. Add indexes per query catalogue. Do not add every conceivable index; extra indexes consume storage/write cost.
8. Test `admin`, `head`, `teacher A`, `teacher B`, `student A`, `student B` with cross-class/cross-subject negative cases.

## F. Storage buckets

Free profile currently lists one bucket/project. Begin with one bucket and path conventions; create separate buckets only after reviewing the plan. Enable file security; keep all files private. Restrict maximum file size/type in bucket settings and validate again in Function. Suggested path: `submissions/<attemptId>/<randomFileId>`, not name/email/student code. Never expose permanent public token URL for private submissions.

## G. Functions

Free profile currently allows two functions/project. Recommended:

- `lopbai-api`: one router for all authenticated business mutations and private projections.
- `lopbai-maintenance`: optional event/schedule function; only create when cron/event logic is necessary.

Configure function execute permission deliberately; authenticated operations should require verified session. Set ephemeral function API key scopes to minimum. Configure env variables at Function level. No secrets in Git. Add timeout, logs, retry rules and rate limits. On Free/Education schedule intervals start at 60 minutes; if a specific job requires more frequent timing, do not assume a shorter schedule is supported.

## H. Realtime

- Subscribe only to relevant row/channel events after profile and role are loaded.
- Realtime is an optimization, never source of truth for deadline/score/submit.
- On reconnect, re-fetch server state with bounded backoff.
- Unsubscribe on logout, route change or component unmount.

## I. Appwrite project checklist

- [ ] Project created in Free plan, no billing action.
- [ ] Region and data residency decision recorded.
- [ ] Web platforms include localhost and exact production origins.
- [ ] Auth policies and URLs configured.
- [ ] Email provider test passed or signups are intentionally invite-only/pending.
- [ ] TablesDB + typed tables + indexes configured.
- [ ] Row Security enabled for private tables.
- [ ] Storage file security on; private bucket.
- [ ] Function permission/scopes/env set.
- [ ] Test accounts for all roles created using synthetic data.
- [ ] Negative permission tests pass.
- [ ] Backup/export and restore test completed.
- [ ] Quota dashboard reviewed; no usage-based paid feature enabled.

## Official references

- React quick start: https://appwrite.io/docs/quick-starts/react
- Auth accounts: https://appwrite.io/docs/products/auth/accounts
- Auth email/password: https://appwrite.io/docs/products/auth/email-password
- Auth security: https://appwrite.io/docs/products/auth/security
- TablesDB: https://appwrite.io/docs/products/databases/tablesdb
- Table permissions: https://appwrite.io/docs/products/databases/tablesdb/permissions
- Storage buckets: https://appwrite.io/docs/products/storage/buckets
- Functions quick start: https://appwrite.io/docs/products/functions/quick-start
- Function env: https://appwrite.io/docs/products/functions/environment-variables
- Email messaging: https://appwrite.io/docs/products/messaging/send-email-messages
- SMTP: https://appwrite.io/docs/products/messaging/smtp
- Self-host preparation: https://appwrite.io/docs/advanced/self-hosting/production
