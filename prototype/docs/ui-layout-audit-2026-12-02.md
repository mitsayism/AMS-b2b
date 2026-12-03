# Business Hub — UI layout audit

Ngày: 2026-12-02  
Phạm vi: `overview`, `flow`, `usecase`, `prototype`, `ia`, `business-rules`, `cr`.  
Mục tiêu: rà text size, panel height, vùng cố định, vùng scroll và hiện tượng layout nhảy.  
Trạng thái: audit only; chưa sửa CSS/JS.

## Cách kiểm tra

- Đọc cấu trúc `index.html` và các stylesheet từng màn.
- Chạy local server và kiểm tra `/api/health`: OK.
- Đo DOM thực tế ở 1440×900, 1280×800, 390×844.
- Chụp kiểm tra trực quan ở viewport in-app khoảng 807×1222.
- Ưu tiên phân biệt `scroll` có chủ đích (bảng dài, danh sách dài) với `scroll` phát sinh do panel không được giới hạn.

## Tóm tắt ưu tiên

| Mức | Số nhóm | Kết luận |
|---|---:|---|
| P1 | 4 | Panel/drawer vượt viewport hoặc nội dung bị cắt; ảnh hưởng trực tiếp việc đọc và thao tác. |
| P2 | 5 | Responsive gây trang quá dài, text/filter nhảy hàng hoặc scale chưa đồng nhất. |
| P3 | 2 | Khoảng trống, empty state hoặc quy tắc scroll cần thống nhất sau khi xử lý P1/P2. |

## Chi tiết theo màn

### 1. Business Rules — P1

| Vấn đề | Bằng chứng | Tác động |
|---|---|---|
| Bảng bị cắt cột ở chiều rộng dưới desktop | Grid có tổng min-width lớn hơn vùng main (`css/business-rules.css:93-94`), nhưng `br-table-wrap` vẫn `overflow:hidden` (`:1`, override `:92`). Đo tại 1280: vùng bảng rộng 706px, nội dung yêu cầu khoảng 842px; tại 390: vùng bảng 330px, nội dung 842px. | Cột cuối (`Nơi dùng`) không xem được; người dùng không có thanh ngang đáng tin cậy. |
| Sidebar đọc chi tiết tự kéo dài theo nội dung | `br-page`/sidebar chỉ có `min-height`, không có chiều cao giới hạn theo viewport (`:83`, `:97`). Khi mở BR-01 tại 1440: sidebar cao khoảng 1233px trong viewport 900px. | Toàn trang phải cuộn; panel không giữ được vùng header/main ổn định. |
| Chế độ Sửa kéo dài hơn viewport | `.br-edit-shell` dùng `min-height:100%` nhưng không khóa chiều cao (`:113`); đo thực tế: shell khoảng 1605px, sidebar khoảng 1547px ở desktop; mobile sidebar khoảng 2033px. | Footer `Lưu thay đổi` ở cuối panel; người dùng phải cuộn rất dài mới tới nút hành động. |
| Text scale lớn so với bảng | Tiêu đề 30px, mô tả 15px, filter 15–16px, tiêu đề sidebar 27px (`:86-102`); row chỉ 15px. | Header/filter chiếm nhiều chiều cao, bảng bị đẩy xuống; trên mobile cảm giác layout nhảy mạnh. |

Định hướng cần chốt sau audit: giới hạn chiều cao panel theo viewport, chỉ cho body panel scroll; quyết định rõ bảng dùng scroll ngang khi thiếu cột hay reflow cột.

### 2. Flow — P1 mobile / P2 desktop

| Vấn đề | Bằng chứng | Tác động |
|---|---|---|
| Mobile xếp iframe cao trước panel nghiệp vụ | Desktop iframe/context dùng `height:max(480px,calc(100dvh - 150px))` (`css/flow.css:1`); mobile vẫn để iframe 640px (`:7`) rồi mới đến context do `grid-template-columns:1fr` (`:6`). | Panel liên kết nằm dưới sơ đồ; phải cuộn qua toàn bộ canvas mới thấy nghiệp vụ. Ở 390px, context bắt đầu khoảng y=906. |
| Context panel có nhiều lớp scroll | `.flow-context` có `overflow:auto` (`:1`); khi có detail lại chuyển sang flex và `#flow-uc-detail` tiếp tục `overflow:auto` (`:5`). | Dễ xuất hiện scroll lồng nhau; người dùng không biết đang cuộn canvas, context hay chi tiết use case. |
| Chiều cao sơ đồ phụ thuộc viewport nhưng không có trạng thái compact | `height:max(480px,calc(100dvh - 150px))` khiến canvas gần bằng toàn màn hình ngay cả khi context đang cần ưu tiên. | Trên laptop/mobile, nội dung nghiệp vụ bị đẩy xuống, không phải lỗi data. |

### 3. Prototype — P1 mobile / P2 panel nội bộ

| Vấn đề | Bằng chứng | Tác động |
|---|---|---|
| Iframe prototype cố định 850px ở mobile | `.prototype-frame{height:850px}` (`css/prototype.css:2`); media mobile chỉ đổi layout thành một cột, không giảm chiều cao (`:11`). | Ở 390px, iframe chiếm 850px; panel nghiệp vụ bắt đầu sau khoảng 1118px. Người dùng phải cuộn dài trước khi đọc context. |
| Panel context desktop giữ 750px, nhưng list con tự scroll | `context-panel` cao theo viewport (`:10`), section/list có `overflow:hidden/auto` (`:15-24`, `:31-32`). Đo desktop: panel 750px, list use case cao 310px và có scroll nội bộ. | Cấu trúc đúng hướng nhưng scroll lồng nhau; khi mở nhiều comment, nội dung bị chia thành nhiều vùng cuộn. |
| Mobile bỏ quy tắc scroll nội bộ | Các quy tắc `context-panel` flex/overflow chỉ nằm trong `@media(min-width:851px)` (`:14-24`); mobile panel trở thành nội dung dài tự nhiên. | Mobile có trang dài khoảng 2.5k–2.7k px; khó giữ tiêu đề “Thông tin nghiệp vụ” và section header. |

### 4. Use Case — P1 responsive / P2 text hierarchy

| Vấn đề | Bằng chứng | Tác động |
|---|---|---|
| Breakpoint 1080px chuyển toàn bộ 3 cột thành một cột | `@media(max-width:1080px){.uc-browser{grid-template-columns:1fr}}` (`css/use-case.css:420-423`). | Ở 1280 nếu vùng app thực tế hẹp hơn 1080, list, detail và rail xếp dọc; mobile đo trang dài khoảng 4.7k px. |
| List có scroll riêng nhưng detail lại kéo dài theo nội dung | `.uc-list` `max-height:calc(100dvh - 32px);overflow:auto` (`:33-42`), trong khi `.uc-detail` không giới hạn chiều cao (`:120-121`). | Một màn có scroll trong list và scroll trang cho detail; cảm giác panel không cố định. |
| Tiêu đề chi tiết lớn hơn nhiều so với hierarchy còn lại | `.uc-read-identity h2` 28px (`:135`), title màn 20px (`:19`), body 14px (`:174`). | Khi tên use case dài, header tăng chiều cao và đẩy toàn bộ form xuống; dễ làm layout nhảy. |
| Edit bar sticky nhưng không có giới hạn chiều rộng/chiều cao riêng | `.uc-edit-bar` sticky, wrap và chứa nhiều control (`:223-246`). | Khi edit ở viewport hẹp, bar có thể tăng nhiều hàng, che phần nội dung bên dưới. |

### 5. IA / Excel — P2

| Vấn đề | Bằng chứng | Tác động |
|---|---|---|
| Bảng IA có scroll dọc cố định và scroll ngang do bảng rộng | `#ia-table-host` `max-height:75vh;overflow:auto` (`css/ia.css:5-7`), unified layout dùng `max-height:calc(100dvh - 230px)`; các row/table có min-width 980–1120px. | Scroll bảng là có chủ đích vì IA nhiều cột, nhưng người dùng phải cuộn cả ngang và dọc; cần giữ header/filter cố định rõ hơn. |
| Toolbar thay đổi nhiều hàng theo breakpoint | Toolbar dùng grid hai hàng (`:80-84`), dưới 700px cả hai hàng wrap và search chiếm full hàng (`:85`). | Chiều cao header IA tăng từ khoảng 392px tới 829px trước bảng ở mobile; layout nhảy khi resize. |
| Drawer IA có nhiều quy tắc scroll/height chồng nhau | Base dùng `max-height:75vh;overflow:auto` (`:5`), unified dùng `max-height:calc(...)` rồi `.ia-side.hub-drawer` đổi sang `height:calc(...);overflow:hidden`; body lại `overflow:auto`. | Dễ lệch giữa trạng thái chưa chọn/đã chọn và tạo scroll lồng nhau trong drawer. |

### 6. Business Map — P2/P3

| Vấn đề | Bằng chứng | Tác động |
|---|---|---|
| Text mô tả card dùng cỡ mặc định 16px, lớn hơn hierarchy chung | `body` 16px (`css/common.css:3`); `.card p` không đặt font-size (`css/business-map.css:2`), trong khi heading/card title lần lượt 28px/19px/16px. | Card cao nhanh khi xuống mobile; nội dung mô tả chiếm nhiều dòng, đẩy flow overview xuống. |
| Header/nav tự wrap thành vùng cao | Header flex-wrap (`css/common.css:5`), nav wrap dưới 900px (`:19`). | Mobile header cao khoảng 276px; mọi màn bắt đầu thấp và thay đổi vị trí theo số dòng nav. |
| Workspace/traceability không có vùng nội bộ cố định | `.workspace` chỉ có `min-height:330px`, các section xếp tự nhiên (`business-map.css:3`). | Trang overview dài khoảng 1.3k px desktop và 2.5k px mobile. Đây không phải lỗi chức năng, nhưng cần xác định có muốn dashboard cuộn toàn trang hay panel riêng. |

### 7. CR — P3

| Vấn đề | Bằng chứng | Tác động |
|---|---|---|
| Empty state tạo khoảng trống lớn | Khi chưa có CR, hai card rỗng chỉ cao khoảng 61–79px nhưng phần còn lại để trống; `.cr-layout` không có chiều cao cố định (`css/cr.css:14-15`). | Không lỗi overflow; chỉ tạo cảm giác màn hình chưa cân đối khi không có dữ liệu. |
| Modal đã có giới hạn hợp lý | `dialog.cr-dialog` rộng tối đa 620px, cao tối đa 88vh và `overflow:auto` (`css/cr.css:60`). | Không ghi nhận lỗi panel modal từ audit code/đo kích thước. |

## Vấn đề dùng chung

1. Body dùng 16px/line-height 1.5 (`css/common.css:3`), trong khi từng màn đặt hierarchy riêng; chưa có token text chung cho heading, body, caption.
2. Nhiều panel cùng lúc dùng `min-height`, `height`, `max-height`, `overflow:auto` và override theo media. Đây là nguồn chính của scroll lồng nhau và layout nhảy.
3. Header chung wrap nav ở 900px, khiến mọi màn bị đẩy xuống trước khi nội dung bắt đầu.
4. Một số bảng chủ động có min-width (IA, Business Rules), nhưng cách xử lý overflow khác nhau: IA có scroll, Business Rules hiện bị cắt ở chiều rộng trung gian.

## Thứ tự xử lý đề xuất

1. **P1 — Chuẩn hóa panel shell:** chốt vùng nào cố định theo viewport, vùng nào duy nhất được scroll; ưu tiên Business Rules read/edit, Flow context, Prototype context.
2. **P1 — Sửa responsive stacking:** Flow/Prototype mobile không để iframe cố định quá cao trước panel; Use Case không đẩy detail/rail xuống thành trang quá dài mà không có chiến lược điều hướng.
3. **P1 — Xử lý Business Rules table overflow:** không cắt cột ở 1280/mobile; chọn scroll ngang có chỉ báo hoặc layout cột thay thế.
4. **P2 — Chốt text scale:** tạo scale chung cho page title, section title, body, caption, table; giảm các cỡ 30/28/27px nếu không có lý do nghiệp vụ.
5. **P2 — Ổn định IA toolbar/drawer:** giữ chiều cao toolbar dự đoán được, tách scroll bảng khỏi scroll trang.
6. **P3 — Dọn empty state và spacing:** xử lý khoảng trống CR/overview sau khi panel shell đã ổn định.

## Chưa kết luận trong audit

- Chưa xác định viewport mục tiêu chính thức: desktop 1440, laptop 1280 hay in-app panel hẹp khoảng 807px.
- Chưa chốt UX policy: mỗi màn được phép có bao nhiêu vùng scroll lồng nhau.
- Chưa sửa code, chưa thay đổi dữ liệu, SQLite, route hoặc selector.
