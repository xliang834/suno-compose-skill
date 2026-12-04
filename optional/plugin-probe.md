# 插件通道探测（只读，零额度）

> Version: 2026-12 / Suno MCP 0.1.0 工具面

给「agent 自带 Suno 插件」的人用：用一次只读探测，把台账里 `documented-by-plugin` 的行升级成
`observed`。所有调用都只读，**不生成、不消耗 credits**；任何要花钱的动作必须先问用户。

## 探测清单（按顺序，全部只读）

| # | 调用 | 观察什么 | 能升级哪一行 |
| --- | --- | --- | --- |
| 1 | 列出插件暴露的全部工具名与 schema | 工具总数、命名、必填参数 | `API / 插件面` → `observed` |
| 2 | `account_usage()` | 各额度池名称与余量字段 | `额度与定价`（插件侧）→ `observed` |
| 3 | `library_list(limit=3)` | 返回条数、字段（id/title/duration/tags） | `插件通道` → 复验 |
| 4 | `visuals_models()` | 模型数、计价单位（按次 / 按秒） | `Visuals 模型与额度目录` → 复验 |
| 5 | `audio_covers_create` / `speech_create` / `stems_create` 等**只读 schema** | 参数是否与 `references/via-plugin.md` 一致；省略歌词时的默认行为 | `Cover 歌词`、`Speech 生成` 行只升级「参数面」部分 |

**禁止**：任何 `*_create` 的真的提交、`audio_download`、`*_replace`、账户设置写入。探测阶段一律不调用。

## 记录格式（贴进 PR / issue）

```text
插件：Suno MCP <版本>／<宿主>（如 Codex）
日期：2026-12-xx
1) 工具数：N，其中生成类 M，只读类 K
2) account_usage 字段：plan=?, credits=?, <其它池>=
3) library_list(limit=3) → 3 条，字段：…
4) visuals_models → 5 个模型（3 图 / 2 视频），计价单位：…
5) schema 差异（与 via-plugin.md 对照）：无 / 见下
   …
```

## 升级规则

- 只读观察到的事实 → 该行证据等级 `documented-by-plugin → observed`，证据写「2026-12-xx 只读调用 / 插件 <版本>」。
- 有计费或有副作用的结论（Stems 实际扣点、Speech 归属哪个额度池、Persona 生成费用）必须真的跑一次并**先经用户同意**，跑完才能升 `verified`，且在 `Diff notes` 保留与网页端不一致之处。
- 探测结果同时写进 `references/via-plugin.md` 的对应小节，矩阵只留一行摘要。
- 探测完跑 `node optional/smoke.mjs`（静态部分不依赖网络）与 `npm run check`，再按 PR 模板提交。
