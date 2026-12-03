const assert = require("assert");
const fs = require("fs");
const vm = require("vm");

const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync("shared/progress.js", "utf8"), context);
const model = context.window.progressModel;

assert.strictEqual(model.canMergeSelection(["status"], ["f1", "f2"], ["f1", "f2"]), true);
assert.strictEqual(model.canMergeSelection(["status"], ["f1", "f3"], ["f1", "f2", "f3"]), false);
assert.strictEqual(model.canMergeSelection(["description"], ["f1", "f2"], ["f1", "f2"]), false);

const merged = model.addMergeGroup([], "status", ["f1", "f2"]);
assert.strictEqual(JSON.stringify(merged), JSON.stringify([{ column: "status", functionIds: ["f1", "f2"] }]));
assert.strictEqual(JSON.stringify(model.removeMergeAt(merged, "status", "f2")), JSON.stringify([]));

console.log("ia-progress-merge-smoke: ok");
