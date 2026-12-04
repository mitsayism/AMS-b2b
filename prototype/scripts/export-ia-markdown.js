#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { DatabaseSync } = require("node:sqlite");

const [, , sourceArg, outputArg] = process.argv;
if (!sourceArg || !outputArg) {
  console.error("Usage: node scripts/export-ia-markdown.js <ia-data.js> <output.md>");
  process.exit(1);
}

const source = path.resolve(sourceArg);
const output = path.resolve(outputArg);
const context = {};
vm.createContext(context);
vm.runInContext(`${fs.readFileSync(source, "utf8")}\n;globalThis.__IA_ROWS__ = IA_CANONICAL_ROWS;`, context);
const rows = context.__IA_ROWS__;
if (!Array.isArray(rows)) throw new Error("IA_CANONICAL_ROWS is not an array");
let progress = {};
const databasePath = path.resolve(__dirname, "../data/business-hub.sqlite3");
if (fs.existsSync(databasePath)) {
  const db = new DatabaseSync(databasePath, { readOnly: true });
  const state = db.prepare("SELECT body FROM state WHERE key = ?").get("progress");
  if (state?.body) progress = JSON.parse(state.body);
  db.close();
}

function slugify(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

function shortHash(value) {
  let hash = 2166136261;
  for (const char of String(value || "")) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36).slice(0, 5);
}

function functionId(row, used) {
  if (String(row.functionId || "").trim()) return String(row.functionId).trim();
  const levels = Array.isArray(row.levels) ? row.levels : [];
  const pathValue = levels.map((part) => String(part || "").trim()).join(" / ");
  const leaf = slugify(levels[3] || levels[2] || levels[1] || levels[0] || "fn") || "fn";
  let id = `IA-${leaf}`;
  if (used.has(id)) {
    id = `IA-${leaf}-${shortHash(pathValue)}`;
    let suffix = 2;
    while (used.has(id)) id = `IA-${leaf}-${shortHash(pathValue)}-${suffix++}`;
  }
  used.add(id);
  return id;
}

function cell(value) {
  const text = Array.isArray(value) ? value.join("; ") : String(value ?? "");
  return text.replace(/\r?\n/g, " ").replace(/\|/g, "\\|").replace(/\s+/g, " ").trim();
}

const used = new Set();
const headers = ["Function ID", "Level 1", "Level 2", "Level 3", "Level 4", "Description", "Use Cases", "Screens", "Flows", "Flow Nodes", "Business Rules", "Status", "Overall Mode", "Overall Override (%)", "FE (%)", "BE (%)", "QA (%)", "Owner", "FE Owner", "BE Owner", "QA Owner", "Progress Note", "Blocker", "Note", "Updated At"];
const lines = [
  "# AMS B2B Information Architecture",
  "",
  "> Source: Git repository `AMS-b2b/prototype/ia-data.js`.",
  "> This file follows the Business Hub Markdown import format.",
  "",
  `| ${headers.join(" | ")} |`,
  `| ${headers.map(() => "---").join(" | ")} |`,
];

rows.forEach((row) => {
  const id = functionId(row, used);
  const item = { ...row, ...(progress[id] || {}) };
  const levels = [...(row.levels || []), "", "", "", ""].slice(0, 4);
  const values = [
    id, ...levels, item.description, item.uc, item.screens, item.flows, item.flowNodes, item.businessRuleIds,
    item.status || "Chưa làm", item.overallMode || "Auto", item.overallOverride ?? "", item.fe ?? "", item.be ?? "", item.qa ?? "", item.owner || "", item.feOwner || "", item.beOwner || "", item.qaOwner || "", item.progressNote || "", item.blocker || "", item.note || "", item.updatedAt || "",
  ];
  lines.push(`| ${values.map(cell).join(" | ")} |`);
});

fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, `${lines.join("\n")}\n`, "utf8");
console.log(`Exported ${rows.length} IA rows to ${output}`);
