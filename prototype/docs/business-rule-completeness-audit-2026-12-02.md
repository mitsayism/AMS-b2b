# Audit độ đầy đủ Business Rule — 2026-12-02

Phạm vi: Use case, IA hiện tại, Flow, prototype và danh mục Business Rules. Audit chỉ đề xuất khoảng trống; chưa thêm rule mới và chưa đổi UC.

## Hiện đã có

Danh mục hiện có 11 rule:

| Mã | Nội dung |
|---|---|
| BR-01 | Giờ nhắc trước giờ bắt đầu |
| BR-02 | Công việc tối thiểu 15 phút |
| BR-03 | Folder chứa nhiều link |
| BR-04 | Không nhắc công việc đã hoàn thành |
| BR-07 | Giờ nhắc trước giờ bắt đầu |
| BR-11 | AI không tự chọn chart |
| BR-12 | AI không chốt tỷ lệ lỗi |
| BR-13 | Điểm điều chỉnh quy về lỗi khách hàng |
| BR-14 | Yếu tố cùng nhóm chỉ lấy mức lớn nhất |
| BR-15 | Yếu tố chung không cộng chồng |
| BR-16 | Tỷ lệ lỗi được giới hạn từ 0 đến 100 |

## Khoảng trống ưu tiên cao

Đây là các rule có điều kiện hoặc ràng buộc nghiệp vụ rõ trong IA/UC nhưng chưa có BR riêng.

| ID đề xuất | Rule | Phạm vi | Nguồn |
|---|---|---|---|
| BR-17 | Tỷ lệ chỉ tính yếu tố Agreed | `UC-14`, `UC-38`, `UC-42` | trạng thái Pending/Agreed/Excluded |
| BR-18 | Yếu tố Excluded không tác động tỷ lệ | `UC-14`, `UC-38` | trạng thái yếu tố |
| BR-19 | Tỷ lệ hai bên luôn tổng bằng 100% | `UC-14` | IA: Xác nhận tỷ lệ lỗi |
| BR-20 | Yếu tố thủ công phải có căn cứ | `UC-38`, `UC-42` | AI không chọn yếu tố không có căn cứ; kiểm tra KNIA |
| BR-21 | Đổi chart làm mới dữ liệu downstream | `UC-07`, `UC-40`, `UC-41`, `UC-42` | Use case/IA |
| BR-22 | Phiên phân tích mới giữ nguyên phiên cũ | `UC-06`, `UC-41`, `UC-42` | versioning/re-analysis |
| BR-23 | Chỉ chart đã được người dùng xác nhận mới sang evidence | `UC-07`, `UC-39`, `UC-40` | Use case |
| BR-24 | Không xóa evidence gốc khi loại trừ | `UC-09`, `UC-37`, `UC-41` | Use case |
| BR-25 | Evidence thủ công phải gắn source và moment/range | `UC-37` | IA/Use case |
| BR-26 | Video phải có ít nhất một nguồn hợp lệ | `UC-02`, `UC-03`, `UC-05` | Use case/Flow |
| BR-27 | Không xóa nguồn video cuối cùng | `UC-03` | Use case |
| BR-28 | Tối đa bốn nguồn video cho một vụ việc | `UC-02`, `UC-04` | IA/Flow |
| BR-29 | Video qua AI Chat phải được kiểm tra và xác nhận trước khi dùng | `UC-29` | Use case |
| BR-30 | Chỉ vụ việc đã đóng mới được lưu trữ | `UC-36` | Use case |
| BR-31 | Mở lại vụ việc phải ghi lý do | `UC-17`, `UC-24` | Use case |
| BR-32 | Nhật ký hoạt động chỉ được xem, không sửa/xóa | `UC-18` | Use case |
| BR-33 | Báo cáo mới không ghi đè phiên bản trước | `UC-13`, `UC-25`, `UC-35` | IA/Use case |
| BR-34 | Chỉ báo cáo đã xác nhận mới được xuất PDF | `UC-28` | IA/Use case |
| BR-35 | Ngôn ngữ đã chọn được lưu cho lần truy cập sau | `UC-33` | Use case |

## Khoảng trống cần chốt chính sách trước

Không nên tạo BR hoàn chỉnh trước khi có câu trả lời vì nguồn hiện chưa nêu giá trị chắc chắn:

1. Định dạng video được phép, giới hạn dung lượng và thời lượng tối đa.
2. Sau khi auto-fill biển số/tên khách hàng, người dùng có được sửa hai giá trị đó không.
3. Có bắt buộc phải còn ít nhất một evidence được chọn trước khi xác nhận tỷ lệ không.
4. Yếu tố thủ công được phép dùng mức `%p` nào; có chỉ cho mức KNIA hay có danh sách cấu hình riêng.
5. Khi đổi chart, yếu tố/evidence cũ bị ẩn, chuyển phiên hay bị xóa khỏi tỷ lệ.
6. Trạng thái yếu tố được phép chuyển theo thứ tự nào; có cho quay từ Agreed về Pending không.
7. Vụ việc có được đóng khi còn bước chưa hoàn tất; cảnh báo hiện tại đã có nhưng điều kiện cho phép cần chốt.
8. Rule hết hiệu lực còn được giữ ở lịch sử và chip cũ hay tự gỡ khỏi UC.
9. Quyền ai được thêm/sửa yếu tố, xác nhận tỷ lệ, đóng/mở/lưu trữ vụ việc.
10. Bản dịch Việt/Anh/Hàn do ai duyệt và nội dung nào bắt buộc phải dịch.

## Các mục đang là hành vi, chưa nên tách thành BR

- Hiển thị thông báo lỗi.
- Mở drawer/sidebar.
- Chuyển bước.
- Hiện tiến trình.
- Cho phép sửa/xóa context.
- Cho phép tua video hoặc mở keyframe.

Các mục này thuộc flow hoặc resulting behavior; chỉ thành BR nếu phía sau có điều kiện nghiệp vụ độc lập.

## Kết luận audit

Nhóm tính điểm đã được bao phủ bởi `BR-13`–`BR-16`. Khoảng trống lớn nhất hiện tại là:

1. Quy tắc trạng thái yếu tố tác động vào tỷ lệ.
2. Tính toàn vẹn giữa hai bên và tổng 100%.
3. Vòng đời evidence/chart/re-analysis.
4. Điều kiện video đầu vào.
5. Vòng đời vụ việc, báo cáo và nhật ký.

Chưa tạo `BR-17`–`BR-35` cho đến khi các câu hỏi chính sách được chốt.
