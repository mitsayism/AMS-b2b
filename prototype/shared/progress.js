/* Progress data contract and calculation helpers for Progress From IA. */
(() => {
  const STATUSES = [
    "Chưa làm",
    "Đang làm",
    "Đã hoàn thành",
    "Có nguy cơ trễ",
    "Bị chặn",
  ];

  const DEFAULT_COLUMNS = [
    "function", "description", "uc", "screens", "flows", "status", "overall", "fe", "be", "qa",
    "owner", "feOwner", "beOwner", "qaOwner", "progressNote", "blocker", "note",
  ];

  const ALL_COLUMNS = [
    { id: "function", label: "Chức năng", fixed: true },
    { id: "description", label: "Mô tả", fixed: true },
    { id: "uc", label: "Use case" },
    { id: "screens", label: "Màn hình" },
    { id: "flows", label: "Flow" },
    { id: "status", label: "Trạng thái" },
    { id: "overall", label: "Tổng thể (%)" },
    { id: "fe", label: "FE (%)" },
    { id: "be", label: "BE (%)" },
    { id: "qa", label: "QA (%)" },
    { id: "owner", label: "Owner chung" },
    { id: "feOwner", label: "Owner FE" },
    { id: "beOwner", label: "Owner BE" },
    { id: "qaOwner", label: "Owner QA" },
    { id: "progressNote", label: "Ghi chú tiến độ" },
    { id: "blocker", label: "Blocker" },
    { id: "note", label: "Ghi chú / CR" },
    { id: "updatedAt", label: "Cập nhật" },
  ];
  const MERGEABLE_COLUMNS = new Set(["status", "overall", "fe", "be", "qa", "owner", "feOwner", "beOwner", "qaOwner", "blocker"]);

  function canMergeSelection(columns, selectedIds, orderedIds) {
    if (!Array.isArray(columns) || columns.length !== 1 || !MERGEABLE_COLUMNS.has(columns[0])) return false;
    if (!Array.isArray(selectedIds) || selectedIds.length < 2 || !Array.isArray(orderedIds)) return false;
    const indexes = selectedIds.map((id) => orderedIds.indexOf(id)).sort((a, b) => a - b);
    return indexes.every((value, index) => value >= 0 && (index === 0 || value === indexes[index - 1] + 1));
  }

  function addMergeGroup(groups, column, functionIds) {
    if (!MERGEABLE_COLUMNS.has(column) || !Array.isArray(functionIds) || functionIds.length < 2) return groups || [];
    const next = (groups || []).filter((group) => !(group.column === column && group.functionIds.some((id) => functionIds.includes(id))));
    return [...next, { column, functionIds: [...functionIds] }];
  }

  function removeMergeAt(groups, column, functionId) {
    return (groups || []).filter((group) => !(group.column === column && group.functionIds.includes(functionId)));
  }

  function clampPercent(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return 0;
    return Math.max(0, Math.min(100, Math.round(num)));
  }

  function slugify(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48);
  }

  function shortHash(value) {
    let hash = 2166136261;
    const str = String(value || "");
    for (let i = 0; i < str.length; i += 1) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(36).slice(0, 5);
  }

  function normalizeFunctionId(row, usedIds) {
    if (row?.functionId && typeof row.functionId === "string" && row.functionId.trim()) {
      const existing = row.functionId.trim();
      if (usedIds) usedIds.add(existing);
      return existing;
    }
    const levels = Array.isArray(row?.levels) ? row.levels : [];
    const path = levels.map((part) => String(part || "").trim()).join(" / ");
    const leafSlug = slugify(levels[3] || levels[2] || levels[1] || levels[0] || "fn");
    let candidate = `IA-${leafSlug || "fn"}`;
    if (usedIds && usedIds.has(candidate)) {
      candidate = `IA-${leafSlug || "fn"}-${shortHash(path)}`;
      let n = 2;
      while (usedIds.has(candidate)) {
        candidate = `IA-${leafSlug || "fn"}-${shortHash(path)}-${n++}`;
      }
    }
    if (usedIds) usedIds.add(candidate);
    return candidate;
  }

  function normalizeProgress(value) {
    const src = value && typeof value === "object" ? value : {};
    const status = STATUSES.includes(src.status) ? src.status : "Chưa làm";
    const hasOverride =
      src.overallOverride !== null &&
      src.overallOverride !== undefined &&
      src.overallOverride !== "" &&
      Number.isFinite(Number(src.overallOverride));
    return {
      status,
      fe: clampPercent(src.fe),
      be: clampPercent(src.be),
      qa: clampPercent(src.qa),
      overallOverride: hasOverride ? clampPercent(src.overallOverride) : null,
      owner: String(src.owner || "").trim(),
      feOwner: String(src.feOwner || "").trim(),
      beOwner: String(src.beOwner || "").trim(),
      qaOwner: String(src.qaOwner || "").trim(),
      progressNote: String(src.progressNote || "").trim(),
      blocker: String(src.blocker || "").trim(),
      updatedAt: String(src.updatedAt || "").trim(),
    };
  }

  function calculateOverall(progress) {
    const norm = normalizeProgress(progress);
    if (norm.overallOverride !== null) return norm.overallOverride;
    return clampPercent(norm.fe * 0.4 + norm.be * 0.4 + norm.qa * 0.2);
  }

  function mergeProgressRows(iaRows, progressState) {
    const list = Array.isArray(iaRows) ? iaRows : [];
    const state = progressState && typeof progressState === "object" ? progressState : {};
    const usedIds = new Set();
    return list.map((row) => {
      const functionId = normalizeFunctionId(row, usedIds);
      const progress = normalizeProgress(state[functionId]);
      return {
        functionId,
        levels: [...(row?.levels || ["", "", "", ""])],
        description: String(row?.description || ""),
        iaRow: row,
        progress,
        overall: calculateOverall(progress),
      };
    });
  }

  window.progressModel = Object.freeze({
    STATUSES,
    DEFAULT_COLUMNS,
    ALL_COLUMNS,
    normalizeFunctionId,
    normalizeProgress,
    calculateOverall,
    mergeProgressRows,
    MERGEABLE_COLUMNS,
    canMergeSelection,
    addMergeGroup,
    removeMergeAt,
  });
})();
