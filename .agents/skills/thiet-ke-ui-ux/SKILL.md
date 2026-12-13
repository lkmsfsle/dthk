---
name: thiet-ke-ui-ux
description: Thiết kế hoặc cải tiến UI/UX, component và luồng người dùng LớpBài.
---
1. Đọc `AGENTS.md`, `docs/05-api-frontend.md`, `docs/08-ui-ux-responsive.md` và nghiệp vụ màn hình.
2. Xác định vai trò, mục tiêu, input/output, hành động nguy hiểm, trạng thái lỗi và điều kiện hoàn tất.
3. Xem token/component hiện có trước khi tạo mới; thiết lập hierarchy rõ: tiêu đề, ngữ cảnh, hành động chính, nội dung, hành động phụ.
4. Thiết kế đủ state: loading, empty, error, offline/unsynced, success, disabled, permission denied và dữ liệu dài.
5. Form phải có label, validation và giữ dữ liệu khi lỗi; feedback không được nói đã lưu trước xác nhận server.
6. Kiểm keyboard/focus, contrast, labels, screen reader cơ bản, zoom 200% và reduced motion.
7. Test luồng chính + ít nhất một luồng lỗi; chuyển sang skill `responsive-a11y` để rà thiết bị.
8. Báo cáo component tái sử dụng, quyết định UI và phần chưa kiểm. Không tự thêm UI library/animation package.
