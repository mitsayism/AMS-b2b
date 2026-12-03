/* Shared Business Hub UI primitives. Screen modules own data and layout. */
(() => {
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const button = (label, onClick, className = "btn") => {
    const node = el("button", className, label);
    node.type = "button";
    if (onClick) node.addEventListener("click", onClick);
    return node;
  };
  const iconButton = (icon, label, onClick, className = "hub-icon-button") => {
    const node = button(icon, onClick, className);
    node.setAttribute("aria-label", label);
    node.title = label;
    return node;
  };
  const field = (label, value = "", { multiline = false, className = "hub-field", onInput } = {}) => {
    const root = el("label", className, label);
    const input = el(multiline ? "textarea" : "input");
    input.value = value ?? "";
    if (onInput) input.addEventListener("input", () => onInput(input.value));
    root.append(input);
    return { root, input };
  };
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[char]));
  const chip = (label, className = "") => `<span class="hub-chip ${className}">${escapeHtml(label)}</span>`;
  const fillSelect = (selectEl, values, placeholder = "", preserveValue = true) => {
    if (!selectEl) return;
    const current = preserveValue ? selectEl.value : "";
    const head = placeholder ? `<option value="">${escapeHtml(placeholder)}</option>` : "";
    const options = values.map((item) => {
      const value = typeof item === "object" ? item.value : item;
      const label = typeof item === "object" ? item.label : item;
      return `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`;
    }).join("");
    selectEl.innerHTML = head + options;
    if (preserveValue && values.some((item) => (typeof item === "object" ? item.value : item) === current)) {
      selectEl.value = current;
    }
  };
  const createDialog = ({ className = "", dataset = {}, html = "", onClose } = {}) => {
    const dialog = el("dialog", `hub-dialog ${className}`.trim());
    Object.entries(dataset).forEach(([key, val]) => {
      if (val !== undefined) dialog.dataset[key] = String(val);
    });
    if (html) dialog.innerHTML = html;
    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      if (dialog.open) dialog.close();
      dialog.remove();
      onClose?.();
    };
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      close();
    });
    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) close();
    });
    const open = () => {
      dialog.querySelectorAll("[data-close]").forEach((btn) => btn.addEventListener("click", close));
      document.body.append(dialog);
      dialog.showModal();
    };
    return { dialog, open, close };
  };
  const openPickerDialog = ({
    title = "",
    className = "",
    dataset = {},
    searchPlaceholder = "Tìm theo mã hoặc tên",
    searchAriaLabel,
    searchType = "text",
    searchDataset = {},
    listClassName = "",
    closeLabel = "Đóng",
    closeText = "×",
    closeClassName = "hub-icon-button picker-close",
    emptyText = "",
    emptyClassName = "",
    items = () => [],
    renderItem,
    onSelect,
  } = {}) => {
    const { dialog, open, close } = createDialog({ className: `hub-picker ${className}`.trim(), dataset });
    const search = el("input", "hub-picker__search");
    search.type = searchType;
    search.placeholder = searchPlaceholder;
    search.setAttribute("aria-label", searchAriaLabel || searchPlaceholder);
    Object.entries(searchDataset).forEach(([key, val]) => {
      if (val !== undefined) search.dataset[key] = String(val);
    });
    const list = el("div", `hub-picker__list ${listClassName}`.trim());
    const closeBtn = iconButton(closeText, closeLabel, close, closeClassName);
    const select = async (item) => {
      const result = await onSelect?.(item, close);
      if (result !== false) close();
    };
    const draw = () => {
      const q = search.value.trim().toLowerCase();
      list.replaceChildren();
      const source = typeof items === "function" ? items(q) : items;
      const filtered = source.filter((item) => {
        const text = item.searchText ?? `${item.id ?? ""} ${item.label ?? ""}`;
        return !q || text.toLowerCase().includes(q);
      });
      filtered.forEach((item) => {
        const node = renderItem
          ? renderItem(item, () => select(item))
          : button(`${item.id} · ${item.label}`, () => select(item), "");
        list.append(node);
      });
      if (!list.children.length && emptyText) {
        list.append(el("p", `hub-picker__empty ${emptyClassName}`.trim(), emptyText));
      }
    };
    search.addEventListener("input", draw);
    const head = el("div", "hub-picker__head");
    head.append(el("h3", "", title || "Chọn mục"), closeBtn);
    dialog.append(head, search, list);
    draw();
    open();
    search.focus();
    return { dialog, search, list, draw, close };
  };
  const compactUC = (id, { onBack, backClassName = "btn", backLabel = "Quay lại danh sách" } = {}) => {
    const detail = window.renderCompactUC?.(id);
    if (!detail) return null;
    if (onBack) {
      const back = iconButton("←", backLabel, onBack, backClassName);
      detail.querySelector(".uc-compact-title")?.prepend(back);
    }
    return detail;
  };
  const emptyState = (title, message = "", className = "hub-empty") => {
    const node = el("div", className);
    if (title) node.append(el("strong", "", title));
    if (message) node.append(el("span", "", message));
    return node;
  };
  const confirmDialog = ({
    title = "Xác nhận xóa",
    message = "Bạn có chắc muốn thực hiện thao tác này?",
    confirmLabel = "Xóa",
    cancelLabel = "Hủy",
    danger = true,
  } = {}) => new Promise((resolve) => {
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      resolve(result);
    };
    const { dialog, open, close } = createDialog({
      className: "hub-confirm-dialog",
      html: `<h3 class="hub-confirm__title">${escapeHtml(title)}</h3><p class="hub-confirm__message">${escapeHtml(message)}</p><div class="hub-confirm__actions"><button type="button" class="btn" data-cancel>${escapeHtml(cancelLabel)}</button><button type="button" class="btn ${danger ? "hub-confirm__danger" : "dark"}" data-confirm>${escapeHtml(confirmLabel)}</button></div>`,
      onClose: () => finish(false),
    });
    dialog.querySelector("[data-cancel]")?.addEventListener("click", () => {
      finish(false);
      close();
    });
    dialog.querySelector("[data-confirm]")?.addEventListener("click", () => {
      finish(true);
      close();
    });
    open();
  });
  window.HubUI = Object.freeze({
    el,
    button,
    iconButton,
    field,
    escapeHtml,
    chip,
    fillSelect,
    createDialog,
    openPickerDialog,
    confirmDialog,
    compactUC,
    emptyState,
  });
})();
