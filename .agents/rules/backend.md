---
trigger: glob
globs: apps/api/**, packages/core/**
---
- Theo `route → service → repository`; SQL chỉ trong repository, luôn bind tham số.
- Mỗi endpoint kiểm session, Origin/CSRF khi phù hợp, schema validation, rate limit, `can()` và ownership ở server.
- Mặc định deny; test quyền hợp lệ, sai vai trò, sai chủ sở hữu và tài nguyên không tồn tại.
- Payload học sinh dựng bằng allowlist; không trả answer key, giải thích, bảng font, secret hoặc trường nội bộ.
- Ghi dữ liệu quan trọng phải an toàn khi retry/bấm đúp; dùng transaction/unique constraint/sequence.
- Deadline lấy từ giờ server; điểm integer x100; thời gian epoch ms UTC.
- Logic chấm, hạn, đảo đề và game nằm trong `packages/core`, là hàm thuần có test biên.
- Giới hạn query/payload; không query trong vòng lặp; ưu tiên phân trang và batch.


## Appwrite-specific
- Auth/session do Appwrite Account API quản lý; app profile không chứa credential/session.
- TablesDB Row Security và Storage file security phải bật theo permission matrix.
- Function có API key phải kiểm caller, status, role, ownership và schema trước privileged actions.
- Không dùng Appwrite SDK ở packages/core; adapters nằm ở apps layer.
