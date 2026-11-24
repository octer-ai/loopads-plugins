# LoopAds

LoopAds 通过 Codex 插件和 WorkBuddy 连接器提供 Amazon 数据及广告工具。两端共用 LoopAds MCP 和同一套 Skills。所有 LoopAds 用户均可连接，工具按账号现有的企业、店铺和商品权限执行。

## Codex 从 GitHub 安装

用当前 Codex CLI 添加 GitHub marketplace 并安装插件。

```bash
codex plugin marketplace add octer-ai/loopads-plugins --ref feat_test
codex plugin add loopads@loopads-plugins
codex mcp login loopads
```

生产环境将 `--ref feat_test` 换成 `--ref main`。在浏览器登录对应的 LoopAds，确认账号和企业后授权。进入 Codex，用 `/mcp` 检查连接。

Codex 在 EC2 或其他远程终端运行时，使用 `codex mcp login loopads --no-browser`。在本机浏览器打开终端给出的链接，完成授权，再将浏览器地址栏的完整回调 URL 粘贴回原终端。回调地址只粘贴到发起登录的终端。

EC2 没有可用系统凭据库时，可在该机器的 Codex 用户配置 `config.toml` 中设置 `mcp_oauth_credentials_store = "file"`，再登录或退出 MCP。该选项由 Codex 管理 OAuth 凭据的存储。 [Codex 配置参考](https://learn.chatgpt.com/docs/config-file/config-reference)


| GitHub 分支 | MCP 地址 |
| --- | --- |
| `feat_test` | `https://test-loopads.octer.ai/mcp` |
| `main` | `https://loopads.octer.cn/mcp` |

同一分支发布更新后，执行 `codex plugin marketplace upgrade loopads-plugins` 并重启 Codex。切换账号时，执行 `codex mcp logout loopads`，再登录并在浏览器选择目标 LoopAds 账号。连连已登录到其他账号时，可用另一个浏览器配置或无痕窗口打开授权链接。切换环境时，先退出 MCP，再用 `codex plugin remove loopads@loopads-plugins` 和 `codex plugin marketplace remove loopads-plugins` 移除旧来源，随后按新分支重新安装并授权。

## WorkBuddy 安装

安装 **LoopAds** 连接器并点击连接。在浏览器登录对应的 LoopAds，检查授权页的账号和企业，点击授权后回到 WorkBuddy。切换账号时先断开连接，再重新连接。测试版本和正式版本使用相应环境的连接器包。 [WorkBuddy 连接器规范](https://open.workbuddy.cn/docs/connector)

## 管理授权

在对应环境的 LoopAds 中打开「设置 → 已连接的应用」，查看和断开各客户端授权。旧版插件用户请先更新插件，再重新连接。修改 SP 广告时仍需在 LoopAds 打开该操作的确认页。

## 从测试发布到生产

```bash
git fetch origin
git switch -c release/loopads-plugins origin/main
git merge --no-ff --no-commit origin/feat_test
```

将 `plugins/loopads/.mcp.json`、`workbuddy/loopads/mcp.json` 和 `workbuddy/loopads/connector-meta.json` 中的 MCP 地址设为 `https://loopads.octer.cn/mcp`。运行 `python3 scripts/check_endpoints.py main` 后提交到发布分支并开 PR。CI 按 PR 的目标分支校验地址。使用 **Create a merge commit** 保留测试分支的合入历史。

## 打包与验收

运行 `python3 scripts/package.py --environment test` 或 `python3 scripts/package.py --environment production`。Codex 用户从 GitHub 安装。WorkBuddy ZIP 可提交至开放平台。两端的 Skills 以 `plugins/loopads/skills/` 为源。

分别在两个客户端授权测试账号并查询「列出我有权限访问的 Amazon 店铺」。关闭并重启客户端，再执行同一查询。到 LoopAds 撤销其中一条应用授权，确认该客户端需要重新授权且另一客户端仍可使用。登录不同账号重新连接，核对授权页企业和查询结果。使用 EC2 上的 Codex 再验证一次无浏览器登录流程。
