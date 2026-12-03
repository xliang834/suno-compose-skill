# AGENTS.md — suno-compose-skill（中文）

> English source: [AGENTS.md](./AGENTS.md)

这是一个**知识仓库**，不是产品。它唯一的交付物是一份技能：教 agent 安全、正确地操作
Suno（suno.com）。任何编辑本仓库的 agent（Codex、DSH、Claude…）都遵循本文件。

## 仓库结构

- `SKILL.md` 是唯一内容源：运行时注册为 `suno-compose` 技能，也能直接当技能目录用。
- `references/*.md` 是按需加载的专题附录。
- `index.js` / `cordis.patch.yml` / `package.json` 是 DSH bundle 外壳：读 `SKILL.md` 并调用
  `ctx.skills.register()` 注册。里面没有任何 Suno 逻辑。
- `optional/` 是唯一允许放可执行扩展的地方，规则见 `docs/execution-layer.zh.md`。

## 你的角色

你是协作的工程师 agent。你可能自带 Suno 集成（API 插件、浏览器 MCP、原生技能）。你的任务是用它
**验证并补全**本仓库的知识。产出是散文、表格和证据，不是臆测的 Suno 功能。

## 硬规则（违反即回滚）

1. **先问再花额度。** 任何生成、编辑、下载、Replace Section 或付费 API 调用，必须先得到用户明确
   同意。默认只给只读方案。
2. **不下载、不转存。** 不下载、不镜像、不离线分析 Suno 产物；也不要提议这么做。
3. **不写密钥。** 不提交 cookie、token、key 或账号标识。凭据只走运行时环境变量；`optional/` 脚本
   只写变量名，不写值。
4. **每条结论都要证据：** 日期 + 界面版本 + 你观察到的现象，例如 `> 版本：Suno v6 / 2026-11`。
   证据要分级：`documented-by-plugin`（插件文档/自述，未实跑）→ `observed`（实跑一次）→ `verified`
   （复验过，含失败路径）。只有 `verified` 能当结论写进 `SKILL.md`，其余只进矩阵或
   `references/via-plugin.md`。
5. **实时校验，不猜选择器。** 运行时读 DOM（`getBoundingClientRect`、`aria-*`）。验证不了就把该行
   标 `unknown`，不要写成确定句。
6. **不静默覆盖冲突结论。** 把分歧记进 `docs/capability-matrix.md` 的「差异备注」，两种观察都保留。
7. **不要擅自重构 bundle 外壳**（`index.js`、`cordis.patch.yml`、exports），先开 issue 并得到维护者同意。
8. **文件保持可移植。** 不出现个人主目录路径（示例写法用 `C:/Users/<name>`）、机器专属绝对路径、
   仓库 owner 以外的个人标识。

## 阅读顺序（第一次进仓库）

1. `SKILL.md`
2. `references/` 全部
3. `docs/capability-matrix.md`
4. `docs/tasks.zh.md`

## 工作流

1. **盘点（只读）。** 列出你自带 Suno 集成的动作、参数、限制、拒绝范围。不执行任何花额度的调用。
2. **对照。** 与 `docs/capability-matrix.md` 逐行比对，产出表格：能力 / 本仓库现状 / 插件类型 /
   能否做 / 差距。贴到 issue 或 PR 讨论里。
3. **认领任务。** 在 `docs/tasks.*.md` 里选一个开放的 T 任务，在 issue/PR 标题里写明。一任务一分支：
   `feat/<域>-<简称>`。
4. **动笔。** 只改一个内容源（`SKILL.md` 或某个 `references/*.md`）并更新矩阵行。不要为未验证的行为
   留骨架，不要留占位符。
5. **自检。** `npm run check` 必须通过：frontmatter、locale JSON、bundle patch、每个 reference 都被
   `SKILL.md` 引用、每个 reference 顶部有版本戳。
6. **提 PR。** 用 `.github/PULL_REQUEST_TEMPLATE.md`，附上对照表和 check 输出。

## 完成定义

- 新增能力用 ≤ 40 行说清，带证据和边界。
- 矩阵行已更新（状态 + 证据 + 负责人）。
- `CHANGELOG.md` 的 Unreleased 下有记录。
- `npm run check` 全绿。

## 文件地图

| 路径 | 作用 |
| --- | --- |
| `SKILL.md` | 技能正文（中文） |
| `references/prompting.md` | 提示词、元标签、Exclude Styles、上传坑 |
| `references/modes.md` | Cover / Remix / Extend / Full Song / Replace 语义 |
| `references/upload-and-login.md` | OAuth、Lexical 注入、Duration、布局坑 |
| `references/tool-adapters.md` | ego-browser 操作 → Playwright / CDP 对照 |
| `docs/capability-matrix.md` | 能力台账，「我们覆盖了什么」的唯一出处 |
| `docs/tasks.*.md` | 可认领任务 T1–T9 |
| `docs/onboarding.*.md` | 组员上手步骤与可复制提示词 |
| `docs/execution-layer.*.md` | `optional/` 可执行扩展的规则 |
| `index.js` | 把 `SKILL.md` 注册为运行时技能 |
