"""titanos: the TITANOS command line. Standard library plus the titanos SDK.

  titanos scan example.com          add the domain if needed, scan it, print findings; exit 1 if any are open
  titanos domains                   list domains
  titanos findings [--domain D]     list findings
  titanos fix example.com SPF       apply the one-tap fix for a finding
  titanos report example.com        print the report (--format md or json)
  titanos me | usage                who the key is, and the rate windows

Key: --api-key or TITANOS_API_KEY. Host: --base-url or TITANOS_BASE_URL.
Exit codes: 0 clean, 1 findings open (scan, findings), 2 usage or missing key, 3 domain not verified yet, 4 API error, 5 no answer.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
from typing import Any, Dict, List, Optional

from titanos import TitanosClient, TitanosError, TitanosNetworkError
from titanos._generated import DEFAULT_BASE_URL

OPEN_STATES = ("OPEN", "REGRESSED")
EXIT_OK, EXIT_FINDINGS, EXIT_USAGE, EXIT_UNVERIFIED, EXIT_API, EXIT_NETWORK = 0, 1, 2, 3, 4, 5


def _out(s: str = "") -> None:
    sys.stdout.write(s + "\n")


def _err(s: str) -> None:
    sys.stderr.write(s + "\n")


def normalise_domain(raw: str) -> str:
    d = raw.strip().lower()
    for p in ("https://", "http://"):
        if d.startswith(p):
            d = d[len(p):]
    d = d.split("/")[0].split("?")[0].rstrip(".")
    if d.startswith("www."):
        d = d[4:]
    return d


def find_domain(client: TitanosClient, name: str) -> Optional[Dict[str, Any]]:
    for d in client.iter_list_domains(limit=100):
        if d["domain"].lower() == name:
            return d
    return None


def _finding_line(f: Dict[str, Any]) -> str:
    return "  %-10s %-6s %s" % (f["state"], f["check"], f["detail"])


def cmd_scan(client: TitanosClient, a: argparse.Namespace) -> int:
    name = normalise_domain(a.domain)
    if "." not in name:
        _err("titanos: '%s' is not a domain name" % a.domain)
        return EXIT_USAGE
    dom = find_domain(client, name)
    if dom is None:
        if a.no_add:
            _err("titanos: %s is not on this account and --no-add was given" % name)
            return EXIT_USAGE
        dom = client.add_domain(name)
        _err("added %s to your account" % name)
    if not dom["verified"]:
        rec = dom["record"]
        _err("%s is not verified yet, so it cannot be scanned. TITANOS only scans domains you can prove you control." % name)
        _err("Add this DNS record, wait for it to appear, then run: titanos verify %s" % name)
        _err("  type  %s\n  name  %s\n  value %s" % (rec["type"], rec["name"], rec["value"]))
        return EXIT_UNVERIFIED
    scan = client.run_scan(dom["id"])
    if a.json:
        _out(json.dumps(scan, indent=2))
    else:
        _out("%s  grade %s  level %s (%s)  open findings %s" % (scan["domain"], scan.get("grade") or "n/a", scan["level"], scan["levelName"], scan["openFindings"]))
        for f in scan["findings"]:
            _out(_finding_line(f))
    open_n = sum(1 for f in scan["findings"] if f["state"] in OPEN_STATES)
    return EXIT_FINDINGS if (open_n and a.fail_on == "open") else EXIT_OK


def cmd_verify(client: TitanosClient, a: argparse.Namespace) -> int:
    name = normalise_domain(a.domain)
    dom = find_domain(client, name)
    if dom is None:
        _err("titanos: %s is not on this account" % name)
        return EXIT_USAGE
    res = client.verify_domain(dom["id"])
    _out(json.dumps(res, indent=2) if a.json else "%s verified: %s" % (res["domain"], res["verified"]))
    return EXIT_OK


def cmd_domains(client: TitanosClient, a: argparse.Namespace) -> int:
    rows = list(client.iter_list_domains(limit=100))
    if a.json:
        _out(json.dumps(rows, indent=2))
    else:
        for d in rows:
            _out("%-32s %-10s level %-3s open %s" % (d["domain"], "verified" if d["verified"] else "unverified", d["level"] if d["level"] is not None else "-", d["openFindings"] if d["openFindings"] is not None else "-"))
    return EXIT_OK


def cmd_findings(client: TitanosClient, a: argparse.Namespace) -> int:
    state = a.state
    if a.domain:
        dom = find_domain(client, normalise_domain(a.domain))
        if dom is None:
            _err("titanos: %s is not on this account" % a.domain)
            return EXIT_USAGE
        rows: List[Dict[str, Any]] = list(client.iter_list_domain_findings(dom["id"], state=state, limit=100))
    else:
        rows = list(client.iter_list_findings(state=state, limit=100))
    if a.json:
        _out(json.dumps(rows, indent=2))
    else:
        for f in rows:
            _out("%-28s %s" % (f["domain"], _finding_line(f).strip()))
    return EXIT_FINDINGS if any(f["state"] in OPEN_STATES for f in rows) and a.fail_on == "open" else EXIT_OK


def cmd_fix(client: TitanosClient, a: argparse.Namespace) -> int:
    dom = find_domain(client, normalise_domain(a.domain))
    if dom is None:
        _err("titanos: %s is not on this account" % a.domain)
        return EXIT_USAGE
    res = client.fix_finding(dom["id"], a.check.upper())
    _out(json.dumps(res, indent=2) if a.json else "%s: %s" % (res["result"], res["detail"]))
    return EXIT_OK


def cmd_report(client: TitanosClient, a: argparse.Namespace) -> int:
    dom = find_domain(client, normalise_domain(a.domain))
    if dom is None:
        _err("titanos: %s is not on this account" % a.domain)
        return EXIT_USAGE
    res = client.get_report(dom["id"], format_=a.format)
    _out(res if isinstance(res, str) else json.dumps(res, indent=2))
    return EXIT_OK


def cmd_me(client: TitanosClient, a: argparse.Namespace) -> int:
    _out(json.dumps(client.get_me(), indent=2))
    return EXIT_OK


def cmd_usage(client: TitanosClient, a: argparse.Namespace) -> int:
    _out(json.dumps(client.get_usage(), indent=2))
    return EXIT_OK


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(prog="titanos", description="TITANOS command line. Exit codes: 0 clean, 1 findings open, 2 usage, 3 domain not verified, 4 API error, 5 no answer.")
    p.add_argument("--api-key", help="a TITANOS key (default: TITANOS_API_KEY). Never printed.")
    p.add_argument("--base-url", help="default: TITANOS_BASE_URL, else " + DEFAULT_BASE_URL)
    p.add_argument("--json", action="store_true", help="print JSON instead of text")
    sub = p.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("scan", help="scan a domain (adds it first if it is not on the account)")
    s.add_argument("domain")
    s.add_argument("--no-add", action="store_true", help="do not add the domain when it is missing")
    s.add_argument("--fail-on", choices=["open", "never"], default="open", help="exit 1 when findings are open (default) or never")
    s.set_defaults(fn=cmd_scan)
    v = sub.add_parser("verify", help="check the DNS TXT proof for a domain")
    v.add_argument("domain")
    v.set_defaults(fn=cmd_verify)
    d = sub.add_parser("domains", help="list domains")
    d.set_defaults(fn=cmd_domains)
    f = sub.add_parser("findings", help="list findings")
    f.add_argument("--domain")
    f.add_argument("--state", help="comma separated: OPEN,PROVEN_FIXED,REGRESSED,UNKNOWN,MONITORING")
    f.add_argument("--fail-on", choices=["open", "never"], default="never")
    f.set_defaults(fn=cmd_findings)
    x = sub.add_parser("fix", help="apply the one-tap fix for a finding")
    x.add_argument("domain")
    x.add_argument("check", help="check id, for example SPF")
    x.set_defaults(fn=cmd_fix)
    r = sub.add_parser("report", help="print the report")
    r.add_argument("domain")
    r.add_argument("--format", choices=["json", "md"], default="md")
    r.set_defaults(fn=cmd_report)
    sub.add_parser("me", help="who this key is").set_defaults(fn=cmd_me)
    sub.add_parser("usage", help="rate windows").set_defaults(fn=cmd_usage)
    return p


def main(argv: Optional[List[str]] = None, client: Optional[TitanosClient] = None) -> int:
    a = build_parser().parse_args(argv)
    if client is None:
        key = a.api_key or os.environ.get("TITANOS_API_KEY")
        if not key:
            _err("titanos: no API key. Set TITANOS_API_KEY or pass --api-key (create a key on the Keys page in the TITANOS app).")
            return EXIT_USAGE
        client = TitanosClient(api_key=key, base_url=a.base_url or os.environ.get("TITANOS_BASE_URL"))
    try:
        return a.fn(client, a)
    except TitanosError as e:
        _err("titanos: %s%s" % (e.detail, (" (needs scope %s)" % e.needs) if e.needs else ""))
        if e.request_id:
            _err("request id %s, code %s" % (e.request_id, e.code))
        return EXIT_API
    except TitanosNetworkError as e:
        _err("titanos: %s" % e)
        return EXIT_NETWORK


if __name__ == "__main__":
    sys.exit(main())
