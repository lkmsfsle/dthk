# 06. Workflow phát triển, kiểm thử và phát hành

## 1. Vòng đời một thay đổi

1. **Hiểu:** đọc `AGENTS.md`, đúng docs/skill/rule liên quan và trạng thái thật của repo.
2. **Định nghĩa:** 3–7 tiêu chí nghiệm thu, role/data/state/error và chi phí/quota.
3. **Thiết kế:** nêu file/layer, migration, rollback, privacy impact.
4. **Triển khai:** core thuần trước; adapter Appwrite sau; UI sau cùng. Không trộn SDK vào core.
5. **Kiểm thử:** unit → integration + permission tests → UI/responsive/a11y → e2e/device → load theo rủi ro.
6. **Review:** session/JWT, role, row ACL, ownership, API key, answer key, quota, audit, retry, idempotency.
7. **Bàn giao:** diff, test evidence, chưa kiểm, chi phí/quota, go/no-go.

Không dừng xin duyệt kế hoạch khi phạm vi rõ. Phải dừng trước deploy production, migration dữ liệu thật, xóa dữ liệu/file, cấp admin, chuyển provider, bật billing hoặc hành động không thể đảo ngược.

## 2. Lộ trình triển khai Appwrite-first

| Giai đoạn | Phạm vi | Điều kiện hoàn tất |
|---|---|---|
| 0 | Vite/React/TS, lint/typecheck, env, design system | local build; env validation; không có secrets client |
| 1 | Appwrite project, platform origins, Auth email/password, login/logout/signup | login đúng; session restore; invalid credentials; rate limit; test mobile |
| 2 | verify email, recovery, MFA admin, profile, pending approval, bootstrap admin | account lifecycle hoạt động; không self-assign role |
| 3 | TablesDB schema/index/Row Security, Function API, audit | permission matrix được test âm/dương; Function kiểm actor/ownership |
| 4 | admin users/subjects/classes; teacher membership | tạo/khóa/cấp role/teacher subject; audit |
| 5 | question bank/import/approval, exams/snapshot | answer key không gửi xuống student |
| 6 | assignments, attempts, autosave, submit, grading | idempotency/seq/deadline server; reconnect và conflict |
| 7 | Storage uploads, notifications, Realtime | private bucket, upload validation, ACL |
| 8 | PWA/offline, reporting/export, scheduled tasks | offline drafts, quota handling, export/restore |
| 9 | staging, accessibility, security review, load test, deploy | release gate pass; backup restore tested; owner sign-off |

## 3. Auth lifecycle acceptance

- Login: đúng/sai password, account locked, unverified, pending, rate-limited.
- Session: refresh/reload, expired session, logout current, logout all, session limit.
- Signup: duplicate email, weak password, email delivery unavailable, pending approval.
- Verification: valid, expired, replayed, wrong user, duplicate click.
- Recovery: valid, expired, replayed, unknown email (không tiết lộ email có tài khoản hay không).
- Role: account thường không thể nâng role bằng request/UI/localStorage/prefs.
- Admin: MFA enabled, bootstrap one-time, admin cuối cùng không bị khóa/xóa.

## 4. Kiểm thử

- Core unit: `node --experimental-strip-types --test packages/core/test/*.test.ts`.
- SQLite reference: Python sqlite3 memory database executes `database/schema.sql`.
- Appwrite integration: dev project hoặc local Docker; dùng dữ liệu giả; verify permission matrix bằng tài khoản 4 role.
- E2E: Playwright local; mỗi role test positive và negative (IDOR/cross-class/cross-subject).
- A11y: axe-core + kiểm keyboard/focus/screen reader thủ công.
- Responsive: 320, 360, 390, 768, 1024, 1280, 1440; portrait/landscape; keyboard ảo.
- Load: dữ liệu giả và staging; đo request count, database reads/writes, storage, function execution và burst login/submit.

Repo hiện có thể chưa cài frontend/test runner. Không ghi PASS cho test chưa có hoặc chưa chạy.

## 5. Environments

- `local`: `.env.local`, project Appwrite dev hoặc local Docker; data giả.
- `staging`: project riêng + Pages preview; data giả.
- `production`: project riêng, domain/origin chính xác, quota guard, backup export, policy privacy và người vận hành.

Không dùng cùng Appwrite project cho staging và production. Không có secrets trong GitHub Pages/Cloudflare public variables hoặc `VITE_*`.

## 6. Release gate

- [ ] No Critical/High security issue.
- [ ] Không API key/secret trong client bundle/source map/log.
- [ ] Các role test âm/dương và cross-tenant isolation pass.
- [ ] Answer key/rubric/private scoring không rò qua API/client cache.
- [ ] Auth lifecycle đầy đủ (verify/recovery/logout/MFA admin).
- [ ] Upload MIME/size validation, private ACL, signed URL/token expiry nếu dùng.
- [ ] Autosave/submit idempotent; server deadline; duplicate request tests.
- [ ] Offline draft ghi rõ trạng thái sync; không claim saved khi server chưa ACK.
- [ ] Quota đã được dự toán và có safe stop; không auto-upgrade/billing.
- [ ] Backup export và restore đã thử ở project test.
- [ ] Responsive/a11y/browser matrix có bằng chứng.
- [ ] Chủ dự án duyệt deploy, data region, retention và privacy notices.

## 7. Rollback

- Frontend: redeploy deployment tĩnh đã biết tốt.
- Function: giữ function deployment version trước đó; không thay đổi schema không tương thích.
- Schema: additive-first; khi cần đổi cột, tạo migration có backfill rồi mới xóa cột ở release riêng.
- Data: restore vào staging trước; xác minh counts/relations; production restore chỉ do chủ hệ thống duyệt.
