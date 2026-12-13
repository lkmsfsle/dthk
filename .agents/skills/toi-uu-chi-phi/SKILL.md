---
name: toi-uu-chi-phi
description: Thiết kế và cải tiến LớpBài theo hướng không phát sinh phí, không dùng API credit và ít phụ thuộc dịch vụ ngoài.
---
1. Đọc `AGENTS.md`, `.agents/rules/free-first.md`, `docs/10-nguon-luc-mien-phi.md` và `docs/11-chinh-sach-zero-cost.md`.
2. Phân loại nhu cầu: native API, OSS self-host, free tier hoặc dịch vụ ngoài; ưu tiên theo đúng thứ tự đó.
3. Không thêm AI API có phí/credit, không cấu hình billing, không dùng tài nguyên cloud trả phí và không giả định “free” là vô hạn.
4. Với dependency mới, xác minh đúng package/version/license; cân nhắc native API và kích thước bundle trước khi cài.
5. Với cloud free-tier, ghi rõ quota, reset, hành vi vượt quota, yêu cầu tài khoản/thẻ nếu đã xác minh, dữ liệu ra ngoài và kế hoạch exit.
6. Tối ưu DB reads/writes, batch, index, debounce, paging, payload, upload, retention và preview build.
7. Thiết kế offline/fail-safe: draft local, trạng thái chưa đồng bộ, retry giới hạn, không tự nâng gói.
8. Chạy `python tools/preflight.py`; chạy thêm test liên quan nếu có. Không cần network/API credit cho preflight.
9. Báo cáo khoản phí bị tránh, quota/giới hạn còn tồn tại, thao tác cần người dùng tự quyết định và điểm chưa xác minh.
