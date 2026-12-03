# Audit khả năng deploy Business Hub lên Vercel

Ngày: 03/12/2026

## Kết luận

Business Hub có thể deploy lên Vercel ở dạng static để xem demo. Chưa thể deploy nguyên trạng và giữ đầy đủ chức năng chỉnh sửa/lưu dữ liệu như local.

Muốn dùng như một ứng dụng thật cần tách backend state khỏi `server.py` + SQLite local và đưa API sang Vercel Functions hoặc backend riêng, kèm database có lưu trữ bền vững.

### Điều chỉnh sau khi rà repository prototype cũ

Repository `/Users/lethihuong/Documents/GitHub/AMS-b2b` có Supabase trong `prototype/index.html` và lịch sử commit cũ. Supabase chỉ được dùng cho bảng REST `prototype_comments`, phục vụ đồng bộ ghi chú thiết kế/nghiệp vụ của prototype. Repository không có backend Business Hub cho state, Use case, IA, Business Rule, CR, audit hoặc version.

## Phát hiện chính

### 1. Backend hiện tại không tự chạy trên Vercel

- UI gọi các endpoint:
  - `/api/state/*`
  - `/api/comments`
  - `/api/cr`
  - `/api/audit-log`
  - `/api/versions`
- Các endpoint này hiện chỉ được xử lý bởi `server.py`.
- `server.py` dùng `ThreadingHTTPServer` và chạy bằng lệnh local.
- Vercel không tự khởi động `server.py` khi deploy static files.
- Hiện chưa có `vercel.json` hoặc thư mục `api/` cho Business Hub.
- Prototype cũ có một backend-as-a-service một phần qua Supabase REST, nhưng chỉ cho `prototype_comments`.

### 2. SQLite hiện tại không phù hợp làm database production trên Vercel

- Database là `data/business-hub.sqlite3` trên filesystem local.
- Filesystem của Vercel Function không phải nơi lưu dữ liệu bền vững.
- Có thể đọc seed trong một lần chạy, nhưng ghi có thể mất sau cold start hoặc redeploy.
- Nhiều request đồng thời không thể dựa vào `threading.RLock` của một process local.
- Cần database ngoài: Vercel Postgres, Neon, Supabase, Turso hoặc dịch vụ tương đương.

### 3. Chức năng theo môi trường

| Chức năng | Static Vercel | Vercel sau khi có API/database |
|---|---|---|
| Xem Business Map | Dùng được | Dùng được |
| Xem IA | Dùng được từ seed | Dùng được, lưu chỉnh sửa |
| Sửa IA / import CSV / export CSV | Export dùng được; import/sửa không lưu ổn định | Dùng được |
| Xem Business Rules | Dùng được từ `business-rules-data.js` | Dùng được, lưu chỉnh sửa |
| Sửa/resolve Business Rules | Không lưu bền vững | Dùng được |
| Xem Use case và chip BR | Dùng được từ seed | Dùng được |
| Sửa Use case, gắn BR | Không lưu bền vững | Dùng được |
| Flow canvas | Dùng được nếu iframe path được giữ nguyên; IndexedDB/localStorage theo browser | Dùng được; state dùng chung cần API nếu muốn nhiều người dùng |
| Prototype iframe | Dùng được nếu toàn bộ `smt-ratio-prototype` được deploy cùng | Dùng được |
| Comment thiết kế | Có thể hiện dữ liệu local; API comment lỗi nếu không có backend | Dùng được |
| CR, audit log, version history | Không dùng được vì toàn bộ gọi API | Dùng được |
| Excel IA | Tạo/tải file phía client dùng được | Dùng được |
| SQLite state dùng chung | Không dùng được | Thay bằng database ngoài |

### 4. Asset và iframe

Các path hiện tại tồn tại trong workspace:

- `smt-ratio-prototype/smt-ratio-prototype.html`
- `prototype-source/swimlane-editor/index.html`
- `flow-source.json`
- `data/business-hub.sqlite3`

Static deployment cần giữ nguyên cấu trúc path tương đối. Không được chỉ deploy `index.html` hoặc chỉ thư mục `smt-ratio-prototype`.

### 5. Fallback hiện tại chưa đủ cho static-only

`shared/state.js` đọc fallback từ `localStorage`, nhưng khi chạy static:

- `load` có thể dùng seed/localStorage.
- `save` gọi `/api/state/*`, nhận lỗi và trả `false`.
- Các màn IA, Business Rules, Use case và CR không có lớp lưu client hoàn chỉnh thay thế.
- Người dùng có thể thấy dữ liệu nhưng thao tác sửa có thể báo lỗi hoặc mất sau reload.

### 6. Backend Supabase cũ có thể tái sử dụng một phần

- Có thể tái sử dụng project/table comment nếu còn quyền truy cập và RLS vẫn đúng.
- Không nên dùng bảng `prototype_comments` cho toàn bộ state Business Hub.
- Cần tạo bảng/API riêng cho `hub_state`, CR, audit log và versions.
- Cần kiểm tra lại RLS, vì prototype cũ gọi REST bằng publishable key từ browser.
- Nếu dùng cùng project Supabase, phải tách namespace/table và chính sách quyền khỏi prototype comments.

### 7. Migration đã thực hiện

- Tạo `shared/supabase.js` adapter dùng Supabase REST.
- `shared/state.js` ưu tiên local API, fallback sang `hub_state`.
- Design comments fallback sang `hub_design_comments`.
- CR, audit log và versions có route fallback qua adapter.
- Đã migrate 10 state keys, 54 dòng IA và 201 Business Rules.
- Vercel cache headers đã thêm trong `vercel.json`.

Giới hạn hiện tại: SQL bootstrap đang dùng demo RLS policy công khai. Phải thêm Supabase Auth và RLS theo user/workspace trước khi dùng production với dữ liệu nhạy cảm.

## Phương án triển khai

### Phương án A — Deploy demo tĩnh

Phù hợp để review giao diện.

- Đưa toàn bộ `business-hub-mockup` lên Vercel.
- Giữ dữ liệu seed trong JS/JSON.
- Chấp nhận chỉnh sửa chỉ theo browser hoặc không lưu.
- Không dùng CR, audit log, version history và đồng bộ nhiều người.

Đánh giá: làm được nhanh, nhưng không thay thế Business Hub local.

### Phương án B — Vercel Functions + database ngoài

Phù hợp để dùng thật.

- Tách các route API hiện tại thành `api/*.py` hoặc `api/*.js`.
- Di chuyển schema SQLite sang Postgres/Turso/Supabase/Neon.
- Giữ các key state hiện tại để giảm thay đổi frontend.
- Thêm biến môi trường database và kiểm tra quyền ghi.
- Thêm migration schema, validation request và xử lý lỗi.
- Cập nhật comment/CR/audit/version endpoints.

Đánh giá: cần refactor backend trước khi deploy production.

### Phương án C — Frontend Vercel, backend riêng

Phù hợp nếu đã có nơi chạy API.

- Deploy static frontend lên Vercel.
- Đặt `API_BASE_URL` cho backend.
- Cấu hình CORS, auth và cookie/token.
- Backend giữ database bền vững.

Đánh giá: ít phụ thuộc giới hạn Vercel, nhưng cần vận hành thêm backend.

## Việc bắt buộc trước khi thay prototype cũ

1. Chọn A, B hoặc C.
2. Nếu chỉ cần demo: chuẩn hóa static entry và kiểm tra mọi iframe path.
3. Nếu cần lưu chỉnh sửa: triển khai API/database trước.
4. Thêm smoke test trên URL Vercel:
   - tải IA 54 dòng;
   - tải Business Rules 201 rule;
   - mở Use case và chip BR;
   - sửa rồi reload kiểm tra dữ liệu;
   - tạo/sửa/xóa comment;
   - tạo CR và đọc audit/version;
   - mở Flow và Prototype iframe.
5. Chỉ đổi URL production sau khi các test ghi dữ liệu đạt.

## Kết luận triển khai

Không nên commit lên Vercel để thay prototype cũ ở trạng thái hiện tại nếu mục tiêu là dùng đầy đủ chức năng. Có thể deploy ngay để review giao diện. Muốn thay thế hoàn toàn cần làm Phương án B hoặc C trước.
