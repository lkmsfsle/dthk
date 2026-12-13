# Rule — Appwrite security and permissions

- Row Security ON cho mọi bảng chứa dữ liệu riêng tư; table permissions tối thiểu.
- Không grant Role.any() cho users, classes, questions, exams, assignments, attempts, files, notifications hoặc audit.
- Server Function dùng API key phải verify identity/JWT, role, status, ownership, scope và validate payload trước privileged operations; API-key requests có thể bypass ACL.
- Client không được tự gán `$permissions`, role, ownerId, grade, deadline, submission status hoặc answer key.
- Storage private; file type/size/content kiểm ở server.
- Test cả access được phép và deny chéo user/class/subject.
- Đọc `docs/16-security-permissions-privacy.md` và `appwrite/PERMISSIONS_MATRIX.md`.
