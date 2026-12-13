---
name: kiem-tra-do-tin-cay
description: Rà soát bảo mật, nhất quán dữ liệu, khả năng phục hồi và độ tin cậy.
---
1. Xác định tài sản, vai trò, ownership, nguồn dữ liệu chuẩn và hậu quả khi lỗi.
2. Kiểm authentication, authorization, validation, CSRF/Origin, rate limit và payload allowlist.
3. Kiểm gửi lặp, request đồng thời, stale sequence, timeout, offline, retry, mất phiên và clock skew.
4. Kiểm transaction/constraint, migration, backup/restore, audit log và rollback.
5. Kiểm dữ liệu nhạy cảm trong bundle, response, log, cache, local storage và URL.
6. Viết/chạy test lỗi, quyền và biên; không bỏ qua tình huống hiếm nhưng hậu quả cao.
7. Xếp Critical/High/Medium/Low, kèm bằng chứng và phương án giảm thiểu.
8. Không tuyên bố bảo mật tuyệt đối hoặc availability đã chứng minh nếu chưa có dữ liệu vận hành.
