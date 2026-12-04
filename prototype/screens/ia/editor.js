(() => {
  let resolveIARows;
  window.iaRowsReady = new Promise((resolve) => (resolveIARows = resolve));
  const $ = (s) => document.querySelector(s),
    make = window.HubUI.el,
    button = (text, fn) => window.HubUI.button(text, fn, "ia-btn");
  const screens = {
    "SCR-CASE-DETAIL": "Chi tiết vụ việc",
    "SCR-CASE-LIST": "Danh sách vụ việc",
    "SCR-CUSTOMER-NOTIFY": "Thông báo khách hàng",
    "SCR-ACTIVITY-LOG": "Lịch sử hoạt động",
  };
  // IA links to the containing Flow; node-level links remain in the Flow workspace.
  const flows = {
    "flow-root-1794464204170": "Quy trình sử dụng AMS",
    "flow-1794474233100": "Chọn tình huống tai nạn",
    "flow-1794477623257": "Chốt tỷ lệ tăng giảm",
    "flow-1794478651525": "Chọn bằng chứng",
    "flow-1794480363925": "Soạn báo cáo",
    "flow-1794480472029": "Soạn và gửi thông báo cho khách hàng",
    "flow-1794475935012": "Tạo hồ sơ mới, điền thông tin & tải video",
    "flow-1794476152933": "Tự tìm & chọn tình huống va chạm thủ công",
    "flow-1794476918425": "Chọn 1 tình huống từ gợi ý của AI",
    "flow-1794477451920": "Thương lượng tỷ lệ lỗi",
    "flow-ai-chat-actions": "AI Chat: trả lời hoặc thực hiện thao tác",
  };
  let rows = [],
    progressState = {},
    query = "",
    moduleFilter = "",
    statusFilter = "",
    ownerFilter = "",
    blockerOnly = false,
    missingOnly = false,
    viewMode = "tree",
    activeHeaderFilter = null;
  const IA_COLS_KEY = "hub-ia-columns";
  let visibleCols = [...(window.progressModel?.DEFAULT_COLUMNS || [
    "function", "description", "uc", "screens", "flows", "status", "overall", "fe", "be", "qa", "owner", "blocker", "note",
  ])];
  try {
    const savedCols = JSON.parse(localStorage.getItem(IA_COLS_KEY) || "null");
    if (Array.isArray(savedCols) && savedCols.length) visibleCols = savedCols;
  } catch {}
  ["feOwner", "beOwner", "qaOwner", "progressNote"].forEach((colId) => {
    if (!visibleCols.includes(colId)) visibleCols.push(colId);
  });
  const collapsed = new Set();
  const IA_COL_WIDTHS_KEY = "business-hub-ia-col-widths-v1";
  const IA_EXCEL_COL_WIDTHS_KEY = "business-hub-ia-excel-col-widths-v1";
  const IA_EXCEL_ROW_HEIGHTS_KEY = "business-hub-ia-excel-row-heights-v1";
  const IA_EXCEL_PROGRESS_MERGES_KEY = "business-hub-ia-excel-progress-merges-v1";
  let colWidths = {};
  let excelColWidths = {};
  let excelRowHeights = {};
  let progressMerges = [];
  let excelSelection = null;
  let excelSelecting = false;
  try { colWidths = JSON.parse(localStorage.getItem(IA_COL_WIDTHS_KEY) || "{}"); } catch {}
  try { excelColWidths = JSON.parse(localStorage.getItem(IA_EXCEL_COL_WIDTHS_KEY) || "{}"); } catch {}
  try { excelRowHeights = JSON.parse(localStorage.getItem(IA_EXCEL_ROW_HEIGHTS_KEY) || "{}"); } catch {}
  function applyColWidths(host) {
    if (!host) return;
    Object.entries(colWidths).forEach(([k, v]) => {
      if (v) host.style.setProperty(`--ia-col-${k}`, v);
    });
  }
  function saveColWidths() {
    try { localStorage.setItem(IA_COL_WIDTHS_KEY, JSON.stringify(colWidths)); } catch {}
    hubStore?.save?.("ia-col-widths", colWidths);
  }
  function saveExcelColWidths() {
    try { localStorage.setItem(IA_EXCEL_COL_WIDTHS_KEY, JSON.stringify(excelColWidths)); } catch {}
    hubStore?.save?.("ia-excel-col-widths", excelColWidths);
  }
  function saveExcelRowHeights() {
    try { localStorage.setItem(IA_EXCEL_ROW_HEIGHTS_KEY, JSON.stringify(excelRowHeights)); } catch {}
    hubStore?.save?.("ia-excel-row-heights", excelRowHeights);
  }
  function saveProgressMerges() {
    try { localStorage.setItem(IA_EXCEL_PROGRESS_MERGES_KEY, JSON.stringify(progressMerges)); } catch {}
    hubStore?.save?.("ia-progress-merges", progressMerges);
  }
  function getRowProgress(r) {
    const pm = window.progressModel;
    const fnId = r?.functionId || pm?.normalizeFunctionId?.(r);
    const raw = (fnId && progressState[fnId]) || {};
    const fallbackStatus = r?.status === "Xong" ? "Đã hoàn thành" : (r?.status || "Chưa làm");
    const norm = pm
      ? pm.normalizeProgress({ ...raw, status: raw.status || fallbackStatus })
      : { status: fallbackStatus, fe: 0, be: 0, qa: 0, overallOverride: null, owner: "", feOwner: "", beOwner: "", qaOwner: "", progressNote: "", blocker: "", updatedAt: "" };
    const overall = pm ? pm.calculateOverall(norm) : 0;
    return { fnId, ...norm, overall };
  }
  function statusPillClass(status) {
    if (status === "Đã hoàn thành" || status === "Xong") return "is-done";
    if (status === "Đang làm") return "is-doing";
    if (status === "Có nguy cơ trễ") return "is-risk";
    if (status === "Bị chặn") return "is-blocked";
    return "";
  }
  function renderPctCell(pct, isOverride = false) {
    const wrap = make("div", "ia-pct-cell");
    const top = make("div", "ia-pct-top");
    top.append(make("span", "", `${pct}%`));
    if (isOverride) top.append(make("span", "ia-pct-badge", "BA"));
    const bar = make("div", "ia-pct-bar");
    const fill = make("div", `ia-pct-fill${pct >= 100 ? " is-done" : pct >= 50 ? "" : pct > 0 ? " is-warn" : ""}`);
    fill.style.width = `${pct}%`;
    bar.append(fill);
    wrap.append(top, bar);
    return wrap;
  }
  function renderProgressCell(colId, row, prog, isExcel = false) {
    if (colId === "uc" || colId === "screens" || colId === "flows") {
      if (isExcel) return linkCell(row, colId);
      const wrapper = make("div", "ia-row-links");
      wrapper.append(linkCell(row, colId));
      return wrapper;
    }
    if (colId === "status") {
      return make("span", `ia-status-pill ${statusPillClass(prog.status)}`, `● ${prog.status}`);
    }
    if (colId === "overall") return renderPctCell(prog.overall, prog.overallOverride !== null);
    if (colId === "fe") return renderPctCell(prog.fe);
    if (colId === "be") return renderPctCell(prog.be);
    if (colId === "qa") return renderPctCell(prog.qa);
    if (colId === "owner") return make("span", "", prog.owner || "—");
    if (colId === "feOwner") return make("span", "", prog.feOwner || "—");
    if (colId === "beOwner") return make("span", "", prog.beOwner || "—");
    if (colId === "qaOwner") return make("span", "", prog.qaOwner || "—");
    if (colId === "progressNote") return make("span", "", prog.progressNote || "—");
    if (colId === "blocker") {
      return make("span", prog.blocker ? "ia-blocker-cell" : "ia-blocker-empty", prog.blocker || "—");
    }
    if (colId === "note") return make("span", "ia-note", row.note || "—");
    if (colId === "updatedAt") return make("span", "", prog.updatedAt || "—");
    return make("span", "", "—");
  }
  function renderProgressSummary(visible) {
    const host = $("#ia-progress-summary");
    if (!host) return;
    const items = visible.map((r) => getRowProgress(r));
    const total = items.length;
    const done = items.filter((p) => p.status === "Đã hoàn thành").length;
    const avg = (key) => (total ? Math.round(items.reduce((s, p) => s + (p[key] || 0), 0) / total) : 0);
    const blocked = items.filter((p) => p.status === "Bị chặn" || Boolean(p.blocker)).length;
    const cards = [
      { label: "Tổng chức năng", value: String(total), cls: "" },
      { label: "Đã hoàn thành", value: `${done}/${total}`, cls: "is-done" },
      { label: "Tiến độ tổng thể", value: `${avg("overall")}%`, cls: "" },
      { label: "FE", value: `${avg("fe")}%`, cls: "" },
      { label: "BE", value: `${avg("be")}%`, cls: "" },
      { label: "Đang bị chặn", value: String(blocked), cls: blocked ? "is-blocked" : "" },
    ];
    host.replaceChildren(
      ...cards.map((c) => {
        const card = make("div", `ia-summary-card ${c.cls}`.trim());
        card.append(make("span", "ia-summary-label", c.label), make("strong", "ia-summary-value", c.value));
        return card;
      }),
    );
  }
  function refreshOwnerFilter() {
    const sel = $("#ia-filter-owner");
    if (!sel) return;
    const owners = [...new Set(
      rows.flatMap((r) => {
        const p = getRowProgress(r);
        return [p.owner, p.feOwner, p.beOwner, p.qaOwner].filter(Boolean);
      }),
    )].sort();
    window.HubUI?.fillSelect(sel, owners, "Tất cả owner");
  }
  function openColumnsDialog() {
    const pm = window.progressModel;
    if (!pm) return;
    const selected = new Set(visibleCols);
    const { dialog, open, close } = window.HubUI.createDialog({
      className: "ia-cols-dialog",
      html: `<div class="hub-picker__head"><h3>Cột hiển thị</h3><button type="button" class="hub-icon-button picker-close" data-close aria-label="Đóng">×</button></div>
        <div class="ia-cols-grid"></div>
        <div class="ia-cols-actions">
          <button type="button" class="btn" data-cols-default>Mặc định</button>
          <button type="button" class="btn primary" data-cols-apply>Áp dụng</button>
        </div>`,
    });
    const grid = dialog.querySelector(".ia-cols-grid");
    const drawChecks = () => {
      grid.replaceChildren();
      pm.ALL_COLUMNS.forEach((col) => {
        const lbl = make("label", "ia-cols-item");
        const cb = make("input");
        cb.type = "checkbox";
        cb.checked = col.fixed || selected.has(col.id);
        cb.disabled = Boolean(col.fixed);
        cb.onchange = () => {
          if (cb.checked) selected.add(col.id);
          else selected.delete(col.id);
        };
        lbl.append(cb, make("span", "", col.label));
        grid.append(lbl);
      });
    };
    drawChecks();
    dialog.querySelector("[data-cols-default]").onclick = () => {
      selected.clear();
      pm.DEFAULT_COLUMNS.forEach((id) => selected.add(id));
      drawChecks();
    };
    dialog.querySelector("[data-cols-apply]").onclick = async () => {
      visibleCols = pm.ALL_COLUMNS.map((c) => c.id).filter((id) => id === "function" || id === "description" || selected.has(id));
      try { localStorage.setItem(IA_COLS_KEY, JSON.stringify(visibleCols)); } catch {}
      await hubStore?.save?.(IA_COLS_KEY, visibleCols);
      close();
      render();
    };
    open();
  }
  function readInitial() {
    let previous = ["", "", ""];
    return [
      ...document.querySelectorAll("#ia .ia-sheet .table-row:not(.table-head)"),
    ].map((row) => {
      const cells = [...row.children].map((e) => e.innerText.trim());
      for (let i = 0; i < 3; i++) {
        if (cells[i]) {
          if (cells[i] !== previous[i])
            for (let k = i + 1; k < 3; k++) previous[k] = "";
          previous[i] = cells[i];
        } else cells[i] = previous[i];
      }
      const all = cells[5] || "";
      return {
        levels: cells.slice(0, 4),
        description: cells[4],
        uc: [
          ...new Set(
            [...all.matchAll(/UC-(\d{2})(?:\/(\d{2}))?/g)].flatMap((x) =>
              [x[1], x[2]].filter(Boolean).map((n) => "UC-" + n),
            ),
          ),
        ],
        screens: Object.keys(screens).filter((id) => all.includes(id)),
        flows: [],
      };
    });
  }
  const persist = () => hubStore.save("ia", rows),
    missing = (r) => !r.uc?.length || !r.screens?.length || !r.flows?.length;
  function catalog(type) {
    return type === "uc"
      ? Object.fromEntries(
          Object.entries(UC_DATA).map(([id, v]) => [id, v.title]),
        )
      : type === "screens"
        ? screens
      : flows;
  }
  function pick(row, type, done) {
    const ids = (row[type] ??= []);
    const titles = { uc: "Gắn use case", screens: "Gắn màn hình", flows: "Gắn flow" };
    window.HubUI.openPickerDialog({
      title: titles[type] || "Gắn liên kết",
      className: "ia-picker",
      listClassName: "ia-picker-options",
      emptyText: "Không tìm thấy mục phù hợp.",
      items: () => Object.entries(catalog(type))
        .filter(([id]) => !ids.includes(id))
        .map(([id, label]) => ({ id, label })),
      renderItem: (item, select) => button(`${item.id} · ${item.label}`, select),
      onSelect: (item) => {
        ids.push(item.id);
        done();
      },
    });
  }
  function sideUC(id) {
    const side = $("#ia-side");
    side.hidden = false;
    side.replaceChildren(
      window.HubUI.compactUC(id, {
        onBack: () => (side.hidden = true),
        backClassName: "ia-back-button",
        backLabel: "Đóng chi tiết use case",
      }),
    );
  }
  function linkCell(row, type) {
    const td = make("div", "ia-link-cell"),
      wrap = make("div", "ia-chips"),
      ids = row[type] || [];
    ids.forEach((id) => {
      const chip = make("span", "ia-chip-wrap " + type);
      chip.draggable = true;
      chip.ondragstart = (e) => {
        e.dataTransfer.setData(
          "application/json",
          JSON.stringify({ type, id, index: rows.indexOf(row) }),
        );
        e.dataTransfer.effectAllowed = "move";
      };
      const label = type === "flows" ? catalog(type)[id] || id : id;
      const b = button(label, (e) => {
        e?.stopPropagation?.();
        if (type === "uc") sideUC(id);
        else if (type === "screens") openScreen(id);
        else showView("flow");
      });
      b.classList.add("ia-chip", type);
      b.title = catalog(type)[id] || id;
      const remove = button("×", async (e) => {
        e.stopPropagation();
        const ok = await window.HubUI.confirmDialog({
          title: "Xác nhận bỏ liên kết",
          message: `Bỏ liên kết “${label}” khỏi chức năng “${row.levels[3] || "này"}”?`,
          confirmLabel: "Bỏ liên kết",
        });
        if (!ok) return;
        const i = ids.indexOf(id);
        if (i < 0) return;
        ids.splice(i, 1);
        if (!(await persist())) ids.splice(i, 0, id);
        render();
      });
      remove.className = "ia-chip-remove";
      remove.setAttribute("aria-label", "Bỏ liên kết " + id);
      chip.append(b, remove);
      wrap.append(chip);
    });
    wrap.ondragover = (e) => {
      if (e.dataTransfer.types.includes("application/json")) e.preventDefault();
    };
    wrap.ondrop = async (e) => {
      e.preventDefault();
      e.stopPropagation();
      try {
        const item = JSON.parse(e.dataTransfer.getData("application/json"));
        if (item.type !== type || ids.includes(item.id)) return;
        const source = rows[item.index]?.[type],
          index = source?.indexOf(item.id);
        if (index === undefined || index < 0) return;
        source.splice(index, 1);
        ids.push(item.id);
        if (!(await persist())) {
          ids.pop();
          source.splice(index, 0, item.id);
        }
        render();
      } catch (err) {
        console.warn(err);
      }
    };
    const add = button("+", (e) => {
      e?.stopPropagation?.();
      pick(row, type, async () => {
        if (!(await persist())) ids.pop();
        render();
      });
    });
    add.classList.add("ia-link-add");
    add.classList.add("ia-hover-add");
    add.setAttribute(
      "aria-label",
      "Gắn " + { uc: "use case", screens: "màn hình", flows: "flow" }[type],
    );
    wrap.append(add);
    td.append(wrap);
    return td;
  }
  function drawer(row) {
    const side = $("#ia-side");
    side.hidden = false;
    side.replaceChildren();
    const draft = structuredClone(row);
    draft.uc ??= [];
    draft.screens ??= [];
    draft.flows ??= [];
    const head = make("div", "ia-drawer-head hub-drawer__header");
    const iaName = draft.levels?.[3] || "Chức năng IA";
    head.append(
      make("h3", "", "Sửa chức năng"),
      window.HubUI.button("+ Tạo CR", () =>
        window.crApi?.openCreateModal({
          title: `Cập nhật chức năng IA: ${iaName}`,
          description: draft.description || "",
          source: "Tự phát hiện",
          items: [{ artefact_type: "Dòng IA", artefact_id: iaName }],
        }),
      ),
      window.HubUI.iconButton("×", "Đóng drawer", () => (side.hidden = true), "hub-icon-button ia-drawer-close"),
    );
    const body = make("div", "ia-drawer-body hub-drawer__body");
    const actions = make("div", "ia-drawer-actions hub-drawer__actions");
    side.append(head, body, actions);
    function input(label, value, update, large = false) {
      const control = window.HubUI.field(label, value, { multiline: large, className: "ia-drawer-field", onInput: update });
      body.append(control.root);
    }
    ["Module", "Sub module", "Nhóm chức năng", "Chức năng"].forEach((name, i) =>
      input(name, draft.levels[i], (v) => (draft.levels[i] = v)),
    );
    input("Mô tả", draft.description, (v) => (draft.description = v), true);
    for (const type of ["uc", "screens", "flows"]) {
      const title = { uc: "Use case", screens: "Màn hình", flows: "Flow" }[
        type
      ];
      const group = make("div", "ia-drawer-links");
      group.append(make("strong", "", title));
      const list = make("div", "ia-chips");
      const draw = () => {
        list.replaceChildren();
        draft[type].forEach((id) => {
          const chip = make("span", "ia-drawer-chip", id);
          chip.append(
            button("×", () => {
              draft[type] = draft[type].filter((x) => x !== id);
              draw();
            }),
          );
          list.append(chip);
        });
        list.append(button("+ Gắn", () => pick(draft, type, draw)));
      };
      draw();
      group.append(list);
      body.append(group);
    }
    const progDraft = getRowProgress(row);
    const statusLabel = make("label", "ia-drawer-field", "Trạng thái"),
      select = make("select");
    (window.progressModel?.STATUSES || ["Chưa làm", "Đang làm", "Đã hoàn thành", "Có nguy cơ trễ", "Bị chặn"]).forEach((v) => {
      select.append(make("option", "", v));
    });
    select.value = progDraft.status || "Chưa làm";
    select.onchange = () => {
      progDraft.status = select.value;
      draft.status = select.value;
    };
    statusLabel.append(select);
    body.append(statusLabel);

    body.append(make("div", "ia-drawer-divider", "Tiến độ & Phụ trách"));
    const pctGrid = make("div", "ia-drawer-grid-3");
    [["FE (%)", "fe"], ["BE (%)", "be"], ["QA (%)", "qa"]].forEach(([lbl, key]) => {
      const f = make("label", "ia-drawer-field", lbl);
      const inp = make("input");
      inp.type = "number";
      inp.min = "0";
      inp.max = "100";
      inp.step = "1";
      inp.value = String(progDraft[key] ?? 0);
      inp.oninput = () => {
        progDraft[key] = inp.value;
        updateAutoOverall();
      };
      f.append(inp);
      pctGrid.append(f);
    });
    body.append(pctGrid);

    const overallRow = make("div", "ia-drawer-overall-row");
    const autoBtn = button("Tự tính", () => {
      progDraft.overallOverride = null;
      overrideInput.value = "";
      overrideInput.disabled = true;
      updateAutoOverall();
    }, progDraft.overallOverride === null ? "btn dark" : "btn");
    const overrideBtn = button("Điều chỉnh tổng thể", () => {
      overrideInput.disabled = false;
      if (progDraft.overallOverride === null) {
        progDraft.overallOverride = window.progressModel?.calculateOverall(progDraft) ?? 0;
        overrideInput.value = String(progDraft.overallOverride);
      }
      autoBtn.className = "btn";
      overrideBtn.className = "btn dark";
      overrideInput.focus();
    }, progDraft.overallOverride !== null ? "btn dark" : "btn");
    const overrideInput = make("input");
    overrideInput.type = "number";
    overrideInput.min = "0";
    overrideInput.max = "100";
    overrideInput.step = "1";
    overrideInput.disabled = progDraft.overallOverride === null;
    overrideInput.value = progDraft.overallOverride !== null ? String(progDraft.overallOverride) : "";
    overrideInput.setAttribute("aria-label", "Phần trăm tổng thể điều chỉnh");
    overrideInput.oninput = () => (progDraft.overallOverride = overrideInput.value);
    const overallPreview = make("span", "muted", "");
    function updateAutoOverall() {
      const val = window.progressModel?.calculateOverall(progDraft) ?? 0;
      overallPreview.textContent = `Hiển thị: ${val}%`;
      if (progDraft.overallOverride === null) {
        autoBtn.className = "btn dark";
        overrideBtn.className = "btn";
      }
    }
    updateAutoOverall();
    overallRow.append(autoBtn, overrideBtn, overrideInput, overallPreview);
    body.append(overallRow);

    const ownerGrid = make("div", "ia-drawer-grid-2");
    [["Owner chung", "owner"], ["Owner FE", "feOwner"], ["Owner BE", "beOwner"], ["Owner QA", "qaOwner"]].forEach(([lbl, key]) => {
      const f = window.HubUI.field(lbl, progDraft[key] || "", {
        className: "ia-drawer-field",
        onInput: (v) => (progDraft[key] = v),
      });
      ownerGrid.append(f.root);
    });
    body.append(ownerGrid);

    input("Ghi chú tiến độ", progDraft.progressNote || "", (v) => (progDraft.progressNote = v), true);
    input("Blocker (vấn đề cản trở)", progDraft.blocker || "", (v) => (progDraft.blocker = v), true);
    input("Ghi chú / mã CR", draft.note, (v) => (draft.note = v), true);
    const remove = button("Xóa", async () => {
      const ok = await window.HubUI.confirmDialog({
        title: "Xác nhận xóa chức năng",
        message: `Xóa chức năng “${iaName}” khỏi IA?`,
      });
      if (!ok) return;
      const index = rows.indexOf(row);
      if (index < 0) return;
      const previous = rows.splice(index, 1)[0];
      if (await persist()) {
        side.hidden = true;
        render();
      } else {
        rows.splice(index, 0, previous);
      }
    });
    remove.classList.add("ia-delete-btn");
    actions.append(
      button("Lưu", async () => {
        const index = rows.indexOf(row),
          old = rows[index];
        if (window.progressModel) {
          draft.functionId = draft.functionId || window.progressModel.normalizeFunctionId(draft);
          const norm = window.progressModel.normalizeProgress({
            ...progDraft,
            updatedAt: new Date().toLocaleDateString("vi-VN"),
          });
          progressState = { ...progressState, [draft.functionId]: norm };
          await hubStore?.save?.("progress", progressState);
        }
        rows[index] = draft;
        if (await persist()) {
          refreshOwnerFilter();
          side.hidden = true;
          render();
        } else rows[index] = old;
      }),
      remove,
      button("Hủy", () => (side.hidden = true)),
    );
  }
  function render() {
    const host = $("#ia-table-host");
    host.replaceChildren();
    const visible = rows.filter((r) => {
      const prog = getRowProgress(r);
      const owners = [prog.owner, prog.feOwner, prog.beOwner, prog.qaOwner].filter(Boolean);
      return (
        (!moduleFilter || r.levels[0] === moduleFilter) &&
        (!statusFilter || prog.status === statusFilter) &&
        (!ownerFilter || owners.includes(ownerFilter)) &&
        (!blockerOnly || prog.status === "Bị chặn" || Boolean(prog.blocker)) &&
        (!missingOnly || missing(r)) &&
        [
          ...r.levels,
          r.description,
          ...(r.uc || []),
          ...(r.screens || []),
          ...(r.flows || []),
          r.note || "",
          prog.owner,
          prog.feOwner,
          prog.beOwner,
          prog.qaOwner,
          prog.progressNote,
          prog.blocker,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    });
    renderProgressSummary(visible);
    if (viewMode === "excel") {
      renderExcelView(host, visible);
      return;
    }
    const pm = window.progressModel;
    const colMeta = Object.fromEntries((pm?.ALL_COLUMNS || []).map((c) => [c.id, c.label]));
    const defaultColWidths = {
      function: "220px",
      description: "260px",
      uc: "130px",
      screens: "130px",
      flows: "150px",
      status: "128px",
      overall: "100px",
      fe: "86px",
      be: "86px",
      qa: "86px",
      owner: "120px",
      feOwner: "120px",
      beOwner: "120px",
      qaOwner: "120px",
      progressNote: "180px",
      blocker: "180px",
      note: "140px",
      updatedAt: "105px",
    };
    const treeCols = visibleCols.map((id) => `var(--ia-col-${id}, ${excelColWidths[id] || defaultColWidths[id] || "130px"})`).join(" ");
    host.style.setProperty("--ia-tree-cols", treeCols);
    const columns = make("div", "ia-function-row ia-column-head");
    columns.style.gridTemplateColumns = treeCols;
    visibleCols.forEach((colId, i) => {
      const label = colMeta[colId] || colId;
      const head = make("span", "ia-column-title"),
        grip = make("span", "ia-column-grip");
      head.append(document.createTextNode(label));
      if (colId === "function" || colId === "status") {
        const filterButton = button("⌄", (event) => {
          event.stopPropagation();
          openHeaderFilter(colId === "function" ? "module" : "status", filterButton);
        });
        filterButton.className = "ia-header-filter-button";
        filterButton.setAttribute("aria-label", colId === "function" ? "Lọc module" : "Lọc trạng thái");
        head.append(filterButton);
      }
      grip.title = "Kéo đổi độ rộng cột " + label;
      grip.onpointerdown = (e) => {
        e.preventDefault();
        const start = e.clientX,
          width = head.getBoundingClientRect().width;
        grip.setPointerCapture(e.pointerId);
        grip.onpointermove = (ev) => {
          const next = Math.max(80, Math.round(width + ev.clientX - start)) + "px";
          colWidths[i] = next;
          excelColWidths[colId] = next;
          host.style.setProperty("--ia-col-" + colId, next);
        };
        grip.onpointerup = grip.onpointercancel = () => {
          grip.onpointermove = null;
          saveColWidths();
          saveExcelColWidths();
        };
      };
      head.append(grip);
      columns.append(head);
    });
    host.append(columns);
    const groups = new Map();
    visible.forEach((r) => {
      const names = [
        r.levels[0] || "Chưa phân nhóm",
        r.levels[1] || "Chưa phân nhóm",
        r.levels[2] || "Chưa phân nhóm",
      ];
      let map = groups;
      names.forEach((name, i) => {
        if (!map.has(name)) map.set(name, i === 2 ? [] : new Map());
        if (i === 2) map.get(name).push(r);
        else map = map.get(name);
      });
    });
    const key = (...parts) => JSON.stringify(parts);
    function toggle(name, level, parts, count) {
      const id = key(...parts),
        isClosed = collapsed.has(id),
        b = button("", () => {
          isClosed ? collapsed.delete(id) : collapsed.add(id);
          render();
        });
      b.className = "ia-tree-title ia-tree-level-" + level;
      b.setAttribute("aria-expanded", String(!isClosed));
      b.dataset.path = parts.join(" › ");
      b.append(
        make("span", "ia-tree-arrow", isClosed ? "▸" : "▾"),
        make("span", "ia-tree-name", name),
      );
      const wrap = make("div", "ia-tree-title-wrap"), add = button("+", (event) => { event.stopPropagation(); addHierarchy(parts, level); });
      wrap.classList.add("ia-tree-level-wrap-" + level);
      add.className = "ia-tree-add";
      add.title = `Thêm ${level === 0 ? "sub module" : level === 1 ? "nhóm chức năng" : "chức năng"}`;
      wrap.append(b, add);
      return wrap;
    }
    function functionRow(row) {
      const line = make("div", "ia-function-row");
      line.tabIndex = 0;
      line.onclick = () => drawer(row);
      line.onkeydown = (e) => {
        if (e.key === "Enter" && e.target === line) drawer(row);
      };
      const title = make(
          "div",
          "ia-function-name",
          row.levels[3] || "Chưa đặt tên",
        ),
        desc = make("div", "ia-description", row.description || "—");
      desc.title = row.description;
      line.style.gridTemplateColumns = treeCols;
      const prog = getRowProgress(row);
      visibleCols.forEach((colId) => {
        if (colId === "function") line.append(title);
        else if (colId === "description") line.append(desc);
        else line.append(renderProgressCell(colId, row, prog, false));
      });
      const add = button("+", async (e) => {
        e.stopPropagation();
        closeHeaderFilter();
        const next = {
          levels: [...row.levels.slice(0, 3), ""],
          description: "",
          uc: [],
          screens: [],
          flows: [],
        };
        rows.splice(rows.indexOf(row) + 1, 0, next);
        if (await persist()) {
          render();
          drawer(next);
        } else rows.splice(rows.indexOf(next), 1);
      });
      add.className = "ia-insert-function";
      add.setAttribute("aria-label", "Thêm chức năng phía dưới");
      line.append(add);
      return line;
    }
    for (const [name, subs] of groups) {
      const group = make("section", "ia-group"),
        moduleParts = [name];
      group.append(toggle(name, 0, moduleParts, 0));
      if (!collapsed.has(key(...moduleParts))) {
        const body = make("div", "ia-module-body");
        for (const [sub, children] of subs) {
          const subParts = [name, sub],
            subCount = [...children.values()].reduce(
              (n, items) => n + items.length,
              0,
            ),
            panel = make("div", "ia-sub-panel");
          panel.append(toggle(sub, 1, subParts, subCount));
          if (!collapsed.has(key(...subParts)))
            for (const [child, items] of children) {
              const childParts = [name, sub, child];
              panel.append(toggle(child, 2, childParts, items.length));
              if (!collapsed.has(key(...childParts)))
                items.forEach((row) => panel.append(functionRow(row)));
            }
          body.append(panel);
        }
        group.append(body);
      }
      host.append(group);
    }
    if (!visible.length)
      host.append(make("p", "ia-no-results", "Không có chức năng phù hợp."));
  }
  const excelHeaders = [
    "Module", "Sub module", "Nhóm chức năng", "Chức năng", "Mô tả",
    "Use case", "Màn hình", "Flow", "Trạng thái", "Ghi chú / CR",
  ];
  const csvCell = (value) => {
    const text = Array.isArray(value) ? value.join("; ") : String(value ?? "");
    return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const downloadIaExcel = () => {
    const lines = [excelHeaders.join(",")];
    rows.forEach((row) => lines.push([
      ...(row.levels || []), row.description, row.uc, row.screens, row.flows,
      row.status || "Chưa làm", row.note,
    ].map(csvCell).join(",")));
    const blob = new Blob(["\\ufeff" + lines.join("\\r\\n")], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "ia-function-catalog.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  };
  const parseCsv = (text) => {
    const out = [], row = [];
    let cell = "", quoted = false;
    for (let i = 0; i < text.length; i += 1) {
      const char = text[i], next = text[i + 1];
      if (char === '"' && quoted && next === '"') { cell += '"'; i += 1; }
      else if (char === '"') quoted = !quoted;
      else if ((char === "," || char === "\\t") && !quoted) { row.push(cell); cell = ""; }
      else if ((char === "\\n" || char === "\\r") && !quoted) { if (char === "\\r" && next === "\\n") i += 1; row.push(cell); out.push(row.splice(0)); cell = ""; }
      else cell += char;
    }
    if (cell.length || row.length) { row.push(cell); out.push(row); }
    return out.filter((r) => r.some((v) => v.trim()));
  };
  const importIaExcel = async (file) => {
    const matrix = parseCsv((await file.text()).replace(/^\\ufeff/, ""));
    if (matrix.length < 2) return alert("File Excel chưa có dòng chức năng.");
    const header = matrix[0].map((x) => x.trim().toLowerCase());
    const index = (name) => header.indexOf(name.toLowerCase());
    const get = (cells, name) => cells[index(name)]?.trim() || "";
    const next = matrix.slice(1).map((cells) => ({
      levels: ["Module", "Sub module", "Nhóm chức năng", "Chức năng"].map((name) => get(cells, name)),
      description: get(cells, "Mô tả"),
      uc: get(cells, "Use case").split(/[;\\n]/).map((x) => x.trim()).filter(Boolean),
      screens: get(cells, "Màn hình").split(/[;\\n]/).map((x) => x.trim()).filter(Boolean),
      flows: get(cells, "Flow").split(/[;\\n]/).map((x) => x.trim()).filter(Boolean),
      status: get(cells, "Trạng thái") || "Chưa làm",
      note: get(cells, "Ghi chú / CR"),
    })).filter((row) => row.levels[3] || row.description);
    if (!next.length) return alert("Không tìm thấy chức năng hợp lệ trong file.");
    const ok = await window.HubUI.confirmDialog({
      title: "Xác nhận thay thế IA",
      message: `Thay toàn bộ IA hiện tại bằng ${next.length} dòng từ file?`,
      confirmLabel: "Thay thế",
    });
    if (!ok) return;
    const previous = rows;
    rows = next;
    if (!(await persist())) { rows = previous; return; }
    render();
  };
  const closeHeaderFilter = () => {
    if (!activeHeaderFilter) return;
    activeHeaderFilter.menu.remove();
    document.removeEventListener("pointerdown", activeHeaderFilter.close, true);
    activeHeaderFilter = null;
  };
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeHeaderFilter();
  });
  const openHeaderFilter = (type, anchor) => {
    closeHeaderFilter();
    const menu = make("div", "ia-header-filter");
    const values = type === "module"
      ? ["", ...new Set(rows.map((r) => r.levels[0]).filter(Boolean))]
      : ["", "Chưa làm", "Đang làm", "Xong"];
    values.forEach((value) => {
      const label = value || (type === "module" ? "Tất cả module" : "Tất cả trạng thái");
      const item = button(label, () => {
        if (type === "module") moduleFilter = value;
        else statusFilter = value;
        closeHeaderFilter();
        render();
      });
      item.classList.add("ia-header-filter-item");
      menu.append(item);
    });
    document.body.append(menu);
    const rect = anchor.getBoundingClientRect();
    menu.style.left = `${Math.max(8, rect.left)}px`;
    menu.style.top = `${rect.bottom + 4}px`;
    const close = (event) => { if (!menu.contains(event.target) && event.target !== anchor) closeHeaderFilter(); };
    activeHeaderFilter = { menu, close };
    document.addEventListener("pointerdown", close, true);
  };
  const addModule = async () => {
    closeHeaderFilter();
    const name = prompt("Tên module:");
    if (!name?.trim()) return;
    const next = { levels: [name.trim(), "Sub module mới", "Nhóm chức năng mới", "Chức năng mới"], description: "", uc: [], screens: [], flows: [], status: "Chưa làm", note: "" };
    rows.push(next);
    if (!(await persist())) { rows.pop(); return; }
    render();
    drawer(next);
  };
  const addHierarchy = async (parts, level) => {
    closeHeaderFilter();
    const labels = ["Module", "Sub module", "Nhóm chức năng", "Chức năng"];
    const value = prompt(`Tên ${labels[level].toLowerCase()}:`);
    if (!value?.trim()) return;
    const levels = [...parts];
    levels[level] = value.trim();
    while (levels.length < 4) levels.push(`${labels[levels.length]} mới`);
    const next = { levels, description: "", uc: [], screens: [], flows: [], status: "Chưa làm", note: "" };
    rows.push(next);
    if (!(await persist())) { rows.pop(); return; }
    render();
    drawer(next);
  };
  function selectedExcelIds(visible) {
    if (!excelSelection) return [];
    const ids = visible.map((row) => row.functionId);
    const start = ids.indexOf(excelSelection.anchor);
    const end = ids.indexOf(excelSelection.current);
    if (start < 0 || end < 0) return [];
    return ids.slice(Math.min(start, end), Math.max(start, end) + 1);
  }
  function renderExcelSelectionBar(host, visible) {
    const bar = make("div", "ia-excel-selection-toolbar");
    const selected = selectedExcelIds(visible);
    const label = selected.length
      ? `${selected.length} ô · ${colLabel(excelSelection.column)}`
      : "Bôi chọn các ô tiến độ liên tiếp để gộp";
    bar.append(make("span", "ia-excel-selection-label", label));
    const merge = button("Gộp ô", () => {
      const ids = selectedExcelIds(visible);
      const col = excelSelection?.column;
      const selectedRows = visible.filter((row) => ids.includes(row.functionId));
      const pm = window.progressModel;
      const orderedIds = visible.map((row) => row.functionId);
      if (!pm?.canMergeSelection?.([col], ids, orderedIds) || new Set(selectedRows.map((row) => row.levels[0])).size > 1) {
        alert("Chỉ có thể gộp các ô tiến độ liên tiếp trong cùng module.");
        return;
      }
      const values = selectedRows.map((row) => {
        const prog = getRowProgress(row);
        return col === "overall" ? prog.overall : prog[col] ?? "";
      });
      if (new Set(values.map((value) => String(value))).size > 1 && !confirm("Các ô đang có nội dung khác nhau. Gộp ô sẽ giữ nội dung của dòng đầu tiên. Tiếp tục?")) return;
      progressMerges = pm.addMergeGroup(progressMerges, col, ids);
      excelSelection = null;
      saveProgressMerges();
      render();
    }, "ia-btn");
    merge.disabled = selected.length < 2;
    const split = button("Tách ô", () => {
      const id = selected[0], col = excelSelection?.column;
      if (!id || !col) return;
      progressMerges = window.progressModel?.removeMergeAt(progressMerges, col, id) || progressMerges;
      excelSelection = null;
      saveProgressMerges();
      render();
    }, "ia-btn");
    split.disabled = !selected.some((id) => progressMerges.some((group) => group.column === excelSelection?.column && group.functionIds.includes(id)));
    bar.append(merge, split);
    host.append(bar);
  }
  function colLabel(colId) {
    return window.progressModel?.ALL_COLUMNS?.find((col) => col.id === colId)?.label || colId || "";
  }
  function renderExcelView(host, visible) {
    renderExcelSelectionBar(host, visible);
    const table = document.createElement("table");
    table.className = "ia-excel-view";
    const pm = window.progressModel;
    const colMeta = Object.fromEntries((pm?.ALL_COLUMNS || []).map((c) => [c.id, c.label]));
    const thead = document.createElement("thead"), headRow = document.createElement("tr");
    const excelColKeys = ["_mod", "_sub", "_grp", ...visibleCols];
    ["Module", "Sub module", "Nhóm chức năng", ...visibleCols.map((id) => colMeta[id] || id)].forEach((label, colIdx) => {
      const th = document.createElement("th");
      const key = excelColKeys[colIdx] || String(colIdx);
      th.textContent = label;
      if (excelColWidths[key]) {
        th.style.width = excelColWidths[key];
        th.style.minWidth = excelColWidths[key];
      }
      const grip = document.createElement("span");
      grip.className = "ia-excel-col-grip";
      grip.title = `Kéo đổi độ rộng cột ${label}`;
      grip.onpointerdown = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const start = e.clientX;
        const width = th.getBoundingClientRect().width;
        grip.setPointerCapture(e.pointerId);
        grip.onpointermove = (ev) => {
          const next = Math.max(80, Math.round(width + ev.clientX - start)) + "px";
          excelColWidths[key] = next;
          th.style.width = next;
          th.style.minWidth = next;
        };
        grip.onpointerup = grip.onpointercancel = () => {
          grip.onpointermove = null;
          saveExcelColWidths();
        };
      };
      th.append(grip);
      headRow.append(th);
    });
    thead.append(headRow); table.append(thead);
    const tbody = document.createElement("tbody");
    const moduleColors = ["ia-excel-module-a", "ia-excel-module-b", "ia-excel-module-c", "ia-excel-module-d"];
    const addCellButton = (cell, label, parts, level) => {
            const add = button("+", (event) => { event.stopPropagation(); closeHeaderFilter(); addHierarchy(parts, level); });
      add.className = "ia-excel-cell-add";
      add.title = label;
      cell.append(add);
    };
    let moduleIndex = -1;
    const moduleGroups = [];
    visible.forEach((row) => {
      const module = row.levels[0] || "Chưa phân nhóm";
      let group = moduleGroups.find((item) => item.name === module);
      if (!group) { group = { name: module, rows: [] }; moduleGroups.push(group); }
      group.rows.push(row);
    });
    moduleGroups.forEach((moduleGroup) => {
      moduleIndex += 1;
      const moduleClass = moduleColors[moduleIndex % moduleColors.length];
      const subGroups = [];
      moduleGroup.rows.forEach((row) => {
        const name = row.levels[1] || "Chưa phân nhóm";
        let group = subGroups.find((item) => item.name === name);
        if (!group) { group = { name, rows: [] }; subGroups.push(group); }
        group.rows.push(row);
      });
      const moduleRowSpan = moduleGroup.rows.length;
      let moduleWritten = false;
      subGroups.forEach((subGroup, subIndex) => {
        const groupGroups = [];
        subGroup.rows.forEach((row) => {
          const name = row.levels[2] || "Chưa phân nhóm";
          let group = groupGroups.find((item) => item.name === name);
          if (!group) { group = { name, rows: [] }; groupGroups.push(group); }
          group.rows.push(row);
        });
        let subWritten = false;
        groupGroups.forEach((functionGroup) => {
          functionGroup.rows.forEach((row, rowIndex) => {
            const tr = document.createElement("tr");
            const fnKey = row.functionId || row.levels.join("›");
            if (excelRowHeights[fnKey]) tr.style.height = excelRowHeights[fnKey];
            const subRowPalette = [
              ["#f4f8ff", "#edf5ff", "#e7f1ff"],
              ["#f3fbf6", "#eaf8ef", "#e2f4e9"],
              ["#fffaf0", "#fff5df", "#ffefd0"],
              ["#faf7fd", "#f4effb", "#eee7f8"],
            ];
            tr.style.setProperty("--ia-sub-row-bg", subRowPalette[moduleIndex % 4][0]);
            if (!moduleWritten) { const td = document.createElement("td"); td.rowSpan = moduleRowSpan; td.textContent = moduleGroup.name; td.className = `ia-excel-module ${moduleClass}`; addCellButton(td, "Thêm Sub module", [moduleGroup.name], 1); tr.append(td); moduleWritten = true; }
            if (!subWritten) { const td = document.createElement("td"); td.rowSpan = subGroup.rows.length; td.textContent = subGroup.name; td.className = `ia-excel-sub ${moduleClass}`; addCellButton(td, "Thêm nhóm chức năng", [moduleGroup.name, subGroup.name], 2); tr.append(td); subWritten = true; }
            if (rowIndex === 0) { const td = document.createElement("td"); td.rowSpan = functionGroup.rows.length; td.textContent = functionGroup.name; td.className = `ia-excel-group ${moduleClass}`; addCellButton(td, "Thêm chức năng", [moduleGroup.name, subGroup.name, functionGroup.name], 3); tr.append(td); }
            const prog = getRowProgress(row);
            visibleCols.forEach((colId) => {
              if (colId === "function") {
                const fn = document.createElement("td");
                fn.textContent = row.levels[3] || "Chưa đặt tên";
                fn.className = "ia-excel-function ia-excel-leaf ia-sticky-col-fn";
                const add = button("+", (event) => { event.stopPropagation(); closeHeaderFilter(); const index = rows.indexOf(row); const next = { levels: [...row.levels.slice(0, 3), "Chức năng mới"], description: "", uc: [], screens: [], flows: [], status: "Chưa làm", note: "" }; rows.splice(index + 1, 0, next); persist().then((ok) => { if (ok) { render(); drawer(next); } else rows.splice(rows.indexOf(next), 1); }); });
                add.className = "ia-excel-add"; add.title = "Thêm chức năng";
                const rowGrip = document.createElement("span");
                rowGrip.className = "ia-excel-row-grip";
                rowGrip.title = "Kéo đổi chiều cao dòng";
                rowGrip.onclick = (e) => e.stopPropagation();
                rowGrip.onpointerdown = (e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const startY = e.clientY;
                  const startH = tr.getBoundingClientRect().height;
                  rowGrip.setPointerCapture(e.pointerId);
                  rowGrip.onpointermove = (ev) => {
                    const nextH = Math.max(40, Math.round(startH + ev.clientY - startY)) + "px";
                    excelRowHeights[fnKey] = nextH;
                    tr.style.height = nextH;
                  };
                  rowGrip.onpointerup = rowGrip.onpointercancel = () => {
                    rowGrip.onpointermove = null;
                    saveExcelRowHeights();
                  };
                };
                fn.append(add, rowGrip); tr.append(fn);
              } else if (colId === "description") {
                const desc = document.createElement("td");
                desc.className = "ia-excel-leaf ia-sticky-col-desc";
                desc.textContent = row.description || "—";
                tr.append(desc);
              } else {
                let mergeGroup = progressMerges.find((group) => group.column === colId && group.functionIds.includes(row.functionId));
                const visibleIds = mergeGroup ? mergeGroup.functionIds.filter((id) => visible.some((item) => item.functionId === id)) : [];
                const positions = visibleIds.map((id) => visible.findIndex((item) => item.functionId === id)).sort((a, b) => a - b);
                const contiguous = positions.length === mergeGroup?.functionIds.length && positions.every((value, index) => index === 0 || value === positions[index - 1] + 1);
                if (!contiguous) mergeGroup = null;
                if (mergeGroup && visibleIds[0] !== row.functionId) return;
                const td = document.createElement("td");
                td.className = "ia-excel-leaf";
                if (mergeGroup) {
                  td.rowSpan = visibleIds.length;
                  td.classList.add("ia-excel-merged");
                  td.title = "Đã gộp ô · Bấm Tách ô để hoàn tác";
                }
                if (window.progressModel?.MERGEABLE_COLUMNS?.has(colId)) {
                  td.dataset.mergeColumn = colId;
                  td.dataset.functionId = row.functionId;
                  td.onpointerdown = (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    excelSelecting = true;
                    excelSelection = { column: colId, anchor: row.functionId, current: row.functionId };
                    td.setPointerCapture?.(event.pointerId);
                    td.classList.add("is-selected");
                  };
                  td.onpointerenter = () => {
                    if (!excelSelecting || excelSelection?.column !== colId) return;
                    excelSelection.current = row.functionId;
                    const selected = new Set(selectedExcelIds(visible));
                    table.querySelectorAll("td[data-merge-column]").forEach((cell) => cell.classList.toggle("is-selected", selected.has(cell.dataset.functionId) && cell.dataset.mergeColumn === colId));
                  };
                }
                td.append(renderProgressCell(colId, row, prog, true));
                tr.append(td);
              }
            });
            tr.onclick = (event) => { if (!excelSelecting && !event.target.closest("td[data-merge-column]")) drawer(row); };
            tbody.append(tr);
          });
        });
      });
    });
    table.onpointerup = () => {
      if (!excelSelecting) return;
      excelSelecting = false;
      render();
    };
    table.append(tbody);
    if (!visible.length) host.append(make("p", "ia-no-results", "Không có chức năng phù hợp."));
    else host.append(table);
  }
  document.addEventListener("DOMContentLoaded", async () => {
    const original = readInitial(),
      ia = $("#ia"),
      sheet = ia.querySelector(".ia-sheet"),
      actions = make("div", "ia-toolbar"),
      search = make("input");
    search.placeholder = "Tìm mã, tên hoặc mô tả…";
    search.oninput = () => {
      query = search.value.trim().toLowerCase();
      render();
    };
    const module = make("select"),
      all = make("option", "", "Tất cả module");
    module.id = "ia-filter-module";
    module.className = "ia-filter";
    all.value = "";
    module.append(all);
    const status = make("select");
    status.id = "ia-filter-status";
    status.className = "ia-filter";
    ["Tất cả trạng thái", ...(window.progressModel?.STATUSES || ["Chưa làm", "Đang làm", "Đã hoàn thành", "Có nguy cơ trễ", "Bị chặn"])].forEach((s, i) => {
      const o = make("option", "", s);
      o.value = i ? s : "";
      status.append(o);
    });
    const ownerSelect = make("select");
    ownerSelect.id = "ia-filter-owner";
    ownerSelect.className = "ia-filter";
    ownerSelect.innerHTML = '<option value="">Tất cả owner</option>';
    ownerSelect.onchange = () => {
      ownerFilter = ownerSelect.value;
      render();
    };
    status.onchange = () => {
      statusFilter = status.value;
      render();
    };
    module.onchange = () => {
      moduleFilter = module.value;
      render();
    };
    const expand = button("Mở / thu tất cả", () => {
      const names = [
        ...new Set(rows.map((r) => r.levels[0] || "Chưa phân nhóm")),
      ].map((n) => JSON.stringify([n]));
      if (names.every((n) => collapsed.has(n))) collapsed.clear();
      else names.forEach((n) => collapsed.add(n));
      render();
    });
    const exportExcel = button("↓", downloadIaExcel);
    exportExcel.title = "Xuất IA dạng CSV, mở được bằng Excel";
    exportExcel.setAttribute("aria-label", "Xuất Excel");
    exportExcel.classList.add("ia-excel-btn");
    const importExcel = button("↑", () => fileInput.click());
    importExcel.title = "Nhập IA từ CSV/Excel đã lưu dạng CSV";
    importExcel.setAttribute("aria-label", "Nhập Excel");
    importExcel.classList.add("ia-excel-btn");
    const fileInput = make("input");
    fileInput.type = "file";
    fileInput.accept = ".csv,.tsv,text/csv,text/tab-separated-values,application/vnd.ms-excel";
    fileInput.hidden = true;
    fileInput.onchange = async () => { if (fileInput.files?.[0]) await importIaExcel(fileInput.files[0]); fileInput.value = ""; };
    const viewSwitch = make("div", "ia-view-switch");
    const treeView = button("Cây", () => { viewMode = "tree"; treeView.classList.add("active"); excelView.classList.remove("active"); render(); });
    const excelView = button("Excel", () => { viewMode = "excel"; excelView.classList.add("active"); treeView.classList.remove("active"); render(); });
    treeView.classList.add("active");
    viewSwitch.append(treeView, excelView);
    const addModuleButton = button("+ Module", addModule);
    addModuleButton.classList.add("ia-add-module");
    const importMarkdown = button("Nhập Markdown", () => window.HubMarkdownImport?.open?.({
      type: "ia",
      getCurrent: async () => rows,
      getReferences: async () => ({
        usecases: new Set(window.useCaseImportApi?.ids?.() || []),
        ia: new Set(rows.map((item) => item.functionId)),
        flowNodes: new Set(typeof FLOW_NODE_NAMES !== "undefined" ? Object.keys(FLOW_NODE_NAMES) : []),
        rules: new Set((window.businessRulesApi?.list?.() || []).map((item) => item.id)),
        flows: new Set((window.flowData || []).map((item) => item.id)),
      }),
      onCommit: async (next) => window.HubMarkdownImport.commitLinked("ia", next),
    }));
    importMarkdown.classList.add("ia-markdown-import");
    const counts = make("div", "ia-counts");
    counts.id = "ia-counts";
    const toolbarTop = make("div", "ia-toolbar-top");
    const toolbarBottom = make("div", "ia-toolbar-bottom");
    const allFilter = button("Tất cả", () => { missingOnly = false; blockerOnly = false; blockerFilter.classList.remove("active"); render(); }, "ia-filter-button active");
    const missingFilter = button("Thiếu liên kết", () => { missingOnly = !missingOnly; missingFilter.classList.toggle("active", missingOnly); render(); }, "ia-filter-button");
    const blockerFilter = button("Có blocker", () => { blockerOnly = !blockerOnly; blockerFilter.classList.toggle("active", blockerOnly); render(); }, "ia-filter-button");
    blockerFilter.id = "ia-filter-blocker";
    const columnsBtn = button("Cột hiển thị", openColumnsDialog, "ia-btn");
    columnsBtn.id = "ia-columns-btn";
    const head = ia.querySelector(":scope > .view-head");
    const backBtn = head.querySelector(":scope > .btn");
    const headActions = make("div", "ia-head-actions");
    importExcel.textContent = "Nhập Excel";
    exportExcel.textContent = "Xuất CSV";
    headActions.append(importMarkdown, importExcel, exportExcel, addModuleButton);
    if (backBtn) headActions.append(backBtn);
    head.append(headActions);
    toolbarTop.append(viewSwitch, allFilter, missingFilter, blockerFilter, status, ownerSelect, module, columnsBtn, expand, counts);
    toolbarBottom.append(search, fileInput);
    actions.append(toolbarTop, toolbarBottom);
    const summaryHost = make("div", "ia-progress-summary");
    summaryHost.id = "ia-progress-summary";
    const wrap = make("div", "ia-workspace"),
      host = make("div", "ia-sheet");
    host.id = "ia-table-host";
    const side = make("aside", "ia-side hub-drawer");
    side.id = "ia-side";
    side.hidden = true;
    wrap.append(host, side);
    sheet.replaceWith(summaryHost, actions, wrap);
    const iaVersion = "ia-catalog-20261204-v8";
    const savedIa = await hubStore.load("ia", null);
    rows = localStorage.getItem(iaVersion)
      ? (savedIa || original)
      : structuredClone(window.IA_CANONICAL_ROWS || original);
    if (!localStorage.getItem(iaVersion)) {
      await hubStore.save("ia", rows);
      localStorage.setItem(iaVersion, "true");
    }
    // Additive migration: preserve the user's IA rows/progress, but attach the
    // canonical AI Chat entry point to an older persisted chat row.
    const chatRow = rows.find((row) =>
      row.levels?.some((level) => /Trao đổi|Hỏi đáp/.test(String(level))) &&
      row.levels?.some((level) => /AI Chat/.test(String(level)))
    );
    if (chatRow) {
      const next = {
        uc: [...new Set([...(chatRow.uc || []), "UC-23"])],
        screens: [...new Set([...(chatRow.screens || []), "SCR-CASE-DETAIL"])],
        flows: [...new Set([...(chatRow.flows || []), "flow-ai-chat-actions"])],
      };
      if (JSON.stringify(next) !== JSON.stringify({ uc: chatRow.uc || [], screens: chatRow.screens || [], flows: chatRow.flows || [] })) {
        Object.assign(chatRow, next);
        await persist();
      }
    }
    const savedProgress = await hubStore.load("progress", {});
    if (savedProgress && typeof savedProgress === "object") progressState = savedProgress;
    const savedColsStore = await hubStore.load(IA_COLS_KEY, null);
    if (Array.isArray(savedColsStore) && savedColsStore.length) visibleCols = savedColsStore;
    const savedWidths = await hubStore.load("ia-col-widths", colWidths);
    if (savedWidths && typeof savedWidths === "object") {
      colWidths = { ...colWidths, ...savedWidths };
      try { localStorage.setItem(IA_COL_WIDTHS_KEY, JSON.stringify(colWidths)); } catch {}
    }
    const savedExcelCols = await hubStore.load("ia-excel-col-widths", excelColWidths);
    if (savedExcelCols && typeof savedExcelCols === "object") {
      excelColWidths = { ...excelColWidths, ...savedExcelCols };
      try { localStorage.setItem(IA_EXCEL_COL_WIDTHS_KEY, JSON.stringify(excelColWidths)); } catch {}
    }
    const savedExcelRows = await hubStore.load("ia-excel-row-heights", excelRowHeights);
    if (savedExcelRows && typeof savedExcelRows === "object") {
      excelRowHeights = { ...excelRowHeights, ...savedExcelRows };
      try { localStorage.setItem(IA_EXCEL_ROW_HEIGHTS_KEY, JSON.stringify(excelRowHeights)); } catch {}
    }
    const savedProgressMerges = await hubStore.load("ia-progress-merges", null);
    if (Array.isArray(savedProgressMerges)) progressMerges = savedProgressMerges;
    applyColWidths(host);
    const usedFunctionIds = new Set();
    rows.forEach((r) => {
      r.uc ??= [];
      r.screens ??= [];
      r.flows ??= [];
      if (window.progressModel?.normalizeFunctionId) {
        r.functionId = window.progressModel.normalizeFunctionId(r, usedFunctionIds);
      }
    });
    resolveIARows(rows);
    [...new Set(rows.map((r) => r.levels[0]).filter(Boolean))].forEach((name) =>
      module.append(make("option", "", name)),
    );
    refreshOwnerFilter();
    render();
  });
})();
