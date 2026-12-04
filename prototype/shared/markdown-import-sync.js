(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.MarkdownImportSync = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const clone = (value) => JSON.parse(JSON.stringify(value ?? null));
  const ids = (value) => [...new Set((Array.isArray(value) ? value : []).map((item) => String(item || "").split(" · ")[0].trim()).filter(Boolean))];
  const add = (list, values) => [...new Set([...(list || []), ...ids(values)])];
  const remove = (list, value) => (list || []).filter((item) => String(item).split(" · ")[0] !== value);
  const linkEntry = (id, title = "") => title ? `${id} · ${title}` : id;
  const supplied = (record, key) => record._provided ? record._provided[key] === true : (Array.isArray(record[key] ?? record.usages?.[key]) ? ids(record[key] ?? record.usages?.[key]).length > 0 : String(record[key] ?? record.usages?.[key] ?? "").trim().length > 0);
  const clean = (record) => { const value = clone(record); delete value._provided; return value; };

  function ensureFlowLinks(states) {
    states["flow-links"] ||= {};
    return states["flow-links"];
  }
  function ensureRuleUsages(rule) {
    rule.usages ||= {};
    ["usecases", "flows", "flowNodes", "screens", "ia"].forEach((key) => { rule.usages[key] ||= []; });
    return rule.usages;
  }
  function ensureIaLinks(row) {
    row.uc ||= []; row.screens ||= []; row.flows ||= []; row.flowNodes ||= []; row.businessRuleIds ||= [];
    return row;
  }

  function currentUc(states, id) {
    const value = clone(states.usecases?.[id] || {});
    return { title: value.title || "", body: value.body || "", businessRuleIds: ids(value.businessRuleIds) };
  }
  function applyUc(states, record) {
    states.usecases ||= {};
    states.folders ||= {};
    states["usecase-links"] ||= {};
    const id = record.id;
    const existing = currentUc(states, id);
    states.usecases[id] = { title: record.title || existing.title, body: record.body || existing.body, businessRuleIds: supplied(record, "businessRuleIds") ? ids(record.businessRuleIds) : existing.businessRuleIds };
    if (supplied(record, "folder")) {
      Object.entries(states.folders).forEach(([folder, list]) => { states.folders[folder] = (list || []).filter((item) => item !== id); });
      if (record.folder) { states.folders[record.folder] ||= []; states.folders[record.folder].push(id); }
    }
    const oldLinks = states["usecase-links"][id] || {};
    states["usecase-links"][id] = Object.fromEntries(["iaIds", "flows", "flowNodes", "screens", "relatedUseCases", "cr"].map((key) => [key, supplied(record, key) ? ids(record[key]) : ids(oldLinks[key])]));
    const iaRows = states.ia || [];
    if (supplied(record, "iaIds")) iaRows.forEach((row) => {
      ensureIaLinks(row);
      const linked = ids(record.iaIds).includes(row.functionId);
      row.uc = linked ? add(row.uc, [id]) : remove(row.uc, id);
    });
    const flowLinks = ensureFlowLinks(states);
    ids(record.flowNodes).forEach((nodeId) => { flowLinks[nodeId] ||= { uc: [], screen: [], br: [], ia: [] }; });
    if (supplied(record, "flowNodes")) Object.entries(flowLinks).forEach(([nodeId, link]) => {
      link.uc ||= [];
      link.uc = ids(record.flowNodes).includes(nodeId) ? add(link.uc, [id]) : remove(link.uc, id);
      if (ids(record.flowNodes).includes(nodeId)) link.screen = add(link.screen, record.screens);
    });
    const rules = states["business-rules"] || [];
    if (supplied(record, "businessRuleIds")) rules.forEach((rule) => {
      const usages = ensureRuleUsages(rule);
      usages.usecases = ids(record.businessRuleIds).includes(rule.id) ? add(usages.usecases, [linkEntry(id, record.title)]) : usages.usecases.filter((item) => String(item).split(" · ")[0] !== id);
    });
  }

  function applyRule(states, record) {
    states["business-rules"] ||= [];
    const index = states["business-rules"].findIndex((item) => item.id === record.id);
    const previous = index < 0 ? {} : states["business-rules"][index];
    const next = { ...clone(previous), ...clean(record), updatedAt: record.updatedAt || new Date().toLocaleDateString("vi-VN") };
    const previousUsages = ensureRuleUsages(clone(previous));
    next.usages = next.usages || {};
    ["usecases", "flows", "flowNodes", "screens", "ia"].forEach((key) => { next.usages[key] = supplied(record, key) ? ids(record.usages?.[key]) : ids(previousUsages[key]); });
    if (index < 0) states["business-rules"].push(next); else states["business-rules"][index] = next;
    const usages = ensureRuleUsages(next);
    const ucMap = states.usecases ||= {};
    if (supplied(record, "usecases")) Object.entries(ucMap).forEach(([id, value]) => {
      const current = ids(value.businessRuleIds);
      value.businessRuleIds = usages.usecases.some((item) => String(item).split(" · ")[0] === id) ? add(current, [record.id]) : current.filter((item) => item !== record.id);
    });
    if (supplied(record, "ia")) (states.ia || []).forEach((row) => {
      ensureIaLinks(row);
      row.businessRuleIds = usages.ia.includes(row.functionId) ? add(row.businessRuleIds, [record.id]) : row.businessRuleIds.filter((item) => item !== record.id);
    });
    const links = ensureFlowLinks(states);
    usages.flowNodes.forEach((nodeId) => { links[nodeId] ||= { uc: [], screen: [], br: [], ia: [] }; });
    if (supplied(record, "flowNodes")) Object.entries(links).forEach(([nodeId, link]) => { link.br ||= []; link.br = usages.flowNodes.includes(nodeId) ? add(link.br, [record.id]) : link.br.filter((item) => item !== record.id); });
  }

  function applyIa(states, record) {
    states.ia ||= [];
    const index = states.ia.findIndex((item) => item.functionId === record.functionId);
    const previous = index < 0 ? {} : states.ia[index];
    const next = { ...clone(previous), ...clean(record) }; delete next.progress;
    ["uc", "screens", "flows", "flowNodes", "businessRuleIds"].forEach((key) => { if (!supplied(record, key)) next[key] = ids(previous[key]); });
    if (index < 0) states.ia.push(next); else states.ia[index] = next;
    states.progress ||= {};
    if (record.progress) {
      const progress = {};
      const progressFields = ["status", "overallMode", "overallOverride", "fe", "be", "qa", "owner", "feOwner", "beOwner", "qaOwner", "progressNote", "blocker", "updatedAt"];
      progressFields.forEach((key) => { if (!record._provided || record._provided[key]) progress[key] = record.progress[key]; });
      states.progress[record.functionId] = { ...clone(states.progress[record.functionId] || {}), ...progress };
    }
    const links = ensureFlowLinks(states);
    ids(record.flowNodes).forEach((nodeId) => { links[nodeId] ||= { uc: [], screen: [], br: [], ia: [] }; });
    if (supplied(record, "flowNodes")) Object.entries(links).forEach(([nodeId, link]) => {
      link.ia ||= [];
      link.ia = ids(record.flowNodes).includes(nodeId) ? add(link.ia, [record.functionId]) : link.ia.filter((item) => item !== record.functionId);
      link.screen = ids(record.flowNodes).includes(nodeId) ? add(link.screen, record.screens) : link.screen;
      link.br = ids(record.flowNodes).includes(nodeId) ? add(link.br, record.businessRuleIds) : link.br;
    });
    const ucMap = states.usecases || {};
    (states.ia || []).forEach((row) => { if (row.functionId !== record.functionId) return; });
    ids(record.uc).forEach((id) => { if (ucMap[id]) ucMap[id].businessRuleIds = add(ucMap[id].businessRuleIds, record.businessRuleIds); });
    (states["business-rules"] || []).forEach((rule) => { const usages = ensureRuleUsages(rule); usages.ia = record.businessRuleIds.includes(rule.id) ? add(usages.ia, [record.functionId]) : usages.ia; });
  }

  function buildUpdates({ type, current, records }) {
    const states = clone(current || {});
    (records || []).forEach((record) => {
      if (type === "usecase") applyUc(states, record);
      else if (type === "business-rule") applyRule(states, record);
      else if (type === "ia") applyIa(states, record);
    });
    return { states };
  }
  return { buildUpdates };
});
