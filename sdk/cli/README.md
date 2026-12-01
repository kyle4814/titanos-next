# titanos (command line)

```
titanos scan example.com
```

Adds the domain to your account if it is not there, scans it, and prints the grade, level and findings. Exit code 1 when anything is open or regressed, so it works as a CI gate (`--fail-on never` to turn that off). A domain that is not verified yet cannot be scanned: the command prints the DNS TXT record to publish and exits 3. TITANOS only scans domains you can prove you control.

Other commands: `verify`, `domains`, `findings [--domain D] [--state OPEN,REGRESSED]`, `fix <domain> <check>`, `report <domain> [--format md|json]`, `me`, `usage`. `--json` prints JSON.

Key: `TITANOS_API_KEY` or `--api-key`. Host: `TITANOS_BASE_URL` or `--base-url`. Exit codes: 0 clean, 1 findings open, 2 usage or no key, 3 domain not verified, 4 API error, 5 no answer.

Not yet published to PyPI. From a checkout: `PYTHONPATH=sdk/python:sdk/cli python3 -m titanos_cli scan example.com`. It needs the Python SDK in `sdk/python`. Tests: `test:scripts/test_sdk.mjs`.
