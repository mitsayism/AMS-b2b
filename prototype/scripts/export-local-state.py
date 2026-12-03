#!/usr/bin/env python3
"""Export the local Business Hub SQLite data for managed-DB migration."""
import argparse
import json
import sqlite3
from pathlib import Path


def rows(db, table):
    cur = db.execute(f"SELECT * FROM {table}")
    names = [x[0] for x in cur.description]
    return [dict(zip(names, row)) for row in cur.fetchall()]


def parse_json(value, fallback=None):
    if value is None:
        return fallback
    try:
        return json.loads(value)
    except (TypeError, json.JSONDecodeError):
        return value


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--db', default='data/business-hub.sqlite3')
    parser.add_argument('--out', default='data/business-hub-migration-export.json')
    args = parser.parse_args()
    with sqlite3.connect(args.db) as db:
        state = [{'key': r['key'], 'body': parse_json(r['body'])} for r in rows(db, 'state')]
        comments = [{'id': r['id'], 'body': parse_json(r['body'])} for r in rows(db, 'comments')]
        payload = {
            'state': state,
            'comments': comments,
            'change_requests': rows(db, 'change_requests'),
            'cr_items': rows(db, 'cr_items'),
            'audit_log': rows(db, 'audit_log'),
            'versions': rows(db, 'versions'),
        }
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({k: len(v) for k, v in payload.items()}, ensure_ascii=False))


if __name__ == '__main__':
    main()
