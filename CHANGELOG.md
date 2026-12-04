# Changelog

## Unreleased

- 精简 `SKILL.md` 到 10 KiB 以内（10240 B）：合并第 13 节的重复表述、压缩第 14 节话术与几处措辞，规则一条未删。
- 新增 `references/case-si-feng.md`：司凤版（风格化「用力唱」翻唱）实战案例——风格与排除项、歌词三件套（结构标签 / 拟声 / 拼音化）、两种入口、Cover 时长与版权审核边界。
- `SKILL.md` 新增第 14 节「主动提议」：识别用户听歌/改风格的意图时，用一句话提议司凤版；提议零成本，生成前确认额度。
- 矩阵新增 2 行（风格化翻唱、拼音化歌词提交），标 `observed`。
- 新增 `optional/smoke.mjs`：零额度只读自检——静态一致性（引用/版本戳/证据等级/证据指针）、证据链接可解析性、Suno 匿名边界、可选真实浏览器（`navigator.webdriver` 与 SPA 空树）；`--offline` / `--json` / `--browser`。
- 新增 `optional/plugin-probe.md` 与改写 `optional/README.md`：自带 Suno 插件的 agent 用只读探测把 `documented-by-plugin` 行升 `observed`，禁止任何生成/计费调用。
- 修 `package.json` 的 UTF-8 BOM（DSH 安装校验用严格 `JSON.parse`，带 BOM 会被拒绝安装）；`check` 新增 BOM 检查。
- 2026-12-04 完成一次真实安装验证：`plugin_manager install_bundle` 在 Windows + DSH 上成功（依赖 `link:`、技能 runtime 注册），README 记录步骤与卸载方式。
- 安装后已知遮蔽（2026-12-04 实测）：已存在的 `~/.agents/skills/suno-compose` 会压过插件注册的同名 runtime 条目，旧正文胜出；**改名无效**（provider 按 frontmatter `name` 收录），须移出 `skills` 根目录。移出后复验通过：`base directory` 指向仓库，正文含第 14 节与 `references/case-si-feng.md`。
- `docs/capability-matrix.md` 补两行证据指针（批量与队列、拼音化歌词提交）；`optional/smoke.mjs` 的 `matrix.evidence` 规则改为「有日期或有来源指针」。

## 0.3.0 — 2026-12-04

首个协作批次：T1–T9 由组员 agent 在能力台账上补齐「插件通道」知识，由维护者统一收口（合并 9 个 PR 的贡献，内容不变，冲突在集成分支解决）。

- T1：修正 Playwright 映射，记录本地输入／遮挡复验与 Suno 匿名入口的登录边界。
- T2：记录 Persona 与 Voice 的入口和插件参数，并登记免费档与 remix 说明差异。
- T3：记录 Stems 分轨的网页入口、套餐门槛及插件输出和计费差异。
- T4：记录歌词生成的历史网页入口、插件 Simple/Custom 的取舍及待验证的网页回填与额度。
- T5：补充 Speech 生成契约、Visuals 模型目录实测及官方公布的 Visual Credits 边界。
- T6：补充 Library 歌单与链接分享的官方资料，并记录匿名 Library 与占位链接的只读结果。
- T7：复核官方定价及额度，记录 Platinum，并在矩阵保留 Free 下载与 Studio 套餐的历史差异。
- T8：记录 Suno MCP 0.1.0 工具、参数、额度与拒绝契约，保留跨通道差异。
- T9：记录插件曲库与 Visuals 模型目录的只读结果，以及匿名网页曲库的登录边界。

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
