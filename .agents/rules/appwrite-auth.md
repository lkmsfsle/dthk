# Rule — Appwrite Auth

- Appwrite Account API là source of truth cho authentication và sessions.
- Không lưu password/password hash/salt/session/JWT/recovery secret trong app database.
- Không gọi Users API từ browser; privileged User management chỉ ở trusted Function.
- Role do server quyết định; signup role không đáng tin.
- Email verification/recovery URLs phải exact allowlisted absolute URL; secrets dùng một lần, không log.
- Unknown/pending/locked/missing-profile states phải fail closed.
- Không enable SMS OTP mặc định; không tự bật paid email/SMS provider.
- Đọc `docs/15-auth-lifecycle.md` khi thay đổi auth.
