# 02. Vai trò, quản trị và ma trận quyền

## 1. Vai trò nghiệp vụ

| Role | Phạm vi |
|---|---|
| `admin` | Toàn hệ thống; tạo/khóa người dùng; quản lý môn/lớp; audit và cấu hình |
| `head` | Duyệt ngân hàng dùng chung và xem thống kê trong môn được phân công |
| `teacher` | Quản lý lớp, câu hỏi, đề, giao bài, chấm trong lớp/môn được phân công |
| `student` | Xem bài được giao, làm bài, xem kết quả khi được phát hành |

Môn học là dữ liệu, không phải role. `teacher_subjects` xác định môn; `is_head` xác định tổ trưởng của môn. Không suy role chỉ từ email domain, tên team hoặc URL.

## 2. Nguyên tắc quyền

1. Authentication (Appwrite Auth) xác nhận người dùng là ai; authorization (LớpBài) xác định người đó được làm gì.
2. Role/profile lấy từ `users` table thông qua Function hoặc API profile có kiểm soát; không tin `user.prefs`, client state hoặc localStorage.
3. Tất cả mutation quan trọng đi qua Function và kiểm tra `actor`, role, scope, owner, record status, input schema, idempotency và audit.
4. Client SDK chỉ đọc/ghi trực tiếp các row mà row security cho phép; không grant table-wide read/write rộng cho convenience.
5. Bởi vì Server SDK với API key có thể bypass permissions, function phải tự thực hiện authorization trước từng action.
6. Không có trang đăng ký admin/teacher công khai. Signup công khai (nếu bật) chỉ tạo trạng thái `pending` hoặc `student_pending` sau quy trình xác minh; admin cấp vai trò.

## 3. Ma trận hành động

| Hành động | Admin | Head | Teacher | Student |
|---|:---:|:---:|:---:|:---:|
| Tạo/khóa tài khoản, cấp role | ✔ | — | — | — |
| Quản lý môn, phân công giáo viên | ✔ | — | — | — |
| Duyệt ngân hàng dùng chung | — | Môn được giao | — | — |
| Quản lý câu hỏi cá nhân | Xem/kiểm tra | Môn được giao theo policy | Câu của mình | — |
| Quản lý lớp, thành viên | ✔ | chỉ khi policy cho phép | Lớp mình | — |
| Tạo đề/giao bài | — | theo policy môn | Lớp mình | — |
| Làm bài | — | — | preview có nhãn | Bài được giao |
| Chấm điểm | — | — | Attempt thuộc lớp mình | — |
| Sửa điểm/release | — | — | lớp mình + audit | — |
| Xem thống kê | toàn hệ thống | môn được giao | lớp mình | dữ liệu của mình |
| Xem audit toàn hệ thống | ✔ | — | — | — |

Mọi “theo policy” phải được cụ thể hóa thành test; không dùng từ mơ hồ khi code.

## 4. Appwrite Teams và TablesDB

- `Teams` chỉ dùng cho membership/group permission nếu cần; ví dụ team theo trường hoặc lớp. Không tạo team theo mọi tính năng nhỏ khi Appwrite Free chỉ có quota tài nguyên giới hạn.
- Domain role lưu trong `users.role`, được function quản lý. Team role như `teacher`, `student` chỉ là một lớp access-control bổ sung, không thay database domain checks.
- Bật Row Security cho mọi bảng có row riêng tư.
- Table-level permissions chỉ grant các quyền chung thật sự cần. Nếu bật table-wide `read`, mọi row trong bảng có thể bị đọc dù row ACL hẹp hơn; kiểm tra semantics theo docs Appwrite trước khi mở.
- Row ACL được Function tạo khi insert/update; không cho client tự gửi `$permissions` tùy ý.

## 5. Bảng permission tối thiểu

| Bảng | Client | Function/server |
|---|---|---|
| `users` | chỉ read profile của chính mình; không update role/status | tạo, cấp role, khóa, đổi hồ sơ đã kiểm duyệt |
| `subjects` | đọc danh mục active | admin CRUD |
| `teacher_subjects` | read mapping được phép | admin CRUD |
| `classes` | teacher của lớp; student xem lớp mình qua membership | admin/teacher mutation theo ownership |
| `class_members` | student đọc membership của mình; teacher đọc roster lớp mình | invite/join/transfer/disable |
| `questions` | teacher đọc câu của mình; head đọc câu pending trong môn | tạo, duyệt, chia sẻ, xóa mềm |
| `exams`, `exam_items` | owner teacher; student không đọc nguồn đề/answer key | build snapshot và projection an toàn |
| `assignments` | student chỉ đọc metadata đã công bố và thuộc lớp mình | tạo/đóng/gia hạn/release |
| `attempts` | student chỉ attempt của mình (không nhận private scoring fields trước release) | start/save/submit/grade/regrade |
| `attempt_files` | owner theo attempt; file riêng tư | upload validation và ACL |
| `notifications` | chính user | server tạo và cập nhật |
| `audit_log` | admin read-only | server append-only; không có client delete |
| `settings` | chỉ public config whitelist | admin/function quản lý secret/config |

### Quy tắc ACL

- Quyền “cùng lớp” hoặc “cùng môn” cần được mở rộng thành các `Role.user`, `Role.team` hoặc ACL row cụ thể; Appwrite không tự hiểu quan hệ SQL `class_members` trong ACL.
- Nếu row cần nhiều permission entries hơn mức hợp lý hoặc phải tính ACL phức tạp, dùng Function endpoint xác minh quan hệ và trả projection tối thiểu thay vì tạo quyền rộng.
- Không cấp `Role.any()` cho bất cứ bảng user/attempt/answer/audit nào.

## 6. Bootstrap admin an toàn

1. Tạo project và bật Auth email/password.
2. Tạo account chủ hệ thống bằng quy trình được kiểm soát.
3. Chạy bootstrap một lần từ môi trường server/local tin cậy bằng API key scope tối thiểu hoặc Appwrite Console; map Appwrite User ID sang profile `role=admin`.
4. Ghi audit `bootstrap_admin`; lưu bằng chứng thao tác không gồm secret.
5. Xóa bootstrap secret/env sau khi chạy; disable đường bootstrap vĩnh viễn hoặc bắt buộc one-time nonce.
6. Bật MFA cho admin; kiểm tra recovery; tạo admin dự phòng có kiểm soát.

Không bao giờ cung cấp lựa chọn “Tôi là admin” ở form đăng ký. Không seed admin bằng ID cố định trong source control.

## 7. Audit

Mọi hành động cấp quyền, khóa user, import, đổi role, đổi điểm, gia hạn, mở lại, release, export và xóa dữ liệu phải ghi actor, action, target, timestamp, requestId, reason và diff đã loại secret/PII không cần thiết. Audit không chứa mật khẩu, token, answer key hoặc nội dung bài làm nguyên văn.
