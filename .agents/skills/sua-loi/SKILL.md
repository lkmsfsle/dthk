---
name: sua-loi
description: Tái hiện, phân tích nguyên nhân gốc và sửa lỗi an toàn.
---
1. Tái hiện tối thiểu; thu thập error/log và môi trường, không suy đoán thiếu bằng chứng.
2. Xác định mức độ, vùng ảnh hưởng và dữ liệu có nguy cơ.
3. Tạo test thất bại thể hiện bug nếu có thể, gồm biên và regression.
4. Tìm nguyên nhân gốc; sửa nhỏ nhất đúng layer, không vá bằng timeout hoặc ẩn lỗi.
5. Chạy test liên quan rồi toàn bộ test khả dụng; kiểm viewport phù hợp nếu là UI.
6. Nếu sau 3 hướng điều tra độc lập vẫn chưa rõ, dừng thay đổi rủi ro cao và báo dữ kiện cần thêm.
7. Báo cáo nguyên nhân, cách sửa, test thật, phạm vi ảnh hưởng và rủi ro.
