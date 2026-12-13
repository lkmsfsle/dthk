# 13. Bản đồ nền tảng miễn phí — nên dùng gì, không nên dùng gì

## Recommended one-stack

**Appwrite Cloud Free + Cloudflare Pages Free + GitHub + (optional) Brevo + (optional) Turnstile.** Chỉ bật dịch vụ thực sự cần. Appwrite là nguồn sự thật duy nhất cho Auth/profile/database/files.

### Mỗi nền tảng phụ trách một vai trò

| Nền tảng | Lớp | Được dùng cho LớpBài | Không dùng cho |
|---|---|---|---|
| Appwrite Cloud | Backend | account/session, DB, storage, functions, realtime | billing/AI credit |
| Cloudflare Pages | Static hosting | build frontend, preview, HTTPS | private API secrets, user-file persistence |
| GitHub | source/CI | version history, PR, tests | school data, backups unencrypted, public credentials |
| Brevo | Email | verification, password recovery, transactional notification | SMS/OTP; marketing campaigns không liên quan |
| Turnstile | Anti-bot | challenge signup/login/import | authorization, identity, rate-limit thay thế |
| Mailpit | Local dev | preview email locally | real production delivery |
| Supabase | Alternative backend | chỉ thay Appwrite sau migration plan | dual-write hoặc second Auth provider |
| Firebase Spark | Alternative backend/services | Firebase-only alternative, FCM/App Check | add-on chỉ để “cộng quota” |
| Workers/D1 | Alternative backend | lightweight edge stack thay Appwrite | authoritative second DB |
| R2 | Optional object storage | chỉ khi Appwrite storage không đủ và cost safety được chấp thuận | default file store khi chưa có spend safety |
| Render Free | demo | isolated throwaway demo with synthetic data | real exams, persistent uploads, production DB |
| Neon Free | alternative Postgres | SQL-centric branch/prototype | unnecessary second DB alongside Appwrite |

## Quyết định giữa Appwrite Cloud và Appwrite self-host

| Chọn | Khi nào | Tiền/đổi lại |
|---|---|---|
| Appwrite Cloud Free | cần bắt đầu nhanh, không muốn quản server | $0 plan có quota/pausing; phụ thuộc nhà cung cấp/data location |
| Appwrite self-host local | development, test API, học cách vận hành | phần mềm OSS nhưng cần Docker và máy local tối thiểu 2 CPU, 4GB RAM, 2GB swap; không phải hosting internet production |
| Appwrite self-host internet | chỉ khi có hạ tầng đáng tin cậy và người chịu trách nhiệm | VPS/server, domain, backup, monitoring, mail, TLS và bảo trì có thể tốn tiền |

Không nhầm “self-host là miễn phí” với “máy chủ production miễn phí”. Không khuyến nghị host Appwrite lên free web dyno không có persistent storage.

## Các nguồn có ích ngoài backend

- Cloudflare Pages: static app; free plan ghi 500 builds/month, 1 concurrent build.
- GitHub Actions: standard runner miễn phí trên public repos; private usage phụ thuộc gói/tài khoản.
- Brevo: 300 email/day trên free plan, no-cost time limit theo help center. Xác thực sender/domain và delivery policy vẫn áp dụng.
- Cloudflare Turnstile: bot challenge miễn phí theo trang plan; server phải verify token.
- Lucide / KaTeX / Playwright / axe-core / Be Vietnam Pro: OSS theo license riêng, kiểm version và notice.

## Anti-patterns

- Dùng Appwrite + Supabase Auth + Firebase Auth chung một app.
- Dùng Render Free cho SQLite local file hoặc upload user data (filesystem ephemeral; Postgres free expires).
- Dùng R2 không có budget guard chỉ vì có free allowance.
- Bật Vercel Hobby trước khi đọc điều kiện personal/non-commercial usage.
- Đặt Cloudflare Worker cron để ping dịch vụ free khác tránh sleep; đây là né cơ chế free tier, không được làm.
- Dùng Google/GitHub OAuth làm login bắt buộc nếu học sinh không có account phù hợp.
- Gửi email học sinh qua dịch vụ marketing/analytics nếu không cần.
