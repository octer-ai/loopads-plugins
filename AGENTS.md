# LoopAds 插件维护

- `feat_test` 使用 `https://test-loopads.octer.ai/mcp`，`main` 使用 `https://loopads.octer.cn/mcp`。Codex 和 WorkBuddy 的展示名称都是 `LoopAds`。
- 两端使用原生 MCP OAuth。Codex 仅配置 MCP URL。WorkBuddy 的 MCP URL 与 `server_auth.data.mcp_oauth.server_url` 必须一致。禁止在插件中配置静态凭据或注入授权请求头。
- 跨分支发布按 [发布流程](README.md#从测试发布到生产) 恢复目标环境的三个地址，执行 `python3 scripts/check_endpoints.py <目标分支>`，并确认 GitHub Actions 通过。
