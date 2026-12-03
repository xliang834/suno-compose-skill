# 能力台账 / Capability Matrix

> 版本：Suno v6 UI，2026-11 观察。界面会变，结论以现场证据为准。
>
> This table is the **only source of truth** for "what this skill covers". Every claim must carry
> evidence (file:line or a test date), and anything unverified must stay `unknown`.
> 结论冲突时不要覆盖：在 "Diff notes" 里保留两种观察。

## 怎么用

1. 组员的 agent 先用内置 Suno 插件做只读盘点，再逐行对照本表。
2. 只标 `covered` 的域可以直接引用；`partial` 要写清缺哪一步；`missing` / `unknown` 是任务来源。
3. 认领任务后改对应文件，并更新本行的 Status / Evidence / Owner。

## 状态定义

| 状态 | 含义 |
| --- | --- |
| `covered` | 有可执行步骤 + 已验证的边界说明 |
| `partial` | 主流程有，但边界、失败路径或参数面不完整 |
| `missing` | 本仓库完全没写，但属于 Suno 界面可做 |
| `unknown` | 我们没验证过，且没有可靠来源；禁止写成结论 |
| `n/a` | 不属于本仓库范围（如下载、破解付费墙） |

## 台账

| 能力域 / Domain | 现状 | 证据 | 内置插件类型 | 插件能否做 | 差异备注 | 负责人 | 状态 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 文生歌（Create → Simple/Advanced） | covered | `SKILL.md:12-15` | unknown | unknown | 免费版与 v6 模型差异只在额度层验证过 | maintainers | stable |
| 歌词生成（Suno 自带歌词 AI） | missing | — | unknown | unknown | 待 T4 | — | open |
| 风格与元标签（Style 六要素） | covered | `SKILL.md:55-59` | unknown | unknown | 元标签是概率性提示 | maintainers | stable |
| Cover（保原曲换风格） | covered | `SKILL.md:38-42` | unknown | unknown | 单次 Cover 不做段落演变 | maintainers | stable |
| Remix（切换音频源） | covered | `SKILL.md:39` | unknown | unknown | 入口在 clip 的 Remix 按钮 | maintainers | stable |
| Extend（分段延伸） | covered | `SKILL.md:44-49` | unknown | unknown | 时长 = 延续段本身 | maintainers | stable |
| Get Full Song（整链合并） | covered | `references/modes.md` | unknown | unknown | 合并按钮在 hover 区 | maintainers | stable |
| Replace Section（局部重写） | covered | `references/modes.md` | unknown | unknown | 只能按自动分段选，需 Pro | maintainers | stable |
| Persona / Voice | missing | — | unknown | unknown | 待 T2；可能与账号绑定，注意不要记录个人 Voice | — | open |
| Stems 分轨 | missing | — | unknown | unknown | 待 T3；需付费 | — | open |
| Lyrics AI / 歌词工具 | missing | — | unknown | unknown | 待 T4 | — | open |
| Playlist 与分享 | missing | — | unknown | unknown | 待 T6 | — | open |
| Speech / Visuals 模式 | partial | `SKILL.md:13-14` | unknown | unknown | 只提到入口，没验证行为 | — | open |
| 批量与队列（批量生成/排程） | missing | — | unknown | unknown | 改名已覆盖，批量生成未验证 | — | open |
| 额度与定价 | partial | `SKILL.md:15` | unknown | unknown | 2026-11 快照，会变；待 T7 复核 | — | open |
| 账号与登录（Google OAuth） | covered | `SKILL.md:24-29` | unknown | unknown | webdriver 缓解是经验值 | maintainers | stable |
| API / 插件面（端点、参数、限额） | unknown | — | unknown | unknown | 待 T8；只记端点与限额，不记密钥 | — | open |
| 跨工具适配（ego-browser ↔ Playwright/CDP） | partial | `references/tool-adapters.md` | n/a | n/a | 首版对照表，待各工具实测 | maintainers | open |

## Diff notes（冲突与待裁决）

| 日期 | 能力域 | 观察 A | 观察 B | 裁决 |
| --- | --- | --- | --- | --- |
| — | — | — | — | — |

## 更新记录

- 2026-12-03：首版台账，18 个能力域；新增 `references/tool-adapters.md`。
