---
name: loopads-advanced
description: Read LoopInsight reports, run a store inspection, or manage a Sponsored Products optimization task through LoopAds MCP.
---

## Choose the LoopAds workflow

- Resolve the Amazon store and marketplace with `loopads_list_stores`. Keep that scope for follow-up calls. Use `loopads_get_capabilities` to check availability and the requirements for the chosen optimization type.
- For an existing LoopInsight report, list published reports first. Use its `report_id` and the requested report type to read the exact edition. Cite the data period and provided report link. For Amazon Ads or Selling Partner API reports, use the Amazon report workflow.
- Start a store inspection when the user asks for one. Keep the returned `inspection_id` and use the inspection detail tool to check results. If a run is still in progress, tell the user how to refer to it later. Published reports can be read even when optimization review is incomplete.
- Start optimization with the requested SP campaign, optimization type and mode. Use the store capability response to collect any required anchor fields. Keep the returned `task_id` and use the optimization detail tool to read its latest evaluation. Direct the user to the returned LoopAds page for questions, proposals and approvals.

## Handle submissions and approvals

Use one idempotency key per intended inspection or optimization submission. Reuse that key and the same arguments after a transport failure. Read the latest version before changing automatic inspection settings or controlling an optimization task. If the version changed, read the current state before deciding whether to retry.

Share the LoopAds approval link for actual ad changes. When pausing or stopping a task returns `requires_browser`, tell the user which action still needs completion in LoopAds.
