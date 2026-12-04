const assert = require("assert");
const Importer = require("../shared/markdown-import.js");

const ia = Importer.parse(`
| Function ID | Level 1 | Level 2 | Level 3 | Level 4 | Description | Use Cases | Screens | Flows | Status | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| IA-001 | Case | Intake | Video | Upload video | Upload one video. | UC-01; UC-02 | SCR-UPLOAD | F-01 | Doing | Review |
`, "ia");
assert.equal(ia.errors.length, 0);
assert.equal(ia.records[0].functionId, "IA-001");
assert.deepEqual(ia.records[0].uc, ["UC-01", "UC-02"]);

const fullIa = Importer.parse(`
| Function ID | Level 1 | Level 2 | Level 3 | Level 4 | Description | Use Cases | Screens | Flows | Flow Nodes | Business Rules | Status | Overall Mode | Overall Override (%) | FE (%) | BE (%) | QA (%) | Owner | FE Owner | BE Owner | QA Owner | Progress Note | Blocker | Note / CR | Updated At |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| IA-AI-001 | AI | Chat | Evidence | Update evidence | Update evidence. | UC-23 | SCR-CASE-DETAIL | F-08 | node-ai-chat-confirm | BR-227 | Đang làm | Override | 75 | 80 | 70 | 60 | BA | FE A | BE B | QA C | Dòng 1<br>Dòng 2 | Chờ API | CR-01 | 04/12/2026 |
`, "ia");
assert.equal(fullIa.errors.length, 0);
assert.deepEqual(fullIa.records[0].flowNodes, ["node-ai-chat-confirm"]);
assert.deepEqual(fullIa.records[0].businessRuleIds, ["BR-227"]);
assert.equal(fullIa.records[0].progress.overallOverride, 75);
assert.equal(fullIa.records[0].progress.progressNote, "Dòng 1\nDòng 2");

const missingIaId = Importer.parse(`
| Function ID | Level 1 | Level 2 | Level 3 | Level 4 | Description | Use Cases | Screens | Flows | Status | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | Case | Intake | Video | Upload video | Upload one video. | | | | | |
`, "ia");
assert.ok(missingIaId.errors.some((item) => item.code === "missing-id"));

const uc = Importer.parse(`
## UC-23 · Trao đổi với AI Chat
- **Mục tiêu:** Cập nhật kết quả theo yêu cầu người dùng.
- **Primary actor:** Reviewer
- **Precondition:** Hồ sơ đã có kết quả.
- **Main flow:**
  1. Người dùng nhập yêu cầu.
  2. AI hỏi xác nhận.
- **Business rules:** BR-227; BR-228
`, "usecase");
assert.equal(uc.errors.length, 0);
assert.equal(uc.records[0].id, "UC-23");
assert.deepEqual(uc.records[0].businessRuleIds, ["BR-227", "BR-228"]);
assert.ok(uc.records[0].body.includes("2. AI hỏi xác nhận."));

const fullUc = Importer.parse(`
## UC-24 · Import đầy đủ
- **Folder:** Phân tích và chọn chart
- **Mục tiêu:** Đồng bộ liên kết.
- **Primary actor:** BA
- **Main flow:**
  1. BA import file.
- **Business rules:** BR-227; BR-228
- **IA:** IA-AI-001
- **Flows:** F-08
- **Flow nodes:** node-ai-chat-confirm
- **Screens:** SCR-CASE-DETAIL
- **Related use cases:** UC-23
- **CR:** CR-01
`, "usecase");
assert.equal(fullUc.records[0].folder, "Phân tích và chọn chart");
assert.deepEqual(fullUc.records[0].iaIds, ["IA-AI-001"]);
assert.deepEqual(fullUc.records[0].flowNodes, ["node-ai-chat-confirm"]);
assert.deepEqual(fullUc.records[0].screens, ["SCR-CASE-DETAIL"]);
assert.equal(fullUc.records[0].body.includes("**Folder:**"), false);

const br = Importer.parse(`
## BR-227 · Chỉ lưu sau khi xác nhận
- **Description:** AI phải hỏi người dùng trước khi lưu.
- **Type:** Validation
- **Status:** approved
- **Owner:** BA
- **Execution level:** Application
- **Examples:** Người dùng bấm Xác nhận.
- **Exceptions:** Không có.
- **Related rules:** BR-228
- **Use cases:** UC-23
- **Flows:** F-12
- **Screens:** SCR-AI-CHAT
`, "business-rule");
assert.equal(br.errors.length, 0);
assert.equal(br.records[0].id, "BR-227");
assert.deepEqual(br.records[0].usages.usecases, ["UC-23"]);

const fullBr = Importer.parse(`
## BR-229 · Rule đầy đủ
- **Description:** Chỉ lưu sau xác nhận.
- **Type:** Validation
- **Status:** approved
- **Owner:** BA
- **Execution level:** Chặn
- **Flow nodes:** node-ai-chat-confirm
- **IA:** IA-AI-001
- **Source:** BA decision
- **Reason:** Bảo vệ quyết định người dùng.
- **Approved by:** PO
- **Effective date:** 04/12/2026
- **Retirement reason:**
`, "business-rule");
assert.deepEqual(fullBr.records[0].usages.flowNodes, ["node-ai-chat-confirm"]);
assert.deepEqual(fullBr.records[0].usages.ia, ["IA-AI-001"]);
assert.equal(fullBr.records[0].source, "BA decision");
assert.equal(fullBr.records[0].approvedBy, "PO");

const duplicated = Importer.parse(`
## BR-227 · Rule A
- **Description:** A
- **Type:** Validation
- **Status:** draft
- **Owner:** BA
- **Execution level:** Application
## BR-227 · Rule B
- **Description:** B
- **Type:** Validation
- **Status:** draft
- **Owner:** BA
- **Execution level:** Application
`, "business-rule");
assert.ok(duplicated.errors.some((item) => item.code === "duplicate-id"));

const unsafe = Importer.parse(`
## BR-300 · <img src=x onerror=alert(1)>
- **Description:** <script>alert(1)</script>
- **Type:** Validation
- **Status:** draft
- **Owner:** BA
- **Execution level:** Application
`, "business-rule");
assert.ok(unsafe.records[0].title.includes("<img"));
assert.equal(Importer.escapeHtml(unsafe.records[0].title).includes("<img"), false);

const diff = Importer.diffRecords(
  [{ functionId: "IA-001", description: "Old" }],
  [{ functionId: "IA-001", description: "New" }, { functionId: "IA-002", description: "Added" }],
  "ia",
);
assert.equal(diff.filter((item) => item.action === "update").length, 1);
assert.equal(diff.filter((item) => item.action === "create").length, 1);

console.log("markdown import smoke passed");
