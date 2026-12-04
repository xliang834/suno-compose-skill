---
name: suno-compose
description: 在 Suno（suno.com）上做 AI 音乐创作与浏览器自动化：文生歌、上传音频做 cover/remix、Extend 分段延伸、Get Full Song 合并、Replace Section 局部编辑、批量改名，含 Google OAuth 风控登录、Lexical 歌词注入、Duration 键盘设置、折叠面板/滑块/toast 遮挡与付费墙等实测踩坑。当用户要在 Suno 创作、翻唱、remix 或自动操作 Suno 时使用。
---

# Suno 作曲与自动化操作

## 范围与免责
- 本技能是社区经验整理，与 Suno 无关联、非官方。Suno 的 UI、额度与定价随时会变；下文选择器与结论基于 2026-11 的 Suno v6 界面，执行前先用 `ego_js` + `getBoundingClientRect()` 实时校验元素，禁止盲点。
- 任何消耗 credits、下载次数或付费额度的动作（生成、下载、Replace Section、付费 API）**先向用户申请并拿到明确同意**；不要擅自在网站外下载、转存或分析产物。

## 0. 三页面与额度
- Create：写歌词 + 风格 → 生成；Studio：多轨 DAW（需 Premier）；Library（`/me`）：搜索、管理、改名、设源。
- Create 页：类型 Songs/Speech/Visuals，模式 Simple/Advanced，模型 v6-mini / v6-wild / v6-flagship。
- 免费版：50 credits/天、上传上限 8 分钟、无成品下载、Audio Influence 锁 25、无 Studio；Pro/Premier 解锁下载、分轨、Studio、Replace Section（价格与额度以官方页面为准）。

## 1. 开工硬规则（省时间）
1. **先设源，再改参数**：设源成功会用源 clip 的 ASR 转录覆盖歌词区（常带错字），必须 `Ctrl+A` + `Backspace` 清空后再填正确歌词。
2. **坐标实时算**：一律 `getBoundingClientRect()` 取中心点，不硬编码；窗口尺寸一变，控件坐标与可见性都会变。
3. **每步三步验证**：查元素 rect → 点中心 → 断言（`aria-valuenow` / `textContent` / `width>0`），不要点完就假设成功。
4. **先展开折叠面板**：「More Options」折叠时内部滑块被 `overflow:hidden` 裁剪，点击与拖动全部落空。
5. **有限额度先问**：见上文免责与第 11 节。

## 2. 登录（Google OAuth 风控）
- Suno 走 Google OAuth + passkey，会跳到 accounts.google.com；自动化浏览器默认 `navigator.webdriver === true`，Google 会跳 `signin/rejected`。
- 缓解：浏览器启动参数加 `--disable-blink-features=AutomationControlled`（Chromium 系；DSH 里是 ego-browser 的 `chromeArgs` 配置），重启后先断言 `navigator.webdriver === false` 再登录。
- `ego_snapshot` 对 Suno 这种重 JS 应用常返回空，改用 `ego_js` 读 DOM（截图辅助定位）。
- `ego_wait_for_human` 等人工时**必须显式传 `space`**（先 `ego_tabs` 查真实 space），否则可能解析到 about:blank 立即返回。
- 登录、人机验证、支付一律交给用户：说清要做什么，然后等待，不要猜密码、不要绕访问控制。

## 3. 设源（Cover / Remix / Extend 的入口，最稳路径）
1. 打开 Library（`/me`），在 `input[aria-label="Search"]` 输入部分歌名，等 1.5–2.5s。
2. 目标 `.clip-row` 的 `[aria-label="More options"]` → 菜单项文本以 `Remix` 开头 → 子菜单文本以 `Cover` 开头。
3. 成功标志：URL 变 `https://suno.com/create`，且出现 `[aria-label*="Change condition type"]`，值为 `Change condition type from Cover`。
- 备选（Create 页「+ Audio」→「Browse」）常点不出对话框，且对话框状态不跨调用、必须一个脚本内走完，优先级低于 Library 法。

## 4. 四种模式的关键语义
- **Cover**：保原曲核心（含唱法）换风格；单次 Cover 做不到段落级演变，Style 里写的「开头→中段→结尾」会被当成全局混合。
- **Remix**：点 clip 的 `[aria-label="Remix"]` 才是「切换音频源」，不是点 Play。
- **Extend**：分段延伸，每段独立换 Style 与唱法，是段落级编曲变化的标准解法；产物只含延续段本身，长度由 Duration 决定（源 1:20、想要 2:00 ⇒ 延续段设 0:40，不是 2:00）。
- **Get Full Song**：在延伸链最后一个 clip 上把整链合并成一条完整音频。
- 完整语义与时长换算见 `references/modes.md`。

## 5. Extend 分段流程
1. 设源，确认 `from Cover`。
2. 点 condition type 按钮 → 菜单展开（用真实鼠标 `move → down → up`）→ 点文本为 `Extend`、宽 30–200、高 10–60 的叶子项 → 确认值变 `from Extend`。
3. 点「Select All」→ Extend from 变为源结尾；按钮可能在视口外，先 `scrollIntoView`。
4. 改歌词 + 改 Style：纯器乐 ⇒ 歌词只放 `[Guitar Solo]`/`[Outro]` 空标签且 Style 写 `no vocals`；要人声 ⇒ 歌词写明确要唱的词且 Style 点名音色。两因缺一就会跑偏。
5. 点 `button[aria-label="Extend"]`（橙色大按钮），等 60–90s，`.clip-row` 顶部出现 `EXTEND 1`。

## 6. 歌词区只认歌词（最贵的一课）
- 歌词框里 `[Outro]` 等标签之后的**任何文字都会被当成歌词唱出来**，包括你写的舞台指示。
- 想让某段不唱词：描述放进 Styles，歌词框只放元标签或 `[Instrumental]` / `[End]`。

## 7. 提示词两层控制
- Style 字段 = 整首歌的总体风格（逗号分隔描述词，不带方括号）；歌词框元标签 = 段内结构、演奏、能量（`[Verse]` / `(Guitar Solo)` / `[Build Up]`）。
- Style 六要素：主曲风 + 子流派 + 情绪氛围 + 核心乐器 + BPM + 歌手音色；负面提示词用 `no ...`（如 `no EDM drops, no autotune`）。
- 元标签是概率性提示不是命令，跑偏就 Regenerate 或把措辞改简单。
- 元标签字典、Exclude Styles 的 chips 输入坑见 `references/prompting.md`。

## 8. Replace Section（Pro/Premier）
- 是**整段重写**（重新演唱 + 重新编曲），不是剪切或微调结尾；只能按 Suno 自动切分的段选择，无法任意框选最后 10–15 秒。
- Legacy 编辑器即使歌词写 `[Instrumental]` 也可能照常唱词；替代段长度可能失控（15s 选区生成成 33s），应用前核对替代时长，必要时 CROP 裁回。
- 每次消耗 4–5 credits：生成前先跟用户确认选区与预期。

## 9. 批量改名与清理
- Library 里 `[aria-label="Edit title"]` 默认宽度为 0、不可见：先 hover 到**标题文字本身**的中心（不是行中心），等约 900ms，查到 `width > 5` 后再点，然后 `Ctrl+A` → 输入新名 → `Enter`。
- **Move to trash 是级联删除**：删一个 clip 会连带删它的源 clip 与整条 Extend 链（源 → EXTEND n → FULL SONG 全没），且没有回收站、不可恢复。废稿不要删，用 `_废稿_` 前缀改名隔离即可。

## 10. 滑块与特殊输入
- Duration：展开 More Options → 点 Custom → 对 `[role="slider"][aria-label="Duration"]` 派发 `KeyboardEvent`（`PageDown` ±10s、`ArrowLeft/Right` ±1s、`Home`/`End` 到端点），事件间隔 50–60ms；拖动滑块、`ego_fill`、原生 setter 都无效。
- Exclude Styles 是 chips 型输入：只能用原生 setter 写 value + 派发 `input`/`change`；用键盘输入会把文字覆盖进 Style 字段。
- 实现代码见 `references/upload-and-login.md`。

## 11. 常见故障
- 页面退化成 about:blank：one-shot 模式下状态会丢，`page.reload` 后重走流程。
- 点击无反应，按顺序排查：toast 遮挡（等它超时消失）、元素在折叠面板里、视口尺寸变了。
- 菜单项用「文本 + 尺寸」过滤（如 `.hxc-menu-item` + `textContent.startsWith('Cover')` + `width > 100`），比找叶子节点或固定坐标稳。
- 已知失败路径直接跳过：Create 页 Browse 不弹框、拖 Duration 滑块、`ego_fill` 填 chips、JS click 菜单项。

## 12. 验证
- 生成后等 30–60s，`.clip-row` 顶部出现新行；核对时长、标题、类型（COVER / EXTEND n / FULL SONG）与风格标签。
- 每个动作后断言而不是假设：URL、aria 值、`textContent`、`width > 0`。

## 13. 能力边界（未知 = 未验证）
- 本技能只对 `docs/capability-matrix.md` 里标为 `covered` 的域负责；标 `missing` / `unknown` 的
  （歌词 AI、Persona/Voice、Stems、Playlist、内置插件 API 面等）不要凭印象回答，先查矩阵或实测。
- 每条 UI 结论都带界面版本与日期；选择器随 Suno 更新会失效，执行前用 DOM 实时校验。
- 与旧结论冲突时保留两种观察，登记到矩阵的 Diff notes，不要静默覆盖。
- 用非 ego-browser 的浏览器工具时，按 `references/tool-adapters.md` 做映射。
- 若你的 agent 自带 Suno 插件，按 `references/via-plugin.md` 记录插件通道；插件自述先记
  `documented-by-plugin`，实跑一次升 `observed`，复验后才可写进正文当结论。

## 14. 主动提议：风格化版本（司凤版）
- 当用户提到某首歌、想听某首歌、让你推荐歌单，或聊到「司凤 / 司风」「AI 翻唱」「用力唱」时，可以主动提议一句（不用等用户点名）：
  「要不要把《X》做成司凤版？粗砂男中音 + EDM 126–132 BPM、副歌拟声卡点那种。我先给方案和额度预估，你点头再提交。」
- 提议本身零成本；**生成前必须确认额度**（每次提交 = 2 个版本 = 10 credits），下载一律不做、也不提议。
- 配方（Style / Exclude Styles / 拟声规则 / 拼音化 / 时长上限 / 版权审核）见 `references/case-si-feng.md`；Cover 他人作品由用户自担版权。

## 参考文件
- `references/prompting.md`：元标签字典、Style 六要素、Exclude Styles、上传音频的坑（ASR 错字 / 标签误判 / 版本核对）。
- `references/modes.md`：Cover / Remix / Extend / Get Full Song / Replace Section 的完整语义与时长换算。
- `references/upload-and-login.md`：OAuth 风控、Lexical 歌词注入 JSON、Duration 键盘派发代码、布局与稳定性细节。
- `references/tool-adapters.md`：ego-browser 操作 → Playwright / CDP 映射，换工具时先读它。
- `references/via-plugin.md`：内置插件通道的记录格式、证据升级路径与实测记录表。
- `references/case-si-feng.md`：司凤版案例——风格/排除项、拟声规则、拼音化过审、Cover 时长与审核边界、主动提议话术。
- 能力台账与任务单：`docs/capability-matrix.md`、`docs/tasks.zh.md`。
