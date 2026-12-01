import json
import os
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))

from mock_server import KEY, SPEC, Mock, example, problem  # noqa: E402
from titanos import OPERATIONS, TitanosClient, TitanosError, TitanosNetworkError  # noqa: E402
from titanos._generated import GeneratedClient  # noqa: E402


def snake(s):
    import re
    return re.sub(r"([a-z0-9])([A-Z])", r"\1_\2", s).lower()


class ClientTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.mock = Mock()

    @classmethod
    def tearDownClass(cls):
        cls.mock.close()

    def setUp(self):
        self.mock.reset()
        self.waits = []
        self.c = TitanosClient(api_key=KEY, base_url=self.mock.url, sleep=self.waits.append)

    def test_every_operation_has_a_method_and_lands_on_the_right_route(self):
        n = 0
        for path, item in SPEC["paths"].items():
            for method, op in item.items():
                n += 1
                oid = op["operationId"]
                self.assertIn(oid, OPERATIONS)
                fn = getattr(self.c, snake(oid))
                path_params = [p for p in op.get("parameters", []) if p["in"] == "path"]
                args = ["SPF" if p["name"] == "check" else "p_" + p["name"] for p in path_params]
                kwargs = {}
                if op.get("requestBody"):
                    body = example(op["requestBody"]["content"]["application/json"]["schema"])
                    kwargs.update({k.replace("-", "_"): v for k, v in body.items()})
                self.mock.reset()
                fn(*args, **kwargs)
                self.assertEqual(len(self.mock.calls), 1, oid)
                call = self.mock.calls[0]
                self.assertEqual(call["operationId"], oid)
                self.assertEqual(call["method"], method.upper())
                for p, a in zip(path_params, args):
                    self.assertEqual(call["pathParams"][p["name"]], a)
                idem = any(p["in"] == "header" and p["name"] == "Idempotency-Key" for p in op.get("parameters", []))
                self.assertEqual(bool(call["headers"].get("idempotency-key")), idem, oid)
                if op.get("security") != []:
                    self.assertEqual(call["headers"]["authorization"], "Bearer " + KEY)
        self.assertGreaterEqual(n, 14)

    def test_query_body_escaping_and_text_response(self):
        self.c.list_domain_findings("dom 1/x", state="OPEN,REGRESSED", limit=5)
        self.assertEqual(self.mock.calls[0]["pathParams"]["id"], "dom 1/x")
        self.assertEqual(self.mock.calls[0]["query"], {"state": "OPEN,REGRESSED", "limit": "5"})
        self.c.add_domain("example.com.au")
        self.assertEqual(self.mock.calls[1]["body"], {"domain": "example.com.au"})
        self.assertIsInstance(self.c.get_report("d1", format_="md"), str)
        self.assertIsInstance(self.c.get_report("d1"), dict)

    def test_problem_json_becomes_titanos_error(self):
        self.mock.script("runScan", [problem(403, "insufficient_scope", needs="scans:run")])
        with self.assertRaises(TitanosError) as cm:
            self.c.run_scan("d1")
        e = cm.exception
        self.assertEqual((e.status, e.code, e.needs, e.request_id), (403, "insufficient_scope", "scans:run", "req_script"))
        self.assertEqual(len(self.mock.calls), 1)

    def test_key_never_leaks(self):
        c = TitanosClient(api_key="tk_secretvalue", base_url=self.mock.url)
        self.assertNotIn("tk_secretvalue", repr(c))
        with self.assertRaises(TitanosError) as cm:
            c.get_me()
        self.assertEqual(cm.exception.code, "unauthenticated")
        self.assertNotIn("tk_secretvalue", str(cm.exception))

    def test_missing_key_fails_before_any_request(self):
        saved = os.environ.pop("TITANOS_API_KEY", None)
        try:
            c = TitanosClient(base_url=self.mock.url)
            with self.assertRaises(ValueError):
                c.get_me()
            self.assertEqual(self.mock.calls, [])
            c.get_open_api()
            self.assertNotIn("authorization", self.mock.calls[0]["headers"])
        finally:
            if saved:
                os.environ["TITANOS_API_KEY"] = saved

    def test_retry_after_then_success_with_one_idempotency_key(self):
        self.mock.script("runScan", [problem(429, "rate_limited", headers={"retry-after": "3"}), problem(502, "dns_upstream")])
        self.c.run_scan("d1")
        self.assertEqual(len(self.mock.calls), 3)
        self.assertEqual(self.waits, [3.0, 1.0])
        keys = {x["headers"]["idempotency-key"] for x in self.mock.calls}
        self.assertEqual(len(keys), 1)

    def test_retries_stop_and_delay_is_capped(self):
        c = TitanosClient(api_key=KEY, base_url=self.mock.url, sleep=self.waits.append, max_retries=1, max_retry_delay=2)
        self.mock.script("listDomains", [problem(429, "rate_limited", headers={"retry-after": "600"})] * 2)
        with self.assertRaises(TitanosError) as cm:
            c.list_domains()
        self.assertEqual(cm.exception.retry_after, 600.0)
        self.assertEqual(len(self.mock.calls), 2)
        self.assertEqual(self.waits, [2])

    def test_caller_idempotency_key_is_sent(self):
        self.c.fix_finding("d1", "SPF", idempotency_key="my-key-1")
        self.assertEqual(self.mock.calls[0]["headers"]["idempotency-key"], "my-key-1")

    def test_network_failure_is_retried_then_raised(self):
        calls = []

        def boom(*a, **k):
            calls.append(1)
            raise ConnectionResetError("reset")

        c = TitanosClient(api_key=KEY, base_url="http://x.invalid/v1", transport=boom, sleep=self.waits.append)
        with self.assertRaises(TitanosNetworkError):
            c.get_me()
        self.assertEqual(len(calls), 3)
        self.assertEqual(len(self.waits), 2)

    def test_pagination_iterator(self):
        def d(i):
            return {"id": i, "domain": i + ".example", "verified": True, "verifiedAt": 1, "record": {"type": "TXT", "name": "n", "value": "v"}, "level": 1, "levelName": "L", "lastScanAt": 1, "openFindings": 0}

        self.mock.script("listDomains", [{"status": 200, "body": {"data": [d("a"), d("b")], "next_cursor": "c2"}}, {"status": 200, "body": {"data": [d("c")], "next_cursor": None}}])
        got = [x["id"] for x in self.c.iter_list_domains(limit=2)]
        self.assertEqual(got, ["a", "b", "c"])
        self.assertNotIn("cursor", self.mock.calls[0]["query"])
        self.assertEqual(self.mock.calls[1]["query"], {"limit": "2", "cursor": "c2"})

    def test_generated_file_has_every_operation(self):
        for item in SPEC["paths"].values():
            for op in item.values():
                self.assertTrue(hasattr(GeneratedClient, snake(op["operationId"])), op["operationId"])


if __name__ == "__main__":
    unittest.main()


class RedirectKeyLeakTest(unittest.TestCase):
    """rev-sec: urllib forwards Authorization across a redirect. The default transport must refuse to follow one."""

    def test_redirect_is_not_followed_and_key_is_not_forwarded(self):
        import http.server, threading
        seen = []

        class Other(http.server.BaseHTTPRequestHandler):
            def do_GET(self):
                seen.append(self.headers.get("authorization"))
                self.send_response(200); self.send_header("content-type", "application/json"); self.end_headers(); self.wfile.write(b"{}")
            def log_message(self, *a): pass

        other = http.server.HTTPServer(("127.0.0.1", 0), Other)
        threading.Thread(target=other.serve_forever, daemon=True).start()

        class Front(http.server.BaseHTTPRequestHandler):
            def do_GET(self):
                self.send_response(302); self.send_header("location", "http://localhost:%d/v1/me" % other.server_address[1]); self.end_headers()
            def log_message(self, *a): pass

        front = http.server.HTTPServer(("127.0.0.1", 0), Front)
        threading.Thread(target=front.serve_forever, daemon=True).start()
        try:
            from titanos import TitanosClient, TitanosError
            c = TitanosClient(api_key="tk_" + "ab" * 24, base_url="http://127.0.0.1:%d" % front.server_address[1], max_retries=0)
            with self.assertRaises(TitanosError):
                c.get_me()
            self.assertEqual(seen, [])
        finally:
            front.shutdown(); other.shutdown()
