# 提示词与歌词：细节

> 版本：Suno v6 UI / 2026-11 观察；选择器与文案执行前用 DOM 实时校验。

## 元标签字典
- 结构：`[Intro]` `[Verse]` `[Pre-Chorus]` `[Chorus]` `[Bridge]` `[Interlude]` `[Outro]` `[Hook]`
- 演奏：`(Instrumental)` `(Guitar Solo)` `(Drum Fill)` `(Silence)` `(Spoken)`
- 能量：`[Power Chorus]` `[Quiet Verse]` `[Build Up]`

## 两层控制
- **Style 字段**：整首歌的总体风格，逗号分隔的描述词，不带方括号。
- **歌词框**：段落结构、演奏法与能量，用 `[]` 与 `()` 表达。
- 想要「分时演变」（开头安静、中段爆发）时不要指望在 Style 里写一条时间线：Suno 会把它当全局混合。要段落级差异，用 Extend 分段生成，每段单独写 Style。

## Style 六要素公式
主曲风 + 子流派 + 情绪氛围 + 核心乐器 + BPM + 歌手音色。

示例（占位，按需替换）：

```
indie folk, chamber pop, bittersweet, fingerpicked acoustic guitar and warm strings, 84 bpm, breathy close-mic female vocal
```

## 负面提示词（Exclude Styles）
- 可以在 Style 字段里直接写 `no ...`，例如 `no EDM drops, no autotune, no belted vocals`。
- 专门的 Exclude Styles 输入框是 chips 型控件，`ego_fill` 与键盘输入都填不进去（value 恒空），唯一生效方式是原生 setter：

```js
const e = document.querySelector('input[placeholder="Exclude styles"]')
Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')
  .set.call(e, 'no belted vocals, no EDM drops, no synth')
e.dispatchEvent(new Event('input', { bubbles: true }))
e.dispatchEvent(new Event('change', { bubbles: true }))
```

- 反面教训：用 `page.keyboard`（focus → Ctrl+A → type）填 Exclude 时焦点会跑到 Style textarea，把 Style 整段覆盖成 Exclude 的文字。填 Exclude 只用原生 setter。

## 歌词区只认歌词
- 标签之后的任何文字都会被演唱，包括描述句。实测：在 `[Outro]` 后写 `voice trails off and fades`，生成结果唱成了一句子虚乌有的词。
- 纯器乐 / 渐弱收尾：描述放 Styles，歌词框只留元标签，或用 `[Instrumental]` / `[End]`。
- 要某句重复多遍：直接把该句在歌词里连续写 N 遍。

## 上传音频的坑（Cover / Remix）
1. **ASR 转写错字严重**：上传后 Suno 会把音频自动转写进歌词编辑器，中文错字很多（示例：「山高水长」被识别成「三高水长」）。必须按第 3 节的方式人工核对并整体替换，否则 AI 会照着错字唱。
2. **自动分析标签可能误判**：clip 标签（instrumental / chiptune 等）是分类器猜测，可能把有人声的音频标成 instrumental；判断内容以 ASR 转写（歌词编辑器里出现的内容）为准。
3. **上传前确认版本**：网络上的同名歌常有多个版本（原唱 vs 电子 remix / meme 版）。上传后先核对：
   - 时长（预期 3:58，实际 78 秒 ⇒ 是分片不是原曲）；
   - clip 标签（chiptune / synthesizer / drum machine / alarm 是电子版信号）；
   - ASR 转写里有没有正确的人声歌词。
   确认版本对了再 cover/remix，否则后面的工作全白做。

## v6 模型三档
- `v6-mini`：默认，快，日常够用。
- `v6-wild`：实验性，适合混乱、glitch 等极端效果。
- `v6-flagship`：质量高、慢，成品向。

## 已知局限
- 元标签与 Style 都是概率性提示，不是命令，可能被忽略；解法是 Regenerate 或把措辞改简单。
- 无法精确锁定已有旋律（需要 Premier 的 Studio 与 MIDI 能力）。
