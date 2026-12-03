(function (root) {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function secondsFromTime(value) {
    const match = String(value || '').match(/(\d+):(\d+(?:\.\d+)?)/);
    return match ? Number(match[1]) * 60 + Number(match[2]) : null;
  }
  function makeApplicability(chart, fallbackConditions = []) {
    if (chart.kniaProse && Array.isArray(chart.kniaBasis)) return {kniaProse:chart.kniaProse, kniaBasis:chart.kniaBasis};
    const conditions = chart.conditions?.length ? chart.conditions : fallbackConditions;
    const kniaBasis = conditions.map((item, index) => {
      const highlight = (item.name || '').match(/\(([^()]*)\)\s*$/)?.[1] || (item.name || '').replace(/^\d+\.\s*/, '');
      const match = String(item.frame || item.time || item.source || '').match(/\d+:\d+(?:\.\d+)?/);
      return {id:item.id || `condition-${index}`, highlight, time:match?.[0] || '00:01', cam:1, frame:item.frame || '', hud:highlight, reticle:['lane','rear','impact','turn','signal'][index % 5]};
    }).filter(item => item.highlight);
    if (!kniaBasis.length && chart.desc) return {kniaProse:'{summary}', kniaBasis:[{id:'summary',highlight:chart.desc,time:'00:01',cam:1,frame:'',hud:'Tình huống minh họa',reticle:'impact'}]};
    return {kniaProse: `${chart.desc || ''}${kniaBasis.length ? ' Các điều kiện đối chiếu: ' + kniaBasis.map(item => `{${item.id}}`).join('; ') + '.' : ''}`, kniaBasis};
  }
  function renderApplicability(prose, basis) {
    const byId = new Map(basis.map(item => [item.id, item]));
    return String(prose || '').split(/(\{[^{}]+\})/g).map(part => {
      if (!part.startsWith('{') || !part.endsWith('}')) return escape(part);
      const item = byId.get(part.slice(1, -1));
      if (!item) return escape(part);
      const available = secondsFromTime(item.time) != null;
      return `<button type="button" class="applicability-tag" data-condition-id="${escape(item.id)}" data-active="false" ${available ? '' : 'disabled'} title="${available ? `${escape(item.time)} · Cam ${escape(item.cam)}` : 'Chưa có mốc video'}">${escape(item.highlight)}</button>`;
    }).join('');
  }
  const api = {renderApplicability, secondsFromTime, makeApplicability};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Applicability = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
