---
name: lam-giai-doan
description: Thực hiện một giai đoạn trong lộ trình phát triển LớpBài.
---
1. Đọc `docs/06-workflow.md`, `AGENTS.md` và tài liệu nghiệp vụ liên quan.
2. Xác định tiêu chí nghiệm thu, file dự kiến, phụ thuộc, rủi ro và test cần có.
3. Nêu kế hoạch ngắn rồi tự triển khai phạm vi được giao; không dừng chờ duyệt. Chỉ hỏi trước thao tác production, dữ liệu thật, xóa dữ liệu, chi phí hoặc quyết định không thể đảo ngược.
4. Thứ tự mặc định: schema/migration → core + unit test → repository → service → route/API test → UI → responsive/a11y → e2e.
5. Chạy test, typecheck, lint, build, SQL/Python checks đang khả dụng. Nếu script chưa tồn tại, ghi `CHƯA CÓ CẤU HÌNH`.
6. Review diff, quyền, dữ liệu nhạy cảm, idempotency, lỗi và responsive.
7. Báo cáo việc đã làm, file đổi, test/kết quả, phần chưa làm và rủi ro.
