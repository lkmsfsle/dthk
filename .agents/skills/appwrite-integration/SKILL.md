---
name: appwrite-integration
description: Thiết lập Appwrite Auth, TablesDB, Storage, Realtime và Functions an toàn theo kiến trúc Appwrite-first của LớpBài.
---

# Skill: Appwrite integration

1. Đọc `docs/01-kien-truc.md`, `docs/14-appwrite-setup.md`, `appwrite/DATA_MODEL.md`, `appwrite/ENVIRONMENT.md`.
2. Xác nhận repo hiện có gì; không giả định project/credentials đã có.
3. Dùng Appwrite Auth cho credentials/session; profile và role là application data server-managed.
4. Thiết lập bảng, indexes, row security, file security theo matrix.
5. Mọi Function privileged phải xác minh caller + ownership trước API key operation.
6. Test auth lifecycle và negative permissions; không test bằng dữ liệu học sinh thật.
7. Không tạo resource/deploy/billing; nếu thiếu credentials, hoàn thiện code/config contract và ghi NOT RUN.
8. Cập nhật `appwrite/IMPLEMENTATION_STATUS.md`.
