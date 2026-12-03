(() => {
  const esc = window.HubUI.escapeHtml;
  const SOURCES = ['Tự phát hiện', 'Review', 'Stakeholder', 'Quy định', 'Comment prototype'];
  const STATUSES = ['Mở', 'Đã xong', 'Hủy'];
  const ARTEFACT_TYPES = ['Flow node', 'Use case', 'Màn hình', 'Dòng IA', 'Rule', 'Comment'];

  let crs = [];
  let auditLogs = [];
  let versions = [];
  let selectedId = null;
  let activeSubTab = 'list';
  let filterQuery = '';
  let filterStatus = '';
  let filterSource = '';
  let auditFilterCR = '';
  let auditFilterType = '';
  let versionFilterCR = '';

  window.hubActiveCR = localStorage.getItem('hub-active-cr') || '';

  async function api(url, opts = {}) {
    if (location.protocol === 'file:') return null;
    const headers = { ...(opts.headers || {}) };
    if (opts.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
    if (window.hubActiveCR) headers['X-Active-CR'] = window.hubActiveCR;
    try {
      const r = await fetch(url, { cache: 'no-store', ...opts, headers });
      if (!r.ok) throw Error('HTTP ' + r.status);
      return r.json();
    } catch (e) {
      if (window.hubSupabase) return window.hubSupabase.cr(url, opts);
      throw e;
    }
  }

  async function loadAll() {
    if (location.protocol === 'file:') return;
    try {
      const [c, a, v] = await Promise.all([api('/api/cr'), api('/api/audit-log'), api('/api/versions')]);
      crs = c || [];
      auditLogs = a || [];
      versions = v || [];
      if (selectedId && !crs.some((x) => x.id === selectedId)) selectedId = crs[0]?.id || null;
      if (!selectedId && crs.length) selectedId = crs[0].id;
      if (window.hubActiveCR && !crs.some((x) => x.code === window.hubActiveCR && x.status === 'Mở')) {
        window.hubActiveCR = '';
        localStorage.removeItem('hub-active-cr');
      }
      renderActiveSelector();
      renderCRView();
      renderOverviewWidgets();
    } catch (e) {
      console.warn('Không tải được dữ liệu CR:', e);
    }
  }

  function renderActiveSelector() {
    const sel = document.getElementById('hub-active-cr-select');
    if (!sel) return;
    const openCRs = crs.filter((c) => c.status === 'Mở');
    window.HubUI.fillSelect(sel, openCRs.map((c) => ({ value: c.code, label: `${c.code} · ${c.title}` })), '— Không gắn CR —', false);
    sel.value = window.hubActiveCR || '';
    sel.classList.toggle('has-cr', Boolean(window.hubActiveCR));
  }

  // Gather all known artefacts for pickers and 1-hop suggestions
  function getCatalogByType(type) {
    if (type === 'Use case') {
      return Object.entries(window.UC_DATA || {}).map(([id, v]) => ({ id, label: `${id} · ${v.title || ''}` }));
    }
    if (type === 'Rule') {
      return (window.businessRulesApi?.list?.() || []).map((r) => ({ id: r.id, label: `${r.id} · ${r.title}` }));
    }
    if (type === 'Màn hình') {
      const scr = window.SCREEN_NAMES || { 'SCR-CASE-DETAIL': 'Chi tiết vụ việc', 'SCR-CASE-LIST': 'Danh sách vụ việc', 'SCR-CUSTOMER-NOTIFY': 'Thông báo khách hàng', 'SCR-ACTIVITY-LOG': 'Lịch sử hoạt động' };
      return Object.entries(scr).map(([id, name]) => ({ id, label: `${id} · ${name}` }));
    }
    if (type === 'Flow node') {
      const names = window.FLOW_NODE_NAMES || {};
      const links = { ...(window.DEFAULT_FLOW_LINKS || {}), ...(window.flowOverrides || {}) };
      const ids = [...new Set([...Object.keys(names), ...Object.keys(links)])];
      return ids.map((id) => ({ id, label: `${id}${names[id] ? ' · ' + names[id] : ''}` }));
    }
    if (type === 'Dòng IA') {
      const rows = window.hubStore?.readLocal('ia', []) || [];
      return rows.map((r, i) => {
        const name = r.levels?.[3] || `Dòng ${i + 1}`;
        return { id: name, label: `${r.levels?.[0] || ''} › ${name}` };
      });
    }
    if (type === 'Comment') {
      const cmts = window.hubStore?.readLocal('business-comments', []) || [];
      return cmts.map((c, i) => ({ id: c.id || c.sourceId || c.title || `BC-${i + 1}`, label: c.title || c.id || `Comment ${i + 1}` }));
    }
    return [];
  }

  function getDirectSuggestions(type, id) {
    const out = [];
    const push = (t, i, label) => {
      if (i && !out.some((x) => x.artefact_type === t && x.artefact_id === i)) {
        out.push({ artefact_type: t, artefact_id: i, label: label || i });
      }
    };
    const flowMap = { ...(window.DEFAULT_FLOW_LINKS || {}), ...(window.flowOverrides || {}) };
    const rules = window.businessRulesApi?.list?.() || [];
    const iaRows = window.hubStore?.readLocal('ia', []) || [];

    if (type === 'Rule') {
      const r = rules.find((x) => x.id === id);
      (r?.usages?.usecases || []).forEach((u) => push('Use case', u.split(' · ')[0], u));
      (r?.usages?.screens || []).forEach((s) => push('Màn hình', s));
      (r?.usages?.flows || []).forEach((f) => push('Flow node', f.split(' · ')[0], f));
    } else if (type === 'Use case') {
      Object.entries(flowMap).forEach(([nid, v]) => {
        if (v.uc?.includes(id)) {
          push('Flow node', nid);
          (v.screen || []).forEach((s) => push('Màn hình', s));
        }
      });
      rules.forEach((r) => {
        if ((r.usages?.usecases || []).some((u) => u.startsWith(id))) push('Rule', r.id, `${r.id} · ${r.title}`);
      });
      iaRows.forEach((row) => {
        if (row.uc?.includes(id) && row.levels?.[3]) push('Dòng IA', row.levels[3]);
      });
    } else if (type === 'Flow node') {
      const v = flowMap[id];
      (v?.uc || []).forEach((u) => push('Use case', u));
      (v?.screen || []).forEach((s) => push('Màn hình', s));
    } else if (type === 'Dòng IA') {
      const row = iaRows.find((r) => r.levels?.[3] === id);
      (row?.uc || []).forEach((u) => push('Use case', u));
      (row?.screens || []).forEach((s) => push('Màn hình', s));
    } else if (type === 'Comment') {
      push('Màn hình', 'SCR-CASE-DETAIL');
    }
    return out;
  }

  function jumpToArtefact(type, id) {
    if (type === 'Use case') {
      window.showView?.('usecase');
      window.openUseCase?.(id, false);
    } else if (type === 'Rule') {
      window.showView?.('business-rules');
      window.businessRulesApi?.open?.(id);
    } else if (type === 'Flow node') {
      window.showView?.('flow');
    } else if (type === 'Dòng IA') {
      window.showView?.('ia');
    } else if (type === 'Màn hình' || type === 'Comment') {
      window.showView?.('prototype');
    }
  }

  function getSnapshotFor(type, id) {
    if (type === 'Use case') return window.UC_DATA?.[id] || null;
    if (type === 'Rule') return window.businessRulesApi?.get?.(id) || null;
    if (type === 'Flow node') return (window.flowOverrides?.[id] || window.DEFAULT_FLOW_LINKS?.[id]) || null;
    if (type === 'Dòng IA') return (window.hubStore?.readLocal('ia', []) || []).find((r) => r.levels?.[3] === id) || null;
    if (type === 'Comment') return (window.hubStore?.readLocal('business-comments', []) || []).find((c) => (c.id || c.sourceId || c.title) === id) || null;
    return { artefact_type: type, artefact_id: id };
  }

  async function snapshotCR(cr) {
    const items = cr.items || [];
    if (!items.length) return;
    await Promise.all(items.map((it) => api('/api/versions', {
      method: 'POST',
      body: JSON.stringify({
        artefact_type: it.artefact_type,
        artefact_id: it.artefact_id,
        cr_code: cr.code,
        note: `Chốt từ ${cr.code}: ${cr.title}`,
        snapshot: getSnapshotFor(it.artefact_type, it.artefact_id) || { note: it.note },
      }),
    })));
    versions = await api('/api/versions');
    auditLogs = await api('/api/audit-log');
    renderCRView();
  }

  function renderCRView() {
    const root = document.getElementById('cr');
    if (!root) return;
    const subtabs = root.querySelector('[data-cr-subtabs]');
    if (subtabs) {
      subtabs.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.crTab === activeSubTab));
    }
    root.querySelectorAll('[data-cr-pane]').forEach((p) => { p.hidden = p.dataset.crPane !== activeSubTab; });
    if (activeSubTab === 'list') renderListPane();
    else if (activeSubTab === 'audit') renderAuditPane();
    else if (activeSubTab === 'versions') renderVersionsPane();
  }

  function renderListPane() {
    const listEl = document.querySelector('[data-cr-list]');
    const detailEl = document.querySelector('[data-cr-detail]');
    if (!listEl || !detailEl) return;

    const visible = crs.filter((c) => {
      const q = filterQuery.toLowerCase();
      const matchQ = !q || [c.code, c.title, c.description, c.reason].some((v) => String(v || '').toLowerCase().includes(q));
      const matchS = !filterStatus || c.status === filterStatus;
      const matchSrc = !filterSource || c.source === filterSource;
      return matchQ && matchS && matchSrc;
    });

    listEl.innerHTML = visible.length
      ? visible.map((c) => {
          const items = c.items || [];
          const done = items.filter((i) => i.updated).length;
          const cls = c.status === 'Đã xong' ? 'cr-status--done' : c.status === 'Hủy' ? 'cr-status--cancel' : 'cr-status--open';
          return `<button type="button" class="cr-row${c.id === selectedId ? ' is-selected' : ''}" data-cr-select="${c.id}">
            <span class="cr-code">${esc(c.code)}</span>
            <span class="cr-row-main"><strong>${esc(c.title)}</strong><span>${esc(c.source || '—')} · ${items.length ? `${done}/${items.length} artefact` : 'Chưa gắn artefact'}</span></span>
            <span class="cr-status ${cls}">${esc(c.status)}</span>
          </button>`;
        }).join('')
      : `<div style="padding:20px;text-align:center;color:var(--muted);font-size:13px">Chưa có CR phù hợp.</div>`;

    listEl.querySelectorAll('[data-cr-select]').forEach((b) => b.addEventListener('click', () => {
      selectedId = Number(b.dataset.crSelect);
      renderListPane();
    }));

    const cr = crs.find((c) => c.id === selectedId);
    if (!cr) {
      detailEl.innerHTML = `<p class="muted">Chọn một CR bên trái hoặc bấm <b>+ Tạo CR mới</b>.</p>`;
      return;
    }

    const items = cr.items || [];
    const allUpdated = items.length > 0 && items.every((i) => i.updated) && cr.status === 'Mở';

    detailEl.innerHTML = `
      <div class="cr-detail-head">
        <div>
          <span class="cr-code">${esc(cr.code)}</span>
          <span class="muted" style="margin-left:8px">Tạo: ${esc(cr.created_at)}${cr.completed_at ? ' · Xong: ' + esc(cr.completed_at) : ''}</span>
          <h2>${esc(cr.title)}</h2>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${cr.status === 'Mở' ? `<button type="button" class="btn${window.hubActiveCR === cr.code ? ' dark' : ''}" data-cr-set-active>${window.hubActiveCR === cr.code ? '✓ Đang làm CR này' : 'Đặt làm CR đang làm'}</button>` : ''}
          <button type="button" class="btn" data-cr-delete>Xóa</button>
        </div>
      </div>
      ${allUpdated ? `<div class="cr-banner"><span>Tất cả artefact trong CR đã được đánh dấu cập nhật.</span><button type="button" class="btn dark" data-cr-quick-close>Đóng CR (Đã xong)</button></div>` : ''}
      <div class="cr-field">Tiêu đề<input data-cr-f="title" value="${esc(cr.title)}"></div>
      <div class="cr-field">Mô tả (đổi gì)<textarea rows="2" data-cr-f="description">${esc(cr.description)}</textarea></div>
      <div class="cr-field">Lý do (vì sao đổi)<textarea rows="2" data-cr-f="reason">${esc(cr.reason)}</textarea></div>
      <div class="cr-form-grid">
        <div class="cr-field">Nguồn<select data-cr-f="source">${SOURCES.map((s) => `<option${s === cr.source ? ' selected' : ''}>${esc(s)}</option>`).join('')}</select></div>
        <div class="cr-field">Trạng thái<select data-cr-f="status">${STATUSES.map((s) => `<option${s === cr.status ? ' selected' : ''}>${esc(s)}</option>`).join('')}</select></div>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:12px">
        <button type="button" class="btn dark" data-cr-save>Lưu thay đổi CR</button>
        <button type="button" class="btn" data-cr-snapshot>Chốt phiên bản artefact</button>
      </div>
      <div class="cr-items-head">
        <h3>Artefact bị ảnh hưởng (${items.filter((i) => i.updated).length}/${items.length})</h3>
        <button type="button" class="btn" data-cr-add-item>+ Thêm artefact</button>
      </div>
      <div data-cr-items>
        ${items.length ? items.map((it, idx) => `
          <div class="cr-item${it.updated ? ' is-done' : ''}">
            <input type="checkbox" data-item-toggle="${idx}" ${it.updated ? 'checked' : ''} title="Đã cập nhật">
            <div>
              <div class="cr-item-meta">
                <span class="cr-item-type">${esc(it.artefact_type)}</span>
                <button type="button" class="cr-item-link" data-item-jump="${idx}">${esc(it.artefact_id)}</button>
              </div>
              <input class="cr-item-note" data-item-note="${idx}" placeholder="Ghi chú sửa gì..." value="${esc(it.note || '')}">
            </div>
            <button type="button" class="btn-xs" data-item-remove="${idx}" title="Gỡ khỏi CR">×</button>
          </div>
        `).join('') : '<p class="muted">Chưa có artefact nào gắn vào CR này.</p>'}
      </div>
      <div data-cr-suggestions></div>
    `;

    const saveCR = async (overrideStatus) => {
      const payload = {
        title: detailEl.querySelector('[data-cr-f="title"]').value.trim() || cr.title,
        description: detailEl.querySelector('[data-cr-f="description"]').value,
        reason: detailEl.querySelector('[data-cr-f="reason"]').value,
        source: detailEl.querySelector('[data-cr-f="source"]').value,
        status: overrideStatus || detailEl.querySelector('[data-cr-f="status"]').value,
        items: cr.items || [],
      };
      const prevStatus = cr.status;
      const updated = await api('/api/cr/' + cr.id, { method: 'POST', body: JSON.stringify(payload) });
      const idx = crs.findIndex((x) => x.id === cr.id);
      if (idx >= 0) crs[idx] = updated;
      if (prevStatus !== 'Đã xong' && updated.status === 'Đã xong' && (updated.items || []).length) {
        if (confirm('CR đã chuyển sang Đã xong. Chốt phiên bản (snapshot) cho các artefact trong CR này?')) {
          await snapshotCR(updated);
        }
      }
      await loadAll();
    };

    detailEl.querySelector('[data-cr-save]').onclick = () => saveCR();
    detailEl.querySelector('[data-cr-quick-close]')?.addEventListener('click', () => saveCR('Đã xong'));
    detailEl.querySelector('[data-cr-snapshot]').onclick = async () => {
      await snapshotCR(cr);
      alert('Đã chốt phiên bản cho các artefact trong ' + cr.code);
    };
    detailEl.querySelector('[data-cr-set-active]')?.addEventListener('click', () => {
      window.hubActiveCR = window.hubActiveCR === cr.code ? '' : cr.code;
      localStorage.setItem('hub-active-cr', window.hubActiveCR);
      renderActiveSelector();
      renderListPane();
    });
    detailEl.querySelector('[data-cr-delete]').onclick = async () => {
      const ok = await window.HubUI.confirmDialog({ title: 'Xác nhận xóa CR', message: 'Xóa ' + cr.code + '?' });
      if (!ok) return;
      await api('/api/cr/' + cr.id, { method: 'DELETE' });
      if (window.hubActiveCR === cr.code) {
        window.hubActiveCR = '';
        localStorage.removeItem('hub-active-cr');
      }
      selectedId = null;
      await loadAll();
    };
    detailEl.querySelector('[data-cr-add-item]').onclick = () => openArtefactPicker(cr);

    detailEl.querySelectorAll('[data-item-toggle]').forEach((cb) => cb.addEventListener('change', async () => {
      cr.items[Number(cb.dataset.itemToggle)].updated = cb.checked ? 1 : 0;
      await saveCR();
    }));
    detailEl.querySelectorAll('[data-item-note]').forEach((inp) => inp.addEventListener('change', async () => {
      cr.items[Number(inp.dataset.itemNote)].note = inp.value;
      await saveCR();
    }));
    detailEl.querySelectorAll('[data-item-remove]').forEach((b) => b.addEventListener('click', async () => {
      const idx = Number(b.dataset.itemRemove);
      const it = cr.items[idx];
      const ok = await window.HubUI.confirmDialog({
        title: 'Xác nhận gỡ mục khỏi CR',
        message: it ? `Gỡ ${it.artefact_type} ${it.artefact_id} khỏi ${cr.code}?` : `Gỡ mục này khỏi ${cr.code}?`,
        confirmLabel: 'Gỡ bỏ',
      });
      if (!ok) return;
      cr.items.splice(idx, 1);
      await saveCR();
    }));
    detailEl.querySelectorAll('[data-item-jump]').forEach((b) => b.addEventListener('click', () => {
      const it = cr.items[Number(b.dataset.itemJump)];
      if (it) jumpToArtefact(it.artefact_type, it.artefact_id);
    }));

    // Light 1-hop suggestions from existing items in this CR
    const existingKeys = new Set(items.map((i) => `${i.artefact_type}:${i.artefact_id}`));
    const suggestions = [];
    items.forEach((it) => {
      getDirectSuggestions(it.artefact_type, it.artefact_id).forEach((s) => {
        const k = `${s.artefact_type}:${s.artefact_id}`;
        if (!existingKeys.has(k) && !suggestions.some((x) => `${x.artefact_type}:${x.artefact_id}` === k)) suggestions.push(s);
      });
    });
    if (suggestions.length) {
      const box = detailEl.querySelector('[data-cr-suggestions]');
      box.innerHTML = `<div class="cr-suggest-box"><h4>Gợi ý artefact liên kết trực tiếp (bấm để thêm)</h4><div class="cr-suggest-list">${suggestions.slice(0, 12).map((s, i) => `<button type="button" class="cr-suggest-chip" data-add-sug="${i}">+ ${esc(s.artefact_type)}: ${esc(s.label)}</button>`).join('')}</div></div>`;
      box.querySelectorAll('[data-add-sug]').forEach((btn) => btn.addEventListener('click', async () => {
        const s = suggestions[Number(btn.dataset.addSug)];
        cr.items.push({ artefact_type: s.artefact_type, artefact_id: s.artefact_id, note: '', updated: 0 });
        await saveCR();
      }));
    }
  }

  function openArtefactPicker(cr) {
    let type = 'Use case';
    const { dialog: dlg, open, close } = window.HubUI.createDialog({
      className: 'cr-dialog',
      html: `
      <div class="cr-dialog-head"><h3>Thêm artefact vào ${esc(cr.code)}</h3><button type="button" class="btn-xs" data-close>×</button></div>
      <div class="cr-form-grid">
        <label class="cr-field">Loại artefact<select data-pk-type>${ARTEFACT_TYPES.map((t) => `<option>${esc(t)}</option>`).join('')}</select></label>
        <label class="cr-field">Tìm nhanh<input data-pk-q placeholder="Nhập mã hoặc tên..."></label>
      </div>
      <div data-pk-list style="max-height:260px;overflow:auto;display:grid;gap:6px"></div>
    `,
    });
    const draw = () => {
      const q = dlg.querySelector('[data-pk-q]').value.toLowerCase();
      const items = getCatalogByType(type).filter((x) => !q || x.label.toLowerCase().includes(q));
      const host = dlg.querySelector('[data-pk-list]');
      host.innerHTML = items.length ? items.map((x) => `<button type="button" class="btn" style="text-align:left" data-pick="${esc(x.id)}">${esc(x.label)}</button>`).join('') : '<span class="muted">Không có mục phù hợp.</span>';
      host.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', async () => {
        const id = b.dataset.pick;
        if (!cr.items.some((i) => i.artefact_type === type && i.artefact_id === id)) {
          cr.items.push({ artefact_type: type, artefact_id: id, note: '', updated: 0 });
          await api('/api/cr/' + cr.id, { method: 'POST', body: JSON.stringify(cr) });
          await loadAll();
        }
        close();
      }));
    };
    dlg.querySelector('[data-pk-type]').onchange = (e) => { type = e.target.value; draw(); };
    dlg.querySelector('[data-pk-q]').oninput = draw;
    draw();
    open();
  }

  function renderAuditPane() {
    const pane = document.querySelector('[data-cr-pane="audit"]');
    if (!pane) return;
    const rows = auditLogs.filter((l) => (!auditFilterCR || l.cr_code === auditFilterCR) && (!auditFilterType || l.artefact_type === auditFilterType));
    pane.innerHTML = `
      <div class="cr-toolbar">
        <select data-au-cr><option value="">Tất cả CR</option>${crs.map((c) => `<option value="${esc(c.code)}"${auditFilterCR === c.code ? ' selected' : ''}>${esc(c.code)}</option>`).join('')}</select>
        <select data-au-type><option value="">Tất cả loại</option>${[...new Set(auditLogs.map((l) => l.artefact_type))].map((t) => `<option${auditFilterType === t ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>
        <span class="muted">${rows.length} bản ghi</span>
      </div>
      <div class="cr-table-wrap">
        <div class="cr-audit-row cr-table-head"><span>Thời gian</span><span>Artefact</span><span>Hành động</span><span>Trường & thay đổi</span><span>CR</span></div>
        ${rows.length ? rows.map((l) => `
          <div class="cr-audit-row">
            <span class="muted">${esc(l.created_at)}</span>
            <span><b>${esc(l.artefact_type)}</b> ${esc(l.artefact_id)}</span>
            <span>${esc(l.action)}</span>
            <span class="cr-diff">${l.field ? `<b>${esc(l.field)}:</b> ` : ''}${l.before_val ? `<del>${esc(l.before_val)}</del> → ` : ''}<ins>${esc(l.after_val || '—')}</ins></span>
            <span>${l.cr_code ? `<span class="cr-code">${esc(l.cr_code)}</span>` : '—'}</span>
          </div>
        `).join('') : '<div style="padding:18px;color:var(--muted);font-size:13px">Chưa có lịch sử thay đổi nào.</div>'}
      </div>
    `;
    pane.querySelector('[data-au-cr]').onchange = (e) => { auditFilterCR = e.target.value; renderAuditPane(); };
    pane.querySelector('[data-au-type]').onchange = (e) => { auditFilterType = e.target.value; renderAuditPane(); };
  }

  function renderVersionsPane() {
    const pane = document.querySelector('[data-cr-pane="versions"]');
    if (!pane) return;
    const rows = versions.filter((v) => !versionFilterCR || v.cr_code === versionFilterCR);
    pane.innerHTML = `
      <div class="cr-toolbar">
        <select data-ver-cr><option value="">Tất cả CR</option>${crs.map((c) => `<option value="${esc(c.code)}"${versionFilterCR === c.code ? ' selected' : ''}>${esc(c.code)}</option>`).join('')}</select>
        <button type="button" class="btn dark" data-ver-create>+ Chốt phiên bản thủ công</button>
      </div>
      <div class="cr-table-wrap">
        <div class="cr-ver-row cr-table-head"><span>Bản</span><span>Artefact</span><span>Ngày</span><span>CR</span><span>Ghi chú</span><span>Thao tác</span></div>
        ${rows.length ? rows.map((v) => `
          <div class="cr-ver-row">
            <span class="cr-code">${esc(v.version)}</span>
            <span><b>${esc(v.artefact_type)}</b> ${esc(v.artefact_id)}</span>
            <span class="muted">${esc(v.created_at)}</span>
            <span>${v.cr_code ? esc(v.cr_code) : '—'}</span>
            <span>${esc(v.note || '—')}</span>
            <span style="display:flex;gap:6px"><button type="button" class="btn-xs" data-ver-view="${v.id}">Xem / So sánh</button></span>
          </div>
        `).join('') : '<div style="padding:18px;color:var(--muted);font-size:13px">Chưa có phiên bản nào được chốt.</div>'}
      </div>
    `;
    pane.querySelector('[data-ver-cr]').onchange = (e) => { versionFilterCR = e.target.value; renderVersionsPane(); };
    pane.querySelector('[data-ver-create]').onclick = openManualSnapshotDialog;
    pane.querySelectorAll('[data-ver-view]').forEach((b) => b.addEventListener('click', () => openVersionCompare(Number(b.dataset.verView))));
  }

  function openManualSnapshotDialog() {
    let type = 'Use case';
    const { dialog: dlg, open, close } = window.HubUI.createDialog({
      className: 'cr-dialog',
      html: `
      <div class="cr-dialog-head"><h3>Chốt phiên bản (Snapshot)</h3><button type="button" class="btn-xs" data-close>×</button></div>
      <div class="cr-form-grid">
        <label class="cr-field">Loại artefact<select data-sn-type>${ARTEFACT_TYPES.map((t) => `<option>${esc(t)}</option>`).join('')}</select></label>
        <label class="cr-field">Artefact<select data-sn-id></select></label>
      </div>
      <label class="cr-field">Ghi chú phiên bản<input data-sn-note placeholder="VD: Chốt sau khi cập nhật điều kiện..."></label>
      <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px">
        <button type="button" class="btn" data-close>Hủy</button>
        <button type="button" class="btn dark" data-sn-save>Chốt phiên bản</button>
      </div>
    `,
    });
    const fillIds = () => {
      const list = getCatalogByType(type);
      window.HubUI.fillSelect(dlg.querySelector('[data-sn-id]'), list.map((x) => ({ value: x.id, label: x.label })), '', false);
    };
    dlg.querySelector('[data-sn-type]').onchange = (e) => { type = e.target.value; fillIds(); };
    dlg.querySelector('[data-sn-save]').onclick = async () => {
      const aid = dlg.querySelector('[data-sn-id]').value;
      if (!aid) return;
      await api('/api/versions', {
        method: 'POST',
        body: JSON.stringify({
          artefact_type: type,
          artefact_id: aid,
          cr_code: window.hubActiveCR || '',
          note: dlg.querySelector('[data-sn-note]').value,
          snapshot: getSnapshotFor(type, aid) || {},
        }),
      });
      close();
      await loadAll();
    };
    fillIds();
    open();
  }

  function openVersionCompare(verId) {
    const v = versions.find((x) => x.id === verId);
    if (!v) return;
    const peers = versions.filter((x) => x.artefact_type === v.artefact_type && x.artefact_id === v.artefact_id);
    const pretty = (s) => { try { return JSON.stringify(typeof s === 'string' ? JSON.parse(s) : s, null, 2); } catch { return String(s || ''); } };
    const { dialog: dlg, open } = window.HubUI.createDialog({
      className: 'cr-dialog',
      html: `
      <div class="cr-dialog-head"><h3>${esc(v.artefact_type)} ${esc(v.artefact_id)} · ${esc(v.version)}</h3><button type="button" class="btn-xs" data-close>×</button></div>
      <div class="cr-field">So sánh với phiên bản khác<select data-cmp-peer><option value="">— Chỉ xem bản này —</option>${peers.filter((p) => p.id !== v.id).map((p) => `<option value="${p.id}">${esc(p.version)} (${esc(p.created_at)})</option>`).join('')}</select></div>
      <pre class="cr-pre" data-cmp-out>${esc(pretty(v.snapshot))}</pre>
    `,
    });
    dlg.querySelector('[data-cmp-peer]').onchange = (e) => {
      const pid = Number(e.target.value);
      const out = dlg.querySelector('[data-cmp-out]');
      if (!pid) { out.textContent = pretty(v.snapshot); return; }
      const p = peers.find((x) => x.id === pid);
      const aLines = pretty(p.snapshot).split('\n');
      const bLines = pretty(v.snapshot).split('\n');
      const diff = [];
      const max = Math.max(aLines.length, bLines.length);
      for (let i = 0; i < max; i++) {
        if (aLines[i] !== bLines[i]) {
          if (aLines[i] !== undefined) diff.push('- ' + aLines[i]);
          if (bLines[i] !== undefined) diff.push('+ ' + bLines[i]);
        } else {
          diff.push('  ' + bLines[i]);
        }
      }
      out.textContent = `--- ${p.version}\n+++ ${v.version}\n` + diff.join('\n');
    };
    open();
  }

  function openCreateModal(prefill = {}) {
    const baseItems = (prefill.items || []).map((x) => ({ ...x, note: x.note || '', updated: 0 }));
    const suggestions = [];
    baseItems.forEach((it) => {
      getDirectSuggestions(it.artefact_type, it.artefact_id).forEach((s) => {
        if (!baseItems.some((b) => b.artefact_type === s.artefact_type && b.artefact_id === s.artefact_id) && !suggestions.some((b) => b.artefact_type === s.artefact_type && b.artefact_id === s.artefact_id)) {
          suggestions.push(s);
        }
      });
    });

    const { dialog: dlg, open, close } = window.HubUI.createDialog({
      className: 'cr-dialog',
      html: `
      <div class="cr-dialog-head"><h3>Tạo Change Request mới</h3><button type="button" class="hub-icon-button" data-close aria-label="Đóng">×</button></div>
      <form data-cr-create-form>
        <label class="cr-field">Tiêu đề (đổi gì) *<input name="title" required value="${esc(prefill.title || '')}" placeholder="VD: Cập nhật rule kiểm tra video..."></label>
        <label class="cr-field">Mô tả chi tiết<textarea name="description" rows="2">${esc(prefill.description || '')}</textarea></label>
        <label class="cr-field">Lý do (vì sao đổi)<textarea name="reason" rows="2">${esc(prefill.reason || '')}</textarea></label>
        <label class="cr-field">Nguồn<select name="source">${SOURCES.map((s) => `<option${s === prefill.source ? ' selected' : ''}>${esc(s)}</option>`).join('')}</select></label>
        ${baseItems.length ? `<div class="cr-field">Artefact gốc đính kèm<div class="cr-suggest-list">${baseItems.map((i) => `<span class="cr-item-type">${esc(i.artefact_type)}: ${esc(i.artefact_id)}</span>`).join('')}</div></div>` : ''}
        ${suggestions.length ? `<div class="cr-suggest-box"><h4>Gợi ý artefact liên quan (tick để đưa vào CR)</h4><div style="display:grid;gap:4px">${suggestions.map((s, i) => `<label style="font-size:12px;display:flex;gap:6px;align-items:center"><input type="checkbox" data-sug-cb="${i}" checked> ${esc(s.artefact_type)}: ${esc(s.label)}</label>`).join('')}</div></div>` : ''}
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px">
          <button type="button" class="btn" data-close>Hủy</button>
          <button type="submit" class="btn primary">Tạo CR</button>
        </div>
      </form>
    `,
    });
    dlg.querySelector('[data-cr-create-form]').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const picked = [...dlg.querySelectorAll('[data-sug-cb]:checked')].map((cb) => {
        const s = suggestions[Number(cb.dataset.sugCb)];
        return { artefact_type: s.artefact_type, artefact_id: s.artefact_id, note: '', updated: 0 };
      });
      const created = await api('/api/cr', {
        method: 'POST',
        body: JSON.stringify({
          title: fd.get('title'),
          description: fd.get('description'),
          reason: fd.get('reason'),
          source: fd.get('source'),
          items: [...baseItems, ...picked],
        }),
      });
      selectedId = created.id;
      window.hubActiveCR = created.code;
      localStorage.setItem('hub-active-cr', created.code);
      close();
      await loadAll();
      window.showView?.('cr');
    };
    open();
  }

  function renderOverviewWidgets() {
    const covEl = document.getElementById('hub-coverage-box');
    const crEl = document.getElementById('hub-recent-crs');

    if (covEl) {
      const flowMap = { ...(window.DEFAULT_FLOW_LINKS || {}), ...(window.flowOverrides || {}) };
      const nodeIds = Object.keys(flowMap);
      const nodesWithUC = nodeIds.filter((id) => flowMap[id]?.uc?.length).length;

      const ucIds = Object.keys(window.UC_DATA || {});
      const ucsWithScreen = new Set();
      nodeIds.forEach((id) => {
        if (flowMap[id]?.screen?.length) (flowMap[id].uc || []).forEach((u) => ucsWithScreen.add(u));
      });
      const iaRows = window.hubStore?.readLocal('ia', []) || [];
      iaRows.forEach((r) => {
        if (r.screens?.length) (r.uc || []).forEach((u) => ucsWithScreen.add(u));
      });

      const rules = window.businessRulesApi?.list?.() || [];
      const ucsWithRule = new Set();
      rules.forEach((r) => (r.usages?.usecases || []).forEach((u) => ucsWithRule.add(u.split(' · ')[0])));
      ucIds.forEach((id) => { if (window.UC_DATA[id]?.businessRuleIds?.length) ucsWithRule.add(id); });

      const iaWithUC = iaRows.filter((r) => r.uc?.length).length;
      const rulesApproved = rules.filter((r) => r.status === 'approved').length;
      const commentsCount = (window.hubStore?.readLocal('business-comments', []) || []).length;
      const openCRCount = crs.filter((c) => c.status === 'Mở').length;

      const metrics = [
        ['Node có use case', nodesWithUC, nodeIds.length],
        ['Use case có màn hình', [...ucsWithScreen].filter((u) => window.UC_DATA?.[u]).length, ucIds.length],
        ['Use case có rule', [...ucsWithRule].filter((u) => window.UC_DATA?.[u]).length, ucIds.length],
        ['Dòng IA có liên kết', iaWithUC, iaRows.length],
        ['Rule đã duyệt', rulesApproved, rules.length],
      ];

      covEl.innerHTML = `
        <h2>ĐỘ ĐẦY ĐỦ LIÊN KẾT</h2>
        <div class="cov-list">
          ${metrics.map(([label, num, den]) => {
            const pct = den ? Math.round((num / den) * 100) : 0;
            return `<div class="cov-row"><span>${esc(label)}</span><div class="cov-bar"><span style="width:${pct}%"></span></div><span><b>${num}/${den}</b> (${pct}%)</span></div>`;
          }).join('')}
        </div>
        <div class="cov-counts"><span>Comment prototype: <b>${commentsCount}</b></span><span>CR đang mở: <b>${openCRCount}</b></span></div>
      `;
    }

    if (crEl) {
      crEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <h2 style="margin:0">CR GẦN ĐÂY</h2>
          <button type="button" class="btn-xs" onclick="window.showView('cr')">Mở sổ CR →</button>
        </div>
        ${crs.length ? crs.slice(0, 5).map((c) => {
          const items = c.items || [];
          const done = items.filter((i) => i.updated).length;
          return `<div class="link-row" style="cursor:pointer" data-ov-cr="${c.id}"><b>${esc(c.code)} · ${esc(c.title)}</b><span class="muted">${esc(c.status)} · ${items.length ? `${done}/${items.length} artefact` : 'Chưa gắn artefact'}</span></div>`;
        }).join('') : '<p class="muted">Chưa có CR nào. Bấm "Tạo CR" từ các màn hình hoặc mở sổ CR.</p>'}
      `;
      crEl.querySelectorAll('[data-ov-cr]').forEach((row) => row.addEventListener('click', () => {
        selectedId = Number(row.dataset.ovCr);
        activeSubTab = 'list';
        window.showView?.('cr');
        renderCRView();
      }));
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('cr');
    if (root) {
      root.querySelectorAll('[data-cr-subtabs] button').forEach((b) => b.addEventListener('click', () => {
        activeSubTab = b.dataset.crTab;
        renderCRView();
      }));
      root.querySelector('[data-cr-q]')?.addEventListener('input', (e) => { filterQuery = e.target.value; renderListPane(); });
      root.querySelector('[data-cr-fstatus]')?.addEventListener('change', (e) => { filterStatus = e.target.value; renderListPane(); });
      root.querySelector('[data-cr-fsource]')?.addEventListener('change', (e) => { filterSource = e.target.value; renderListPane(); });
      root.querySelector('[data-cr-new]')?.addEventListener('click', () => openCreateModal());
    }
    const sel = document.getElementById('hub-active-cr-select');
    sel?.addEventListener('change', () => {
      window.hubActiveCR = sel.value;
      localStorage.setItem('hub-active-cr', window.hubActiveCR);
      renderActiveSelector();
      if (activeSubTab === 'list') renderListPane();
    });
    loadAll();
  });

  window.addEventListener('hub:state-saved', () => {
    loadAll();
  });

  window.crApi = {
    openCreateModal,
    refresh: loadAll,
    list: () => crs,
    openCountFor: (type, id) => crs.filter((c) => c.status === 'Mở' && (c.items || []).some((i) => i.artefact_type === type && i.artefact_id === id)).length,
  };
})();
