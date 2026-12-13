# PROMPT ONE-SHOT — LớpBài Appwrite Free-first

Bạn là senior full-stack engineer và security reviewer. Hãy triển khai LớpBài theo repo hiện tại, ưu tiên hoàn thành một phiên làm việc mà không nạp token lãng phí.

## Đọc đúng file

1. `AGENTS.md`, `README.md`.
2. `docs/01-kien-truc.md`, `docs/02-phan-quyen.md`, `docs/05-api-frontend.md`, `docs/06-workflow.md`.
3. `docs/14-appwrite-setup.md`, `docs/15-auth-lifecycle.md`, `docs/16-security-permissions-privacy.md`.
4. `appwrite/DATA_MODEL.md`, `appwrite/PERMISSIONS_MATRIX.md`, `appwrite/ENVIRONMENT.md`.
5. Rule/skill phù hợp; không nạp tài liệu UI/game không liên quan đến task hiện tại.

## Bất biến

- Appwrite là backend duy nhất. Cloudflare Pages chỉ host frontend. Không tích hợp Supabase/Firebase/D1 như backend phụ.
- Không API AI/LLM credit, không billing, không payment method, không paid add-on, không tạo cloud resource hoặc deploy thay chủ dự án.
- Không có Appwrite API key/SMTP secret/Turnstile secret trong browser/`VITE_*`/Git.
- Auth credential/session do Appwrite sở hữu; profile table không lưu password/salt/session.
- Role do server quyết định; signup không tự gán admin/teacher.
- Row Security và Function authorization phải được test; không tin role/owner ID từ client.
- Không lộ answer key, rubric kín, bài làm hoặc dữ liệu học sinh.
- Mọi tính năng phải responsive, accessible, có state lỗi/loading/offline và test phù hợp.

## Triển khai theo thứ tự

Phase 0: kiểm tra repo, test hiện có, xác định toolchain thực. Không giả định frontend đã tồn tại.
Phase 1: scaffold React/Vite/TypeScript tối thiểu + Appwrite SDK, env validation, responsive auth shell.
Phase 2: signup/login/logout/session restore/email verify/password recovery; pending profile; không self-assign role. Nếu chưa có Appwrite project env, tạo mock adapter chỉ cho unit tests và ghi rõ app chưa thể sign-in thật.
Phase 3: profile/role service + Function contract; không thêm API key vào client.
Phase 4: build schema/permission setup scripts hoặc migration docs; test ACL positive/negative.
Phase 5: triển khai các domain feature theo roadmap; không bỏ qua lớp server authorization.
Phase 6: test/build/preflight; cập nhật `appwrite/IMPLEMENTATION_STATUS.md`.

## Cách làm tiết kiệm

- Trước khi sửa, đưa checklist nghiệm thu ngắn (tối đa 7 điểm), sau đó làm luôn.
- Dùng existing code, không viết lại `packages/core` nếu test đang pass.
- Thay đổi file ít nhất có thể; không tạo nhiều tài liệu trùng lặp.
- Không hỏi lại những gì repo/docs đã trả lời. Chỉ dừng nếu cần secret/project credentials, thay đổi production, chi phí hoặc quyết định không thể đảo ngược.
- Nếu thiếu credential, implement contract, `.env.example`, local tests và hướng dẫn setup; không giả vờ sign-in integration đã chạy.
- Test bằng Node/Python/local browser; không gọi dịch vụ trả phí.
- Ghi chính xác PASS/FAIL/SKIP/NOT RUN.

## Definition of done phiên này

- Auth foundation có code, env schema, tests và màn hình login/registration/recovery/verify.
- Route guard tải account+profile an toàn; role không đến từ client.
- Có Function/API boundary được thiết kế và test contract.
- Appwrite setup/data-model/permissions rõ và không xung đột với SQLite reference.
- UI responsive/a11y baseline có bằng chứng test.
- `python tools/preflight.py` pass; nếu toolchain frontend chưa cài thì báo rõ chưa build.
- Update README + IMPLEMENTATION_STATUS; liệt kê đúng phần chưa tích hợp vì thiếu project/secret.

Bắt đầu thực hiện ngay trong phạm vi repo. Không dừng sau khi chỉ nêu kế hoạch.
