"""Check the native OAuth configuration shipped on a GitHub branch."""

import argparse
import json
import sys

from package import CODEX, ENDPOINTS, ROOT, WORKBUDDY


BRANCH_ENVIRONMENTS = {"feat_test": "test", "main": "production"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("branch", choices=BRANCH_ENVIRONMENTS)
    branch = parser.parse_args().branch
    endpoint = ENDPOINTS[BRANCH_ENVIRONMENTS[branch]]
    manifest = json.loads((CODEX / ".codex-plugin/plugin.json").read_text())
    codex_mcp = CODEX / manifest["mcpServers"]
    workbuddy_mcp = WORKBUDDY / "mcp.json"
    workbuddy_meta = WORKBUDDY / "connector-meta.json"

    checks = [
        (codex_mcp, {"url": endpoint}),
        (workbuddy_mcp, {"type": "streamableHttp", "url": endpoint, "timeout": 30000}),
    ]
    invalid_paths = [
        path for path, expected in checks
        if json.loads(path.read_text())["mcpServers"]["loopads"] != expected
    ]
    meta = json.loads(workbuddy_meta.read_text())
    if meta.get("auth_mode") != "server-side" or meta.get("server_auth") != {
        "auth_type": "mcp_oauth",
        "data": {"mcp_oauth": {"server_url": endpoint, "scopes": "loopads:mcp"}},
    }:
        invalid_paths.append(workbuddy_meta)
    if (WORKBUDDY / "token-schema.json").exists():
        invalid_paths.append(WORKBUDDY / "token-schema.json")
    if invalid_paths:
        for path in invalid_paths:
            print(f"{path.relative_to(ROOT)} must use native OAuth at {endpoint} on {branch}", file=sys.stderr)
        raise SystemExit(1)
    print(f"Codex and WorkBuddy use native OAuth at {endpoint} on {branch}")


if __name__ == "__main__":
    main()
