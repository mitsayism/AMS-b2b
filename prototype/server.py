#!/usr/bin/env python3
"""Business Hub local server and durable SQLite storage."""
import argparse
import json
import sqlite3
import threading
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

ROOT = Path(__file__).resolve().parent
DB = ROOT / 'data' / 'business-hub.sqlite3'
LOCK = threading.RLock()
ALLOWED = {
    'usecases',
    'folders',
    'ia',
    'ia-col-widths',
    'ia-excel-col-widths',
    'ia-excel-row-heights',
    'hub-ia-columns',
    'progress',
    'business-comments',
    'business-comments-migration',
    'flow-links',
    'business-rules',
    'usecase-links',
}


def now_str():
    return datetime.now().strftime('%Y-%m-%d %H:%M:%S')


def connect():
    DB.parent.mkdir(exist_ok=True)
    db = sqlite3.connect(DB, timeout=10)
    db.row_factory = sqlite3.Row
    db.execute('CREATE TABLE IF NOT EXISTS comments (id TEXT PRIMARY KEY, body TEXT NOT NULL)')
    db.execute('CREATE TABLE IF NOT EXISTS state (key TEXT PRIMARY KEY, body TEXT NOT NULL)')
    db.execute(
        '''CREATE TABLE IF NOT EXISTS change_requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            code TEXT UNIQUE NOT NULL,
            title TEXT NOT NULL,
            description TEXT DEFAULT '',
            reason TEXT DEFAULT '',
            source TEXT DEFAULT '',
            status TEXT NOT NULL DEFAULT 'Mở',
            created_at TEXT NOT NULL,
            completed_at TEXT DEFAULT ''
        )'''
    )
    db.execute(
        '''CREATE TABLE IF NOT EXISTS cr_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            cr_id INTEGER NOT NULL,
            artefact_type TEXT NOT NULL,
            artefact_id TEXT NOT NULL,
            note TEXT DEFAULT '',
            updated INTEGER NOT NULL DEFAULT 0
        )'''
    )
    db.execute(
        '''CREATE TABLE IF NOT EXISTS audit_log (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            created_at TEXT NOT NULL,
            artefact_type TEXT NOT NULL,
            artefact_id TEXT NOT NULL,
            action TEXT NOT NULL,
            field TEXT DEFAULT '',
            before_val TEXT DEFAULT '',
            after_val TEXT DEFAULT '',
            cr_code TEXT DEFAULT ''
        )'''
    )
    db.execute(
        '''CREATE TABLE IF NOT EXISTS versions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            artefact_type TEXT NOT NULL,
            artefact_id TEXT NOT NULL,
            version TEXT NOT NULL,
            created_at TEXT NOT NULL,
            cr_code TEXT DEFAULT '',
            note TEXT DEFAULT '',
            snapshot TEXT NOT NULL DEFAULT '{}'
        )'''
    )
    return db


def validate_comment(c):
    return (
        isinstance(c, dict)
        and isinstance(c.get('id'), str)
        and 0 < len(c['id']) <= 128
        and isinstance(c.get('text'), str)
        and len(c['text']) <= 50000
        and isinstance(c.get('title'), str)
        and len(c['title']) <= 1000
    )


def _short(val, limit=240):
    if val is None:
        return ''
    if isinstance(val, (dict, list)):
        s = json.dumps(val, ensure_ascii=False)
    else:
        s = str(val)
    return s if len(s) <= limit else s[: limit - 1] + '…'


def _parse_uc_fields(body):
    out = {}
    current = None
    for line in (body or '').split('\n'):
        if line.startswith('- **') and ':**' in line:
            end = line.index(':**')
            current = line[4:end]
            out[current] = line[end + 3 :].strip()
        elif current and line.strip():
            out[current] = (out[current] + '\n' + line.strip()).strip()
    return out


def compute_audit_entries(key, old_val, new_val):
    entries = []
    if key == 'folders' or key == 'business-comments-migration':
        return entries

    if key == 'usecases' and isinstance(new_val, dict):
        old_map = old_val if isinstance(old_val, dict) else {}
        for uc_id in sorted(set(old_map.keys()) | set(new_val.keys())):
            o = old_map.get(uc_id)
            n = new_val.get(uc_id)
            if o is None and n is not None:
                entries.append(('Use case', uc_id, 'Tạo', 'title', '', _short(n.get('title'))))
            elif o is not None and n is None:
                entries.append(('Use case', uc_id, 'Xóa', 'title', _short(o.get('title')), ''))
            elif o != n:
                if o.get('title') != n.get('title'):
                    entries.append(('Use case', uc_id, 'Sửa', 'title', _short(o.get('title')), _short(n.get('title'))))
                if o.get('businessRuleIds') != n.get('businessRuleIds'):
                    entries.append(('Use case', uc_id, 'Sửa', 'businessRuleIds', _short(o.get('businessRuleIds') or []), _short(n.get('businessRuleIds') or [])))
                of = _parse_uc_fields(o.get('body'))
                nf = _parse_uc_fields(n.get('body'))
                for f in sorted(set(of.keys()) | set(nf.keys())):
                    if of.get(f, '') != nf.get(f, ''):
                        entries.append(('Use case', uc_id, 'Sửa', f, _short(of.get(f, '')), _short(nf.get(f, ''))))
                if not entries and o.get('body') != n.get('body'):
                    entries.append(('Use case', uc_id, 'Sửa', 'body', _short(o.get('body')), _short(n.get('body'))))

    elif key == 'business-rules' and isinstance(new_val, list):
        old_map = {r.get('id'): r for r in (old_val or []) if isinstance(r, dict) and r.get('id')}
        new_map = {r.get('id'): r for r in new_val if isinstance(r, dict) and r.get('id')}
        for rid in sorted(set(old_map.keys()) | set(new_map.keys())):
            o = old_map.get(rid)
            n = new_map.get(rid)
            if o is None:
                entries.append(('Rule', rid, 'Tạo', 'title', '', _short(n.get('title'))))
            elif n is None:
                entries.append(('Rule', rid, 'Xóa', 'title', _short(o.get('title')), ''))
            elif o != n:
                for f in ['title', 'description', 'status', 'type', 'owner', 'exceptions', 'relatedRuleIds', 'usages', 'examples']:
                    if o.get(f) != n.get(f):
                        entries.append(('Rule', rid, 'Sửa', f, _short(o.get(f)), _short(n.get(f))))

    elif key == 'ia' and isinstance(new_val, list):
        def row_key(r, idx):
            lv = [x for x in (r.get('levels') or []) if x]
            return ' › '.join(lv) if lv else f'IA-{idx + 1}'

        old_list = old_val if isinstance(old_val, list) else []
        if not old_list and new_val:
            entries.append(('IA', f'{len(new_val)} dòng', 'Tạo', 'danh mục IA', '', f'{len(new_val)} chức năng'))
        else:
            old_by_idx = {i: r for i, r in enumerate(old_list)}
            new_by_idx = {i: r for i, r in enumerate(new_val)}
            if len(old_list) != len(new_val):
                entries.append(('IA', 'Danh mục IA', 'Tạo' if len(new_val) > len(old_list) else 'Xóa', 'số dòng', str(len(old_list)), str(len(new_val))))
            for i in range(min(len(old_list), len(new_val))):
                o = old_by_idx[i]
                n = new_by_idx[i]
                if o != n:
                    label = row_key(n, i)
                    for f in ['levels', 'description', 'uc', 'screens', 'flows', 'status', 'note']:
                        if o.get(f) != n.get(f):
                            entries.append(('IA', label, 'Sửa', f, _short(o.get(f)), _short(n.get(f))))

    elif key == 'business-comments' and isinstance(new_val, list):
        def c_id(c, idx):
            return c.get('id') or c.get('sourceId') or c.get('title') or f'BC-{idx + 1}'

        old_map = {c_id(c, i): c for i, c in enumerate(old_val or []) if isinstance(c, dict)}
        new_map = {c_id(c, i): c for i, c in enumerate(new_val) if isinstance(c, dict)}
        for cid in sorted(set(old_map.keys()) | set(new_map.keys())):
            o = old_map.get(cid)
            n = new_map.get(cid)
            if o is None:
                entries.append(('Comment', cid, 'Tạo', 'title', '', _short(n.get('title'))))
            elif n is None:
                entries.append(('Comment', cid, 'Xóa', 'title', _short(o.get('title')), ''))
            elif o != n:
                for f in ['title', 'text', 'anchor']:
                    if o.get(f) != n.get(f):
                        entries.append(('Comment', cid, 'Sửa', f, _short(o.get(f)), _short(n.get(f))))

    elif key == 'flow-links' and isinstance(new_val, dict):
        old_map = old_val if isinstance(old_val, dict) else {}
        for nid in sorted(set(old_map.keys()) | set(new_val.keys())):
            o = old_map.get(nid)
            n = new_val.get(nid)
            if o != n:
                entries.append(('Flow node', nid, 'Sửa' if o else 'Tạo', 'links', _short(o), _short(n)))

    return entries


def save_state_batch(values, cr_code=''):
    """Persist related state keys in one SQLite transaction."""
    if not isinstance(values, dict) or not values:
        raise ValueError('Batch state phải là object không rỗng')
    invalid = set(values) - ALLOWED
    if invalid:
        raise ValueError(f'Key state không được phép: {sorted(invalid)}')
    with LOCK, connect() as db:
        for key, data in values.items():
            old_row = db.execute('SELECT body FROM state WHERE key=?', (key,)).fetchone()
            old_val = json.loads(old_row['body']) if old_row else None
            db.execute(
                'INSERT INTO state(key,body) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET body=excluded.body',
                (key, json.dumps(data, ensure_ascii=False)),
            )
            for atype, aid, act, fld, bef, aft in compute_audit_entries(key, old_val, data)[:40]:
                insert_audit(db, atype, aid, act, fld, bef, aft, cr_code)
    return True


def insert_audit(db, artefact_type, artefact_id, action, field='', before_val='', after_val='', cr_code=''):
    db.execute(
        '''INSERT INTO audit_log(created_at, artefact_type, artefact_id, action, field, before_val, after_val, cr_code)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)''',
        (now_str(), artefact_type, artefact_id, action, field, before_val, after_val, cr_code or ''),
    )


def fetch_cr_with_items(db, cr_id=None):
    if cr_id is not None:
        crs = db.execute('SELECT * FROM change_requests WHERE id=?', (cr_id,)).fetchall()
    else:
        crs = db.execute('SELECT * FROM change_requests ORDER BY id DESC').fetchall()
    items = db.execute('SELECT * FROM cr_items ORDER BY id ASC').fetchall()
    by_cr = {}
    for it in items:
        by_cr.setdefault(it['cr_id'], []).append(dict(it))
    out = []
    for row in crs:
        d = dict(row)
        d['items'] = by_cr.get(d['id'], [])
        out.append(d)
    return out


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, fmt, *args):
        pass

    def end_headers(self):
        # Local prototype files change frequently; never serve stale HTML/CSS/JS.
        path = urlparse(self.path).path.lower()
        if path.endswith(('.html', '.css', '.js', '.json')) or '/assets/' in path:
            self.send_header('Cache-Control', 'no-store, max-age=0')
            self.send_header('Pragma', 'no-cache')
        super().end_headers()

    def reply(self, status, data):
        payload = json.dumps(data, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def read_json(self):
        n = int(self.headers.get('Content-Length', '0'))
        if n <= 0 or n > 4_000_000:
            raise ValueError('Kích thước dữ liệu không hợp lệ')
        return json.loads(self.rfile.read(n))

    def allowed_origin(self):
        origin = self.headers.get('Origin')
        host = self.headers.get('Host', '')
        return host in {
            f'127.0.0.1:{self.server.server_port}',
            f'localhost:{self.server.server_port}',
        } and (
            not origin
            or origin
            in {
                f'http://127.0.0.1:{self.server.server_port}',
                f'http://localhost:{self.server.server_port}',
            }
        )

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        qs = parse_qs(parsed.query)
        if path == '/api/health':
            self.reply(200, {'ok': True, 'service': 'business-hub', 'port': self.server.server_port})
        elif path == '/api/comments':
            with LOCK, connect() as db:
                self.reply(200, [json.loads(x[0]) for x in db.execute('SELECT body FROM comments ORDER BY rowid')])
        elif path.startswith('/api/state/'):
            key = path.rsplit('/', 1)[-1]
            if key not in ALLOWED:
                return self.reply(404, {'error': 'Không tìm thấy'})
            with LOCK, connect() as db:
                row = db.execute('SELECT body FROM state WHERE key=?', (key,)).fetchone()
            self.reply(200, json.loads(row[0]) if row else None)
        elif path == '/api/cr':
            with LOCK, connect() as db:
                self.reply(200, fetch_cr_with_items(db))
        elif path == '/api/audit-log':
            limit = min(500, max(1, int(qs.get('limit', ['200'])[0])))
            cr_code = qs.get('cr_code', [''])[0].strip()
            atype = qs.get('artefact_type', [''])[0].strip()
            sql = 'SELECT * FROM audit_log WHERE 1=1'
            params = []
            if cr_code:
                sql += ' AND cr_code=?'
                params.append(cr_code)
            if atype:
                sql += ' AND artefact_type=?'
                params.append(atype)
            sql += ' ORDER BY id DESC LIMIT ?'
            params.append(limit)
            with LOCK, connect() as db:
                rows = [dict(r) for r in db.execute(sql, params).fetchall()]
            self.reply(200, rows)
        elif path == '/api/versions':
            atype = qs.get('artefact_type', [''])[0].strip()
            aid = qs.get('artefact_id', [''])[0].strip()
            cr_code = qs.get('cr_code', [''])[0].strip()
            sql = 'SELECT * FROM versions WHERE 1=1'
            params = []
            if atype:
                sql += ' AND artefact_type=?'
                params.append(atype)
            if aid:
                sql += ' AND artefact_id=?'
                params.append(aid)
            if cr_code:
                sql += ' AND cr_code=?'
                params.append(cr_code)
            sql += ' ORDER BY id DESC'
            with LOCK, connect() as db:
                rows = [dict(r) for r in db.execute(sql, params).fetchall()]
            self.reply(200, rows)
        elif path.startswith(('/data/', '/api/')) or path in ['/server.py', '/data']:
            self.reply(404, {'error': 'Không tìm thấy'})
        else:
            super().do_GET()

    def do_POST(self):
        if not self.allowed_origin():
            return self.reply(403, {'error': 'Nguồn không hợp lệ'})
        path = urlparse(self.path).path
        active_cr = (self.headers.get('X-Active-CR') or '').strip()
        try:
            data = self.read_json()
            if path == '/api/comments':
                if not validate_comment(data):
                    return self.reply(400, {'error': 'Ghi chú không hợp lệ'})
                with LOCK, connect() as db:
                    db.execute(
                        'INSERT INTO comments(id,body) VALUES (?,?) ON CONFLICT(id) DO UPDATE SET body=excluded.body',
                        (data['id'], json.dumps(data, ensure_ascii=False)),
                    )
                self.reply(200, {'ok': True})
            elif path == '/api/comments/import':
                if not isinstance(data, list) or len(data) > 10000 or not all(validate_comment(x) for x in data):
                    return self.reply(400, {'error': 'Danh sách ghi chú không hợp lệ'})
                with LOCK, connect() as db:
                    db.executemany(
                        'INSERT OR IGNORE INTO comments(id,body) VALUES (?,?)',
                        [(x['id'], json.dumps(x, ensure_ascii=False)) for x in data],
                    )
                self.reply(200, {'ok': True})
            elif path == '/api/state/batch':
                save_state_batch(data.get('states') if isinstance(data, dict) and 'states' in data else data, active_cr)
                self.reply(200, {'ok': True})
            elif path.startswith('/api/state/'):
                key = path.rsplit('/', 1)[-1]
                if key not in ALLOWED:
                    return self.reply(404, {'error': 'Không tìm thấy'})
                with LOCK, connect() as db:
                    old_row = db.execute('SELECT body FROM state WHERE key=?', (key,)).fetchone()
                    old_val = json.loads(old_row[0]) if old_row else None
                    db.execute(
                        'INSERT INTO state(key,body) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET body=excluded.body',
                        (key, json.dumps(data, ensure_ascii=False)),
                    )
                    for atype, aid, act, fld, bef, aft in compute_audit_entries(key, old_val, data)[:40]:
                        insert_audit(db, atype, aid, act, fld, bef, aft, active_cr)
                self.reply(200, {'ok': True})
            elif path == '/api/cr':
                title = (data.get('title') or '').strip()
                if not title:
                    return self.reply(400, {'error': 'Thiếu tiêu đề CR'})
                status = data.get('status') or 'Mở'
                if status not in {'Mở', 'Đã xong', 'Hủy'}:
                    status = 'Mở'
                created = data.get('created_at') or now_str()
                completed = now_str() if status == 'Đã xong' else ''
                with LOCK, connect() as db:
                    code = (data.get('code') or '').strip()
                    if not code:
                        row = db.execute('SELECT COALESCE(MAX(id), 0) + 1 AS next_id FROM change_requests').fetchone()
                        code = f"CR-{int(row['next_id']):03d}"
                    cur = db.execute(
                        '''INSERT INTO change_requests(code, title, description, reason, source, status, created_at, completed_at)
                           VALUES (?, ?, ?, ?, ?, ?, ?, ?)''',
                        (
                            code,
                            title,
                            data.get('description', ''),
                            data.get('reason', ''),
                            data.get('source', ''),
                            status,
                            created,
                            completed,
                        ),
                    )
                    cr_id = cur.lastrowid
                    for it in data.get('items') or []:
                        db.execute(
                            'INSERT INTO cr_items(cr_id, artefact_type, artefact_id, note, updated) VALUES (?, ?, ?, ?, ?)',
                            (
                                cr_id,
                                it.get('artefact_type', ''),
                                it.get('artefact_id', ''),
                                it.get('note', ''),
                                1 if it.get('updated') else 0,
                            ),
                        )
                    insert_audit(db, 'CR', code, 'Tạo', 'title', '', title, code)
                    res = fetch_cr_with_items(db, cr_id)[0]
                self.reply(200, res)
            elif path.startswith('/api/cr/') and path.count('/') == 3:
                cr_id = int(path.rsplit('/', 1)[-1])
                with LOCK, connect() as db:
                    existing = db.execute('SELECT * FROM change_requests WHERE id=?', (cr_id,)).fetchone()
                    if not existing:
                        return self.reply(404, {'error': 'Không tìm thấy CR'})
                    status = data.get('status', existing['status'])
                    if status not in {'Mở', 'Đã xong', 'Hủy'}:
                        status = existing['status']
                    completed = existing['completed_at']
                    if status == 'Đã xong' and existing['status'] != 'Đã xong':
                        completed = now_str()
                    elif status != 'Đã xong':
                        completed = ''
                    title = (data.get('title', existing['title']) or '').strip() or existing['title']
                    db.execute(
                        '''UPDATE change_requests
                           SET title=?, description=?, reason=?, source=?, status=?, completed_at=?
                           WHERE id=?''',
                        (
                            title,
                            data.get('description', existing['description']),
                            data.get('reason', existing['reason']),
                            data.get('source', existing['source']),
                            status,
                            completed,
                            cr_id,
                        ),
                    )
                    if 'items' in data and isinstance(data['items'], list):
                        db.execute('DELETE FROM cr_items WHERE cr_id=?', (cr_id,))
                        for it in data['items']:
                            db.execute(
                                'INSERT INTO cr_items(cr_id, artefact_type, artefact_id, note, updated) VALUES (?, ?, ?, ?, ?)',
                                (
                                    cr_id,
                                    it.get('artefact_type', ''),
                                    it.get('artefact_id', ''),
                                    it.get('note', ''),
                                    1 if it.get('updated') else 0,
                                ),
                            )
                    if existing['status'] != status:
                        insert_audit(db, 'CR', existing['code'], 'Sửa', 'status', existing['status'], status, existing['code'])
                    elif existing['title'] != title:
                        insert_audit(db, 'CR', existing['code'], 'Sửa', 'title', existing['title'], title, existing['code'])
                    res = fetch_cr_with_items(db, cr_id)[0]
                self.reply(200, res)
            elif path == '/api/audit-log':
                with LOCK, connect() as db:
                    insert_audit(
                        db,
                        data.get('artefact_type', ''),
                        data.get('artefact_id', ''),
                        data.get('action', 'Sửa'),
                        data.get('field', ''),
                        _short(data.get('before_val', '')),
                        _short(data.get('after_val', '')),
                        data.get('cr_code') or active_cr,
                    )
                self.reply(200, {'ok': True})
            elif path == '/api/versions':
                atype = (data.get('artefact_type') or '').strip()
                aid = (data.get('artefact_id') or '').strip()
                if not atype or not aid:
                    return self.reply(400, {'error': 'Thiếu thông tin artefact'})
                with LOCK, connect() as db:
                    ver = (data.get('version') or '').strip()
                    if not ver:
                        cnt = db.execute(
                            'SELECT COUNT(*) AS c FROM versions WHERE artefact_type=? AND artefact_id=?',
                            (atype, aid),
                        ).fetchone()['c']
                        ver = f'v{cnt + 1}'
                    snap = data.get('snapshot', {})
                    snap_str = snap if isinstance(snap, str) else json.dumps(snap, ensure_ascii=False)
                    cur = db.execute(
                        '''INSERT INTO versions(artefact_type, artefact_id, version, created_at, cr_code, note, snapshot)
                           VALUES (?, ?, ?, ?, ?, ?, ?)''',
                        (atype, aid, ver, now_str(), data.get('cr_code') or active_cr, data.get('note', ''), snap_str),
                    )
                    insert_audit(db, 'Phiên bản', f'{atype} {aid}', 'Tạo', 'version', '', f'{ver} ({data.get("note", "")})', data.get('cr_code') or active_cr)
                    row = dict(db.execute('SELECT * FROM versions WHERE id=?', (cur.lastrowid,)).fetchone())
                self.reply(200, row)
            else:
                return self.reply(404, {'error': 'Không tìm thấy'})
        except (ValueError, TypeError, json.JSONDecodeError):
            self.reply(400, {'error': 'Dữ liệu không hợp lệ'})
        except (sqlite3.Error, OSError):
            self.reply(500, {'error': 'Không thể lưu dữ liệu'})

    def do_DELETE(self):
        if not self.allowed_origin():
            return self.reply(403, {'error': 'Nguồn không hợp lệ'})
        path = urlparse(self.path).path
        if path.startswith('/api/comments/'):
            with LOCK, connect() as db:
                db.execute('DELETE FROM comments WHERE id=?', (path.rsplit('/', 1)[-1],))
            self.reply(200, {'ok': True})
        elif path.startswith('/api/cr/') and path.count('/') == 3:
            cr_id = int(path.rsplit('/', 1)[-1])
            with LOCK, connect() as db:
                row = db.execute('SELECT code, title FROM change_requests WHERE id=?', (cr_id,)).fetchone()
                if row:
                    db.execute('DELETE FROM cr_items WHERE cr_id=?', (cr_id,))
                    db.execute('DELETE FROM change_requests WHERE id=?', (cr_id,))
                    insert_audit(db, 'CR', row['code'], 'Xóa', 'title', row['title'], '', row['code'])
            self.reply(200, {'ok': True})
        else:
            self.reply(404, {'error': 'Không tìm thấy'})


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--port', type=int, default=8770)
    parser.add_argument('--import-comments', type=Path)
    args = parser.parse_args()
    if args.import_comments:
        comments = json.loads(args.import_comments.read_text())
        if not isinstance(comments, list) or not all(validate_comment(x) for x in comments):
            raise SystemExit('File ghi chú không hợp lệ')
        with connect() as db:
            db.executemany(
                'INSERT OR IGNORE INTO comments(id,body) VALUES (?,?)',
                [(x['id'], json.dumps(x, ensure_ascii=False)) for x in comments],
            )
        print(f'Đã nhập {len(comments)} ghi chú')
    else:
        print(f'Business Hub: http://127.0.0.1:{args.port}', flush=True)
        ThreadingHTTPServer(('127.0.0.1', args.port), Handler).serve_forever()
