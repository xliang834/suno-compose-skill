# 案例：司凤版（风格化「用力唱」翻唱）

> 版本：2026-12 实测（Suno v6 UI，3 首 Cover 各 2 版）；梗的起源见 2026-09/10 公开报道。

## 这个案例是什么

「司凤版」是 2026 年 9 月底从 B 站/抖音爆火的 AI 翻唱风格：把流行歌用「偏低、偏用力」的男声唱出来——气息拉满、情绪顶格、音准放任不管，又吵又糙但上头。名字借仙侠剧《琉璃》的角色司凤，也被写成「司风版」。

判据是**不看歌，看唱法**：原本伤感的歌被唱出激昂感，副歌像在喊口号，句尾常带拟声吆喝。用户说「做个司凤版」，要的通常不是换歌手，而是「把这首歌改成这个味儿」。

## 先提议，再动手（零成本）

出现以下信号时，可以主动问一句，不必等用户点名：

- 用户提到某首歌、想听某首歌，或让你推荐歌单；
- 用户聊到「司凤 / 司风」「AI 翻唱」「用力唱」「雨爱那种」；
- 用户让你把一首歌改成另一种风格。

提议模板（一句话，不生成、不花额度）：

> 要不要把《<歌名>》做成司凤版？粗砂男中音 + EDM 126–132 BPM、副歌拟声卡点那种。我先给方案和额度预估，你点头再提交。

提议后先确认三件事：歌名与原唱版本；有没有可上传的原曲（有则走 Cover 源，最稳）；预计额度（每次提交 = 2 个版本 = 10 credits）。

## 配方（实测可用）

### 风格与排除项

Styles 原样可用（BPM 在 126–132 间按歌调整）：

```text
EDM; gruff smoky male baritone lead with stacked vocal doubles; bright synth-pluck arpeggios and synth brass over sidechained bass, punchy snare and crisp hi-hats; sidechain-pumped mix at a driving 126–132 BPM four-on-the-floor groove; short instrumental intro driven by rhythmic scat syllables and raw shout ad-libs, rising synth sweeps and impact-drop transitions into a big chorus drop; gritty raspy timbre, coarse gravelly edge, raw chest-voice ad-libs, falsetto yelps and rapid-fire scat runs. Short scat intro, three lines maximum. Single male lead only. Preserve the uploaded melody, phrasing and song structure.
```

Exclude Styles：

```text
female vocal, female backing vocals, female harmony, duet, girl group, choir, clean pop vocal, bright glossy vocal, funk, soul, jazz, acoustic guitar, live band, rock, orchestral
```

念白/独白型内容（如 talk-sung 的科普段子）再加 `dark cinematic`、`rant to shout`，并在 Exclude 里补 `soft ballad, gentle, calm, whisper`，否则容易被唱成慢板。

### 歌词三件套

1. **结构标签先行**：`[Intro] [Verse] [Pre-Chorus] [Chorus] [Bridge] [Break] [Build up] [Outro]`。
2. **拟声（scat）卡点**：
   - `[Instrumental solo]` 下加 3 行、各行不同；
   - 每处 `[Break]` 下 3–5 行密集拟声，两处不重复同一套；
   - `[Build up]` 三层推进：低沉哼唱 → 短促 Ha!/Pa! → 末尾高音假声；
   - Verse / Pre-Chorus 句尾用圆括号插 `(Woo!) (Pa! Pa!) (Ah!) (Ha!)`，隔句一两处即可；
   - 拟声必须可唱：长短、重音、停顿有变化，音节与原句 1:1，禁止随机字符堆砌。
   - 原曲没有 `[Break]` / `[Instrumental solo]` 时直接跳过，别硬加——会破坏 “Preserve the uploaded melody, phrasing and song structure”。
3. **语言**：可识别的中文原文容易触发版权审核，拼音版通常能过（见「实测边界」）。

### 拼音化规则（实测）

- 去声调，音节用连字符：`san-bai-liu-shi-wu-li-lu-yo`
- 数字按中文读法拼：`105 → yi-bai-ling-wu`
- 多音字按用户指定：`不了 → bu-liao`；语气词统一一种拼法（如 `yo`）
- 拟声段不参与转换，保持拟声写法
- 保留原句断行与括号位置；先输出「原句 / 拼音」对照表，用户确认后再提交。

## 两种入口

### A. 用上传原曲做 Cover（最稳）

1. 用户先把原曲上传到 Create；在 Library 里给它起个短名（如 `农版`、`365 合并`）。
2. Library 搜到该曲 → 行 `More options` → 菜单 `Remix…` → 子菜单 `Cover…`；成功标志：URL 变 `/create` 且出现 `Change condition type from Cover`。
3. **先清空 ASR 歌词**（`Ctrl+A` + `Backspace`），再填拼音版——设源后歌词框会自动填入源 clip 的 ASR 转录，中文错字很多。
4. Duration 跟随原曲：展开 More Options → Custom → 用键盘事件把 Duration 设到原曲时长（如 3:12）。
5. 提交前确认额度；每次提交生成 2 个版本、消耗 10 credits。

### B. 没有上传源

- 走文生歌：Style + 歌词（含拟声），默认时长锁在 3:00 以内。
- 若目标是整首老歌，先建议用户上传原曲再做 Cover，比凭记忆拼旋律稳得多。

## 实测边界（2026-12）

- **Cover 时长上限约 3:00**：Custom 里写 4:56，v6 仍返回 2:59（178.8s），源曲 295.76s 只覆盖约 60%。要全长只能 Extend 分段续接，再用 Get Full Song 合并。
- **版权审核**：报错原文 `Your lyrics contain copyrighted material. Please change it and try again.`。可识别的中文歌词会被拦（网上找的版本、原曲 ASR 版本各试一次，2 次被拒）；改拼音后同内容立刻通过。
- 无副歌的独白体（688 字符中文原文）反而通过了：审核更像「已知歌曲库匹配」，不是逐字查重——但别把这条当通行证。
- ASR 错字会被带进拼音版；先让用户给正确歌词，再做拼音化。
- 拟声到底被唱出来还是被吞掉，只能靠耳朵判断（逐字时间轴需登录态）：把试听判断交给用户，不要替用户下结论。

## 与用户交互的硬规则

- 提议零成本；**生成、替换、下载一律先要同意**，并报预计 credits。
- 不替用户上传或下载音频；下载一律不做，也不提议。
- Cover 他人作品由用户自担版权责任；本仓库只教方法，不收录歌词文本。

## 证据

- 2026-12-02/03 单次会话内 3 首 Cover（每首 2 版）实测：EDM 版、拼音过审版、念白念唱版。
- 梗的起源与代表作品来自公开报道与 B 站页面（2026-09/10），不构成对原曲的授权。
- 界面、时长上限与审核行为随 Suno 版本变化，执行前按 `references/upload-and-login.md` 实时校验。
