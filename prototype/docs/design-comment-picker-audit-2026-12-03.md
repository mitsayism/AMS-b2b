# Audit hover/chọn component — Design Comments

Ngày: 2026-12-03  
Phạm vi: picker `Ghi chú thiết kế`, Business Hub shell, các màn động và iframe `smt-ratio-prototype`.

## Kết luận

Hiện tượng không hiện viền hoặc không chọn được không phải do thiếu ID đơn lẻ. Có hai nguyên nhân chính:

1. Picker Ghi chú thiết kế của Business Hub không nhận pointer event bên trong iframe prototype.
2. Resolver của picker chưa dùng `data-component-id` làm biên component.

## Bằng chứng kiểm tra

| Khu vực | Kết quả | Bằng chứng kỹ thuật | Mức độ |
|---|---|---|---|
| Business Map — card | Hoạt động | Hover text trong `article.card` khoanh đúng toàn card | Đạt |
| Nút điều hướng | Hoạt động | Smoke test chọn được `button[data-view="usecase"]` | Đạt |
| IA/UC/BR/CR component có `data-component-id` | Không ổn định | `shared/design-comments.js` chỉ nhận `[data-component]`, không nhận `[data-component-id]`; resolver có thể rơi về `div/span` hoặc ancestor theo class | Cao |
| Prototype iframe — Design Comments | Không hoạt động | CSS `.dc-picking iframe { pointer-events: none; }`; khi picker bật, iframe có `pointer-events: none`, event rơi vào `.prototype-screen` bên ngoài | Cao |
| Prototype iframe — Business Comment picker | Có cơ chế riêng | `screens/prototype/comments.js` gắn listener trực tiếp vào `contentDocument`; không dùng chung picker Design Comments | Trung bình |
| Component động sau render | Có rủi ro | `data-component-id` được gắn runtime bởi `shared/component-ids.js`; picker không kiểm tra semantic ID khi resolve | Trung bình |
| Ghim đã tạo sau rerender | Có rủi ro mất anchor | Anchor hiện lưu `nth-of-type` trong `pathFor()`; thứ tự DOM thay đổi có thể làm path trỏ sai hoặc không tìm thấy | Cao |

## Luồng lỗi hiện tại

### 1. Iframe prototype

`Ghi chú thiết kế → + Thêm ghi chú → hover iframe`:

- CSS tắt pointer event trên iframe.
- `document.elementFromPoint()` của parent chỉ thấy `.prototype-screen`.
- Viền hiển thị ở wrapper ngoài hoặc không có vùng mong muốn.
- Không thể chọn đúng button, panel, timeline, case row bên trong prototype.

### 2. Component có ID mới

`shared/component-ids.js` tạo:

```html
data-component-id="br-row-BR-01"
```

Nhưng resolver hiện dùng:

```js
[data-component],[data-ux],[data-testid],button,...
```

`[data-component-id]` bị bỏ qua. Vì vậy ID đã gắn chưa được dùng để xác định biên hover/anchor.

### 3. Anchor sau rerender

Picker lưu đường dẫn dạng:

```text
div:nth-of-type(...) > span:nth-of-type(...)
```

Khi filter, đổi view, mở drawer hoặc render lại danh sách, đường dẫn có thể thay đổi. Ghim cũ vẫn tồn tại nhưng `anchorElement()` không tìm được target hoặc khoanh nhầm phần tử.

## Phạm vi component có nguy cơ

- IA function rows.
- Use Case folder, item, detail section.
- Business Rule rows/sidebar fields.
- CR rows/detail.
- Prototype case rows/cards, timeline, analysis panels.
- Các component được render lại sau filter, search, đổi tab hoặc mở case.
- Toàn bộ component trong iframe khi dùng picker Design Comments.

## Kiểm tra đã chạy

- `node tests/design-comments-smoke.js`: PASS cho card Business Map và navigation button.
- `node tests/component-ids-smoke.js`: PASS cho việc gắn ID.
- Kiểm tra runtime iframe: iframe có `pointer-events: none` khi picker Design Comments bật.
- Kiểm tra duplicate HTML ID: chưa phát hiện ID trùng.

## Đề xuất xử lý sau khi duyệt

1. Tách rõ hai cơ chế: Design Comments ngoài Business Hub và Business Comments trong iframe.
2. Nếu Design Comments phải chọn được iframe, truyền picker vào iframe same-origin thay vì tắt pointer event.
3. Thêm `[data-component-id]` vào resolver và ưu tiên ID semantic trước ancestor theo class.
4. Lưu anchor bằng `elementId`/`data-component-id`; chỉ fallback về `nth-of-type` cho phần tử không có định danh ổn định.
5. Bổ sung smoke test cho IA row, BR row, CR row, component động và iframe.

**Trạng thái:** đã xử lý các nguyên nhân P0/P1 trong `shared/design-comments.js`, `css/business-rules.css`, `index.html`; tiếp tục theo dõi các component chưa có semantic ID.
