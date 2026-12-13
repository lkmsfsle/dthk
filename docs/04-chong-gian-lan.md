# 04. Chống gian lận

## 1. Nói thẳng trước
**Không có cách nào chặn hoàn toàn.** Chụp màn hình hay lấy điện thoại khác chụp rồi đưa cho AI thì AI vẫn đọc được, vì mắt người đọc được thì máy ảnh cũng đọc được. Font xáo mã chỉ chặn **bôi đen, copy, xem mã nguồn, xem tab Network và tiện ích đọc chữ trên trang**.

Muốn chặn chắc hơn thì phải có giám thị, thi tại phòng máy, hoặc câu hỏi vận dụng khác nhau giữa các em.

## 2. Font xáo mã hoạt động thế nào
```
Server:  "hàm"  ──bảng bí mật──>  U+E4AF U+EF49 U+E46C
Client:  nhận mã lạ + font riêng  ──>  màn hình vẫn hiện "hàm"
Copy ra ngoài: chỉ được ô vuông
```
- Mỗi chữ có 3 đến 6 mã khác nhau, khó giải bằng đếm tần suất.
- Mỗi bản sao chữ bị xê dịch nhẹ để khó gom nhóm; tên glyph bị xóa.
- `tools/build_fonts.py` sinh sẵn 20 đến 50 bộ font lúc build (Worker không đủ CPU để tạo lúc chạy).
- `maps.json` là bí mật, chỉ server đọc. Cất trong Appwrite Storage private (hoặc Function secret nếu nhỏ), Function mới được đọc; không đưa vào bundle web, không public link, không commit.
- Đổi bộ font mỗi học kỳ. Giữ bộ cũ đến khi không còn lượt nào dùng.

### Trả đề
```ts
const rand = await seeded(`${assignment.secretHash}:${attempt.id}`);
const stem = obfuscate(q.stem, maps[attempt.font_id], rand);
return { fontUrl: `/fonts/${attempt.font_id}.woff2`, stem };
```
```css
@font-face { font-family: exam; src: url(/fonts/ID.woff2); font-display: block; }
.protected { font-family: exam, system-ui; user-select: none; }
```
- Chỉ mở phòng thi sau khi font tải xong (`document.fonts.load`). Lỗi font thì cho tải lại, không hiện chữ rác.
- Xáo cả đề, phương án, ngữ liệu. Không xáo chữ học sinh gõ.
- Công thức `$...$` giữ nguyên cho KaTeX, đặt `output: 'html'`. Công thức và ảnh **không được bảo vệ** bởi font.

### Cái giá phải trả
Trình đọc màn hình đọc ra rác, Ctrl+F và dịch trang không dùng được. Vì vậy:
- Giáo viên bật/tắt theo từng bài. Bài luyện tập nên tắt.
- `users.plain_font = 1` cho em cần hỗ trợ tiếp cận.

## 3. Các lớp khác
| Lớp | Chặn được | Không chặn được |
|---|---|---|
| Đáp án chỉ ở server | xem đáp án qua mã | hỏi người khác |
| Đảo câu, mã đề | chép bài bạn | nhóm cùng tra từng câu |
| Watermark tên + lớp + giờ mờ trên đề | làm người chụp ngại phát tán | việc chụp |
| Toàn màn hình, ghi rời tab | tra cứu vô tư | thiết bị thứ hai (iPhone cũng hạn chế toàn màn hình) |
| Một thiết bị một lúc | thi hộ từ xa song song | đưa máy cho người khác |
| Giờ server | chỉnh đồng hồ | |
| Hiện từng câu (tùy chọn) | chụp cả đề một lần | chụp từng câu |
| Công bố đáp án sau khi cả lớp hết hạn | chuyền đáp án | |

## 4. Nhật ký nghi vấn
Ghi `{t, type}`: `blur`, `fullscreen_exit`, `paste_blocked`, `device_switch`. Giới hạn 200 sự kiện mỗi lượt. Chỉ hiện cho giáo viên để hỏi lại em đó, **không tự trừ điểm**: mất mạng hay có cuộc gọi đến cũng tạo sự kiện. Báo cho học sinh biết trước là có ghi.

## 5. Chế độ Ghost (chữ chỉ hiện khi chuyển động)
Ý tưởng theo Ghost Font của Eric Lu (Mixfont). Đây không phải file font để cài mà là cách vẽ. Code tự viết: `apps/web/src/components/ghostText.js`, chạy thử bằng `tools/ghost-demo.html`.

Cách dùng trong đề: server xáo mã chữ → client nạp font thi (`document.fonts.load`) → `mountGhost(canvas, stemDaXao, {font:"exam"})`.

| Được | Mất |
|---|---|
| Một ảnh chụp chỉ thấy nhiễu | Quay video rồi phân tích chuyển động vẫn đọc được |
| Không có chữ trong DOM để copy | Khó đọc, mỏi mắt, tốn pin |
| Kết hợp font xáo mã thì mã nguồn cũng vô nghĩa | Không hỗ trợ công thức KaTeX, ảnh, trình đọc màn hình |

Quy tắc: tắt mặc định; chỉ dùng cho câu ngắn, không dùng cho ngữ liệu Văn; luôn có `plain_font` cho em khó nhìn hoặc nhạy cảm với chuyển động; cho học sinh làm quen trước khi thi; thêm giờ làm bài.
