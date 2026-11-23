"""Check the MCP endpoint shipped by each client on a GitHub branch."""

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
    configurations = (CODEX / manifest["mcpServers"], WORKBUDDY / "mcp.json")

    invalid_paths = []
    for path in configurations:
        config = json.loads(path.read_text())
        if config["mcpServers"]["loopads"]["url"] != endpoint:
            invalid_paths.append(path.relative_to(ROOT))

    if invalid_paths:
        for path in invalid_paths:
            print(f"{path} must use {endpoint} on {branch}", file=sys.stderr)
        raise SystemExit(1)
    print(f"Codex and WorkBuddy both use {endpoint} on {branch}")


if __name__ == "__main__":
    main()
