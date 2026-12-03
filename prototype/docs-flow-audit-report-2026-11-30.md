# Báo cáo audit Flow Business Hub — 30/11/2026

## Phạm vi

Đối chiếu `flow-source.json`, `screens/flow/links.js`, Use case trong `usecase-data.js`, IA hiện tại. Bản audit gốc được cập nhật bằng đồng bộ ngày 03/12/2026.

## 1. Flow hiện có

**13 sơ đồ:**

- Tổng: Quy trình AS-IS; Quy trình TO-BE; Quy trình sử dụng AMS.
- Con: Điều tra, thu thập chứng cứ Bảo hiểm A và B; Chọn tình huống tai nạn; Chốt tỷ lệ tăng giảm; Chọn bằng chứng; Soạn báo cáo; Soạn và gửi thông báo cho khách hàng; Tạo hồ sơ mới, điền thông tin & tải video; Tự tìm & chọn tình huống va chạm thủ công; Chọn 1 tình huống từ gợi ý của AI; Thương lượng tỷ lệ lỗi.

## 2. Phần đã đủ

Chuỗi chính đã có: tạo hồ sơ/video → AI phân tích → chọn tình huống → bằng chứng → **Chốt tỷ lệ tăng giảm / Thương lượng tỷ lệ lỗi** → báo cáo → thông báo khách hàng.

Mapping hiện có bao phủ:

- Tạo hồ sơ: UC-02, 03, 32, 44.
- Video/AI: UC-04, 05, 06, 31, 35.
- Chart: UC-07, 08, 30, 39, 40.
- Bằng chứng: UC-09, 10, 11, 37, 41, 42, 43.
- Tỷ lệ: UC-14, 38.
- Báo cáo/thông báo: UC-12, 13, 16, 25, 28.

## 3. Gaps mapping chắc chắn

36/39 Use case đang xuất hiện trong mapping Flow. 3 mã chưa gắn node nào:

| Mã | Use case | Nhận định |
|---|---|---|
| UC-19 | Theo dõi chất lượng phân tích | Chưa có flow chất lượng/lỗi |
| UC-20 | Quản lý quy tắc AI | Chưa có flow quản trị rule |
| UC-21 | So sánh kết quả phân tích | Chưa có flow so sánh phiên/kết quả |
| UC-22 | Đăng nhập và quản lý tài khoản | Chưa có flow tài khoản |
| UC-33 | Đổi ngôn ngữ giao diện | Chưa có flow cấu hình |

Một số mã có thể gộp vào flow cha; chưa nên tạo sơ đồ mới trước khi chốt.

## 4. Flow nên bổ sung hoặc tách

### Ưu tiên cao

1. **Bổ sung thông tin, trao đổi AI và phân tích lại**
   - Context, moment/range, chat AI, tải video qua chat.
   - Chạy lại reasoning bước 2/3.
   - Giữ phiên cũ, tạo phiên mới, xử lý kết quả thiếu.
   - Liên quan: UC-06, 23, 29, 41, 42.

2. **Quản lý vòng đời và lịch sử vụ việc**
   - Đóng/mở lại, lưu trữ/khôi phục, xóa, hoàn tác, nhật ký, quyền.
   - Liên quan: UC-17, 18, 24, 26, 27, 34, 36.

3. **Xác nhận và chốt tỷ lệ lỗi**
   - Kiểm tra tổng 100%, xác nhận người/thời điểm, khóa dữ liệu, chuyển báo cáo.
   - Liên quan: UC-14, 15, 38.
   - Gộp vào flow duy nhất **“Chốt tỷ lệ tăng giảm / Thương lượng tỷ lệ lỗi”**.

### Ưu tiên trung bình

4. **So sánh và đánh giá chất lượng phân tích**
   - So sánh phiên/chart, xem lịch sử, lỗi, thiếu dữ liệu, chất lượng AI.
   - Liên quan: UC-19, 21, 35, 39.

5. **Tài khoản và cấu hình hệ thống**
   - Đăng nhập, quyền/phiên, ngôn ngữ, quy tắc AI.
   - Liên quan: UC-20, 22, 33.

## 5. Điểm trùng hoặc cần chốt ranh giới

- “Thương lượng tỷ lệ lỗi” **không thuộc** flow “Chọn tình huống tai nạn”; nó nằm sau bước chọn bằng chứng.
- “Chốt tỷ lệ tăng giảm” và “Thương lượng tỷ lệ lỗi” là **một flow duy nhất**; giữ một tên chuẩn, không tạo hai flow song song.
- “Điều tra, thu thập chứng cứ Bảo hiểm A và B” giữ là **bối cảnh AS-IS độc lập**, không ép mapping UC/IA hiện tại.
- “Soạn báo cáo” và “Soạn/gửi thông báo” đang tách hợp lý: báo cáo nội bộ vs nội dung gửi khách hàng.

## Cập nhật đồng bộ 03/12/2026

`UC-19` và `UC-21` đã được gắn vào node AI hiện có `node-1794480036107-431-87`. `UC-20`, `UC-22`, `UC-33` vẫn giữ trạng thái chưa gắn vì chưa có node Flow tương ứng. Chi tiết: `docs/flow-usecase-sync-2026-12-03.md`.

## Kết luận

- Quy trình chính: **đủ**.
- Gaps mapping: **3 Use case**.
- Nhóm flow nên bổ sung/tách: **5 nhóm**.
- Đã chốt ranh giới: flow tỷ lệ là **một flow duy nhất**, flow AS-IS điều tra chứng cứ chỉ giữ làm bối cảnh.

## Thứ tự đề xuất sau khi duyệt

1. Chốt 8 Use case chưa mapping.
2. Chốt 5 flow bổ sung là flow riêng hay gộp.
3. Chọn tên chuẩn cho flow gộp: **“Chốt tỷ lệ tăng giảm / Thương lượng tỷ lệ lỗi”** hoặc tên ngắn hơn.
4. Tạo node và mapping UC/Màn hình cho flow gộp; giữ flow AS-IS ngoài mapping.

