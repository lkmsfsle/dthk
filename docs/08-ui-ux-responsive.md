# 08. UI/UX, Design System, Responsive và Accessibility

> Đây là tiêu chuẩn triển khai, không phải bằng chứng frontend hiện tại đã hoàn tất.

## 1. Mục tiêu trải nghiệm
- Người dùng biết đang ở đâu, làm gì, bước tiếp theo là gì và dữ liệu đã lưu ở đâu.
- Tác vụ học tập/giảng dạy quan trọng hơn hiệu ứng trang trí; không làm animation cản thao tác.
- Trải nghiệm nhất quán giữa admin, tổ trưởng, giáo viên và học sinh; dữ liệu/điều hướng vẫn tuân theo quyền.
- Responsive theo nội dung và khả năng thiết bị, không chỉ thu nhỏ desktop.
- Không giả vờ thành công khi server chưa xác nhận.

## 2. Design system tối thiểu
Tạo nguồn token dùng chung trước khi mở rộng UI:
- **Color:** background, surface, text, muted, border, primary, success, warning, danger, info, focus. Chỉ thêm dark theme khi mọi state và contrast đã được kiểm.
- **Typography:** font hỗ trợ tiếng Việt; thang display/title/body/label/caption; line-height thoáng; không khóa chiều cao vùng text.
- **Spacing:** thang khoảng cách nhất quán; dùng whitespace thay cho quá nhiều border.
- **Shape/elevation:** radius, border, shadow và z-index có quy ước; tránh shadow nặng trên mọi card.
- **Motion:** duration/easing thống nhất; animation chỉ xác nhận state hoặc hướng chú ý.
- **Components:** Button, IconButton, Input, Select, Checkbox, Radio, Tabs, Dialog, Drawer, Toast, Alert, Badge, Table, Pagination, EmptyState, Skeleton, ErrorState, LoadingState.

Không hardcode token rải rác; component có variant rõ và state hover/focus/active/disabled/loading phù hợp. Icon-only action cần accessible name.

## 3. Responsive và layout
Các viewport là bộ kiểm thử, không ép thành breakpoint CSS:
| Nhóm | Viewport kiểm | Kỳ vọng |
|---|---:|---|
| Điện thoại nhỏ | 320×640, 360×800 | Một cột, không cuộn ngang toàn trang |
| Điện thoại phổ biến | 390×844 | Ưu tiên nội dung và thao tác chạm |
| Tablet | 768×1024 | Hai vùng nếu nội dung đủ rộng |
| Tablet ngang/laptop nhỏ | 1024×768 | Không làm panel quá hẹp |
| Desktop | 1280×800, 1440×900 | Có max-width, dòng không quá dài |

- Mobile-first; chỉ thêm cột khi nội dung có lợi và còn đủ chỗ.
- Ưu tiên `%`, `minmax()`, `min-width:0`, `max-width`, `clamp()`; tránh fixed width/height và breakpoint theo tên thiết bị.
- Không tạo cuộn ngang toàn trang. Bảng rộng có vùng cuộn riêng hoặc cách trình bày thay thế.
- Wrap/truncate tên dài, email, mã đề; phải có cách xem đủ nội dung.
- Không ép landscape/portrait; khi xoay màn hình phải giữ dữ liệu form.
- Sticky header/footer không che nội dung/focus/nút cuối; tính `env(safe-area-inset-*)` khi cần.
- Modal desktop có thể thành drawer/full-screen dialog trên mobile; quản lý focus và nút đóng.
- Không dùng hover làm cách duy nhất để mở menu/tooltip/hành động.

## 4. Mẫu màn hình theo vai trò
- **Admin:** desktop dùng bảng lọc/bulk action; mobile dùng list/card có action từng dòng. Khóa/reset cần xác nhận.
- **Tổ trưởng:** hàng đợi duyệt có trạng thái, lọc, preview; lưu lý do khi nghiệp vụ yêu cầu.
- **Giáo viên:** soạn đề theo bước, auto-save, preview giống học sinh; bảng điểm có phân trang; không ép bảng desktop trên mobile.
- **Học sinh:** bài tập ưu tiên deadline/trạng thái/nút tiếp tục; không lẫn công cụ quản trị.

### Phòng thi
- Desktop có thể chia vùng đề và điều hướng câu; tablet thu gọn navigation.
- Điện thoại một cột; ngữ liệu/câu hỏi dùng tab hoặc accordion; bảng câu hỏi mở bottom sheet/drawer.
- `Nộp bài` nổi bật nhưng cách xa nút dễ bấm nhầm; xác nhận cho biết số câu chưa làm.
- Đồng hồ dựa server time; mất mạng phải hiển thị cảnh báo; client không tự gia hạn.
- Phân biệt `Đang lưu`, `Đã lưu trên máy`, `Đang đồng bộ`, `Đã lưu máy chủ`, `Chưa đồng bộ`, `Có xung đột`.
- Khi bàn phím ảo mở, vùng nhập và điều hướng/nộp còn truy cập được.
- Bài Văn trên mobile chuyển giữa ngữ liệu/bài viết nhưng giữ draft; không ép split-screen.
- Ghost tắt mặc định; có font thường, tăng cỡ chữ, tắt chuyển động và hỗ trợ tiếp cận.

## 5. Form, điều hướng và phản hồi
- Mỗi trang có title, ngữ cảnh, điều hướng phù hợp và một hành động chính.
- Form có label luôn nhìn thấy; placeholder không thay label; thông báo định dạng/giới hạn trước khi nhập.
- Validation gần trường; form dài có tổng kết lỗi; giữ dữ liệu khi server lỗi.
- UI chống click lặp nhưng server vẫn phải idempotent.
- Toast dành cho feedback ngắn; lỗi cần hành động xử lý phải hiển thị bền vững.
- Confirm chỉ cho hành động rủi ro cao/khó undo; empty state nêu lý do và bước tiếp theo.
- Loading theo vùng; skeleton không mô phỏng sai layout cuối.

## 6. Accessibility — mục tiêu WCAG 2.2 AA
- Dùng semantic HTML/landmarks, heading đúng thứ tự, button/link đúng vai trò; không giả lập control bằng `div`.
- Control có accessible name; input có label; ảnh có alt phù hợp; ảnh trang trí dùng alt rỗng.
- Contrast mục tiêu text thường 4.5:1; text lớn và thành phần đồ họa theo ngưỡng WCAG tương ứng. Không dùng màu đơn độc báo đúng/sai.
- Focus luôn thấy rõ; tab order theo thứ tự đọc; dialog/drawer giữ focus khi mở và trả focus khi đóng.
- Touch target mục tiêu tối thiểu 44×44 CSS px, có khoảng cách tránh chạm nhầm.
- Không autoplay audio/video; có transcript/phụ đề khi nội dung cần.
- Tôn trọng `prefers-reduced-motion`; tránh nhấp nháy, parallax và motion liên tục.
- Hỗ trợ zoom 200% và cỡ chữ lớn; không cắt text hoặc buộc cuộn hai chiều với nội dung thường.
- Lỗi validation, sync và kết quả thao tác phải được công nghệ hỗ trợ thông báo.
- Font xáo mã/Ghost cần ngoại lệ tiếp cận và kiểm thực tế; screen reader không được đọc ký tự vô nghĩa.

## 7. Tài nguyên và hiệu năng
- Ảnh có aspect ratio/kích thước để tránh layout shift; lazy load ngoài vùng đầu trang.
- Dùng định dạng ảnh hiện đại khi pipeline hỗ trợ, có fallback; giới hạn loại/kích thước ở client và server.
- Tách bundle theo role/feature; không tải editor/parser/chart vào trang thi nếu không cần.
- Canvas animation dừng khi trang ẩn/component unmount; giải phóng listener/RAF/observer.
- Mục tiêu tại phân vị 75 khi có dữ liệu: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1. Đây là mục tiêu, không phải kết quả đã đạt.
- Không hi sinh độ tin cậy/khả năng đọc để lấy điểm benchmark.

## 8. Tiêu chí nghiệm thu UI
1. Luồng chính hoạt động với dữ liệu thật và đúng quyền.
2. Có loading/empty/error/offline/success; lỗi không làm mất dữ liệu.
3. Không tràn ngang ở 320 CSS px; hợp lý tại 360, 390, 768, 1024, 1280, 1440.
4. Dùng được touch và keyboard; focus, label, contrast, zoom và reduced-motion được kiểm.
5. Không lộ dữ liệu nhạy cảm; không báo thành công trước server.
6. Có bằng chứng test và ghi browser/OS/viewport chưa kiểm.
