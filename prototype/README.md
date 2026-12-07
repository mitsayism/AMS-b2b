# Business Hub mockup

Chạy tại thư mục AMS:

```sh
python3 business-hub-mockup/server.py
```

Mở http://127.0.0.1:8770/. Giữ terminal chạy khi sử dụng; chạy lại lệnh sau khi tắt server.

Ghi chú thiết kế và dữ liệu chỉnh sửa được lưu trong `data/business-hub.sqlite3` trên máy. Sao lưu file này để giữ dữ liệu. Khi backend không kết nối, ghi chú chỉ nằm trong trình duyệt. File JSON gốc được giữ nguyên; các ghi chú vẫn xuất được ra JSON hoặc Markdown. Một số vị trí ghim có thể không còn khớp sau khi giao diện được thiết kế lại.

Prototype Workspace nhúng prototype từ `smt-ratio-prototype/smt-ratio-prototype.html`, từ repository SMT-Ratio-B2B-Design. Giữ thư mục `smt-ratio-prototype` khi sao chép sang máy khác. Danh sách use case và business comments trong panel prototype hiện là dữ liệu minh họa, chưa tự đồng bộ theo màn hình đang xem. Các liên kết flow ban đầu cũng là dữ liệu mẫu có thể chỉnh sửa.

Màn Flow dùng trực tiếp trình vẽ trong `../visus-b2b-prototype/prototype/swimlane-editor/` qua `prototype-source`. Giữ prototype Visus cũ ở vị trí này khi chuyển máy. Liên kết node nghiệp vụ lưu riêng trong Business Hub.

Flow khởi tạo từ `flow-source.json`: AS-IS, TO-BE, sử dụng AMS (13 sơ đồ). Bản cũ được sao lưu trong localStorage theo trình duyệt tại khóa `business-hub-flow-backup-20261126`; thay đổi flow mới được trình vẽ lưu tại trình duyệt. Các liên kết node cũ không tự ánh xạ sang ID node mới.

## Khởi động ổn định

Mở `start-business-hub.command` bằng double-click. Giữ cửa sổ Terminal đang chạy để server API và SQLite luôn hoạt động, sau đó mở `http://127.0.0.1:8770/`. Không mở `index.html` bằng double-click.

### State và health check

`http://127.0.0.1:8770/api/health` xác nhận server đang chạy. Khi server hoạt động, SQLite/API là nguồn chính; localStorage chỉ dùng khi API không truy cập được. Lưu state thất bại không được coi là thành công và không ghi đè local cache trước khi backend xác nhận.

### Cấu trúc code

- `shared/`: state, navigation, ghi chú thiết kế.
- `screens/flow/`: tích hợp Flow và liên kết node.
- `screens/usecase/`: storyboard và form Use case.
- `screens/prototype/`: workspace và business comments.
- `screens/ia/`: IA editor.
- Tài liệu nghiệp vụ bàn giao và bộ file upload được quản lý ngoài source code tại `Documents/AMS/business-hub-docs/`.


SMT Ratio static workflow configuration lives in `smt-ratio-prototype/smt-ratio-config.js`; step logic remains in `smt-ratio-workflows.js`.
