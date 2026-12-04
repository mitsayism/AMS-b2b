# Linked Markdown Import Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Import IA, Use Case and Business Rule Markdown together with their progress, folders, metadata and cross-artifact links without leaving Business Hub in a partially updated state.

**Architecture:** Parsers produce normalized records with explicit link fields. A pure synchronization module converts imported records plus the current state snapshot into a multi-state update. `hubStore.saveBatch()` persists the update through one SQLite transaction; UI preview remains the confirmation gate.

**Tech Stack:** Vanilla JavaScript, Python `http.server`, SQLite, Node smoke tests.

**Spec:** User-approved design in the 2026-12-04 conversation.

## Global Constraints

- Missing artifacts create warnings, not silent fabricated records.
- Omitted records never mean delete.
- IA progress remains keyed by stable `Function ID`.
- One Markdown file contains one artifact type.
- Cross-state writes are atomic on the local server.
- Existing runtime fields and legacy records remain readable.

### Task 1: Extended parsers and normalized schemas

**Files:** `shared/markdown-import.js`, `tests/markdown-import-smoke.js`

- [x] Add failing tests for IA progress/link columns, UC folder/link fields and BR metadata/link fields.
- [x] Extend parsers while keeping legacy minimal files valid.
- [x] Verify normalized IDs, multiline `<br>` handling and duplicate validation.

### Task 2: Cross-artifact synchronization

**Files:** `shared/markdown-import-sync.js`, `tests/markdown-import-sync-smoke.js`

- [x] Add failing tests for UC → folder/IA/Flow/BR synchronization.
- [x] Add failing tests for BR → UC/IA/Flow synchronization.
- [x] Add failing tests for IA → progress/UC/BR/Flow synchronization.
- [x] Implement deterministic state updates without deleting unmentioned artifacts.

### Task 3: Atomic batch persistence

**Files:** `server.py`, `shared/state.js`, `shared/supabase.js`, `tests/state-batch-smoke.py`

- [x] Add a failing API test proving invalid batch input changes no state.
- [x] Add `/api/state/batch` using one SQLite transaction and existing audit generation.
- [x] Add `hubStore.saveBatch`; local server saves atomically. Supabase fallback remains sequential and is documented as non-atomic.

### Task 4: Connect preview and screen APIs

**Files:** `shared/markdown-import-ui.js`, `screens/ia/editor.js`, `screens/usecase/features.js`, `screens/business-rules.js`, `index.html`

- [x] Load the synchronization module.
- [x] Preview direct record changes and cross-link warnings.
- [x] Commit through `saveBatch` and refresh in-memory screen state.
- [x] Preserve IA progress and existing UI configuration.

### Task 5: Documentation and skills

**Files:** `docs/markdown-import-guide.md`, both Business Hub writing skills and references.

- [x] Replace the short formats with the complete canonical formats.
- [x] Document which fields are runtime data, cross-links, progress and system-managed metadata.
- [x] Validate both skills.

### Task 6: Verification

- [x] Run parser, synchronization, progress and batch tests.
- [x] Run JavaScript syntax checks and Python compilation.
- [x] Verify all three import controls render in Chrome without committing data.
- [x] Verify parser/preview checks are read-only; no imported state was committed during verification.
