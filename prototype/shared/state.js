const hubStore = {
  status: { online: null, lastError: null },
  localKey: (key) => "hub-state-" + key,
  readLocal(key, fallback) {
    try {
      const local = localStorage.getItem(this.localKey(key));
      return local ? JSON.parse(local) : fallback;
    } catch (e) {
      return fallback;
    }
  },
  writeLocal(key, value) {
    try {
      localStorage.setItem(this.localKey(key), JSON.stringify(value));
      return true;
    } catch (e) {
      this.status.lastError = e;
      return false;
    }
  },
  async load(key, fallback) {
    const production = window.hubSupabase && !["localhost", "127.0.0.1"].includes(location.hostname);
    if (!production && location.protocol !== "file:") {
      try {
        const r = await fetch("/api/state/" + encodeURIComponent(key), {
          cache: "no-store",
        });
        if (!r.ok) throw Error("HTTP " + r.status);
        const value = await r.json();
        this.status = { online: true, lastError: null };
        if (value !== null) {
          this.writeLocal(key, value);
          return value;
        }
      } catch (e) {
        this.status = { online: false, lastError: e };
        console.warn("Không đọc được dữ liệu server:", key, e);
      }
    }
    if (window.hubSupabase) {
      try { const value = await window.hubSupabase.state('/api/state/' + encodeURIComponent(key), { method: 'GET' }); if (value !== null) { this.status = { online: true, lastError: null }; this.writeLocal(key, value); return value; } } catch (e) { this.status = { online: false, lastError: e }; }
    }
    return this.readLocal(key, fallback);
  },
  async save(key, value) {
    if (location.protocol === "file:") {
      if (!this.writeLocal(key, value)) {
        alert("Không lưu được dữ liệu trong trình duyệt.");
        return false;
      }
      alert(
        "Đã lưu tạm trong trình duyệt. Mở Business Hub qua server để lưu trên máy.",
      );
      return false;
    }
    const production = window.hubSupabase && !["localhost", "127.0.0.1"].includes(location.hostname);
    if (production) {
      try { await window.hubSupabase.state('/api/state/' + encodeURIComponent(key), { method: 'POST', body: JSON.stringify(value) }); this.status = { online: true, lastError: null }; this.writeLocal(key, value); return true; } catch (e) { this.status = { online: false, lastError: e }; }
    }
    try {
      const headers = { "Content-Type": "application/json" };
      if (window.hubActiveCR) headers["X-Active-CR"] = window.hubActiveCR;
      const r = await fetch("/api/state/" + encodeURIComponent(key), {
        method: "POST",
        cache: "no-store",
        headers,
        body: JSON.stringify(value),
      });
      if (!r.ok) throw Error("HTTP " + r.status);
      this.status = { online: true, lastError: null };
      this.writeLocal(key, value);
      window.dispatchEvent(new CustomEvent("hub:state-saved", { detail: { key } }));
      return true;
    } catch (e) {
      this.status = { online: false, lastError: e };
      if (window.hubSupabase) {
        try { await window.hubSupabase.state('/api/state/' + encodeURIComponent(key), { method: 'POST', body: JSON.stringify(value) }); this.status = { online: true, lastError: null }; this.writeLocal(key, value); return true; } catch (supabaseError) { this.status.lastError = supabaseError; }
      }
      alert("Không lưu được lên backend; dữ liệu chưa được ghi."); return false;
    }
  },
  async saveBatch(states) {
    if (!states || typeof states !== "object" || !Object.keys(states).length) return false;
    if (location.protocol === "file:") {
      Object.entries(states).forEach(([key, value]) => this.writeLocal(key, value));
      return false;
    }
    const production = window.hubSupabase && !["localhost", "127.0.0.1"].includes(location.hostname);
    if (production) {
      await window.hubSupabase.stateBatch(states);
      Object.entries(states).forEach(([key, value]) => this.writeLocal(key, value));
      return true;
    }
    try {
      const headers = { "Content-Type": "application/json" };
      if (window.hubActiveCR) headers["X-Active-CR"] = window.hubActiveCR;
      const response = await fetch("/api/state/batch", { method: "POST", cache: "no-store", headers, body: JSON.stringify({ states }) });
      if (!response.ok) throw Error("HTTP " + response.status);
      Object.entries(states).forEach(([key, value]) => this.writeLocal(key, value));
      this.status = { online: true, lastError: null };
      return true;
    } catch (e) {
      this.status = { online: false, lastError: e };
      throw e;
    }
  },
};
window.hubStore = hubStore;
