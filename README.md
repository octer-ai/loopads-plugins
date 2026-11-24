# LoopAds

在 Codex 或 WorkBuddy 中使用你的 LoopAds 账号查询 Amazon 数据、研究关键词和管理 Sponsored Products（SP）广告。两端连接同一个 LoopAds MCP 服务，调用范围取决于你的店铺、商品和成员权限。LoopAds 连接无单独费用。

**[Codex CLI](#codex-cli) · [WorkBuddy](#workbuddy) · [使用示例](#使用示例) · [授权与常见问题](#授权与常见问题)**

## 支持哪些平台

| 平台 | 安装方式 | 当前可用性 |
| --- | --- | --- |
| Codex CLI | 从 GitHub 安装 LoopAds 插件，自带 MCP 配置和 Skills | 测试版可用，支持本机终端和 EC2 等远程终端 |
| WorkBuddy 连接器 | 从 WorkBuddy 连接器列表或试装入口安装 LoopAds，自带 MCP 配置和 Skills | 安装入口取决于当前账号能访问的发布或试装版本 |
| WorkBuddy 自定义 MCP | 在桌面端添加 LoopAds MCP 地址 | 已在 macOS 验证添加和授权。此方式加载工具，Skills 随连接器包安装 |

| 环境 | GitHub 分支 | LoopAds MCP | 状态 |
| --- | --- | --- | --- |
| 测试 | `feat_test` | `https://test-loopads.octer.ai/mcp` | OAuth 可用，以下步骤使用测试站 |
| 生产 | `main` | `https://loopads.octer.cn/mcp` | OAuth 待上线 |

开始前，确认你能登录对应环境的 LoopAds，并有至少一家可访问的 Amazon 店铺。首次连接时在浏览器完成 OAuth 授权。

## Codex CLI

### 安装

1. 在运行 Codex 的机器上安装或更新 CLI，用 `codex --version` 确认命令可用。以下插件和远程登录参数已用 Codex CLI `0.172.0` 核对。 [Codex 安装指南](https://learn.chatgpt.com/docs/quickstart)
2. 从 GitHub 添加测试版 marketplace，再安装 LoopAds 插件。

   ```sh
   codex plugin marketplace add octer-ai/loopads-plugins --ref feat_test
   codex plugin add loopads@loopads-plugins
   ```

### 授权

**本机终端。** Codex 和浏览器在同一台机器上时，运行下列命令。在打开的测试站登录，核对 LoopAds 账号和企业，点击授权，等待终端提示完成。

```sh
codex mcp login loopads
```

**EC2 或其他远程终端。** 运行下面的命令，保持远程终端运行，在自己电脑的浏览器打开终端打印的授权链接。授权后，把地址栏里完整的回调 URL 粘贴回发起登录的远程终端。即使浏览器显示无法连接 `127.0.0.1`，也可以复制地址栏里的 URL。回调 URL 只交给该终端。 [Codex MCP 登录说明](https://learn.chatgpt.com/docs/extend/mcp)

```sh
codex mcp login loopads --no-browser
```

### 使用

运行 `codex` 开始新会话，输入 `/mcp` 检查是否已加载 LoopAds。发送「用 LoopAds 列出我有权限访问的 Amazon 店铺，显示店铺名称和站点」。看到预期的店铺后，可以继续发[使用示例](#使用示例)。

### 升级

退出当前 Codex 会话，在同一台机器运行以下命令，再新开会话。第一条刷新已配置的 GitHub 分支，第二条从刷新后的 marketplace 安装插件，最后一条查看安装版本。 [Codex 插件命令](https://learn.chatgpt.com/docs/developer-commands?surface=cli#codex-plugin)

```sh
codex plugin marketplace upgrade loopads-plugins
codex plugin add loopads@loopads-plugins
codex plugin list --marketplace loopads-plugins
```

### 切换账号与卸载

- **切换账号**时，先运行 `codex mcp logout loopads`，在浏览器登录另一个 LoopAds 账号，然后按上面的方式重新授权。新会话里列一次店铺，核对账号范围。
- **卸载插件**时，依次清除本机 OAuth 凭据、插件和 GitHub marketplace。要立即撤销服务器上的授权，同时在 LoopAds [断开该连接](#授权与常见问题)。

```sh
codex mcp logout loopads
codex plugin remove loopads@loopads-plugins
codex plugin marketplace remove loopads-plugins
```

同一个 Codex 配置只安装一个 LoopAds 环境。生产 OAuth 上线后，如需从测试切换到生产，先按上面的步骤卸载，再用安装命令把 `--ref feat_test` 改为 `--ref main`，并在生产站授权。

## WorkBuddy

### 安装与授权

使用下面任意一种方式连接 LoopAds。

**从连接器列表或试装入口安装**

1. 在 WorkBuddy 的「连接器」中搜索 **LoopAds**。找到后按卡片提示安装或连接。如果你收到的是试装入口，按该入口安装对应环境的版本。
2. 点击「连接」，在浏览器登录对应的 LoopAds，核对账号、企业和站点域名后授权。浏览器询问是否打开 WorkBuddy 时，选择打开。
3. 回到 WorkBuddy，确认 LoopAds 已连接。[WorkBuddy 连接器使用指南](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector)

**在桌面端手动添加测试 MCP**

如果连接器列表中找不到 LoopAds，可以直接添加测试站，查验 OAuth 和工具调用。

1. 打开「连接器 → 自定义连接器」，进入 MCP 管理（**MCP Server Management**）。点击「添加 MCP」或 **Add MCP**，打开 JSON 配置编辑器。
2. 把下方的 `loopads` 项加入现有的 `mcpServers`。如果现有配置是空的，可以粘贴整段。保存时保留其他 MCP 条目。

   ```json
   {
     "mcpServers": {
       "loopads": {
         "type": "streamableHttp",
         "url": "https://test-loopads.octer.ai/mcp",
         "timeout": 30000
       }
     }
   }
   ```

3. 返回 MCP 列表，确认 `loopads` 的开关已启用。如果显示「需要授权」或 **Needs authentication**，点击 **Connect**，在浏览器登录 LoopAds 测试站并授权。返回 WorkBuddy 后，展开 `loopads` 确认工具已加载。

### 使用

新建一个对话，发送「用 LoopAds 列出我有权限访问的 Amazon 店铺，显示店铺名称和站点」。看到预期的店铺后，可以继续发[使用示例](#使用示例)。

### 升级

- **连接器版本**通过原安装渠道更新。连接器卡片有更新入口时按提示升级，试装用户从原试装渠道获取新版。更新后新开一个对话，查询一次店铺。
- **自定义 MCP**调用当前地址上的服务。LoopAds 服务更新后，新开对话即可验证。切换环境时，在 MCP 配置编辑器中修改 `loopads` 的 `url`，保存并对新环境重新授权。

### 切换账号与卸载

- **切换账号**时，在 LoopAds [断开旧授权](#授权与常见问题)，回到 WorkBuddy 重新连接，在浏览器选择另一个 LoopAds 账号。
- **通过连接器安装**时，在 WorkBuddy 打开 LoopAds 卡片并解绑。要移除已安装项，可以发送「卸载名为 LoopAds 的连接器」并按 WorkBuddy 提示操作。[WorkBuddy 连接器管理](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector)
- **手动添加 MCP**时，在 MCP 管理中删除 `loopads`，也可以在 JSON 编辑器里仅删除 `mcpServers.loopads` 并保存。要立即撤销服务器上的授权，同时在 LoopAds [断开该连接](#授权与常见问题)。

## 使用示例

| 想做什么 | 可以直接发送的消息 |
| --- | --- |
| 查看店铺 | 用 LoopAds 列出我有权限访问的 Amazon 店铺，显示名称和站点。 |
| 查广告数据 | 查询指定店铺美国站最近 7 个完整自然日的 SP 广告花费，显示日期、币种和数据覆盖。 |
| 查经营数据和报表 | 查询指定店铺的销售额和 Sessions，并列出可以读取的 SP-API 销售流量报表。 |
| 申请新报表 | 给指定店铺申请一份已结束日期的 SP 广告活动日报，返回报表 ID 和当前状态。 |
| 研究关键词 | 用卖家精灵查 Amazon 美国站 `mini pc` 的相关词，列出前三个词。 |
| 管理广告 | 查看指定 SP 活动的预算。生成每日预算增加 1 个账户币种单位的预览，显示前后差异。 |
| 看告警和权限 | 列出指定店铺的 SP 告警规则，再查看我在该店铺的权限。 |

修改 SP 广告时，客户端会生成预览。打开 LoopAds 确认页核对实际对象和差异，点击确认后才会提交广告操作。新报表异步生成，可以用原报表 ID 查询进度。

## 授权与常见问题

- **授权到期或想撤销。** 在相同环境的 LoopAds 打开「设置 → 已连接的应用」，找到 Codex 或 WorkBuddy，点击「断开」。每个连接单独管理。普通授权固定有效 30 天，期间客户端可以后台刷新短期访问令牌。到期后在客户端重新连接，并在 LoopAds 网页重新授权。
- **GitHub 拉取失败。** 先运行 `git ls-remote https://github.com/octer-ai/loopads-plugins.git refs/heads/feat_test`，确认能读取测试分支。如果 GitHub 提示仓库不可见或权限不足，检查运行 Codex 的机器上用于 Git 的账号。
- **升级后仍提示填 API Key。** 检查是否安装了 `feat_test` 的 OAuth 版本，或者是否还启用了旧的同名 MCP 配置。确认使用测试站地址，然后重新连接。
- **授权后看不到预期的店铺。** 核对授权页上的 LoopAds 域名、企业和账号，再确认该账号拥有目标店铺的权限。切换账号后新开会话重新查询。

<details>
<summary>维护者：构建、校验和发布</summary>

### 构建与校验

```sh
python3 scripts/check_endpoints.py feat_test
python3 scripts/package.py --environment test
```

分别构建和验证测试、生产版本。生产工作树用 `check_endpoints.py main` 校验，构建时用 `--environment production`。ZIP 默认输出到 `dist/`。Codex 用户从 GitHub 安装。WorkBuddy ZIP 通过开放平台提交，审核通过并发布后才出现在对应的分发入口。更新连接器包时递增版本，并保持两个平台的 manifest 版本一致。[WorkBuddy 连接器发布规范](https://open.workbuddy.cn/docs/connector)

### 从测试发布到生产

从最新 `main` 建立发布分支，并合入 `feat_test`。

```sh
git fetch origin
git switch -c release/loopads-plugins origin/main
git merge --no-ff --no-commit origin/feat_test
```

1. 将 [Codex MCP 配置](plugins/loopads/.mcp.json)、[WorkBuddy MCP 配置](workbuddy/loopads/mcp.json) 和 [WorkBuddy OAuth 配置](workbuddy/loopads/connector-meta.json) 的三个地址都设为 `https://loopads.octer.cn/mcp`。
2. 执行 `python3 scripts/check_endpoints.py main`，提交并向 `main` 开 PR。等待分支地址校验通过后，以 **Create a merge commit** 合并。
3. 验证生产 OAuth 和客户端授权后，更新上方的可用状态及生产安装入口。WorkBuddy 生产包按开放平台流程发布。

</details>
