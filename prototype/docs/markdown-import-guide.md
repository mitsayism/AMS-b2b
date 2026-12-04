# Hướng dẫn chuẩn bị file Markdown để import vào Business Hub

Tài liệu này hướng dẫn cách chuyển nội dung IA, Use Case và Business Rule hiện tại thành file `.md` mà Business Hub có thể kiểm tra và nhập trực tiếp.

## 1. Quy tắc chung

- Mỗi file chỉ chứa **một loại dữ liệu**: IA, Use Case hoặc Business Rule.
- Lưu file với đuôi `.md` và encoding UTF-8.
- ID là khóa dùng để xác định bản ghi. Không đổi ID chỉ để sửa tên hoặc nội dung.
- ID đã tồn tại sẽ được cập nhật khi chọn `Cập nhật theo ID`.
- ID mới sẽ tạo bản ghi mới.
- Bản ghi không xuất hiện trong file vẫn được giữ nguyên; import không tự xóa dữ liệu.
- Các ID được liên kết nhưng chưa tồn tại sẽ tạo cảnh báo, không tự tạo dữ liệu thay thế.
- Không chèn bảng HTML, script hoặc mã chạy vào file. Nội dung HTML chỉ được xem là text.
- Trước khi lưu, luôn đọc màn preview: `Thêm mới`, `Cập nhật`, `Không đổi`, `Cảnh báo`, `Lỗi chặn`.

## 2. Import IA

### 2.1 Format bắt buộc

IA phải là một Markdown table có đúng các cột sau:

```markdown
| Function ID | Level 1 | Level 2 | Level 3 | Level 4 | Description | Use Cases | Screens | Flows | Flow Nodes | Business Rules | Status | Overall Mode | Overall Override (%) | FE (%) | BE (%) | QA (%) | Owner | FE Owner | BE Owner | QA Owner | Progress Note | Blocker | Note | Updated At |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| IA-ACC-001 | Tài khoản | Xác thực | Đăng nhập | Đăng nhập bằng email | Người dùng đăng nhập bằng email và mật khẩu. | UC-01 | SCR-LOGIN | F-01 | node-login | BR-001 | Đang làm | Auto | | 80 | 60 | 0 | BA | FE-01 | BE-01 | QA-01 | Đã hoàn thiện API | Chưa có test QA | | 04/12/2026 |
```

### 2.2 Ý nghĩa các cột

| Cột | Bắt buộc | Cách nhập |
| --- | --- | --- |
| `Function ID` | Có | ID duy nhất, ổn định, bắt đầu bằng `IA-`, ví dụ `IA-ACC-001`. |
| `Level 1` | Có | Module lớn nhất. |
| `Level 2` | Có | Nhóm chức năng trong module. |
| `Level 3` | Có | Nhóm chức năng nhỏ hơn. |
| `Level 4` | Có | Chức năng cụ thể mà người dùng hoặc hệ thống thực hiện. |
| `Description` | Có | Mô tả ngắn mục đích nghiệp vụ của chức năng. |
| `Use Cases` | Không | Một hoặc nhiều UC ID, ngăn cách bằng dấu `;`. |
| `Screens` | Không | Một hoặc nhiều Screen ID, ngăn cách bằng dấu `;`. |
| `Flows` | Không | Một hoặc nhiều Flow ID, ngăn cách bằng dấu `;`. |
| `Flow Nodes` | Không | Một hoặc nhiều node ID trong Flow, ngăn cách bằng dấu `;`. |
| `Business Rules` | Không | Một hoặc nhiều BR ID, ngăn cách bằng dấu `;`. |
| `Status` | Không | Nếu bỏ trống, hệ thống dùng `Chưa làm`. |
| `Overall Mode`, `Overall Override (%)` | Không | Cách tính tiến độ tổng và giá trị BA điều chỉnh thủ công. |
| `FE (%)`, `BE (%)`, `QA (%)` | Không | Tiến độ theo vai trò, dùng số 0–100. |
| `Owner`, `FE Owner`, `BE Owner`, `QA Owner` | Không | Người phụ trách chung và theo vai trò. |
| `Progress Note`, `Blocker`, `Updated At` | Không | Ghi chú tiến độ, vấn đề đang chặn và ngày cập nhật. |
| `Note` | Không | Ghi chú, TBD, blocker hoặc thông tin cần xác minh. |

### 2.3 Ví dụ nhiều liên kết

```markdown
| IA-AI-005 | AI Chat | Chỉnh sửa kết quả | Evidence | Cập nhật evidence | Người dùng yêu cầu AI cập nhật evidence và xác nhận trước khi lưu. | UC-35; UC-36 | SCR-AI-CHAT; SCR-RESULT | F-08 | Đang làm | Cần xác minh quyền sửa |
```

### 2.4 Lưu ý khi chuyển IA hiện tại

- Nếu file cũ đang gộp ô như Excel, phải lặp lại đầy đủ Level 1–4 trên mỗi dòng Markdown.
- Không để trống `Function ID`. Dòng thiếu ID sẽ bị chặn.
- Không dùng tên chức năng làm ID vì tên có thể thay đổi.
- Dấu `|` trong nội dung phải viết thành `\|` để không làm vỡ bảng.
- Progress hiện tại được giữ theo `Function ID`; đổi ID sẽ khiến hệ thống coi đó là chức năng mới.
- Cột liên kết hoặc tiến độ không xuất hiện trong file sẽ được giữ nguyên. Ô trống chỉ xóa giá trị khi cột đó có trong file.

## 3. Import Use Case

### 3.1 Format một Use Case

Mỗi Use Case bắt đầu bằng heading cấp 2:

```markdown
## UC-35 · Cập nhật evidence bằng AI Chat

- **Mục tiêu:** Cho phép người dùng yêu cầu AI bổ sung hoặc sửa evidence trong kết quả phân tích.
- **Primary actor:** Reviewer
- **Secondary actor:** AI service
- **Stakeholders & lợi ích:** Reviewer cần kiểm soát thay đổi trước khi lưu.
- **Phạm vi:** AMS Business Hub
- **Mức:** User goal
- **Precondition:** Hồ sơ đã có kết quả phân tích và người dùng có quyền chỉnh sửa.
- **Trigger:** Người dùng gửi yêu cầu cập nhật evidence trong AI Chat.
- **Đảm bảo tối thiểu:** Dữ liệu hiện tại không bị thay đổi khi yêu cầu thất bại hoặc bị hủy.
- **Đảm bảo khi thành công:** Evidence được cập nhật sau khi người dùng xác nhận.
- **Main flow:**
  1. Người dùng mô tả evidence cần thêm hoặc sửa.
  2. AI xác định nội dung và bản ghi bị ảnh hưởng.
  3. Hệ thống hiển thị bản xem trước.
  4. Người dùng xác nhận.
  5. Hệ thống lưu thay đổi và ghi lịch sử.
- **Alternative flow:** Người dùng chỉnh lại yêu cầu trước khi xác nhận.
- **Exception flow:** Nếu evidence không tồn tại, hệ thống báo lỗi và không lưu.
- **Postcondition:** Kết quả hiển thị evidence mới nhất đã được xác nhận.
- **Business rules:** BR-227; BR-228
- **NFR:** Phản hồi trạng thái xử lý rõ ràng; không lưu một phần.
- **Open issues:** Quyền xóa evidence cần PO xác nhận.
- **Traceability:** IA-AI-005; F-08; SCR-AI-CHAT
- **Folder:** AI Chat
- **IA:** IA-AI-005
- **Flows:** F-08
- **Flow nodes:** node-ai-chat-apply
- **Screens:** SCR-AI-CHAT; SCR-RESULT
- **Related use cases:** UC-36
- **CR:** CR-012
```

Có thể đặt nhiều Use Case liên tiếp trong cùng một file, miễn là tất cả đều dùng heading `## UC-...`.

### 3.2 Quy tắc viết

- Heading phải có dạng `## UC-XX · Tên use case`.
- `UC-XX` phải duy nhất trong file.
- Tên trường phải nằm trong `**...:**` như template.
- Nội dung nhiều dòng phải nằm ngay dưới trường tương ứng.
- Các bước Main flow nên đánh số `1.`, `2.`, `3.`.
- `Business rules` chỉ nhập các mã BR và phân cách bằng `;`.
- Không viết toàn bộ Use Case trong table vì nội dung flow nhiều dòng dễ bị đọc sai.

### 3.3 Các trường được hỗ trợ

```text
Mục tiêu
Primary actor
Secondary actor
Stakeholders & lợi ích
Phạm vi
Mức
Precondition
Trigger
Đảm bảo tối thiểu
Đảm bảo khi thành công
Main flow
Alternative flow
Exception flow
Postcondition
Business rules
NFR
Open issues
Traceability
Folder
IA
Flows
Flow nodes
Screens
Related use cases
CR
```

Hệ thống cảnh báo nếu thiếu `Mục tiêu` hoặc `Main flow`, nhưng vẫn cho phép BA xem xét trước khi import.

## 4. Import Business Rule

### 4.1 Format một Business Rule

```markdown
## BR-227 · AI chỉ lưu thay đổi sau khi người dùng xác nhận

- **Description:** Khi AI Chat đề xuất thay đổi evidence, chart hoặc tỷ lệ, hệ thống chỉ được lưu sau khi người dùng xác nhận bản xem trước.
- **Type:** Validation
- **Status:** approved
- **Owner:** BA
- **Execution level:** Application
- **Valid example:** Người dùng xem nội dung cũ và mới rồi bấm Xác nhận.
- **Invalid example:** AI tự thay đổi evidence ngay sau khi nhận câu lệnh.
- **Exceptions:** Không có.
- **Related rules:** BR-228
- **Use cases:** UC-35; UC-36
- **Flows:** F-08
- **Screens:** SCR-AI-CHAT; SCR-RESULT
- **Flow nodes:** node-ai-chat-confirm; node-ai-chat-apply
- **IA:** IA-AI-005
- **Source:** Chính sách nghiệp vụ đã duyệt
- **Reason:** Bảo đảm người dùng kiểm soát thay đổi do AI đề xuất
- **Approved by:** Product Owner
- **Effective date:** 2026-12-04
- **Retirement reason:**
```

### 4.2 Trường bắt buộc

| Trường | Cách nhập |
| --- | --- |
| Heading | `## BR-XXX · Tên rule`. |
| `Description` | Một quy tắc có thể kiểm tra được, không chỉ mô tả UI. |
| `Type` | Loại rule đang dùng trong Business Hub, ví dụ `Validation`, `Calculation`, `Permission`, `Automation`. |
| `Status` | Chỉ dùng `draft`, `approved`, `retired` hoặc tiếng Việt tương ứng `Nháp`, `Đã duyệt`, `Hết hiệu lực`. |
| `Owner` | Người/nhóm chịu trách nhiệm, ví dụ `BA`, `Product`, `System`. |
| `Execution level` | Nơi rule được thực thi, ví dụ `Application`, `Domain`, `Process`. |

### 4.3 Trường tùy chọn

- `Valid example`: ví dụ thỏa rule.
- `Invalid example`: ví dụ vi phạm rule.
- `Exceptions`: ngoại lệ; nếu không có có thể ghi `Không có.`.
- `Related rules`: mã BR liên quan, phân cách bằng `;`.
- `Use cases`: mã UC sử dụng rule.
- `Flows`: mã Flow sử dụng rule.
- `Screens`: mã Screen hiển thị hoặc thực thi rule.
- `Flow nodes`: node ID thực thi rule.
- `IA`: Function ID liên quan.
- `Source`, `Reason`, `Approved by`, `Effective date`, `Retirement reason`: nguồn gốc và vòng đời phê duyệt của rule.

Có thể đặt nhiều Business Rule liên tiếp trong cùng một file, miễn là tất cả đều dùng heading `## BR-...`.

## 5. Hai chế độ import

### Cập nhật theo ID

- ID mới: tạo mới.
- ID đã có và nội dung khác: cập nhật.
- ID đã có và nội dung giống nhau: không thay đổi.
- Dữ liệu khác không có trong file: giữ nguyên.

Đây là chế độ nên dùng khi cập nhật tài liệu thường xuyên.

### Chỉ thêm mới

- Chỉ chấp nhận ID chưa tồn tại.
- Nếu một ID đã tồn tại, hệ thống chặn toàn bộ lần import để tránh ghi đè.

## 6. Các lỗi thường gặp

| Lỗi | Nguyên nhân | Cách sửa |
| --- | --- | --- |
| Không nhận diện được loại file | Thiếu bảng `Function ID`, heading `## UC-...` hoặc `## BR-...`. | Dùng đúng template của loại tài liệu. |
| Thiếu ID | Dòng IA hoặc heading không có ID. | Bổ sung ID ổn định trước khi import. |
| Trùng ID | Một ID xuất hiện nhiều lần trong cùng file. | Gộp nội dung hoặc đổi về đúng ID. |
| Sai loại file | Import file UC ở màn Business Rules, hoặc ngược lại. | Mở đúng màn hình và chọn lại file. |
| Thiếu liên kết | UC, BR, Flow hoặc Screen được tham chiếu chưa tồn tại. | Có thể tiếp tục import, sau đó tạo hoặc sửa liên kết còn thiếu. |
| IA bị vỡ cột | Nội dung chứa dấu `|` chưa escape. | Đổi thành `\|`. |
| Use Case mất nội dung nhiều dòng | Nội dung nằm ngoài trường `- **Tên trường:**`. | Đưa nội dung về ngay dưới trường tương ứng. |

## 7. Quy trình thao tác trên Business Hub

1. Mở màn IA, Use Case hoặc Business Rules.
2. Chọn `Nhập Markdown`.
3. Chọn file `.md` đúng loại.
4. Chọn `Cập nhật theo ID` hoặc `Chỉ thêm mới`.
5. Đọc số lượng thêm mới, cập nhật, không đổi, cảnh báo và lỗi.
6. Mở `Xem dữ liệu thay đổi` với các bản ghi cập nhật.
7. Sửa file và chọn lại nếu có lỗi chặn.
8. Bấm `Nhập dữ liệu` khi kết quả preview đúng.
9. Tải lại màn hình và kiểm tra bản ghi cùng các liên kết liên quan.

## 8. Khuyến nghị quản lý file

- Tách file theo loại: `ia.md`, `use-cases.md`, `business-rules.md`.
- Với catalog lớn, có thể chia theo module nhưng ID phải duy nhất trên toàn hệ thống.
- Giữ một bản backup/export trước khi import thay đổi lớn.
- Sau mỗi lần import, kiểm tra các cảnh báo liên kết và lịch sử thay đổi trong Business Hub.
