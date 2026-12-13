# Third-party notices / dependency inventory

Cập nhật: 13/12/2026

## Đã được tích hợp trong source hiện tại

- `packages/core` chỉ import các module TypeScript nội bộ; không có dependency npm bên ngoài.
- `tools/preflight.py` chỉ dùng Python standard library.
- `tools/build_fonts.py` cần `fontTools` và Python package `brotli` khi người phát triển chủ động chạy công cụ sinh font; đây là dependency tùy chọn, không phải runtime dependency. License tham khảo trong `docs/12-giay-phep-va-tai-nguyen.md`.
- Chưa có `package.json`, lockfile, frontend bundle hoặc package JS third-party được cài trong repo tại ngày cập nhật.

## Ứng viên chưa cài

Danh sách ứng viên và license công bố nằm trong `docs/10-nguon-luc-mien-phi.md` và `docs/12-giay-phep-va-tai-nguyen.md`. Không xem các ứng viên đó là dependency của sản phẩm cho tới khi chúng xuất hiện trong manifest/lockfile và được rà đúng phiên bản.

## Cách cập nhật

Khi thêm dependency hoặc asset được phân phối, ghi package/file, phiên bản/commit, URL nguồn, license, việc chỉnh sửa, yêu cầu notice/attribution và ngày rà soát. Giữ license/NOTICE bắt buộc trong bản build và archive phát hành.


## Newly documented, not necessarily installed

The following are architectural candidates/documented integrations only. They are not evidence of installed packages or active service accounts: Appwrite Cloud, Cloudflare Pages, Cloudflare Turnstile, Brevo, Supabase, Firebase Spark, Cloudflare Workers/D1, R2, Render, Neon, Mailpit, Playwright, axe-core. Before adding a package, pin its exact version, inspect its license and record it here. SaaS provider terms/quotas are not software licenses.

## Platform note

Quota/terms are SaaS plan terms and can change independently from OSS package licenses. Snapshot reviewed 2026-12-13; re-verify official pricing/terms before provisioning or production launch.
