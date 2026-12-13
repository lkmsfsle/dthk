---
name: zero-cost-platform-review
description: Đánh giá và chọn dịch vụ miễn phí, quota, dữ liệu, điều kiện tài khoản và nguy cơ phát sinh phí.
---

# Skill: zero-cost platform review

1. Đọc `docs/10-nguon-luc-mien-phi.md`, `docs/11-chinh-sach-zero-cost.md`, `docs/13-platform-landscape.md`.
2. Chỉ chọn dịch vụ đáp ứng nhu cầu; ưu tiên native/OSS/local.
3. Ghi rõ quota, reset, shared limits, exceed behavior, billing path, data region và export path.
4. Không dùng nhiều backend/Auth song song để cộng quota.
5. Bất kỳ thông tin nào chưa xác minh thì ghi CHƯA XÁC MINH và không tích hợp production.
6. Không bypass tuổi, identity checks, billing rules hoặc ToS.
