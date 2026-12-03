# 给组员 agent 的两段 prompt

> 用法：第一段先发，等它产出差异表、你（或组员）确认后再发第二段。都是原样复制即可。

## 第一段：只读盘点（不花额度）

```text
你现在是 suno-compose-skill 仓库的协作 agent。仓库地址：https://github.com/xliang834/suno-compose-skill
（你已被加为 collaborator；本地没有就 git clone，或从网页下载 zip 解压）。

先做三件事，全部只读：

1. 读仓库根的 AGENTS.md 全文（如果当前会话不会自动读取，就直接打开文件读），这是你必须遵守的契约。
2. 读 SKILL.md 与 references/ 下的所有文件（prompting / modes / upload-and-login / tool-adapters / via-plugin），
   再读 docs/capability-matrix.md 与 docs/tasks.zh.md。
3. 只读盘点你自带的 Suno 插件/集成：列出它支持的动作、参数、额度影响、限制与拒绝场景、以及它的类型
   （API / 浏览器自动化 / 其它）。

硬规则（违反即被回退）：
- 不要执行任何生成、编辑、下载、Replace Section 或花钱的调用；现在只允许读。
- 不要提交或输出任何 cookie、token、密钥、账号标识。
- 不要把插件实现代码抄进仓库。
- 每条结论必须带证据：日期 + 插件或界面版本 + 你实际观察到的现象；没验证的写 unknown，不要猜。
- 与仓库现有结论冲突时不要覆盖，记进矩阵的 Diff notes。

产出（只输出，不改任何文件）：
- 一张差异表，列：能力域 / 本仓库现状(covered|partial|missing|unknown) / 你的插件类型 / 插件能否做 / 差距 / 建议任务号(T1–T9)。
- 一个「证据等级」建议列：每条算 documented-by-plugin、observed 还是 verified。
- 最后用 5 行以内说明：你最建议先领哪个 T 任务，以及为什么。
```

## 第二段：领任务后动笔（做成 PR）

```text
盘点通过。现在按 AGENTS.md 的工作流动手，只做 T<编号>（把 <编号> 换成任务号，例如 T9）。

要求：
- 一任务一分支：feat/<域>-<简称>。
- 只改一个内容源（SKILL.md 或某个 references/*.md）+ 对应矩阵行 + CHANGELOG 的 Unreleased。
- 插件通道的内容写进 references/via-plugin.md，不要写成 SKILL.md 正文结论，除非证据等级已达 verified。
- 更新 docs/capability-matrix.md：现状、通道(browser|plugin|api)、证据等级、证据、负责人。
- 跑 npm run check，必须绿；不绿先修，不要绕过。
- 按 .github/PULL_REQUEST_TEMPLATE.md 发 PR，标题以任务号开头（T<编号>: <标题>），正文贴你的差异表和 check 输出。

过程中任何会花额度的动作，先停下来问我，并说明：要花多少、预期得到什么、失败了怎么办。
```
