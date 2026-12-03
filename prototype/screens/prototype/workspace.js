const LEGACY_BUSINESS_COMMENTS = [
  {
    id: "legacy-1794203956839.3433",
    sourceId: "1794203956839.3433",
    title: "Tạo vụ việc mới",
    text: "mở form nhập thông tin vụ việc và video.",
    anchor: {
      kind: "component",
      selector: '[data-action="create-case"]',
      x: 0,
      y: 0,
    },
  },
  {
    id: "legacy-1794204853711.106",
    sourceId: "1794204853711.106",
    title: "Nút quản lý video",
    text: "Click vào để thay hoặc xóa video",
    anchor: {
      kind: "component",
      selector: '[data-action="manage-videos"]',
      x: 0,
      y: 0,
    },
  },
  {
    id: "legacy-1794204886495.205",
    sourceId: "1794204886495.205",
    title: "Pop up quản lý video",
    text: "Hiển thị góc nhìn của video và tên của file được tải lên",
    anchor: {
      kind: "component",
      selector: "#modal-manage-videos [data-ux-manage-videos-body]",
      x: 0,
      y: 0,
    },
  },
  {
    id: "legacy-1794281089126.9905",
    sourceId: "1794281089126.9905",
    title: "Nút làm mới",
    text: "Cập nhật lại danh sách",
    anchor: {
      kind: "component",
      selector: '[data-action="reload-cases"]',
      x: 0,
      y: 0,
    },
  },
];
// Prototype workspace: related use cases, business comments and panel sizing.
(() => {
  let expanded = false,
    commentsExpanded = false,
    selectedUC = null,
    relatedUCIds = [],
    comments = [],
    commentQuery = "",
    draft = null;
  const element = window.HubUI.el;
  const button = (text, action, cls = "btn") => window.HubUI.button(text, action, cls);

  const defaultRelatedUCIds = ["UC-04", "UC-05", "UC-07", "UC-08", "UC-09"];

  async function saveRelatedUCIds(next) {
    if (await hubStore.save("prototype-related-usecases", next)) {
      relatedUCIds = next;
      renderPrototype();
      return true;
    }
    return false;
  }

  function openRelatedUseCasePicker() {
    window.HubUI.openPickerDialog({
      title: "Gắn use case liên quan",
      className: "proto-usecase-picker",
      dataset: { prototypeUsecasePicker: "true" },
      searchPlaceholder: "Tìm mã hoặc tên use case",
      searchAriaLabel: "Tìm use case",
      searchType: "search",
      searchDataset: { prototypeUsecaseSearch: "true" },
      listClassName: "proto-usecase-picker-list",
      emptyText: "Không tìm thấy use case phù hợp.",
      emptyClassName: "proto-usecase-picker-empty",
      items: () => Object.entries(UC_DATA)
        .filter(([id]) => !relatedUCIds.includes(id))
        .map(([id, value]) => ({ id, label: value.title })),
      renderItem: (item, select) => {
        const option = button("", select, "proto-usecase-picker-option");
        option.dataset.prototypeUsecaseOption = item.id;
        option.append(element("span", "proto-uc-badge", item.id), element("span", "proto-uc-name", item.label));
        return option;
      },
      onSelect: async (item) => {
        const next = [...relatedUCIds, item.id];
        return await saveRelatedUCIds(next);
      },
    });
  }

  async function saveComments(next) {
    if (await hubStore.save("business-comments", next)) {
      comments = next;
      draft = null;
      renderPrototype();
      return true;
    }
  }

  window.updateBusinessComment = async (note, changes) => {
    const previous = { title: note.title, text: note.text };
    Object.assign(note, changes);
    if (await saveComments([...comments])) return true;
    Object.assign(note, previous);
    return false;
  };
  window.deleteBusinessComment = (note) =>
    saveComments(comments.filter((item) => item !== note));

  function renderPrototype() {
    const uc = document.getElementById("prototype-uc");
    const business = document.getElementById("prototype-comments");
    uc.replaceChildren();
    business.replaceChildren();
    if (selectedUC) {
      uc.append(
        window.HubUI.compactUC(selectedUC, {
          onBack: () => {
            selectedUC = null;
            renderPrototype();
          },
        }),
      );
      return;
    }

    const ids = relatedUCIds.filter((id) => UC_DATA[id]);
    const heading = element("div", "proto-section-head");
    const addUseCase = button("+ Gắn", openRelatedUseCasePicker, "proto-add");
    addUseCase.setAttribute("aria-label", "Thêm use case");
    heading.append(
      element("h3", "", "Use case liên quan"),
      element("span", "proto-count", String(ids.length)),
      addUseCase,
    );
    uc.append(heading);
    const usecaseList = element("div", "proto-usecase-scroll");
    ids.slice(0, expanded ? ids.length : 8).forEach((id) => {
      const row = element("div", "proto-row");
      const open = button("", () => {
        selectedUC = id;
        renderPrototype();
      });
      open.append(
        element("span", "proto-uc-badge", id),
        element("span", "proto-uc-name", UC_DATA[id].title),
      );
      row.append(open);
      usecaseList.append(row);
    });
    if (ids.length > 4) {
      usecaseList.append(
        button(
          expanded ? "Thu nhỏ" : `Xem thêm ${ids.length - 4} use case`,
          () => {
            expanded = !expanded;
            renderPrototype();
          },
          "btn proto-more",
        ),
      );
    }
    uc.append(usecaseList);

    business.hidden = false;
    const commentHead = element("div", "proto-section-head");
    const add = button(
      "+ Comment",
      () =>
        window.pickBusinessPin((anchor) => {
          draft = { anchor, title: "", text: "" };
          renderPrototype();
          document.querySelector("#business-comment-title")?.focus();
        }),
      "proto-add proto-add-icon",
    );
    add.setAttribute("aria-label", "Thêm business comment");
    commentHead.append(
      element("h3", "", "Business comments"),
      element("span", "proto-count", String(comments.length)),
      add,
    );
    business.append(commentHead);
    const search = element("input", "proto-comment-search");
    search.placeholder = "Tìm comment";
    search.value = commentQuery;
    search.setAttribute("aria-label", "Tìm comment");
    business.append(search);
    if (draft) {
      const form = element("form", "proto-comment-form");
      const { root: titleLabel, input: titleInput } = window.HubUI.field("Tên comment", draft.title, { className: "" });
      titleInput.id = "business-comment-title";
      titleInput.required = true;
      const { root: textLabel, input: textInput } = window.HubUI.field("Nội dung comment", draft.text, { multiline: true, className: "" });
      textInput.required = true;
      textInput.rows = 4;
      const controls = element("div", "proto-form-actions");
      const save = button("Lưu", null, "proto-form-save");
      save.type = "submit";
      controls.append(
        save,
        button("Hủy", () => {
          draft = null;
          renderPrototype();
        }),
      );
      if (draft.original)
        controls.append(
          button(
            "Xóa",
            () => {
              if (!confirm("Xóa ghi chú nghiệp vụ này?")) return;
              const original = draft.original;
              saveComments(comments.filter((item) => item !== original)).then(
                (ok) => {
                  if (ok) draft = null;
                },
              );
            },
            "proto-form-delete",
          ),
        );
      form.onsubmit = async (event) => {
        event.preventDefault();
        const title = titleInput.value.trim(),
          text = textInput.value.trim();
        if (!title || !text) return;
        const original = draft.original;
        const next = original
          ? comments.map((item) =>
              item === original ? { ...item, title, text } : item,
            )
          : [
              ...comments,
              { id: crypto.randomUUID(), title, text, anchor: draft.anchor },
            ];
        await saveComments(next);
      };
      form.append(titleLabel, textLabel, controls);
      business.append(form);
    }
    const list = element("div", "proto-comments-list");
    const query = commentQuery.trim().toLowerCase();
    comments.filter((comment) => !query || `${comment.title} ${comment.text}`.toLowerCase().includes(query)).slice(0, commentsExpanded ? comments.length : 8).forEach((comment) => {
      const wrap = element("div", "proto-comment");
      const detail = element("details");
      const title = element("summary", "", comment.title);
      const text = element("p", "", comment.text);
      const actions = element("div", "proto-comment-actions");
      const locate = button("Định vị", () => window.locateBusinessPin(comment), "proto-comment-locate");
      const edit = button("Sửa", () => {
        draft = {
          original: comment,
          title: comment.title,
          text: comment.text,
          anchor: comment.anchor,
        };
        renderPrototype();
        document.querySelector("#business-comment-title")?.focus();
      });
      edit.setAttribute("aria-label", "Sửa comment " + comment.title);
      const remove = button("Xóa", () => {
        if (confirm("Xóa ghi chú nghiệp vụ này?"))
          saveComments(comments.filter((item) => item !== comment));
      });
      remove.setAttribute("aria-label", "Xóa comment " + comment.title);
      actions.append(locate, edit, remove);
      detail.addEventListener("toggle", () => {
        if (!detail.open) return;
        list.querySelectorAll("details").forEach((other) => {
          if (other !== detail) other.open = false;
        });
        window.locateBusinessPin(comment);
      });
      detail.append(title, text);
      wrap.addEventListener("mouseenter", () =>
        window.highlightBusinessPin?.(comment),
      );
      wrap.addEventListener("mouseleave", () =>
        window.clearBusinessHighlight?.(comment),
      );
      wrap.append(detail, actions);
      list.append(wrap);
    });
    const commentScroll = element("div", "proto-comments-scroll");
    commentScroll.append(list);
    if (comments.length > 8) {
      commentScroll.append(
        button(
          commentsExpanded ? "Thu gọn" : `Xem thêm ${comments.length - 8} comment`,
          () => {
            commentsExpanded = !commentsExpanded;
            renderPrototype();
          },
          "btn proto-more",
        ),
      );
    }
    business.append(commentScroll);
    search.oninput = () => { commentQuery = search.value; renderPrototype(); };
    window.renderBusinessPins(comments);
  }

  function addPrototypeResizer() {
    const layout = document.querySelector(".prototype-layout");
    const grip = element("div", "prototype-resizer");
    grip.setAttribute("role", "separator");
    grip.setAttribute("aria-label", "Điều chỉnh độ rộng hai vùng");
    grip.setAttribute("aria-orientation", "vertical");
    grip.tabIndex = 0;
    layout.querySelector(".prototype-screen").after(grip);
    const resize = (x) => {
      const bounds = layout.getBoundingClientRect();
      const width = Math.max(
        240,
        Math.min(bounds.width - 248, x - bounds.left),
      );
      layout.style.gridTemplateColumns = width + "px 8px minmax(240px,1fr)";
    };
    grip.onpointerdown = (event) => {
      event.preventDefault();
      grip.setPointerCapture(event.pointerId);
      layout.classList.add("resizing");
      grip.onpointermove = (move) => resize(move.clientX);
      grip.onpointerup = grip.onpointercancel = () => {
        grip.onpointermove = null;
        layout.classList.remove("resizing");
      };
    };
    grip.onkeydown = (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        resize(
          grip.getBoundingClientRect().left +
            (event.key === "ArrowLeft" ? -20 : 20),
        );
      }
    };
  }

  window.initPrototypeWorkspace = async () => {
    relatedUCIds = await hubStore.load("prototype-related-usecases", defaultRelatedUCIds);
    if (!Array.isArray(relatedUCIds)) relatedUCIds = defaultRelatedUCIds;
    comments = await hubStore.load("business-comments", [
      {
        title: "Xem keyframe bằng chứng",
        text: "Mở rộng bằng chứng để xem đầy đủ keyframe.",
      },
      {
        title: "Loại bằng chứng",
        text: "Người dùng có thể loại bằng chứng khỏi kết quả.",
      },
      { title: "Reasoning", text: "Reasoning chỉ mang tính tham khảo." },
    ]);
    // Nhập một lần sau khi đã đọc cả dữ liệu server và localStorage.
    const legacy = LEGACY_BUSINESS_COMMENTS;
    const migrated = await hubStore.load("business-comments-migration", false);
    if (!migrated && location.protocol !== "file:") {
      const existing = new Set(comments.map((item) => item.sourceId));
      const next = [
        ...comments,
        ...legacy.filter((item) => !existing.has(item.sourceId)),
      ];
      if (await hubStore.save("business-comments", next)) {
        comments = next;
        await hubStore.save("business-comments-migration", true);
      }
    }
    addPrototypeResizer();
    renderPrototype();
  };
})();
