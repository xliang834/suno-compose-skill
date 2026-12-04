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

## Persona 与 Voice（T2，通道：plugin）

- 证据 `documented-by-plugin`。2026-12-03 查阅 Suno 插件 `0.1.0` 的 `voices_list` 和 `voices_start` schema。
- `voices_list(collection, query, cursor, limit)` 分页列出 `own` 或 `loved`。曲目生成、Speech、Cover、Extend 的 schema 接收返回条目的 `voice_id`。API key 调用列表返回 403。
- `voices_start()` 返回 Suno 的用户自验入口。验证完成后由列表发现已就绪的 Voice。API key 调用返回 409。创建资格、额度、失败后的重试行为为 `unknown`。验证由用户在 Suno 完成。
- 浏览器对照（2026-12-03 读取，应用构建版本 `unknown`）。[Persona 帮助页](https://help.suno.com/en/articles/3484161) 记录从曲目的 More Actions → Create → Make Persona 建立，默认公开，可切为私密。Custom 选择 Persona 会填充风格，Persona 可跨歌复用。[Voices FAQ](https://help.suno.com/en/articles/11362433) 记录 Create 表单的 Style Personas 后来移入 Voices。
- [Voices 产品页](https://suno.com/voices) 说明自定义 Voice 需本人验证且归本人使用，Pro／Premier 支持，Free 有限开放。[定价页](https://suno.com/pricing) 将 Free 的 Voices 标为未包含。Free 实际资格和 Persona 的 Free 可用性为 `unknown`。定价页把 Persona 列为 Pro 功能，2024 年的[发布说明](https://suno.com/release-notes/introducing-personas) 只描述早期开放。
- 对他人 Cover／Extend 中的新唱段，[Voices FAQ](https://help.suno.com/en/articles/11362433) 与[产品页](https://suno.com/voices) 对能否保留原 Voice 的描述不同。Persona 在 Cover／Extend 的复用和生成行为为 `unknown`。
- 只读入口观察 `observed`（2026-12-03，匿名 Suno 网页，构建版本 `unknown`）。访问 `/create` 和 `/me/personas` 均跳到登录页。登录后的菜单与试用为 `unknown`。

## 实测记录（等 T9 填写）

> 还没有任何实测记录。**不要凭印象填写。**

| 日期 | 能力 | 通道 | 结果 | 消耗 |
| --- | --- | --- | --- | --- |
| — | — | — | — | — |

## 关联

- 任务：`docs/tasks.zh.md` / `docs/tasks.en.md` 的 T9「插件通道实测」。
- 台账：`docs/capability-matrix.md`（通道 + 证据等级两列）。
