---
name: loopads-market-research
description: 按 Amazon 站点挖掘关键词、反查 ASIN、分析竞品、保存本店 ASIN 的核心词，并查询 Amazon 自然排名、广告排名及采集进度。
---

# Amazon 市场研究

1. 确定用户关注的站点、关键词或 ASIN。研究公开 ASIN 使用公开查询上下文；用户说“我店铺的所有商品”时先用 `loopads_list_stores` 选店，然后由工具按用户有权访问的商品展开。
2. 市场数据按任务选用 `loopads_research_keywords`、`loopads_research_reverse_asin` 或 `loopads_research_competitors`。需要更具体的数据、筛选或排序时，用 `loopads_describe_research` 核对站点能力，再使用 `loopads_query_sellersprite_data` 查具体证据。
3. 要配置核心词时，用 `loopads_list_core_keywords` 读取指定 ASIN 的已保存词和版本。用户明确了店铺、ASIN、操作及词表后，用 `loopads_update_core_keywords` 增加、删除或替换该 ASIN 的词。回复实际保存的词。市场研究结果可作为候选，只有用户选定的词进入店铺配置。
4. 查指定词或已配置核心词的自然位和广告位时，用 `loopads_query_keyword_ranks` 传准确的关键词和 ASIN。用户要求实时或指定邮编时传入要求，核对实际观测地区和时间。
5. 有异步结果时记录 `query_id`，用 `loopads_get_research_query` 或 `loopads_get_keyword_rank_query` 跟踪和分页。已有结果过旧时，按用户的更新要求和能力发起刷新。服务等待或无法确认任务状态时，告知当前状态和原查询 ID。

上报站点、来源、观测时间及覆盖。区分自然位和广告位；同一商品多次可见时按工具结果保留不同观察。搜索已覆盖但未出现、采集尚未完成或源数据不可用，分别说明。卖家精灵估计值与 Amazon 实际观察分别呈现。
