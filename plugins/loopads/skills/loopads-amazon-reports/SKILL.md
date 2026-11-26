---
name: loopads-amazon-reports
description: 查询 LoopAds 的 Amazon SP 广告或经营数据，比较周期，读取已采集报表，或者向 Amazon 申请新报表并跟踪、读取和下载。
---

# Amazon 数据和报表

1. 通过 `loopads_list_stores` 找到目标店铺和站点。若用户已明确选定店铺，沿用已验证的范围。需要确认该店铺是否支持某项操作时，查看 `loopads_get_capabilities`。遇到权限或来源授权问题时，使用 `loopads_get_context` 核对并说明需要采取的动作。
2. 广告数据用 `loopads_describe_ads_metrics` 核对数据集、维度、指标和归因，再用 `loopads_query_ads_metrics` 取数。经营数据用 `loopads_describe_sp_api_metrics` 核对数据集、维度和指标，再用 `loopads_query_sp_api_metrics` 取数。将相对日期换算到站点日期，比较结果采用一致维度、单位和适用的归因规则，汇总时保留授权范围和数据覆盖。
3. 用户需要 Amazon 报表时，按需要的内容选择 Ads 或 SP-API。查已有报表用 `loopads_list_reports` 定位后调用 `loopads_read_report`。明确要求新报表时，用 `loopads_list_report_types` 核对来源、类型及参数，再用 `loopads_request_report` 直接提交。报表类型和来源必须匹配。同一次申请发生请求中断时，保留原幂等键。
4. 保存 `report_id`。调用 `loopads_get_report` 时按服务建议的等待间隔。需要更长时间时把 ID、状态和下一步交给用户。就绪后用 `loopads_read_report` 取得分析所需的行。需要筛选后的 CSV 时设置 `format=csv`，有多页时按顺序合并。
5. 客户端需要完整 CSV 或 JSONL 时，向 `loopads_get_report_download` 提供 `report_id` 和 `format`，再用 `resources/read` 读取返回的 URI。如果客户端没有资源读取能力或文件超过上限，可以分页读取 CSV。用户要自行下载时，传入 `delivery=browser`，并提供需要登录 LoopAds 的网页链接和有效期。

输出应列明店铺、站点、统计期间、来源和数据截止时间。提示报表未就绪、范围受限或归因未成熟。保留实际零值、缺失和无权三种语义。阅读长报表时按实际取得范围描述结果，使用 `next_cursor` 继续分页。
