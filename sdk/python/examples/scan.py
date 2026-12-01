"""Scan a domain and print what is open.
Run: TITANOS_API_KEY=tk_... python3 examples/scan.py example.com
In your own project: from titanos import TitanosClient, TitanosError
"""
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))  # repo checkout only; not needed once installed
from titanos import TitanosClient, TitanosError  # noqa: E402

domain = sys.argv[1] if len(sys.argv) > 1 else "example.com"
client = TitanosClient(base_url=os.environ.get("TITANOS_BASE_URL"))  # key comes from TITANOS_API_KEY
try:
    found = next((d for d in client.iter_list_domains(limit=100) if d["domain"] == domain), None) or client.add_domain(domain)
    if not found["verified"]:
        r = found["record"]
        print("%s is not verified. Publish this DNS record first: %s %s %s" % (domain, r["type"], r["name"], r["value"]))
    else:
        scan = client.run_scan(found["id"])
        print("%s: level %s (%s), %s open" % (scan["domain"], scan["level"], scan["levelName"], scan["openFindings"]))
        for f in scan["findings"]:
            print("  %s %s %s" % (f["state"], f["check"], f["detail"]))
except TitanosError as e:
    print("%s: %s (request %s)" % (e.code, e.detail, e.request_id), file=sys.stderr)
    sys.exit(1)
