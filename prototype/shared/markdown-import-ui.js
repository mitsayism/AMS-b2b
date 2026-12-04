(() => {
  "use strict";
  const Importer = window.MarkdownImporter;
  const UI = window.HubUI;
  if (!Importer || !UI) return;

  const labels = { create: "Thêm mới", update: "Cập nhật", unchanged: "Không đổi" };
  const referenceIds = (record, type) => {
    if (type === "ia") return { usecases: record.uc || [], rules: record.businessRuleIds || [], flows: record.flows || [], flowNodes: record.flowNodes || [], screens: record.screens || [] };
    if (type === "usecase") return { rules: record.businessRuleIds || [], ia: record.iaIds || [], usecases: record.relatedUseCases || [], flows: record.flows || [], flowNodes: record.flowNodes || [], screens: record.screens || [] };
    return { rules: record.relatedRuleIds || [], usecases: record.usages?.usecases || [], ia: record.usages?.ia || [], flows: record.usages?.flows || [], flowNodes: record.usages?.flowNodes || [], screens: record.usages?.screens || [] };
  };
  const bareId = (value) => String(value || "").split(" · ")[0].trim().toUpperCase();
  async function stateSnapshot() {
    const ucs = window.useCaseImportApi?.list?.() || [];
    const flowDefaults = typeof DEFAULT_FLOW_LINKS !== "undefined" ? DEFAULT_FLOW_LINKS : {};
    const flowOverrides = await hubStore.load("flow-links", {});
    return { usecases: Object.fromEntries(ucs.map(({ id, ...value }) => [id, value])), folders: await hubStore.load("folders", {}), "usecase-links": await hubStore.load("usecase-links", {}), ia: await hubStore.load("ia", []), progress: await hubStore.load("progress", {}), "business-rules": window.businessRulesApi?.list?.() || await hubStore.load("business-rules", []), "flow-links": { ...flowDefaults, ...flowOverrides } };
  }
  async function commitLinked(type, records) {
    const update = window.MarkdownImportSync.buildUpdates({ type, records, current: await stateSnapshot() });
    const ok = await hubStore.saveBatch(update.states);
    if (ok) window.location.reload();
    return ok;
  }

  function missingReferenceWarnings(records, type, references = {}) {
    const warnings = [];
    records.forEach((record) => Object.entries(referenceIds(record, type)).forEach(([kind, values]) => {
      const known = references[kind];
      if (!known) return;
      values.forEach((value) => {
        const id = bareId(value);
        if (id && !known.has(id)) warnings.push({ id: type === "ia" ? record.functionId : record.id, message: `${id} chưa tồn tại trong ${kind}.` });
      });
    }));
    return warnings;
  }

  function open({ type, getCurrent, getReferences, onCommit }) {
    const typeLabel = Importer.TYPE_LABELS[type];
    let parsed = null, diffs = [], fileName = "", refWarnings = [];
    const { dialog, open: show, close } = UI.createDialog({ className: "md-import-dialog" });
    dialog.innerHTML = `
      <header class="md-import-head"><div><span class="md-import-kicker">IMPORT MARKDOWN</span><h2>Nhập ${UI.escapeHtml(typeLabel)}</h2><p>File chỉ được cập nhật theo ID; dữ liệu không có trong file sẽ được giữ nguyên.</p></div><button type="button" class="hub-icon-button" data-close aria-label="Đóng">×</button></header>
      <section class="md-import-upload"><input type="file" accept=".md,text/markdown,text/plain" data-md-file hidden><button type="button" class="btn dark" data-md-choose>Chọn file .md</button><span data-md-file-name>Chưa chọn file</span><a href="docs/markdown-import-guide.md" target="_blank">Xem hướng dẫn format</a></section>
      <section class="md-import-options"><label>Chế độ nhập<select data-md-mode><option value="update">Cập nhật theo ID</option><option value="add">Chỉ thêm mới</option></select></label><p>Không hỗ trợ thay thế toàn bộ catalog trong phiên bản này.</p></section>
      <section class="md-import-summary" data-md-summary hidden></section>
      <section class="md-import-results" data-md-results><div class="md-import-empty">Chọn một file Markdown để kiểm tra trước khi lưu.</div></section>
      <footer class="md-import-actions"><button type="button" class="btn" data-close>Hủy</button><button type="button" class="btn primary" data-md-confirm disabled>Nhập dữ liệu</button></footer>`;
    const file = dialog.querySelector("[data-md-file]");
    const choose = dialog.querySelector("[data-md-choose]");
    const name = dialog.querySelector("[data-md-file-name]");
    const mode = dialog.querySelector("[data-md-mode]");
    const summary = dialog.querySelector("[data-md-summary]");
    const results = dialog.querySelector("[data-md-results]");
    const confirm = dialog.querySelector("[data-md-confirm]");

    const draw = () => {
      if (!parsed) return;
      const addConflicts = mode.value === "add" ? diffs.filter((item) => item.action !== "create").map((item) => item.id) : [];
      const hasErrors = parsed.errors.length > 0 || addConflicts.length > 0;
      const counts = { create: 0, update: 0, unchanged: 0 };
      diffs.forEach((item) => counts[item.action] += 1);
      summary.hidden = false;
      summary.innerHTML = `
        <div><strong>${parsed.records.length}</strong><span>Tổng bản ghi</span></div>
        <div class="is-create"><strong>${counts.create}</strong><span>Thêm mới</span></div>
        <div class="is-update"><strong>${counts.update}</strong><span>Cập nhật</span></div>
        <div><strong>${counts.unchanged}</strong><span>Không đổi</span></div>
        <div class="${hasErrors ? "is-error" : ""}"><strong>${parsed.errors.length + addConflicts.length}</strong><span>Lỗi chặn</span></div>
        <div class="is-warning"><strong>${parsed.warnings.length + refWarnings.length}</strong><span>Cảnh báo</span></div>`;
      const issueHtml = [
        ...parsed.errors.map((item) => `<li class="is-error"><b>Lỗi:</b> ${UI.escapeHtml(item.message)}</li>`),
        ...addConflicts.map((id) => `<li class="is-error"><b>Lỗi:</b> ${UI.escapeHtml(id)} đã tồn tại, không phù hợp chế độ Chỉ thêm mới.</li>`),
        ...parsed.warnings.map((item) => `<li class="is-warning"><b>Cảnh báo:</b> ${UI.escapeHtml(item.message)}</li>`),
        ...refWarnings.map((item) => `<li class="is-warning"><b>Cảnh báo ${UI.escapeHtml(item.id)}:</b> ${UI.escapeHtml(item.message)}</li>`),
      ].join("");
      const rows = diffs.map((item) => {
        const title = item.record.title || item.record.levels?.[3] || item.record.description || "Không có tên";
        const changed = item.action === "update" ? `<details><summary>Xem dữ liệu thay đổi</summary><div class="md-import-diff"><pre>${UI.escapeHtml(JSON.stringify(item.previous, null, 2))}</pre><span>→</span><pre>${UI.escapeHtml(JSON.stringify(item.record, null, 2))}</pre></div></details>` : "";
        return `<article class="md-import-record"><div><span class="md-import-badge is-${item.action}">${labels[item.action]}</span><b>${UI.escapeHtml(item.id)}</b><span>${UI.escapeHtml(title)}</span></div>${changed}</article>`;
      }).join("");
      results.innerHTML = `${issueHtml ? `<ul class="md-import-issues">${issueHtml}</ul>` : ""}${rows || '<div class="md-import-empty">Không có bản ghi để nhập.</div>'}`;
      confirm.disabled = hasErrors || !parsed.records.length;
    };

    const inspect = async () => {
      const selected = file.files?.[0];
      if (!selected) return;
      try {
        fileName = selected.name;
        name.textContent = fileName;
        results.innerHTML = '<div class="md-import-empty">Đang kiểm tra file…</div>';
        parsed = Importer.parse(await selected.text(), type);
        const current = await getCurrent();
        diffs = Importer.diffRecords(current, parsed.records, type);
        refWarnings = missingReferenceWarnings(parsed.records, type, await getReferences?.() || {});
        draw();
      } catch (error) {
        parsed = null; diffs = []; refWarnings = [];
        summary.hidden = true;
        confirm.disabled = true;
        results.innerHTML = `<div class="md-import-empty is-error"><b>Không thể đọc file.</b><br>${UI.escapeHtml(error?.message || String(error))}</div>`;
        console.error("Markdown import inspect failed", error);
      }
    };
    choose.addEventListener("click", () => file.click());
    file.addEventListener("change", inspect);
    mode.addEventListener("change", draw);
    confirm.addEventListener("click", async () => {
      confirm.disabled = true;
      confirm.textContent = "Đang lưu…";
      try {
        const current = await getCurrent();
        const merged = Importer.mergeRecords(current, parsed.records, type, mode.value);
        if (merged.conflicts.length) { confirm.textContent = "Nhập dữ liệu"; draw(); return; }
        const ok = await onCommit(parsed.records, { fileName, mode: mode.value, parsed, diffs });
        if (ok === false) throw new Error("Hệ thống không xác nhận đã lưu dữ liệu.");
        close();
      } catch (error) {
        results.insertAdjacentHTML("afterbegin", `<div class="md-import-empty is-error"><b>Không thể nhập dữ liệu.</b><br>${UI.escapeHtml(error?.message || String(error))}</div>`);
        confirm.textContent = "Thử lưu lại";
        confirm.disabled = false;
        console.error("Markdown import commit failed", error);
      }
    });
    show();
  }

  window.HubMarkdownImport = Object.freeze({ open, missingReferenceWarnings, commitLinked, stateSnapshot });

  const connectExistingScreens = () => {
    document.querySelector("[data-md-import-usecase]")?.addEventListener("click", () => open({
      type: "usecase",
      getCurrent: async () => window.useCaseImportApi?.list?.() || [],
      getReferences: async () => {
        const snapshot = await stateSnapshot();
        return { rules: new Set(snapshot["business-rules"].map((item) => bareId(item.id))), ia: new Set(snapshot.ia.map((item) => bareId(item.functionId))), flowNodes: new Set(typeof FLOW_NODE_NAMES !== "undefined" ? Object.keys(FLOW_NODE_NAMES).map(bareId) : []), usecases: new Set(Object.keys(snapshot.usecases).map(bareId)) };
      },
      onCommit: async (records) => commitLinked("usecase", records),
    }));
    document.querySelector("[data-md-import-business-rule]")?.addEventListener("click", () => open({
      type: "business-rule",
      getCurrent: async () => window.businessRulesApi?.list?.() || [],
      getReferences: async () => ({
        rules: new Set((window.businessRulesApi?.list?.() || []).map((item) => item.id)),
        usecases: new Set((window.useCaseImportApi?.ids?.() || []).map(bareId)),
        ia: new Set((await hubStore.load("ia", [])).map((item) => bareId(item.functionId))),
        flowNodes: new Set(typeof FLOW_NODE_NAMES !== "undefined" ? Object.keys(FLOW_NODE_NAMES).map(bareId) : []),
      }),
      onCommit: async (records) => commitLinked("business-rule", records),
    }));
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", connectExistingScreens);
  else connectExistingScreens();
})();
