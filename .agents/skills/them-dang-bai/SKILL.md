---
name: them-dang-bai
description: Thêm/sửa dạng câu hỏi, kiểu trả lời, cách chấm hoặc trò chơi.
---
1. Đọc `docs/03-nghiep-vu.md`, `docs/04-chong-gian-lan.md`, `docs/07-dang-bai-va-tro-choi.md`.
2. Xác định schema, parser/import, snapshot, payload học sinh, cách chấm và công bố kết quả.
3. Cập nhật SQL/CHECK, schema validation và migration tương thích ngược.
4. Viết hàm thuần trong `packages/core`; test đúng/sai/bỏ trống/dữ liệu hỏng/biên điểm/gửi trùng.
5. Cập nhật repository/service/route; đáp án chỉ ở server, server chấm cuối cùng.
6. Cập nhật UI soạn đề, preview, làm bài, lưu nháp, chấm; đủ mobile/tablet/desktop và keyboard.
7. Test không lộ đáp án, quyền, deadline, offline và idempotency.
8. Báo cáo phần đã đồng bộ và phần chưa triển khai.
