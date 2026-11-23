---
name: loopads-sp-ad-operations
description: 为 LoopAds 用户创建或修改 Amazon Sponsored Products 广告组合、活动、广告组、商品广告、竞价、投放及否定投放，并进行预览确认和回执核对。
---

# SP 广告操作

1. 使用 `loopads_list_stores` 已核实的店铺范围和 `loopads_describe_ad_operations`。用 `loopads_list_ad_entities` 或 `loopads_get_ad_entity` 确认实际对象及当前状态。新建广告先用 `loopads_list_ad_products` 确认可投 ASIN/SKU。用户要看 Amazon 建议价时用 `loopads_get_bid_suggestions`。
2. 对照用户目标填写操作。名称匹配多个对象、变更金额币种不清楚、或要创建和启用但初始状态不明确时，请用户明确。新建关联对象时按组合、活动、广告组、广告或投放的真实依赖顺序组织，使用同批的创建引用。
3. 调用 `loopads_preview_ad_changes`。呈现对象、当前值、调整值、数量、币种和可见影响，再给出 `approval_url`。用户在 LoopAds 确认页明确确认。文本里的“同意”可以说明意图，实际确认状态以工具回执为准。
4. 用 `loopads_get_change` 查询。需要找回已发起的计划时用 `loopads_list_changes`。用户放弃仍待确认的计划时可调用 `loopads_cancel_change`。逐项汇报成功、失败、依赖跳过和待核对。处于待核对时继续跟踪原 ID；计划过时后取得新差异，再按用户意图准备新计划。

常用输出包括店铺和站点、变更范围、当前状态、待确认链接或关键逐项结果。执行结果以 `change_id` 对应的最新回执为准。只有用户明确的预算、竞价及状态才能进入批准计划。
