# Business Hub Production Deployment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deploy Business Hub on Vercel with durable API and database persistence, replacing the local Python/SQLite server without breaking the current UI.

**Architecture:** Keep the current static frontend and API paths. Replace `server.py` with Vercel Functions or a separate backend, and replace local SQLite with managed Postgres. Preserve `/api/state/*`, comments, CR, audit log and version endpoints so screen code changes stay small.

**Tech Stack:** Vercel static hosting, Vercel Functions with Node.js or Python, managed Postgres (recommended: Supabase or Neon), browser `localStorage`/IndexedDB only for drafts and layout preferences.

**Spec:** `docs/vercel-deployment-audit-2026-12-03.md`

## Global Constraints

- Never use Vercel function filesystem as durable storage.
- Keep business-rule and use-case content server-backed; browser storage is fallback/draft only.
- Preserve existing API key names and response shapes during migration.
- Keep Flow and Prototype assets as same-origin static files.
- Validate every write at the API boundary.
- Add authentication before exposing write endpoints publicly.

---

### Task 1: Freeze the current API contract

**Files:**
- Read: `server.py`
- Create: `docs/api-contract.md`
- Test: `tests/api-contract-fixtures.json`

- [ ] Record request/response shapes for `/api/state/*`, `/api/comments`, `/api/cr`, `/api/audit-log`, `/api/versions`.
- [ ] Record allowed state keys from `server.py:ALLOWED`.
- [ ] Capture current seed snapshots for `business-rules`, `usecases`, `ia`, `flow-links`, comments and CR data.
- [ ] Define error responses for 400, 401, 403, 404 and 500.
- [ ] Treat this contract as the compatibility gate for all later tasks.

### Task 2: Create the managed database schema

**Files:**
- Create: `api/db/schema.sql`
- Create: `api/db/migrations/001_initial.sql`
- Create: `api/db/client.js`
- Test: `tests/db-schema.test.js`

- [ ] Create tables for `state`, `comments`, `change_requests`, `cr_items`, `audit_log`, and `versions`.
- [ ] Use unique keys for state names and comment IDs.
- [ ] Add timestamps and indexes for audit/version queries.
- [ ] Store JSON payloads as Postgres `jsonb`.
- [ ] Keep audit rows append-only from the application layer.
- [ ] Add a migration command that can run once against the managed database.

### Task 3: Migrate local SQLite data

**Files:**
- Create: `scripts/export-local-state.mjs`
- Create: `scripts/import-managed-state.mjs`
- Read: `data/business-hub.sqlite3`
- Test: `tests/migration-roundtrip.test.js`

- [ ] Export all state keys, comments, CRs, CR items, audit rows and versions from SQLite.
- [ ] Import the export into the managed database with conflict-safe upserts.
- [ ] Verify counts and representative payload hashes before and after migration.
- [ ] Keep the SQLite file as a local backup; never use it as the production source.

### Task 4: Implement compatible API routes

**Files:**
- Create: `api/state/[key].js`
- Create: `api/comments/index.js`
- Create: `api/comments/[id].js`
- Create: `api/cr/index.js`
- Create: `api/cr/[id].js`
- Create: `api/audit-log.js`
- Create: `api/versions.js`
- Create: `api/_lib/validation.js`
- Create: `api/_lib/auth.js`
- Test: `tests/api-routes.test.js`

- [ ] Match the contract from Task 1 exactly.
- [ ] Restrict state keys to the existing allow-list.
- [ ] Validate comment payloads, CR status, version payloads and state JSON size.
- [ ] Preserve audit generation on state/CR/version writes.
- [ ] Return explicit JSON errors; never leak database errors.
- [ ] Add request IDs and structured server logs.

### Task 5: Add authentication and authorization

**Files:**
- Create: `api/auth/session.js`
- Modify: `api/_lib/auth.js`
- Modify: `shared/state.js`
- Modify: `shared/design-comments.js`
- Test: `tests/auth-api.test.js`

- [ ] Require an authenticated session for all writes.
- [ ] Restrict reads by project/workspace ownership when multi-user data is enabled.
- [ ] Keep the confirmed product login policy: email + password, no SSO.
- [ ] Store only password hashes through the chosen auth provider; never in Business Hub state JSON.
- [ ] Add CSRF/origin protection for cookie-based sessions.
- [ ] Replace local-only `X-Active-CR` trust with a server-validated session value.

### Task 6: Point the frontend to the production API

**Files:**
- Modify: `shared/state.js`
- Modify: `shared/design-comments.js`
- Modify: `screens/cr.js`
- Modify: `screens/usecase/features.js`
- Modify: `screens/ia/editor.js`
- Modify: `screens/business-rules.js`
- Test: `tests/production-api-smoke.js`

- [ ] Add `VITE_API_BASE_URL` or equivalent runtime configuration only if the backend is separate; keep same-origin paths for Vercel Functions.
- [ ] Keep localStorage fallback for drafts and offline viewing, never as a silent replacement for failed production writes.
- [ ] Show a clear offline/save error state instead of claiming success.
- [ ] Add request timeout and retry only for idempotent GETs.
- [ ] Keep catalog seed files as first-load fallback, not the authoritative production source.

### Task 7: Deploy static assets and iframe paths

**Files:**
- Create: `vercel.json`
- Modify: `index.html`
- Read: `prototype-source/swimlane-editor/index.html`
- Read: `smt-ratio-prototype/smt-ratio-prototype.html`
- Test: `tests/vercel-assets-smoke.js`

- [ ] Deploy the whole `business-hub-mockup` directory, including `prototype-source`, `smt-ratio-prototype`, `flow-source.json`, `ia-data.js`, and `business-rules-data.js`.
- [ ] Add SPA/static cache headers without caching API responses.
- [ ] Keep iframe URLs same-origin and verify every referenced asset returns 200.
- [ ] Add `vercel.json` rewrites only for API functions and static entry routing.

### Task 8: Verify feature behavior on a preview deployment

**Files:**
- Create: `tests/vercel-e2e.spec.js`
- Modify: `README.md`

- [ ] Verify BR count and UC count load from the managed database.
- [ ] Edit and reload IA; confirm persistence.
- [ ] Edit and reload a Business Rule; confirm persistence.
- [ ] Add, edit, resolve and delete a design comment.
- [ ] Create/update/delete a CR; verify audit and version rows.
- [ ] Open Flow and Prototype iframes and verify no 404 assets.
- [ ] Export IA Excel and import a changed CSV.
- [ ] Test two browser sessions to confirm shared state.
- [ ] Test an API failure and confirm the UI reports save failure without data loss.

### Task 9: Production cutover

**Files:**
- Modify: `README.md`
- Create: `.env.example`

- [ ] Configure database URL, auth secrets, allowed origins and API environment variables in Vercel.
- [ ] Run schema migration and data import once.
- [ ] Enable preview smoke tests as the deployment gate.
- [ ] Point the production domain to Business Hub only after all write tests pass.
- [ ] Keep the old prototype URL available as rollback for one release cycle.

## Recommended order

Tasks 1–3 first. Tasks 4–6 form the backend migration. Tasks 7–8 validate deployment. Task 9 is the final cutover.

## Decision

Recommended path: Vercel Functions + Supabase/Neon Postgres. Keep the current frontend API paths. Do not expose the current SQLite file or `server.py` as the production backend.
