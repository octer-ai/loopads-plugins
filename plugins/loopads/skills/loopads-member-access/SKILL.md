---
name: loopads-member-access
description: 查询自己的 LoopAds 店铺与商品权限，或者按已授权管理员的明确指令修改成员的角色、店铺和 ASIN 授权。
---

# 成员授权

1. 查看个人权限时使用省略成员 ID 的 `loopads_get_member_access`。用户委派管理任务时，用 `loopads_list_members` 找到唯一成员，并使用 `loopads_get_member_access` 读取实际角色、授权和版本。成员重名时请用户选择。
2. 用 `loopads_list_assignable_stores` 和需要时的 `loopads_list_assignable_products` 查看当前操作者可授予该成员的范围。将父 ASIN 和精确 ASIN 分开呈现。提交范围的粒度跟随用户指定的范围，未指定的授权逐项保留。
3. 指令明确后通过 `loopads_update_member_access` 提交指定成员、读取到的版本和实际要更新的范围。按结果报告已保存的角色及店铺、商品授权。重试同一次请求时沿用原幂等键。

权限不足、版本冲突或成员归属变化时，按工具结果处理。版本冲突发生后重新读取实际授权，根据用户原指令判断哪些修改仍适用。由服务端校验委派范围。
