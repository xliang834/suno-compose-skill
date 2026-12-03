# 插件通道 / Via-plugin channel

> 版本：2026-12-03 骨架。本文件记录「用 agent 自带的 Suno 插件（API / MCP / 工具）做同一件事」
> 的路径，与 `SKILL.md` 的浏览器路径**并列**，不互相覆盖。

## 这个文件解决什么问题

`SKILL.md` 是按浏览器实操写的：选择器、hover、Lexical 注入、键盘派发。组员 agent 可能自带
一个更完整的 Suno 插件，走的是 API 或工具调用——两条通道的坑完全不同，混写会让两边都失真。
所以：**浏览器通道留在正文，插件通道集中在这里**，靠矩阵的「通道」列区分。

## 何时写进来

- 插件能做、而浏览器路径明显更脆（批量、参数化、长任务）；
- 插件行为与 UI 不一致（值得记下来的差异本身就是知识）；
- 你想知道「这件事该走插件还是走 UI」。

## 每条能力的记录格式（≤ 15 行）

```markdown
### <能力名>（通道：plugin / api）

- 工具 / 端点：`<toolName>` 或 `<METHOD> <path>`（**不写凭据、不写完整 base URL**）
- 输入 / 输出：必填参数、返回字段、异步还是同步
- 额度影响：每次消耗；是否有 dry-run / 试运行
- 限制与拒绝场景：常见错误、断点
- 与 UI 的差异：同一个动作，UI 与插件结果/代价哪里不同
- 证据等级：documented-by-plugin | observed | verified（+ 日期 + 版本）
- 关联：矩阵行 / 任务号（如 T2）
```

## 三条硬规则（与 `AGENTS.md` 一致）

1. **不抄实现。** 插件是闭源的就只记调用契约；`optional/` 里只放我们自己的薄封装。
2. **未实跑的内容只能停在这里和矩阵里。** 想在 `SKILL.md` 写成结论，先升级到 `verified`。
3. **冲突进 Diff notes。** 插件与 UI 行为不一致时，两种观察都保留，由维护者裁决。

## 证据升级路径

`documented-by-plugin`（插件文档/自述，不花额度）
→ `observed`（一次授权实跑，记录日期、消耗、观察结果）
→ `verified`（复验 + 失败路径都写过）

升级一次就更新矩阵对应行的「证据等级」，并在下面补一段实测记录。

## Stems 分轨（T3，通道：plugin）

- 证据 `documented-by-plugin`。2026-12-03 查阅 Suno 插件 `0.1.0` 的 `audio_stems_create` 和 `audio_stems_retrieve` schema。
- `audio_stems_create(id, mode, idempotency_key?)` 异步启动。`two` 每套为人声与伴奏，`twelve` 每套为 12 个部件。两种模式各出两套，共 4／24 条音轨。
- `audio_stems_retrieve(id, group_id)` 查询，`pending` 后可能为 `complete`、`partial` 或 `error`。`partial` 表示部分音轨完成，每条音轨的 `audio_id` 指向曲库中的独立 clip。
- `two` 每套 5 credits，`twelve` 每套 25 credits，两套均完成人声轨时共 10／50 credits。以各套人声轨完成时计费，人声轨失败的套数不扣。启动前取得明确授权。
- 仅接受本人曲库内已完成且至多 16 分钟的歌曲，已有 stem 无法再次分离。需 `generate.stems`，API key 返回 403 `user_principal_required`。重复请求应保留 `idempotency_key`，相同键值换源或模式返回 409。
- 浏览器对照（2026-12-03 读官网，应用构建版本 `unknown`）。[帮助页](https://help.suno.com/en/articles/13925185) 记录 Workspace／Library → More Actions → Get Stems，Studio 时间线菜单 → Split Stems。[定价页](https://suno.com/pricing) 记 Free 不含分轨，Pro 有 Auto 与 Split from Mix，Premier／Platinum 再加 Advanced Split。
- [分轨产品页](https://suno.com/stem-separation) 写 Auto 最多 12 轨，50 credits。Split from Mix 可选单一声部，另得其余混音，两轨 20 credits。它与插件固定人声／伴奏的 `two` 在选择方式和计价单位上有差异。Free 登录后的菜单、拦截提示和扣点均为 `unknown`。

## 实测记录（等 T9 填写）

> 还没有任何实测记录。**不要凭印象填写。**

| 日期 | 能力 | 通道 | 结果 | 消耗 |
| --- | --- | --- | --- | --- |
| — | — | — | — | — |

## 关联

- 任务：`docs/tasks.zh.md` / `docs/tasks.en.md` 的 T9「插件通道实测」。
- 台账：`docs/capability-matrix.md`（通道 + 证据等级两列）。
