# Changelog

## Unreleased

- T8：记录 Suno MCP 0.1.0 工具、参数、额度与拒绝契约，保留跨通道差异。
- T2：记录 Persona 与 Voice 的入口和插件参数，并登记免费档与 remix 说明差异。

## 0.2.1 — 2026-12-03

- 能力台账新增「执行通道」（browser / plugin / api）与「证据等级」（documented-by-plugin → observed → verified）两列。
- 新增 `references/via-plugin.md`：插件通道记录格式、三条硬规则、证据升级路径；新增矩阵「插件通道」行。
- `docs/tasks.{zh,en}.md` 新增 T9「插件通道实测」。
- `AGENTS.md` / `AGENTS.zh.md` / `docs/onboarding.*` 补证据分级规则：插件自述不得冒充已验证结论。
- `SKILL.md` 第 13 节与参考文件列表加入插件通道。

## 0.2.0 — 2026-12-03

- 新增协作者契约 `AGENTS.md`（英文）+ `AGENTS.zh.md`（镜像）：硬规则、阅读顺序、6 步工作流、完成定义。
- 新增 `references/tool-adapters.md`：ego-browser ↔ Playwright ↔ CDP 映射与陷阱。
- 新增 `docs/capability-matrix.md`：18 域能力台账（covered / partial / missing / unknown）。
- 新增 `docs/tasks.{zh,en}.md`：T1–T8 任务单（工具适配、Persona/Voice、Stems、Lyrics AI、Speech/Visuals、Playlist、额度复核、内置插件 API 面）。
- 新增 `docs/onboarding.{zh,en}.md` 与 `docs/execution-layer.{zh,en}.md`，以及 `optional/` 占位。
- 新增 CI `.github/workflows/check.yml`、issue 表单与 PR 模板。
- `scripts/check.mjs` 升级：引用完整性、版本戳、隐私正则（邮箱 / 机构域名 / token 前缀 / 真实 home 路径）。
- `SKILL.md` 新增第 13 节「能力边界（未知 = 未验证）」，参考文件列表加入 tool-adapters。

## 0.1.0 — 2026-12-03

- 首个版本：把 Suno 实操经验整理为 DSH bundle + 技能。
- `index.js` 在 apply 时读取 `SKILL.md`，解析 frontmatter 后通过 `ctx.skills.register()` 注册 runtime 技能（`modelInvocable` + `userInvocable`）。
- 内容拆分为 `SKILL.md`（决策与主流程）与 `references/{prompting,modes,upload-and-login}.md`（细节附录）。
- 附 `npm run check`：校验 frontmatter、locale JSON、bundle patch 与隐私串。
