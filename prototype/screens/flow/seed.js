async function loadPrototypeFlow(frame) {
  if (frame.dataset.loading) return;
  frame.dataset.loading = "true";
  try {
    if (!localStorage.getItem("business-hub-flow-import-20261126")) {
      const response = await fetch("flow-source.json");
      if (!response.ok) throw Error("Không đọc được flow");
      const workspace = await response.json();
      workspace.savedAt = Date.now();
      const db = await new Promise((resolve, reject) => {
        const r = indexedDB.open("swimlane_workspace_db", 1);
        r.onupgradeneeded = () => {
          if (!r.result.objectStoreNames.contains("workspace"))
            r.result.createObjectStore("workspace");
        };
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      });
      const previous = await new Promise((resolve, reject) => {
        const r = db
          .transaction("workspace", "readonly")
          .objectStore("workspace")
          .get("current_workspace");
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      });
      if (previous)
        localStorage.setItem(
          "business-hub-flow-backup-20261126",
          JSON.stringify(previous),
        );
      await new Promise((resolve, reject) => {
        const tx = db.transaction("workspace", "readwrite");
        tx.objectStore("workspace").put(workspace, "current_workspace");
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      });
      db.close();
      localStorage.setItem(
        "swimlane_workspace_sync_v1",
        JSON.stringify(workspace),
      );
      localStorage.setItem("swimlane_workspace_initialized_v1", "true");
      localStorage.setItem("business-hub-flow-import-20261126", "true");
    }
    const flowAlignmentKey = "business-hub-flow-uc-alignment-20261202-v2";
    if (!localStorage.getItem(flowAlignmentKey)) {
      const db = await new Promise((resolve, reject) => {
        const r = indexedDB.open("swimlane_workspace_db", 1);
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      });
      const current = await new Promise((resolve, reject) => {
        const r = db.transaction("workspace", "readonly").objectStore("workspace").get("current_workspace");
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      });
      if (current?.flows) {
        const reportIds = new Set([
          "node-1794480036107-437-27", "node-1794480036107-438-842",
          "node-1794480036107-439-601", "node-1794480036107-440-882",
          "node-1794480036107-441-334", "node-1794480036107-442-872",
          "node-1794480402180",
        ]);
        const tbdFlows = new Set(["Soạn báo cáo", "Soạn và gửi thông báo cho khách hàng"]);
        Object.values(current.flows).forEach((flow) => {
          (flow.nodes || []).forEach((node) => {
            if (reportIds.has(node.id) || tbdFlows.has(flow.name)) {
              if (!String(node.label || "").startsWith("[TBD]")) node.label = `[TBD] ${node.label || ""}`;
            }
            if (node.id === "node-1794478870221-108-925") {
              node.label = "Lưu tỷ lệ lỗi chốt & chuyển sang báo cáo/thông báo\n(TBD nghiệp vụ)";
            }
          });
        });
        await new Promise((resolve, reject) => {
          const tx = db.transaction("workspace", "readwrite");
          tx.objectStore("workspace").put(current, "current_workspace");
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
          tx.onabort = () => reject(tx.error);
        });
      }
      db.close();
      localStorage.setItem(flowAlignmentKey, "true");
    }
    const requirementAlignmentKey = "business-hub-flow-requirements-20261203-v1";
    if (!localStorage.getItem(requirementAlignmentKey)) {
      const db = await new Promise((resolve, reject) => {
        const r = indexedDB.open("swimlane_workspace_db", 1);
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      });
      const current = await new Promise((resolve, reject) => {
        const r = db.transaction("workspace", "readonly").objectStore("workspace").get("current_workspace");
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      });
      const labels = new Map([
        ["node-1794476015197-290-876", "Nhập Thời điểm tai nạn (*)\\n& Vị trí tai nạn (*)"],
        ["node-1794476015197-292-297", "Tải lên video tai nạn\\n(tối đa 4 nguồn, mỗi nguồn 1 video)\\nAI đọc video & tạo summary"],
        ["node-1794476015197-293-218", "Bắt buộc ít nhất 1 video hợp lệ\\n(MP4/MOV, tối đa 180 giây, 200 MB)"],
        ["node-1794476015197-294-121", "Xem, sửa hoặc xác nhận summary\\n& nộp hồ sơ phân tích"],
        ["node-1794476015197-291-505", "Bắt buộc (*): Mã HĐ, Biển số, Tên KH,\\nThời điểm & Vị trí tai nạn\\n(Biển số & Tên KH tự điền theo Mã HĐ)"],
        ["node-1794475921211-260-420", "AI xem video & xếp hạng\\ncác tình huống va chạm ứng viên\\nCó thể bấm “So sánh ứng viên”"],
        ["node-1794478870221-107-638", "Mở popup xác nhận\\ntỷ lệ lỗi cuối trước Export"],
        ["node-1794478870221-108-925", "Lưu snapshot tỷ lệ xác nhận\\n& chuyển sang Export"],
      ]);
      const edgeLabels = new Map([["edge-1794478718013-93-580", "Chạy lại reasoning bước 2"]]);
      if (current?.flows) {
        Object.values(current.flows).forEach((flow) => {
          (flow.nodes || []).forEach((node) => { if (labels.has(node.id)) node.label = labels.get(node.id); });
          (flow.edges || []).forEach((edge) => { if (edgeLabels.has(edge.id)) edge.label = edgeLabels.get(edge.id); });
        });
        await new Promise((resolve, reject) => {
          const tx = db.transaction("workspace", "readwrite");
          tx.objectStore("workspace").put(current, "current_workspace");
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
          tx.onabort = () => reject(tx.error);
        });
      }
      db.close();
      localStorage.setItem(requirementAlignmentKey, "true");
    }
    const chatFlowKey = "business-hub-ai-chat-flow-20261204-v1";
    if (!localStorage.getItem(chatFlowKey)) {
      const response = await fetch("flow-source.json", { cache: "no-store" });
      if (!response.ok) throw Error("Không đọc được Flow AI Chat");
      const source = await response.json();
      const db = await new Promise((resolve, reject) => {
        const r = indexedDB.open("swimlane_workspace_db", 1);
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      });
      const current = await new Promise((resolve, reject) => {
        const r = db.transaction("workspace", "readonly").objectStore("workspace").get("current_workspace");
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      });
      if (current?.flows && source.flows?.["flow-ai-chat-actions"]) {
        current.flows["flow-ai-chat-actions"] ||= source.flows["flow-ai-chat-actions"];
        const target = current.flows["flow-root-1794464204170"];
        const from = source.flows["flow-root-1794464204170"];
        if (target && from) {
          const node = from.nodes.find((item) => item.id === "node-ai-chat-entry");
          const edge = from.edges.find((item) => item.id === "edge-ai-chat-entry");
          if (node && !target.nodes.some((item) => item.id === node.id)) target.nodes.push(node);
          if (edge && !target.edges.some((item) => item.id === edge.id)) target.edges.push(edge);
          const prior = target.edges.find((item) => item.source === "node-1794480036107-430-536" && item.target === "node-1794480036107-431-87");
          if (prior) prior.target = "node-ai-chat-entry";
        }
        await new Promise((resolve, reject) => {
          const tx = db.transaction("workspace", "readwrite");
          tx.objectStore("workspace").put(current, "current_workspace");
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
          tx.onabort = () => reject(tx.error);
        });
        localStorage.setItem("swimlane_workspace_sync_v1", JSON.stringify(current));
        localStorage.setItem(chatFlowKey, "true");
      }
      db.close();
    }
    const controlStateKey = "business-hub-flow-controls-v1";
    const readControls = () => { try { return JSON.parse(localStorage.getItem(controlStateKey) || "{}"); } catch { return {}; } };
    const saveControls = (next) => { try { localStorage.setItem(controlStateKey, JSON.stringify(next)); } catch {} };
    let controlState = readControls();
    let applying = false;
    let observer;
    const applyFlowLayout = () => {
      const doc = frame.contentDocument;
      const toolbar = doc?.querySelector('div[class~="fixed"][class~="top-3"][class~="left-1/2"][class~="pointer-events-none"]');
      const actions = toolbar?.querySelector(':scope > div[class~="flex"][class~="items-center"][class~="rounded-xl"]');
      const flowName = toolbar?.querySelector(':scope > div[class~="flex"][class~="items-center"][class~="rounded-full"][class~="text-xs"]');
      const palette = doc?.querySelector('div[class~="absolute"][class~="left-3.5"][class~="top-1/2"][class~="-translate-y-1/2"]');
      if (!toolbar || !actions || !flowName || !palette) return false;
      toolbar.dataset.hubRole = "flow-toolbar";
      actions.dataset.hubRole = "flow-toolbar-actions";
      flowName.dataset.hubRole = "flow-title";
      palette.dataset.hubRole = "node-palette";
      const setPosition = (element, key, fallback) => {
        const value = controlState[key] || fallback;
        element.style.setProperty("left", `${value.left}px`, "important");
        element.style.setProperty("top", `${value.top}px`, "important");
        element.style.setProperty("position", "absolute", "important");
      };
      setPosition(toolbar, "toolbar", { left: 14, top: 70 });
      setPosition(palette, "palette", { left: 14, top: 500 });
      flowName.style.setProperty("position", "absolute", "important");
      flowName.style.setProperty("left", "0px", "important");
      flowName.style.setProperty("top", "-56px", "important");
      flowName.style.fontSize = "15px";
      flowName.style.fontWeight = "700";
      if (!toolbar.dataset.hubDraggable) {
        const drag = (element, key) => {
          element.dataset.hubDraggable = "true";
          element.style.cursor = "grab";
          let start = null;
          element.addEventListener("pointerdown", (event) => {
            if (event.button !== 0 || event.target.closest("button,input,select,a,[role=menuitem]")) return;
            const rect = element.getBoundingClientRect();
            start = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top };
            element.style.cursor = "grabbing";
            element.setPointerCapture?.(event.pointerId);
          });
          doc.addEventListener("pointermove", (event) => {
            if (!start) return;
            event.preventDefault();
            const left = start.left + event.clientX - start.x;
            const top = start.top + event.clientY - start.y;
            element.style.setProperty("left", `${left}px`, "important");
            element.style.setProperty("top", `${top}px`, "important");
            controlState = { ...controlState, [key]: { left, top } };
            saveControls(controlState);
          });
          doc.addEventListener("pointerup", (event) => {
            if (!start) return;
            element.releasePointerCapture?.(event.pointerId);
            element.style.cursor = "grab";
            start = null;
          });
        };
        drag(toolbar, "toolbar");
        drag(palette, "palette");
      }
      return true;
    };
    frame.addEventListener("load", () => {
      const doc = frame.contentDocument;
      if (!doc?.body) return;
      observer?.disconnect();
      observer = new MutationObserver(() => {
        if (applying) return;
        applying = true;
        requestAnimationFrame(() => { applyFlowLayout(); applying = false; });
      });
      observer.observe(doc.body, { childList: true, subtree: true });
      applyFlowLayout();
    });
    frame.src = frame.dataset.src + `?v=${window.HUB_ASSET_VERSION || "2026-11-27-refactor3"}`;
  } catch (error) {
    frame.dataset.loading = "";
    console.error(error);
    alert("Không thể tải flow mới. Dữ liệu flow cũ chưa bị xóa.");
  }
}
