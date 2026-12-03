# Đồng bộ liên kết Flow ↔ Use Case — 03/12/2026

## Đã đồng bộ

| Flow node | Use Case thêm vào | Căn cứ |
|---|---|---|
| `node-1794480036107-431-87` — AI xem video & gợi ý tình huống va chạm | `UC-19` — Theo dõi chất lượng phân tích | Chức năng theo dõi lỗi, thiếu dữ liệu và kết quả của phiên AI nằm trong giai đoạn AI phân tích. |
| `node-1794480036107-431-87` — AI xem video & gợi ý tình huống va chạm | `UC-21` — So sánh kết quả phân tích | Chức năng so sánh kết quả bắt đầu từ output của phiên AI; chưa tạo Flow riêng. |
| `node-1794476015197-289-701` — Tự động tra cứu & điền biển số, tên khách hàng | `UC-02` — Tạo vụ việc và tải video | Bước tra cứu/autofill nằm trong Main Flow của UC-02. |
| `node-1794478870221-108-925` — Lưu snapshot tỷ lệ xác nhận & chuyển sang Export | `UC-14` — Xác nhận tỷ lệ lỗi | Đây là bước lưu kết quả tỷ lệ sau khi người dùng xác nhận; `UC-12` vẫn giữ vì node chuyển tiếp sang báo cáo. |

## Tinh gọn node tổng quan

`node-1794480036107-430-536` chỉ còn `UC-01`, `UC-02`, `UC-03`, `UC-17`, `UC-34`, `UC-46`. `UC-24` và `UC-36` được bỏ khỏi node này vì đều là chức năng kho lưu trữ/khôi phục, không phải hành động của bước tiếp nhận và tải video.

Các mapping ID không tồn tại trong `flow-source.json` được xem là legacy. Runtime hiện bỏ qua chúng khi đọc liên kết và dọn khỏi `flow-links` state; không xóa node hoặc dữ liệu Flow.

## Chưa gắn Flow

| Use Case | Lý do giữ chưa gắn |
|---|---|
| `UC-20` — Quản lý quy tắc AI | Flow hiện tại không có nhánh quản trị rule/reviewer. |
| `UC-22` — Đăng nhập và quản lý tài khoản | Flow hiện tại bắt đầu từ nghiệp vụ vụ việc, chưa mô tả onboarding/authentication. |
| `UC-33` — Đổi ngôn ngữ giao diện | Đây là cấu hình giao diện, không có node tương ứng trong các Flow nghiệp vụ hiện hành. |

Không gắn các Use Case trên vào node gần nghĩa để tránh tạo liên kết sai nghiệp vụ. Cần quyết định bổ sung Flow quản trị/tài khoản/cấu hình trước khi map.
