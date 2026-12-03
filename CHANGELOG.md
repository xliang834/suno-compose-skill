# Changelog

## 0.1.0 — 2026-12-03

- 首个版本：把 Suno 实操经验整理为 DSH bundle + 技能。
- `index.js` 在 apply 时读取 `SKILL.md`，解析 frontmatter 后通过 `ctx.skills.register()` 注册 runtime 技能（`modelInvocable` + `userInvocable`）。
- 内容拆分为 `SKILL.md`（决策与主流程）与 `references/{prompting,modes,upload-and-login}.md`（细节附录）。
- 附 `npm run check`：校验 frontmatter、locale JSON、bundle patch 与隐私串。
