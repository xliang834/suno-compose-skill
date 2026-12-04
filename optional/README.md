# optional/ — 可执行扩展

这个目录是本仓库唯一允许放可执行代码的地方。规范见 `docs/execution-layer.zh.md` / `.en.md`；
两个默认，对所有脚本生效：**默认只读**、**默认不花钱**。

## 现有内容

| 文件 | 作用 | 会不会花额度 |
| --- | --- | --- |
| `smoke.mjs` | 全链路只读自检：静态一致性、证据链接、Suno 匿名边界、可选真实浏览器 | 不会（全部 GET） |
| `plugin-probe.md` | 给自带 Suno 插件的 agent 的只读探测清单与记录模板 | 不会（禁止调用生成类工具） |

## smoke.mjs

```bash
node optional/smoke.mjs            # 静态 + 网络
node optional/smoke.mjs --offline  # 只跑静态（无网络时用）
node optional/smoke.mjs --browser  # 额外驱动真实浏览器（需 playwright + chromium）
node optional/smoke.mjs --json     # 机器可读报告
```

它回答两个问题：**文档还自洽吗**（frontmatter、引用、版本戳、矩阵等级、证据链接），
**环境还能用吗**（suno.com 是否可达、匿名访问是否仍跳登录页、`navigator.webdriver` 缓解是否生效）。

- 退出码 0 = 没有硬失败；`warn` 表示需要人看一眼（例如本机连不上 suno.com，或某条证据链接过期）。
- 若输出 `network.suno — unreachable from this machine`，说明是**网络出口问题**而不是仓库问题：
  在能直连 suno.com 的机器上重跑即可。
- 它永不登录、永不上传、永不生成——任何一次提交都该被当成 bug。
