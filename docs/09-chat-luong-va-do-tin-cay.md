# 09. Chất lượng, bảo mật và độ tin cậy

> Mục chưa có hạ tầng/mã triển khai phải ghi `CHƯA CÓ CẤU HÌNH`, không đánh dấu đạt theo suy đoán.

## 1. Mô hình tin cậy
- Server là nguồn sự thật cho danh tính, quyền, ownership, giờ mở/đóng, deadline, đáp án, chấm và trạng thái lượt thi.
- Client có thể mất mạng, bị sửa, gửi lặp, sai đồng hồ, đóng tab hoặc bị hệ điều hành dừng bất cứ lúc nào.
- Mọi endpoint coi dữ liệu client là không tin cậy; validate cấu trúc, quyền và quan hệ dữ liệu trước xử lý.
- Nếu không xác định được quyền/hạn/trạng thái, từ chối thao tác và giữ draft; không tự mở quyền hay đánh dấu nộp.

## 2. Authentication, authorization và dữ liệu
- Route riêng tư cần session hợp lệ; session thu hồi/hết hạn phải chặn ngay.
- Kiểm CSRF/Origin cho cookie-based mutation; rate limit login, reset, import, upload và action nhạy cảm.
- Phân quyền server theo role + subject + ownership + trạng thái; mặc định deny.
- Test truy cập chéo: GV A không đọc/sửa lớp, đề, điểm của GV B; HS không đọc bài bạn; head chỉ trong môn phụ trách.
- Response dựng allowlist; không trả `answer_key`, explain, secret, font map, audit nội bộ hoặc trường DB không cần.
- Upload: kiểm MIME bằng nội dung, giới hạn byte/pixel/thời lượng, chống path traversal, lưu private, URL kiểm soát.
- Rich text sanitize theo allowlist; không render HTML tùy ý.
- Secret chỉ ở server/secret store; không commit, log, URL, bundle hoặc source map công khai.
- Tối thiểu hóa dữ liệu cá nhân; không log token, câu trả lời, ảnh bài làm hoặc mật khẩu.

## 3. Tính nhất quán và idempotency
- Bắt đầu lượt: unique constraint chống lượt trùng; retry trả đúng lượt hiện tại theo chính sách.
- Lưu câu trả lời: `seq`/version tăng đơn điệu; server chỉ nhận bản mới hơn; request cũ không ghi đè.
- Nộp bài idempotent; nhiều request không tạo kết quả nộp trùng.
- Chấm server-side từ snapshot bất biến; phân biệt điểm tự động/thủ công; chấm lại có version/audit, không ghi đè điểm tay.
- Gia hạn/mở lại kiểm quyền và trạng thái, ghi audit; deadline cập nhật nhất quán.
- Ghi nhiều bảng dùng transaction/batch; nếu không thể thì cần state trung gian và quy trình phục hồi.

## 4. Offline, autosave và sync
- Lưu local vào IndexedDB trước khi gửi; local draft chưa phải bằng chứng server đã lưu.
- Mỗi sync mang attempt ID, sequence/version, mốc client và idempotency key khi phù hợp.
- Chỉ gộp queue khi chắc chắn không làm mất thao tác; không thay bản mới bằng request cũ.
- Retry lỗi mạng/5xx/429 bằng exponential backoff + jitter; tôn trọng `Retry-After`, giới hạn số lần và tiếp tục khi reconnect.
- Không retry 401/403/410/422 như lỗi mạng; hướng dẫn đăng nhập, quyền, hết hạn hoặc sửa dữ liệu.
- Khi stale/conflict, giữ bản local và đưa ra cách xử lý; không âm thầm ghi đè.
- Refresh/đóng tab/mất điện không xóa draft chưa sync; dọn cache theo retention sau khi an toàn.
- Kiểm ngắt mạng 5 phút, reconnect, reload, timeout, gửi trùng, 2 tab/2 thiết bị và session hết hạn.

## 5. Thời gian và đồng hồ
- Lưu epoch ms UTC. Deadline do server tính; client hiển thị từ mốc server đã sync.
- Lấy server-time offset khi bắt đầu/định kỳ; cảnh báo khi không xác nhận được mạng.
- Client không thể tự gia hạn, đổi thời gian nộp hoặc kết luận hết giờ.
- Test deadline chính xác, lệch clock, request muộn, retry sau hạn và grace window.

## 6. Lỗi và quan sát hệ thống
- API theo format `{ error: { code, message, details? } }`; details không chứa bí mật.
- Mã lỗi ổn định gồm 401, 403, 409, 410, 422, 429 và 5xx; mã nghiệp vụ phải có tài liệu.
- Log có timestamp UTC, correlation/request ID, route, latency, outcome và error code; không log token/answer key/bài làm.
- Metrics tối thiểu: request/error rate, latency p50/p95, DB read/write, quota, autosave success/failure, submit conflict, queue backlog, backup age.
- Cảnh báo lỗi tăng, autosave fail, vượt quota, backup quá hạn và migration lỗi.
- UI giữ dữ liệu, cho retry có kiểm soát, thông báo dễ hiểu và có mã tham chiếu khi cần hỗ trợ.

## 7. Database, migration và backup
- Migration tương thích: thêm cột/bảng trước, deploy code tương thích, backfill có kiểm soát, xóa cấu trúc cũ ở release riêng.
- Không sửa schema trực tiếp production ngoài versioned migration.
- Trước migration rủi ro: backup, xác nhận restore, ước lượng lock/thời gian và có rollback/forward-fix.
- Backup đêm theo workflow; mã hóa, giới hạn truy cập và retention rõ.
- Kiểm restore định kỳ sang môi trường riêng; backup chỉ hữu ích khi restore thử thành công.
- Không đưa backup/dữ liệu thật vào repo hoặc artifact công khai.

## 8. Kiểm thử theo tầng
- **Unit:** chấm, deadline, permission, shuffle, game state; test biên và dữ liệu lỗi.
- **Integration:** repository/transaction, middleware, validation, ownership, idempotency và migration.
- **E2E:** login, tạo lớp, soạn đề, giao bài, start, save, submit, grade, publish theo role.
- **UI/device:** viewport, touch/keyboard, zoom, reduced motion, safe-area, mạng lỗi, dữ liệu dài và accessibility.
- **Load:** bắt đầu, autosave, nộp và cron đồng thời; đo latency, error, CPU, DB/quota.
- Không skip test để tạo cảm giác đủ coverage; mỗi skip phải có lý do và điều kiện bật lại.

## 9. Ma trận phát hành
| Nhóm | Điều kiện GO |
|---|---|
| Core | Unit test liên quan pass, không regression |
| API/security | Quyền, ownership, allowlist, rate limit, idempotency đã kiểm |
| Data | Migration kiểm trên DB tạm; backup/restore theo mức rủi ro |
| UI | Luồng chính, state lỗi, mobile/tablet/desktop và keyboard đạt |
| Exam | Autosave, reconnect, double submit, deadline và conflict đạt |
| Operations | Logs/metrics/alerts, quota và rollback có người phụ trách |

Critical/High chưa xử lý là `NO-GO` cho release/thi thật. Medium/Low cần người nhận, lý do chấp nhận và mốc xử lý.

## 10. Báo cáo
Ghi commit/branch và môi trường; lệnh đã chạy và pass/fail/skip; browser/OS/viewport thật đã kiểm; từng mục ĐẠT/KHÔNG ĐẠT/CHƯA KIỂM có bằng chứng; rủi ro, mức độ và GO/NO-GO. Không tuyên bố “100% an toàn”, “mọi thiết bị hoàn hảo” hoặc “sẵn sàng thi thật” nếu thiếu bằng chứng.
