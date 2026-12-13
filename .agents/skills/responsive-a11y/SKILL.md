---
name: responsive-a11y
description: Xây mới hoặc rà soát responsive và accessibility trên mobile/tablet/desktop.
---
1. Đọc `docs/08-ui-ux-responsive.md` và rule `frontend`, `ui-ux`, `responsive-a11y`.
2. Kiểm 320, 360, 390, 768, 1024, 1280, 1440 CSS px; portrait/landscape ở điện thoại.
3. Kiểm overflow, text wrap, table, modal/drawer, sticky header/footer, safe-area, keyboard ảo và vùng chạm.
4. Kiểm zoom 200%, cỡ chữ lớn, keyboard-only, focus order, labels, lỗi và semantic landmarks.
5. Kiểm contrast, không phụ thuộc màu, alt text, reduced motion và không autoplay.
6. Thử tên dài, tiếng Việt, số lớn, dữ liệu rỗng, KaTeX, ảnh, bảng và lỗi API.
7. Sửa theo nguyên nhân layout; ưu tiên fluid layout, grid/flex, minmax, min-width:0; tránh breakpoint chắp vá.
8. Ghi browser/OS/viewport đã kiểm và phần chưa kiểm; không suy diễn hỗ trợ mọi thiết bị.
