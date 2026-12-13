# 03. Nghiệp vụ

## 1. Đề theo môn
Mẫu dưới đây theo dạng thi tốt nghiệp từ 2025. Để trong `subjects.exam_template`, cho sửa, và đối chiếu văn bản hiện hành của Bộ trước khi dùng.

| Môn | Trắc nghiệm | Đúng/sai | Trả lời ngắn |
|---|---|---|---|
| Toán (90') | 12 × 0,25 | 4 × tối đa 1 | 6 × 0,5 |
| Lí, Hóa, Sinh, Địa (50') | 18 × 0,25 | 4 × tối đa 1 | 6 × 0,25 |
| Sử (50') | 24 × 0,25 | 4 × tối đa 1 | không |
| Tiếng Anh (50') | 40 × 0,25 | không | không |
| Ngữ văn (120') | Đọc hiểu 4 điểm và Viết 6 điểm, tự luận | | |

## 2. Riêng môn Văn
- Ngữ liệu hiển thị cột trái, bài làm cột phải; điện thoại dùng 2 tab.
- Trình soạn thảo có đếm chữ, lưu nháp, phóng chữ.
- Tùy chọn chặn dán vào bài viết (ghi sự kiện khi bị chặn).
- Cho nộp ảnh bài viết tay.
- Chấm theo rubric: chọn mức từng tiêu chí, tự cộng điểm.
- Ngân hàng mẫu nhận xét, bôi đậm và ghi chú trên đoạn văn.
- AI gợi ý nhận xét (nếu làm sau) không được tự quyết điểm.

## 3. Riêng Anh
- Bài đọc, bài nghe là `question_groups`; đảo cả nhóm.
- Audio lưu Appwrite Storage private, giới hạn số lần nghe (ghi ở server, chỉ là rào mềm).

## 4. Luồng chính
```
Soạn câu → Tạo đề → Giao (đóng băng snapshot + sinh mã đề)
→ Làm bài (tự lưu) → Nộp/thu → Chấm máy → Chấm tay → Công bố → Phúc khảo
```

### Trạng thái lượt làm
`in_progress → submitted → graded`. Mở lại: `submitted|graded → in_progress` (chỉ giáo viên, có ghi nhật ký). Bài có tự luận dừng ở `submitted` đến khi chấm xong.

### Bắt đầu
1. Kiểm thành viên lớp, giờ mở, mật khẩu đề.
2. Có lượt dở còn hạn thì trả lại đúng mã đề và font cũ.
3. Kiểm số lượt, tạo lượt (UNIQUE chặn bấm đúp), chọn `variant_code`, `font_id`.
4. Tính hạn bằng `attemptDeadline`.
5. Trả đề đã lọc theo danh sách trường cho phép.

### Lưu
IndexedDB ngay; server mỗi 60 giây khi có thay đổi. Bài Văn lưu cùng `answers`, giới hạn 200 KB mỗi lượt để không vượt cỡ dòng.
```sql
UPDATE attempts SET answers=?, seq=?
WHERE id=? AND student_id=? AND status='in_progress'
  AND device_token_hash=? AND seq<? AND deadline_at+15000>=?;
```

### Nộp và thu
Nộp là idempotent. Mỗi thao tác đọc/lưu/nộp phải tự kiểm tra deadline bằng giờ server và tự chốt lượt quá hạn theo state machine. Tác vụ nền chỉ dọn dẹp/tổng hợp; Appwrite Free có thể giới hạn lịch chạy tối thiểu theo giờ, vì vậy không phụ thuộc cron để bảo đảm giờ thi hoặc tự động thu đúng từng phút.

## 5. Chấm lại
Sửa đáp án trong snapshot, tăng `snapshot_version`, xem trước chênh lệch, áp dụng theo đợt 20 bài. Giữ điểm cũ trong `audit_log`. Điểm chấm tay không bị ghi đè.

## 6. Gia hạn
| Tình huống | Xử lý |
|---|---|
| Cả lớp | sửa `close_at`, nâng các override sớm hơn |
| Vài em | upsert `overrides` |
| Đang làm | tính lại `deadline_at`, client nhận ở lần đồng bộ sau |
| Đã bị thu | mở lại, đặt hạn mới, giữ đáp án |
| Làm lại | tăng `extra_attempts`, giữ lượt cũ |
| Nộp muộn | cấm hoặc trừ % theo ngày, có trần |

Học sinh gửi `extension_requests`, giáo viên duyệt một chạm.

## 7. Thống kê
Độ khó, độ phân biệt (nhóm 27% cao trừ 27% thấp), phương án nhiễu, năng lực theo chủ đề và mức, tiến bộ theo thời gian, danh sách em cần hỗ trợ. Tính ở trình duyệt từ `detail`.

## 8. Tạo đề theo ma trận
Kiểm đủ câu cho mọi ô trước. Thiếu thì báo ô thiếu, không tự đổi mức. Ưu tiên câu ít dùng. Câu nhóm lấy nguyên nhóm. Có nút đổi từng câu.
