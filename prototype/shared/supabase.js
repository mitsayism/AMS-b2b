(() => {
  const base = 'https://ktiuyqtvspdreyupxuve.supabase.co/rest/v1';
  const key = 'sb_publishable_GPRgAzD7HnW6t_meh9QfXA_rQMN12MD';
  const headers = () => ({ apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' });
  const request = async (path, options = {}) => {
    const r = await fetch(base + path, { cache: 'no-store', ...options, headers: { ...headers(), ...(options.headers || {}) } });
    if (!r.ok) throw Error(`Supabase HTTP ${r.status}`);
    if (r.status === 204) return null;
    const text = await r.text();
    return text ? JSON.parse(text) : null;
  };
  const json = (value) => JSON.stringify(value);
  const stateKey = (url) => decodeURIComponent(url.split('/').pop());

  async function state(url, opts) {
    const keyName = stateKey(url);
    if ((opts.method || 'GET') === 'GET') {
      const rows = await request(`/hub_state?key=eq.${encodeURIComponent(keyName)}&select=body`);
      return rows?.[0]?.body ?? null;
    }
    await request('/hub_state?on_conflict=key', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: json({ key: keyName, body: JSON.parse(opts.body) }) });
    return { ok: true };
  }

  async function stateBatch(states) {
    for (const [keyName, value] of Object.entries(states || {})) {
      await request('/hub_state?on_conflict=key', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: json({ key: keyName, body: value }) });
    }
    return { ok: true };
  }

  async function comments(url, opts) {
    const method = opts.method || 'GET';
    if (method === 'GET') return (await request('/hub_design_comments?select=body&order=updated_at.asc')).map((x) => x.body);
    if (url === '/api/comments/import') { const list = JSON.parse(opts.body); for (const body of list) await request('/hub_design_comments?on_conflict=id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: json({ id: String(body.id), body }) }); return { ok: true }; }
    const id = decodeURIComponent(url.split('/').pop());
    if (method === 'DELETE') { await request(`/hub_design_comments?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' }); return { ok: true }; }
    const body = JSON.parse(opts.body);
    await request('/hub_design_comments?on_conflict=id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: json({ id: String(body.id), body }) });
    return { ok: true };
  }

  async function cr(url, opts) {
    const method = opts.method || 'GET';
    if (method === 'GET' && url === '/api/cr') {
      const [items, requests] = await Promise.all([request('/hub_change_request_items?select=*'), request('/hub_change_requests?select=*&order=id.desc')]);
      return requests.map((item) => ({ ...item, items: items.filter((x) => x.cr_id === item.id) }));
    }
    if (url === '/api/audit-log') return request('/hub_audit_log?select=*&order=id.desc&limit=500');
    if (url.startsWith('/api/versions')) return request('/hub_artefact_versions?select=*&order=id.desc');
    const idMatch = url.match(/^\/api\/cr\/(\d+)$/);
    if (idMatch && method === 'DELETE') { await request(`/hub_change_requests?id=eq.${idMatch[1]}`, { method: 'DELETE' }); return { ok: true }; }
    if (idMatch && method === 'POST') { const body = JSON.parse(opts.body); await request(`/hub_change_requests?id=eq.${idMatch[1]}`, { method: 'PATCH', body: json(body) }); return (await cr('/api/cr', { method: 'GET' })).find((x) => String(x.id) === idMatch[1]); }
    if (url === '/api/cr' && method === 'POST') {
      const body = JSON.parse(opts.body); const code = body.code || `CR-${Date.now()}`;
      const created = await request('/hub_change_requests?select=*', { method: 'POST', headers: { Prefer: 'return=representation' }, body: json({ code, title: body.title, description: body.description || '', reason: body.reason || '', source: body.source || '', status: body.status || 'Mở', created_at: body.created_at || new Date().toISOString() }) });
      const row = created[0];
      for (const item of body.items || []) await request('/hub_change_request_items', { method: 'POST', body: json({ cr_id: row.id, artefact_type: item.artefact_type, artefact_id: item.artefact_id, note: item.note || '', updated: Boolean(item.updated) }) });
      return { ...row, items: body.items || [] };
    }
    if (url === '/api/versions' && method === 'POST') { const body = JSON.parse(opts.body); const created = await request('/hub_artefact_versions?select=*', { method: 'POST', headers: { Prefer: 'return=representation' }, body: json(body) }); return created[0]; }
    throw Error('Unsupported Supabase fallback route');
  }

  window.hubSupabase = { request, state, stateBatch, comments, cr };
})();
