# LoopAds

在 Codex 或 WorkBuddy 中使用你的 LoopAds 账号查询 Amazon 数据、研究关键词和管理 Sponsored Products（SP）广告。两端连接同一个 LoopAds MCP 服务，调用范围取决于你的店铺、商品和成员权限。LoopAds 连接无单独费用。

**[支持的功能](#支持的功能) · [Codex CLI](#codex-cli) · [WorkBuddy](#workbuddy) · [授权与常见问题](#授权与常见问题)**

## 支持的功能

把右栏的示例发送给 Codex 或 WorkBuddy，并换成你要查询的店铺、站点或广告对象。

| 功能 | 能做什么 | 可以直接发送的消息 |
| --- | --- | --- |
| 企业与店铺 | 查看当前企业、可访问的 Amazon 店铺和站点，以及每家店铺可用的操作。 | 用 LoopAds 列出我有权限访问的 Amazon 店铺，显示名称和站点。 |
| SP 广告数据 | 按日期、活动、广告组、搜索词或展示区查看花费、曝光、转化、ACOS 等指标。 | 查询这家店铺美国站最近 7 个完整自然日的 SP 广告花费，按天显示币种和数据覆盖。 |
| 店铺经营数据 | 通过 Amazon SP-API 查销售、流量、库存和已授权的品牌分析数据。 | 查询这家店铺最近 7 天的销售额和 Sessions，并查看 ASIN B000000001 的库存。 |
| Amazon 报表 | 查 Amazon Ads 或 SP-API 的已采集报表，分析报表行或导出 CSV、JSONL。也可申请新报表并查进度。 | 读取美国站最新已采集的 SP 广告活动日报，按花费排序，把前三个活动导出为 CSV。 |
| SP 广告操作 | 查看广告活动、广告组、关键词和定向等配置，查询可投商品与建议出价。支持创建、调整、暂停和归档，完成后可查询变更回执。 | 查看这个 SP 活动的预算，生成每日预算增加 1 个账户币种单位的预览。 |
| 市场与竞品研究 | 用卖家精灵挖掘关键词、反查 ASIN、发现竞品并查询市场数据。 | 用卖家精灵查 Amazon 美国站「mini pc」的相关词，列出前三个词。 |
| 关键词排名与核心词 | 查指定 ASIN 的自然位和广告位，管理该商品在 LoopAds 中配置的核心关键词。 | 查 ASIN B000000001 在美国站关键词「mini pc」的自然位和广告位。 |
| 店铺告警 | 查看和配置告警规则、启停监控，查看触发记录、证据和通知渠道。 | 给这个 SP 活动设置一条告警，花费超过 50 美元且零转化时发站内通知。 |
| 成员权限 | 查看个人授权范围。具有管理权限的用户可以为成员分配店铺和商品权限。 | 查看小李能访问哪些店铺和商品。 |
| LoopInsight 报告 | 按类型读取已发布报告的最新一期或历史，涵盖广告表现总览、预算与花费节奏、展示区表现、品牌词分析、核心词分析和竞品动态。 | 读取美国站最新一期「预算与花费节奏」，给我数据周期、主要发现和报告链接。 |
| 店铺巡检 | 手动发起巡检、启停自动巡检，并按巡检编号读取本批报告和发现的优化机会。 | 巡检这家店铺，告诉我巡检编号。完成后列出本批发布的报告。 |
| SP 广告优化 | 一次性或持续评估关键词收割、否定关键词、否定商品、商品定向、类目定向、展示区调价、投放智能关停、分时预算和分时竞价。可查询建议和依据，以及暂停、恢复或停止持续任务。 | 对这个 SP 活动做一次展示区调价评估，给我建议和审批链接。 |

实际修改广告前，在 LoopAds 网页核对变更并确认。新报表、巡检和优化在后台运行，可凭各自的编号继续查看。

## 选择接入方式

| 客户端 | 接入方式 | 安装内容 |
| --- | --- | --- |
| Codex CLI | [从 GitHub 安装插件](#从-github-安装-codex-插件) | MCP 工具和 LoopAds Skills |
| Codex CLI | [直接添加 MCP](#在-codex-直接添加-mcp) | MCP 工具 |
| WorkBuddy | [安装 LoopAds 连接器](#安装-workbuddy-连接器) | MCP 工具和 LoopAds Skills |
| WorkBuddy | [直接添加 MCP](#在-workbuddy-直接添加-mcp) | MCP 工具 |

每个客户端选一种方式即可。以下步骤默认使用正式版，测试版的替换方式写在各方案下。首次连接时，在浏览器登录对应的 LoopAds 站点并完成 OAuth 授权。

## Codex CLI

在运行 Codex 的机器上用 `codex --version` 确认 CLI 可用。安装和升级 CLI 可参考 [Codex 安装指南](https://learn.chatgpt.com/docs/quickstart)。

### 从 GitHub 安装 Codex 插件

**安装。** 添加 GitHub 的 `main` 分支作为 marketplace，再安装 LoopAds。

```sh
codex plugin marketplace add octer-ai/loopads-plugins --ref main
codex plugin add loopads@loopads-plugins
```

**测试版。** 把 `--ref main` 换成 `--ref feat_test`，在 `test-loopads.octer.ai` 登录授权。

**授权与使用。** 安装后按 [Codex 授权与首次查询](#codex-授权与首次查询)操作。本机和 EC2 均使用插件提供的 `loopads` 连接。

**升级。** 退出当前 Codex 会话，刷新已配置的 GitHub 分支并更新插件，再开始新会话。 [Codex 插件命令](https://learn.chatgpt.com/docs/developer-commands?surface=cli#codex-plugin)

```sh
codex plugin marketplace upgrade loopads-plugins
codex plugin add loopads@loopads-plugins
codex plugin list --marketplace loopads-plugins
```

**卸载。** 先按 [Codex 退出授权](#codex-退出授权)清理本机凭据，再移除插件和 marketplace。切换正式版和测试版时，卸载后按目标分支重新安装和授权。

```sh
codex plugin remove loopads@loopads-plugins
codex plugin marketplace remove loopads-plugins
```

### 在 Codex 直接添加 MCP

**本机添加。** 运行以下命令。若 Codex 自动打开浏览器，直接完成网页授权。

```sh
codex mcp add loopads --url https://loopads.octer.cn/mcp
```

**EC2 或其他远程终端添加。** 在远程机器的 `~/.codex/config.toml` 里加入下面的配置，然后按下节的远程方式授权。如果该文件中已有 `[mcp_servers.loopads]`，编辑现有条目。

```toml
[mcp_servers.loopads]
url = "https://loopads.octer.cn/mcp"
```

**测试版。** 把上面命令或配置里的地址换成 `https://test-loopads.octer.ai/mcp`，在测试站授权。

**授权与使用。** 按 [Codex 授权与首次查询](#codex-授权与首次查询)操作。如果已完成浏览器授权，直接开始首次查询。

**升级。** MCP 服务由 LoopAds 更新。开一个新会话即可使用当前地址提供的工具。切换环境时，先清除旧连接，再用目标地址添加并授权。

**卸载。** 先按 [Codex 退出授权](#codex-退出授权)清理本机凭据，再删除 `loopads` MCP 配置。

```sh
codex mcp remove loopads
```

### Codex 授权与首次查询

**本机授权。** 如果还没打开授权页，运行下面的命令。在浏览器登录 LoopAds，核对账号和企业，点击授权。正式站是 `loopads.octer.cn`。

```sh
codex mcp login loopads
```

**EC2 或其他远程终端授权。** 在远程机器运行下面的命令，在本机浏览器打开终端打印的链接。授权后把地址栏里的完整回调 URL 粘贴回发起登录的远程终端。即使浏览器提示无法连接 `127.0.0.1`，也可以复制地址栏。回调 URL 只交给该终端。 [Codex MCP 登录说明](https://learn.chatgpt.com/docs/extend/mcp)

```sh
codex mcp login loopads --no-browser
```

**首次查询。** 运行 `codex` 建立新会话，输入 `/mcp` 查看 LoopAds，再发送「用 LoopAds 列出我有权限访问的 Amazon 店铺，显示店铺名称和站点」。

切换账号时，先[退出当前授权](#codex-退出授权)，在浏览器换成目标 LoopAds 账号，再重新授权。

### Codex 退出授权

卸载插件或删除 MCP 配置前，先清理 Codex 保存的 LoopAds 凭据。两种接入方式都使用同一条命令。

```sh
codex mcp logout loopads
```

在 EC2 等远程环境遇到 `failed to delete OAuth tokens from keyring` 时，Codex 的默认 `auto` 模式可能在清理 keyring 失败后提前退出，文件中的 OAuth 凭据仍在。此时可用下面的命令继续清理文件中的 LoopAds 凭据。`-c` 只作用于本次命令。 [Codex 0.172.0 退出实现](https://github.com/openai/codex/blob/rust-v0.172.0/codex-rs/rmcp-client/src/oauth.rs#L689-L714)

```sh
codex -c 'mcp_oauth_credentials_store="file"' mcp logout loopads
```

退出后可以继续卸载或切换账号。要在 LoopAds 服务器上撤销授权，打开对应站点的「设置 → 已连接的应用」，找到 Codex 并点击「断开」。

## WorkBuddy

### 安装 WorkBuddy 连接器

**安装。** 在 WorkBuddy 的「连接器」中搜索 **LoopAds**，按卡片提示安装。连接器由 WorkBuddy 分发。 [WorkBuddy 连接器使用指南](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector)

**测试版。** 从测试连接器的试装入口安装，在 `test-loopads.octer.ai` 登录授权。

**授权。** 点击「连接」，在浏览器登录 `loopads.octer.cn`，核对账号和企业后授权。浏览器询问是否打开 WorkBuddy 时选择打开，再检查 LoopAds 已连接。

**使用。** 新建对话，发送「用 LoopAds 列出我有权限访问的 Amazon 店铺，显示店铺名称和站点」。

**升级。** 在 LoopAds 连接器卡片上按更新提示操作。试装版从原试装入口获取新版。升级后新建对话，再查询一次店铺。

**卸载。** 打开 LoopAds 卡片并解绑。移除安装项时，可以在 WorkBuddy 对话里发送「卸载名为 LoopAds 的连接器」，按提示完成。 [WorkBuddy 连接器管理](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector)

### 在 WorkBuddy 直接添加 MCP

**添加。** 打开「连接器 → 自定义连接器」，进入 MCP 管理（**MCP Server Management**）。点击「添加 MCP」或 **Add MCP**，打开 JSON 配置编辑器。把下方的 `loopads` 项加入现有的 `mcpServers`。如果当前配置为空，可以粘贴整段。保存时保留其他 MCP 条目。

```json
{
  "mcpServers": {
    "loopads": {
      "type": "streamableHttp",
      "url": "https://loopads.octer.cn/mcp",
      "timeout": 30000
    }
  }
}
```

**测试版。** 把 JSON 里的 `url` 换成 `https://test-loopads.octer.ai/mcp`，保存后在测试站授权。

**授权。** 返回 MCP 列表，启用 `loopads`。看到「需要授权」或 **Needs authentication** 时，点击 **Connect**，在浏览器登录 `loopads.octer.cn` 并授权。回到 WorkBuddy 后，展开 `loopads` 检查工具已加载。

**使用。** 新建对话，发送「用 LoopAds 列出我有权限访问的 Amazon 店铺，显示店铺名称和站点」。

**升级。** MCP 工具由 LoopAds 服务端更新。开启新对话即可使用当前地址提供的工具。切换环境时，断开旧连接，在 JSON 编辑器里修改 `loopads` 的 `url`，保存并重新授权。

**卸载。** 到 MCP 管理删除 `loopads`。也可以在 JSON 编辑器中删除 `mcpServers.loopads` 并保存。要在 LoopAds 侧撤销授权，参见[授权与常见问题](#授权与常见问题)。

两种 WorkBuddy 接入方式都可以切换账号。在 LoopAds 的「设置 → 已连接的应用」断开旧授权，回到 WorkBuddy 重新连接，在浏览器选择目标 LoopAds 账号。

## 授权与常见问题

- **Codex 退出时报 keyring 错误。** 参见 [Codex 退出授权](#codex-退出授权)，用文件存储模式重试。
- **授权到期或想撤销。** 在相同环境的 LoopAds 打开「设置 → 已连接的应用」，找到 Codex 或 WorkBuddy，点击「断开」。每个连接单独管理。普通授权固定有效 30 天，期间客户端可以后台刷新短期访问令牌。到期后在客户端重新连接，并在 LoopAds 网页重新授权。
- **Codex 插件拉取失败。** 先运行 `git ls-remote https://github.com/octer-ai/loopads-plugins.git refs/heads/main`，确认能读取正式版分支。检查测试版时，把 `refs/heads/main` 换成 `refs/heads/feat_test`。如果 GitHub 提示权限不足，检查运行 Codex 的机器上用于 Git 的账号。
- **升级后仍提示填 API Key。** 检查是否还启用了旧的同名 MCP 配置。确认客户端使用目标版本对应的 MCP 地址，然后重新连接并完成 OAuth 授权。
- **授权后看不到预期的店铺。** 核对授权页上的 LoopAds 域名、企业和账号，再确认该账号拥有目标店铺的权限。切换账号后新开会话重新查询。

<details>
<summary>维护者指南</summary>

### 构建与校验

在正式版工作树中校验地址并构建。

```sh
python3 scripts/check_endpoints.py main
python3 scripts/package.py --environment production
```

构建测试包时，在测试版工作树中将校验参数 `main` 换成 `feat_test`，打包参数 `--environment production` 换成 `--environment test`。

ZIP 默认输出到 `dist/`。Codex 用户从 GitHub 安装。WorkBuddy ZIP 通过开放平台提交，审核通过并发布后才出现在对应的分发入口。更新连接器包时递增版本，并保持两个平台的 manifest 版本一致。[WorkBuddy 连接器发布规范](https://open.workbuddy.cn/docs/connector)

### 从测试发布到生产

从最新 `main` 建立发布分支，并合入 `feat_test`。

```sh
git fetch origin
git switch -c release/loopads-plugins origin/main
git merge --no-ff --no-commit origin/feat_test
```

1. 将 [Codex MCP 配置](plugins/loopads/.mcp.json)、[WorkBuddy MCP 配置](workbuddy/loopads/mcp.json) 和 [WorkBuddy OAuth 配置](workbuddy/loopads/connector-meta.json) 的三个地址都设为 `https://loopads.octer.cn/mcp`。
2. 执行 `python3 scripts/check_endpoints.py main`，提交并向 `main` 开 PR。等待分支地址校验通过后，以 **Create a merge commit** 合并。
3. 验证生产 OAuth 和客户端授权。WorkBuddy 生产包按开放平台流程发布。

</details>
