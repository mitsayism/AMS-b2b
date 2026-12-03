# UI component ID audit

Ngày: 2026-12-03  
Phạm vi: Business Hub shell, 7 màn hình, `smt-ratio-prototype` nhúng.  
Trạng thái: đã triển khai mapping trong `shared/component-ids.js` — audit giữ nguyên làm nguồn đối chiếu.

## Quy ước đề xuất

- Component duy nhất: dùng HTML `id="..."`.
- Component lặp: dùng `data-component-id="..."`, không dùng `id` trùng.
- ID ổn định theo nghiệp vụ; không dùng text hiển thị, `nth-of-type`, vị trí DOM hoặc số thứ tự render.
- Item có mã sẵn dùng mã nghiệp vụ: `UC-05`, `BR-01`, `CR-...`, `CASE-...`.
- Mapping được áp dụng runtime; các component lặp dùng `data-component-id`, component duy nhất dùng HTML `id`.
- Generated prototype HTML không bị rewrite hàng loạt; mapping được gắn sau render và theo dõi bằng `MutationObserver`.

## 1. Shared shell và Design comments

| Vùng hiện tại | Vấn đề | ID đề xuất | Loại |
|---|---|---|---|
| Header Business Hub | Chưa có ID | `hub-header` | `id` |
| Navigation chính | Chỉ có `.nav` và `data-view` | `hub-primary-nav` | `id` |
| Nút từng màn | Chỉ có `data-view` | `hub-nav-overview`, `hub-nav-flow`, `hub-nav-usecase`, `hub-nav-prototype`, `hub-nav-ia`, `hub-nav-business-rules`, `hub-nav-cr` | `id` |
| Thanh CR đang làm | Chưa có ID vùng | `hub-active-cr-bar` | `id` |
| Select CR đang làm | Đã có `hub-active-cr-select` | Giữ nguyên | Đã đủ |
| Nút mở Ghi chú thiết kế | Đã có `dc-toggle` | Giữ nguyên hoặc alias `design-comments-toggle` | Đã đủ |
| Panel Ghi chú thiết kế | Đã có `dc-panel` | Giữ nguyên hoặc alias `design-comments-panel` | Đã đủ |
| Danh sách comment | Đã có `dc-list` | Giữ nguyên hoặc alias `design-comments-list` | Đã đủ |
| Item comment | Chỉ có `article#dc-note-*` sinh động | `data-component-id="design-comment-{commentId}"` | Lặp |
| Nút Đến vị trí / Sửa / Resolve / Xóa | Chỉ có class/text | `data-component-id="design-comment-{commentId}-locate/edit/resolve/delete"` | Lặp |
| Form comment | Đã có `dc-form` | Giữ nguyên | Đã đủ |

## 2. Business Map (`#overview`)

| Component | ID đề xuất | Loại | Ghi chú |
|---|---|---|---|
| Tiêu đề khu vực chức năng | `overview-feature-section-title` | `id` | |
| Nhóm 4 card chức năng | `overview-feature-cards` | `id` | |
| Card Flow | `overview-card-flow` | `id` | |
| Card Use case | `overview-card-usecase` | `id` | |
| Card Prototype | `overview-card-prototype` | `id` | |
| Card IA | `overview-card-ia` | `id` | |
| Workspace tổng quan | `overview-workspace` | `id` | |
| Panel Flow overview | `overview-flow-panel` | `id` | |
| Node Tiếp nhận | `data-component-id="overview-flow-node-intake"` | Lặp/nghiệp vụ | |
| Node AI phân tích | `data-component-id="overview-flow-node-analysis"` | Lặp/nghiệp vụ | |
| Node Xem bằng chứng | `data-component-id="overview-flow-node-evidence"` | Lặp/nghiệp vụ | |
| Node Thương lượng | `data-component-id="overview-flow-node-negotiation"` | Lặp/nghiệp vụ | |
| Panel use case trong node | `overview-selected-node-usecases` | `id` | |
| Dòng UC-001/002/003 | `data-component-id="overview-uc-row-{ucId}"` | Lặp | Dùng UC ID |
| Panel Liên kết | `overview-links-panel` | `id` | |
| Dòng liên kết Prototype/IA/BR/Comments | `data-component-id="overview-link-{artefactType}"` | Lặp | |
| Panel độ đầy đủ liên kết | Đã có `hub-coverage-box` | Giữ nguyên | Đã đủ |
| Panel CR gần đây | Đã có `hub-recent-crs` | Giữ nguyên | Đã đủ |
| Ma trận traceability | `overview-traceability-matrix` | `id` | |

## 3. Flow (`#flow`)

| Component | ID đề xuất | Loại | Ghi chú |
|---|---|---|---|
| Iframe sơ đồ Flow | `flow-editor-iframe` | `id` | Hiện chỉ có `.flow-linked iframe` |
| Vùng workspace Flow | `flow-workspace` | `id` | |
| Panel liên kết nghiệp vụ | `flow-context-panel` | `id` | Hiện chỉ có `.flow-context` |
| Tiêu đề panel | `flow-context-title` | `id` | |
| Hint chưa chọn node | Đã có `flow-selected` | Giữ nguyên | Đã đủ |
| Panel liên kết đang chọn | Đã có `flow-links` | Giữ nguyên | Đã đủ |
| Danh sách Use case liên kết | Đã có `linked-usecases` | Giữ nguyên | Đã đủ |
| Danh sách màn hình liên kết | Đã có `linked-screens` | Giữ nguyên | Đã đủ |
| Chi tiết UC của Flow | Đã có `flow-uc-detail` | Giữ nguyên | Đã đủ |
| Dòng liên kết Flow | `data-component-id="flow-link-{type}-{artefactId}"` | Lặp | Không dùng text làm ID |

## 4. Use Case (`#usecase`)

| Component | ID đề xuất | Loại | Ghi chú |
|---|---|---|---|
| Shell Use Case | `usecase-shell` | `id` | |
| Ô tìm kiếm UC | `usecase-search` | `id` | Hiện chưa có ID |
| Nút thêm folder | `usecase-add-folder` | `id` | |
| Folder từng module | `data-component-id="usecase-folder-{folderId}"` | Lặp | Dùng folder ID |
| Nút mở/đóng folder | `data-component-id="usecase-folder-toggle-{folderId}"` | Lặp | |
| Nhóm UC trong folder | `data-component-id="usecase-group-{folderId}"` | Lặp | |
| UC item | `data-component-id="usecase-item-{ucId}"` | Lặp | Ví dụ `usecase-item-UC-05` |
| Nút thêm UC sau item | `data-component-id="usecase-insert-after-{ucId}"` | Lặp | |
| Detail UC | `usecase-detail` | `id` | |
| Header detail UC | `usecase-detail-header` | `id` | |
| Nút tạo CR | `usecase-create-cr` | `id` | |
| Nút sửa UC | `usecase-edit` | `id` | |
| Section Tổng quan | `usecase-section-overview` | `id` | |
| Section Đối tượng liên quan | `usecase-section-actors` | `id` | |
| Section Điều kiện | `usecase-section-conditions` | `id` | |
| Section Kịch bản | `usecase-section-scenario` | `id` | |
| Section Đảm bảo và yêu cầu | `usecase-section-requirements` | `id` | |
| Section Open issues | `usecase-section-open-issues` | `id` | |
| Section Business Rules | `usecase-section-business-rules` | `id` | |
| Rail liên kết | `usecase-related-rail` | `id` | |
| Chip Flow/Screen/Prototype/BR | `data-component-id="usecase-link-{type}-{linkId}"` | Lặp | |

## 5. Prototype workspace (`#prototype`)

| Component | ID đề xuất | Loại | Ghi chú |
|---|---|---|---|
| Iframe Prototype | `prototype-iframe` | `id` | Hiện chỉ có class |
| Panel thông tin nghiệp vụ | Đã có `prototype-context` | Giữ nguyên | |
| Section Use case liên quan | `prototype-related-usecases` | `id` | |
| Header Use case | `prototype-related-usecases-header` | `id` | |
| Nút Gắn use case | `prototype-add-usecase` | `id` | |
| Danh sách Use case | `prototype-usecase-list` | `id` | |
| Dòng UC | `data-component-id="prototype-usecase-{ucId}"` | Lặp | |
| Section Business comments | `prototype-business-comments` | `id` | |
| Nút thêm comment | `prototype-add-comment` | `id` | |
| Ô tìm comment | `prototype-comment-search` | `id` | Hiện chỉ có class |
| Item comment | `data-component-id="prototype-comment-{commentId}"` | Lặp | |
| Nút Định vị | `data-component-id="prototype-comment-{commentId}-locate"` | Lặp | |
| Nút Sửa/Xóa | `data-component-id="prototype-comment-{commentId}-edit/delete"` | Lặp | |
| Form business comment | `prototype-comment-form` | `id` | |

## 6. IA / Function catalog (`#ia`)

| Component | ID đề xuất | Loại | Ghi chú |
|---|---|---|---|
| Toolbar IA | `ia-toolbar` | `id` | Hiện chỉ có class |
| Cây/Excel switcher | `ia-view-switch` | `id` | |
| Ô tìm kiếm IA | `ia-search` | `id` | |
| Bộ lọc Module | `ia-filter-module` | `id` | |
| Bộ lọc Status | `ia-filter-status` | `id` | |
| Nút import CSV | `ia-import-csv` | `id` | |
| Nút export CSV | `ia-export-csv` | `id` | |
| Bảng IA | Đã có `ia-table-host` | Giữ nguyên | |
| Dòng function | `data-component-id="ia-function-{functionId}"` | Lặp | Dùng ID nghiệp vụ ổn định |
| Ô Level 1–4 | `data-component-id="ia-function-{functionId}-level-{n}"` | Lặp | |
| Drawer IA | Đã có `ia-side` | Giữ nguyên | |
| Header/body/actions drawer | `ia-drawer-head`, `ia-drawer-body`, `ia-drawer-actions` | `id` | |
| Nút đóng drawer | `ia-drawer-close` | `id` | |
| Nút thêm module | `ia-add-module` | `id` | |
| Nút thêm function | `data-component-id="ia-add-function-{parentId}"` | Lặp | |

## 7. Business Rules (`#business-rules`)

| Component | ID đề xuất | Loại | Ghi chú |
|---|---|---|---|
| Main Business Rules | Đã có `br-main` | Giữ nguyên | |
| Demo switcher | `br-demo-switcher` | `id` | Hiện chỉ có class |
| Toolbar | `br-toolbar` | `id` | |
| Nút thêm rule | `br-add-rule` | `id` | Có nhiều trạng thái nhưng cùng hành vi |
| Bộ lọc | `br-filters` | `id` | |
| Search rule | `br-search` | `id` | Hiện chỉ có class |
| Bảng rule | `br-table` | `id` | Có `data-br-table`, nên giữ cả hai |
| Dòng BR | `data-component-id="br-row-{brId}"` | Lặp | Ví dụ `br-row-BR-01` |
| Sidebar detail | `br-sidebar` | `id` | |
| Header/sidebar body | `br-sidebar-head`, `br-sidebar-body` | `id` | Body đã có data hook |
| Nút sửa/tạo CR/đóng | `br-detail-edit`, `br-detail-create-cr`, `br-detail-close` | `id` | |
| Form edit | `br-edit-form` | `id` | Hiện `.br-edit-shell` |
| Field edit | `data-component-id="br-edit-field-{fieldName}"` | Lặp | |
| Usage link | `data-component-id="br-usage-{type}-{artefactId}"` | Lặp | |

## 8. Change Request (`#cr`)

| Component | ID đề xuất | Loại | Ghi chú |
|---|---|---|---|
| Subtabs | `cr-tabs` | `id` | Hiện `data-cr-subtabs` |
| Tab list/audit/versions | `cr-tab-list`, `cr-tab-audit`, `cr-tab-versions` | `id` | |
| List pane | `cr-list-pane` | `id` | |
| Toolbar | `cr-toolbar` | `id` | |
| Search CR | `cr-search` | `id` | |
| Filter status/source | `cr-filter-status`, `cr-filter-source` | `id` | |
| Nút tạo CR | `cr-create` | `id` | |
| Danh sách CR | `cr-list` | `id` | Hiện `data-cr-list` |
| Dòng CR | `data-component-id="cr-row-{crCode}"` | Lặp | Dùng mã CR |
| Detail CR | `cr-detail` | `id` | Hiện `data-cr-detail` |
| Form CR | `cr-form` | `id` | |
| Nhóm artefact | `cr-artefacts` | `id` | |
| Item artefact | `data-component-id="cr-artefact-{crCode}-{index}"` | Lặp | Index chỉ dùng trong CR, không dùng làm ID nghiệp vụ |
| Dialog thêm artefact | `cr-dialog-add-artefact` | `id` | |
| Dialog snapshot/compare/create | `cr-dialog-snapshot`, `cr-dialog-compare`, `cr-dialog-create` | `id` | |

## 9. Prototype nhúng `smt-ratio-prototype`

`smt-ratio-app` và `smt-ratio-main` đã có ID. Các vùng sau hiện chủ yếu chỉ có class hoặc `aria-label`.

| Component | ID đề xuất | Loại |
|---|---|---|
| Sidebar | `smt-sidebar` | `id` |
| Primary navigation | `smt-primary-nav` | `id` |
| Search trigger/dialog | `smt-search-trigger`, `smt-search-dialog` | `id` |
| Theme menu/language menu/account | `smt-theme-menu`, `smt-language-menu`, `smt-account-menu` | `id` |
| Cases workspace | `smt-cases-workspace` | `id` |
| Cases header | `smt-cases-header` | `id` |
| Nút reload/create | `smt-cases-reload`, `smt-case-create` | `id` |
| Search cases | `smt-case-search` | `id` |
| Filter Stage/Scenario/Fault split | `smt-case-filter-stage`, `smt-case-filter-scenario`, `smt-case-filter-fault` | `id` |
| Toggle List/Grid | `smt-case-view-toggle` | `id` |
| Bảng cases | Đã có `accident-case-table` | Giữ nguyên |
| Dòng case | `data-component-id="smt-case-row-{caseId}"` | Lặp |
| Card case | `data-component-id="smt-case-card-{caseId}"` | Lặp |
| Pagination | `smt-case-pagination` | `id` |
| Detail workspace | `smt-case-detail` | `id` |
| Breadcrumb | `smt-case-breadcrumb` | `id` |
| Activity history | `smt-case-history` | `id` |
| Ask AI panel | `smt-agent-panel` | `id` |
| Video panel | `smt-video-panel` | `id` |
| Manage videos | `smt-video-manage` | `id` |
| Video stage theo camera | `data-component-id="smt-video-stage-{camera}"` | Lặp |
| Video timeline | `smt-video-timeline` | `id` |
| Video controls | `smt-video-controls` | `id` |
| Analysis workspace | `smt-analysis-workspace` | `id` |
| Analysis summary | `smt-analysis-summary` | `id` |
| Candidate charts | `smt-analysis-candidates` | `id` |
| Evidence/factors | `smt-analysis-evidence`, `smt-analysis-factors` | `id` |
| Report/result area | `smt-analysis-report` | `id` |
| Agent input/send | `smt-agent-input`, `smt-agent-send` | `id` |
| Dialog quản lý video | `smt-dialog-manage-videos` | `id` |
| Dialog re-analysis | `smt-dialog-reanalyse` | `id` |
| Dialog chọn scenario | `smt-dialog-scenario-picker` | `id` |

## 10. Các component không nên gắn ID riêng

- `span` chỉ chứa text, icon SVG, mũi tên, divider, badge trang trí.
- Các nút pagination cùng nhóm: dùng `data-page`/`aria-label`, không tạo ID theo vị trí.
- Các item filter lặp: dùng `data-value` + container ID.
- Các dòng case/UC/BR/CR lặp: dùng mã nghiệp vụ trong `data-component-id`, không dùng `id` HTML trùng.
- Các phần tử sinh ra chỉ để layout hoặc scroll không cần anchor comment.

## Ưu tiên triển khai sau khi duyệt

1. P0: Prototype nhúng — case row/card, video panel, analysis summary/candidates/evidence, các nút chính.
2. P0: Business Hub comment anchor — `prototype-iframe`, item comment, `data-component-id` cho UC/BR/CR/case.
3. P1: Business Map, Flow context, Use Case detail, IA drawer, Business Rules sidebar.
4. P2: Các heading, panel phụ, empty state, pagination và component chỉ phục vụ traceability.

Kết luận: thiếu ID không phải vì mọi element đều bắt buộc có `id`; vấn đề nằm ở các component nghiệp vụ quan trọng hiện chỉ có class/text. Nên bổ sung semantic ID theo bảng trên, ưu tiên anchor ổn định cho comment và dùng `data-component-id` cho component lặp.
