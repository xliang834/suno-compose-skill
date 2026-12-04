# 能力台账 / Capability Matrix

> 版本：Suno v6 UI，2026-11 观察；2026-12 增加「执行通道」与「证据等级」两列。
> This table is the **only source of truth** for "what this skill covers". Every claim must carry
> evidence (file:line or a test date), and anything unverified must stay `unknown` / `none`.
> 结论冲突时不要覆盖：在 "Diff notes" 里保留两种观察。

## 怎么用

1. 组员的 agent 先用内置 Suno 插件做只读盘点，再逐行对照本表。
2. 只标 `covered` 且证据等级 `verified` 的域可以直接引用；`partial` 要写清缺哪一步；
   `missing` / `unknown` 是任务来源。
3. 认领任务后改对应文件，并更新本行的 现状 / 证据 / 证据等级 / 负责人。
4. **新增行必须写「执行通道」**（尤其插件盘点产出的行）：
   - `browser`：ego-browser / Playwright / CDP 操作 DOM；
   - `plugin`：agent 内置的 Suno 插件 / 工具；
   - `api`：Suno HTTP 接口（端点与限额，不含凭据）。
   - 同一能力两条通道都验证过，写 `browser + plugin`。
5. **证据先分级，再决定能写在哪**：插件自述只能进本表与 `references/via-plugin.md`，
   **不得**当成结论写进 `SKILL.md` 正文。

## 状态定义

| 状态 | 含义 |
| --- | --- |
| `covered` | 有可执行步骤 + 已验证的边界说明 |
| `partial` | 主流程有，但边界、失败路径或参数面不完整 |
| `missing` | 本仓库完全没写，但属于 Suno 界面可做 |
| `unknown` | 我们没验证过，且没有可靠来源；禁止写成结论 |
| `n/a` | 不属于本仓库范围（如下载、破解付费墙） |

## 证据等级

| 等级 | 含义 | 能写进哪里 |
| --- | --- | --- |
| `none` | 没有证据 | 只能写 `unknown` |
| `documented-by-plugin` | 插件自带文档 / 自述 / 工具 schema，**未经我们实跑** | 本表 + `references/via-plugin.md` |
| `observed` | 至少一次实跑观察，未复验 | 本表 + `references/via-plugin.md`，措辞标注「观察一次」 |
| `verified` | 多次或跨会话复验，含失败路径 | 本表 + `SKILL.md` / `references/*.md` 正文 |

## 台账

| 能力域 / Domain | 现状 | 通道 | 证据等级 | 证据 | 内置插件类型 | 插件能否做 | 差异备注 | 负责人 | 状态 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 文生歌（Create → Simple/Advanced） | covered | browser | verified | `SKILL.md:12-15` | unknown | unknown | 免费版与 v6 模型差异只在额度层验证过 | maintainers | stable |
| 歌词生成（Suno 自带歌词 AI） | missing | browser | none | — | unknown | unknown | 待 T4 | — | open |
| 风格与元标签（Style 六要素） | covered | browser | verified | `SKILL.md:55-59` | unknown | unknown | 元标签是概率性提示 | maintainers | stable |
| Cover（保原曲换风格） | covered | browser | verified | `SKILL.md:38-42` | unknown | unknown | 单次 Cover 不做段落演变 | maintainers | stable |
| Remix（切换音频源） | covered | browser | verified | `SKILL.md:39` | unknown | unknown | 入口在 clip 的 Remix 按钮 | maintainers | stable |
| Extend（分段延伸） | covered | browser | verified | `SKILL.md:44-49` | unknown | unknown | 时长 = 延续段本身 | maintainers | stable |
| Get Full Song（整链合并） | covered | browser | verified | `references/modes.md` | unknown | unknown | 合并按钮在 hover 区 | maintainers | stable |
| Replace Section（局部重写） | covered | browser | verified | `references/modes.md` | unknown | unknown | 只能按自动分段选，需 Pro | maintainers | stable |
| Persona / Voice | partial | plugin | documented-by-plugin | `references/via-plugin.md`：T2（2026-12-03，Suno 插件 0.1.0） | API/MCP | Voice 列表、启动验证，生成字段 `voice_id` | Persona 跨歌复用有官网文档；Free 资格与 Cover／Extend 仍 `unknown` | Codex | open |
| Stems 分轨 | missing | unknown | none | — | unknown | unknown | 待 T3；需付费 | — | open |
| Lyrics AI / 歌词工具 | missing | browser | none | — | unknown | unknown | 待 T4 | — | open |
| Playlist 与分享 | missing | browser | none | — | unknown | unknown | 待 T6 | — | open |
| Speech / Visuals 模式 | partial | browser | observed | `SKILL.md:13-14` | unknown | unknown | 只看到入口，未验证行为 | — | open |
| 批量与队列（批量生成/排程） | missing | unknown | none | — | unknown | unknown | 改名已覆盖，批量生成未验证 | — | open |
| 额度与定价 | partial | browser | observed | `SKILL.md:15` | unknown | unknown | 2026-11 快照，会变；待 T7 复核 | — | open |
| 账号与登录（Google OAuth） | covered | browser | verified | `SKILL.md:24-29` | unknown | unknown | webdriver 缓解是经验值 | maintainers | stable |
| API / 插件面（端点、参数、限额） | partial | plugin | documented-by-plugin | 2026-12-03 / Suno 插件 0.1.0；可见 59 项工具 schema，输入、扣点和拒绝见 `references/via-plugin.md` T8 | API/MCP | 有工具契约 | 直接 HTTP 访问条件、未披露费率与运行级差异 unknown | Codex | open |
| 跨工具适配（ego-browser ↔ Playwright/CDP） | partial | browser + playwright | observed | `references/tool-adapters.md` | n/a | n/a | 首版对照表，待各工具实测 | maintainers | open |
| 插件通道（via-plugin 记录机制） | partial | plugin | documented-by-plugin | `references/via-plugin.md` | any | — | 骨架已定，实测待 T9 | maintainers | open |

## Diff notes（冲突与待裁决）

| 日期 | 能力域 | 观察 A | 观察 B | 裁决 |
| --- | --- | --- | --- | --- |
| 2026-12-03 | Cover 歌词 | Suno v6 UI / 2026-11：网页设源会把 ASR 填入歌词框（`references/upload-and-login.md`） | Suno 插件 0.1.0：`audio_covers_create` 省略歌词默认器乐，指定 `voice_id` 仍会唱 | 两条通道分别保留，插件行为待复验 |
| 2026-12-03 | Extend 时长 | Suno v6 UI / 2026-11：Duration 控制延续段长度（`references/modes.md`） | Suno 插件 0.1.0：`duration` 为 15–360 秒目标；`continue_at` 相对输入片段 | 实际生成长度 unknown |
| 2026-12-03 | 站内源 Extend 链 | Suno 插件 0.1.0 随附 `make-a-song` 技能称站内源要回网站合并 | 同版 `audio_extensions_create` 与 `audio_full_song` schema 称 Suno 登录且有 remix 权限即可合并，站内源更早的祖先不计入 20 段 | 运行结果 unknown；保留两份说明 |
| 2026-12-03 | Replace Section | Suno v6 UI / 2026-11 有按段重写；[Suno MCP 帮助](https://help.suno.com/en/articles/14551361)（2026-11-18）概述 MCP 可调整片段 | Suno 插件 0.1.0 的 `audio_edit` 为资料编辑，`audio_create` 有参考音频提示词编辑，未暴露按起止时间选区的字段或专用工具 | 是否复现网页语义及扣点 unknown |
| 2026-12-03 | Voice 免费档 | [Suno Voices 产品页](https://suno.com/voices) 写 Free 有限开放 | [Suno 定价页](https://suno.com/pricing) 表格写 Free 不含 Voices | 实际资格 `unknown`，两页构建版本 `unknown` |
| 2026-12-03 | Voice 在他人 Cover／Extend 中延续 | [Suno Voices FAQ](https://help.suno.com/en/articles/11362433) 写允许 remix 时原 Voice 可出现在衍生作品 | [Suno Voices 产品页](https://suno.com/voices) 写他人 remix 的新声段使用 Suno Voice | 实际生成 `unknown`，帮助页 2026-03-26，产品页构建版本 `unknown` |

## 更新记录

- 2026-12-03：首版台账，18 个能力域；新增 `references/tool-adapters.md`。
- 2026-12-03：第二版，增加「执行通道」与「证据等级」两列、证据分级规则、插件通道行；新增 `references/via-plugin.md` 与 T9。
