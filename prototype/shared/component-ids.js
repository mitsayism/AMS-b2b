(() => {
  "use strict";

  const setId = (element, id) => {
    if (element && !element.id) element.id = id;
    return element;
  };
  const setDataId = (element, id) => {
    if (element && !element.dataset.componentId) element.dataset.componentId = id;
    return element;
  };
  const slug = (value) => String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "item";
  const hash = (value) => {
    let out = 2166136261;
    for (const char of String(value || "")) {
      out ^= char.charCodeAt(0);
      out = Math.imul(out, 16777619);
    }
    return (out >>> 0).toString(36);
  };
  const each = (root, selector, callback) => root?.querySelectorAll(selector).forEach(callback);

  function mapShell(root = document) {
    setId(root.querySelector(".header"), "hub-header");
    setId(root.querySelector(".nav"), "hub-primary-nav");
    root.querySelectorAll('.nav button[data-view]').forEach((button) => setId(button, `hub-nav-${button.dataset.view}`));
    setId(root.querySelector(".cr-active-bar"), "hub-active-cr-bar");

    const overview = root.querySelector("#overview");
    if (overview) {
      setId(overview.querySelector(".section-title"), "overview-feature-section-title");
      setId(overview.querySelector(".cards"), "overview-feature-cards");
      ["flow", "usecase", "prototype", "ia"].forEach((name, index) => setId(overview.querySelectorAll(".cards .card")[index], `overview-card-${name}`));
      setId(overview.querySelector(".workspace"), "overview-workspace");
      const panels = overview.querySelectorAll(".workspace > div");
      ["flow-panel", "selected-node-usecases", "links-panel"].forEach((name, index) => setId(panels[index], `overview-${name}`));
      const flowNames = ["intake", "analysis", "evidence", "negotiation"];
      overview.querySelectorAll(".flow-node").forEach((node, index) => setDataId(node, `overview-flow-node-${flowNames[index] || slug(node.textContent)}`));
      overview.querySelectorAll(".uc-row").forEach((row) => {
        const code = row.querySelector("b")?.textContent?.match(/UC-\d+/)?.[0] || hash(row.textContent);
        setDataId(row, `overview-uc-row-${code}`);
      });
      overview.querySelectorAll(".link-row").forEach((row) => setDataId(row, `overview-link-${slug(row.querySelector("b")?.textContent || row.textContent)}`));
      const traceTitle = [...overview.querySelectorAll(".section-title")].find((x) => /traceability/i.test(x.textContent));
      setId(traceTitle?.nextElementSibling, "overview-traceability-matrix");
    }

    const flow = root.querySelector("#flow");
    if (flow) {
      setId(flow.querySelector(".flow-linked"), "flow-workspace");
      setId(flow.querySelector(".flow-linked iframe"), "flow-editor-iframe");
      setId(flow.querySelector(".flow-context"), "flow-context-panel");
      setId(flow.querySelector(".flow-context h2"), "flow-context-title");
      each(flow, ".uc-item", (item) => setDataId(item, `flow-link-usecase-${item.dataset.uc || hash(item.textContent)}`));
    }

    const usecase = root.querySelector("#usecase");
    if (usecase) {
      setId(usecase.querySelector(".uc-shell"), "usecase-shell");
      setId(usecase.querySelector(".uc-list input"), "usecase-search");
      setId(usecase.querySelector(".uc-detail"), "usecase-detail");
      setId(usecase.querySelector(".uc-right-rail"), "usecase-related-rail");
      each(usecase, ".uc-folder", (folder) => {
        const name = folder.querySelector(".uc-group")?.textContent || "folder";
        const folderId = slug(name.replace(/^[▸▾]\s*/, ""));
        setDataId(folder, `usecase-folder-${folderId}`);
        setDataId(folder.querySelector(".uc-group"), `usecase-folder-toggle-${folderId}`);
        setDataId(folder.querySelector(".uc-folder-items"), `usecase-group-${folderId}`);
      });
      each(usecase, ".uc-item", (item) => {
        const code = item.dataset.uc || item.querySelector(".uc-item-code")?.textContent?.trim() || hash(item.textContent);
        setDataId(item, `usecase-item-${code}`);
        const insert = item.closest(".uc-item-wrap")?.querySelector(".uc-insert");
        setDataId(insert, `usecase-insert-after-${code}`);
      });
      setId(usecase.querySelector(".uc-view-head"), "usecase-detail-header");
      const sectionNames = {
        "Tổng quan": "overview",
        "Đối tượng liên quan": "actors",
        "Điều kiện": "conditions",
        "Kịch bản": "scenario",
        "Đảm bảo và yêu cầu": "requirements",
        "Open issues": "open-issues",
        "Business rules": "business-rules",
      };
      each(usecase, ".uc-sec", (section) => {
        const name = sectionNames[section.querySelector(".uc-sec-title")?.textContent?.trim()];
        if (name) setId(section, `usecase-section-${name}`);
      });
      usecase.querySelectorAll(".uc-detail-header button, .uc-view-head button").forEach((button) => {
        const label = button.textContent.trim();
        if (label.includes("Tạo CR")) setId(button, "usecase-create-cr");
        else if (label === "Sửa") setId(button, "usecase-edit");
      });
    }

    const prototype = root.querySelector("#prototype");
    if (prototype) {
      setId(prototype.querySelector(".prototype-frame"), "prototype-iframe");
      setDataId(prototype.querySelector("#prototype-uc"), "prototype-related-usecases");
      setDataId(prototype.querySelector("#prototype-comments"), "prototype-business-comments");
      setId(prototype.querySelector(".proto-comment-search"), "prototype-comment-search");
      each(prototype, ".proto-row", (row) => {
        const code = row.querySelector(".proto-uc-badge")?.textContent?.trim() || hash(row.textContent);
        setDataId(row, `prototype-usecase-${code}`);
      });
      each(prototype, ".proto-comment", (comment) => setDataId(comment, `prototype-comment-${comment.dataset.commentId || hash(comment.textContent)}`));
    }

    each(root, "#dc-list article", (comment) => {
      const id = comment.id.replace(/^dc-note-/, "") || hash(comment.textContent);
      setDataId(comment, `design-comment-${id}`);
    });

    const ia = root.querySelector("#ia");
    if (ia) {
      setId(ia.querySelector(".ia-toolbar"), "ia-toolbar");
      setId(ia.querySelector(".ia-view-switch"), "ia-view-switch");
      setId(ia.querySelector(".ia-toolbar-bottom input"), "ia-search");
      const selects = ia.querySelectorAll(".ia-toolbar-top select");
      setId(selects[0], "ia-filter-status");
      setId(selects[1], "ia-filter-module");
      setId(ia.querySelector('[aria-label="Nhập Excel"]'), "ia-import-csv");
      setId(ia.querySelector('[aria-label="Xuất Excel"]'), "ia-export-csv");
      setId(ia.querySelector("#ia-side .ia-drawer-head"), "ia-drawer-head");
      setId(ia.querySelector("#ia-side .ia-drawer-body"), "ia-drawer-body");
      setId(ia.querySelector("#ia-side .ia-drawer-actions"), "ia-drawer-actions");
      setId(ia.querySelector("#ia-side .ia-drawer-close"), "ia-drawer-close");
      each(ia, ".ia-function-row:not(.ia-column-head)", (row) => {
        const text = [...row.children].slice(0, 2).map((x) => x.textContent).join("|");
        setDataId(row, `ia-function-${slug(text)}-${hash(text)}`);
      });
    }

    const rules = root.querySelector("#business-rules");
    if (rules) {
      setId(rules.querySelector(".br-demo-switcher"), "br-demo-switcher");
      setId(rules.querySelector(".br-toolbar"), "br-toolbar");
      setId(rules.querySelector("[data-br-add]"), "br-add-rule");
      setId(rules.querySelector(".br-filters"), "br-filters");
      setId(rules.querySelector(".br-search"), "br-search");
      setId(rules.querySelector("[data-br-table]"), "br-table");
      setId(rules.querySelector("[data-br-sidebar]"), "br-sidebar");
      setId(rules.querySelector("[data-br-sidebar-body]"), "br-sidebar-body");
      each(rules, "[data-br-row]", (row) => setDataId(row, `br-row-${row.dataset.brRow}`));
      each(rules, ".br-sidebar [data-br-edit]", (button) => setId(button, "br-detail-edit"));
      each(rules, ".br-sidebar [data-br-create-cr]", (button) => setId(button, "br-detail-create-cr"));
      each(rules, ".br-sidebar [data-br-close]", (button) => setId(button, "br-detail-close"));
      each(rules, ".br-edit-shell", (form) => setId(form, "br-edit-form"));
    }

    const cr = root.querySelector("#cr");
    if (cr) {
      setId(cr.querySelector("[data-cr-subtabs]"), "cr-tabs");
      setId(cr.querySelector('[data-cr-pane="list"]'), "cr-list-pane");
      setId(cr.querySelector(".cr-toolbar"), "cr-toolbar");
      setId(cr.querySelector("[data-cr-q]"), "cr-search");
      setId(cr.querySelector("[data-cr-fstatus]"), "cr-filter-status");
      setId(cr.querySelector("[data-cr-fsource]"), "cr-filter-source");
      setId(cr.querySelector("[data-cr-new]"), "cr-create");
      setId(cr.querySelector("[data-cr-list]"), "cr-list");
      setId(cr.querySelector("[data-cr-detail]"), "cr-detail");
      each(cr, "[data-cr-select]", (row) => setDataId(row, `cr-row-${row.dataset.crSelect}`));
      setId(cr.querySelector('[data-cr-pane="audit"]'), "cr-audit-pane");
      setId(cr.querySelector('[data-cr-pane="versions"]'), "cr-versions-pane");
    }
  }

  function mapPrototype(doc) {
    if (!doc?.documentElement) return;
    setId(doc.querySelector(".ds-sidebar"), "smt-sidebar");
    setId(doc.querySelector(".ds-nav"), "smt-primary-nav");
    setId(doc.querySelector("[data-ds-search-trigger]"), "smt-search-trigger");
    setId(doc.querySelector("[data-ds-search-dialog]"), "smt-search-dialog");
    setId(doc.querySelector('[data-ux-theme-menu]'), "smt-theme-menu");
    setId(doc.querySelector('[data-ds-language-menu]'), "smt-language-menu");
    setId(doc.querySelector('[data-ds-account-menu]'), "smt-account-menu");
    setId(doc.querySelector('[data-view="cases"]'), "smt-cases-workspace");
    setId(doc.querySelector('[data-view="cases"] .ds-workspace-header'), "smt-cases-header");
    setId(doc.querySelector('[data-action="reload-cases"]'), "smt-cases-reload");
    setId(doc.querySelector('[data-action="create-case"]'), "smt-case-create");
    setId(doc.querySelector('[data-case-search]'), "smt-case-search");
    setId(doc.querySelector('[data-case-state-filter]'), "smt-case-filter-stage");
    setId(doc.querySelector('[data-case-scenario-filter]'), "smt-case-filter-scenario");
    setId(doc.querySelector('[data-case-fault-filter]'), "smt-case-filter-fault");
    setId(doc.querySelector('[data-case-view-tabs]'), "smt-case-view-toggle");
    setId(doc.querySelector('[data-ds-pagination]'), "smt-case-pagination");
    setId(doc.querySelector('[data-view="case-detail"]'), "smt-case-detail");
    setId(doc.querySelector('[data-view="case-detail"] [data-action="back-to-cases"]'), "smt-case-breadcrumb");
    setId(doc.querySelector('[data-view="case-detail"] [data-action="detail-history"]'), "smt-case-history");
    setId(doc.querySelector('[data-video-panel]'), "smt-video-panel");
    setId(doc.querySelector('[data-action="manage-videos"]'), "smt-video-manage");
    setId(doc.querySelector('[data-action="video-play-toggle"]'), "smt-video-play");
    setId(doc.querySelector('[data-action="video-jump-impact"]'), "smt-video-impact");
    setId(doc.querySelector('[data-ux-grid-timeline]'), "smt-video-timeline");
    setId(doc.querySelector('[data-video-panel] .ux-video-controls'), "smt-video-controls");
    setId(doc.querySelector('[data-ux-step-panel="1"]'), "smt-analysis-workspace");
    setId(doc.querySelector('[data-ux-step-panel="2"]'), "smt-analysis-summary");
    setId(doc.querySelector('[data-ux-step-panel="3"]'), "smt-analysis-evidence");
    setId(doc.querySelector('[data-ux-step-panel="4"]'), "smt-analysis-report");
    setId(doc.querySelector('[data-ux-step1-charts]'), "smt-analysis-candidates");
    setId(doc.querySelector('[data-ux-step3-body]'), "smt-analysis-factors");
    setId(doc.querySelector('[data-action="open-agent-panel"]'), "smt-agent-open");
    setId(doc.querySelector('[data-agent-panel]'), "smt-agent-panel");
    setId(doc.querySelector('[data-agent-panel] input, [data-agent-panel] textarea'), "smt-agent-input");
    setId(doc.querySelector('[data-agent-panel] [data-action="send-agent-message"]'), "smt-agent-send");
    setId(doc.querySelector('[data-ux-manage-videos]'), "smt-dialog-manage-videos");
    setId(doc.querySelector('[data-ux-reanalyse-layer]'), "smt-dialog-reanalyse");
    setId(doc.querySelector('[data-ux-lib-pane="catalog"]'), "smt-dialog-scenario-picker");
    each(doc, "tr[data-case-row]", (row) => {
      const id = row.dataset.caseId || row.querySelector("code")?.textContent?.trim() || hash(row.textContent);
      setDataId(row, `smt-case-row-${slug(id)}`);
    });
    each(doc, "[data-case-card]", (card) => {
      const id = card.dataset.caseId || card.querySelector("code")?.textContent?.trim() || hash(card.textContent);
      setDataId(card, `smt-case-card-${slug(id)}`);
    });
    each(doc, ".ux-cam-tile[data-cam-tile]", (tile) => setDataId(tile, `smt-video-stage-${tile.dataset.camTile}`));
  }

  function watchPrototype(frame) {
    const apply = () => {
      try {
        const doc = frame.contentDocument;
        if (!doc) return;
        mapPrototype(doc);
        if (!doc.documentElement.dataset.componentIdsObserved) {
          doc.documentElement.dataset.componentIdsObserved = "true";
          new MutationObserver(() => mapPrototype(doc)).observe(doc.body || doc.documentElement, { childList: true, subtree: true });
        }
      } catch (_) { /* Cross-origin frames are intentionally ignored. */ }
    };
    frame.addEventListener("load", apply);
    apply();
  }

  function init() {
    mapShell();
    document.querySelectorAll(".prototype-frame").forEach(watchPrototype);
    new MutationObserver(() => mapShell()).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
