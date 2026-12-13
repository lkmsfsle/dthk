# 12. Quản lý license, font và tài nguyên giao diện

## 1. Quy tắc

- Chỉ nhận tài nguyên có license/điều khoản sử dụng rõ ràng; lưu URL nguồn, phiên bản/ngày lấy và license.
- Không dùng asset chỉ vì thấy có nút “free download”; kiểm tra quyền sử dụng, tái phân phối, chỉnh sửa và yêu cầu attribution.
- Không hotlink font, icon, ảnh hoặc script production từ CDN nếu có thể self-host hợp pháp.
- Không lấy ảnh/logo thương hiệu, hình học sinh hoặc tài liệu có bản quyền làm asset mặc định.
- Không dùng asset từ nguồn không xác minh được tác giả/license.

## 2. Inventory khởi đầu (ứng viên, không phải dependency đã cài)

| Tài nguyên | License được công bố | Cách sử dụng |
|---|---|---|
| React | MIT | UI khi scaffold frontend |
| Vite | MIT | Dev server/build |
| Tailwind CSS | MIT | Utility CSS, chỉ nếu cần |
| Hono | MIT | API router |
| Drizzle ORM | Apache-2.0 | SQL mapping; lưu notice/license |
| Zod | MIT | Schema validation |
| KaTeX | MIT | Render toán; self-host asset cần thiết |
| Lucide | ISC | Icon SVG; chỉ dùng icon cần thiết |
| Playwright | Apache-2.0 | Browser automation local/CI |
| axe-core | MPL-2.0 | Accessibility audit; giữ notice và tuân thủ với file được sửa |
| Be Vietnam Pro | SIL Open Font License 1.1 | Self-host; giữ file OFL khi phân phối font files |
| fontTools | MIT | Chỉ là công cụ build font tùy chọn; kiểm tra đúng phiên bản khi cài |
| Brotli Python package | MIT | Chỉ phục vụ xuất WOFF2; không phải dependency runtime |

License của package con, plugin, theme hoặc file asset có thể khác license repo chính. Kiểm tra đúng gói đang cài và license trong tarball/lockfile.

## 3. Tạo giao diện chất lượng mà không cần tài nguyên trả phí

1. Dùng CSS variables design tokens; không cần design-system subscription.
2. Ưu tiên Lucide SVG, icon tự vẽ, CSS shape và empty state bằng typography.
3. Tạo illustration SVG đơn giản của dự án; tránh thư viện ảnh lớn hoặc ảnh stock không rõ license.
4. Dùng Be Vietnam Pro hoặc font hệ thống; preload đúng weight cần thiết, `font-display: swap`.
5. Dùng CSS transition và keyframes; không cài animation runtime nếu vài dòng CSS đáp ứng được.
6. Dùng `prefers-reduced-motion`; animation không được làm chậm bài thi hoặc gây khó đọc.
7. Tự host KaTeX/font/asset cần thiết để tránh CDN runtime và giảm phụ thuộc mạng ngoài.

## 4. Inventory khi dependency được thêm

Tạo/cập nhật `docs/THIRD_PARTY_NOTICES.md` với các trường:

```text
Package/Asset:
Version or commit:
Source URL:
License:
Modified? (yes/no; describe):
Bundled/redistributed? (yes/no):
Required notice/attribution:
Review date:
Reviewer:
```

Không ghi “MIT” chung chung cho cả dự án nếu các package con dùng license khác. License file/notice của bên thứ ba không được xóa trong quá trình build hoặc đóng gói.


## 5. Nguồn license chính thức tham khảo

- React: https://github.com/facebook/react/blob/main/LICENSE
- Vite: https://github.com/vitejs/vite/blob/main/LICENSE
- Tailwind CSS: https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE
- Hono: https://github.com/honojs/hono/blob/main/LICENSE
- Drizzle ORM: https://github.com/drizzle-team/drizzle-orm/blob/main/LICENSE
- Zod: https://github.com/colinhacks/zod/blob/main/LICENSE
- KaTeX: https://github.com/KaTeX/KaTeX/blob/main/LICENSE
- Lucide: https://github.com/lucide-icons/lucide/blob/main/LICENSE
- Playwright: https://github.com/microsoft/playwright/blob/main/LICENSE
- axe-core: https://github.com/dequelabs/axe-core/blob/develop/LICENSE
- fontTools: https://github.com/fonttools/fonttools/blob/main/LICENSE
- Brotli: https://github.com/google/brotli/blob/master/LICENSE
- Be Vietnam Pro: https://github.com/google/fonts/tree/main/ofl/bevietnampro

Các liên kết là điểm bắt đầu kiểm tra; license có thể đổi theo package/version hoặc file con. Lưu bản license tương ứng với đúng phiên bản đã cài trong quá trình build/release.
