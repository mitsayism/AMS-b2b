const assert = require("assert");
const Sync = require("../shared/markdown-import-sync.js");

const current = {
  usecases: { "UC-01": { title: "Old", body: "- **Mục tiêu:** Old", businessRuleIds: [] } },
  folders: { Existing: ["UC-01"] },
  "usecase-links": {},
  ia: [{ functionId: "IA-01", levels: ["A", "B", "C", "D"], description: "", uc: [], screens: [], flows: [], businessRuleIds: [] }],
  progress: {},
  "business-rules": [{ id: "BR-01", title: "Rule", usages: { usecases: [], flows: [], flowNodes: [], screens: [], ia: [] }, relatedRuleIds: [] }],
  "flow-links": { "node-1": { uc: [], screen: [], br: [], ia: [] } },
};

const ucUpdates = Sync.buildUpdates({ type: "usecase", current, records: [{
  id: "UC-01", title: "Updated", body: "- **Mục tiêu:** Updated", businessRuleIds: ["BR-01"], folder: "AI",
  iaIds: ["IA-01"], flows: ["F-01"], flowNodes: ["node-1"], screens: ["SCR-01"], relatedUseCases: ["UC-02"], cr: ["CR-01"],
}] });
assert.equal(ucUpdates.states.usecases["UC-01"].title, "Updated");
assert.deepEqual(ucUpdates.states.folders.AI, ["UC-01"]);
assert.equal(ucUpdates.states.folders.Existing.includes("UC-01"), false);
assert.deepEqual(ucUpdates.states.ia[0].uc, ["UC-01"]);
assert.deepEqual(ucUpdates.states["flow-links"]["node-1"].uc, ["UC-01"]);
assert.deepEqual(ucUpdates.states["flow-links"]["node-1"].screen, ["SCR-01"]);
assert.ok(ucUpdates.states["business-rules"][0].usages.usecases[0].startsWith("UC-01"));
assert.deepEqual(ucUpdates.states["usecase-links"]["UC-01"].relatedUseCases, ["UC-02"]);

const brUpdates = Sync.buildUpdates({ type: "business-rule", current, records: [{
  id: "BR-01", title: "Rule", description: "Updated", type: "Validation", status: "approved", owner: "BA", executionLevel: "Chặn",
  examples: {}, exceptions: "", relatedRuleIds: [], usages: { usecases: ["UC-01"], flows: ["F-01"], flowNodes: ["node-1"], screens: ["SCR-01"], ia: ["IA-01"] },
}] });
assert.deepEqual(brUpdates.states.usecases["UC-01"].businessRuleIds, ["BR-01"]);
assert.deepEqual(brUpdates.states.ia[0].businessRuleIds, ["BR-01"]);
assert.deepEqual(brUpdates.states["flow-links"]["node-1"].br, ["BR-01"]);

const iaUpdates = Sync.buildUpdates({ type: "ia", current, records: [{
  functionId: "IA-01", levels: ["A", "B", "C", "D"], description: "Updated", uc: ["UC-01"], screens: ["SCR-01"], flows: ["F-01"], flowNodes: ["node-1"], businessRuleIds: ["BR-01"], status: "Đang làm", note: "CR-01",
  progress: { status: "Đang làm", overallMode: "Override", overallOverride: 70, fe: 80, be: 70, qa: 60, owner: "BA", feOwner: "FE", beOwner: "BE", qaOwner: "QA", progressNote: "Working", blocker: "", updatedAt: "04/12/2026" },
}] });
assert.equal(iaUpdates.states.progress["IA-01"].overallOverride, 70);
assert.deepEqual(iaUpdates.states["flow-links"]["node-1"].ia, ["IA-01"]);
assert.deepEqual(iaUpdates.states["flow-links"]["node-1"].br, ["BR-01"]);
assert.deepEqual(iaUpdates.states.usecases["UC-01"].businessRuleIds, ["BR-01"]);

const partialUc = Sync.buildUpdates({ type: "usecase", current: ucUpdates.states, records: [{
  id: "UC-01", title: "Text only", body: "- **Mục tiêu:** Text only", businessRuleIds: [], folder: "", iaIds: [], flows: [], flowNodes: [], screens: [], relatedUseCases: [], cr: [],
  _provided: { folder: false, iaIds: false, flows: false, flowNodes: false, screens: false, relatedUseCases: false, cr: false, businessRuleIds: false },
}] });
assert.deepEqual(partialUc.states.folders.AI, ["UC-01"]);
assert.deepEqual(partialUc.states["usecase-links"]["UC-01"].flowNodes, ["node-1"]);
assert.deepEqual(partialUc.states.usecases["UC-01"].businessRuleIds, ["BR-01"]);

console.log("markdown import sync smoke passed");
