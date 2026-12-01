# titanos-sdk (Python)

Client for the TITANOS API. Standard library only (urllib), Python 3.9 or newer. Not yet published to PyPI: from a checkout, add `sdk/python` to `PYTHONPATH`.

```python
from titanos import TitanosClient, TitanosError

titanos = TitanosClient()  # key from TITANOS_API_KEY

domain = titanos.add_domain("example.com.au")
print(domain["record"])  # the DNS TXT record that proves you control it

scan = titanos.run_scan(domain["id"])  # needs a verified domain
for f in scan["findings"]:
    print(f["state"], f["check"], f["detail"])

for f in titanos.iter_list_findings(state="OPEN,REGRESSED"):
    print(f["domain"], f["check"])

try:
    titanos.fix_finding(domain["id"], "SPF")
except TitanosError as e:
    if e.code == "insufficient_scope":
        print("key needs", e.needs)
    else:
        raise
```

Options: `api_key`, `base_url`, `timeout` (30), `max_retries` (2), `max_retry_delay` (30). Responses are plain dicts typed with TypedDicts (`titanos.Domain`, `titanos.Finding`, ...). Path parameters are positional, body fields and query parameters are keyword arguments, writes accept `idempotency_key=`. Method names are the operation ids in snake case (`runScan` becomes `run_scan`).

Examples: `examples/scan.py`. Tests: `python3 -m unittest discover -s tests` (they start a mock server on a free local port).
