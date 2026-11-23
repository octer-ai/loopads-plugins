# LoopAds

LoopAds 通过 Codex 插件和 WorkBuddy 连接器提供 Amazon 数据及广告工具。两端共用 LoopAds `/mcp` 与同一套 Skills。

## 安装

- Codex 从这个仓库的 marketplace 安装 **LoopAds**。在解压后的 Codex 包根目录运行 `codex plugin marketplace add ./` 和 `codex plugin add loopads@loopads-plugins`，也可以在添加 marketplace 后从客户端插件目录选择 LoopAds。从 LoopAds 的「设置 → API Key」创建密钥，并让启动客户端的进程读取 `LOOPADS_API_KEY`。
- WorkBuddy 在连接器中安装 **LoopAds**，按提示填写在 LoopAds 创建的个人 API Key。连接器包通过开放平台提交审核，客户端验证需有可安装的版本。可以为两个客户端分别创建 Key，并在 LoopAds 单独撤销。 [WorkBuddy 连接器规范](https://open.workbuddy.cn/docs/connector)

## 打包与测试

使用 Python 3 运行 `python3 scripts/package.py --environment test`。生成的 Codex ZIP 包含 marketplace 根目录，WorkBuddy ZIP 以连接器文件为根。使用 `--environment production` 生成生产配置。两端的 Skills 以 `plugins/loopads/skills/` 为源。

当前联调首先验证在两个真实安装包中配置各自测试 Key、列出有权访问的店铺、撤销其中一把 Key 后另一端仍可读取。安装渠道和业务能力以 LoopAds 环境的实际发布与验收记录为准。
