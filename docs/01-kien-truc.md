# 01. Kiến trúc LớpBài — Appwrite-first, free-first

> Trạng thái: **kiến trúc mục tiêu để triển khai**. Repo hiện có core logic và đặc tả; chưa có frontend/backend hoàn chỉnh. Không coi sơ đồ hoặc checklist là bằng chứng dịch vụ đã được tạo.

## 1. Quyết định kiến trúc

**Backend chính: Appwrite Cloud Free** cho Auth, TablesDB, Storage, Realtime và Functions. **Frontend: React + Vite + TypeScript**, build tĩnh và host trên **Cloudflare Pages Free**. **GitHub** giữ mã nguồn và CI. **Cloudflare Turnstile** chỉ là lớp chống bot tùy chọn. Email giao dịch dùng Appwrite Auth/Messaging với nhà cung cấp email cấu hình riêng; ưu tiên Brevo Free nếu đáp ứng kiểm tra domain và điều khoản.

Không chạy hai backend production song song. Supabase và Firebase chỉ là phương án thay thế độc lập nếu Appwrite không đáp ứng; Neon/Render không được thêm chỉ vì có free tier. Mọi dịch vụ phải qua `.agents/rules/free-first.md` và `docs/13-platform-landscape.md`.

### Sơ đồ runtime

```text
Người dùng (mobile / tablet / desktop / PWA)
        │ HTTPS
        ▼
Cloudflare Pages (React + Vite static assets)
        │ Appwrite Web SDK / HTTPS
        ▼
Appwrite Cloud project
  ├─ Auth: accounts, sessions, verification, recovery, OAuth
  ├─ TablesDB: profiles, subjects, classes, questions, exams, attempts...
  ├─ Storage: avatars, attachments, submissions (private buckets)
  ├─ Realtime: notifications / progress updates
  ├─ Functions: privileged business operations + scheduled maintenance
  └─ Logs / usage / permissions
        │
        ├─ Brevo SMTP (tùy chọn; email giao dịch, giới hạn free)
        └─ Turnstile verify (tùy chọn; token chỉ được xác minh server-side)

GitHub: source + review + lightweight CI (không chứa dữ liệu thật)
Local: unit tests + SQLite contract + browser/device tests
```

## 2. Lý do chọn Appwrite làm backend trung tâm

- Một bộ sản phẩm thống nhất: Auth, TablesDB, Storage, Functions, Realtime và Sites.
- Có SDK client/server và phân quyền theo bảng/hàng/file.
- Có thể chuyển từ Cloud sang self-host với cùng họ API/SDK; tuy vậy self-host vẫn cần máy chủ, điện, mạng, cập nhật, email và backup.
- Free Cloud phù hợp giai đoạn MVP/thử nghiệm nhưng có quota dùng chung, giới hạn 2 Functions/project và project có thể pause sau 1 tuần không hoạt động. Đây **không phải cam kết SLA hay miễn phí vô hạn**.
- Không cần AI API, model credit hoặc dịch vụ sinh nội dung để app hoạt động.

## 3. Ranh giới tin cậy

| Thành phần | Được làm | Không được làm |
|---|---|---|
| Browser/client SDK | Đăng ký/đăng nhập, lấy session hiện tại, đọc dữ liệu được cấp quyền, tải file được phép | Chứa API key; tự gán role; đọc answer key; sửa điểm; quyết định deadline |
| Appwrite Auth | Quản lý account/session/password/verification/recovery/OAuth | Thay thế domain authorization của LớpBài |
| TablesDB client | Đọc/ghi những row được grant permission phù hợp | Coi query filter là lớp bảo mật duy nhất |
| Appwrite Function | Kiểm JWT/session, role, ownership, dữ liệu, quota; thực hiện thao tác đặc quyền | Tin role hoặc ownerId do client gửi mà chưa xác minh |
| API key/function key | Chỉ ở server/function, scope nhỏ nhất | Đưa vào `VITE_*`, HTML, source map, repo, log |
| Cloudflare Pages | Host tài nguyên tĩnh | Lưu secret, dữ liệu thi hoặc database file trong filesystem |
| GitHub | Mã nguồn, workflow, issue đã làm sạch dữ liệu | Public repo chứa dữ liệu học sinh, file backup hoặc env thật |

**Lưu ý đặc biệt:** Server SDK dùng API key có thể bỏ qua quyền row/table; vì vậy Function phải xác minh danh tính và quyền nghiệp vụ trước khi dùng quyền quản trị. Không được suy luận rằng bật Row Security sẽ tự bảo vệ endpoint đang chạy bằng API key.

## 4. Các lớp code

```text
apps/web/                 React + Vite + TypeScript
  src/app/                router, route guards, app shell
  src/features/auth/      login, signup, verification, recovery, MFA
  src/features/admin/     users, roles, subjects, classes, audit, quota
  src/features/head/      review, subject statistics
  src/features/teacher/   classes, question bank, exams, assignments, grading
  src/features/student/   home, exam room, result, history
  src/components/         design system, forms, dialogs, protected-content
  src/lib/                appwrite client, auth, api, idb, sync, telemetry
  src/workers/            import/export/parser

apps/functions/           tối đa 2 Appwrite Functions ở free profile
  api/                    1 function hợp nhất: route theo action + service layer
  maintenance/             function thứ hai, chỉ thêm khi có cron thật sự cần
packages/core/             logic thuần, không phụ thuộc Appwrite/React
appwrite/                  setup checklist, data model, permission matrix
 database/                 SQLite contract/reference cho test local/export
 docs/                      source of truth nghiệp vụ/kiến trúc
```

Function `api` là ranh giới cho hành động nhạy cảm: cấp quyền, tạo lớp/đề/giao bài, chấm điểm, phát hành kết quả, nhập dữ liệu, xuất báo cáo và admin operations. Có thể dùng SDK client trực tiếp cho các thao tác đọc an toàn đã cấu hình row permissions. Không tạo một Function cho từng route vì free profile hiện giới hạn số Functions.

## 5. Auth và profile: hai nguồn dữ liệu khác nhau

- Appwrite Auth sở hữu email, password, account status, session, verification, recovery và provider identities.
- Table `users` của LớpBài chỉ là **application profile**: `id` bằng Appwrite Auth User ID, role, status, username (nếu cần), full name, display preferences và metadata tối thiểu.
- Không lưu password, salt, password hash hoặc session token trong TablesDB/SQLite app profile.
- Role `admin/head/teacher/student` do server/function quản lý. User profile tự sửa không được phép đổi role, status, teacher-subject relation hoặc quyền quản trị.
- Appwrite `Teams` có thể dùng cho nhóm lớp/tổ khi thật sự cần; không thay domain rules bằng một chuỗi team name tự do.

## 6. Dữ liệu và file

- TablesDB: dữ liệu có cấu trúc và quan hệ. Phân trang cursor, query indexed, không đọc toàn bảng.
- Storage: file riêng tư. Dùng bucket riêng theo mục đích khi quota cho phép; bật per-file security; không dùng public bucket cho bài làm/đề/đáp án.
- Answer key, rubric chấm kín, snapshot đề bí mật, dữ liệu nội bộ phải server-only hoặc có quyền tối thiểu. Học sinh chỉ nhận projection đã lọc cho bài được giao.
- IndexedDB chỉ lưu draft cục bộ đã mã hóa/phân loại phù hợp; không cache answer key, token, profile nhạy cảm hoặc response riêng tư trong Cache API public.

## 7. Chọn môi trường

| Môi trường | Nền tảng | Mục đích |
|---|---|---|
| local | Vite + Appwrite Cloud dev project hoặc Appwrite local Docker | phát triển; seed giả |
| staging | Appwrite project riêng + Pages preview riêng | kiểm thử tích hợp với dữ liệu giả |
| production | Appwrite project riêng + Cloudflare Pages | chỉ khi đã có backup/restore, quyền, quota và chính sách dữ liệu rõ |

Không dùng chung database giữa dev/staging/production. Không đưa dữ liệu học sinh thật vào local fixture hoặc test screenshot.

## 8. Đường thoát và portability

- Business logic/core không import Appwrite SDK.
- `AuthPort`, `ProfileRepository`, `QuestionRepository`, `AttemptRepository`, `FileStoragePort` là adapter boundary; chỉ implement Appwrite ở bản đầu.
- Export dữ liệu định kỳ dạng JSON/CSV có schema version; file binary backup tách riêng.
- Không dùng Appwrite-specific `$permissions` như dữ liệu nghiệp vụ; quản lý ACL được tạo từ function theo matrix.
- Nếu chuyển Supabase/Firebase/self-host, map lại auth identity, ACL, file IDs, realtime semantics và migration; không tuyên bố portable chỉ vì có REST API.

## 9. Không được làm

1. Không triển khai Appwrite + Supabase + Firebase đồng thời để “dùng hết quota”.
2. Không đưa Appwrite API key vào frontend.
3. Không lưu Auth session/password trong bảng profile.
4. Không cho client tự gửi role/ownerId làm căn cứ cấp quyền.
5. Không mở `Role.any()` cho bảng dữ liệu riêng tư.
6. Không public storage bucket cho đề, bài làm, file lớp hoặc báo cáo.
7. Không triển khai production nếu chưa thử restore backup và kiểm soát quota.
