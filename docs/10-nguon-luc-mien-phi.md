# 10. Nguồn lực miễn phí — bản đồ dùng có chọn lọc

> Kiểm tra nguồn chính thức ngày **13/12/2026**. Free tier, quota, điều kiện tài khoản, data region và điều khoản có thể thay đổi. Trước khi bật dịch vụ phải mở link chính thức lại. Mức $0 không đồng nghĩa miễn phí vô hạn, không cần xác minh tài khoản hoặc phù hợp production.

## 1. Stack khuyến nghị cho LớpBài

| Lớp | Chọn | Dùng việc gì | Giới hạn / lưu ý |
|---|---|---|---|
| Backend/Auth | Appwrite Cloud Free | Auth, TablesDB, Storage, Realtime, Functions | 2 projects; 1 TablesDB và 1 bucket/project; 2 Functions/project; 75K MAU; 500K DB reads; 250K writes; 2GB storage; 5GB bandwidth; 750K executions; quota chia sẻ; project pause sau 1 tuần không hoạt động |
| Frontend hosting | Cloudflare Pages Free | React/Vite static site, preview | 500 builds/tháng; 1 build đồng thời; timeout 20 phút |
| Code | GitHub Free | source, PR, issues đã làm sạch | Actions runner tiêu chuẩn miễn phí cho public repo; private có quota included và có thể phát sinh khi vượt; đặt workflow manual/local nếu muốn zero-bill chắc chắn |
| Anti-bot | Cloudflare Turnstile Free | bảo vệ signup/login/import khi cần | token phải verify ở backend; không thay rate-limit hay auth |
| Transaction email | Brevo Free (tùy chọn) | verify/recovery/invite nếu SMTP cần riêng | 300 email/ngày; giới hạn và xác thực sender/domain có thể áp dụng; không gửi dữ liệu học sinh không cần thiết |
| UI icons | Lucide | icon UI | mã nguồn mở, kiểm license package/phiên bản |
| Web runtime | React + Vite + TypeScript | frontend | OSS; cần kiểm license của từng package và version |
| Test | Node built-in test, Python sqlite3, Playwright, axe-core | unit/schema/e2e/a11y | chạy local; test thực cần browser và dữ liệu giả |
| Offline | IndexedDB, Service Worker, Cache API | draft/static shell | quota và eviction do browser quản lý; không cache dữ liệu nhạy cảm tùy tiện |

### Appwrite Cloud Free — xác minh quota

Theo trang giá chính thức đang hiển thị: Free $0, tối đa 2 project, 1 TablesDB/project, 1 bucket/project, 2 functions/project, 75K MAU, 500K database reads, 250K writes, 2GB storage, 5GB bandwidth và 750K executions; tài nguyên shared across projects. Dự án có thể pause sau 1 tuần không hoạt động. Đây là profile phù hợp MVP, không bảo đảm SLA/production scale.

### Cloudflare Pages Free

Trang giới hạn chính thức ghi 500 builds/tháng và 1 concurrent build. Static assets phù hợp host frontend; không dùng filesystem static host để lưu file người dùng hoặc session.

## 2. Nền tảng thay thế — không ghép đồng thời

| Nền tảng | Free facts đã xác minh | Dùng khi nào | Vì sao không chọn song song |
|---|---|---|---|
| Supabase Free | 50K MAU, 500MB DB, 1GB storage, 5GB egress; 2 active projects; pause sau 1 tuần không hoạt động; không có automatic backups ở Free | thay Appwrite nếu Postgres/SQL/Firebase-style auth phù hợp hơn | hai bộ Auth/DB/ACL tạo source-of-truth kép và migration phức tạp |
| Firebase Spark | Không cần payment method ở Spark; Authentication 50K MAU theo pricing page cho dịch vụ auth phù hợp; email verification 1,000/day và password reset 150/day theo limits page; Phone/SMS yêu cầu điều kiện/gói khác | app đã dùng Firestore/FCM hoặc yêu cầu Firebase-native | không ghép Firebase Auth với Appwrite Auth trong một app trừ migration có thiết kế |
| Cloudflare Workers + D1 | Workers Free 100K requests/day và 10ms CPU/invocation; D1 5M rows read/day, 100K writes/day, 5GB total storage, 10 DB | backend nhẹ/SQLite edge nếu không dùng Appwrite | đây là một backend thay thế; không tạo 2 database authoritative |
| Cloudflare R2 | 10GB-month, 1M Class A ops, 10M Class B ops/tháng, egress free | file lớn/egress cao nếu có hard budget và billing safeguards | vượt free allowances có thể tính tiền ở plan usage-based; không bật mặc định |
| Render Free | Web service idle 15 phút sẽ spin down; filesystem ephemeral; Free Postgres expires after 30 days | demo ngắn, không chứa dữ liệu thật | không phù hợp dịch vụ thi/production cần ổn định |
| Neon Free | Free Postgres quotas có giới hạn compute/storage/egress; scale-to-zero sau idle | thử DB Postgres độc lập | không cần thêm database khi Appwrite TablesDB đã đủ |
| Brevo Free | 300 email/day, free không thời hạn theo help center | SMTP cho verification/recovery/invites | sender/domain, deliverability và quota là giới hạn; email backlog không thay thế thông báo app |

Không dùng mọi nền tảng chỉ vì miễn phí. **Chọn một backend duy nhất.** Các nền tảng ở cột “thay thế” chỉ là phương án chuyển đổi có chủ đích.

## 3. Tài nguyên local/OSS nên tận dụng

| Mục đích | Tài nguyên | Ghi chú |
|---|---|---|
| Phát triển JS | Node.js LTS | runtime local, no API credit |
| DB local | SQLite + Python sqlite3 | test schema/fixture; không coi SQLite memory là production DB |
| Backend local Appwrite | Docker Compose Appwrite | cần máy local đủ tài nguyên; không cần server thuê |
| Frontend | React, Vite, TypeScript, CSS variables | chỉ cài package thật sự cần |
| Form validation | Zod hoặc validation nội bộ | không validate phía client thay server |
| Math | KaTeX | chỉ cài khi UI có công thức |
| A11y | axe-core + manual keyboard test | automated scan không thay người dùng thử |
| E2E | Playwright | chạy local; không bắn load test production |
| Email preview local | Mailpit | chỉ bắt email ở dev; không giao email thật |
| Font | Be Vietnam Pro (OFL 1.1) hoặc system font | tải từ nguồn chính thức; kèm license |
| Icons | Lucide | không kéo cả icon font nếu tree-shake được |
| PWA | Web App Manifest, Service Worker | APIs có sẵn; kiểm quota/offline |
| Import/export | File API, Blob, Web Worker, CSV native | giới hạn file và validate server |
| Browser storage | IndexedDB | local drafts; quota browser không được đảm bảo |

## 4. Tài nguyên free không nên mặc định dùng

- R2 pay-as-you-go: dù có allowance miễn phí, vẫn có billing path khi vượt.
- Render/Neon free DB: sleep/expiry ảnh hưởng hệ thống thi.
- Vercel Hobby: phải kiểm điều kiện sử dụng phi thương mại và giới hạn account trước khi dùng.
- Email/SMS/OTP provider ngoài: SMS thường có phí; không bật SMS login.
- AI/LLM/image/audio APIs: không cần cho sản phẩm lõi và có thể yêu cầu credit.
- Public demo databases, public file buckets, shared anonymous account: rủi ro rò dữ liệu.

## 5. Tài liệu nguồn chính thức

- Appwrite pricing: https://appwrite.io/pricing
- Appwrite Free plan / shared quota: https://appwrite.io/docs/advanced/billing/free
- Appwrite Auth accounts: https://appwrite.io/docs/products/auth/accounts
- Appwrite self-hosting: https://appwrite.io/docs/advanced/self-hosting
- Appwrite production prep: https://appwrite.io/docs/advanced/self-hosting/production
- Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- Workers pricing and D1 limits: https://developers.cloudflare.com/workers/platform/pricing/
- R2 pricing: https://developers.cloudflare.com/r2/pricing/
- Supabase pricing: https://supabase.com/pricing
- Firebase pricing: https://firebase.google.com/pricing
- Firebase Auth limits: https://firebase.google.com/docs/auth/limits
- GitHub Actions billing: https://docs.github.com/en/actions/concepts/billing-and-usage
- Render Free: https://render.com/docs/free
- Neon Free quotas: https://neon.com/pricing
- Brevo Free limits: https://help.brevo.com/hc/en-us/articles/208580669-FAQs-What-are-the-limits-of-the-Free-plan

## 6. Chính sách tài khoản

Không hướng dẫn hay tự động hóa việc vượt age gate, billing gate, giới hạn địa lý, verification hoặc điều khoản nhà cung cấp. Nếu nền tảng yêu cầu chủ tài khoản đủ tuổi/được người lớn hoặc tổ chức quản lý, phải tuân thủ đúng yêu cầu của nền tảng. Không đưa thông tin giả để tạo tài khoản.
