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

### Speech（T5，通道 plugin）

- 证据等级 `documented-by-plugin`。2026-12-03 查阅 Suno 插件 0.1.0 的 `speech_create`。
- `script` 逐字朗读，`prompt` 让 Suno 写口播词，两者二选一。`style` 仅配 `script`，另有 `backing_music`、`voice_id` 和 `duration`（15–360 秒）。输出是异步音频片段，工具说明要求 Speech 授权。
- [Speech beta 官方帮助](https://help.suno.com/en/articles/14617089)（2026-11-07）列出 Create 中的 Simple 提示词、Advanced 的 Script 与 Tone，并注明网站向所有套餐提供 beta。同日只读 `account_usage()` 返回 `metered_features` 与 `suno_account.credits_remaining`，未提供可判定 Speech 扣点归属的字段。实际 Speech 扣点与 Songs 是否共用余额仍为 `unknown`。
- 2026-12-03 匿名访问 [Create](https://suno.com/create) 跳到登录页，当前网页版本与控件 `unknown`，本轮未发起 Speech 生成。

### Visuals（T5，通道 plugin）

- 证据等级 `observed`（仅目录）。2026-12-03 用 Suno 插件 0.1.0 只读调用 `visuals_models()`，返回 `defaults` 和 `models`。3 个图片模型有 `credits_per_generation`，2 个视频模型有 `credits_per_second`；默认项涵盖文生图、文生视频、图生视频。
- 证据等级 `documented-by-plugin`（生成契约）。`image_create(prompt,model,aspect)` 和 `video_create(prompt,model,duration_s,resolution,…)` 异步返回生成任务；视频说明为 5–15 秒。工具文档记载 `dry_run:true` 只询价，生成可遇到 400 `prompt_refused` 或 429 `moderation_limited`。
- [Visual Credits 官方帮助](https://help.suno.com/en/articles/14661185) 与 [Visuals 发布说明](https://suno.com/release-notes)（2026-11-17）注明图片、视频及会生成新视觉内容的编辑使用 Visual Credits，与 Songs 额度分开。本轮未执行询价、生成或编辑，实际扣款 `unknown`。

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

## 实测记录（等 T9 填写）

> 还没有任何实测记录。**不要凭印象填写。**

| 日期 | 能力 | 通道 | 结果 | 消耗 |
| --- | --- | --- | --- | --- |
| — | — | — | — | — |

## 关联

- 任务：`docs/tasks.zh.md` / `docs/tasks.en.md` 的 T9「插件通道实测」。
- 台账：`docs/capability-matrix.md`（通道 + 证据等级两列）。
