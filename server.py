#!/usr/bin/env python3
"""Static file server + live presence (online / listening)."""

from __future__ import annotations

import json
import threading
import time
import uuid
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
HOST = "0.0.0.0"
PORT = 5174
TTL_SECONDS = 18

_lock = threading.Lock()
# visitor_id -> { "listening": bool, "seen": float }
_presence: dict[str, dict] = {}


def _prune(now: float | None = None) -> None:
    now = time.time() if now is None else now
    stale = [vid for vid, row in _presence.items() if now - row["seen"] > TTL_SECONDS]
    for vid in stale:
        del _presence[vid]


def _stats() -> dict:
    now = time.time()
    _prune(now)
    online = len(_presence)
    listening = sum(1 for row in _presence.values() if row.get("listening"))
    return {"online": online, "listening": listening}


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".webmanifest": "application/manifest+json",
        ".js": "text/javascript; charset=utf-8",
        ".mjs": "text/javascript; charset=utf-8",
        ".webp": "image/webp",
        ".svg": "image/svg+xml",
        ".json": "application/json",
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, fmt: str, *args) -> None:
        if self.path.startswith("/api/"):
            return
        super().log_message(fmt, *args)

    def _send_json(self, code: int, payload: dict) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self) -> None:
        path = urlparse(self.path).path
        if path.startswith("/api/"):
            self.send_response(204)
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
            self.end_headers()
            return
        self.send_error(404)

    def do_GET(self) -> None:
        path = urlparse(self.path).path
        if path == "/api/stats":
            with _lock:
                self._send_json(200, _stats())
            return
        super().do_GET()

    def do_POST(self) -> None:
        path = urlparse(self.path).path
        if path != "/api/presence":
            self.send_error(404)
            return

        length = int(self.headers.get("Content-Length") or 0)
        raw = self.rfile.read(length) if length else b"{}"
        try:
            data = json.loads(raw.decode("utf-8") or "{}")
        except json.JSONDecodeError:
            self._send_json(400, {"error": "invalid json"})
            return

        visitor_id = str(data.get("id") or "").strip() or str(uuid.uuid4())
        listening = bool(data.get("listening"))
        leave = bool(data.get("leave"))

        with _lock:
            if leave and visitor_id in _presence:
                del _presence[visitor_id]
            elif not leave:
                _presence[visitor_id] = {
                    "listening": listening,
                    "seen": time.time(),
                }
            stats = _stats()

        self._send_json(200, {"id": visitor_id, **stats})


def main() -> None:
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    print(f"Serving + presence at http://localhost:{PORT}")
    print("Open that URL — Online / Listening update live.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
