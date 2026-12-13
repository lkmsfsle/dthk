---
trigger: glob
globs: apps/web/**
---
- Mobile-first, tối thiểu 320 CSS px; không khóa width/height theo thiết bị và không tạo cuộn ngang toàn trang.
- Theo `docs/08-ui-ux-responsive.md`; dùng token/component dùng chung.
- Có loading, empty, error, offline/unsynced, success và permission-denied phù hợp.
- Touch target mục tiêu 44×44 CSS px; keyboard, focus visible, label/ARIA đúng ngữ nghĩa; không dùng div giả nút.
- Không dùng `dangerouslySetInnerHTML` với nội dung chưa sanitize.
- Không tự chấm hoặc tính quyền ở client. Server là nguồn sự thật cho điểm, deadline và trạng thái.
- Lưu nháp IndexedDB trước khi gửi; sync có sequence/idempotency, retry backoff và UI trạng thái chính xác. Không âm thầm ghi đè xung đột.
- Tôn trọng reduced motion, zoom 200%, safe-area, bàn phím ảo và screen reader; Ghost tắt mặc định.
- Không để đáp án/secret xuất hiện trong HTML, bundle, source map, localStorage hoặc log client.
- Lazy-load theo role/feature; có fallback và không làm mất dữ liệu form khi chuyển trang.
