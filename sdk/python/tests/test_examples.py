import json
import os
import subprocess
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mock_server import KEY, Mock  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]


class ExampleTests(unittest.TestCase):
    def test_scan_example_runs_against_the_mock(self):
        mock = Mock()
        try:
            dom = {"id": "d1", "domain": "example.com", "verified": True, "verifiedAt": 1, "record": {"type": "TXT", "name": "n", "value": "v"}, "level": 1, "levelName": "Basic", "lastScanAt": 1, "openFindings": 1}
            mock.script("listDomains", [{"status": 200, "body": {"data": [dom], "next_cursor": None}}])
            r = subprocess.run([sys.executable, "-I", str(ROOT / "examples" / "scan.py"), "example.com"], capture_output=True, text=True, timeout=30, env={"PATH": os.environ.get("PATH", ""), "TITANOS_API_KEY": KEY, "TITANOS_BASE_URL": mock.url})
            self.assertEqual(r.returncode, 0, r.stderr)
            self.assertIn(": level 1 (example), 1 open", r.stdout)
            self.assertEqual([c["operationId"] for c in mock.calls], ["listDomains", "runScan"])
        finally:
            mock.close()


if __name__ == "__main__":
    unittest.main()
