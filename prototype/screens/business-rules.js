(() => {
  const seedRules = window.BUSINESS_RULES_DATA || [
    { id:'BR-01', title:'Giờ nhắc trước giờ bắt đầu', description:'Giờ nhắc phải trước giờ bắt đầu công việc.', type:'Validation', status:'approved', owner:'BA', updatedAt:'27/11/2026', examples:{ valid:'Nhắc lúc 09:00 cho công việc bắt đầu 10:00.', invalid:'Nhắc lúc 10:30 cho công việc bắt đầu 10:00.' }, exceptions:'Không áp dụng cho công việc đã hoàn thành.', relatedRuleIds:['BR-02'], usages:{ usecases:['UC-02 · Tạo công việc'], flows:['F-02 · Tạo và tiếp nhận'], screens:['SCR-TASK-DETAIL'] } },
    { id:'BR-02', title:'Công việc tối thiểu 15 phút', description:'Thời lượng công việc phải từ 15 phút trở lên.', type:'Validation', status:'approved', owner:'Product', updatedAt:'26/11/2026', examples:{ valid:'09:00–09:15.', invalid:'09:00–09:10.' }, exceptions:'Không áp dụng cho mốc nhắc nhanh.', relatedRuleIds:['BR-01'], usages:{ usecases:['UC-02 · Tạo công việc'], flows:['F-02 · Tạo và tiếp nhận'], screens:['SCR-TASK-DETAIL','SCR-TASK-LIST'] } },
    { id:'BR-03', title:'Folder chứa nhiều link', description:'Một folder có thể chứa nhiều link và không giới hạn một link duy nhất.', type:'Permission', status:'draft', owner:'BA', updatedAt:'25/11/2026', examples:{ valid:'Folder “Tài liệu dự án” chứa 8 link.', invalid:'Tạo folder mới khi chỉ có một link bắt buộc.', }, exceptions:'Link trùng URL vẫn cần cảnh báo.', relatedRuleIds:[], usages:{ usecases:['UC-06 · Quản lý folder'], flows:['F-05 · Quản lý tài liệu'], screens:['SCR-FOLDER-DETAIL'] } },
    { id:'BR-04', title:'Không nhắc công việc đã hoàn thành', description:'Công việc đã hoàn thành không được phát sinh nhắc mới.', type:'Automation', status:'retired', owner:'System', updatedAt:'12/11/2026', examples:{ valid:'Đã hoàn thành → không gửi nhắc.', invalid:'Đã hoàn thành → vẫn gửi notification.', }, exceptions:'Có thể gửi thông báo tổng kết.', relatedRuleIds:['BR-01'], usages:{ usecases:['UC-09 · Xem thông báo'], flows:['F-10 · Thông báo'], screens:['SCR-NOTIFICATION'] } },
    { id:'BR-07', title:'Giờ nhắc trước giờ bắt đầu', description:'Giờ nhắc phải trước giờ bắt đầu công việc.', type:'Validation', status:'approved', owner:'BA', updatedAt:'27/11/2026', examples:{ valid:'Nhắc lúc 09:00 cho công việc bắt đầu 10:00.', invalid:'Nhắc lúc 10:30 cho công việc bắt đầu 10:00.' }, exceptions:'Không áp dụng cho công việc đã hoàn thành.', relatedRuleIds:['BR-02'], usages:{ usecases:['UC-02 · Tạo công việc'], flows:['F-02 · Tạo và tiếp nhận'], screens:['SCR-TASK-DETAIL'] } },
    { id:'BR-11', title:'AI không tự chọn chart', description:'AI chỉ đề xuất, người dùng phải xác nhận chart.', type:'Validation', status:'approved', owner:'BA', updatedAt:'27/11/2026', examples:{ valid:'Reviewer chọn chart sau khi xem đề xuất.', invalid:'AI tự chốt chart mà không có xác nhận.' }, exceptions:'Không áp dụng cho tác vụ chạy nền chỉ tạo đề xuất.', relatedRuleIds:['BR-12'], usages:{ usecases:['UC-05 · Chạy AI phân tích video','UC-07 · Xem và chọn chart KNIA'], flows:['F-03 · Phân tích và chọn tình huống'], screens:['SCR-CASE-DETAIL'] } },
    { id:'BR-12', title:'AI không chốt tỷ lệ lỗi', description:'Tỷ lệ lỗi do reviewer xác nhận; AI không tự kết luận.', type:'Validation', status:'approved', owner:'BA', updatedAt:'27/11/2026', examples:{ valid:'Reviewer xác nhận tỷ lệ trước khi tạo báo cáo.', invalid:'Tự động phát hành tỷ lệ do AI sinh ra.' }, exceptions:'Không có.', relatedRuleIds:['BR-11'], usages:{ usecases:['UC-05 · Chạy AI phân tích video','UC-14 · Thương lượng tỷ lệ lỗi'], flows:['F-03 · Phân tích và chọn tình huống','F-09 · Thương lượng'], screens:['SCR-CASE-DETAIL'] } },
    { id:'BR-13', title:'Điểm điều chỉnh quy về lỗi khách hàng', description:'Mọi yếu tố tăng/giảm phải được quy đổi thành điểm tác động trực tiếp lên tỷ lệ lỗi của khách hàng: dấu dương làm tăng, dấu âm làm giảm.', type:'Calculation', status:'approved', owner:'BA', updatedAt:'02/12/2026', examples:{ valid:'Đối phương vi phạm +10%p được hiển thị là -10%p cho lỗi khách hàng.', invalid:'Hiển thị riêng +10%p của đối phương khiến người dùng hiểu là lỗi khách hàng tăng.' }, exceptions:'Giữ nguyên dữ liệu KNIA theo A/B; chỉ lớp quy đổi và hiển thị dùng trục lỗi khách hàng.', relatedRuleIds:['BR-14','BR-15','BR-16'], usages:{ usecases:['UC-14 · Điều chỉnh và chốt tỷ lệ lỗi','UC-38 · Thêm yếu tố điều chỉnh thủ công','UC-42 · Chạy lại AI reasoning bước 3'], flows:['F-09 · Thương lượng'], screens:['SCR-CASE-DETAIL'] } },
    { id:'BR-14', title:'Yếu tố cùng nhóm chỉ lấy mức lớn nhất', description:'Các yếu tố cùng bên và cùng nhóm loại trừ chỉ được tính một lần bằng mức tác động lớn nhất sau khi quy đổi về lỗi khách hàng.', type:'Calculation', status:'approved', owner:'BA', updatedAt:'02/12/2026', examples:{ valid:'Nhóm có +10%p và +20%p chỉ tính +20%p.', invalid:'Cộng cả +10%p và +20%p thành +30%p.' }, exceptions:'Các yếu tố không cùng or_group vẫn được cộng theo quy tắc riêng.', relatedRuleIds:['BR-13','BR-15','BR-16'], usages:{ usecases:['UC-14 · Điều chỉnh và chốt tỷ lệ lỗi','UC-38 · Thêm yếu tố điều chỉnh thủ công','UC-42 · Chạy lại AI reasoning bước 3'], flows:['F-09 · Thương lượng'], screens:['SCR-CASE-DETAIL'] } },
    { id:'BR-15', title:'Yếu tố chung không cộng chồng', description:'Yếu tố chung được tính riêng cho từng bên; các lý do hiển nhiên cộng tối đa 20%p, lý do nghiêm trọng chỉ lấy mức lớn nhất, và hai loại không cộng chồng.', type:'Calculation', status:'approved', owner:'BA', updatedAt:'02/12/2026', examples:{ valid:'Hiển nhiên +10%p và +10%p tính +20%p; nghiêm trọng +10%p và +20%p tính +20%p.', invalid:'Cộng hiển nhiên +20%p với nghiêm trọng +20%p thành +40%p.' }, exceptions:'Mức đặc biệt theo dữ liệu KNIA vẫn tuân theo giới hạn và ngoại lệ của sách.', relatedRuleIds:['BR-13','BR-14','BR-16'], usages:{ usecases:['UC-14 · Điều chỉnh và chốt tỷ lệ lỗi','UC-38 · Thêm yếu tố điều chỉnh thủ công','UC-42 · Chạy lại AI reasoning bước 3'], flows:['F-09 · Thương lượng'], screens:['SCR-CASE-DETAIL'] } },
    { id:'BR-16', title:'Tỷ lệ lỗi được giới hạn từ 0 đến 100', description:'Sau khi cộng và trừ tất cả yếu tố, tỷ lệ lỗi của khách hàng luôn được làm tròn và kẹp trong khoảng 0–100.', type:'Validation', status:'approved', owner:'BA', updatedAt:'02/12/2026', examples:{ valid:'95% + 20%p hiển thị thành 100%.', invalid:'Hiển thị tỷ lệ 115% hoặc -15%.' }, exceptions:'Không có.', relatedRuleIds:['BR-13','BR-14','BR-15'], usages:{ usecases:['UC-14 · Điều chỉnh và chốt tỷ lệ lỗi','UC-38 · Thêm yếu tố điều chỉnh thủ công','UC-42 · Chạy lại AI reasoning bước 3'], flows:['F-09 · Thương lượng'], screens:['SCR-CASE-DETAIL'] } },
  ];
  const stateKey = 'business-rules';
  const statusMeta = { draft:['Nháp','br-status--draft'], approved:['Đã duyệt','br-status--approved'], retired:['Hết hiệu lực','br-status--retired'] };
  const esc = window.HubUI.escapeHtml;
  const root = document.querySelector('#business-rules');
  if (!root) return;
  const els = { query:root.querySelector('[data-br-query]'), status:root.querySelector('[data-br-status]'), type:root.querySelector('[data-br-type]'), owner:root.querySelector('[data-br-owner]'), uc:root.querySelector('[data-br-uc]'), table:root.querySelector('[data-br-table]'), sidebar:root.querySelector('[data-br-sidebar]'), sidebarBody:root.querySelector('[data-br-sidebar-body]'), empty:root.querySelector('[data-br-empty]'), count:root.querySelector('[data-br-count]'), mode:root.querySelector('[data-br-mode]') };
  let rules = [];
  let selectedId = null;
  let mode = 'data';
  let saveTimer = null;
  let floating = false;
  const originalSidebarParent = () => root.querySelector('.br-page');
  const getStatus = (r) => statusMeta[r.status] || statusMeta.draft;
  const usageCount = (r) => Object.values(r.usages || {}).reduce((n, list) => n + list.length, 0);
  const allValues = (key) => [...new Set(rules.map(r => key === 'uc' ? (r.usages?.usecases || []).map(x => x.split(' · ')[0]) : r[key]).flat())].sort();
  const filtered = () => {
    const q = (els.query?.value || '').trim().toLowerCase();
    const matches = (r) => (!q || [r.id,r.title,r.description].some(v => String(v).toLowerCase().includes(q))) && (!els.status?.value || r.status === els.status.value) && (!els.type?.value || r.type === els.type.value) && (!els.owner?.value || r.owner === els.owner.value) && (!els.uc?.value || (r.usages?.usecases || []).some(v => v.startsWith(els.uc.value)));
    return rules.filter(matches);
  };
  const chip = (text, cls='') => window.HubUI.chip(text, `br-chip ${cls}`);
  const renderFilters = () => {
    window.HubUI.fillSelect(els.owner, allValues('owner'), 'Người sở hữu');
    window.HubUI.fillSelect(els.uc, allValues('uc'), 'Use case');
  };
  const renderTable = () => {
    const rows = filtered();
    els.empty.hidden = rules.length > 0;
    els.table.hidden = rules.length === 0;
    els.count.textContent = `${rows.length} rule`;
    els.table.innerHTML = rows.length ? rows.map(r => { const [label, cls] = getStatus(r); return `<button type="button" class="br-row${r.status==='retired'?' is-retired':''}${r.id===selectedId?' is-selected':''}" data-br-row="${esc(r.id)}"><span class="br-code">${esc(r.id)}</span><span class="br-rule-cell"><strong>${esc(r.title)}</strong><span class="br-description">${esc(r.description)}</span></span><span class="br-type-text">${esc(r.type)}</span><span class="br-table-status ${cls}"><i></i>${esc(label)}</span><span>${esc(r.owner)}</span><span class="br-usage-count">${usageCount(r)} nơi</span></button>`; }).join('') : `<div class="br-no-results"><strong>Không có kết quả</strong><span>Thử đổi từ khóa hoặc bộ lọc.</span></div>`;
    els.table.querySelectorAll('[data-br-row]').forEach(btn => btn.addEventListener('click', () => openRule(btn.dataset.brRow)));
  };
  const usageGroup = (label, list, view) => list?.length ? `<section class="br-usage-group"><h4>${label}</h4>${list.map(item => `<button type="button" data-br-open-view="${view}" class="br-usage-link${window.BR_CURRENT_UC && item.startsWith(window.BR_CURRENT_UC) ? ' is-current' : ''}" aria-label="Mở ${esc(item)}"><span>${esc(item)}</span></button>`).join('')}</section>` : '';
  const renderSidebar = () => {
    const r = rules.find(item => item.id === selectedId);
    if (!r) { els.sidebar.hidden = true; return; }
    els.sidebar.hidden = false;
    const [statusLabel, statusClass] = getStatus(r);
    const related = (r.relatedRuleIds || []).map(id => rules.find(x => x.id === id)).filter(Boolean);
    els.sidebarBody.innerHTML = `<div class="br-sidebar-head"><div><span class="br-code">${esc(r.id)}</span><h2>${esc(r.title)}</h2></div><button type="button" class="br-icon-btn" data-br-close aria-label="Đóng">×</button></div><div class="br-meta-line"><span class="br-sidebar-status ${statusClass}"><i></i>${esc(statusLabel)}</span><span>·</span><span>Chủ sở hữu: <b>${esc(r.owner)}</b></span><span>·</span><span>Cập nhật ${esc(r.updatedAt)}</span></div>${r.status==='retired'&&usageCount(r)?`<div class="br-warning"><div><strong>Rule hết hiệu lực nhưng vẫn đang được dùng</strong><span>${usageCount(r)} liên kết cần rà soát trước khi xóa.</span></div><button type="button" class="btn-xs" data-br-create-cr>Tạo CR rà soát</button></div>`:''}<div class="br-sidebar-actions"><button type="button" class="btn dark" data-br-edit>Sửa</button><button type="button" class="btn" data-br-create-cr>Tạo CR</button><button type="button" class="btn br-delete-btn" data-br-delete>Xóa</button><button type="button" class="btn br-open-catalog" data-br-open-catalog>Mở trong Danh mục</button><details class="br-more-actions"><summary aria-label="Thao tác khác">…</summary><div><button type="button" data-br-duplicate>Nhân bản</button><button type="button" data-br-toggle-status>${r.status==='retired'?'Đưa về nháp':'Chuyển hết hiệu lực'}</button><button type="button" data-br-history>Lịch sử</button></div></details></div><div class="br-rule-field"><label>Mô tả rule</label><p>${esc(r.description)}</p></div><div class="br-rule-field"><label>Đang dùng ở đâu</label>${usageGroup('Use case',r.usages?.usecases,'usecase')}${usageGroup('Flow',r.usages?.flows,'flow')}${usageGroup('Màn',r.usages?.screens,'prototype')}</div>${r.examples?.valid||r.examples?.invalid?`<div class="br-example-grid"><div><label>Ví dụ đúng</label><p>${esc(r.examples.valid || '—')}</p></div><div><label>Ví dụ sai</label><p>${esc(r.examples.invalid || '—')}</p></div></div>`:''}<div class="br-rule-field"><label>Ngoại lệ</label><p>${esc(r.exceptions || 'Không có ngoại lệ ghi nhận.')}</p></div><div class="br-rule-field"><label>Rule liên quan</label><div class="br-related">${related.length ? related.map(x => `<button type="button" data-br-related="${x.id}">${esc(x.id)} · ${esc(x.title)}</button>`).join('') : '<span class="br-muted">Chưa có rule liên quan.</span>'}</div></div>`;
    els.sidebarBody.querySelectorAll('[data-br-create-cr]').forEach(btn => btn.addEventListener('click', () => {
      const items = [{ artefact_type: 'Rule', artefact_id: r.id }];
      (r.usages?.usecases || []).forEach(u => items.push({ artefact_type: 'Use case', artefact_id: u.split(' · ')[0] }));
      (r.usages?.screens || []).forEach(s => items.push({ artefact_type: 'Màn hình', artefact_id: s }));
      window.crApi?.openCreateModal({
        title: r.status === 'retired' ? `Rà soát rule hết hiệu lực ${r.id}` : `Cập nhật rule ${r.id} · ${r.title}`,
        reason: r.status === 'retired' ? `Rule ${r.id} đã hết hiệu lực nhưng vẫn còn ${usageCount(r)} nơi đang dùng.` : '',
        source: 'Quy định',
        items,
      });
    }));
    els.sidebarBody.querySelector('[data-br-close]').addEventListener('click', closeSidebar);
    els.sidebarBody.querySelector('[data-br-open-catalog]')?.addEventListener('click', () => { closeSidebar(); window.showView?.('business-rules'); openRule(r.id); });
    els.sidebarBody.querySelector('[data-br-edit]').addEventListener('click', () => editRule(r));
    els.sidebarBody.querySelector('[data-br-delete]')?.addEventListener('click', () => deleteRule(r));
    els.sidebarBody.querySelector('[data-br-duplicate]').addEventListener('click', () => duplicateRule(r));
    els.sidebarBody.querySelector('[data-br-toggle-status]').addEventListener('click', () => toggleStatus(r));
    els.sidebarBody.querySelector('[data-br-history]').addEventListener('click', () => alert('Bản prototype sẽ hiển thị lịch sử thay đổi tại đây.'));
    els.sidebarBody.querySelectorAll('[data-br-related]').forEach(btn => btn.addEventListener('click', () => openRule(btn.dataset.brRelated)));
    els.sidebarBody.querySelectorAll('[data-br-open-view]').forEach(btn => btn.addEventListener('click', () => {
      const view = btn.dataset.brOpenView;
      const text = btn.textContent.trim();
      if (view === 'usecase') window.openUseCase?.(text.split(' · ')[0]);
      window.showView?.(view);
    }));
  };
  const openRule = (id) => { selectedId = id; renderTable(); renderSidebar(); };
  const showMissing = (id, options = {}) => { if (options.fromUC && !floating) { floating = true; document.body.append(els.sidebar); els.sidebar.classList.add('br-sidebar--floating'); document.querySelector('#usecase')?.classList.add('br-context-open'); } selectedId = null; els.sidebar.hidden = false; els.sidebarBody.innerHTML = `<div class="br-missing"><span class="br-chip br-chip--missing">${esc(id)}</span><h2>Không tìm thấy ${esc(id)}</h2><p>Chip đang trỏ tới rule chưa tồn tại hoặc đã bị xóa khỏi danh mục.</p><button type="button" class="btn" data-br-close-missing>Gợi ý gỡ khỏi use case</button></div>`; els.sidebarBody.querySelector('[data-br-close-missing]').addEventListener('click', closeSidebar); };
  const closeSidebar = () => { selectedId = null; if (floating) { floating = false; els.sidebar.classList.remove('br-sidebar--floating'); originalSidebarParent().append(els.sidebar); document.querySelector('#usecase')?.classList.remove('br-context-open'); document.dispatchEvent(new CustomEvent('business-rule-sidebar-closed')); } renderTable(); renderSidebar(); };
  const openFromUC = (id, options = {}) => { window.BR_CURRENT_UC = options.ucId || ''; if (!rules.length) rules = structuredClone(seedRules); if (!floating) { floating = true; document.body.append(els.sidebar); els.sidebar.classList.add('br-sidebar--floating'); document.querySelector('#usecase')?.classList.add('br-context-open'); } selectedId = id; renderSidebar(); };
  const persist = async () => { const ok = await window.hubStore?.save(stateKey, rules); root.querySelector('[data-br-save-state]').textContent = ok ? 'Đã lưu' : 'Lỗi lưu'; };
  const scheduleSave = () => { root.querySelector('[data-br-save-state]').textContent = 'Đang lưu…'; clearTimeout(saveTimer); saveTimer = setTimeout(persist, 500); };
  const editRule = (r) => {
    const body = els.sidebarBody;
    const draft = structuredClone(r);
    draft.usages ||= { usecases: [], flows: [], screens: [] };
    draft.examples ||= {};
    let dirty = false;
    const usageLabels = { usecases: 'Use case', flows: 'Flow', screens: 'Màn hình' };
    const usageMarkup = (key) => {
      const items = draft.usages[key] || [];
      return `<div class="br-edit-links" data-br-edit-links="${key}">${items.map((item, index) => `<span class="br-edit-chip">${esc(item)}<button type="button" data-br-remove-usage="${key}" data-br-usage-index="${index}" aria-label="Gỡ ${esc(item)}">×</button></span>`).join('')}<button type="button" class="br-edit-add-link" data-br-add-usage="${key}">+ Liên kết</button></div>`;
    };
    const renderEdit = () => {
      body.innerHTML = `<div class="br-edit-shell">
        <header class="br-edit-header"><div><span class="br-edit-code">${esc(r.id)} · Đang sửa</span><span class="br-edit-updated">Cập nhật ${esc(r.updatedAt || '—')}</span></div><button type="button" class="hub-icon-button" data-br-close-edit aria-label="Đóng">×</button></header>
        <section class="br-edit-section br-edit-name"><label>Tên rule</label><input class="br-edit-title" data-br-edit-title value="${esc(draft.title || '')}"></section>
        <section class="br-edit-section br-edit-meta"><label>Loại<select data-br-edit-type><option>Validation</option><option>Permission</option><option>Automation</option><option>Calculation</option></select></label><label>Trạng thái<select data-br-edit-status><option value="draft">Nháp</option><option value="approved">Đã duyệt</option><option value="retired">Hết hiệu lực</option></select></label><label>Chủ sở hữu<input data-br-edit-owner value="${esc(draft.owner || '')}"></label></section>
        <section class="br-edit-section"><label>Mô tả rule</label><textarea class="br-edit-control" data-br-edit-description>${esc(draft.description || '')}</textarea></section>
        <section class="br-edit-section"><label>Đang dùng ở đâu</label><p class="br-edit-help">Use case, flow và màn hình liên kết từ nơi sử dụng. Gỡ liên kết sẽ không xóa artefact.</p>${Object.keys(usageLabels).map(key => `<div class="br-edit-usage-group"><strong>${usageLabels[key]}</strong>${usageMarkup(key)}</div>`).join('')}</section>
        <section class="br-edit-section"><div class="br-edit-example-grid"><label class="is-valid">Ví dụ đúng<textarea data-br-edit-example="valid">${esc(draft.examples.valid || '')}</textarea></label><label class="is-invalid">Ví dụ sai<textarea data-br-edit-example="invalid">${esc(draft.examples.invalid || '')}</textarea></label></div></section>
        <section class="br-edit-section"><label>Ngoại lệ</label><textarea class="br-edit-control" data-br-edit-exceptions>${esc(draft.exceptions || '')}</textarea></section>
        <section class="br-edit-section"><label>Rule liên quan</label><div class="br-edit-links" data-br-edit-related>${(draft.relatedRuleIds || []).map((id, index) => { const linked = rules.find(x => x.id === id); return `<span class="br-edit-chip">${esc(linked ? `${id} · ${linked.title}` : id)}<button type="button" data-br-remove-related="${index}" aria-label="Gỡ ${esc(id)}">×</button></span>`; }).join('')}<button type="button" class="br-edit-add-link" data-br-add-related>+ Thêm rule</button></div></section>
        <footer class="br-edit-footer"><span class="br-edit-dirty"><i></i>${dirty ? 'Có thay đổi chưa lưu' : 'Chưa có thay đổi'}</span><div><button type="button" class="btn" data-br-cancel-edit>Hủy</button><button type="button" class="btn primary" data-br-save-edit>Lưu thay đổi</button></div></footer>
      </div>`;
      body.querySelector('[data-br-edit-type]').value = draft.type || 'Validation';
      body.querySelector('[data-br-edit-status]').value = draft.status || 'draft';
      body.querySelectorAll('[data-br-edit-title],[data-br-edit-description],[data-br-edit-type],[data-br-edit-status],[data-br-edit-owner],[data-br-edit-exceptions],[data-br-edit-example]').forEach(input => input.addEventListener('input', () => {
        dirty = true;
        const field = input.dataset.brEditExample;
        if (field) draft.examples[field] = input.value;
        else if (input.matches('[data-br-edit-title]')) draft.title = input.value;
        else if (input.matches('[data-br-edit-description]')) draft.description = input.value;
        else if (input.matches('[data-br-edit-type]')) draft.type = input.value;
        else if (input.matches('[data-br-edit-status]')) draft.status = input.value;
        else if (input.matches('[data-br-edit-owner]')) draft.owner = input.value;
        else if (input.matches('[data-br-edit-exceptions]')) draft.exceptions = input.value;
        body.querySelector('.br-edit-dirty').innerHTML = '<i></i>Có thay đổi chưa lưu';
      }));
      body.querySelectorAll('[data-br-remove-usage]').forEach(button => button.addEventListener('click', () => { dirty = true; draft.usages[button.dataset.brRemoveUsage].splice(Number(button.dataset.brUsageIndex), 1); renderEdit(); }));
      body.querySelector('[data-br-add-related]').addEventListener('click', () => {
        const id = prompt('Nhập mã rule liên quan, ví dụ BR-02');
        if (!id || !rules.some(x => x.id === id) || draft.relatedRuleIds.includes(id)) return;
        dirty = true; draft.relatedRuleIds.push(id); renderEdit();
      });
      body.querySelectorAll('[data-br-remove-related]').forEach(button => button.addEventListener('click', () => { dirty = true; draft.relatedRuleIds.splice(Number(button.dataset.brRemoveRelated), 1); renderEdit(); }));
      body.querySelectorAll('[data-br-add-usage]').forEach(button => button.addEventListener('click', () => {
        const key = button.dataset.brAddUsage;
        const value = prompt(`Nhập ${usageLabels[key]} cần liên kết`);
        if (!value || draft.usages[key].includes(value)) return;
        dirty = true; draft.usages[key].push(value); renderEdit();
      }));
      body.querySelector('[data-br-save-edit]').addEventListener('click', async () => { Object.assign(r, draft); renderTable(); renderSidebar(); await persist(); });
      body.querySelector('[data-br-cancel-edit]').addEventListener('click', renderSidebar);
      body.querySelector('[data-br-close-edit]')?.addEventListener('click', closeSidebar);
    };
    renderEdit();
  };
  const duplicateRule = async (r) => { const copy = structuredClone(r); copy.id = `BR-${String(Math.max(...rules.map(x => Number(x.id.slice(3))),0)+1).padStart(2,'0')}`; copy.title += ' (bản sao)'; copy.status = 'draft'; copy.updatedAt = '27/11/2026'; rules = [copy,...rules]; selectedId = copy.id; renderFilters(); renderTable(); renderSidebar(); await persist(); };
  const deleteRule = async (r) => { const ok = await window.HubUI.confirmDialog({ title: 'Xác nhận xóa Business Rule', message: `Xóa ${r.id} · ${r.title}?` }); if (!ok) return; rules = rules.filter(x => x.id !== r.id); closeSidebar(); renderFilters(); await persist(); };
  const toggleStatus = async (r) => { if (r.status !== 'retired' && usageCount(r) && !confirm('Rule còn đang được dùng. Chuyển hết hiệu lực?')) return; r.status = r.status === 'retired' ? 'draft' : 'retired'; renderTable(); renderSidebar(); await persist(); };
  const setMode = (next) => { mode = next; root.dataset.brMode = mode; if (mode === 'empty') { rules = []; selectedId = null; } else if (mode === 'retired') { rules = seedRules.filter(r => r.id === 'BR-04'); selectedId = 'BR-04'; } else { rules = structuredClone(seedRules); selectedId = 'BR-01'; } renderFilters(); renderTable(); renderSidebar(); };
  root.querySelectorAll('[data-br-demo]').forEach(btn => btn.addEventListener('click', () => setMode(btn.dataset.brDemo)));
  window.businessRulesApi = { list: () => rules.length ? rules : structuredClone(seedRules), get: (id) => (rules.length ? rules : seedRules).find(r => r.id === id), open: openRule, openFromUC, close: closeSidebar, missing: showMissing };
  document.querySelectorAll('[data-br-open]').forEach(btn => btn.addEventListener('click', () => { window.showView?.('business-rules'); openRule(btn.dataset.brOpen); }));
  document.querySelectorAll('[data-br-missing]').forEach(btn => btn.addEventListener('click', () => { window.showView?.('business-rules'); showMissing(btn.dataset.brMissing); }));
  root.querySelectorAll('[data-br-add]').forEach(button => button.addEventListener('click', async () => { const n = Math.max(...rules.map(x => Number(x.id.slice(3))),0)+1; const r = { id:`BR-${String(n).padStart(2,'0')}`, title:'Rule mới', description:'Nhập mô tả rule có thể kiểm tra được.', type:'Validation', status:'draft', owner:'BA', updatedAt:'27/11/2026', examples:{}, exceptions:'', relatedRuleIds:[], usages:{usecases:[],flows:[],screens:[]} }; rules=[r,...rules]; selectedId=r.id; renderTable(); renderSidebar(); editRule(r); await persist(); }));
  [els.query,els.status,els.type,els.owner,els.uc].forEach(el => el?.addEventListener('input', renderTable));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !els.sidebar.hidden) closeSidebar(); });
  (async () => {
    const catalogVersion = 'business-rules-catalog-20261203-v3';
    rules = structuredClone(seedRules);
    selectedId = rules[0]?.id || null;
    renderFilters(); renderTable(); renderSidebar();
    const stored = await hubStore?.load(stateKey, null);
    if (stored && Array.isArray(stored) && stored.length) {
      rules = structuredClone(stored);
      const known = new Set(rules.map((rule) => rule.id));
      const added = seedRules.filter((rule) => Number(rule.id.slice(3)) >= 227 && !known.has(rule.id));
      if (added.length) {
        rules.push(...structuredClone(added));
        rules.sort((a, b) => Number(a.id.slice(3)) - Number(b.id.slice(3)));
        await hubStore.save(stateKey, rules);
      }
    }
    else if (!localStorage.getItem(catalogVersion)) await hubStore?.save(stateKey, rules);
    localStorage.setItem(catalogVersion, 'true');
    const demoMode = new URLSearchParams(location.search).get('br');
    if (demoMode === 'empty' || demoMode === 'retired') setMode(demoMode);
    else { selectedId = rules[0]?.id || null; renderFilters(); renderTable(); renderSidebar(); }
  })();
})();
