# 模式语义：Cover / Remix / Extend / Get Full Song / Replace Section

> 版本：Suno v6 UI / 2026-11 观察；付费墙与额度以官方页面为准。

## Cover
- 保持原曲核心（含唱法），只换风格 / 流派。
- 单次 Cover **无法做段落级编曲或唱法变化**：Style 里写的「opening → dissolves → finally」这类时间线会被当成整首的全局混合。
- 需要段落级差异时，改用 Extend 分段生成。

## Remix
- 点 clip 上的 `[aria-label="Remix"]` 按钮才是「切换音频源」的动作，不是点 Play。
- 设源成功后，Create 页会出现 condition type 指示器：`Change condition type from Cover`。

## Extend
- 分段延伸：每段独立换 Style 与唱法，是「段落级编曲变化」的标准解法；Extend 是连续接在原曲后面的续写，不是硬拼。
- **时长语义**：Extend 产物 = 延续段本身（不含源），长度由 Duration 决定。想要完整 2:00 而源是 1:20，延续段应设约 0:40。
- **人声控制**：
  - 纯器乐段（无人声）：歌词只放空标签 `[Guitar Solo]` `[Outro]`（不写任何词）+ Style 写 `only solo fingerpicked guitar, no vocals`。
  - 要人声：歌词必须写具体要唱的词 + Style 明确音色（如 `breathy intimate close-mic whisper vocals`）。两因缺一就会跑偏。
- 操作：点 condition type 按钮 → 菜单展开（真实鼠标 `move → down → up`）→ 点 `Extend` 项 → 点「Select All」让 Extend from 对齐源结尾 → 改歌词与 Style → 点 `button[aria-label="Extend"]` → 等 60–90s，顶部出现 `EXTEND 1`。

## Get Full Song
- 不在 More options 下拉菜单里，而是 clip-row 的 hover 按钮：hover `(row 中心 x, rowY + 15)` 等约 1.2s → 找文本为 `Get Full Song` 且 `width > 50` 的按钮 → 点。
- 点后先出现一条无时长的占位行，约 4–6s 后变成 `3:08 … FULL SONG`。
- 作用：把整条 Extend 链合并成一条完整音频。

## Replace Section（Pro / Premier）
- 位置：Song Editor → 单段重写（Replacing/adding a section），只改一段而不重生成整首。
- **语义是整段重写**：选中区间会被重新演唱 + 重新编曲，区间越大变化越大；不是「剪掉/微调结尾」。
- 只能按 Suno 自动划分的段选择，**无法任意选最后 10–15 秒**；能选的最小段由 Suno 决定（实测最后一段约 47s）。要更细的结尾微调，编辑器做不到。
- Legacy 编辑器（`/edit-legacy/<id>`）的 Replace 即使歌词填 `[Instrumental]` 也**不遵守**，仍可能按上下文唱词；替代段长度可能失控（15s 选区生成成 33s）。应用前核对替代时长，必要时用 CROP 裁回。
- 每次消耗 4–5 credits：生成前先跟用户确认选区与预期。

## 套餐价格与额度（T7）

> 版本：Suno 公共定价页 / 2026-12-03（网页构建号 unknown）。公开页面文本和独立 HTTP 读取一致。

| 档位 | 月付参考价 | 年付总额 | 歌曲额度 | 上传上限 | 定价页列出的月下载额度 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Free | USD 0 | — | 50 credits／日 | 8 分钟 | 无 |
| Pro | USD 10 | USD 96 | 2,500 credits／月 | 30 分钟 | 20 首 |
| Premier | USD 30 | USD 288 | 10,000 credits／月 | 30 分钟 | 60 首 |
| Platinum | USD 120 | USD 1,200 | 15,000 credits／月 | 30 分钟 | 120 首 |

- 月付参考价是年付卡片旁划线展示的原价。当前地区、优惠、税费和账户实际报价为 `unknown`，以当时的[官方定价页](https://suno.com/pricing)为准。
- 比较表将 Studio 列入 Premier 和 Platinum，将分轨和高级编辑列入三个付费档。Pro 卡片列 Auto 和 Split from mix，Premier 和 Platinum 另列 Advanced split。Platinum 卡片另列每月 20,000 Visuals credits。[官方套餐比较](https://suno.com/pricing)
- 定价页列 Free 无月下载额度，官方 FAQ 另列 Free 累计最多 7 次试用额度。这里只核对公开文案。[官方额度 FAQ](https://help.suno.com/en/articles/13614785)

### 2026-11 Suno v6 记录

- Audio Influence：免费版锁 25（Loose），点击弹「Advanced Sliders … Available with Pro and Premier」全屏 modal，Escape 关闭。当前登录后是否仍如此为 `unknown`。
- 免费版生成结果版权归 Suno（限个人非商用）；cover 他人歌曲的侵权责任由用户承担（教育性、非商用展示实际风险很低）；纯 AI 生成部分难以在美国版权局确权。
