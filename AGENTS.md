# LớpBài — quy tắc chung cho AI agent

Đọc theo thứ tự: `README.md` → tài liệu nghiệp vụ liên quan trong `docs/` → rule trong `.agents/rules/` → skill phù hợp trong `.agents/skills/`. Không nạp toàn bộ repo nếu chỉ cần một phần; mở đúng file và vùng cần thiết.

## 1. Thứ tự ưu tiên
1. Yêu cầu hiện tại và trạng thái thật của repo.
2. Bất biến bảo mật/nghiệp vụ trong file này.
3. Đặc tả `docs/` và rule `.agents/rules/`.
4. Skill mô tả cách làm, không được ghi đè bất biến.

Khi tài liệu mâu thuẫn/thiếu, không tự bịa nghiệp vụ. Ghi rõ xung đột, ưu tiên phương án ít rủi ro và tương thích dữ liệu; chỉ hỏi khi quyết định ảnh hưởng lớn, không thể đảo ngược hoặc thay đổi phạm vi.

## 2. Bất biến không được phá
- Không gửi `answer_key`, lời giải, đáp án, secret, font map hoặc dữ liệu chấm xuống client trước thời điểm được phép.
- Xác thực, phân quyền, ownership, deadline và chấm điểm có thẩm quyền cuối cùng ở server. Ẩn nút UI không phải bảo mật.
- Điểm lưu số nguyên x100; thời gian epoch milliseconds UTC. Chỉ định dạng theo múi giờ ở UI.
- Không quá 50 query/request; không query DB trong vòng lặp. Ưu tiên batch, phân trang và giới hạn payload.
- Không commit secret, `private/`, dữ liệu học sinh thật hoặc backup.
- Mọi thao tác ghi phải xét session, quyền, ownership, validation, rate limit và idempotency.
- Không dùng dữ liệu client làm nguồn tin cậy cho điểm, giờ thi, quyền, trạng thái nộp hoặc game state.
- Không tự động trừ điểm từ sự kiện nghi vấn; chỉ người có thẩm quyền được xem xét.

## 3. Quy trình làm việc
1. Phân loại việc: nghiệp vụ, backend, UI/UX, responsive, bảo mật, dữ liệu hoặc phát hành. Chọn skill phù hợp; có thể kết hợp.
2. Kiểm tra repo, phiên bản dependency, lệnh thực sự chạy được và file liên quan. Không giả định tính năng đã tồn tại chỉ vì tài liệu mô tả.
3. Nêu ngắn mục tiêu, tiêu chí nghiệm thu, rủi ro và file dự kiến. Việc nhỏ có thể ghi thành checklist.
4. Với phạm vi rõ, tự triển khai đến hết; không dừng chỉ để xin duyệt kế hoạch. Phải hỏi trước deploy, migration lên dữ liệu thật, xóa dữ liệu/file, đổi quyền production, phát sinh chi phí hoặc quyết định không thể đảo ngược.
5. Kiểm tra diff, test phù hợp và các luồng lỗi; không sửa/xóa/skip test để CI xanh.
6. Báo cáo file đổi, lệnh đã chạy và kết quả thật, phần chưa làm/chưa kiểm, rủi ro còn lại.

## 4. Kiến trúc và code
- Backend: `route → service → repository`; SQL chỉ ở repository. Route mỏng, service điều phối nghiệp vụ, core chứa hàm thuần.
- UI gọi API qua client thống nhất; không gọi DB hoặc nhúng bí mật vào frontend.
- Tách theo feature/domain; tránh component khổng lồ, state toàn cục không cần thiết và phụ thuộc vòng.
- Validate schema tại biên; kiểm quyền và ownership lại ở server.
- Ghi nhiều bảng phải dùng transaction/batch phù hợp. Thiết kế unique constraint cho thao tác dễ gửi lặp.
- Lỗi có mã ổn định, thông báo an toàn và log kỹ thuật có correlation ID; không trả stack trace/token/dữ liệu riêng tư.
- Không thêm dependency/dịch vụ trả phí hoặc thay stack nếu chưa nêu lợi ích, rủi ro và được chấp thuận.

## 5. UI, UX và thiết bị
- Mobile-first, responsive theo nội dung; hỗ trợ tối thiểu từ 320 CSS px, không cuộn ngang toàn trang.
- Mục tiêu touch target 44×44 CSS px; dùng được bằng keyboard; focus rõ; form có label.
- Có trạng thái loading, empty, error, offline, success, disabled và permission-denied phù hợp.
- Mục tiêu thiết kế WCAG 2.2 AA; không truyền đạt chỉ bằng màu; hỗ trợ zoom 200%, reduced motion và screen reader.
- Không ép hướng màn hình; tôn trọng safe-area; không để bàn phím ảo che trường nhập/nút nộp.
- Không tự bật âm thanh/hiệu ứng mạnh. Ghost/chuyển động mạnh tắt mặc định và có phương án tĩnh dễ đọc.
- Chi tiết ở `docs/08-ui-ux-responsive.md` và rule liên quan.

## 6. Kiểm tra trước khi hoàn tất
- Core: `node --experimental-strip-types --test packages/core/test/*.test.ts`.
- Sửa SQL: chạy schema/migration trên SQLite tạm hoặc kiểm tra tương đương, không dùng dữ liệu thật.
- Sửa Python: `python -m py_compile <file>` và test chức năng nếu có.
- Sửa frontend: typecheck/lint/build và UI test nếu scripts đã được thiết lập. Không giả nhận đã chạy nếu repo chưa có lệnh.
- Kiểm responsive, keyboard, screen reader cơ bản, reduced motion và lỗi theo mức rủi ro.
- Review diff để phát hiện file ngoài phạm vi, secret, dữ liệu cá nhân, migration không tương thích và TODO bị bỏ quên.

## 7. Appwrite, Auth và dữ liệu
- Backend production mặc định Appwrite; không ghép Appwrite/Supabase/Firebase/D1 thành nhiều nguồn sự thật.
- Appwrite Account API sở hữu credentials/sessions; profile table không lưu password, salt, password hash hoặc session token.
- Role do Function/server quản lý; client không thể tự cấp role hoặc gửi owner ID đáng tin cậy.
- TablesDB: Row Security bật cho dữ liệu riêng tư; table-level grants tối thiểu; ACL do server tạo.
- Function dùng API key phải tự verify caller/session, role, ownership và status trước mọi thao tác đặc quyền; API key có thể bypass database permissions.
- Storage private; kiểm file type/size ở server; không dùng public links cho bài thi/bài làm.
- Auth email/password cần email usable và quy trình verify/recovery; không tạo email giả. SMS OTP không bật mặc định.
- Chi tiết: `docs/14-appwrite-setup.md`, `docs/15-auth-lifecycle.md`, `docs/16-security-permissions-privacy.md` và `appwrite/`.

## 8. Free-first và kiểm soát chi phí
- Bắt buộc đọc `.agents/rules/free-first.md` khi chọn dịch vụ, dependency, API, AI hoặc triển khai.
- Ưu tiên Web APIs, Node/Python/SQLite local và OSS self-host; không thêm SaaS chỉ vì có free tier.
- Không gọi AI/LLM API có tính phí/credit; ứng dụng phải chạy khi không có API key và không có AI.
- Không tự bật billing/pay-as-you-go, thêm thẻ, nâng plan, tạo cloud resource hoặc deploy.
- Phải kiểm quota, hành vi vượt quota, data egress, privacy, license và đường thoát trước khi thêm dịch vụ.
- Free tier không phải miễn phí vô hạn; khi hết quota phải fail-safe, giữ draft và báo chưa đồng bộ.
- Chạy `python tools/preflight.py` để kiểm tra local không cần network/API credit.
- Chi tiết: `docs/10-nguon-luc-mien-phi.md`, `docs/11-chinh-sach-zero-cost.md`, `docs/12-giay-phep-va-tai-nguyen.md`, `docs/13-platform-landscape.md`.

## 9. Báo cáo
Dùng `ĐẠT`, `KHÔNG ĐẠT`, `CHƯA KIỂM` kèm bằng chứng. Nêu số test pass/fail/skip và môi trường. Không tuyên bố “ổn định trên mọi thiết bị” nếu chưa kiểm chứng; ghi đúng ma trận thiết bị/browser đã kiểm.
