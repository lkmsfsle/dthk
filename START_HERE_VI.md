# BẮT ĐẦU TỪ ĐÂY — LớpBài Appwrite Free-first

Đây là bộ mã nguồn + đặc tả để AI coding agent triển khai LớpBài. **Chưa phải ứng dụng đã kết nối cloud hoặc đã có giao diện login chạy được.** Làm theo đúng các bước dưới đây để tránh mất thời gian và tránh phát sinh phí.

## Bước 1 — Giải nén và mở project

Giải nén ZIP, mở thư mục `lopbai/` trong Claude Code hoặc Antigravity/Gemini. Không chỉ mở thư mục `docs/`.

## Bước 2 — Cho agent đúng prompt

Mở `PROMPT_ONE_SHOT.md`, sao chép toàn bộ nội dung và gửi cho coding agent. Agent phải tự đọc `AGENTS.md`, làm theo phase, chạy preflight và cập nhật `IMPLEMENTATION_STATUS.md`.

## Bước 3 — Tạo Appwrite Free project (chủ project tự thao tác)

1. Đăng ký/đăng nhập Appwrite theo điều khoản và quy định tuổi/tổ chức của nền tảng.
2. Tạo project trên Free plan. Không nâng cấp, không thêm phương thức thanh toán, không mua add-on.
3. Chọn region phù hợp và ghi lại quyết định.
4. Add Web platform cho `localhost`; khi deploy mới thêm hostname chính xác.
5. Bật Email/Password. Không bật Phone/SMS OTP mặc định.
6. Làm theo `docs/14-appwrite-setup.md` để tạo TablesDB, bảng, Row Security, Storage và Functions.

Nếu không muốn tạo cloud ngay, agent vẫn có thể scaffold app, viết adapter và kiểm thử local; các test tích hợp Appwrite sẽ được ghi `NOT RUN` cho tới khi có project.

## Bước 4 — Điền biến public vào môi trường local

Sao chép `apps/web/.env.example` thành `apps/web/.env.local`, điền endpoint/Project ID và các ID public sau khi tạo project.

**Không gửi API key, password, SMTP key, recovery code hoặc secret cho AI agent.** Không thêm các giá trị đó vào `VITE_*`. Secrets server chỉ cấu hình tại Appwrite Function/Provider settings.

## Bước 5 — Chạy kiểm tra

Từ thư mục gốc project:

```bash
python tools/preflight.py
```

Lệnh này không gọi mạng, không cần API key/credit. Khi frontend được scaffold, agent bổ sung `npm install`, typecheck, lint, test và build theo manifest thực tế.

## Bước 6 — Kiểm thử trước khi dùng dữ liệu thật

- Tạo dữ liệu giả và test account cho admin, head, teacher A/B, student A/B.
- Chạy đầy đủ positive/negative permission tests trong `appwrite/PERMISSIONS_MATRIX.md`.
- Kiểm đăng ký/đăng nhập/đăng xuất/verify/recovery/session/MFA admin.
- Thử backup và restore sang môi trường test.
- Kiểm quota, email delivery, responsive, keyboard và screen reader.

## Bước 7 — Chỉ production khi đủ điều kiện

Không kết nối dữ liệu học sinh thật, không mở thi thật và không deploy production trước khi có sự chấp thuận của người phụ trách, policy dữ liệu/guardian/school phù hợp, quota budget, backup restore test và security review.

## Các giới hạn cần biết ngay

- Appwrite Cloud Free hiện có giới hạn project, database, bucket, function, reads/writes, storage, bandwidth và executions; xem `docs/10-nguon-luc-mien-phi.md` và `appwrite/QUOTA_BUDGET.md`.
- Free project có thể pause sau thời gian không hoạt động.
- Appwrite email/password cần một email hợp lệ và email delivery/recovery thực tế. Không tự tạo email giả cho học sinh.
- Nếu học sinh không có email phù hợp, cần quyết định onboarding/recovery với trường/người phụ trách trước khi code login, không tự trộn Appwrite Auth với custom password table.
- Không có máy chủ self-host production “miễn phí vô hạn”. Appwrite self-host cần CPU/RAM, điện, mạng, HTTPS, backup, email và bảo trì.
