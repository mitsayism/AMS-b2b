# Business Hub Layout Stabilization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Stabilize text scale, panel dimensions, overflow ownership, and responsive behavior across all Business Hub screens without changing business data, workflows, selectors, or embedded prototype/Flow behavior.

**Architecture:** Keep the existing screen ownership. Add a small shared layout/text contract in `css/common.css`; apply screen-specific panel rules in the existing screen stylesheets. Each screen gets one deliberate scroll owner: page, table, drawer body, or list—not multiple nested containers unless the product requirement requires it.

**Tech Stack:** Existing HTML/CSS/vanilla JavaScript, local Python server, Chrome via Playwright for layout smoke checks.

**Spec:** `docs/ui-layout-audit-2026-12-02.md`

## Global Constraints

- Do not change business data, SQLite, localStorage keys, API routes, or public selectors/globals.
- Keep `prototype-source/swimlane-editor/` and `smt-ratio-prototype/` untouched.
- Preserve `#ia-table-host`, `.ia-function-row`, `.ia-link-cell`, `.ia-side`, `window.iaRowsReady`, `window.businessRulesApi`, and existing navigation.
- Preserve intentional wide-table behavior for IA; only expose the scroll affordance and prevent page-level clipping.
- Keep Vietnamese labels and existing business meaning unchanged.
- Use CSS before JavaScript; add no dependency.
- After structural changes, update `code-knowledge-map.md` with the final layout contract.

---

### Task 1: Establish shared text and viewport contracts

**Files:**
- Modify: `css/common.css:1-20`
- Test: existing HTML through the layout smoke command in this task

**Interfaces:**
- Consumes: existing `--bg`, `--text`, `--muted`, `.header`, `.nav`, `.content`, `.view-head` selectors.
- Produces: shared CSS variables for page title, section title, body, caption, control height, and a stable header/nav wrap policy.

- [x] **Step 1: Add the shared tokens without changing current visual values abruptly**

  Add variables next to the existing root tokens:

  ```css
  --fs-page-title: 26px;
  --fs-section-title: 19px;
  --fs-body: 14px;
  --fs-caption: 12px;
  --control-height: 40px;
  ```

  Replace only common `.view-head h1`, `.view-head p`, `.muted`, `.btn`, and nav declarations with the tokens. Do not override screen-specific title rules yet.

- [x] **Step 2: Make the global header predictable below 900px**

  Keep the nav wrap, but give the header a stable row gap and prevent the CR selector from creating an extra unexpected row. Verify that nav buttons remain keyboard reachable and no horizontal overflow is introduced.

- [x] **Step 3: Run static checks**

  ```bash
  node --check screens/business-rules.js
  for f in shared/*.js screens/*/*.js; do node --check "$f"; done
  python3 -m py_compile server.py
  curl -sS http://127.0.0.1:8770/api/health
  ```

  Expected: all commands exit 0 and health returns `{"ok":true,...}`.

- [x] **Step 4: Run layout smoke for the common shell**

  At 1440×900, 1280×800, and 390×844 assert:

  ```js
  document.documentElement.scrollWidth <= document.documentElement.clientWidth
  document.querySelector('.header').getBoundingClientRect().width <= innerWidth
  ```

  Expected: no horizontal page overflow on any viewport.

---

### Task 2: Stabilize Business Rules read/edit panels and table overflow

**Files:**
- Modify: `css/business-rules.css:1-141`
- Test: Business Rules read mode, edit mode, cancel/save smoke checks.

**Interfaces:**
- Consumes: `.br-page`, `.br-main`, `.br-sidebar`, `.br-sidebar-body`, `.br-edit-shell`, `.br-edit-footer`, `window.businessRulesApi`.
- Produces: fixed-height desktop drawer with body-only scroll, responsive stacked mobile mode, and a horizontally scrollable table when columns exceed available width.

- [x] **Step 1: Define the desktop panel height contract**

  Set the Business Rules workspace to a viewport-bounded height based on header/content offset. The sidebar and main area must not grow the page beyond the viewport when a rule is selected. The sidebar body owns vertical scroll; header/actions stay visible.

- [x] **Step 2: Fix read and edit mode against the same shell**

  Make `.br-sidebar-body` the only vertical scroll container. Remove the edit shell negative-margin behavior that causes the panel to grow beyond its parent. Keep `.br-edit-footer` sticky within the body.

- [x] **Step 3: Fix table clipping**

  Set `.br-table-wrap` to `overflow:auto` at all breakpoints. Preserve the minimum grid width so columns remain readable. Add a subtle horizontal-scroll affordance only through CSS; do not hide `Nơi dùng`.

- [x] **Step 4: Reduce only oversized Business Rules text**

  Align page title, filter controls, row title, and sidebar title to the shared scale. Keep editable rule title visibly emphasized, but avoid 30px/27px headings in the narrow panel.

- [x] **Step 5: Verify read/edit behavior**

  Use Playwright at 1440×900, 1280×800, and 390×844:

  ```js
  await page.locator('[data-br-row="BR-01"]').click();
  await page.locator('[data-br-edit]').click();
  // assert sidebar clientHeight <= available workspace height
  // assert sidebar body scrollHeight >= clientHeight and overflowY === 'auto'
  // assert table scrollWidth >= clientWidth when viewport is narrow
  // click Hủy and assert read-only sidebar returns
  ```

  Expected: no page-level panel overflow; no clipped table column; cancel preserves the original rule.

---

### Task 3: Rebalance Flow and Prototype responsive panels

**Files:**
- Modify: `css/flow.css:1-7`
- Modify: `css/prototype.css:1-38`
- Do not modify: `prototype-source/swimlane-editor/`, `smt-ratio-prototype/`
- Test: Flow and Prototype desktop/mobile layout smoke checks.

**Interfaces:**
- Consumes: existing iframe, `.flow-context`, `#flow-uc-detail`, `.context-panel`, `#prototype-uc`, `#prototype-comments`, `.proto-usecase-scroll`, `.proto-comments-scroll`.
- Produces: a bounded canvas/context composition where mobile does not force an oversized iframe before business context, and desktop keeps only the intended list regions scrollable.

- [x] **Step 1: Keep desktop Flow split bounded**

  Preserve the desktop two-column layout and viewport-bounded height. Make the selected-use-case detail the sole scroll owner inside `.flow-context`; the outer context should not independently scroll when detail is open.

- [x] **Step 2: Add a compact mobile Flow composition**

  At `max-width:850px`, set the host iframe to `height:clamp(420px,58dvh,620px)` and expose the context header immediately after it. Do not change the embedded flow editor itself.

- [x] **Step 3: Make Prototype iframe responsive**

  Replace the unconditional mobile 850px iframe height with `height:clamp(520px,68dvh,720px)`. Keep desktop height based on viewport. Preserve resizer behavior on desktop and hide it on mobile.

- [x] **Step 4: Keep Prototype context headers fixed and lists scrollable**

  On desktop, retain the current two list regions but ensure only `.proto-usecase-scroll` and `.proto-comments-scroll` scroll. On mobile, make the context panel a bounded region with one vertical scroll owner rather than a 1,600px content block after the iframe.

- [x] **Step 5: Verify Flow/Prototype**

  At desktop and mobile assert:

  ```js
  const iframe = document.querySelector('#flow iframe, #prototype iframe');
  const context = document.querySelector('.flow-context, .context-panel');
  // mobile: context.getBoundingClientRect().top is within one viewport after iframe
  // desktop: context.clientHeight <= workspace.clientHeight
  // no documentElement horizontal overflow
  ```

  Expected: context is reachable without scrolling through an unnecessarily tall canvas; embedded iframe remains interactive.

---

### Task 4: Stabilize Use Case responsive layout and edit bar

**Files:**
- Modify: `css/use-case.css:25-43,120-246,420-424`
- Test: read mode, edit mode, list/detail/rail responsive checks.

**Interfaces:**
- Consumes: `.uc-browser`, `.uc-list`, `.uc-detail`, `.uc-right-rail`, `.uc-edit-bar`, existing `screens/usecase/features.js` DOM.
- Produces: predictable responsive transitions, bounded side panels, and an edit bar that does not cover content when it wraps.

- [x] **Step 1: Set a deliberate responsive breakpoint strategy**

  Keep the three-column layout at desktop/laptop widths where it fits. At the stacked breakpoint, define the order explicitly: list → detail → related rail. Avoid making the list and detail compete as independent full-page scroll regions.

- [x] **Step 2: Bound list and rail panels**

  Keep `.uc-list` internal scrolling only when it is a side panel. When stacked, remove its independent max-height/scroll so the page has one owner. Apply the same rule to `.uc-right-rail`.

- [x] **Step 3: Normalize heading scale and long-name behavior**

  Set the use-case title to `26px` at desktop and `22px` below 700px. Keep `line-height:1.25`, allow controlled wrapping, and cap the title block at two lines so long names do not push the form unpredictably.

- [x] **Step 4: Make edit bar wrapping intentional**

  Give the edit bar a bounded row layout on narrow screens, with actions remaining visible and no content overlap. Do not change edit/save/cancel logic.

- [x] **Step 5: Verify**

  At 1440×900, 1280×800, and 390×844:

  ```js
  // assert expected column count for each breakpoint
  // assert no horizontal page overflow
  // assert edit bar bottom <= first editable field top after scroll-to-top
  ```

  Expected: stacked mobile use case remains long because of content, not because of nested fixed panels; edit controls remain reachable.

---

### Task 5: Reduce IA toolbar jumps and align Business Map/CR text scale

**Files:**
- Modify: `css/ia.css:79-85` and unified workspace rules around `#ia`
- Modify: `css/business-map.css:1-5`
- Modify: `css/cr.css:1-75`
- Test: IA table/drawer, Business Map, and CR empty/detail states.

**Interfaces:**
- Consumes: existing IA table/drawer selectors, overview cards/workspace, CR list/detail/dialog selectors.
- Produces: predictable toolbar height, preserved IA horizontal table scroll, consistent card/body/caption text, and no unnecessary CR empty-state height.

- [x] **Step 1: Keep IA table scroll intentional**

  Preserve `#ia-table-host` vertical/horizontal scrolling and sticky column header. Do not reduce the IA table min-width or remove columns. Ensure the page itself does not gain horizontal overflow.

- [x] **Step 2: Stabilize IA toolbar rows**

  Keep the hierarchy switcher and search/file controls in explicit rows. Use fixed control heights and prevent intermediate widths from creating a third accidental row. At mobile, allow the search field to take one full row and keep counts aligned below it.

- [x] **Step 3: Normalize Business Map card text**

  Set card body text to the shared body/caption size instead of inheriting 16px. Preserve mobile one-column stacking but avoid oversized card heights.

- [x] **Step 4: Normalize CR empty/detail spacing**

  Keep the existing dialog max-height/scroll rule. Reduce empty-state excess whitespace without adding a fixed page height. Preserve list/detail grid and mobile stack.

- [x] **Step 5: Verify**

  Assert at all three viewports:

  ```js
  document.documentElement.scrollWidth <= document.documentElement.clientWidth
  document.querySelector('#ia-table-host').scrollWidth >= document.querySelector('#ia-table-host').clientWidth
  ```

  Expected: IA remains horizontally usable; overview/CR do not create unexplained panel height.

---

### Task 6: Cross-screen regression and documentation

**Files:**
- Modify: `code-knowledge-map.md` under the layout/refactor history section
- Test: all screens and server health

**Interfaces:**
- Consumes: final CSS contracts from Tasks 1–5.
- Produces: verified layout behavior and a durable knowledge-map note.

- [x] **Step 1: Run full static verification**

  ```bash
  for f in shared/*.js screens/*/*.js; do node --check "$f"; done
  python3 -m py_compile server.py
  curl -sS http://127.0.0.1:8770/api/health
  ```

- [x] **Step 2: Run browser smoke matrix**

  Navigate through `overview → flow → usecase → prototype → ia → business-rules → cr` at 1440×900, 1280×800, and 390×844. Record for each screen:

  - no document-level horizontal overflow;
  - intended panel has the only vertical scroll;
  - text does not overlap or clip;
  - navigation still switches views;
  - Business Rules edit Cancel/Save still work;
  - IA drawer/table and embedded Flow/Prototype remain interactive.

- [x] **Step 3: Update the knowledge map**

  Add one dated entry describing the shared text scale and per-screen scroll ownership. Do not rewrite historical entries.

- [x] **Step 4: Final review against audit**

  Re-read `docs/ui-layout-audit-2026-12-02.md`. Mark each P1/P2 finding as resolved, intentionally retained, or requiring a new product decision. Do not claim completion while an unclassified P1 remains.

