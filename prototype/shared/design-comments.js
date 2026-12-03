(() => {
  const KEY = "business-hub-design-comments-v1";
  const $ = (id) => document.getElementById(id);
  const panel = $("dc-panel"),
    form = $("dc-form"),
    hover = $("dc-hover"),
    drag = $("dc-drag"),
    pins = $("dc-pins");
  let notes = [];
  try {
    notes = JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch (e) {}
  if (!Array.isArray(notes)) notes = [];
  let picking = false,
    start = null,
    target = null,
    editing = null,
    repicking = false,
    frameCleanup = null;
  const screen = () =>
    document.querySelector("#overview:not(.hidden),.view:not(.hidden)");
  let serverSnapshot = new Map(),
    backend = false;
  const status = (message) => {
    const el = $("dc-storage-status");
    el.textContent = message;
    el.hidden =
      message === "Đã kết nối lưu trữ trên máy." ||
      message === "Đã lưu trên máy.";
  };
  async function request(url, options) {
    try {
      const res = await fetch(url, options);
      if (!res.ok) throw Error("local API");
      return res.json();
    } catch (e) {
      if (window.hubSupabase && (url === "/api/comments" || url.startsWith("/api/comments/"))) return window.hubSupabase.comments(url, options || {});
      throw Error("Không thể lưu vào máy");
    }
  }
  async function save() {
    localStorage.setItem(KEY, JSON.stringify(notes));
    if (!backend) {
      status("Chưa kết nối backend; ghi chú chỉ lưu trong trình duyệt.");
      return;
    }
    try {
      for (const note of notes) {
        const data = JSON.stringify(note);
        if (serverSnapshot.get(note.id) !== data) {
          await request("/api/comments", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: data,
          });
          serverSnapshot.set(note.id, data);
        }
      }
      for (const id of [...serverSnapshot.keys()])
        if (!notes.some((n) => n.id === id)) {
          await request("/api/comments/" + encodeURIComponent(id), {
            method: "DELETE",
          });
          serverSnapshot.delete(id);
        }
      status("Đã lưu trên máy.");
    } catch (e) {
      status(
        "Lưu trên máy thất bại. Ghi chú còn trong trình duyệt; thử lại trước khi đóng.",
      );
      throw e;
    }
  }
  async function loadBackend() {
    if (location.protocol === "file:") {
      status("Mở qua server để lưu ghi chú trên máy.");
      return;
    }
    try {
      const fromServer = await request("/api/comments");
      if (!Array.isArray(fromServer)) throw Error("Invalid");
      if (notes.length && !localStorage.getItem(KEY + "-imported")) {
        await request("/api/comments/import", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(notes),
        });
        localStorage.setItem(KEY + "-imported", "1");
      }
      notes = await request("/api/comments");
      serverSnapshot = new Map(notes.map((n) => [n.id, JSON.stringify(n)]));
      backend = true;
      localStorage.setItem(KEY, JSON.stringify(notes));
      status("Đã kết nối lưu trữ trên máy.");
      render();
    } catch (e) {
      status("Không kết nối được backend; ghi chú chỉ lưu trong trình duyệt.");
    }
  }
  function pathFor(el, root) {
    const parts = [];
    while (el && el !== root) {
      let n = 1,
        s = el;
      while ((s = s.previousElementSibling)) if (s.tagName === el.tagName) n++;
      parts.unshift(el.tagName.toLowerCase() + ":nth-of-type(" + n + ")");
      el = el.parentElement;
    }
    return parts.join(" > ");
  }
  const COMPONENT_SELECTORS =
    '[data-component-id],[data-component],[data-ux],[data-testid],button,input,textarea,select,a,[role="button"],[role="dialog"],img,video,canvas,h1,h2,h3,h4,label,td,th,tr,form,fieldset,nav,aside,main,section,article,[class*="card"],[class*="panel"],[class*="row"]';
  const component = (el) => el.closest?.(COMPONENT_SELECTORS) || el;
  const humanize = (value) =>
    String(value || "")
      .replace(/^data[-_]?/, "")
      .replace(/[-_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  function componentType(el) {
    if (el.matches("button,a,[role=button]")) return "Button";
    if (el.matches("input,textarea,select")) return "Input";
    if (el.matches("img,video,canvas")) return "Media";
    if (el.matches("h1,h2,h3,h4")) return "Heading";
    if (el.matches("tr,td,th")) return "Table row";
    if (el.matches("form,fieldset")) return "Form";
    if (el.matches("nav")) return "Navigation";
    if (el.matches("aside,[role=dialog]")) return "Panel";
    if (el.matches("section,main,article")) return "Section";
    if ([...el.classList].some((name) => /card|panel|drawer|modal/i.test(name)))
      return "Panel";
    return "Component";
  }
  function componentLabel(el) {
    const type = componentType(el);
    const marker =
      el.dataset.componentName ||
      el.dataset.component ||
      el.getAttribute("aria-label") ||
      el.getAttribute("title") ||
      el.dataset.componentId ||
      el.id;
    return marker ? `${type} · ${humanize(marker)}` : type;
  }
  function boxFor(note) {
    const root = document.getElementById(note.screen);
    if (!root || root.classList.contains("hidden")) return null;
    if (note.frame) {
      const frame = root.querySelector(".prototype-frame"),
        doc = frame?.contentDocument,
        scope = resolveFrameTarget(doc, note.frameAnchor);
      if (!frame || !scope?.getClientRects().length) return null;
      const r = scope.getBoundingClientRect(),
        fr = frame.getBoundingClientRect(),
        base = { left: fr.left + r.left, top: fr.top + r.top, width: r.width, height: r.height };
      return note.frameAnchor?.region
        ? {
            left: base.left + note.frameAnchor.region.x * base.width,
            top: base.top + note.frameAnchor.region.y * base.height,
            width: note.frameAnchor.region.w * base.width,
            height: note.frameAnchor.region.h * base.height,
          }
        : base;
    }
    if (note.elementId) {
      const byId = document.getElementById(note.elementId);
      if (byId && root.contains(byId)) {
        const r = byId.getBoundingClientRect();
        return { left: r.left, top: r.top, width: r.width, height: r.height };
      }
    }
    if (note.componentId) {
      try {
        const byComponent = root.querySelector(`[data-component-id="${CSS.escape(note.componentId)}"]`);
        if (byComponent) {
          const r = byComponent.getBoundingClientRect();
          return { left: r.left, top: r.top, width: r.width, height: r.height };
        }
      } catch (_) {}
    }
    const anchor = note.anchorRoot
      ? document.getElementById(note.anchorRoot)
      : root;
    const scope = note.path ? anchor?.querySelector(note.path) : anchor;
    if (!scope || !scope.getClientRects().length) return null;
    const r = scope.getBoundingClientRect();
    return note.region
      ? {
          left: r.left + note.region.x * r.width,
          top: r.top + note.region.y * r.height,
          width: note.region.w * r.width,
          height: note.region.h * r.height,
        }
      : { left: r.left, top: r.top, width: r.width, height: r.height };
  }
  function anchorElement(note) {
    const root = document.getElementById(note.screen);
    if (!root || root.classList.contains("hidden")) return null;
    if (note.frame) return resolveFrameTarget(root.querySelector(".prototype-frame")?.contentDocument, note.frameAnchor);
    if (note.elementId) {
      const byId = document.getElementById(note.elementId);
      if (byId && root.contains(byId)) return byId;
    }
    if (note.componentId) {
      try {
        const byComponent = root.querySelector(`[data-component-id="${CSS.escape(note.componentId)}"]`);
        if (byComponent) return byComponent;
      } catch (_) {}
    }
    const anchor = note.anchorRoot
      ? document.getElementById(note.anchorRoot)
      : root;
    if (!anchor) return null;
    try {
      return note.path ? anchor.querySelector(note.path) : anchor;
    } catch {
      return null;
    }
  }
  function resolveFrameTarget(doc, anchor) {
    if (!doc?.body || !anchor) return null;
    if (anchor.elementId) {
      const byId = doc.getElementById(anchor.elementId);
      if (byId) return byId;
    }
    if (anchor.componentId) {
      try {
        const byComponent = doc.querySelector(`[data-component-id="${CSS.escape(anchor.componentId)}"]`);
        if (byComponent) return byComponent;
      } catch (_) {}
    }
    try {
      return anchor.path ? doc.body.querySelector(anchor.path) : doc.body;
    } catch (_) {
      return null;
    }
  }
  const tip = document.createElement("div");
  tip.className = "dc-tip";
  tip.hidden = true;
  tip.setAttribute("role", "dialog");
  tip.setAttribute("aria-label", "Nội dung ghi chú");
  document.body.append(tip);
  function editNote(n) {
    tip.hidden = true;
    panel.hidden = false;
    syncToggle();
    editing = n.id;
    target = { ...n };
    $("dc-repick").hidden = false;
    form.hidden = false;
    $("dc-location").textContent = "Vị trí: " + n.screen;
    $("dc-title").value = n.title;
    $("dc-text").value = n.text;
    $("dc-text").focus();
  }
  async function toggleResolved(note) {
    const old = !!note.resolved;
    note.resolved = !old;
    try {
      await save();
    } catch (e) {
      note.resolved = old;
      localStorage.setItem(KEY, JSON.stringify(notes));
      alert("Không thể lưu trạng thái.");
      return false;
    }
    render();
    return true;
  }
  function showTip(note, anchor) {
    tip.replaceChildren();
    const title = document.createElement("strong");
    title.textContent = note.title;
    const body = document.createElement("p");
    body.textContent = note.text;
    const close = document.createElement("button");
    close.className = "dc-tip-close";
    close.type = "button";
    close.textContent = "×";
    close.setAttribute("aria-label", "Đóng ghi chú");
    close.onclick = () => {
      tip.hidden = true;
    };
    const actions = document.createElement("div");
    actions.className = "dc-tip-actions";
    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = "Sửa";
    edit.onclick = () => editNote(note);
    const resolve = document.createElement("button");
    resolve.type = "button";
    resolve.textContent = note.resolved ? "Mở lại" : "Resolve";
    resolve.onclick = async () => {
      if (await toggleResolved(note)) {
        tip.hidden = true;
      }
    };
    actions.append(edit, resolve);
    if (note.resolved) {
      const state = document.createElement("small");
      state.className = "dc-resolved-label";
      state.textContent = "Đã hoàn thành";
      tip.append(state);
    }
    tip.append(close, title, body, actions);
    tip.hidden = false;
    const r = anchor.getBoundingClientRect();
    tip.style.left =
      Math.max(8, Math.min(r.left, innerWidth - tip.offsetWidth - 8)) + "px";
    tip.style.top =
      Math.max(8, Math.min(r.bottom + 8, innerHeight - tip.offsetHeight - 8)) +
      "px";
  }
  document.addEventListener("pointerdown", (e) => {
    if (!tip.hidden && !tip.contains(e.target) && !e.target.closest(".dc-pin"))
      tip.hidden = true;
  });
  function drawPins() {
    pins.replaceChildren();
    notes.forEach((n, i) => {
      const r = boxFor(n);
      if (!r || r.top + r.height < 0 || r.top > innerHeight) return;
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "dc-pin" + (n.resolved ? " dc-pin-resolved" : "");
      pin.dataset.designPinId = n.id;
      pin.textContent = String(i + 1);
      pin.title = n.title;
      pin.style.left = Math.max(0, r.left - 12) + "px";
      pin.style.top = Math.max(0, r.top - 12) + "px";
      pin.onclick = () => showTip(n, pin);
      pins.append(pin);
    });
  }
  function syncToggle() {
    $("dc-toggle").setAttribute("aria-expanded", String(!panel.hidden));
    $("dc-count").textContent = notes.length;
  }
  function stopPick() {
    frameCleanup?.();
    frameCleanup = null;
    picking = false;
    start = null;
    document.body.classList.remove("dc-picking");
    hover.hidden = true;
    drag.hidden = true;
  }
  function openPickedTarget(next, label) {
    stopPick();
    target = next;
    panel.hidden = false;
    form.hidden = false;
    syncToggle();
    $("dc-location").textContent = "Vị trí: " + next.screen + " · " + label;
    if (!repicking) {
      $("dc-title").value = label;
      $("dc-text").value = "";
    }
    repicking = false;
    $("dc-text").focus();
  }
  function frameComponent(el) {
    if (!el) return null;
    return el.closest?.(
      '[data-component-id],[data-component],[data-ux],[data-testid],button,input,textarea,select,a,[role="button"],[role="dialog"],img,video,canvas,h1,h2,h3,h4,label,td,th,tr,form,fieldset,nav,aside,main,section,article,svg,[class*="card"],[class*="panel"],[class*="row"]',
    ) || el;
  }
  function startFramePick() {
    if (!picking || frameCleanup) return;
    const frame = document.querySelector("#prototype:not(.hidden) .prototype-frame"),
      doc = frame?.contentDocument;
    if (!frame || !doc?.body) {
      if (frame) frame.addEventListener("load", startFramePick, { once: true });
      return;
    }
    let startFrame = null;
    const hoverFrame = doc.createElement("div");
    hoverFrame.dataset.designPickerHover = "";
    Object.assign(hoverFrame.style, {
      position: "fixed",
      display: "none",
      zIndex: "2147483646",
      border: "2px solid #5145e8",
      background: "#5145e820",
      borderRadius: "4px",
      pointerEvents: "none",
      boxSizing: "border-box",
    });
    doc.body.append(hoverFrame);
    const move = (event) => {
      if (startFrame) return;
      const element = frameComponent(event.target);
      if (!element || element.hasAttribute("data-business-tip") || element.hasAttribute("data-business-pin")) {
        hoverFrame.style.display = "none";
        return;
      }
      const r = element.getBoundingClientRect();
      Object.assign(hoverFrame.style, { display: "block", left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    };
    const down = (event) => {
      if (event.button !== 0 || event.target.closest?.("[data-business-tip],[data-business-pin]")) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      startFrame = { x: event.clientX, y: event.clientY, element: event.target };
    };
    const up = (event) => {
      if (!startFrame) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const width = Math.abs(event.clientX - startFrame.x),
        height = Math.abs(event.clientY - startFrame.y),
        isRegion = width > 20 && height > 20;
      let element = frameComponent(startFrame.element);
      if (isRegion) {
        element = startFrame.element;
        while (element !== doc.body && !element.contains(event.target)) element = element.parentElement;
        while (element !== doc.body) {
          const r = element.getBoundingClientRect();
          if (r.left <= Math.min(startFrame.x, event.clientX) && r.top <= Math.min(startFrame.y, event.clientY) && r.right >= Math.max(startFrame.x, event.clientX) && r.bottom >= Math.max(startFrame.y, event.clientY)) break;
          element = element.parentElement;
        }
      }
      if (!element || !doc.body.contains(element)) return;
      const rect = element.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const frameAnchor = {
        kind: isRegion ? "region" : "component",
        elementId: element.id || undefined,
        componentId: element.dataset.componentId || undefined,
        path: pathFor(element, doc.body),
        x: (startFrame.x - rect.left) / rect.width,
        y: (startFrame.y - rect.top) / rect.height,
      };
      if (isRegion) frameAnchor.region = { x: (Math.min(startFrame.x, event.clientX) - rect.left) / rect.width, y: (Math.min(startFrame.y, event.clientY) - rect.top) / rect.height, w: width / rect.width, h: height / rect.height };
      const next = { screen: "prototype", frame: true, frameAnchor };
      const block = (click) => { click.preventDefault(); click.stopImmediatePropagation(); };
      doc.addEventListener("click", block, { capture: true, once: true });
      openPickedTarget(next, isRegion ? "Vùng khoanh" : componentLabel(element));
    };
    const key = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      stopPick();
      panel.hidden = false;
      syncToggle();
    };
    const cleanup = () => {
      doc.removeEventListener("pointermove", move, true);
      doc.removeEventListener("pointerdown", down, true);
      doc.removeEventListener("pointerup", up, true);
      doc.removeEventListener("keydown", key, true);
      hoverFrame.remove();
    };
    frameCleanup = cleanup;
    doc.addEventListener("pointermove", move, true);
    doc.addEventListener("pointerdown", down, true);
    doc.addEventListener("pointerup", up, true);
    doc.addEventListener("keydown", key, true);
  }
  function render() {
    syncToggle();
    const list = $("dc-list");
    list.replaceChildren();
    if (!notes.length) return;
    notes.forEach((n, i) => {
      const article = document.createElement("article");
      article.id = "dc-note-" + n.id;
      article.classList.toggle("dc-note-resolved", !!n.resolved);
      const title = document.createElement("strong");
      title.textContent = i + 1 + ". " + n.title;
      const text = document.createElement("p");
      text.textContent = n.text;
      const actions = document.createElement("div");
      actions.className = "dc-actions";
      const locate = document.createElement("button");
      locate.type = "button";
      locate.textContent = "Đến vị trí";
      locate.onclick = () => {
        showView(n.screen);
        panel.hidden = true;
        syncToggle();
        requestAnimationFrame(() => {
          anchorElement(n)?.scrollIntoView({ block: "center", behavior: "smooth" });
          setTimeout(() => {
            drawPins();
            const pin = document.querySelector(
              `[data-design-pin-id="${CSS.escape(String(n.id))}"]`,
            );
            pin?.classList.add("dc-pin-focus");
            setTimeout(() => pin?.classList.remove("dc-pin-focus"), 1200);
          }, 350);
        });
      };
      const edit = document.createElement("button");
      edit.type = "button";
      edit.textContent = "Sửa";
      edit.onclick = () => editNote(n);
      const del = document.createElement("button");
      del.type = "button";
      del.textContent = "Xóa";
      del.onclick = async () => {
        const ok = await window.HubUI?.confirmDialog?.({ title: "Xác nhận xóa ghi chú", message: "Xóa ghi chú này?" });
        if (!ok) return;
        const old = notes;
        notes = notes.filter((x) => x.id !== n.id);
        try {
          await save();
        } catch (e) {
          notes = old;
          localStorage.setItem(KEY, JSON.stringify(notes));
          alert("Không thể xóa trên máy.");
          return;
        }
        render();
        drawPins();
      };
      const resolve = document.createElement("button");
      resolve.type = "button";
      resolve.textContent = n.resolved ? "Mở lại" : "Resolve";
      resolve.onclick = () => toggleResolved(n);
      title.title = "Xem vị trí";
      title.onclick = locate.onclick;
      actions.append(locate, edit, resolve, del);
      article.append(title, text, actions);
      list.append(article);
    });
    drawPins();
  }
  $("dc-toggle").onclick = () => {
    panel.hidden = !panel.hidden;
    syncToggle();
    if (!panel.hidden) render();
  };
  $("dc-close").onclick = () => {
    panel.hidden = true;
    syncToggle();
  };
  $("dc-pick").onclick = () => {
    editing = null;
    target = null;
    repicking = false;
    $("dc-repick").hidden = true;
    form.hidden = true;
    panel.hidden = true;
    syncToggle();
    picking = true;
    document.body.classList.add("dc-picking");
    startFramePick();
  };
  $("dc-repick").onclick = () => {
    repicking = true;
    panel.hidden = true;
    syncToggle();
    picking = true;
    document.body.classList.add("dc-picking");
    startFramePick();
  };
  $("dc-cancel").onclick = () => {
    form.hidden = true;
    editing = null;
    target = null;
    stopPick();
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && picking) {
      stopPick();
      panel.hidden = false;
      syncToggle();
    }
  });
  document.addEventListener("mousemove", (e) => {
    if (!picking) return;
    if (start) {
      const x = Math.min(start.x, e.clientX),
        y = Math.min(start.y, e.clientY);
      Object.assign(drag.style, {
        left: x + "px",
        top: y + "px",
        width: Math.abs(e.clientX - start.x) + "px",
        height: Math.abs(e.clientY - start.y) + "px",
      });
      drag.hidden = false;
      hover.hidden = true;
      return;
    }
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el || el.closest("#dc-panel,#dc-toggle,#dc-pins")) {
      hover.hidden = true;
      return;
    }
    const r = component(el).getBoundingClientRect();
    Object.assign(hover.style, {
      left: r.left + "px",
      top: r.top + "px",
      width: r.width + "px",
      height: r.height + "px",
    });
    hover.hidden = false;
  });
  document.addEventListener(
    "mousedown",
    (e) => {
      if (
        !picking ||
        e.button !== 0 ||
        e.target.closest("#dc-panel,#dc-toggle,#dc-pins")
      )
        return;
      e.preventDefault();
      start = { x: e.clientX, y: e.clientY, el: e.target };
    },
    true,
  );
  document.addEventListener(
    "mouseup",
    (e) => {
      if (!picking || !start) return;
      e.preventDefault();
      e.stopPropagation();
      const root = screen();
      if (!root) {
        stopPick();
        return;
      }
      const width = Math.abs(e.clientX - start.x),
        height = Math.abs(e.clientY - start.y);
      const el = component(start.el);
      const isRegion = width > 20 && height > 20;
      const anchor = root.contains(el)
        ? root
        : document.getElementById("hub-page");
      const scope = isRegion ? anchor : el;
      const r = scope.getBoundingClientRect();
      target = {
        screen: root.id,
        anchorRoot: anchor.id,
        path: pathFor(scope, anchor),
        elementId: !isRegion && scope.id ? scope.id : undefined,
        componentId: !isRegion && scope.dataset.componentId ? scope.dataset.componentId : undefined,
        region: isRegion
          ? {
              x: (Math.min(start.x, e.clientX) - r.left) / r.width,
              y: (Math.min(start.y, e.clientY) - r.top) / r.height,
              w: width / r.width,
              h: height / r.height,
            }
          : null,
      };
      const label = isRegion ? "Vùng khoanh" : componentLabel(el);
      openPickedTarget(target, label);
      document.addEventListener(
        "click",
        function block(ev) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
        },
        { capture: true, once: true },
      );
    },
    true,
  );
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (!target) return;
    const title = $("dc-title").value.trim(),
      text = $("dc-text").value.trim();
    if (!title || !text) return;
    if (editing) {
      const n = notes.find((x) => x.id === editing);
      if (n)
        Object.assign(n, {
          ...target,
          id: n.id,
          createdAt: n.createdAt,
          title,
          text,
        });
    } else
      notes.push({
        ...target,
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        title,
        text,
        createdAt: new Date().toISOString(),
      });
    try {
      await save();
    } catch (err) {
      alert("Chưa lưu được lên backend. Ghi chú vẫn còn trong trình duyệt.");
      return;
    }
    form.hidden = true;
    editing = null;
    target = null;
    render();
  };
  function download(filename, type, content) {
    const a = document.createElement("a"),
      url = URL.createObjectURL(new Blob([content], { type }));
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  $("dc-json").onclick = () =>
    download(
      "business-hub-design-comments.json",
      "application/json",
      JSON.stringify(notes, null, 2),
    );
  function attachPrototypeFrameObserver(frame) {
    const doc = frame?.contentDocument;
    if (!doc?.body || doc.body.dataset.designCommentsObserved) return;
    doc.body.dataset.designCommentsObserved = "true";
    doc.addEventListener("scroll", drawPins, true);
    new MutationObserver(() => requestAnimationFrame(drawPins)).observe(doc.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["hidden", "class", "style", "data-component-id"],
    });
  }
  const prototypeFrame = document.querySelector(".prototype-frame");
  prototypeFrame?.addEventListener("load", () => attachPrototypeFrameObserver(prototypeFrame));
  attachPrototypeFrameObserver(prototypeFrame);
  window.addEventListener("scroll", drawPins, { passive: true });
  window.addEventListener("resize", drawPins);
  new MutationObserver(drawPins).observe(document.querySelector(".page"), {
    attributes: true,
    subtree: true,
    attributeFilter: ["class"],
  });
  panel.inert = true;
  render();
  loadBackend().finally(() => {
    panel.inert = false;
  });
})();
