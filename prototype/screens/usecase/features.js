(() => {
  const groupsDefault = {
    "Tài khoản và truy cập": [22, 33],
    "Quản lý vụ việc": [1, 2, 3, 17, 24, 26, 27, 34, 36],
    "Phân tích và chọn chart": [
      4, 5, 6, 7, 8, 23, 29, 30, 31, 32, 39, 40, 41, 42, 44,
    ],
    "Chứng cứ và căn cứ tham khảo": [9, 10, 11, 37],
    "Báo cáo và thương lượng": [12, 13, 14, 15, 16, 25, 28, 38, 43],
    "Theo dõi và chất lượng": [18, 19, 20, 21, 35],
  };
  let groups = {},
    ucOverrides = {},
    currentUC = "UC-05";
  const defaultRuleIds = {};
  const getRuleIds = (id) => [...(ucOverrides[id]?.businessRuleIds || UC_DATA[id]?.businessRuleIds || defaultRuleIds[id] || [])];
  const getRules = () => window.businessRulesApi?.list?.() || [];
  const normalize = (value) => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const ruleStatus = (rule) => ({ approved: ["Đã duyệt", "approved"], draft: ["Nháp", "draft"], retired: ["Hết hiệu lực", "retired"] }[rule?.status] || ["Không tìm thấy", "missing"]);
  const openRuleSidebar = (id) => { const api = window.businessRulesApi; if (!api) return; document.querySelectorAll('.uc-br-chip').forEach((chip) => chip.classList.toggle('is-active', chip.textContent.trim().startsWith(id))); if (api.get(id)) api.openFromUC(id, { ucId: currentUC }); else api.missing?.(id, { fromUC: true }); };
  document.addEventListener('business-rule-sidebar-closed', () => document.querySelectorAll('.uc-br-chip').forEach((chip) => chip.classList.remove('is-active')));
  function ruleChip(id, { edit = false, onRemove } = {}) {
    const rule = getRules().find((item) => item.id === id);
    const wrap = el("span", "uc-br-chip-wrap");
    const chip = btn("", () => openRuleSidebar(id), `uc-br-chip${rule ? ` uc-br-chip--${rule.status}` : " uc-br-chip--missing"}`);
    chip.title = rule?.description || `Không tìm thấy ${id}`;
    const label = rule ? `${rule.id} · ${rule.title}` : `Không tìm thấy ${id}`;
    chip.append(el("i", "uc-br-dot"), el("span", "", label));
    if (rule?.status === "retired") chip.append(el("small", "uc-br-chip-state", "Hết hiệu lực"));
    wrap.append(chip);
    if (edit && onRemove) wrap.append(btn("×", onRemove, "uc-br-remove"));
    return wrap;
  }
  function renderRuleReferences(parent, ids, { edit = false, setIds } = {}) {
    const item = el("div", "uc-read-field uc-business-rules-field"), box = el("div", "uc-br-chips");
    item.append(el("span", "uc-read-label", "Business rules"), box);
    let current = [...ids];
    const redraw = () => { box.replaceChildren(); if (!current.length) { box.append(el("span", "uc-read-empty", "Chưa gắn business rule")); } current.forEach((id) => box.append(ruleChip(id, edit ? { edit: true, onRemove: () => { current = current.filter((x) => x !== id); setIds?.(current); redraw(); } } : {}))); if (edit) renderRulePicker(box, current, (next) => { current = next; setIds?.(current); redraw(); }); };
    redraw();
    parent.append(item);
    return () => [...current];
  }
  function renderRulePicker(parent, ids, onChange) {
    const picker = el("div", "uc-br-picker"), input = el("input"), list = el("div", "uc-br-suggestions");
    list.hidden = true;
    input.placeholder = "Chọn hoặc tìm theo mã, tên business rule…"; input.setAttribute("aria-label", "Tìm business rule"); picker.append(input, list); parent.append(picker);
    let active = -1;
    const draw = () => { const q = normalize(input.value); const matches = getRules().filter((r) => !q || normalize(`${r.id} ${r.title}`).includes(q)).slice(0, 12); list.replaceChildren(); if (!matches.length) { list.append(el("span", "uc-br-no-match", "Không tìm thấy rule")); list.append(btn("+ Tạo rule mới", () => window.showView?.("business-rules"), "uc-br-create")); return; } matches.forEach((r, i) => { const row = btn("", () => { if (ids.includes(r.id)) return; onChange([...ids, r.id]); input.value = ""; list.hidden = true; input.focus(); }, "uc-br-suggestion"); row.innerHTML = `<span><b>${r.id} · ${r.title}</b><small>${r.description}</small></span><em>${ids.includes(r.id) ? "Đã gắn" : ruleStatus(r)[0]}</em>`; row.classList.toggle("is-attached", ids.includes(r.id)); row.classList.toggle("is-active", i === active); list.append(row); }); };
    input.addEventListener("input", () => { active = -1; list.hidden = false; draw(); }); input.addEventListener("focus", () => { list.hidden = false; draw(); }); input.addEventListener("keydown", (e) => { const rows = [...list.querySelectorAll(".uc-br-suggestion:not(.is-attached)")]; if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); active = (active + (e.key === "ArrowDown" ? 1 : rows.length - 1)) % Math.max(rows.length, 1); draw(); } else if (e.key === "Enter" && rows[active]) { e.preventDefault(); rows[active].click(); } else if (e.key === "Escape") { list.hidden = true; } });
    document.addEventListener("pointerdown", (e) => {
      if (!picker.isConnected) return;
      if (!picker.contains(e.target)) list.hidden = true;
    });
  }
  const el = window.HubUI.el;
  const btn = (label, action, cls = "btn") => window.HubUI.button(label, action, cls);
  function fields(body) {
    const out = {};
    let current = null;
    body.split("\n").forEach((line) => {
      const m = line.match(/^- \*\*(.+?):\*\*\s*(.*)$/);
      if (m) {
        current = m[1];
        out[current] = m[2];
      } else if (current && line.trim()) {
        const v = line.replace(/^\s*\d+\.\s*/, "").trim();
        out[current] += (out[current] ? "\n" : "") + v;
      }
    });
    return out;
  }
  window.renderCompactUC = function (id) {
    const uc = UC_DATA[id],
      root = el("div", "uc-compact");
    if (!uc) return root;
    const heading = el("h3", "uc-compact-title"),
      identity = el("span", "uc-compact-identity");
    identity.append(
      el("span", "uc-compact-badge", id),
      el("span", "uc-compact-name", uc.title),
    );
    heading.append(identity);
    root.append(heading);
    const data = fields(uc.body),
      used = new Set();
    function group(title, keys) {
      const found = keys.filter((k) => Object.hasOwn(data, k));
      if (!found.length) return;
      const card = el("section", "uc-form-card uc-read-card");
      card.append(el("h3", "", title));
      found.forEach((key) => {
        used.add(key);
        const field = el("div", "uc-read-field");
        field.append(el("span", "uc-read-label", key));
        if (key === "Main flow") {
          const list = el("ol", "uc-read-steps");
          data[key]
            .split("\n")
            .filter(Boolean)
            .forEach((line) => list.append(el("li", "", line)));
          field.append(list);
        } else if (/^(Primary|Secondary) actor$/.test(key)) {
          const chips = el("div", "uc-read-chips");
          data[key]
            .split(/[;\n]/)
            .map((v) => v.trim())
            .filter(Boolean)
            .forEach((v) => chips.append(el("span", "uc-read-chip", v)));
          field.append(chips);
        } else
          field.append(
            el("p", "uc-read-value", data[key] || "Chưa có thông tin"),
          );
        card.append(field);
      });
      root.append(card);
    }
    group("Tổng quan", ["Mục tiêu"]);
    group("Tác nhân & lợi ích", [
      "Primary actor",
      "Secondary actor",
      ...Object.keys(data).filter((x) => /stakeholder/i.test(x)),
    ]);
    group("Điều kiện", ["Precondition", "Trigger"]);
    group("Kịch bản", [
      "Main flow",
      "Alternative flow",
      "Exception flow",
      "Postcondition",
    ]);
    group(
      "Thông tin bổ sung",
      Object.keys(data).filter((k) => !used.has(k) && k !== "Business rules"),
    );
    const ruleCard = el("section", "uc-form-card uc-read-card");
    ruleCard.append(el("h3", "", "Business rules"));
    renderRuleReferences(ruleCard, getRuleIds(id));
    root.append(ruleCard);
    return root;
  };
  function bodyFromFields(data) {
    return Object.entries(data).filter(([k]) => k !== "Business rules")
      .map(([k, v]) =>
        k === "Business rules"
          ? ""
          : k === "Main flow"
            ? `- **${k}:**\n` +
            v
              .split("\n")
              .filter((x) => x.trim())
              .map((x, i) => `  ${i + 1}. ${x.trim()}`)
              .join("\n")
            : `- **${k}:** ${v}`,
      )
      .join("\n");
  }
  const collapsedFolders = new Set(["Quản lý vụ việc"]);
  function renderGroups() {
    const list = document.querySelector(".uc-list");
    let search = list.querySelector("input");
    if (!search) {
      search = el("input");
      search.placeholder = "Tìm mã hoặc tên…";
      search.setAttribute("aria-label", "Tìm mã hoặc tên");
    }
    const query = search.value.toLowerCase();
    list.replaceChildren();
    const toolbar = el("div", "uc-list-toolbar");
    toolbar.append(search, btn("+ Thư mục", addFolder, "btn uc-folder-add"));
    list.append(toolbar);
    for (const [folder, ids] of Object.entries(groups)) {
      const validIds = ids.filter((id) => UC_DATA[id]);
      const group = el("section", "uc-folder");
      const head = btn("", () => {
        collapsedFolders.has(folder)
          ? collapsedFolders.delete(folder)
          : collapsedFolders.add(folder);
        renderGroups();
      }, "uc-group");
      head.append(
        el("span", "", (collapsedFolders.has(folder) ? "▸ " : "▾ ") + folder),
        el("span", "uc-group-count", String(validIds.length)),
      );
      head.addEventListener("dragover", (e) => e.preventDefault());
      head.addEventListener("drop", async (e) => {
        e.preventDefault();
        const id = e.dataTransfer.getData("text/plain");
        if (!UC_DATA[id]) return;
        Object.values(groups).forEach((arr) => {
          const i = arr.indexOf(id);
          if (i >= 0) arr.splice(i, 1);
        });
        ids.push(id);
        await hubStore.save("folders", groups);
        renderGroups();
      });
      group.append(head);
      const items = el("div", "uc-folder-items");
      items.hidden = collapsedFolders.has(folder);
      ids.forEach((id, index) => {
        if (!UC_DATA[id]) return;
        const wrap = el("div", "uc-item-wrap");
        const b = btn("", () => {
          currentUC = id;
          openUseCase(id);
          renderGroups();
        }, "uc-item");
        b.append(
          el("span", "uc-item-code", id),
          el("span", "uc-item-name", UC_DATA[id].title),
        );
        b.title = id + " · " + UC_DATA[id].title;
        b.hidden = !b.title.toLowerCase().includes(query);
        b.dataset.uc = id;
        b.draggable = true;
        b.classList.toggle("active", id === currentUC);
        b.addEventListener("dragstart", (e) =>
          e.dataTransfer.setData("text/plain", id),
        );
        const add = btn("+", () => addUC(folder, index + 1), "uc-insert");
        add.title = "Thêm use case";
        add.setAttribute("aria-label", "Thêm use case sau " + id);
        wrap.append(b, add);
        items.append(wrap);
      });
      if (!validIds.length)
        items.append(
          btn("+ Thêm use case", () => addUC(folder, 0), "uc-empty-add"),
        );
      group.append(items);
      list.append(group);
    }
    search.oninput = () =>
      list
        .querySelectorAll(".uc-item")
        .forEach(
          (x) =>
          (x.hidden = !x.title
            .toLowerCase()
            .includes(search.value.toLowerCase())),
        );
  }
  async function addFolder() {
    const name = prompt("Tên thư mục use case:")?.trim();
    if (!name || groups[name]) return;
    groups[name] = [];
    await hubStore.save("folders", groups);
    renderGroups();
  }
  async function addUC(folder, index) {
    const title = "Use case mới";
    const nums = [...Object.keys(UC_DATA), ...Object.keys(ucOverrides)]
      .map((x) => Number(x.slice(3)))
      .filter(Number.isFinite);
    const id = "UC-" + String(Math.max(0, ...nums) + 1).padStart(2, "0");
    ucOverrides[id] = {
      title,
      body: "- **Mục tiêu:** \n- **Primary actor:** \n- **Secondary actor:** \n- **Precondition:** \n- **Trigger:** \n- **Main flow:**\n- **Alternative flow:** \n- **Exception flow:** \n- **Postcondition:** \n- **Business rules:** \n- **NFR:** \n- **Open issues:** ",
    };
    if (!(await hubStore.save("usecases", ucOverrides))) return;
    Object.assign(UC_DATA, { [id]: ucOverrides[id] });
    groups[folder].splice(index, 0, id);
    await hubStore.save("folders", groups);
    currentUC = id;
    renderGroups();
    openUseCase(id);
    editUC(id);
  }
  function matchesFor(target) {
    return Object.entries({ ...DEFAULT_FLOW_LINKS, ...flowOverrides }).filter(
      ([node, v]) => FLOW_NODE_NAMES[node] && v.uc?.includes(target),
    );
  }
  function renderRightRail(id, { editMode = false } = {}) {
    const rail = document.querySelector(".uc-right-rail");
    if (!rail) return;
    rail.replaceChildren();
    const matches = matchesFor(id),
      screenIds = new Set();
    matches.forEach(([, v]) => (v.screen || []).forEach((x) => screenIds.add(x)));
    function linkGroup(name) {
      const group = el("div", "uc-link-group");
      group.append(el("span", "uc-read-label", name));
      const chips = el("div", "uc-link-chips");
      group.append(chips);
      rail.append(group);
      return chips;
    }
    const flows = linkGroup("Flow");
    const flowMatches = new Map();
    matches.forEach(([node]) => {
      const label = FLOW_NODE_NAMES[node] || "";
      const flowName = label.split(" · ")[0] || label;
      if (flowName && !flowMatches.has(flowName)) flowMatches.set(flowName, node);
    });
    if (flowMatches.size)
      flowMatches.forEach((node, flowName) =>
        flows.append(btn(flowName, () => showView("flow"), "uc-link-chip")),
      );
    else flows.append(el("span", "uc-read-empty", "Chưa liên kết"));
    flows.classList.toggle("is-scrollable", flows.querySelectorAll(".uc-link-chip").length > 5);

    const ia = linkGroup("Dòng IA");
    ia.append(el("span", "uc-read-empty", "Đang tải…"));
    (window.iaRowsReady || hubStore.load("ia", [])).then((rows) => {
      if (!ia.isConnected) return;
      ia.querySelector(".uc-read-empty")?.remove();
      const found = rows.filter((row) => row.uc?.includes(id));
      if (!found.length) ia.append(el("span", "uc-read-empty", "Chưa liên kết"));
      else
        found.forEach((row) =>
          ia.append(
            btn(row.levels?.[3] || "Chức năng", () => showView("ia"), "uc-link-chip"),
          ),
        );
      ia.classList.toggle("is-scrollable", ia.querySelectorAll(".uc-link-chip").length > 5);
    });

    const screen = linkGroup("Màn hình");
    if (screenIds.size)
      screenIds.forEach((x) =>
        screen.append(btn(x, () => openScreen(x), "uc-link-chip uc-link-screen")),
      );
    else screen.append(el("span", "uc-read-empty", "Chưa liên kết"));
    screen.classList.toggle("is-scrollable", screen.querySelectorAll(".uc-link-chip").length > 5);

    const crGroup = linkGroup("CR liên quan");
    const relatedCRs = (window.crApi?.list?.() || []).filter((c) =>
      (c.items || []).some((it) => it.artefact_type === "Use case" && it.artefact_id === id),
    );
    if (relatedCRs.length)
      relatedCRs.forEach((c) =>
        crGroup.append(btn(`${c.code} · ${c.title}`, () => showView("cr"), "uc-link-chip")),
      );
    else crGroup.append(el("span", "uc-read-empty", "Chưa có dữ liệu"));
    crGroup.classList.toggle("is-scrollable", crGroup.querySelectorAll(".uc-link-chip").length > 5);

    if (editMode) {
      rail.append(
        el(
          "p",
          "uc-rail-note",
          "Flow, IA, màn hình và CR được liên kết tự động từ nơi sử dụng, không sửa tại đây.",
        ),
      );
    }
  }
  const baseOpen = openUseCase;
  openUseCase = function (id, navigate = true) {
    const browser = document.querySelector(".uc-browser");
    browser?.classList.remove("uc-is-editing");
    const detail = document.querySelector(".uc-detail");
    detail._editAbort?.abort();
    detail._editCleanup?.();
    detail._editCleanup = null;
    detail.classList.remove("uc-form-active");
    currentUC = id;
    baseOpen(id, navigate);
    const data = fields(UC_DATA[id].body);
    detail.replaceChildren();
    detail.classList.add("uc-read-active");
    detail.append(
      el("div", "uc-breadcrumb", `Use Case Storyboard / Quy trình sử dụng AMS / ${id}`),
    );

    const header = el("header", "uc-view-head"),
      identity = el("div", "uc-read-identity");
    identity.append(el("span", "uc-badge", id), el("h2", "", UC_DATA[id].title));
    const headerActions = el("div", "uc-form-actions");
    headerActions.append(
      btn(
        "+ Tạo CR",
        () =>
          window.crApi?.openCreateModal({
            title: `Cập nhật ${id} · ${UC_DATA[id].title}`,
            source: "Tự phát hiện",
            items: [{ artefact_type: "Use case", artefact_id: id }],
          }),
        "btn",
      ),
      btn("Sửa", () => editUC(id), "btn uc-primary"),
    );
    header.append(identity, headerActions);
    detail.append(header);

    const meta = el("div", "uc-read-meta");
    ["Mức", "Phạm vi"].forEach((key) => {
      if (data[key]) {
        const pill = el("span", "uc-meta-pill");
        pill.append(el("b", "", key + ":"), document.createTextNode(" " + data[key]));
        meta.append(pill);
      }
    });
    const missing = [];
    if (!matchesFor(id).length) missing.push("Flow");
    const statusPill = el(
      "span",
      `uc-meta-pill ${missing.length ? "uc-meta-warn" : "uc-meta-ok"}`,
    );
    statusPill.append(
      el("span", "uc-status-dot"),
      document.createTextNode(
        missing.length ? `Thiếu liên kết: ${missing.join(", ")}` : "Đã đủ liên kết",
      ),
    );
    meta.append(statusPill);
    detail.append(meta);

    const sheet = el("div", "uc-sheet");
    detail.append(sheet);
    const used = new Set();
    function section(name, keys, extraClass = "") {
      const present = keys.filter((k) => Object.hasOwn(data, k));
      if (!present.length && !extraClass.includes("uc-rules-sec")) return null;
      const sec = el("section", `uc-sec ${extraClass}`.trim());
      sec.append(el("h3", "uc-sec-title", name));
      sheet.append(sec);
      return sec;
    }
    function field(parent, key, boxClass = "") {
      if (!parent || !(key in data)) return;
      used.add(key);
      const item = el("div", `uc-read-field ${boxClass}`.trim());
      item.append(el("span", "uc-read-label", key));
      const text = data[key] || "Chưa có thông tin";
      if (key === "Main flow") {
        const list = el("ol", "uc-read-steps");
        const steps = [
          ...text.matchAll(/(?:^|\s)(\d+)\.\s*(.*?)(?=\s+\d+\.\s*|$)/g),
        ]
          .map((m) => m[2].trim())
          .filter(Boolean);
        (steps.length ? steps : text.split("\n").filter(Boolean)).forEach((line) =>
          list.append(el("li", "", line)),
        );
        item.append(list);
      } else if (/^(Primary|Secondary) actor$/.test(key)) {
        const chips = el("div", "uc-read-chips");
        text
          .split(/\n|;/)
          .map((x) => x.trim())
          .filter(Boolean)
          .forEach((value) => chips.append(el("span", "uc-read-chip", value)));
        item.append(chips);
      } else item.append(el("p", "uc-read-value", text));
      parent.append(item);
    }

    let s = section("Tổng quan", ["Mục tiêu"]);
    field(s, "Mục tiêu");

    const stakeholderKeys = Object.keys(data).filter((k) => /stakeholder/i.test(k));
    s = section("Đối tượng liên quan", ["Primary actor", "Secondary actor", ...stakeholderKeys]);
    if (s) {
      const wrap = el("div", "uc-sec-stack");
      const grid = el("div", "uc-grid-2");
      field(grid, "Primary actor");
      field(grid, "Secondary actor");
      wrap.append(grid);
      stakeholderKeys.forEach((k) => field(wrap, k));
      s.append(wrap);
    }

    s = section("Điều kiện", ["Precondition", "Trigger", "Postcondition"]);
    if (s) {
      const grid = el("div", "uc-grid-3");
      field(grid, "Precondition");
      field(grid, "Trigger");
      field(grid, "Postcondition");
      s.append(grid);
    }

    s = section("Kịch bản", ["Main flow", "Alternative flow", "Exception flow"]);
    if (s) {
      field(s, "Main flow");
      if ("Alternative flow" in data || "Exception flow" in data) {
        const grid = el("div", "uc-grid-2");
        field(grid, "Alternative flow", "uc-flow-box uc-flow-alt");
        field(grid, "Exception flow", "uc-flow-box uc-flow-exc");
        s.append(grid);
      }
    }

    s = section("Đảm bảo và yêu cầu", ["Đảm bảo tối thiểu", "Đảm bảo khi thành công", "NFR"]);
    if (s) {
      const stack = el("div", "uc-sec-stack");
      ["Đảm bảo tối thiểu", "Đảm bảo khi thành công", "NFR"].forEach((k) => field(stack, k));
      s.append(stack);
    }

    s = section("Open issues", ["Open issues"], "uc-sec-yellow");
    field(s, "Open issues");

    const rest = Object.keys(data).filter(
      (k) => !used.has(k) && !["Business rules", "Mức", "Phạm vi"].includes(k),
    );
    s = section("Thông tin bổ sung", rest);
    if (s) {
      const stack = el("div", "uc-sec-stack");
      rest.forEach((k) => field(stack, k));
      s.append(stack);
    }

    const ruleSec = section("Business rules", [], "uc-rules-sec");
    if (ruleSec) {
      const ruleWrap = el("div", "uc-br-chips");
      const rIds = getRuleIds(id);
      if (!rIds.length) ruleWrap.append(el("span", "uc-read-empty", "Chưa gắn business rule"));
      else rIds.forEach((rid) => ruleWrap.append(ruleChip(rid)));
      ruleSec.append(ruleWrap);
    }

    renderRightRail(id, { editMode: false });
  };
  window.openCurrentUseCaseRuleSidebar = () => { if (currentUC === "UC-05" && getRuleIds(currentUC).length) openRuleSidebar(getRuleIds(currentUC)[0]); };
  function editUC(id) {
    const browser = document.querySelector(".uc-browser"),
      detail = document.querySelector(".uc-detail"),
      original = fields(UC_DATA[id].body),
      inputs = {};
    window.businessRulesApi?.close?.();
    browser?.classList.add("uc-is-editing");
    let dirty = false;
    detail.replaceChildren();
    detail.classList.remove("uc-read-active");
    detail.classList.add("uc-form-active");

    const guard = (e) => {
      if (dirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", guard);
    detail._editCleanup = () =>
      window.removeEventListener("beforeunload", guard);
    const close = () => {
      window.removeEventListener("beforeunload", guard);
      browser?.classList.remove("uc-is-editing");
      detail.classList.remove("uc-form-active");
      openUseCase(id);
    };

    const editBar = el("header", "uc-edit-bar"),
      barLeft = el("div", "uc-edit-bar-left"),
      barRight = el("div", "uc-edit-bar-right"),
      dirtyChip = el("span", "uc-dirty-chip", "0 trường đã đổi");
    barLeft.append(
      el("span", "uc-badge", id),
      el("span", "uc-edit-status-txt", "Đang sửa"),
      dirtyChip,
    );

    const crLabel = el("label", "uc-cr-inline"),
      crSelect = el("select");
    crSelect.setAttribute("aria-label", "Ghi vào CR");
    const openCRs = (window.crApi?.list?.() || []).filter((c) => c.status === "Mở");
    crSelect.innerHTML =
      '<option value="">Không gắn CR</option>' +
      openCRs.map((c) => `<option value="${c.code}">${c.code} · ${c.title}</option>`).join("");
    if (window.hubActiveCR && openCRs.some((c) => c.code === window.hubActiveCR)) {
      crSelect.value = window.hubActiveCR;
    }
    crLabel.append(document.createTextNode("Ghi vào CR"), crSelect);

    const verLabel = el("label", "uc-ver-check"),
      verCheck = el("input");
    verCheck.type = "checkbox";
    verLabel.append(verCheck, document.createTextNode("Chốt phiên bản khi lưu"));

    const errBanner = el("div", "uc-error-banner");
    errBanner.hidden = true;
    const titleErr = el("div", "uc-field-error");
    titleErr.hidden = true;

    const title = el("input");
    title.value = UC_DATA[id].title;
    title.setAttribute("aria-label", "Tên use case");

    const saveBtn = btn(
      "Lưu thay đổi",
      async () => {
        errBanner.hidden = true;
        titleErr.hidden = true;
        title.classList.remove("uc-input-invalid");
        const cleanTitle = title.value.trim();
        if (!cleanTitle) {
          title.classList.add("uc-input-invalid");
          titleErr.textContent = "Tên use case không được để trống.";
          titleErr.hidden = false;
          errBanner.textContent = "Vui lòng kiểm tra lại các trường bắt buộc trước khi lưu.";
          errBanner.hidden = false;
          title.focus();
          return;
        }
        const values = {};
        Object.keys(original).forEach(
          (k) => (values[k] = inputs[k]?.() ?? original[k]),
        );
        Object.keys(inputs).forEach((k) => {
          if (k !== "Business rules" && !(k in values)) values[k] = inputs[k]();
        });
        const next = {
          title: cleanTitle,
          body: bodyFromFields(values),
          businessRuleIds: inputs["Business rules"]?.() || [],
        };
        const prevCR = window.hubActiveCR;
        if (crSelect.value) window.hubActiveCR = crSelect.value;
        const updated = { ...ucOverrides, [id]: next };
        const ok = await hubStore.save("usecases", updated);
        window.hubActiveCR = prevCR;
        if (!ok) {
          errBanner.textContent = "Lưu thất bại. Dữ liệu chưa được ghi lên server — vui lòng thử lại.";
          errBanner.hidden = false;
          return;
        }
        if (verCheck.checked && location.protocol !== "file:") {
          try {
            await fetch("/api/versions", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                artefact_type: "Use case",
                artefact_id: id,
                cr_code: crSelect.value || window.hubActiveCR || "",
                note: `Cập nhật ${id}`,
                snapshot: next,
              }),
            });
            window.crApi?.refresh?.();
          } catch (e) {
            console.warn("Không chốt được phiên bản:", e);
          }
        }
        ucOverrides = updated;
        UC_DATA[id] = next;
        dirty = false;
        window.removeEventListener("beforeunload", guard);
        browser?.classList.remove("uc-is-editing");
        detail.classList.remove("uc-form-active");
        renderGroups();
        openUseCase(id);
      },
      "btn uc-primary",
    );

    const deleteBtn = btn(
      "Xóa",
      async () => {
        if (!confirm(`Xóa ${id} · ${UC_DATA[id]?.title || ""}?`)) return;
        const updated = { ...ucOverrides, [id]: null };
        const ok = await hubStore.save("usecases", updated);
        if (!ok) {
          errBanner.textContent = "Xóa thất bại. Dữ liệu chưa được cập nhật lên server — vui lòng thử lại.";
          errBanner.hidden = false;
          return;
        }
        Object.keys(groups).forEach((folder) => {
          groups[folder] = groups[folder].filter((item) => item !== id);
        });
        await hubStore.save("folders", groups);
        ucOverrides = updated;
        delete UC_DATA[id];
        dirty = false;
        window.removeEventListener("beforeunload", guard);
        browser?.classList.remove("uc-is-editing");
        detail.classList.remove("uc-form-active");
        const nextId = Object.values(groups).flat().find((item) => UC_DATA[item]) || Object.keys(UC_DATA)[0] || null;
        currentUC = nextId;
        renderGroups();
        if (nextId) openUseCase(nextId);
        else {
          detail.replaceChildren();
          renderRightRail(null);
        }
      },
      "btn uc-danger",
    );

    const cancelBtn = btn("Hủy", () => {
      if (!dirty || confirm("Hủy các thay đổi chưa lưu?")) close();
    });

    barRight.append(crLabel, verLabel, deleteBtn, cancelBtn, saveBtn);
    editBar.append(barLeft, barRight);
    detail.append(editBar, errBanner);

    const sheet = el("div", "uc-sheet");
    detail.append(sheet);
    function card(name, extraClass = "") {
      const sec = el("section", `uc-sec ${extraClass}`.trim());
      sec.append(el("h3", "uc-sec-title", name));
      sheet.append(sec);
      return sec;
    }

    const info = card("Thông tin chung"),
      infoRow = el("div", "uc-general-row");
    info.append(infoRow);
    const codeField = el("label", "uc-field");
    codeField.append(el("span", "", "Mã"));
    const codeInput = el("input");
    codeInput.value = id;
    codeInput.readOnly = true;
    codeInput.className = "uc-readonly";
    codeField.append(codeInput);
    infoRow.append(codeField);

    const titleField = el("label", "uc-field");
    titleField.append(el("span", "", "Tên use case"), title, titleErr);
    infoRow.append(titleField);

    const levelField = el("label", "uc-field");
    levelField.append(el("span", "", "Mức"));
    const level = el("select");
    ["User goal", "Summary", "Subfunction"].forEach((v) => {
      const o = el("option", "", v);
      o.selected = (original["Mức"] || "User goal") === v;
      level.append(o);
    });
    levelField.append(level);
    infoRow.append(levelField);
    inputs["Mức"] = () => level.value;

    const scopeField = el("label", "uc-field");
    scopeField.append(el("span", "", "Phạm vi"));
    const scope = el("textarea");
    scope.rows = 1;
    scope.value = original["Phạm vi"] || "";
    scopeField.append(scope);
    info.append(scopeField);
    inputs["Phạm vi"] = () => scope.value.trim();

    const changedCount = () => {
      const n =
        Object.keys(inputs).filter(
          (k) =>
            k !== "Business rules" &&
            (inputs[k]?.() ?? "") !== (original[k] ?? ""),
        ).length + (title.value.trim() !== UC_DATA[id].title ? 1 : 0);
      dirtyChip.textContent = `${n} trường đã đổi`;
    };
    level.addEventListener("input", changedCount);
    scope.addEventListener("input", changedCount);
    title.addEventListener("input", changedCount);
    function field(parent, name, kind = "text") {
      const val = original[name] || "";
      const label = el("label", "uc-field");
      label.append(el("span", "", name));
      if (kind === "steps") {
        const list = el("div", "uc-steps");
        let dragged = null;
        function addStep(value = "") {
          const row = el("div", "uc-step");
          row.draggable = true;
          const handle = el("span", "uc-step-handle", "⋮⋮");
          handle.title = "Kéo để đổi thứ tự";
          const input = el("textarea");
          input.rows = 1;
          input.value = value;
          input.setAttribute("aria-label", "Nội dung bước");
          const resize = () => {
            input.style.height = "auto";
            input.style.height = input.scrollHeight + "px";
          };
          input.addEventListener("input", resize);
          input.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              const next = addStep();
              row.after(next);
              next.querySelector("textarea").focus();
            }
          });
          row.addEventListener("dragstart", () => (dragged = row));
          row.addEventListener("dragover", (e) => e.preventDefault());
          row.addEventListener("drop", (e) => {
            e.preventDefault();
            if (dragged && dragged !== row) row.before(dragged);
            detail.dispatchEvent(new Event("input", { bubbles: true }));
          });
          const rm = btn(
            "×",
            () => {
              row.remove();
              detail.dispatchEvent(new Event("input", { bubbles: true }));
            },
            "uc-step-remove",
          );
          rm.setAttribute("aria-label", "Xóa bước");
          row.append(handle, input, rm);
          requestAnimationFrame(resize);
          return row;
        }
        val
          .split("\n")
          .filter(Boolean)
          .forEach((v) => list.append(addStep(v)));
        label.append(
          list,
          btn(
            "+ Thêm bước",
            () => {
              const row = addStep();
              list.append(row);
              row.querySelector("textarea").focus();
            },
            "uc-add-step",
          ),
        );
        inputs[name] = () =>
          [...list.querySelectorAll("textarea")]
            .map((x) => x.value.trim())
            .filter(Boolean)
            .join("\n");
      } else if (kind === "chips") {
        const box = el("div", "uc-chip-input"),
          entry = el("input");
        entry.placeholder = "Thêm actor, nhấn Enter";
        entry.setAttribute("aria-label", name);
        function chip(value) {
          const c = el("span", "uc-actor-chip", value);
          const rm = btn(
            "×",
            () => {
              c.remove();
              detail.dispatchEvent(new Event("input", { bubbles: true }));
            },
            "uc-chip-remove",
          );
          rm.setAttribute("aria-label", "Xóa actor " + value);
          c.append(rm);
          box.insertBefore(c, entry);
        }
        box.append(entry);
        if (val.trim())
          val
            .split(/\n|;/)
            .map((x) => x.trim())
            .filter(Boolean)
            .forEach(chip);
        entry.onkeydown = (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            if (entry.value.trim()) {
              chip(entry.value.trim());
              entry.value = "";
              detail.dispatchEvent(new Event("input", { bubbles: true }));
            }
          }
        };
        label.append(box);
        inputs[name] = () =>
          [
            ...[...box.querySelectorAll(".uc-actor-chip")].map(
              (x) => x.firstChild.textContent,
            ),
            entry.value.trim(),
          ]
            .filter(Boolean)
            .join("; ");
      } else {
        const input = el("textarea");
        input.rows = 1;
        input.value = val;
        input.setAttribute("aria-label", name);
        const resize = () => {
          input.style.height = "auto";
          input.style.height = input.scrollHeight + "px";
        };
        input.addEventListener("input", resize);
        requestAnimationFrame(resize);
        label.append(input);
        inputs[name] = () => input.value.trim();
      }
      parent.append(label);
    }
    const overview = card("Tổng quan");
    field(overview, "Mục tiêu");

    const actors = card("Đối tượng liên quan"),
      actorStack = el("div", "uc-sec-stack"),
      actorGrid = el("div", "uc-grid-2");
    actorStack.append(actorGrid);
    actors.append(actorStack);
    field(actorGrid, "Primary actor", "chips");
    field(actorGrid, "Secondary actor", "chips");
    const stakeholderKeys = Object.keys(original).filter((k) => /stakeholder/i.test(k));
    (stakeholderKeys.length ? stakeholderKeys : ["Stakeholders & lợi ích"]).forEach((k) =>
      field(actorStack, k),
    );

    const conditions = card("Điều kiện"),
      conditionGrid = el("div", "uc-grid-3");
    conditions.append(conditionGrid);
    field(conditionGrid, "Precondition");
    field(conditionGrid, "Trigger");
    field(conditionGrid, "Postcondition");

    const scenario = card("Kịch bản"),
      scenarioStack = el("div", "uc-sec-stack"),
      altExcGrid = el("div", "uc-grid-2");
    scenario.append(scenarioStack);
    field(scenarioStack, "Main flow", "steps");
    field(altExcGrid, "Alternative flow");
    field(altExcGrid, "Exception flow");
    scenarioStack.append(altExcGrid);

    const ensure = card("Đảm bảo và yêu cầu"),
      ensureStack = el("div", "uc-sec-stack");
    ensure.append(ensureStack);
    ["Đảm bảo tối thiểu", "Đảm bảo khi thành công", "NFR"].forEach((k) =>
      field(ensureStack, k),
    );

    const issuesSec = card("Open issues", "uc-sec-yellow");
    field(issuesSec, "Open issues");

    const rest = Object.keys(original).filter(
      (k) =>
        !inputs[k] &&
        k !== "Business rules" &&
        !["Mức", "Phạm vi"].includes(k),
    );
    if (rest.length) {
      const more = card("Thông tin bổ sung"),
        moreStack = el("div", "uc-sec-stack");
      more.append(moreStack);
      rest.forEach((k) => field(moreStack, k));
    }

    const ruleSec = card("Business rules");
    let editedRuleIds = getRuleIds(id);
    inputs["Business rules"] = () => editedRuleIds;
    renderRuleReferences(ruleSec, editedRuleIds, {
      edit: true,
      setIds: (next) => {
        editedRuleIds = [...next];
        detail.dispatchEvent(new Event("input", { bubbles: true }));
      },
    });

    renderRightRail(id, { editMode: true });

    const controller = (detail._editAbort = new AbortController());
    detail.addEventListener(
      "input",
      () => {
        dirty = true;
        changedCount();
      },
      { signal: controller.signal },
    );
    document.addEventListener(
      "click",
      (e) => {
        if (!dirty || !e.target.closest(".nav button,.uc-list .uc-item"))
          return;
        if (!confirm("Rời trang và bỏ các thay đổi chưa lưu?")) {
          e.preventDefault();
          e.stopImmediatePropagation();
        } else {
          dirty = false;
          window.removeEventListener("beforeunload", guard);
          browser?.classList.remove("uc-is-editing");
          controller.abort();
        }
      },
      { capture: true, signal: controller.signal },
    );
  }
  function addResizer() {
    const browser = document.querySelector(".uc-browser"),
      list = browser.querySelector(".uc-list");
    const grip = el("div", "uc-resizer");
    grip.setAttribute("role", "separator");
    grip.setAttribute("aria-label", "Kéo để thay đổi chiều rộng danh sách");
    grip.tabIndex = 0;
    list.after(grip);
    grip.onpointerdown = (e) => {
      e.preventDefault();
      grip.setPointerCapture(e.pointerId);
      const move = (ev) => {
        const w = Math.max(
          190,
          Math.min(
            browser.clientWidth - 250,
            ev.clientX - browser.getBoundingClientRect().left,
          ),
        );
        browser.style.gridTemplateColumns = w + "px 8px minmax(0,1fr)";
      };
      const up = () => {
        grip.removeEventListener("pointermove", move);
        grip.removeEventListener("pointerup", up);
      };
      grip.addEventListener("pointermove", move);
      grip.addEventListener("pointerup", up);
    };
  }
  window.useCaseImportApi = {
    list: () => Object.entries(UC_DATA).map(([id, value]) => ({ id, ...structuredClone(value) })),
    ids: () => Object.keys(UC_DATA),
    commit: async (records) => {
      const nextOverrides = { ...ucOverrides };
      const known = new Set(Object.keys(UC_DATA));
      const importedGroup = "Imported Markdown";
      records.forEach((record) => {
        const value = { title: record.title, body: record.body, businessRuleIds: record.businessRuleIds || [] };
        nextOverrides[record.id] = value;
        UC_DATA[record.id] = value;
        if (!known.has(record.id)) {
          groups[importedGroup] ||= [];
          if (!groups[importedGroup].includes(record.id)) groups[importedGroup].push(record.id);
        }
      });
      if (!(await hubStore.save("usecases", nextOverrides))) return false;
      if (!(await hubStore.save("folders", groups))) return false;
      ucOverrides = nextOverrides;
      renderGroups();
      return true;
    },
  };
  document.addEventListener("DOMContentLoaded", async () => {
    groups = await hubStore.load(
      "folders",
      Object.fromEntries(
        Object.entries(groupsDefault).map(([k, v]) => [
          k,
          v.map((n) => "UC-" + String(n).padStart(2, "0")),
        ]),
      ),
    );
    ucOverrides = await hubStore.load("usecases", {});
    const chatCanonical = Object.fromEntries(["UC-07", "UC-09", "UC-14", "UC-23", "UC-37", "UC-38", "UC-42"].map((id) => [id, structuredClone(UC_DATA[id])]));
    let rulesMigrated = false;
    Object.entries(ucOverrides).forEach(([id, value]) => {
      if (value === null) delete UC_DATA[id];
      else {
        if (id === "UC-05" && Array.isArray(value.businessRuleIds) && value.businessRuleIds.some((ruleId) => ["BR-02", "BR-04"].includes(ruleId))) {
          value = { ...value, businessRuleIds: [...(UC_DATA[id]?.businessRuleIds || [])] };
          ucOverrides[id] = value;
          rulesMigrated = true;
        }
        const parsed = fields(value.body || "");
        if (!Array.isArray(value.businessRuleIds) && Object.hasOwn(parsed, "Business rules")) {
          value = { ...value, businessRuleIds: [...(defaultRuleIds[id] || [])], body: bodyFromFields(parsed) };
          ucOverrides[id] = value;
          rulesMigrated = true;
        }
        UC_DATA[id] = value;
      }
    });
    const chatUcs = ["UC-07", "UC-09", "UC-14", "UC-23", "UC-37", "UC-38", "UC-42"];
    let chatUpdated = false;
    for (const id of chatUcs) {
      const canonical = chatCanonical[id];
      if (!canonical || !UC_DATA[id]) continue;
      const current = UC_DATA[id];
      if (id === "UC-23") {
        if (current.body.includes("**Main flow:**") && !current.body.includes("`action intent`")) {
          UC_DATA[id] = { ...current, body: canonical.body, businessRuleIds: canonical.businessRuleIds };
          ucOverrides[id] = UC_DATA[id];
          chatUpdated = true;
        }
      } else {
        const addition = canonical.body.split("\n").find((line) => line.startsWith("- **AI Chat entry point:**"));
        if (addition && !current.body.includes("**AI Chat entry point:**")) {
          UC_DATA[id] = { ...current, body: `${current.body.trimEnd()}\n${addition}` };
          ucOverrides[id] = UC_DATA[id];
          chatUpdated = true;
        }
      }
    }
    if (chatUpdated) await hubStore.save("usecases", ucOverrides);
    if (rulesMigrated) await hubStore.save("usecases", ucOverrides);
    renderGroups();
    currentUC = UC_DATA["UC-05"]
      ? "UC-05"
      : Object.values(groups)
        .flat()
        .find((id) => UC_DATA[id]);
    if (currentUC) openUseCase(currentUC, false);
    await window.initPrototypeWorkspace();
  });
})();
