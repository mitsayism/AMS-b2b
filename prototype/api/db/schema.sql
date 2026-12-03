-- Business Hub production schema. PostgreSQL.
CREATE TABLE IF NOT EXISTS hub_state (
  key TEXT PRIMARY KEY,
  body JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_by TEXT
);

CREATE TABLE IF NOT EXISTS design_comments (
  id TEXT PRIMARY KEY,
  body JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_by TEXT,
  updated_by TEXT
);

CREATE TABLE IF NOT EXISTS change_requests (
  id BIGSERIAL PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  reason TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Mở' CHECK (status IN ('Mở', 'Đã xong', 'Hủy')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  completed_at TIMESTAMPTZ,
  created_by TEXT,
  updated_by TEXT
);

CREATE TABLE IF NOT EXISTS change_request_items (
  id BIGSERIAL PRIMARY KEY,
  cr_id BIGINT NOT NULL REFERENCES change_requests(id) ON DELETE CASCADE,
  artefact_type TEXT NOT NULL,
  artefact_id TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  updated BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS audit_log (
  id BIGSERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  actor_id TEXT,
  artefact_type TEXT NOT NULL,
  artefact_id TEXT NOT NULL,
  action TEXT NOT NULL,
  field TEXT NOT NULL DEFAULT '',
  before_value JSONB,
  after_value JSONB,
  cr_code TEXT NOT NULL DEFAULT '',
  request_id TEXT
);

CREATE INDEX IF NOT EXISTS audit_log_created_idx ON audit_log (created_at DESC);
CREATE INDEX IF NOT EXISTS audit_log_artefact_idx ON audit_log (artefact_type, artefact_id);

CREATE TABLE IF NOT EXISTS artefact_versions (
  id BIGSERIAL PRIMARY KEY,
  artefact_type TEXT NOT NULL,
  artefact_id TEXT NOT NULL,
  version TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_by TEXT,
  cr_code TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  UNIQUE (artefact_type, artefact_id, version)
);

CREATE INDEX IF NOT EXISTS artefact_versions_idx ON artefact_versions (artefact_type, artefact_id, created_at DESC);
