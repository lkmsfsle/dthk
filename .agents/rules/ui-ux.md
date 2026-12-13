---
trigger: glob
globs: apps/web/**
---
- Giải quyết tác vụ trước trang trí; mỗi màn hình có một hành động chính dễ nhận ra và hierarchy nhất quán.
- Dùng design tokens/component chuẩn; không tạo biến thể trùng lặp.
- Nội dung tiếng Việt rõ ràng, cụ thể, không đổ lỗi; lỗi phải nêu hướng xử lý.
- Form có label, định dạng/giới hạn, validation tại trường; giữ dữ liệu khi API lỗi.
- Confirm chỉ cho hành động nguy hiểm/khó hoàn tác; ưu tiên undo khi hỗ trợ được.
- Có loading, empty, error, success, disabled và permission; tránh skeleton nhấp nháy kéo dài.
- Tránh layout shift; trạng thái lưu/nộp phải phản ánh server, không chỉ click.
- Theo `docs/08-ui-ux-responsive.md`, mục tiêu WCAG 2.2 AA.
