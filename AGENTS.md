# LoopAds 插件维护

- `feat_test` 的 MCP 地址是 `https://test-loopads.octer.ai/mcp`，`main` 的地址是 `https://loopads.octer.cn/mcp`。这条约定适用于 Codex 和 WorkBuddy，两端都使用 `LoopAds` 作为插件展示名称。
- 提交或合并跨分支改动时，保留目标分支的 MCP 地址。用 `python3 scripts/check_endpoints.py <目标分支>` 检查当前文件，再确认 GitHub Actions 的 `Validate LoopAds MCP domains` 通过。
- 测试代码发布到 `main` 时，按 [发布流程](README.md#从测试发布到生产) 在发布分支合入 `feat_test` 并恢复生产地址，通过 PR 保留合入历史。
- 插件使用对应环境创建的个人 API Key。提交中的凭证配置使用 `LOOPADS_API_KEY` 环境变量名或占位符。
