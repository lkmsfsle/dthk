# LớpBài — hướng dẫn Gemini / Antigravity

Nguồn bất biến: `AGENTS.md`. Đọc README và đúng docs/task liên quan, không nạp toàn repo không cần thiết.
- Backend/Auth duy nhất: Appwrite; hosting static: Cloudflare Pages. Supabase/Firebase/Workers-D1 là alternative, không dùng đồng thời.
- Ưu tiên skill trong `.agents/skills/` và rules trong `.agents/rules/`; đọc Appwrite runbook khi làm auth/backend.
- Không API AI/LLM cần credit; không billing/add-on/card/cloud resource/deploy tự động.
- Secrets chỉ trong Appwrite Function/provider settings; không để trong client bundle.
- Auth/session do Appwrite; app role do server; permissions/ownership phải kiểm ở Function.
- Không đưa dữ liệu học sinh thật vào test, log, public repo hoặc dịch vụ chưa duyệt.
- Test local bằng `python tools/preflight.py`; báo đúng PASS/FAIL/SKIP/NOT RUN.
- Prompt khởi động tiết kiệm context: `PROMPT_ONE_SHOT.md`.
