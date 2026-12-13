---
name: kiem-tra-truoc-phat-hanh
description: Rà soát release hoặc trước khi cho học sinh thi thật.
---
1. Đọc `docs/06-workflow.md`, checklist trong `docs/09-chat-luong-va-do-tin-cay.md`.
2. Chạy test, typecheck, lint, build, API/security, SQL migration và e2e đang được cấu hình.
3. Chạy skill `kiem-thu-da-thiet-bi` cho luồng ảnh hưởng; kiểm reduced motion, keyboard, zoom, screen reader cơ bản.
4. Kiểm backup/restore, audit log, quota, rate limit, alert và rollback.
5. Kiểm answer key/secret/font map, quyền chéo lớp, submit lặp và offline sync.
6. Mỗi mục ghi ĐẠT/KHÔNG ĐẠT/CHƯA KIỂM kèm bằng chứng. Không tự deploy.
7. Critical/High chưa xử lý thì kết luận `NO-GO`; không che bằng điểm tổng hợp.
