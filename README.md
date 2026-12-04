# suno-compose-skill

[![check](https://github.com/xliang834/suno-compose-skill/actions/workflows/check.yml/badge.svg)](https://github.com/xliang834/suno-compose-skill/actions/workflows/check.yml)

用浏览器自动化做 Suno（suno.com）AI 音乐创作的一套**实操经验**，打包成 DSH 插件 + 可独立使用的技能文件。

> 社区经验整理，与 Suno 官方**无任何关联**。文中界面结论基于 2026-11 的 Suno v6；Suno 随时会改 UI、额度与价格，执行前请用 DOM 实时校验选择器。

## 它是什么

| 形态 | 用法 |
| --- | --- |
| DSH 插件（bundle） | 安装后自动向 DSH 技能目录注册 `suno-compose`（runtime 来源，模型与用户都可调用） |
| 纯技能目录 | 把仓库 clone 到 `~/.dsh/skills/` 或 `~/.agents/skills/` 下，`SKILL.md` 直接生效 |

仓库根目录的 `SKILL.md` 是**唯一内容源**：插件入口 `index.js` 在运行时读取它并解析 frontmatter，不会出现两份正文。

## 安装

**作为 DSH 插件**（推荐）：

```bash
# 在 DSH 中执行，target 指向本仓库绝对路径或打包好的 tgz
plugin_manager install_bundle /path/to/suno-compose-skill
```

安装后可在插件管理里看到「Suno 作曲技能」，禁用它即回滚，不改动其它配置。

> 2026-12-04 在 Windows + DSH 上实测：依赖以 `link:D:/.../suno-compose-skill` 写入 profile，
> 技能通过 `ctx.skills.register()` 注册为 runtime 层条目；`plugin_manager remove_bundle` 可完整卸载。
> 注意 `package.json` 不能带 UTF-8 BOM——DSH 安装校验用严格 `JSON.parse`，带 BOM 会报
> `Unexpected token '﻿'` 并回滚；`npm run check` 已包含 BOM 检查。

**作为普通技能**：

```powershell
git clone https://github.com/xliang834/suno-compose-skill "$env:USERPROFILE\.dsh\skills\suno-compose-skill"
```

若同一台机器上已存在同名技能副本（`~/.agents/skills/suno-compose` 或 `~/.dsh/skills/...`），
2026-12-04 实测：旧副本会压过插件注册的同名 runtime 条目，目录里只剩旧正文。
**改名不够**——provider 按 `SKILL.md` frontmatter 的 `name` 收录，把目录改成 `suno-compose.bak` 仍在扫描根下，
照样胜出；必须把它**移出 `skills` 根目录**（例如 `~/.agents/suno-compose.bak`）。移出后目录立即切到插件版，
装完用下面的办法确认来源：

```text
让 agent 调 skill 工具，看返回的 <skill_resources>
Base directory for this skill: D:/DSH/UCUG2603/suno-compose-skill   ← 插件版本，正确
Base directory for this skill: C:/Users/<name>/.agents/skills/suno-compose  ← 被旧副本遮蔽
```

> 验证方法：安装一个只注册**全新技能名**的临时 bundle，目录立刻出现该技能（说明 runtime 注册链路正常）；
> 用它注册 `suno-compose` 则不会取代旧副本——这条边界已写入 README，不再重复踩。
> 2026-12-04 复验：旧副本移出 `~/.agents/skills` 后，`base directory` 变为仓库路径，正文含第 14 节与
> `references/case-si-feng.md`。

## 覆盖内容

- 三页面（Create / Studio / Library）与免费版、Pro、Premier 的额度差异
- Google OAuth 风控下 `navigator.webdriver` 的缓解办法
- 设源（Library → More options → Remix → Cover）这条最稳路径，以及 Create 页 Browse 的失败原因
- Cover / Remix / Extend / Get Full Song / Replace Section 的真实语义，以及 Extend 的时长换算
- 歌词区「只认歌词」的代价：舞台指示会被唱出来
- Lexical 富文本歌词的 JSON 注入、Duration 的键盘事件派发、Exclude Styles 的 chips 原生 setter
- 折叠面板裁剪滑块、toast 遮挡、视口变化、one-shot 模式掉状态等交互坑
- 级联删除风险与 `_废稿_` 前缀隔离法
- 风格化翻唱（司凤版）：配方、拟声规则、拼音化过审、Cover 时长上限，以及「主动提议」话术

## 目录

```
SKILL.md                        技能正文（先读这个）
references/prompting.md         元标签、Style 公式、Exclude Styles、上传音频的坑
references/modes.md             五种模式语义、时长换算、付费墙
references/upload-and-login.md  登录、Lexical 注入、Duration、布局与稳定性
references/tool-adapters.md     ego-browser ↔ Playwright / CDP 映射
references/case-si-feng.md      司凤版案例：风格、拟声、拼音化、审核与时长边界
docs/capability-matrix.md       能力台账（唯一「覆盖了什么」的出处）
docs/tasks.{zh,en}.md           任务单 T1–T9
docs/onboarding.{zh,en}.md      新人五步上手 + 可复制 prompt
docs/execution-layer.{zh,en}.md optional/ 执行层规范
AGENTS.md / AGENTS.zh.md        协作者 agent 契约
index.js                        插件入口：读 SKILL.md → ctx.skills.register()
cordis.patch.yml                bundle 层：insert 本插件
locale/{zh,en}.json             插件管理界面文案
icon.svg                        原创图标
optional/                       唯一允许放可执行扩展的目录（默认空）
```

## 协作与贡献

- 给 agent 的契约：`AGENTS.md`（英文，Codex 等原生读取）；中文镜像 `AGENTS.zh.md`。
- 上手五步（含两段可直接粘贴的 prompt）：`docs/onboarding.zh.md`。
- 新增能力先登记：在 `docs/tasks.zh.md` 认领 T 编号 → 更新 `SKILL.md`/`references/` 与 `docs/capability-matrix.md` → `npm run check` → PR。
- PR 用模板填写「能力 diff」表与 check 输出；CI 会自动跑同样的校验。
- 硬规则：只读盘点先行、花额度先问、不下载 Suno 产物、不提交任何密钥。

## 开发

```bash
npm run check   # frontmatter / locale / bundle patch / 引用完整性 / 版本戳 / 隐私串
```

CI（`.github/workflows/check.yml`）在 push main 与 PR 上跑同一脚本。

## License

MIT © suno-compose-skill contributors

---

## English

A field guide to operating Suno with a browser-automation agent, shipped as a DSH bundle and as a plain skill directory.

- The repo root `SKILL.md` is the single source of truth; the plugin entry reads it at runtime and registers a `runtime` skill through the host skills service.
- Install as a bundle with `plugin_manager install_bundle <path>`, or clone into `~/.dsh/skills/` to use it as a normal skill.
- Covers prompting structure, Remix/Extend/Replace semantics, Lexical lyric injection, Duration keyboard control, layout traps, and paywalls.
- Not affiliated with Suno. Interface notes are versioned to the 2026-11 UI; verify selectors live before acting.
- Knowledge only: this repository never operates Suno on its own and never spends credits.

## Collaboration

- Agent contract: `AGENTS.md`; Chinese mirror: `AGENTS.zh.md`.
- Five-step onboarding with copy-paste prompts: `docs/onboarding.en.md`.
- Coverage ledger: `docs/capability-matrix.md`; claimable tasks: `docs/tasks.en.md`.
- Executable extras only under `optional/` and only under `docs/execution-layer.en.md`.
- PRs use the template (capability diff + check output); CI runs the same check.
