(() => {
  const frame = () => document.querySelector(".prototype-frame");
  let notes = [],
    cancelPick = null,
    closeTip = null,
    resizeObserver,
    observed = new WeakSet();
  function pathFor(el, root) {
    const parts = [];
    while (el && el !== root) {
      let n = 1,
        prev = el;
      while ((prev = prev.previousElementSibling))
        if (prev.tagName === el.tagName) n++;
      parts.unshift(el.tagName.toLowerCase() + ":nth-of-type(" + n + ")");
      el = el.parentElement;
    }
    return parts.join(" > ");
  }
  function resolveAnchor(doc, anchor) {
    if (anchor.selector) {
      try {
        return (
          [...doc.querySelectorAll(anchor.selector)].find(
            (el) =>
              el.getClientRects().length && !el.closest("[hidden],[inert]"),
          ) || null
        );
      } catch {
        return null;
      }
    }
    if (anchor.elementId) return doc.getElementById(anchor.elementId);
    if (anchor.caseId && anchor.targetClass) {
      const rows = [...doc.querySelectorAll("[data-case-id]")].filter(
        (el) => el.dataset.caseId === anchor.caseId,
      );
      return (
        rows
          .map((row) => row.querySelector("." + CSS.escape(anchor.targetClass)))
          .find((el) => el?.getClientRects().length) || null
      );
    }
    try {
      return anchor.path ? doc.body.querySelector(anchor.path) : doc.body;
    } catch {
      return null;
    }
  }
  function draw() {
    const doc = frame()?.contentDocument;
    if (!doc?.body) return;
    doc
      .querySelectorAll("[data-business-pin],[data-business-outline]")
      .forEach((e) => e.remove());
    const placedPins = [];
    notes.forEach((note, i) => {
      if (!note.anchor) return;
      const anchor = note.anchor,
        target = resolveAnchor(doc, anchor);
      if (
        !target ||
        !target.getClientRects().length ||
        target.closest("[hidden]") ||
        doc.defaultView.getComputedStyle(target).visibility === "hidden"
      )
        return;
      if (resizeObserver && !observed.has(target)) {
        observed.add(target);
        resizeObserver.observe(target);
      }
      const r = target.getBoundingClientRect(),
        region = anchor.region,
        x = region ? r.left + region.x * r.width : r.left + anchor.x * r.width,
        y = region ? r.top + region.y * r.height : r.top + anchor.y * r.height;
      let pinX = x;
      let pinY = y;
      while (placedPins.some((point) => Math.abs(point.x - pinX) < 24 && Math.abs(point.y - pinY) < 24)) pinY += 24;
      placedPins.push({ x: pinX, y: pinY });
      let visible = {
        left: 0,
        top: 0,
        right: doc.documentElement.clientWidth,
        bottom: doc.documentElement.clientHeight,
      };
      for (
        let parent = target.parentElement;
        parent && parent !== doc.body;
        parent = parent.parentElement
      ) {
        const css = doc.defaultView.getComputedStyle(parent);
        if (
          /auto|scroll|hidden|clip/.test(css.overflowX + " " + css.overflowY)
        ) {
          const b = parent.getBoundingClientRect();
          if (/auto|scroll|hidden|clip/.test(css.overflowX)) {
            visible.left = Math.max(visible.left, b.left);
            visible.right = Math.min(visible.right, b.right);
          }
          if (/auto|scroll|hidden|clip/.test(css.overflowY)) {
            visible.top = Math.max(visible.top, b.top);
            visible.bottom = Math.min(visible.bottom, b.bottom);
          }
        }
      }
      const bx = region ? x : r.left,
        by = region ? y : r.top,
        bw = region ? region.w * r.width : r.width,
        bh = region ? region.h * r.height : r.height;
      const left = Math.max(bx, visible.left),
        top = Math.max(by, visible.top),
        right = Math.min(bx + bw, visible.right),
        bottom = Math.min(by + bh, visible.bottom);
      if (right <= left || bottom <= top) return;
      let box = null;
      if (region || anchor.kind === "component") {
        box = doc.createElement("div");
        box.dataset.businessOutline = "";
        box.dataset.businessOutlineId = String(note.id || note.sourceId || i);
        Object.assign(box.style, {
          position: "fixed",
          left: left + "px",
          top: top + "px",
          width: right - left + "px",
          height: bottom - top + "px",
          boxSizing: "border-box",
          border: "2px solid #5145e8",
          background: "#5145e814",
          borderRadius: "4px",
          pointerEvents: "none",
          zIndex: "2147483644",
          display: "none",
        });
        box.style.setProperty("display", "none", "important");
        doc.body.append(box);
      }
      if (
        x < visible.left ||
        y < visible.top ||
        x > visible.right ||
        y > visible.bottom
      )
        return;
      const pin = doc.createElement("button");
      pin.type = "button";
      pin.dataset.businessPin = "";
      pin.textContent = String(i + 1);
      pin.title = note.title;
      pin.setAttribute("aria-label", "Ghi chú " + (i + 1) + ": " + note.title);
      Object.assign(pin.style, {
        position: "fixed",
        left: pinX - 9 + "px",
        top: pinY - 9 + "px",
        width: "18px",
        height: "18px",
        zIndex: "2147483645",
        border: "0",
        borderRadius: "50%",
        background: "#5145e8",
        color: "#fff",
        fontWeight: "700",
        fontSize: "10px",
        lineHeight: "1",
        padding: "0",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
        cursor: "pointer",
      });
      pin.addEventListener("mouseenter", () => {
        if (box) box.style.setProperty("display", "block", "important");
      });
      pin.addEventListener("mouseleave", () => {
        if (box) box.style.setProperty("display", "none", "important");
      });
      pin.onclick = (e) => {
        e.stopPropagation();
        closeTip?.();
        const tip = doc.createElement("div");
        tip.dataset.businessTip = "";
        Object.assign(tip.style, {
          position: "fixed",
          left:
            Math.max(8, Math.min(pinX, doc.documentElement.clientWidth - 300)) +
            "px",
          top:
            Math.max(
              8,
              Math.min(pinY + 16, doc.documentElement.clientHeight - 180),
            ) + "px",
          zIndex: "2147483646",
          width: "270px",
          padding: "12px",
          background: "#fff",
          border: "1px solid #d9d7ef",
          borderRadius: "10px",
          boxShadow: "0 6px 24px #0003",
          color: "#24334b",
          font: "13px/1.5 sans-serif",
        });
        const close = () => {
          tip.remove();
          doc.removeEventListener("pointerdown", outside, true);
          document.removeEventListener("pointerdown", outside, true);
          closeTip = null;
        };
        closeTip = close;
        const outside = (event) => {
          if (
            !tip.contains(event.target) &&
            !event.target.closest?.("[data-business-pin]")
          )
            close();
        };
        const show = () => {
          tip.replaceChildren();
          const title = doc.createElement("strong"),
            body = doc.createElement("p"),
            actions = doc.createElement("div");
          title.textContent = note.title;
          body.textContent = note.text;
          body.style.whiteSpace = "pre-wrap";
          const edit = doc.createElement("button"),
            remove = doc.createElement("button");
          edit.type = remove.type = "button";
          edit.textContent = "Sửa";
          remove.textContent = "Xóa";
          edit.onclick = () => {
            tip.replaceChildren();
            const form = doc.createElement("form"),
              name = doc.createElement("input"),
              text = doc.createElement("textarea"),
              save = doc.createElement("button"),
              cancel = doc.createElement("button");
            name.value = note.title;
            name.required = true;
            name.setAttribute("aria-label", "Tên comment");
            text.value = note.text;
            text.required = true;
            text.rows = 5;
            text.setAttribute("aria-label", "Nội dung comment");
            for (const field of [name, text])
              Object.assign(field.style, {
                display: "block",
                width: "100%",
                boxSizing: "border-box",
                marginBottom: "8px",
              });
            save.type = "submit";
            save.textContent = "Lưu";
            cancel.type = "button";
            cancel.textContent = "Hủy";
            cancel.onclick = show;
            form.onsubmit = async (event) => {
              event.preventDefault();
              const title = name.value.trim(),
                body = text.value.trim();
              if (!title || !body) return;
              if (
                await window.updateBusinessComment(note, { title, text: body })
              ) {
                note.title = title;
                note.text = body;
                show();
              }
            };
            form.append(name, text, save, cancel);
            tip.append(form);
            name.focus();
          };
          remove.onclick = async () => {
            if (
              confirm("Xóa ghi chú nghiệp vụ này?") &&
              (await window.deleteBusinessComment(note))
            )
              close();
          };
          actions.append(edit, remove);
          tip.append(title, body, actions);
        };
        show();
        doc.body.append(tip);
        doc.addEventListener("pointerdown", outside, true);
        document.addEventListener("pointerdown", outside, true);
      };
      doc.body.append(pin);
    });
  }
  window.renderBusinessPins = (list) => {
    notes = list;
    draw();
  };
  window.highlightBusinessPin = (note) => {
    const doc = frame()?.contentDocument;
    if (!doc?.body) return;
    const id = String(note?.id || note?.sourceId || "");
    const box = doc.querySelector(
      `[data-business-outline-id=\"${CSS.escape(id)}\"]`,
    );
    if (box) box.style.setProperty("display", "block", "important");
  };
  window.clearBusinessHighlight = (note) => {
    const doc = frame()?.contentDocument;
    if (!doc?.body) return;
    const id = String(note?.id || note?.sourceId || "");
    const box = doc.querySelector(
      `[data-business-outline-id=\"${CSS.escape(id)}\"]`,
    );
    if (box) box.style.setProperty("display", "none", "important");
  };
  window.locateBusinessPin = (note) => {
    if (!note.anchor) return;
    const doc = frame()?.contentDocument;
    if (!doc?.body) return;
    const target = resolveAnchor(doc, note.anchor);
    target?.scrollIntoView({ block: "center", behavior: "smooth" });
    setTimeout(draw, 350);
  };
  window.pickBusinessPin = (done) => {
    const doc = frame()?.contentDocument;
    if (!doc?.body) {
      alert("Prototype chưa sẵn sàng.");
      return;
    }
    cancelPick?.();
    let start, selection;
    const hover = doc.createElement("div");
    hover.dataset.businessTip = "";
    Object.assign(hover.style, {
      position: "fixed",
      display: "none",
      zIndex: "2147483645",
      border: "2px solid #5145e8",
      background: "#5145e820",
      borderRadius: "4px",
      pointerEvents: "none",
      boxSizing: "border-box",
    });
    doc.body.append(hover);
    const component = (el) => {
      const image = el.closest("img,video,canvas");
      if (image) return image;
      const control = el.closest(
        "button,input,textarea,select,a,[role=button]",
      );
      if (control) return control;
      return (
        el.closest("h1,h2,h3,h4,label,td,th,span,div,article,section,svg") || el
      );
    };
    const notice = doc.createElement("div");
    notice.textContent = "Chọn vị trí hoặc kéo khoanh vùng · Esc để hủy";
    Object.assign(notice.style, {
      position: "fixed",
      top: "12px",
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: "2147483647",
      padding: "8px 12px",
      borderRadius: "8px",
      background: "#5145e8",
      color: "#fff",
      font: "13px sans-serif",
      pointerEvents: "none",
    });
    notice.dataset.businessTip = "";
    doc.body.append(notice);
    const style = doc.createElement("style");
    style.textContent =
      "*{cursor:crosshair!important}[data-business-pin]{pointer-events:none!important}";
    doc.head.append(style);
    const clean = () => {
      doc.removeEventListener("pointerleave", leave, true);
      doc.removeEventListener("scroll", leave, true);
      document.removeEventListener("keydown", key, true);
      doc.removeEventListener("pointerdown", down, true);
      doc.removeEventListener("pointerup", up, true);
      doc.removeEventListener("pointermove", move, true);
      selection?.remove();
      hover.remove();
      doc.removeEventListener("keydown", key, true);
      style.remove();
      notice.remove();
      cancelPick = null;
    };
    const leave = () => {
      hover.style.display = "none";
    };
    const down = (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      start = { x: e.clientX, y: e.clientY, target: e.target };
    };
    const move = (e) => {
      if (!start) {
        const target = component(e.target),
          r = target.getBoundingClientRect();
        Object.assign(hover.style, {
          display: "block",
          left: r.left + "px",
          top: r.top + "px",
          width: r.width + "px",
          height: r.height + "px",
        });
        return;
      }
      hover.style.display = "none";
      if (!selection) {
        selection = doc.createElement("div");
        selection.dataset.businessTip = "";
        Object.assign(selection.style, {
          position: "fixed",
          zIndex: "2147483646",
          border: "2px dashed #5145e8",
          background: "#5145e820",
          pointerEvents: "none",
          boxSizing: "border-box",
        });
        doc.body.append(selection);
      }
      Object.assign(selection.style, {
        left: Math.min(start.x, e.clientX) + "px",
        top: Math.min(start.y, e.clientY) + "px",
        width: Math.abs(e.clientX - start.x) + "px",
        height: Math.abs(e.clientY - start.y) + "px",
      });
    };
    const up = (e) => {
      if (!start) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const region =
        Math.abs(e.clientX - start.x) > 20 &&
        Math.abs(e.clientY - start.y) > 20;
      let target = component(start.target);
      if (region) {
        target = start.target;
        while (target !== doc.body && !target.contains(e.target))
          target = target.parentElement;
        while (target !== doc.body) {
          const r = target.getBoundingClientRect();
          if (
            r.left <= Math.min(start.x, e.clientX) &&
            r.top <= Math.min(start.y, e.clientY) &&
            r.right >= Math.max(start.x, e.clientX) &&
            r.bottom >= Math.max(start.y, e.clientY)
          )
            break;
          target = target.parentElement;
        }
      }
      if (!doc.body.contains(target)) {
        clean();
        return;
      }
      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        clean();
        return;
      }
      const anchor = {
        path: pathFor(target, doc.body),
        kind: region ? "region" : "component",
        x: (start.x - rect.left) / rect.width,
        y: (start.y - rect.top) / rect.height,
      };
      if (target.id && doc.getElementById(target.id) === target)
        anchor.elementId = target.id;
      const caseRow = target.closest("[data-case-id]"),
        targetClass = ["ux-case-row-thumb__img", "ux-case-grid-card__img"].find(
          (name) => target.classList.contains(name),
        );
      if (!region && caseRow && targetClass) {
        anchor.caseId = caseRow.dataset.caseId;
        anchor.targetClass = targetClass;
      }
      if (region)
        anchor.region = {
          x: (Math.min(start.x, e.clientX) - rect.left) / rect.width,
          y: (Math.min(start.y, e.clientY) - rect.top) / rect.height,
          w: Math.abs(e.clientX - start.x) / rect.width,
          h: Math.abs(e.clientY - start.y) / rect.height,
        };
      clean();
      const block = (ev) => {
        ev.preventDefault();
        ev.stopImmediatePropagation();
      };
      doc.addEventListener("click", block, { capture: true, once: true });
      setTimeout(() => doc.removeEventListener("click", block, true), 0);
      done(anchor);
    };
    const key = (e) => {
      if (e.key === "Escape") clean();
    };
    document.addEventListener("keydown", key, true);
    doc.addEventListener("pointerleave", leave, true);
    doc.addEventListener("scroll", leave, true);
    doc.addEventListener("pointerdown", down, true);
    doc.addEventListener("pointerup", up, true);
    doc.addEventListener("pointermove", move, true);
    doc.addEventListener("keydown", key, true);
    cancelPick = clean;
    frame().focus();
  };
  document.addEventListener("DOMContentLoaded", () => {
    const f = frame();
    let attached;
    const attach = () => {
      const doc = f.contentDocument;
      if (!doc?.body || doc === attached) return;
      cancelPick?.();
      attached = doc;
      doc.addEventListener("scroll", draw, true);
      f.contentWindow.addEventListener("resize", draw);
      resizeObserver?.disconnect();
      observed = new WeakSet();
      resizeObserver = new ResizeObserver(() => draw());
      resizeObserver.observe(doc.body);
      let pending = false;
      new MutationObserver((records) => {
        const own = (n) =>
          n.nodeType === 1 &&
          (n.hasAttribute("data-business-pin") ||
            n.hasAttribute("data-business-tip") ||
            n.hasAttribute("data-business-outline"));
        if (
          records.some((r) =>
            r.type === "attributes"
              ? !own(r.target)
              : ![...r.addedNodes, ...r.removedNodes].every(own),
          ) &&
          !pending
        ) {
          pending = true;
          requestAnimationFrame(() => {
            pending = false;
            draw();
          });
        }
      }).observe(doc.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["hidden", "aria-hidden", "class", "style"],
      });
      draw();
    };
    f.addEventListener("load", attach);
    new MutationObserver(() => {
      if (document.getElementById("prototype")?.classList.contains("hidden"))
        cancelPick?.();
    }).observe(document.getElementById("prototype"), {
      attributes: true,
      attributeFilter: ["class"],
    });
    attach();
  });
})();
