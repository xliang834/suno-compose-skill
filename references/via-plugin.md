# 插件通道 / Via-plugin channel

> 版本：2026-12-03 骨架。本文件记录「用 agent 自带的 Suno 插件（API / MCP / 工具）做同一件事」
> 的路径，与 `SKILL.md` 的浏览器路径**并列**，不互相覆盖。

## 这个文件解决什么问题

`SKILL.md` 是按浏览器实操写的：选择器、hover、Lexical 注入、键盘派发。组员 agent 可能自带
一个更完整的 Suno 插件，走的是 API 或工具调用——两条通道的坑完全不同，混写会让两边都失真。
所以：**浏览器通道留在正文，插件通道集中在这里**，靠矩阵的「通道」列区分。

### 歌词生成与已有歌词（T4，通道 plugin）

- 证据等级 `documented-by-plugin`。2026-12-03 查阅 Suno 插件 0.1.0 的 `audio_create` 和 `audio_lyrics_alignment` 工具定义。
- `audio_create` 的 Simple 接收 `description`，由 Suno 写词和风格后生成歌曲。Custom 接收自备的 `lyrics`，可附 `style` 和 `title`。把 `style` 同 `description` 提交会返回 400。
- Simple 适合把起草歌词和作曲合为一次。要先审稿或逐句控制文本，用自己的歌词走 Custom。按工具说明，Suno 登录时每次生成两首并扣歌曲额度，具体扣点 `unknown`。
- 当前工具列表中未见独立的歌词起草、改写或回填工具。`audio_lyrics_alignment(id)` 的输出是已有音频内的歌词和逐词时序。
- 网页历史参照为 [Suno v4 发布文档](https://suno.com/blog/v4)（2024-11-19），它记录 Custom 歌词弹窗中的 Write with Suno → ReMi，可填写想写的内容。[Android Custom 帮助](https://help.suno.com/en/articles/3726721)（2025-12-19）列出自行填词和由 Suno 生成两种方式。
- 2026-12-03 匿名只读访问 [Create](https://suno.com/create) 跳到登录页。当前网页版本、写词入口、可选语言与风格、结果回填及独立写词额度均为 `unknown`。未发起歌词或歌曲生成。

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

## 实测记录（等 T9 填写）

> 还没有任何实测记录。**不要凭印象填写。**

| 日期 | 能力 | 通道 | 结果 | 消耗 |
| --- | --- | --- | --- | --- |
| — | — | — | — | — |

## 关联

- 任务：`docs/tasks.zh.md` / `docs/tasks.en.md` 的 T9「插件通道实测」。
- 台账：`docs/capability-matrix.md`（通道 + 证据等级两列）。
