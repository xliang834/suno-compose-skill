# 组员上手：用你的 Codex agent 补全这个技能

> 版本：2026-12-03。适用于「你的 agent 自带 Suno 插件」的情况。

## 0. 你会得到什么

仓库是公开的：<https://github.com/xliang834/suno-compose-skill>。
它是一份「怎么操作 Suno」的技能知识库，DSH 里安装后就是 `suno-compose` 技能，
Codex 里可以直接当参考文档读。

你的任务是：用你 agent 里内置的 Suno 插件做**只读盘点**，对照出我们没写到的能力，
然后按任务单把内容补进仓库、提 PR。**不要自己生成歌、不要下载、不要花额度。**

## 1. 五步上手

```powershell
# ① 克隆（Windows）
git clone https://github.com/xliang834/suno-compose-skill
cd suno-compose-skill
node scripts/check.mjs        # 应输出 check ok
```

```bash
# ① 克隆（macOS / Linux）
git clone https://github.com/xliang834/suno-compose-skill
cd suno-compose-skill
node scripts/check.mjs
```

② **让 agent 读契约**：在 Codex 会话里第一句就说：

> 读仓库根的 AGENTS.md，然后按它的工作流开始。

如果你的 Codex 版本不自动读取 `AGENTS.md`，这句话就是兜底；每次都先确认它读到了。

③ **只读盘点**（复制整段）：

> 你现在是 suno-compose-skill 仓库的协作 agent。请先做只读盘点：列出你内置的 Suno 插件能做
> 哪些动作（工具名、参数、额度影响、限制与拒绝场景），**不要执行任何生成或写操作**。
> 然后读 SKILL.md 与 references/，对照 docs/capability-matrix.md 给出差异表：
> 能力 / 本仓库现状 / 插件类型（api|browser|unknown）/ 插件能否做 / 差距。
> 输出为表格，不要改文件。

④ **认领任务**：从 `docs/tasks.zh.md` 里挑一个（例如 T4 歌词生成），在 issue 或 PR 标题写 `T4: ...`。

⑤ **动笔与提交**：

```bash
git switch -c feat/lyrics-ai
# 改指定文件（每个任务只改一个内容源 + 矩阵行）
npm run check
git add -A && git commit -m "docs: T4 补歌词生成能力"
git push -u origin feat/lyrics-ai
gh pr create --fill   # 或用网页开 PR
```

## 2. 写之前必须知道的边界

| 规则 | 说明 |
| --- | --- |
| 额度 | 任何生成/编辑/付费调用前先问用户；默认输出只读方案 |
| 下载 | 不下载、不转存、不提议下载 Suno 产物 |
| 密钥 | 不提交 cookie/token；脚本只写环境变量名 |
| 证据 | 每条结论带日期 + 界面版本 + 观察到的现象 |
| 冲突 | 和现结论不一致时不要覆盖，记进矩阵的 Diff notes |
| 路径 | 不写个人主目录路径（`C:/Users/...`）；用 `~` 或 `%USERPROFILE%` |

## 3. 你的 agent 自带插件，怎么用才对

- **先问能力，再动手**：很多 Suno 插件是 API 型，能做的事和网页 UI 不完全一样。先要它列出
  「动作 / 参数 / 额度 / 限制」，这一步不花钱。
- **UI 与 API 的差异本身就是知识**：把它记进矩阵的「内置插件类型」和「差异备注」。
- **不要让它替你写代码**：这个仓库是知识库，唯一代码是插件外壳；执行层的东西放 `optional/`
  并先读 `docs/execution-layer.zh.md`。
- **测不了就标 unknown**：带着证据的 unknown 比编出来的结论有用。
- **插件自述先分级**：插件文档/自述里写的先记 `documented-by-plugin`，只进矩阵和
  `references/via-plugin.md`；授权实跑一次升 `observed`；复验过才能升 `verified` 并写进 `SKILL.md`。

## 4. 提交前自检清单

- [ ] `npm run check` 全绿
- [ ] 只改了一个内容源 + 矩阵对应行（+ CHANGELOG Unreleased）
- [ ] 每条新结论都有证据（日期/版本/现象）
- [ ] 新结论标了证据等级（`documented-by-plugin` / `observed` / `verified`），只有 `verified` 进了正文
- [ ] 没有个人路径、账号、token
- [ ] 没花额度、没下载
- [ ] PR 标题以任务号开头（`T4: ...`）

## 5. 遇到问题

- 先看 `AGENTS.md` 的硬规则与工作流，再看 `docs/capability-matrix.md` 的状态定义。
- 仍不确定就在 issue 里问，附上你已经观察到的证据。
