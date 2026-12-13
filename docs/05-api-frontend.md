# 05. API, Appwrite Functions và giao diện

## 1. Auth SDK và Function API

Auth session được quản lý bằng Appwrite Account API. Không xây endpoint custom `auth/salt`/`auth/login` nếu Appwrite là auth provider chính. Client gọi SDK trực tiếp cho signup/login/logout/verification/recovery. Các thao tác nghiệp vụ/đặc quyền gọi Function `lopbai-api`.

### Function actions (một function router)

`POST /` body có `action` và `payload`; function validate action theo allowlist và schema riêng:

| Action | Vai trò | Mục đích |
|---|---|---|
| `profile.bootstrap` | authenticated, pending | khởi tạo profile mặc định; không tự gán quyền cao |
| `profile.get` | authenticated | trả profile của actor |
| `admin.user.create` | admin | mời/tạo tài khoản theo policy |
| `admin.user.updateRole` | admin | đổi role + audit |
| `admin.user.lock` | admin | khóa account, revoke session nếu cần |
| `admin.subject.upsert` | admin | quản lý môn |
| `teacher.class.create` | teacher | tạo lớp thuộc môn được phân công |
| `teacher.question.create` | teacher | tạo câu hỏi riêng |
| `head.question.review` | head | duyệt câu thuộc môn |
| `teacher.exam.publish` | teacher | snapshot đề, giữ answer key server-only |
| `teacher.assignment.create` | teacher | giao bài cho lớp được quản lý |
| `student.attempt.start` | student | tạo attempt, deadline theo server |
| `student.attempt.save` | student | lưu answers với `seq`/idempotency |
| `student.attempt.submit` | student | nộp bài idempotent |
| `teacher.attempt.grade` | teacher | chấm và audit |
| `teacher.assignment.release` | teacher | phát hành kết quả theo policy |
| `admin.export.request` | admin | export tác vụ được phép, log và giới hạn |

Function phải từ chối action lạ; không dùng `if (role === admin)` dựa trên payload. Role lấy từ profile đọc server-side. Kiểm ownership theo repository query, không chỉ row ID.

## 2. Chuẩn request/response

Request envelope:

```json
{
  "action": "student.attempt.save",
  "requestId": "uuid-v4",
  "payload": { "attemptId": "...", "seq": 7, "answers": {} }
}
```

Response:

```json
{
  "ok": true,
  "requestId": "uuid-v4",
  "data": { "savedSeq": 7, "savedAt": 0 }
}
```

Error envelope:

```json
{
  "ok": false,
  "requestId": "uuid-v4",
  "error": { "code": "FORBIDDEN", "message": "Bạn không có quyền thực hiện thao tác này." }
}
```

Mã lỗi chuẩn: `UNAUTHENTICATED`, `EMAIL_UNVERIFIED`, `PROFILE_PENDING`, `FORBIDDEN`, `NOT_FOUND`, `VALIDATION`, `CONFLICT`, `STALE_SEQ`, `ATTEMPT_CLOSED`, `RATE_LIMITED`, `QUOTA_EXCEEDED`, `DEPENDENCY_UNAVAILABLE`, `INTERNAL`.

Không trả stack trace, SQL, API key, internal user data hoặc answer key.

## 3. Auth pages

| Route | Chức năng |
|---|---|
| `/login` | email/password, OAuth nếu được bật, link quên mật khẩu |
| `/register` | đăng ký nếu policy cho phép; không chọn role cao |
| `/verify-email` | xác nhận `userId` + `secret`, xử lý link hết hạn |
| `/forgot-password` | gửi recovery link |
| `/reset-password` | xác nhận recovery secret và đặt password mới |
| `/mfa` | challenge MFA khi Appwrite yêu cầu |
| `/pending` | account chưa được duyệt/kích hoạt |
| `/profile` | sửa thông tin profile được phép; không sửa role/status |

Guard route phải chờ `authLoading` hoàn tất, lấy user hiện tại từ Appwrite và gọi profile endpoint; không redirect sớm trong lúc SDK đang kiểm tra session. Route guard chỉ UX; Function/permissions vẫn kiểm quyền server-side.

## 4. Feature routes theo vai trò

| Vai trò | Trang |
|---|---|
| Admin | `/admin`, `/admin/users`, `/admin/subjects`, `/admin/classes`, `/admin/audit`, `/admin/usage`, `/admin/settings` |
| Head | `/head/reviews`, `/head/stats` |
| Teacher | `/t/classes`, `/t/bank`, `/t/import`, `/t/exams`, `/t/assign`, `/t/grading/:id`, `/t/reports` |
| Student | `/s`, `/s/exam/:id`, `/s/result/:id`, `/s/history` |

## 5. Phòng thi

```text
[Đồng hồ server]       [Đã lưu / Chưa đồng bộ]       [Nộp]
Nội dung câu                         Điều hướng câu
A / B / C / D                         đã làm / bỏ trống / đánh dấu
[Trước] [Đánh dấu] [Sau]
```

State machine: `loading → ready → answering → saving → saved`; nhánh `offline`, `conflict`, `submitting`, `submitted`, `expired`. Server là nguồn giờ và deadline cuối cùng. Không cho UI báo “đã lưu” trước khi nhận ACK server.

## 6. Responsive / PWA

- Mobile-first từ 320 CSS px, không overflow ngang toàn trang.
- Bảng câu chuyển thành drawer/bottom sheet trên mobile.
- IndexedDB lưu draft và queue có version, TTL, giới hạn dung lượng; queue không thay server truth.
- Cache API chỉ dùng cho static shell, không cache private API/attempt/answer key.
- Tôn trọng reduced motion, keyboard, focus, 200% zoom, safe-area và virtual keyboard.
- Chi tiết ở `docs/08-ui-ux-responsive.md` và `docs/09-chat-luong-va-do-tin-cay.md`.

## 7. Bản đồ dữ liệu

Bản SQLite reference được giữ trong `database/schema.sql`; nó không tự động được Appwrite import. Bảng mapping và type/permission được ghi tại `appwrite/DATA_MODEL.md`. Appwrite TablesDB dùng database → tables → rows; tạo index cho các truy vấn thực tế, bật Row Security cho dữ liệu riêng tư.
