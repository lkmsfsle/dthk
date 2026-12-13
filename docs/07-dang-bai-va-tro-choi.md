# 07. Dạng bài, nộp ảnh, trò chơi

## Dạng câu và cách chấm
| type | Học sinh làm | Chấm |
|---|---|---|
| mcq | chọn 1 | máy |
| tf4 | đúng/sai 4 ý | máy, thang 0,1/0,25/0,5/1 |
| short | gõ đáp số | máy |
| cloze | điền nhiều ô | máy, theo số ô đúng |
| match | nối cặp (chạm hai lần trên điện thoại) | máy, theo số cặp |
| order | kéo thả hoặc nút lên/xuống | máy, đúng hết |
| essay | gõ bài hoặc nộp ảnh | giáo viên |

Câu máy chấm có điểm ngay khi nộp (hiển thị theo `show_result`). Có essay thì hiện "chờ chấm".
Đáp án cloze lạ (đúng nghĩa nhưng khác chữ): giáo viên bổ sung vào danh sách rồi chấm lại.

## Nộp ảnh
Chụp → xoay, cắt → nén WebP dưới 500 KB → tải lên Appwrite Storage bucket riêng tư (`attempt_files`) → tối đa 5 ảnh mỗi câu.
Server kiểm loại file, dung lượng, chủ lượt làm, hạn nộp. Giáo viên khoanh, ghi chú (lưu JSON), chọn mức rubric.

## Trò chơi (chỉ để luyện tập)
| Chế độ | Luật |
|---|---|
| Flashcard | lật xem đáp án, tự đánh dấu nhớ/chưa; thẻ chưa nhớ quay lại |
| Lật thẻ | ghép câu hỏi với đáp án |
| Gỡ bom | 20 giây mỗi câu, 3 mạng |
| Mở thư | chọn phong bì, trả lời câu bên trong |

- API: `POST /games` (tạo), `POST /games/:id/moves` (server cập nhật state, trả kết quả nước đi).
- Không gửi trước đáp án hay vị trí cặp. Flashcard chỉ trả đáp án khi lật.
- Không dùng câu đang nằm trong đề thi còn mở.
- Chỉ lưu event cần thiết; batch/giới hạn tần suất và theo dõi quota Appwrite. Không ghi log mỗi animation frame hoặc thao tác không tạo thay đổi nghiệp vụ.
- Tôn trọng `prefers-reduced-motion`, âm thanh tắt mặc định, hiệu ứng nổ không nhấp nháy mạnh.
