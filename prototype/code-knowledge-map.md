# Business Hub — Code Knowledge Map

Ứng dụng: `business-hub-mockup/index.html`. Danh mục chức năng: [screen-catalog.md](screen-catalog.md).

## Màn hình và mã nguồn

| Màn | HTML | CSS | JavaScript / dữ liệu | Điều hướng |
|---|---|---|---|---|
| HUB-MAP | `#overview` | `css/business-map.css` | `index.html`: `showView` | Flow, UC, Prototype, IA |
| HUB-FLOW | `#flow` | `css/flow.css`, `css/use-case.css` | `screens/flow/links.js`, `screens/flow/mappings.js`, `screens/flow/seed.js`; iframe `prototype-source/swimlane-editor/` | Mở UC hoặc prototype từ node |
| HUB-UC | `#usecase` | `css/use-case.css` | `screens/usecase/features.js`: `openUseCase`, `editUC`, `renderGroups`; `usecase-data.js` | Flow, IA, prototype |
| HUB-PROTOTYPE | `#prototype` | `css/prototype.css`, `css/use-case.css` | `screens/prototype/workspace.js`: `initPrototypeWorkspace`, `renderPrototype`; `screens/prototype/comments.js`; iframe `smt-ratio-prototype/` | Chi tiết UC, ghim business comment |
| HUB-IA | `#ia`, `#ia-table-host`, `#ia-side` | `css/ia.css`, `css/use-case.css` | `screens/ia/editor.js`: `render`, `drawer`, `pick`, `sideUC`; bảng HTML ban đầu | Chi tiết UC, Flow, prototype |
| HUB-BR | `#business-rules` | `css/business-rules.css` | `screens/business-rules.js`: danh sách, bộ lọc, sidebar, inline edit, state `business-rules` | Chip BR từ các màn khác mở sidebar |

```mermaid
flowchart LR
  MAP[HUB-MAP] --> FLOW[HUB-FLOW]
  MAP --> UC[HUB-UC]
  MAP --> P[HUB-PROTOTYPE]
  MAP --> IA[HUB-IA]
  FLOW --> UC
  FLOW --> P
  UC --> FLOW
  UC --> IA
  UC --> P
  IA --> FLOW
  IA --> P
  MAP --> BR[HUB-BR]
  BR --> UC
  BR --> FLOW
  BR --> P
```

## Phần dùng chung và thứ tự khởi tạo

- `css/common.css`: màu, kiểu chữ và điều hướng chung; CSS còn lại chia theo màn. `css/design-comments.css` dành riêng cho ghi chú thiết kế.
- `usecase-data.js` khai báo `UC_DATA`; `screens/flow/links.js` và `screens/flow/mappings.js` cung cấp liên kết node, use case và màn. Flow mẫu nạp qua `screens/flow/seed.js`.
- `screens/usecase/features.js` tải use case đã lưu, cung cấp `window.renderCompactUC` cho sidebar của Flow, IA và Prototype, sau đó gọi `window.initPrototypeWorkspace`. `screens/prototype/workspace.js` quản lý sidebar, danh sách business comment và thanh kéo; `screens/prototype/comments.js` quản lý chọn, vẽ và định vị ghim trong iframe. Các script này được nạp trước `screens/usecase/features.js`.
- `screens/ia/editor.js` dựng cây 3 cấp và hàng chức năng; popup `pick`, drawer `drawer`, liên kết, bộ lọc và độ rộng cột nằm tại đây. `window.iaRowsReady` cho phép UC tra cứu dữ liệu IA đã tải.
- `shared/design-comments.js` quản lý ghi chú thiết kế, không dùng chung dữ liệu với business comment. `screens/business-rules.js` quản lý danh mục BR và chỉ lưu nội dung rule tại state `business-rules`.

## Lưu trữ

Chạy `python3 business-hub-mockup/server.py`, mở `http://127.0.0.1:8770/`. `server.py` lưu SQLite tại `data/business-hub.sqlite3`. `shared/state.js` (`hubStore`) lưu các state `usecases`, `folders`, `ia`, `business-comments`, `business-rules`, `flow-links`; localStorage dự phòng. Ghi chú thiết kế dùng API `/api/comments`, có trường `resolved`. Không xóa dữ liệu khi chỉnh giao diện.

Business comment mới có `anchor` gắn với component hoặc tọa độ tỷ lệ của vùng chọn bên trong iframe; comment cũ có thể chưa có anchor hoặc chỉ có một điểm. Ghim được vẽ lại khi khung thay đổi hoặc cuộn. Anchor dựa trên cấu trúc DOM nên có thể không còn khớp sau khi thay đổi lớn prototype.

## Giới hạn

- Danh sách UC liên quan trong sidebar prototype là dữ liệu mẫu; comment chưa được lọc theo từng màn prototype.
- Danh sách UC gốc trích tĩnh trong `usecase-data.js`; không tự đồng bộ tài liệu nguồn.
- Ghi chú thiết kế không chọn trực tiếp component bên trong iframe flow.
- Các liên kết node chỉnh tay được lưu riêng, không nằm trong JSON xuất từ trình vẽ.

Prototype nhúng `smt-ratio-prototype/` đồng bộ GitHub tại commit `c12fac7`; thay đổi DOM của prototype có thể làm anchor business comment cũ cần gắn lại.
- Chiều cao vùng Flow, UC và Prototype trên desktop dựa theo viewport trong CSS theo màn; panel và iframe cùng chiều cao.
- Ảnh thumbnail trong danh sách vụ việc được chọn trực tiếp; anchor lưu `caseId` và class ảnh để tìm lại theo vụ việc. Comment mới có ID riêng, tên có thể chỉnh sửa.
- Khi chọn business comment, ưu tiên ảnh/video, control gần nhất rồi phần tử nội dung; phần tử có ID sử dụng ID để tìm lại. Vùng có `pointer-events: none` hoặc phần trong iframe lồng có thể cần chọn vùng bao.
- Ghim business comment cập nhật khi component đổi kích thước hoặc trạng thái hiển thị; vùng đánh dấu được giới hạn trong các khung cuộn chứa nó.
- Chế độ chọn comment chỉ chặn click phát sinh từ thao tác chọn; vùng kéo không bị xóa khi ghim vẽ lại. Vùng bị che được cắt theo từng chiều cuộn.
- Chọn comment được hủy khi đổi màn, tải lại iframe hoặc nhấn Esc; viền hover ẩn khi chuột rời khung hoặc khi cuộn.
- `screens/prototype/workspace.js` hiển thị form tên và nội dung sau khi chọn vị trí; dùng cùng form để sửa, lưu, hủy hoặc xóa comment.
- Bốn comment cũ đã xác minh được nhập một lần khi mở Business Hub qua server: `screens/prototype/workspace.js` đọc state hiện có trước khi nối theo `sourceId`; `business-comments-migration` lưu dấu đã nhập. `screens/prototype/comments.js` hỗ trợ anchor selector cho các vị trí ổn định. Danh sách đối chiếu: `business-comment-migration-audit.md`; bản nguồn lưu tại `data/business-comments-legacy-source.json`.

- Khung ghim business comment hỗ trợ bấm ngoài để đóng, sửa trực tiếp và xóa; `screens/prototype/comments.js` dựng khung, `screens/prototype/workspace.js` lưu thay đổi.
- Migrate comment nghiệp vụ: 40 comment nguồn cũ đã nhập vào state `business-comments`; các mục giữ để rà/bỏ migrate vẫn nằm trong `business-comment-migration-audit.md`, không tự gắn khi chưa có nội dung đủ rõ.
- Business pin outline mặc định ẩn; `screens/prototype/comments.js` chỉ bật đường bao khi hover vào ghim, tắt khi rời ghim.
- Ghim business comment dùng `display:none/block` cho đường bao để tránh CSS trong prototype làm lộ đường bao trước hover.

- Flow editor toolbar: appended CSS in `prototype-source/swimlane-editor/assets/index-DE8FuyQO.css` stacks command actions vertically above the node palette.
- Local server `server.py` sends `Cache-Control: no-store` and `Pragma: no-cache` for HTML/CSS/JS/JSON/assets, preventing stale prototype tabs after edits.

- Flow iframe receives the single shared asset version `2026-11-27-refactor3` from `screens/flow/seed.js`/`shared/assets.js`; no per-fix query versions remain.
- `shared/state.js` exposes `hubStore.status`, reads server state with `cache: no-store`, writes backend before local cache, and falls back to localStorage only when offline. `server.py` exposes `/api/health`.
- Navigation is now in `shared/navigation.js`; `index.html` retains view IDs and loads it with `defer`. `showView(id)` remains the public navigation API.
- `screens/ia/editor.js` is formatted into readable function blocks without changing its row schema or public `window.iaRowsReady`; IA smoke tests cover drawer open/close and search.
- Refactor checkpoint 2026-11-27: baseline `data/baseline-20261127.json`; state health `/api/health`; navigation extracted; orchestration JS formatted; IA/Flow/browser smoke tests passing.
- Cleanup 2026-11-27: removed unreferenced legacy `flow-editor/` from the app tree; active Flow editor remains `prototype-source/swimlane-editor/`. Reversible backup: `/tmp/business-hub-flow-editor-legacy-20261127`.

- Prototype comment list now correctly limits Business comments to 8 cards and adds its own `Xem thêm N comment` / `Thu gọn`; Use case preview remains `Xem thêm N use case`.

- Flow toolbar final position: `left:240px` inside the canvas, preventing overlap with the tree sidebar; inline post-load guard mirrors the CSS.

- Flow toolbar layout verified: toolbar and node palette share x=240; flow-name pill is horizontal at x=240/y=14; toolbar is vertical below it.

- Flow final layout: title pill horizontal at top; command toolbar horizontal below; node palette remains vertical at canvas left.

- Flow corrected again: vertical toolbar above vertical node palette, both share canvas x-axis; title remains horizontal at top.

- Flow selector fix: title selector narrowed to `rounded-full`; toolbar selector narrowed to `rounded-xl`; toolbar/palette measured on shared x=254.

- Flow toolbar and node palette now support pointer dragging within the iframe canvas; button clicks remain interactive.
- Prototype business pins are 20px and collision-shifted by 24px to avoid overlap. Flow toolbar and node palette use draggable pointer handlers; controls remain clickable.
- Prototype business pin badges are 18px circles with 10px centered numerals, zero padding, and explicit line-height/grid alignment so comment numbers stay centered.
- Flow alignment now re-syncs toolbar/title to the node palette after sidebar/layout mutations, preventing post-load x-offset drift.

- Flow containing-block fix: title/toolbar/palette now use the same absolute canvas coordinate system; fixed viewport offsets removed.

- Flow hooks are applied after React DOM render via MutationObserver; CSS uses only `data-hub-role` hooks.

- CSS cleanup: IA now has one curated layout sheet; Prototype business-comment sizing has one final rule block; Flow CSS uses stable data hooks only.
- Flow control positions persist in `localStorage` key `business-hub-flow-controls-v1`; React render is observed continuously until stable controls exist, then drag/reload smoke-tested.
- Flow toolbar interaction fix: drag listeners ignore button/input targets so toolbar actions remain clickable; the presentation button is icon-only with `aria-label="Trình chiếu sơ đồ"`. Flow asset version is `2026-11-27-refactor3`.
- SMT Ratio workflow refactor checkpoint: static config moved to `smt-ratio-prototype/smt-ratio-config.js`; `smt-ratio-workflows.js` imports `STAGE_META`, `ACTIVITY_CATEGORY_BADGES`, `POLICY_DIRECTORY`, and `SIMILAR_RESOLVED_CASES`. Runtime behavior unchanged.
- Refactor checkpoint 2026-11-27 (phase 1/2 continued): extracted SMT inline SVG icon constants to `smt-ratio-prototype/smt-ratio-icons.js`; `smt-ratio-workflows.js` keeps behavior and imports the shared icon module.
- CSS cleanup: consolidated `css/use-case.css`, `css/prototype.css`, and `css/design-comments.css` into one ordered rule set per screen/feature. Duplicate late overrides removed; selectors and public class names preserved. Use Case edit/read/compact modes, prototype business-comment CRUD, and design-comment picker/panel remain covered.
- CSS cleanup phase 2: consolidated `css/flow.css` into one layout sheet; Flow linked panel, resizer, picker, responsive rules, and compact UC detail keep the existing selectors.

- Business Rules screen added: `screens/business-rules.js` owns the `business-rules` state, table filters, inline sidebar editing, status warning, duplicate, empty/retired demos, and BR chip opening. `css/business-rules.css` owns the screen layout.
- Negotiation comment convention 2026-12-02: business comments for status/factor cards now describe one UI axis only—signed `%p` mapped to customer fault; source KNIA A/B values remain unchanged. Backup: `/tmp/business-hub.sqlite3.before-comment-followup-20261202.backup`.
- Business Rules visual revision: title/add action, search/filter row, six-column rule table, dot-based statuses, sidebar action menu, usage cards, empty state, and retired warning now follow the approved reference screens.
- Design-comment follow-up 2026-12-02: Business Rule usage references render as text-only chips without arrow icons; IA drawer actions include aligned Save/Delete/Cancel controls, Delete confirms before removal, and drawer height matches the adjacent IA panel. Resolved design comment `mx2zsxsv5dxl` removed from the API store.
- Business Rules demo states are reachable with `/?br=empty` and `/?br=retired`; default URL shows the populated list.

- Use case Business Rules integration: `screens/usecase/features.js` stores only `businessRuleIds`, renders status-aware chips and edit picker, and opens the shared BR sidebar through `window.businessRulesApi`; `css/use-case.css` contains chip/dropdown/floating-sidebar layout.
- UC-05 rule decision 2026-12-03: all chart candidates remain visible and selectable; candidate evidence is preliminary, detailed evidence is created after chart selection. AI timeout/error returns to `Queued`, while low-confidence analysis may move to `Needs input` without locking candidates.
- Ratio calculation rules 2026-12-02: added `BR-13`–`BR-16` for customer-axis point conversion, `or_group` maximum selection, common-factor non-stacking, and `0–100` clamping. Linked to `UC-14`, `UC-38`, and `UC-42`; persisted in `business-rules` and `usecases` state. Backup: `/tmp/business-hub.sqlite3.before-br-link-20261202.backup`.
- Business Rule completeness audit 2026-12-02: `docs/business-rule-completeness-audit-2026-12-02.md` lists existing coverage, 19 candidate gaps, and unresolved policy questions. No new BR IDs created pending confirmation.
- Central AMS B2B Business Rule catalog 2026-12-02: `/Users/lethihuong/Documents/AMS/docs/business-rule/AMS_B2B_business_rules_catalog.md` consolidates current BRs, proposed gaps, ratio calculation rules, traceability, and open policy questions. It does not mutate the app catalog.
- UC-05 references the central catalog IDs only; obsolete mock IDs `BR-02` and `BR-04` are migrated out of saved overrides. Missing IDs still render red chips and the shared sidebar offers removal guidance. `Esc`/close restores the UC layout; `/?br=empty` and `/?br=retired` remain BR catalog demos.
- On load, legacy free-text `Business rules` fields migrate once to `businessRuleIds` and are removed from the saved UC body; rule content remains only in `business-rules`.
- IA content revision 2026-11-30: rebuilt the project IA at user-goal function granularity (28 rows). Removed overly small field/button functions, added video intake summary, context addition/re-analysis, manual scenario selection, video evidence comparison, ratio confirmation, and processing history. UC/Screen/Flow links intentionally blank for later traceability pass.
- IA revision follow-up: expanded to 31 rows with scenario comparison, single/4-camera video viewing, manual evidence, manual ratio factors with Pending/Agreed/Excluded states, and richer descriptions. IA toolbar now supports Excel-compatible CSV export/import with UTF-8 BOM and replace confirmation; links remain blank until traceability mapping.
- IA final scope update: added AI Chat/video upload/language, case overview and close/reopen, activity log, missing-video continuation, reasoning/condition/source references, keyframe management, evidence re-analysis, resolved-case reference, report versions/history/PDF, quality tracking, and 51 total function rows. Added `Cây / Excel` view switcher; Module and Status filters now open from header icons beside `Chức năng` and `Trạng thái`.
- IA hierarchy controls: tree headers now support adding Sub module, Nhóm chức năng, and Chức năng; toolbar supports adding Module. Excel view uses merged row spans for Module/Sub module/Nhóm chức năng with per-module colors and inline add-function controls.
- Excel hierarchy controls: merged Module cells expose `+ Sub module`, merged Sub module cells expose `+ Nhóm chức năng`, and merged Nhóm chức năng cells expose `+ Chức năng`; all use the same persisted row/drawer flow as the tree view.
- IA layout fix: the hidden drawer no longer reserves a 390px grid column; the tree/Excel canvas expands to full width until a row is selected.
- IA interaction cleanup: add controls are transparent and hover-only; toolbar/header stay single-line; missing-link filter is now a compact icon toggle; Excel submodule row shading is stable per module/submodule instead of alternating unpredictably.
- IA color scope correction: Sub module-derived row shading applies only to Excel view from the `Chức năng` column onward; tree view keeps its neutral hierarchy styling.
- Shared UI phase 1: added one `shared/ui.js` primitive module (`el`, `button`, `escapeHtml`, `chip`) and switched IA/Use case DOM helpers to it. No one-file-per-component split; screen data/layout remain local.
- Shared UI phase 2: Prototype workspace now uses the same shared `el`/`button` primitives; iframe comment rendering remains isolated because it operates inside the embedded prototype document.
- Shared UI phase 3: Business Rules now uses shared `escapeHtml` and `chip` primitives; rule-specific classes remain screen-owned.
- Shared drawer shell: `css/common.css` now owns `.hub-drawer`, header/body/actions layout; IA `#ia-side` uses a fixed shell with `.hub-drawer__body` as the only scrolling region, while Business Rules `.br-sidebar` uses the same shell and keeps its header/actions sticky.
- Comment follow-up: IA toolbar now places the Cây/Excel switcher above search/file actions and uses icon-only CSV import/export controls; prototype context sections have fixed headers with independent use-case/comment scroll regions, round add buttons, and business-comment edit/delete actions without the CR button; Business Rule usage links render as chips and route to the selected UC/Flow/Prototype; Use case back returns to the previous view.
- Prototype section alignment: related Use case and Business comments now share header spacing and row rhythm; the Use case section sizes to its content instead of reserving a fixed 42% panel, so Business comments starts immediately below without a blank gap.
- Flow audit 2026-11-30: documented 13 existing diagrams, originally 36/44 mapped Use cases. After the 2026-12-03 sync, the active catalog has 36/39 mapped Use cases; three remain explicitly unmapped. See `docs-flow-audit-report-2026-11-30.md` and `docs/flow-usecase-sync-2026-12-03.md`.
- Flow audit decisions: “Thương lượng tỷ lệ lỗi” is after scenario/evidence selection, “Chốt tỷ lệ tăng giảm” and “Thương lượng tỷ lệ lỗi” are one flow, and “Điều tra, thu thập chứng cứ Bảo hiểm A và B” remains AS-IS context without forced UC/IA mapping.
- IA traceability update 2026-12-02: linked the current 48-row IA catalog to the active Use Cases, existing Flow nodes, and available screens; removed retired rows for missing-video confirmation, standalone chart-source lookup, resolved-case reference, keyframe management, and separate submission confirmation. Added Reviewer/TFT rows for AI rule management and AI-vs-final comparison; those remain without Flow/Screen links until a dedicated Reviewer flow exists.
- IA Flow link correction 2026-12-02: IA stores and displays containing Flow IDs/names (`Quy trình sử dụng AMS`, etc.), while node-level Use Case links remain in the Flow workspace. This prevents IA chips from exposing internal node IDs.
- Visual system adaptation 2026-12-02: `css/design-system-adaptation.css` applies SMT-Ratio-B2B-Design geometry to Business Hub controls, spacing, typography, cards, tables, and drawers while preserving Business Hub color tokens and behavior.
- Detail/edit visual alignment 2026-12-02: Use Case edit mode now shares the detail card structure with view mode; Prototype context uses compact related-UC/comment cards with search and actions; IA header/filter controls match the approved reference while the IA table remains unchanged.
- Flow parser/layout fix 2026-12-01: paste-code parser joins continuation lines into the preceding directive, optional shortcut edges with an existing alternate route are dropped, edge labels retry placement until clear of nodes/group labels, and the renderer recalculates labels from the current edge route instead of stale persisted `labelPosition`. Asset version bumped to `2026-12-01-flow-label1`.
- Layout stabilization 2026-12-02: shared text tokens live in `css/common.css`; Business Rules workspace/table/drawer, Flow context, Prototype iframe/context, Use Case stacked mode, IA toolbar/table, Business Map cards, and CR spacing now have explicit responsive scroll ownership. Asset query versions use `2026-12-02-layout1`.
- Design comments review 2026-12-03: the list now shows comment content instead of the grey screen label; `Đến vị trí` opens the target screen, scrolls to the saved anchor, and briefly focuses its pin. New pin titles use semantic component type/accessible metadata rather than descendant text. Pick-mode hover outlines the resolved component host, not only its text node. Asset version: `2026-12-03-comments2`.
- Component ID mapping 2026-12-03: `shared/component-ids.js` adds stable semantic IDs to unique Business Hub/prototype regions and `data-component-id` to repeated UC/IA/BR/CR/case/comment items. It observes dynamic renders and the same-origin SMT Ratio iframe without changing business state, API, or generated prototype markup. Audit source: `docs/ui-component-id-audit-2026-12-03.md`.
- Design picker fix 2026-12-03: `shared/design-comments.js` now treats `data-component-id` as a component boundary, saves stable `elementId`/`componentId` anchors, and runs a same-origin iframe picker for Prototype. `css/business-rules.css` re-enables the hover outline while picking; asset version `2026-12-03-comments3`. Regression coverage: `tests/design-comments-smoke.js` covers semantic Business Rule rows and Prototype iframe sidebar selection.
- Business Rule reverse update 2026-12-03: linked the central AMS B2B catalog to 30 concrete Use cases in `usecase-data.js`; updated UC-05 candidate behavior, UC-14 confirmation popup, UC-22 email/password-only login, UC-41/42 step-isolated reasoning, UC-46 editable case fields and rerun policy, and UC-47 read-only reasoning. Placeholder report/notification/admin UCs remain pending by decision.
- AI Chat action traceability 2026-12-04: UC-23 now separates text-only answers from confirmed action intents. Confirmed actions reuse UC-07, UC-09, UC-14, UC-37, UC-38 and UC-42. Added BR-227–BR-231 for intent classification, confirmation-before-persist, automatic-analysis boundaries, stale/error recovery and chart downstream review. Added the `AI Chat: trả lời hoặc thực hiện thao tác` Flow branch and mappings.
- Flow ↔ Use Case sync 2026-12-03: linked UC-19 (analysis quality tracking) and UC-21 (analysis result comparison) to the existing AI-analysis node; kept UC-20 (AI rule management), UC-22 (account access), and UC-33 (language setting) explicitly unmapped because no matching Flow node exists. Audit: `docs/flow-usecase-sync-2026-12-03.md`.
- Legacy Flow mapping cleanup 2026-12-03: runtime ignores and removes persisted links for node IDs absent from `FLOW_NODE_NAMES`; Flow nodes and source data remain unchanged.
- IA progress merge 2026-12-03: Excel view supports drag-selecting contiguous progress cells, `Gộp ô`, and `Tách ô`; merge metadata persists in `ia-progress-merges`. Only status/progress/owner/blocker columns are mergeable; function/description/link columns remain unmerged.
- IA/Flow reverse update 2026-12-03: IA now states required accident time/location, per-source video limits, AI summary review/edit/confirm, and candidate comparison. Flow source and existing-workspace migration align create-case inputs, AI summary, candidate comparison, step-2-only rerun, and ratio confirmation popup before Export. Prototype intentionally skipped by decision.
- IA audit/update 2026-12-03: IA canonical data now has 54 function rows. Added evidence edit/delete/restore, factor edit/delete, list refresh, and step-specific rerun wording; merged keyframe into evidence, reasoning with application conditions, video comparison, and initial summary submission. Synced IA state and exported `AMS_B2B_IA_updated_2026-12-03.xlsx`.

- AI Chat additive state migration: `screens/usecase/features.js` updates saved UC-23/entry points, `screens/business-rules.js` appends BR-227–231 to saved catalog, `screens/ia/editor.js` links the saved AI Chat row, and `screens/flow/seed.js` inserts the new flow into IndexedDB. `business-rules-data.js` exports the canonical catalog to `window.BUSINESS_RULES_DATA` before the screen loads.

- AI Chat action UC draft: `docs/ai-chat-action-use-cases-draft.md` defines UC-50–55 by business object; UC-23 remains text-only until the draft is approved.
