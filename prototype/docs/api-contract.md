# Business Hub API Contract

Base URL: same origin in production. Local: `http://127.0.0.1:8770`.

All responses use `application/json`. API writes require an authenticated session in production. The current local server has no authentication and is migration-only.

## State

### `GET /api/state/:key`

Allowed keys:

`usecases`, `folders`, `ia`, `ia-col-widths`, `ia-excel-col-widths`, `ia-excel-row-heights`, `hub-ia-columns`, `progress`, `business-comments`, `business-comments-migration`, `flow-links`, `business-rules`.

Response: stored JSON value, or `null` when the key has no row.

### `POST /api/state/:key`

Body: any JSON value accepted for the key. Server validates key and JSON size.

Response: `{ "ok": true }`.

Side effects: append audit rows for changed state items. Optional `X-Active-CR` associates the change with a CR.

## Design comments

### `GET /api/comments`

Response: array of comment objects.

### `POST /api/comments`

Body: one validated comment object containing a stable `id` and anchor/content fields.

Response: `{ "ok": true }`.

### `POST /api/comments/import`

Body: array of validated comment objects, maximum 10,000.

Response: `{ "ok": true }`.

### `DELETE /api/comments/:id`

Response: `{ "ok": true }`.

## Change requests

### `GET /api/cr`

Response: array of CR objects with nested `items`.

### `POST /api/cr`

Body: `title`, optional `description`, `reason`, `source`, `status`, `created_at`, `code`, and `items`.

Response: created CR object.

### `POST /api/cr/:id`

Body: partial CR update and optional item updates.

Response: updated CR object.

### `DELETE /api/cr/:id`

Response: `{ "ok": true }`.

## Audit and versions

### `GET /api/audit-log?limit=200&cr_code=&artefact_type=`

Response: newest-first audit rows with actor/time, artefact, action, field, before/after values and CR code.

### `GET /api/versions?artefact_type=&artefact_id=&cr_code=`

Response: newest-first version rows.

### `POST /api/versions`

Body: `artefact_type`, `artefact_id`, optional `version`, `cr_code`, `note`, and `snapshot`.

Response: created version row.

## Errors

```json
{ "error": "Human-readable Vietnamese message", "request_id": "req_..." }
```

- `400`: invalid JSON or validation failure.
- `401`: missing/expired session.
- `403`: session lacks permission or origin/CSRF check failed.
- `404`: unknown route, state key, or record.
- `409`: optimistic concurrency/version conflict.
- `413`: payload exceeds configured limit.
- `500`: generic persistence failure; database details stay server-side.
