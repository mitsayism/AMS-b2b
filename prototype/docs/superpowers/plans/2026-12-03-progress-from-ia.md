# Progress From IA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the static Business Map screen with a P0 progress-tracking screen that keeps the IA hierarchy and description while adding editable delivery progress, ownership, and blockers.

**Architecture:** IA remains the source for the four-level function tree and function descriptions. A separate `progress` state, keyed by stable IA function IDs, stores status, FE/BE/QA percentages, owners, progress text, blocker text, and an optional BA-adjusted overall percentage. The screen renders the IA tree and joins progress data at render time; it does not copy progress into IA descriptions.

**Tech Stack:** Existing static HTML, vanilla JavaScript, CSS, `hubStore`, Playwright smoke tests, Python local server.

**Spec:** User-confirmed P0 scope in the chat: IA-shaped screen, function descriptions, selectable columns, blocker as a blocking-problem description, common owner plus FE/BE/QA owners, automatic overall calculation with unrestricted BA override.

## Global Constraints

- P0 only: no timeline chart, notifications, Excel export, historical trend, or forecast.
- Preserve existing IA, Use Case, Flow, Prototype, Business Rules, CR, comment picker, and navigation behavior.
- Progress is stored separately from IA; IA descriptions remain business descriptions.
- Function and description columns are always visible; progress and ownership columns are selectable.
- Overall progress defaults to FE 40% + BE 40% + QA 20%; BA may override the displayed overall value without entering a reason.
- Long tables scroll horizontally; the function and description columns remain visible while scrolling.
- All code changes require a failing smoke assertion before implementation and a full regression run after implementation.

---

### Task 1: Define the progress data contract and stable IA function IDs

**Files:**
- Modify: `screens/ia/editor.js`
- Create: `shared/progress.js`
- Test: `tests/progress-smoke.js`

**Interfaces:**
- `shared/progress.js` exports `window.progressModel` with `normalizeFunctionId(row)`, `normalizeProgress(value)`, `calculateOverall(progress)`, and `mergeProgressRows(iaRows, progressState)`.
- Progress record shape:

```js
{
  status: "Chưa làm" | "Đang làm" | "Đã hoàn thành" | "Có nguy cơ trễ" | "Bị chặn",
  fe: 0,
  be: 0,
  qa: 0,
  overallOverride: null | 0..100,
  owner: "",
  feOwner: "",
  beOwner: "",
  qaOwner: "",
  progressNote: "",
  blocker: "",
  updatedAt: ""
}
```

- Stable function ID format: `IA-` plus a deterministic slug of the four IA levels; duplicate slugs receive a deterministic short suffix based on the complete level path. Existing IDs are preserved once written.

- [ ] Add a failing assertion that every loaded IA function receives a non-empty stable ID and that repeated normalization of the same levels returns the same ID.
- [ ] Run `node tests/progress-smoke.js`; expect failure because no progress model exists.
- [ ] Add the minimal normalizer and calculation helpers; clamp FE/BE/QA/override values to 0–100.
- [ ] In `screens/ia/editor.js`, assign `functionId` during initial IA normalization without changing the four displayed IA levels or descriptions.
- [ ] Add the `hubStore` key `progress` with an empty object fallback; do not overwrite existing IA state.
- [ ] Run the focused smoke test and verify stable IDs, clamping, and the 40/40/20 calculation.

### Task 2: Replace Business Map markup with the P0 progress shell

**Files:**
- Modify: `index.html`
- Modify: `shared/component-ids.js`
- Modify: `shared/navigation.js` only if the renamed navigation label requires it
- Test: `tests/progress-smoke.js`

**Interfaces:**
- Keep section ID `overview` so existing `showView("overview")` links continue to work.
- Add stable roots: `#progress-screen`, `#progress-summary`, `#progress-toolbar`, `#progress-table`, `#progress-detail`.
- Rename visible navigation text from `Business Map` to `Progress` or the approved Vietnamese label, while keeping `data-view="overview"`.

- [ ] Add failing DOM assertions for the progress header, summary region, toolbar, table host, and hidden detail drawer.
- [ ] Run the focused smoke test; expect missing progress roots.
- [ ] Replace the static Business Map cards, flow nodes, traceability table, and hard-coded links with the progress screen shell.
- [ ] Keep the existing `overview` ID and update all visible back-button labels from `Business Map` to the approved progress-screen label.
- [ ] Update component ID assignment to name progress summary cards, filters, table, rows, column menu, and detail drawer; remove assumptions that overview cards and traceability matrix still exist.
- [ ] Run the focused smoke test and confirm existing navigation buttons still open the intended views.

### Task 3: Render the IA-shaped progress table

**Files:**
- Create: `screens/progress.js`
- Modify: `index.html` to load `screens/progress.js`
- Create: `css/progress.css`
- Test: `tests/progress-smoke.js`

**Interfaces:**
- `screens/progress.js` waits for `window.iaRowsReady`, loads `hubStore.load("progress", {})`, joins each IA row with its progress record, and renders the table.
- Default visible columns: `function`, `description`, `status`, `overall`, `fe`, `be`, `qa`, `owner`, `blocker`.
- `function` and `description` are fixed columns. Other P0 columns are selectable.

- [ ] Add failing assertions for IA-level grouping, function descriptions, status, percentages, owner, and blocker content.
- [ ] Run the focused smoke test; expect an empty progress table.
- [ ] Implement grouped rendering using Module → Function Group → Sub-group → Function, matching the existing IA tree behavior.
- [ ] Render function descriptions from IA, not from progress records.
- [ ] Render percentage bars and numeric values for overall, FE, BE, and QA.
- [ ] Render common Owner plus FE owner, BE owner, and QA owner when selected.
- [ ] Render blocker as a separate compact cell; display `—` when no blocker exists.
- [ ] Add horizontal scrolling with sticky function and description columns.
- [ ] Verify rows with no progress data still render with `Chưa làm`, 0%, blank owners, and no blocker.

### Task 4: Add summary cards, filters, and selectable columns

**Files:**
- Modify: `screens/progress.js`
- Modify: `css/progress.css`
- Test: `tests/progress-smoke.js`

**Interfaces:**
- Summary cards: total functions, completed functions, overall progress, FE progress, BE progress, blocked functions.
- Filters: search, module, status, owner, and `Có blocker`.
- Column preferences persist under `hub-progress-columns`; default preferences are the P0 columns defined in Task 3.

- [ ] Add failing assertions that filters reduce visible rows and the column menu hides/shows optional columns.
- [ ] Run the focused smoke test; expect filters and column menu to be absent.
- [ ] Implement summary aggregation from visible IA functions and effective progress values.
- [ ] Implement independent filters without changing the underlying IA or progress state.
- [ ] Implement a `Cột hiển thị` popup with checkboxes, `Mặc định`, and `Áp dụng`.
- [ ] Keep function and description permanently selected and disabled in the column menu.
- [ ] Persist the selected column set through `hubStore` and restore it on reload.
- [ ] Verify the table remains usable when all optional columns are selected.

### Task 5: Add the P0 progress detail drawer and editing behavior

**Files:**
- Modify: `screens/progress.js`
- Modify: `css/progress.css`
- Test: `tests/progress-smoke.js`

**Interfaces:**
- Clicking a function row opens `#progress-detail` with IA context, description, status, progress fields, owners, progress note, and blocker.
- Save writes only the selected function record to `hubStore.save("progress", nextState)`.
- Overall value is calculated from FE/BE/QA unless `overallOverride` is set; BA may set or clear the override without a reason.

- [ ] Add failing assertions for opening the drawer, editing FE/BE/QA, editing owner fields, entering a blocker, saving, and overriding overall progress.
- [ ] Run the focused smoke test; expect drawer controls and persistence to fail.
- [ ] Implement the drawer with business wording and no route/API names.
- [ ] Validate percentage inputs as whole numbers from 0 to 100 and normalize invalid values before saving.
- [ ] Add status, Owner, FE owner, BE owner, QA owner, progress-note, and blocker controls.
- [ ] Add `Tự tính` and `Điều chỉnh tổng thể` controls; BA override saves `overallOverride` directly and requires no reason field.
- [ ] Save, close, re-render the row and summary cards, and verify reload persistence.
- [ ] Keep drawer body scrollable while the table remains in place.

### Task 6: Update visual consistency and regression coverage

**Files:**
- Modify: `css/layout-normalization.css`
- Modify: `tests/comment-fixes-smoke.js`
- Modify: `tests/component-ids-smoke.js` only if assertions reference removed Business Map components
- Test: `tests/progress-smoke.js`, `tests/design-comments-smoke.js`, `tests/component-ids-smoke.js`

- [ ] Add failing viewport assertions for shared header size, compact summary cards, table readability, and drawer scroll behavior.
- [ ] Run the focused test and record the expected red result.
- [ ] Add only the CSS needed to reuse the existing normalized header scale and prevent layout jumps.
- [ ] Verify comment picker can select the new progress table, summary card, filter, and detail drawer by stable component IDs.
- [ ] Run the complete suite:

```bash
node tests/progress-smoke.js
node tests/comment-fixes-smoke.js
node tests/design-comments-smoke.js
node tests/component-ids-smoke.js
node --check screens/progress.js
node --check screens/ia/editor.js
python3 -m py_compile server.py
curl -fsS http://127.0.0.1:8770/api/health
```

- [ ] Capture one desktop screenshot and one narrow-viewport screenshot for review before declaring P0 complete.

## Approval decisions before implementation

1. Use the default overall formula `FE 40% + BE 40% + QA 20%`.
2. Keep `Function` and `Description` fixed; make status, percentages, owners, and blocker selectable.
3. Keep the existing route ID `overview`, but rename the visible navigation/header label to the approved progress label.
4. Store progress separately under `progress`; do not modify IA descriptions.
