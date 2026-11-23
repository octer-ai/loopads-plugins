# LoopAds

LoopAds 通过 Codex 插件和 WorkBuddy 连接器提供 Amazon 数据及广告工具。两端共用 LoopAds `/mcp` 与同一套 Skills。

## Codex 从 GitHub 安装

使用能读取本仓库的 GitHub 账号配置 Git 认证。下面以测试环境为例。

```bash
codex plugin marketplace add octer-ai/loopads-plugins --ref feat_test
codex plugin add loopads@loopads-plugins
```

| GitHub 分支 | MCP 地址 | API Key |
| --- | --- | --- |
| `feat_test` | `https://test-loopads.octer.ai/mcp` | 在测试站设置页创建 |
| `main` | `https://loopads.octer.cn/mcp` | 在正式站设置页创建 |

在对应环境的「设置 → API Key」创建 Key，让启动 Codex 的进程读取 `LOOPADS_API_KEY`。开启新会话，用 `/mcp` 检查连接，再请 Codex 列出当前账号有权限访问的 Amazon 店铺。

该分支推送了新的 Skills 或插件配置后，执行 `codex plugin marketplace upgrade loopads-plugins`，重启 Codex。更新会刷新当前配置的 Git 分支。切换环境时，先用 `codex plugin remove loopads@loopads-plugins` 和 `codex plugin marketplace remove loopads-plugins` 清除旧来源，然后用新分支安装并切换 API Key。两条分支的插件名称均为 **LoopAds**。

## WorkBuddy 安装

WorkBuddy 连接器沿用同一张分支地址表。在连接器中安装 **LoopAds**，按提示填写对应环境的个人 API Key。连接器包通过开放平台提交审核，客户端验证需有可安装的版本。可以为两个客户端分别创建 Key，并在 LoopAds 单独撤销。 [WorkBuddy 连接器规范](https://open.workbuddy.cn/docs/connector)

## 域名校验

GitHub Actions 在 `main` 和 `feat_test` 的 push 与 PR 上运行 `Validate LoopAds MCP domains`。PR 按目标分支校验合并结果。两端的连接配置都必须匹配上表的完整 MCP 地址。可在本地运行 `python3 scripts/check_endpoints.py main` 或 `python3 scripts/check_endpoints.py feat_test` 检查当前检出的文件。

## 从测试发布到生产

从最新 `main` 创建发布分支，并在该分支合入测试代码。

```bash
git fetch origin
git switch -c release/loopads-plugins origin/main
git merge --no-ff --no-commit origin/feat_test
```

将 Codex 和 WorkBuddy MCP 配置里的 `url` 设为 `https://loopads.octer.cn/mcp`。保留合入的其他配置和代码，运行 `python3 scripts/check_endpoints.py main`。提交后推送发布分支，向 `main` 开 PR。CI 通过后使用 **Create a merge commit** 合并，保留 `feat_test` 的合入历史。

## 打包与测试

使用 Python 3 运行 `python3 scripts/package.py --environment test`。生成的 Codex ZIP 包含 marketplace 根目录，WorkBuddy ZIP 以连接器文件为根。使用 `--environment production` 生成生产配置。两端的 Skills 以 `plugins/loopads/skills/` 为源。

联调时，在从 GitHub 安装的 Codex 插件和 WorkBuddy 连接器中分别配置测试 Key。确认两端能列出有权访问的店铺，再撤销其中一把 Key，复查另一端仍可读取。
