---
name: loopads-store-alerts
description: 查询、创建、修改和启停 LoopAds 的 SP 店铺阈值告警，查看规则、状态和历史事件证据。
---

# SP 店铺告警

1. 使用 `loopads_list_stores` 确定店铺和站点。调用 `loopads_list_alert_capabilities` 查看可配置指标、主体和频率；用 `loopads_list_alert_subjects` 确定监控对象。需要绑定通知渠道时通过 `loopads_list_alert_channels` 获取状态与用户设置入口。
2. 取现有配置时用 `loopads_list_alert_rules` 和 `loopads_get_alert_rule`。从用户指令解析对象、指标、阈值、统计窗口、检查频率和通知方式。阈值以能力目录的单位填写。缺少必要取值时请用户补充。
3. 指令明确后调用 `loopads_apply_alert_rule`，按工具返回报告规则 ID、实际状态、下一次检查时间和保存结果。修改或启停使用读取到的版本，发生冲突时重新读取实际规则。重试同一次请求时沿用原幂等键。
4. 用 `loopads_list_alert_events` 和 `loopads_get_alert_event` 查询实际告警。分别报告触发时间、当前恢复状态、证据和通知渠道。规则已启用表示可以监控，实际触发以事件为准。
