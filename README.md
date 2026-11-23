# LoopAds

LoopAds 通过 Codex 插件和 WorkBuddy 连接器提供 Amazon 数据及广告工具。两端共用 LoopAds `/mcp` 与同一套 Skills。

## Codex 从 GitHub 安装

准备能读取本仓库的 GitHub Git 凭据、Codex CLI、Node.js 18 或更新版本和 npm。首次连接测试环境，从 GitHub 取代码后运行一次 setup。

```bash
git clone --depth 1 --branch feat_test https://github.com/octer-ai/loopads-plugins.git
cd loopads-plugins
node scripts/setup_codex.mjs
```

Setup 会安装当前分支的 LoopAds 插件，已有安装时会显示它当前连接的环境。打开显示的链接创建 API Key，回终端粘贴一次。Setup 验证连接后按 MCP 地址将 Key 保存到系统凭据库。之后正常启动 Codex，用 `/mcp` 检查连接。重新运行 setup 可以更换当前环境的 Key。

Linux 使用已解锁的 Secret Service，例如 GNOME Keyring。无可用系统凭据库时，也可以先提供对应环境的 `LOOPADS_API_KEY`，然后用 `LOOPADS_AUTHORIZATION="Bearer $LOOPADS_API_KEY" codex` 启动。手动只安装插件也可以从 GitHub 添加 marketplace。

```bash
codex plugin marketplace add octer-ai/loopads-plugins --ref feat_test
codex plugin add loopads@loopads-plugins
```

| GitHub 分支 | MCP 地址 | API Key |
| --- | --- | --- |
| `feat_test` | `https://test-loopads.octer.ai/mcp` | 在测试站设置页创建 |
| `main` | `https://loopads.octer.cn/mcp` | 在正式站设置页创建 |

该分支推送了新的 Skills 或插件配置后，执行 `codex plugin marketplace upgrade loopads-plugins`，重启 Codex。更新会刷新当前配置的 Git 分支。切换环境时，先用 `codex plugin remove loopads@loopads-plugins` 和 `codex plugin marketplace remove loopads-plugins` 清除旧来源，然后用新分支安装并切换 API Key。两条分支的插件名称均为 **LoopAds**。

## WorkBuddy 安装

在 WorkBuddy 连接器中安装 **LoopAds**，点击「去 LoopAds 创建 API Key」。登录后进入 API Key 页，创建并复制一把 Key，回 WorkBuddy 粘贴并连接。WorkBuddy 保存凭证，之后打开客户端可以继续使用。用「列出我有权限访问的 Amazon 店铺」验证首次连接。更换 Key 时重新打开连接器的凭证表单。

WorkBuddy 包通过开放平台提交审核，客户端验证需有可安装的版本。测试和生产包各自打开对应环境的 API Key 页面。可以为两个客户端分别创建 Key，并在 LoopAds 单独撤销。 [WorkBuddy 连接器规范](https://open.workbuddy.cn/docs/connector)

## 域名校验

GitHub Actions 在 `main` 和 `feat_test` 的 push 与 PR 上运行 `Validate LoopAds MCP domains`。PR 按目标分支检查两个 MCP 地址、Codex helper 的凭据环境和 WorkBuddy 的 API Key 链接。可在本地运行 `python3 scripts/check_endpoints.py main` 或 `python3 scripts/check_endpoints.py feat_test` 检查当前检出的文件。

## 从测试发布到生产

从最新 `main` 创建发布分支，并在该分支合入测试代码。

```bash
git fetch origin
git switch -c release/loopads-plugins origin/main
git merge --no-ff --no-commit origin/feat_test
```

将 Codex 和 WorkBuddy MCP 配置里的 `url` 设为 `https://loopads.octer.cn/mcp`，同步 Codex `http_headers_helper` 的地址参数及 WorkBuddy 表单 `docUrl`。保留合入的其他配置和代码，运行 `python3 scripts/check_endpoints.py main`。提交后推送发布分支，向 `main` 开 PR。CI 通过后使用 **Create a merge commit** 合并，保留 `feat_test` 的合入历史。

## 打包与测试

使用 Python 3 运行 `python3 scripts/package.py --environment test`。生成的 Codex ZIP 包含 marketplace 根目录，WorkBuddy ZIP 以连接器文件为根。使用 `--environment production` 生成生产配置。两端的 Skills 以 `plugins/loopads/skills/` 为源。

联调时，在从 GitHub 安装的 Codex 插件和 WorkBuddy 连接器中分别配置测试 Key。确认两端能列出有权访问的店铺，再撤销其中一把 Key，复查另一端仍可读取。
