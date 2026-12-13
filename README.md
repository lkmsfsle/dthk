# LớpBài — nền tảng giao bài, luyện tập và thi online

LớpBài phục vụ 4 vai trò: admin, tổ trưởng (`head`), giáo viên (`teacher`) và học sinh (`student`). Core logic hiện có một phần; frontend/backend/Auth thực tế vẫn cần triển khai theo roadmap.

## Bắt đầu nhanh

1. `START_HERE_VI.md` — hướng dẫn làm ngay từ giải nén đến Appwrite setup.
2. `AGENTS.md` — bất biến, bảo mật, free-first, workflow.
2. `docs/01-kien-truc.md` — kiến trúc mục tiêu Appwrite-first.
3. `docs/02-phan-quyen.md` — vai trò và ma trận quyền.
4. `docs/03-nghiep-vu.md`, `docs/04-chong-gian-lan.md` — nghiệp vụ/thi.
5. `docs/05-api-frontend.md`, `docs/06-workflow.md` — API và thứ tự triển khai.
6. `docs/08-ui-ux-responsive.md`, `docs/09-chat-luong-va-do-tin-cay.md` — UI/UX, thiết bị và reliability.
7. `docs/10-nguon-luc-mien-phi.md`, `docs/11-chinh-sach-zero-cost.md`, `docs/13-platform-landscape.md` — miễn phí, quota, nhà cung cấp.
8. `docs/14-appwrite-setup.md`, `docs/15-auth-lifecycle.md`, `docs/16-security-permissions-privacy.md`, `docs/17-operations-backup-deployment.md` — backend thực tế từ login đến vận hành.
9. `appwrite/` — schema catalogue, permission matrix, auth flow, env policy, quota, deployment, trạng thái.
10. `START_HERE_VI.md`, `PROMPT_ONE_SHOT.md` — thao tác và prompt triển khai.
11. `database/schema.sql` — SQLite reference/test schema; không tự động import thành Appwrite TablesDB.

## Kiến trúc được chọn

- **Backend duy nhất:** Appwrite Cloud Free (Auth, TablesDB, Storage, Realtime, Functions).
- **Frontend hosting:** Cloudflare Pages Free.
- **Source/CI:** GitHub; Actions dùng có kiểm soát, private repo ưu tiên local preflight.
- **Email:** Appwrite Auth/Messaging + Brevo Free tùy điều kiện sender/domain; 300 email/ngày theo quota công bố.
- **Anti-bot:** Turnstile tùy chọn, server-side verify.
- Supabase/Firebase/Workers-D1 chỉ là phương án thay thế; không chạy cùng lúc làm backend authoritative.

## Trạng thái thật tại thời điểm đóng gói

- Có `packages/core` cho một phần logic và unit tests.
- Có SQLite reference schema, tài liệu nghiệp vụ, UI/UX, QA, free-first và Appwrite runbook.
- **Chưa có** Appwrite project, API key, frontend Auth screens, backend Function, TablesDB thật, Storage bucket, email provider hoặc Cloudflare Pages deployment.
- Không tuyên bố đã triển khai hoặc đã kiểm thử trên cloud.

## Kiểm tra local

Yêu cầu Node 22+ và Python 3:

```bash
python tools/preflight.py
node --experimental-strip-types --test packages/core/test/*.test.ts
```

Lệnh kiểm schema SQLite:

```bash
python -c "import sqlite3,pathlib; c=sqlite3.connect(':memory:'); c.executescript(pathlib.Path('database/schema.sql').read_text(encoding='utf-8')); print('schema: OK')"
```

## Cho AI coding agent

- Bắt đầu với `PROMPT_ONE_SHOT.md`.
- Claude Code: `CLAUDE.md`, `.claude/skills/`.
- Gemini/Antigravity: `GEMINI.md`, `.agents/rules/`, `.agents/skills/`.
- Không nạp toàn bộ repo nếu chỉ triển khai một phase. Làm theo `docs/06-workflow.md`.
- Không yêu cầu AI dùng API credit, tạo cloud project, bật billing hoặc deploy.

## Free-first

Free tier có quota, điều kiện tài khoản và có thể thay đổi. Không cam kết miễn phí vô hạn. Không bypass tuổi/điều khoản/xác minh nền tảng. Không gửi dữ liệu học sinh thật sang public demo, AI, analytics hoặc bên thứ ba chưa được duyệt.
