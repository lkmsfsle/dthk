# LớpBài — hướng dẫn Claude Code

Đọc và tuân thủ `AGENTS.md` trước mọi thay đổi. Đây là nguồn bất biến chung.
- Đọc `README.md` và đúng tài liệu liên quan; không nạp toàn bộ repo nếu không cần.
- Kiến trúc mặc định: Appwrite làm backend/Auth duy nhất; Cloudflare Pages host frontend; các provider khác chỉ là optional/alternative theo `docs/13-platform-landscape.md`.
- Khi làm auth: đọc `docs/14-appwrite-setup.md`, `docs/15-auth-lifecycle.md`, `docs/16-security-permissions-privacy.md` và `appwrite/`.
- Không API AI trả phí/credit; không billing/add-on/payment method/tạo resource/deploy.
- Không đưa Appwrite API key/SMTP/Turnstile secret vào `VITE_*` hoặc repo.
- Appwrite Auth quản credentials/session; role/profile do server/Function quyết định; test Row Security + ownership.
- Phạm vi rõ thì tự triển khai hết; hỏi/stop trước production migration, data deletion, role bootstrap, deployment hoặc chi phí.
- Trả lời tiếng Việt. Chạy `python tools/preflight.py`; chỉ báo frontend build/test nếu đã có toolchain và thật sự chạy.
- Prompt one-session: `PROMPT_ONE_SHOT.md`. Skill: `.claude/skills/lopbai-dev/SKILL.md`.
