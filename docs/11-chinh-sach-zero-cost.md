# 11. Chính sách zero-cost, quota và tối ưu token

## 1. Định nghĩa zero-cost

Mục tiêu là **không phát sinh phí ngoài ý muốn** và app không cần API credit/AI credit. Dịch vụ cloud free-tier chỉ được dùng nếu có điều khoản, quota và safe-stop đã hiểu rõ. Không tuyên bố hosting miễn phí vĩnh viễn.

## 2. Quy tắc cứng

- Không bật billing, pay-as-you-go, add-on, paid plan hoặc nhập payment method.
- Không thêm API AI/LLM có tính phí/credit vào runtime.
- Không deploy hoặc tạo cloud resource tự động.
- Free tier nào không có hard stop rõ thì coi là không được dùng cho luồng có thể gây bill.
- Không dùng R2 usage-based làm default nếu không có cách đảm bảo không vượt mức.
- Khi quota hết: dừng tính năng không critical an toàn, giữ draft local, trả lỗi rõ, không retry vô hạn, không tự upgrade.
- Không dùng nhiều backend để “cộng quota”; làm tăng dữ liệu trùng, chi phí vận hành và rủi ro quyền.

## 3. Nội bộ hóa quota budget

Thiết lập ngưỡng vận hành thấp hơn quota nhà cung cấp. Ví dụ khởi đầu (có thể đổi sau load test):

| Hạng mục | Budget cảnh báo | Khi đạt ngưỡng |
|---|---:|---|
| Appwrite DB reads | 70% quota | cảnh báo admin, tối ưu query, tắt truy vấn thống kê tốn kém |
| Appwrite DB writes | 70% quota | debounce autosave, batch, giữ local draft nếu write bị từ chối |
| Appwrite storage | 70% allowance | chặn upload file mới lớn, dọn file hết retention sau audit |
| Appwrite bandwidth | 70% allowance | giảm image/file payload, cache static assets |
| Function executions | 70% allowance | gom requests, chặn client loop, queue các tác vụ phụ |
| Email | 70% daily limit | batch thông báo, không gửi nhiều email trùng |
| Pages builds | 70% monthly builds | gộp push/build; test local trước |

Đây là ngưỡng nội bộ đề xuất, không phải hạn mức cam kết của nhà cung cấp. Appwrite Cloud quota shared across projects; phải theo dõi toàn organization.

## 4. Tiết kiệm usage bằng thiết kế

### Auth
- Ưu tiên email/password; chỉ thêm OAuth provider khi có nhu cầu thực và đã kiểm callback/secret.
- Không dùng SMS/phone OTP mặc định vì có thể phát sinh chi phí.
- Không poll `account.get()` liên tục; cache auth state trong app session với refresh hợp lý.
- Rate limit UI và server/function cho login, signup, recovery, invite.

### Database
- Tạo index đúng theo filter/sort thực tế.
- Cursor pagination, page size mặc định 25–50; không tải toàn bộ user/question/attempt.
- Chỉ lấy field cần; tránh full table scans và N+1.
- `total=false` khi UI không cần total chính xác.
- Autosave debounce (ví dụ 1–2 giây sau thay đổi) + send diff + idempotency; không request theo từng phím.
- Realtime subscriptions theo screen scope; unsubscribe khi unmount; không subscribe toàn database.

### Storage
- Mặc định file nhỏ, nén ảnh ở client khi phù hợp; validate MIME, magic bytes, kích thước ở server.
- Tách bucket theo retention/security; hạn chế số bucket do free tier có giới hạn.
- Không upload duplicate; tên file không chứa PII; private file ACL.
- Không dùng R2/CDN ngoài cho file private nếu chưa có signed-link design.

### Functions
- Tối đa 2 Functions trong free profile; ưu tiên 1 API router + 1 maintenance khi thật sự cần.
- Không tạo function cho từng CRUD endpoint.
- Tác vụ sync phải hoàn thành nhanh; tác vụ dài dùng async execution/event khi cần và có retry/idempotency.
- Chỉ set scope cần thiết; xoay secrets và redact logs.

### Email
- Verify/recovery là email bắt buộc nếu dùng email auth; kiểm sender/domain/deliverability.
- Gộp notification không cần gửi email; realtime/in-app trước.
- Chặn email spam và duplicate. Brevo Free đang công bố 300 email/ngày; đặt quota nội bộ thấp hơn.

## 5. Token/cost khi sử dụng AI để phát triển

- Agent chỉ đọc `AGENTS.md`, README và đúng các tài liệu liên quan; không nạp toàn repo nếu không cần.
- Dùng `PROMPT_ONE_SHOT.md` làm prompt khởi động; yêu cầu agent lập file checklist rồi tự thực hiện từng phase theo thứ tự.
- Không yêu cầu agent nghiên cứu lại giá/quota nếu docs đã có nguồn và mốc kiểm tra; chỉ cập nhật khi cần deploy hoặc thông tin đã cũ.
- Ưu tiên script/test/compiler thay vì dùng LLM cho việc lặp.
- Giới hạn scope; tránh tạo nhiều phương án trùng lặp.
- Trước khi hết phiên, cập nhật `IMPLEMENTATION_STATUS.md`: done, not done, tests, blockers, next command.
- Không cấu hình AI trong sản phẩm runtime. AI coding assistant không phải dependency của ứng dụng.

## 6. Fail-safe

- Database/quota unavailable: không nhận thao tác ghi quan trọng nếu không thể xác nhận; giữ draft với trạng thái `pending_sync`.
- Email provider unavailable: không lộ account existence; báo cách thử lại; account pending cho tới khi verify nếu policy bắt buộc.
- Appwrite paused/unreachable: static app vẫn hiển thị trang trạng thái; không claim user đã đăng nhập/lưu/nộp.
- Realtime disconnect: fallback refresh có giới hạn; không mở polling ngắn vô hạn.
- Function timeout: requestId/idempotency key để retry an toàn.
- Không bao giờ tự chuyển sang backend khác hoặc tạo project mới khi quota cạn.

## 7. Zero-cost definition of done

- [ ] Local dev/test không yêu cầu API credit.
- [ ] Không có payment method/billing action trong script/runbook.
- [ ] Không có paid add-on hay AI API trong dependency/runtime.
- [ ] Quota, unit, reset period, exceed behavior và account-wide sharing được ghi.
- [ ] Free-tier changes có link official và ngày kiểm tra.
- [ ] Các thao tác nguy cơ vượt quota có internal budget/fail-safe.
- [ ] Không có dữ liệu thật trong public repo/log/test fixtures.
- [ ] Có export/restore và đường chuyển nhà cung cấp.
