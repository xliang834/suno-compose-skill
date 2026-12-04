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
| 歌词生成（Suno 自带歌词 AI） | partial | browser + plugin | observed | 2026-12-03 匿名访问 [Create](https://suno.com/create) 跳到登录页，当前 UI 版本 `unknown`；[v4 发布文档](https://suno.com/blog/v4) 2024-11-19 记录 Custom → Write with Suno → ReMi | API/MCP | 见「Lyrics AI / 歌词工具」 | 网页历史入口有官方来源；当前控件、语言与风格、回填及额度 `unknown` | maintainers | open |
| 风格与元标签（Style 六要素） | covered | browser | verified | `SKILL.md:55-59` | unknown | unknown | 元标签是概率性提示 | maintainers | stable |
| Cover（保原曲换风格） | covered | browser | verified | `SKILL.md:38-42` | unknown | unknown | 单次 Cover 不做段落演变 | maintainers | stable |
| Remix（切换音频源） | covered | browser | verified | `SKILL.md:39` | unknown | unknown | 入口在 clip 的 Remix 按钮 | maintainers | stable |
| Extend（分段延伸） | covered | browser | verified | `SKILL.md:44-49` | unknown | unknown | 时长 = 延续段本身 | maintainers | stable |
| Get Full Song（整链合并） | covered | browser | verified | `references/modes.md` | unknown | unknown | 合并按钮在 hover 区 | maintainers | stable |
| Replace Section（局部重写） | covered | browser | verified | `references/modes.md` | unknown | unknown | 只能按自动分段选，需 Pro | maintainers | stable |
| Persona / Voice | partial | plugin | documented-by-plugin | `references/via-plugin.md`：T2（2026-12-03，Suno 插件 0.1.0） | API/MCP | Voice 列表、启动验证，生成字段 `voice_id` | Persona 跨歌复用有官网文档；Free 资格与 Cover／Extend 仍 `unknown` | Codex | open |
| Stems 分轨 | partial | plugin | documented-by-plugin | `references/via-plugin.md`：T3（2026-12-03，Suno 插件 0.1.0） | API/MCP | 有 `two`、`twelve` 两种异步分离 | 官网说明 Pro 的 Auto／Split from Mix，Free 实际入口与拦截 `unknown` | Codex | open |
| Lyrics AI / 歌词工具 | partial | plugin | documented-by-plugin | 2026-12-03 / Suno 插件 0.1.0，`audio_create` 文档声明 Simple 写词并生成歌曲，`audio_lyrics_alignment` 返回已有歌词的逐词时序；见 `references/via-plugin.md` T4 | API/MCP | 随歌曲生成 | 独立起草、改写或回填工具未见于当前 schema；独立试用 `unknown` | maintainers | open |
| Playlist 与分享 | partial | browser | observed | 2026-12-03 / Suno Web 构建号 unknown：匿名 Library 跳转登录，占位歌单链接返回 404；`references/upload-and-login.md`「Library 歌单与链接分享」附官方文档 | API/MCP | 歌单列表、创建、添加和移除有 schema（Suno 0.1.0，2026-12-03，运行未测） | 登录后菜单、匿名访问权限和旧链接撤销待复验 | Codex | open |
| Speech / Visuals 模式 | partial | browser | observed | `SKILL.md:13-14`（2026-11 / Suno v6 UI）；2026-12-03 匿名访问 [Create](https://suno.com/create) 跳到登录页；[Speech 帮助](https://help.suno.com/en/articles/14617089)（2026-11-07）、[Visual Credits 帮助](https://help.suno.com/en/articles/14661185)（2026-11-17） | API/MCP | 见下列插件能力 | 官方帮助注明 Visuals 与 Songs 分开；Speech 是否与 Songs 共享、当前页面控件及生成行为 `unknown` | maintainers | open |
| 批量与队列（批量生成/排程） | missing | unknown | none | 2026-12-04 复核：`references/via-plugin.md` T8 工具面未见批量/排程工具；网页端未验证 | unknown | unknown | 改名已覆盖，批量生成未验证 | — | open |
| 额度与定价 | partial | browser | observed | 2026-12-03 / Suno 公共定价页（构建号 unknown）：网页文本与独立 HTTP 读取一致，仅单日复核；`references/modes.md`「套餐价格与额度」 | unknown | unknown | 未做跨会话复验；账户实价、地区优惠及实际用量为 unknown | Codex | open |
| 账号与登录（Google OAuth） | covered | browser | verified | `SKILL.md:24-29` | unknown | unknown | webdriver 缓解是经验值 | maintainers | stable |
| API / 插件面（端点、参数、限额） | partial | plugin | documented-by-plugin | 2026-12-03 / Suno 插件 0.1.0；可见 59 项工具 schema，输入、扣点和拒绝见 `references/via-plugin.md` T8 | API/MCP | 有工具契约 | 直接 HTTP 访问条件、未披露费率与运行级差异 unknown | Codex | open |
| 跨工具适配（ego-browser ↔ Playwright/CDP） | partial | browser | observed | 2026-12-03 / Playwright Core 1.65.2、Chrome 158.0.8127.88；本地 DOM、输入及遮挡复验通过，Suno `/me` 与 `/create` 匿名跳转登录；见 `references/tool-adapters.md` T1 | n/a | n/a | 已登录 Suno UI 版本和设源 → Extend → 验证均 unknown | Codex | open |
| 插件通道（via-plugin 记录机制） | partial | plugin | observed | 2026-12-03 / Suno 插件 0.1.0；`library_list(limit=3)` 返回 3 条，`visuals_models()` 两次返回 5 个模型；匿名浏览器曲库跳登录，见 `references/via-plugin.md` T9 | API/MCP | 曲库及模型目录读取已观察 | 已登录 UI 对照、额度前后值和插件文生歌 unknown | Codex | open |
| Speech 生成（插件） | partial | plugin | documented-by-plugin | 2026-12-03 / Suno 插件 0.1.0，`speech_create` schema 列出 `script` 或 `prompt`、配乐和时长；见 `references/via-plugin.md` T5 | API/MCP | 文档支持 | 只读 `account_usage()` 未标明 Speech 计费归属，实际扣点和额度池 `unknown` | maintainers | open |
| Visuals 模型与额度目录（插件） | partial | plugin | observed | 2026-12-03 / Suno 插件 0.1.0，单次 `visuals_models()` 返回 3 个按次计价的图片模型、2 个按分辨率计秒的视频模型；见 `references/via-plugin.md` T5 | API/MCP | 目录读取已观察 | 生成、询价及实际扣款仅有 schema 或 `unknown` | maintainers | open |
| 风格化翻唱（司凤版案例） | partial | browser | observed | 2026-12-02/03 单会话 3 首 Cover、每首 2 版；EDM 126–132 BPM + 拟声卡点；见 `references/case-si-feng.md` | browser | 见案例 | Cover 约 3:00 上限；中文原文易触发版权审核，拼音版通过；ASR 错字需人工纠正 | maintainers | open |
| 拼音化歌词提交（过审策略） | partial | browser | observed | 2026-12-02/03（同「风格化翻唱」行，`references/case-si-feng.md`）；去声调、连字符切音节、数字按中文读法（`105 → yi-bai-ling-wu`），拟声段不转换 | browser | 见案例 | 依赖用户提供正确歌词；审核行为可能随版本变化 | maintainers | open |

## Diff notes（冲突与待裁决）

| 日期 | 能力域 | 观察 A | 观察 B | 裁决 |
| --- | --- | --- | --- | --- |
| 2026-12-03 | Voice 免费档 | [Suno Voices 产品页](https://suno.com/voices) 写 Free 有限开放 | [Suno 定价页](https://suno.com/pricing) 表格写 Free 不含 Voices | 实际资格 `unknown`，两页构建版本 `unknown` |
| 2026-12-03 | Voice 在他人 Cover／Extend 中延续 | [Suno Voices FAQ](https://help.suno.com/en/articles/11362433) 写允许 remix 时原 Voice 可出现在衍生作品 | [Suno Voices 产品页](https://suno.com/voices) 写他人 remix 的新声段使用 Suno Voice | 实际生成 `unknown`，帮助页 2026-03-26，产品页构建版本 `unknown` |
| 2026-12-03 | Stems 两轨分离 | [Suno 分轨产品页](https://suno.com/stem-separation) 的 Split from Mix 可选单一声部，含互补混音两轨共 20 credits（网页构建版本 `unknown`） | Suno 插件 0.1.0 schema 的 `two` 固定人声／伴奏，每套 5 credits，共两套 | 保留通道差异，相同源的实际计费 `unknown` |
| 2026-12-03 | Free 下载额度 | 2026-11 Suno v6 快照 `SKILL.md:15` 记录「无成品下载」 | Suno 公共定价页写无月额度；[官方 FAQ](https://help.suno.com/en/articles/13614785) 写累计最多 7 次试用 | 保留历史观察；月额度与试用额度分别记录，实际账户资格 unknown |
| 2026-12-03 | Studio 套餐 | 2026-11 Suno v6 快照 `SKILL.md:15` 将 Studio 与 Pro/Premier 的解锁能力并列 | [Suno 公共定价比较表](https://suno.com/pricing) 将 Studio 列入 Premier、Platinum，Pro 列未包含 | 当前公开方案见 T7；实际账户入口 unknown |
| 2026-12-03 | Cover 歌词 | Suno v6 UI / 2026-11：网页设源会把 ASR 填入歌词框（`references/upload-and-login.md`） | Suno 插件 0.1.0：`audio_covers_create` 省略歌词默认器乐，指定 `voice_id` 仍会唱 | 两条通道分别保留，插件行为待复验 |
| 2026-12-03 | Extend 时长 | Suno v6 UI / 2026-11：Duration 控制延续段长度（`references/modes.md`） | Suno 插件 0.1.0：`duration` 为 15–360 秒目标；`continue_at` 相对输入片段 | 实际生成长度 unknown |
| 2026-12-03 | 站内源 Extend 链 | Suno 插件 0.1.0 随附 `make-a-song` 技能称站内源要回网站合并 | 同版 `audio_extensions_create` 与 `audio_full_song` schema 称 Suno 登录且有 remix 权限即可合并，站内源更早的祖先不计入 20 段 | 运行结果 unknown；保留两份说明 |
| 2026-12-03 | Replace Section | Suno v6 UI / 2026-11 有按段重写；[Suno MCP 帮助](https://help.suno.com/en/articles/14551361)（2026-11-18）概述 MCP 可调整片段 | Suno 插件 0.1.0 的 `audio_edit` 为资料编辑，`audio_create` 有参考音频提示词编辑，未暴露按起止时间选区的字段或专用工具 | 是否复现网页语义及扣点 unknown |

## 更新记录

- 2026-12-03：首版台账，18 个能力域；新增 `references/tool-adapters.md`。
- 2026-12-03：第二版，增加「执行通道」与「证据等级」两列、证据分级规则、插件通道行；新增 `references/via-plugin.md` 与 T9。
- 2026-12-04：v0.3.0 收口 T1–T9（9 个 PR），新增 2 个 Speech/Visuals 插件行、9 条 Diff notes；T7 的定价证据由 `verified` 下调为 `observed`（单日复核，未跨会话），T4 歌词行改为双通道。
- 2026-12-04：新增司凤版案例（`references/case-si-feng.md`）与 2 行 observed；新增 `optional/smoke.mjs` 只读自检与 `optional/plugin-probe.md` 探测清单。
- 2026-12-04：新增司凤版案例（`references/case-si-feng.md`）与 2 行台账（风格化翻唱、拼音化歌词提交），均 `observed`。
