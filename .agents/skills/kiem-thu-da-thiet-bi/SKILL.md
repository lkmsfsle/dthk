---
name: kiem-thu-da-thiet-bi
description: Kiểm thử UI trên nhiều viewport, trình duyệt, input mode và điều kiện mạng.
---
1. Đọc `docs/08-ui-ux-responsive.md` và `docs/09-chat-luong-va-do-tin-cay.md`.
2. Dùng viewport 320×640, 360×800, 390×844, 768×1024, 1024×768, 1280×800, 1440×900.
3. Khi môi trường cho phép, kiểm Android Chrome, iOS Safari, desktop Chrome/Edge/Firefox và Safari macOS.
4. Kiểm touch, mouse, keyboard; portrait/landscape; zoom 200%; cỡ chữ lớn; reduced motion.
5. Kiểm mạng tốt/chậm/offline/reconnect, refresh, hết phiên, timeout, API 4xx/5xx và conflict.
6. Luồng thi: start idempotent, autosave, sync chậm, đổi thiết bị, nộp lặp, deadline và khôi phục kết nối.
7. Mỗi case ghi ĐẠT/KHÔNG ĐẠT/CHƯA KIỂM, bằng chứng, browser/OS/viewport và bước tái hiện.
8. Chỉ đánh dấu pass khi có automation hoặc kiểm thử thực tế.
