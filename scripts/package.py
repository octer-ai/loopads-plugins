"""Build versioned, environment-specific packages from the checked-in sources."""

import argparse
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


ROOT = Path(__file__).resolve().parents[1]
ENDPOINTS = json.loads((ROOT / "scripts/environments.json").read_text())
CODEX = ROOT / "plugins/loopads"
WORKBUDDY = ROOT / "workbuddy/loopads"


def package_files(platform: str, endpoint: str):
    source = CODEX if platform == "codex" else WORKBUDDY
    for file in sorted(source.rglob("*")):
        if not file.is_file() or "__pycache__" in file.parts:
            continue
        contents = file.read_bytes()
        if file.name in {"mcp.json", ".mcp.json"}:
            configuration = json.loads(contents)
            server = configuration["mcpServers"]["loopads"]
            server["url"] = endpoint
            contents = (json.dumps(configuration, ensure_ascii=False, indent=2) + "\n").encode()
        elif platform == "workbuddy" and file.name == "connector-meta.json":
            configuration = json.loads(contents)
            configuration["server_auth"]["data"]["mcp_oauth"]["server_url"] = endpoint
            contents = (json.dumps(configuration, ensure_ascii=False, indent=2) + "\n").encode()
        yield file.relative_to(source).as_posix(), contents
    if platform == "workbuddy":
        for file in sorted((CODEX / "skills").glob("*/SKILL.md")):
            yield file.relative_to(CODEX).as_posix(), file.read_bytes()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--environment", choices=ENDPOINTS, default="production")
    parser.add_argument("--output-dir", type=Path, default=ROOT / "dist")
    args = parser.parse_args()
    version = json.loads((CODEX / ".codex-plugin/plugin.json").read_text())["version"]
    if json.loads((WORKBUDDY / "connector-meta.json").read_text())["version"] != version:
        parser.error("The platform manifests must use the same version")
    args.output_dir.mkdir(parents=True, exist_ok=True)
    for platform in ("codex", "workbuddy"):
        destination = args.output_dir / f"loopads-{platform}-{version}-{args.environment}.zip"
        files = list(package_files(platform, ENDPOINTS[args.environment]))
        if platform == "codex":
            files = [("plugins/loopads/" + path, data) for path, data in files]
            files.append((".agents/plugins/marketplace.json", (ROOT / ".agents/plugins/marketplace.json").read_bytes()))
        with ZipFile(destination, "w") as archive:
            for path, data in files:
                archive.writestr(ZipInfo(path), data, compress_type=ZIP_DEFLATED)
        print(destination)


if __name__ == "__main__":
    main()
