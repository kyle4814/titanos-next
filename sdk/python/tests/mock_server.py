"""A mock TITANOS API server driven by the pinned OpenAPI file. Records calls, answers with schema-derived examples or scripted responses."""
import json
import re
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qsl, unquote, urlparse

SPEC = json.loads((Path(__file__).resolve().parents[2] / "spec" / "titanos.v1.json").read_text())
KEY = "tk_" + "ab" * 24


def _resolve(s):
    if isinstance(s, dict) and "$ref" in s:
        return SPEC["components"]["schemas"][s["$ref"].split("/")[-1]]
    return s


def example(s, depth=0):
    s = _resolve(s)
    if not isinstance(s, dict) or depth > 6:
        return None
    if "const" in s:
        return s["const"]
    if "enum" in s:
        return s["enum"][0]
    t = s.get("type")
    if isinstance(t, list):
        t = next((x for x in t if x != "null"), "null")
    if t == "string":
        return "example"
    if t in ("integer", "number"):
        return 1
    if t == "boolean":
        return True
    if t == "array":
        return [example(s["items"], depth + 1)] if "items" in s else []
    if t == "object" or "properties" in s:
        return {k: (None if k == "next_cursor" else example(v, depth + 1)) for k, v in s.get("properties", {}).items()}
    return None


def problem(status, code, headers=None, **extra):
    body = {"type": "about:blank", "title": code, "status": status, "code": code, "detail": "mock " + code, "request_id": "req_script"}
    body.update(extra)
    return {"status": status, "body": body, "headers": headers or {}}


def _routes():
    out = []
    for path, item in SPEC["paths"].items():
        for method, op in item.items():
            names = []

            def sub(m):
                names.append(m.group(1))
                return "([^/]+)"

            rx = re.compile("^" + re.sub(r"\{(\w+)\}", sub, re.escape(path).replace(r"\{", "{").replace(r"\}", "}")) + "$")
            out.append((method.upper(), rx, names, op))
    return out


class Mock:
    def __init__(self):
        self.routes = _routes()
        self.calls = []
        self.queues = {}
        mock = self

        class H(BaseHTTPRequestHandler):
            def log_message(self, *a):
                pass

            def _send(self, status, body, headers=None):
                is_text = isinstance(body, str)
                raw = (body if is_text else json.dumps(body)).encode()
                self.send_response(status)
                self.send_header("content-type", "text/markdown" if is_text else ("application/problem+json" if status >= 400 else "application/json"))
                self.send_header("x-request-id", "req_mock")
                for k, v in (headers or {}).items():
                    self.send_header(k, v)
                self.send_header("content-length", str(len(raw)))
                self.end_headers()
                self.wfile.write(raw)

            def _handle(self):
                u = urlparse(self.path)
                rel = re.sub(r"^/v1", "", u.path)
                length = int(self.headers.get("content-length") or 0)
                raw = self.rfile.read(length).decode() if length else ""
                hit = next(((m, rx, names, op) for (m, rx, names, op) in mock.routes if m == self.command and rx.match(rel)), None)
                if not hit:
                    return self._send(404, {"type": "about:blank", "title": "Not Found", "status": 404, "code": "not_found", "detail": "no such route", "request_id": "req_mock"})
                m, rx, names, op = hit
                g = rx.match(rel).groups()
                call = {"operationId": op["operationId"], "method": self.command, "path": u.path, "pathParams": {n: unquote(v) for n, v in zip(names, g)}, "query": dict(parse_qsl(u.query)), "headers": {k.lower(): v for k, v in self.headers.items()}, "body": json.loads(raw) if raw else None}
                mock.calls.append(call)
                needs_auth = not (isinstance(op.get("security"), list) and op["security"] == [])
                if needs_auth and not re.match(r"^Bearer tk_[0-9a-f]{48}$", self.headers.get("authorization", "")):
                    return self._send(401, {"type": "about:blank", "title": "Unauthenticated", "status": 401, "code": "unauthenticated", "detail": "bad key", "request_id": "req_mock"})
                q = mock.queues.get(op["operationId"])
                if q:
                    s = q.pop(0)
                    return self._send(s["status"], s["body"], s.get("headers"))
                ok = next(c for c in op["responses"] if c.startswith("2"))
                content = op["responses"][ok].get("content", {})
                if call["query"].get("format") == "md" and "text/markdown" in content:
                    return self._send(200, "# Report\n")
                j = content.get("application/json")
                self._send(int(ok), example(j["schema"]) if j else {})

            do_GET = do_POST = do_PUT = do_PATCH = do_DELETE = _handle

        self.server = ThreadingHTTPServer(("127.0.0.1", 0), H)
        self.url = "http://127.0.0.1:%d/v1" % self.server.server_address[1]
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()

    def script(self, operation_id, responses):
        self.queues[operation_id] = list(responses)

    def reset(self):
        self.calls.clear()
        self.queues.clear()

    def close(self):
        self.server.shutdown()
        self.server.server_close()
