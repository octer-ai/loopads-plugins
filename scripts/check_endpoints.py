"""Check the MCP endpoint shipped by each client on a GitHub branch."""

import argparse
import json
import sys

from package import CODEX, CODEX_ENV_HEADERS, ENDPOINTS, ROOT, WORKBUDDY, api_keys_url, codex_headers_helper


BRANCH_ENVIRONMENTS = {"feat_test": "test", "main": "production"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("branch", choices=BRANCH_ENVIRONMENTS)
    branch = parser.parse_args().branch
    endpoint = ENDPOINTS[BRANCH_ENVIRONMENTS[branch]]
    manifest = json.loads((CODEX / ".codex-plugin/plugin.json").read_text())
    codex_mcp = CODEX / manifest["mcpServers"]
    configurations = (codex_mcp, WORKBUDDY / "mcp.json")

    invalid_paths = []
    for path in configurations:
        config = json.loads(path.read_text())
        server = config["mcpServers"]["loopads"]
        if server["url"] != endpoint:
            invalid_paths.append((path, endpoint))
        if path == codex_mcp and (
            server.get("http_headers_helper") != codex_headers_helper(endpoint)
            or server.get("env_http_headers") != CODEX_ENV_HEADERS
            or "bearer_token_env_var" in server
        ):
            invalid_paths.append((path, f"the credential helper for {endpoint}"))

    token_schema = WORKBUDDY / "token-schema.json"
    key_link = api_keys_url(endpoint)
    if json.loads(token_schema.read_text()).get("docUrl") != key_link:
        invalid_paths.append((token_schema, key_link))

    if invalid_paths:
        for path, expected in invalid_paths:
            print(f"{path.relative_to(ROOT)} must use {expected} on {branch}", file=sys.stderr)
        raise SystemExit(1)
    print(f"Codex and WorkBuddy use {endpoint} and WorkBuddy links to {key_link} on {branch}")


if __name__ == "__main__":
    main()
