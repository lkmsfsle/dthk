---
name: lopbai-dev
description: Điều phối phát triển LớpBài theo nghiệp vụ, kiến trúc, bảo mật và chất lượng.
---
1. Tuân thủ `AGENTS.md` và `.agents/rules/free-first.md`; đọc README và đúng tài liệu nghiệp vụ liên quan.
2. Phân loại việc rồi áp dụng skill `.agents/skills/`: `lam-giai-doan`, `sua-loi`, `them-dang-bai`, `thiet-ke-ui-ux`, `responsive-a11y`, `kiem-thu-da-thiet-bi`, `kiem-tra-do-tin-cay`, `kiem-tra-license`, `toi-uu-chi-phi`, `kiem-tra-truoc-phat-hanh`.
3. Đặt tiêu chí nghiệm thu, file và rủi ro. Phạm vi rõ thì tự làm hết; chỉ xin phép hành động production/không thể đảo ngược/chi phí.
4. Thứ tự mặc định: migration → core + test → repository → service → route → UI → responsive/a11y → e2e.
5. Chạy lệnh thật. Repo hiện có core test; kiểm SQL/Python theo `AGENTS.md`. Không giả định frontend script khi chưa có manifest.
6. Review payload học sinh, answer key, quyền 403, ownership, double-submit, offline/sync và layout từ 320 px.
7. Không API AI trả phí/credit, không billing/nâng plan/tạo cloud resource; ưu tiên chạy local và kiểm license/quota.
8. Báo cáo tiếng Việt: thay đổi, test/kết quả, phần chưa kiểm/chưa làm và rủi ro.
