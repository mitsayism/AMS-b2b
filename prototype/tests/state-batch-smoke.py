#!/usr/bin/env python3
import json
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import server

with tempfile.TemporaryDirectory() as tmp:
    server.DB = Path(tmp) / "hub.sqlite3"
    with server.connect() as db:
        db.execute("INSERT INTO state(key,body) VALUES (?,?)", ("ia", json.dumps([{"functionId": "IA-OLD"}])))

    server.save_state_batch({"ia": [{"functionId": "IA-NEW"}], "progress": {"IA-NEW": {"fe": 10}}}, "CR-01")
    with server.connect() as db:
        assert json.loads(db.execute("SELECT body FROM state WHERE key='ia'").fetchone()[0])[0]["functionId"] == "IA-NEW"
        assert json.loads(db.execute("SELECT body FROM state WHERE key='progress'").fetchone()[0])["IA-NEW"]["fe"] == 10

    try:
        server.save_state_batch({"ia": [{"functionId": "IA-BAD"}], "not-allowed": {}}, "")
    except ValueError:
        pass
    else:
        raise AssertionError("invalid batch key must fail")
    with server.connect() as db:
        assert json.loads(db.execute("SELECT body FROM state WHERE key='ia'").fetchone()[0])[0]["functionId"] == "IA-NEW"

print("state batch smoke passed")
