# Prompt khởi động LớpBài trong Antigravity / Gemini

Đọc `AGENTS.md`, `README.md` và các tài liệu liên quan. Không code trước khi hiểu luồng nghiệp vụ và bất biến bảo mật.

**Yêu cầu:** [ghi yêu cầu cụ thể]

Chọn skill phù hợp trong `.agents/skills/`; luôn tuân thủ `.agents/rules/free-first.md`. Đọc `docs/10`, `docs/11`, `docs/12` nếu task liên quan công cụ, dịch vụ, dependency, API hoặc tài nguyên. Không dùng API AI trả phí/credit, không bật billing, nâng plan hoặc tạo cloud resource. Trước khi sửa, nêu mục tiêu, tiêu chí nghiệm thu, rủi ro và file dự kiến. Sau đó tự triển khai toàn bộ phạm vi được giao; không dừng chờ duyệt kế hoạch trừ khi cần quyết định không thể đảo ngược, tác động production hoặc phát sinh chi phí.

Ưu tiên diff nhỏ, không thêm dependency không cần thiết. Chạy `python tools/preflight.py` và kiểm tra khả dụng, bảo mật, license và responsive. Ưu tiên các bước local không cần API key/network. Cuối cùng báo cáo file đã đổi, kết quả thật, phần chưa làm và rủi ro còn lại.
