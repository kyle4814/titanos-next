import io
import json
import os
import sys
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path

HERE = Path(__file__).resolve()
sys.path.insert(0, str(HERE.parents[1]))
sys.path.insert(0, str(HERE.parents[2] / "python"))
sys.path.insert(0, str(HERE.parents[2] / "python" / "tests"))

import titanos_cli  # noqa: E402
from mock_server import KEY, Mock, problem  # noqa: E402
from titanos import TitanosClient  # noqa: E402


def dom(name, verified=True, i=None):
    return {"id": i or "d_" + name, "domain": name, "verified": verified, "verifiedAt": 1 if verified else None, "record": {"type": "TXT", "name": "_titanos." + name, "value": "titanos-verify=abc"}, "level": 1, "levelName": "Basic", "lastScanAt": 1, "openFindings": 0}


def finding(state, check="SPF"):
    return {"domainId": "d", "domain": "example.com", "check": check, "state": state, "status": "x", "detail": "SPF record is missing", "unreadable": False, "firstSeenAt": 1, "provenAt": None, "regressedAt": None, "proof": None}


def scan(findings):
    return {"domainId": "d_example.com", "domain": "example.com", "scannedAt": 1, "grade": "C", "score": 55.0, "level": 1, "levelName": "Basic", "openFindings": sum(1 for f in findings if f["state"] == "OPEN"), "findings": findings}


class CliTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.mock = Mock()

    @classmethod
    def tearDownClass(cls):
        cls.mock.close()

    def setUp(self):
        self.mock.reset()
        self.client = TitanosClient(api_key=KEY, base_url=self.mock.url, sleep=lambda s: None)

    def run_cli(self, *argv):
        out, err = io.StringIO(), io.StringIO()
        with redirect_stdout(out), redirect_stderr(err):
            code = titanos_cli.main(list(argv), client=self.client)
        return code, out.getvalue(), err.getvalue()

    def page(self, *domains):
        self.mock.script("listDomains", [{"status": 200, "body": {"data": list(domains), "next_cursor": None}}])

    def test_scan_clean_domain_exits_zero(self):
        self.page(dom("example.com"))
        self.mock.script("runScan", [{"status": 200, "body": scan([finding("PROVEN_FIXED")])}])
        code, out, err = self.run_cli("scan", "https://www.Example.com/path")
        self.assertEqual(code, 0, err)
        self.assertIn("example.com", out)
        self.assertIn("grade C", out)
        self.assertEqual([c["operationId"] for c in self.mock.calls], ["listDomains", "runScan"])
        self.assertEqual(self.mock.calls[1]["pathParams"]["id"], "d_example.com")

    def test_scan_with_open_findings_exits_one_unless_never(self):
        self.page(dom("example.com"))
        self.mock.script("runScan", [{"status": 200, "body": scan([finding("OPEN")])}])
        code, out, _ = self.run_cli("scan", "example.com")
        self.assertEqual(code, 1)
        self.assertIn("SPF record is missing", out)
        self.mock.script("listDomains", [{"status": 200, "body": {"data": [dom("example.com")], "next_cursor": None}}])
        self.mock.script("runScan", [{"status": 200, "body": scan([finding("OPEN")])}])
        code, _, _ = self.run_cli("scan", "example.com", "--fail-on", "never")
        self.assertEqual(code, 0)

    def test_scan_adds_missing_domain_then_explains_verification(self):
        self.page()
        self.mock.script("addDomain", [{"status": 201, "body": dom("example.com", verified=False)}])
        code, out, err = self.run_cli("scan", "example.com")
        self.assertEqual(code, 3)
        self.assertIn("added example.com", err)
        self.assertIn("titanos-verify=abc", err)
        self.assertNotIn("runScan", [c["operationId"] for c in self.mock.calls])
        self.assertEqual(self.mock.calls[1]["body"], {"domain": "example.com"})

    def test_no_add_does_not_write(self):
        self.page()
        code, _, err = self.run_cli("scan", "example.com", "--no-add")
        self.assertEqual(code, 2)
        self.assertNotIn("addDomain", [c["operationId"] for c in self.mock.calls])

    def test_json_output_is_valid_json(self):
        self.page(dom("example.com"))
        self.mock.script("runScan", [{"status": 200, "body": scan([])}])
        code, out, _ = self.run_cli("--json", "scan", "example.com")
        self.assertEqual(code, 0)
        self.assertEqual(json.loads(out)["domain"], "example.com")

    def test_api_error_exits_four_and_names_the_scope(self):
        self.page(dom("example.com"))
        self.mock.script("runScan", [problem(403, "insufficient_scope", needs="scans:run")])
        code, _, err = self.run_cli("scan", "example.com")
        self.assertEqual(code, 4)
        self.assertIn("scans:run", err)
        self.assertIn("req_script", err)

    def test_missing_key_exits_two_without_a_request(self):
        saved = os.environ.pop("TITANOS_API_KEY", None)
        try:
            err = io.StringIO()
            with redirect_stderr(err):
                code = titanos_cli.main(["me"])
            self.assertEqual(code, 2)
            self.assertIn("TITANOS_API_KEY", err.getvalue())
            self.assertEqual(self.mock.calls, [])
        finally:
            if saved:
                os.environ["TITANOS_API_KEY"] = saved

    def test_not_a_domain_is_a_usage_error(self):
        code, _, err = self.run_cli("scan", "localhost")
        self.assertEqual(code, 2)
        self.assertEqual(self.mock.calls, [])

    def test_fix_and_report_and_findings(self):
        self.page(dom("example.com"))
        self.mock.script("fixFinding", [{"status": 200, "body": {"result": "proven", "detail": "SPF published", "fixId": "f1", "plan": None, "finding": None, "level": 2, "levelName": "Good"}}])
        code, out, _ = self.run_cli("fix", "example.com", "spf")
        self.assertEqual(code, 0)
        self.assertIn("proven: SPF published", out)
        self.assertEqual(self.mock.calls[-1]["pathParams"]["check"], "SPF")
        self.page(dom("example.com"))
        code, out, _ = self.run_cli("report", "example.com")
        self.assertEqual((code, out), (0, "# Report\n\n"))
        self.mock.script("listFindings", [{"status": 200, "body": {"data": [finding("OPEN")], "next_cursor": None}}])
        code, out, _ = self.run_cli("findings", "--state", "OPEN", "--fail-on", "open")
        self.assertEqual(code, 1)
        self.assertEqual(self.mock.calls[-1]["query"]["state"], "OPEN")

    def test_normalise_domain(self):
        n = titanos_cli.normalise_domain
        self.assertEqual(n("HTTPS://www.Example.com.au/a?b=1"), "example.com.au")
        self.assertEqual(n(" example.com. "), "example.com")


if __name__ == "__main__":
    unittest.main()
