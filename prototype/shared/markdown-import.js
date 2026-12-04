(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.MarkdownImporter = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const TYPE_LABELS = { ia: "IA", usecase: "Use Case", "business-rule": "Business Rule" };
  const splitLinks = (value) => String(value || "").split(/[;\n]/).map((item) => item.trim()).filter(Boolean);
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
  const normalizeHeader = (value) => String(value || "").trim().toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
  const normalizeId = (value) => String(value || "").trim().toUpperCase();
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  function result(type) {
    return { type, records: [], errors: [], warnings: [], stats: { total: 0 } };
  }

  function addIssue(target, level, code, message, id = "") {
    target[level].push({ code, message, id });
  }

  function validateIds(target, prefix, key = "id") {
    const seen = new Set();
    target.records.forEach((record, index) => {
      const id = prefix === "IA" ? String(record[key] || "").trim() : normalizeId(record[key]);
      record[key] = id;
      if (!id) addIssue(target, "errors", "missing-id", `Dòng ${index + 1} chưa có ID.`);
      else if (!new RegExp(`^${prefix}[-_][A-Z0-9._-]+$`, "i").test(id)) addIssue(target, "errors", "invalid-id", `${id} không đúng định dạng ${prefix}-...`, id);
      else if (seen.has(id)) addIssue(target, "errors", "duplicate-id", `${id} xuất hiện nhiều lần trong file.`, id);
      seen.add(id);
    });
    target.stats.total = target.records.length;
    return target;
  }

  function tableCells(line) {
    const raw = String(line || "").trim().replace(/^\|/, "").replace(/\|$/, "");
    const cells = [];
    let cell = "", escaped = false;
    for (const char of raw) {
      if (escaped) { cell += char; escaped = false; }
      else if (char === "\\") escaped = true;
      else if (char === "|") { cells.push(cell.trim()); cell = ""; }
      else cell += char;
    }
    cells.push(cell.trim());
    return cells;
  }

  function parseIa(text) {
    const out = result("ia");
    const lines = String(text || "").replace(/^\uFEFF/, "").split(/\r?\n/);
    const headerLine = lines.findIndex((line) => /^\s*\|/.test(line) && /function\s*id/i.test(line));
    if (headerLine < 0) {
      addIssue(out, "errors", "missing-table", "Không tìm thấy bảng IA có cột Function ID.");
      return out;
    }
    const headers = tableCells(lines[headerLine]).map(normalizeHeader);
    const aliases = {
      id: ["function id"], l1: ["level 1"], l2: ["level 2"], l3: ["level 3"], l4: ["level 4"],
      description: ["description", "mô tả"], uc: ["use cases", "use case"], screens: ["screens", "screen", "màn hình"],
      flows: ["flows", "flow"], flowNodes: ["flow nodes", "flow node"], businessRules: ["business rules", "business rule"],
      status: ["status", "trạng thái"], overallMode: ["overall mode"], overallOverride: ["overall override (%)", "overall override"],
      fe: ["fe (%)", "fe"], be: ["be (%)", "be"], qa: ["qa (%)", "qa"], owner: ["owner"], feOwner: ["fe owner"], beOwner: ["be owner"], qaOwner: ["qa owner"],
      progressNote: ["progress note", "ghi chú tiến độ"], blocker: ["blocker"], note: ["note", "ghi chú", "ghi chú / cr", "note / cr"], updatedAt: ["updated at", "cập nhật"],
    };
    const column = (name) => headers.findIndex((header) => aliases[name].includes(header));
    ["id", "l1", "l2", "l3", "l4", "description"].forEach((name) => {
      if (column(name) < 0) addIssue(out, "errors", "missing-column", `Thiếu cột bắt buộc: ${aliases[name][0]}.`);
    });
    if (out.errors.length) return out;
    for (let i = headerLine + 2; i < lines.length; i += 1) {
      if (!/^\s*\|/.test(lines[i])) break;
      const cells = tableCells(lines[i]);
      const get = (name) => column(name) < 0 ? "" : (cells[column(name)] || "").trim();
      if (!cells.some((value) => value.trim())) continue;
      const provided = Object.fromEntries(Object.keys(aliases).map((name) => [name, column(name) >= 0]));
      out.records.push({
        functionId: get("id"), levels: [get("l1"), get("l2"), get("l3"), get("l4")],
        description: get("description"), uc: splitLinks(get("uc")), screens: splitLinks(get("screens")),
        flows: splitLinks(get("flows")), flowNodes: splitLinks(get("flowNodes")), businessRuleIds: splitLinks(get("businessRules")), status: get("status") || "Chưa làm", note: get("note"),
        progress: { status: get("status") || "Chưa làm", overallMode: get("overallMode") || "Auto", overallOverride: get("overallOverride") === "" ? null : Number(get("overallOverride")), fe: Number(get("fe") || 0), be: Number(get("be") || 0), qa: Number(get("qa") || 0), owner: get("owner"), feOwner: get("feOwner"), beOwner: get("beOwner"), qaOwner: get("qaOwner"), progressNote: get("progressNote").replace(/<br\s*\/?>/gi, "\n"), blocker: get("blocker"), updatedAt: get("updatedAt") },
        _provided: provided,
      });
    }
    return validateIds(out, "IA", "functionId");
  }

  function blocks(text, prefix) {
    const lines = String(text || "").replace(/^\uFEFF/, "").split(/\r?\n/);
    const items = [];
    let current = null;
    lines.forEach((line) => {
      const match = line.match(new RegExp(`^##\\s+(${prefix}[-_][A-Z0-9.]+)\\s*(?:[·:\-–—]\\s*)?(.+)?$`, "i"));
      if (match) {
        current = { id: normalizeId(match[1]), title: (match[2] || "").trim(), lines: [] };
        items.push(current);
      } else if (current) current.lines.push(line);
    });
    return items;
  }

  function parseFields(lines) {
    const fields = {}, order = [];
    let current = "";
    lines.forEach((line) => {
      const match = line.match(/^\s*-\s*\*\*(.+?):\*\*\s*(.*)$/);
      if (match) {
        current = match[1].trim();
        fields[current] = match[2].trim();
        order.push(current);
      } else if (current && line.trim()) {
        const cleaned = line.replace(/^\s+/, "").trim();
        fields[current] += `${fields[current] ? "\n" : ""}${cleaned}`;
      }
    });
    return { fields, order };
  }

  function fieldValue(fields, names) {
    const key = Object.keys(fields).find((item) => names.some((name) => normalizeHeader(item) === normalizeHeader(name)));
    return key ? fields[key] : "";
  }

  function parseUseCases(text) {
    const out = result("usecase");
    const items = blocks(text, "UC");
    if (!items.length) addIssue(out, "errors", "missing-heading", "Không tìm thấy heading dạng ## UC-XX · Tên use case.");
    items.forEach((item) => {
      const parsed = parseFields(item.lines);
      const ruleIds = splitLinks(fieldValue(parsed.fields, ["Business rules", "Business rule"])).map((value) => normalizeId(value.match(/BR[-_][A-Z0-9.]+/i)?.[0] || value));
      const linkKeys = new Set(["folder", "ia", "flows", "flow nodes", "screens", "related use cases", "cr"]);
      const bodyLines = parsed.order.filter((key) => normalizeHeader(key) !== "business rules" && !linkKeys.has(normalizeHeader(key))).map((key) => {
        const value = parsed.fields[key];
        const formatted = value.includes("\n") ? `\n${value}` : value;
        return `- **${key}:** ${formatted}`.trimEnd();
      });
      const has = (name) => parsed.order.some((key) => normalizeHeader(key) === normalizeHeader(name));
      out.records.push({ id: item.id, title: item.title, body: bodyLines.join("\n"), businessRuleIds: ruleIds, folder: fieldValue(parsed.fields, ["Folder"]), iaIds: splitLinks(fieldValue(parsed.fields, ["IA"])), flows: splitLinks(fieldValue(parsed.fields, ["Flows"])), flowNodes: splitLinks(fieldValue(parsed.fields, ["Flow nodes"])), screens: splitLinks(fieldValue(parsed.fields, ["Screens"])), relatedUseCases: splitLinks(fieldValue(parsed.fields, ["Related use cases"])), cr: splitLinks(fieldValue(parsed.fields, ["CR"])), _provided: { folder: has("Folder"), iaIds: has("IA"), flows: has("Flows"), flowNodes: has("Flow nodes"), screens: has("Screens"), relatedUseCases: has("Related use cases"), cr: has("CR"), businessRuleIds: has("Business rules") || has("Business rule") } });
      if (!item.title) addIssue(out, "errors", "missing-title", `${item.id} chưa có tên.`, item.id);
      if (!fieldValue(parsed.fields, ["Mục tiêu", "Goal"])) addIssue(out, "warnings", "missing-goal", `${item.id} chưa có Mục tiêu.`, item.id);
      if (!fieldValue(parsed.fields, ["Main flow"])) addIssue(out, "warnings", "missing-main-flow", `${item.id} chưa có Main flow.`, item.id);
    });
    return validateIds(out, "UC");
  }

  const statusMap = { approved: "approved", "đã duyệt": "approved", draft: "draft", "nháp": "draft", retired: "retired", "hết hiệu lực": "retired" };
  function parseBusinessRules(text) {
    const out = result("business-rule");
    const items = blocks(text, "BR");
    if (!items.length) addIssue(out, "errors", "missing-heading", "Không tìm thấy heading dạng ## BR-XXX · Tên rule.");
    items.forEach((item) => {
      const { fields } = parseFields(item.lines);
      const required = ["Description", "Type", "Status", "Owner", "Execution level"];
      required.forEach((name) => { if (!fieldValue(fields, [name])) addIssue(out, "errors", "missing-field", `${item.id} thiếu trường ${name}.`, item.id); });
      const rawStatus = fieldValue(fields, ["Status"]);
      const normalizedStatus = statusMap[normalizeHeader(rawStatus)];
      if (rawStatus && !normalizedStatus) addIssue(out, "errors", "invalid-status", `${item.id} có Status không hợp lệ: ${rawStatus}.`, item.id);
      const has = (name) => Object.keys(fields).some((key) => normalizeHeader(key) === normalizeHeader(name));
      out.records.push({
        id: item.id, title: item.title, description: fieldValue(fields, ["Description", "Mô tả"]),
        type: fieldValue(fields, ["Type", "Loại"]), status: normalizedStatus || "draft", owner: fieldValue(fields, ["Owner"]),
        updatedAt: "", executionLevel: fieldValue(fields, ["Execution level", "Execution Level"]),
        examples: { valid: fieldValue(fields, ["Valid example", "Example valid", "Examples"]), invalid: fieldValue(fields, ["Invalid example", "Example invalid"]) },
        exceptions: fieldValue(fields, ["Exceptions", "Ngoại lệ"]), relatedRuleIds: splitLinks(fieldValue(fields, ["Related rules"])).map(normalizeId),
        usages: { usecases: splitLinks(fieldValue(fields, ["Use cases"])), flows: splitLinks(fieldValue(fields, ["Flows"])), flowNodes: splitLinks(fieldValue(fields, ["Flow nodes"])), screens: splitLinks(fieldValue(fields, ["Screens"])), ia: splitLinks(fieldValue(fields, ["IA"])) },
        source: fieldValue(fields, ["Source"]), reason: fieldValue(fields, ["Reason"]), approvedBy: fieldValue(fields, ["Approved by"]), effectiveDate: fieldValue(fields, ["Effective date"]), retirementReason: fieldValue(fields, ["Retirement reason"]),
        _provided: { relatedRuleIds: has("Related rules"), usecases: has("Use cases"), flows: has("Flows"), flowNodes: has("Flow nodes"), screens: has("Screens"), ia: has("IA"), source: has("Source"), reason: has("Reason"), approvedBy: has("Approved by"), effectiveDate: has("Effective date"), retirementReason: has("Retirement reason") },
      });
      if (!item.title) addIssue(out, "errors", "missing-title", `${item.id} chưa có tên.`, item.id);
    });
    return validateIds(out, "BR");
  }

  function detectType(text) {
    if (/^\s*\|[^\n]*function\s*id[^\n]*\|/im.test(text)) return "ia";
    if (/^##\s+UC[-_]/im.test(text)) return "usecase";
    if (/^##\s+BR[-_]/im.test(text)) return "business-rule";
    return "";
  }

  function parse(text, requestedType) {
    const detected = detectType(text);
    const type = requestedType || detected;
    let out;
    if (type === "ia") out = parseIa(text);
    else if (type === "usecase") out = parseUseCases(text);
    else if (type === "business-rule") out = parseBusinessRules(text);
    else { out = result(type || "unknown"); addIssue(out, "errors", "unknown-type", "Không nhận diện được loại tài liệu Markdown."); }
    if (requestedType && detected && requestedType !== detected) addIssue(out, "errors", "wrong-type", `File được nhận diện là ${TYPE_LABELS[detected]}, không phải ${TYPE_LABELS[requestedType]}.`);
    return out;
  }

  function keyFor(type, record) { return type === "ia" ? record.functionId : record.id; }
  function comparable(type, record) {
    const copy = JSON.parse(JSON.stringify(record));
    if (type === "business-rule") delete copy.updatedAt;
    return copy;
  }
  function diffRecords(current, incoming, type) {
    const map = new Map((current || []).map((record) => [keyFor(type, record), record]));
    return (incoming || []).map((record) => {
      const id = keyFor(type, record), previous = map.get(id);
      return { id, action: !previous ? "create" : same(comparable(type, previous), comparable(type, record)) ? "unchanged" : "update", previous, record };
    });
  }
  function mergeRecords(current, incoming, type, mode = "update") {
    const existing = new Map((current || []).map((record) => [keyFor(type, record), record]));
    const conflicts = [];
    incoming.forEach((record) => {
      const id = keyFor(type, record);
      if (mode === "add" && existing.has(id)) conflicts.push(id);
      else existing.set(id, record);
    });
    return { records: [...existing.values()], conflicts };
  }

  return { TYPE_LABELS, detectType, parse, diffRecords, mergeRecords, escapeHtml };
});
