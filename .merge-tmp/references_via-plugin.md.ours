# 插件通道 / Via-plugin channel

> 版本：2026-12-03 骨架。本文件记录「用 agent 自带的 Suno 插件（API / MCP / 工具）做同一件事」
> 的路径，与 `SKILL.md` 的浏览器路径**并列**，不互相覆盖。

## 这个文件解决什么问题

`SKILL.md` 是按浏览器实操写的：选择器、hover、Lexical 注入、键盘派发。组员 agent 可能自带
一个更完整的 Suno 插件，走的是 API 或工具调用——两条通道的坑完全不同，混写会让两边都失真。
所以：**浏览器通道留在正文，插件通道集中在这里**，靠矩阵的「通道」列区分。

## 何时写进来

- 插件能做、而浏览器路径明显更脆（批量、参数化、长任务）；
- 插件行为与 UI 不一致（值得记下来的差异本身就是知识）；
- 你想知道「这件事该走插件还是走 UI」。

## 每条能力的记录格式（≤ 15 行）

```markdown
### <能力名>（通道：plugin / api）

- 工具 / 端点：`<toolName>` 或 `<METHOD> <path>`（**不写凭据、不写完整 base URL**）
- 输入 / 输出：必填参数、返回字段、异步还是同步
- 额度影响：每次消耗；是否有 dry-run / 试运行
- 限制与拒绝场景：常见错误、断点
- 与 UI 的差异：同一个动作，UI 与插件结果/代价哪里不同
- 证据等级：documented-by-plugin | observed | verified（+ 日期 + 版本）
- 关联：矩阵行 / 任务号（如 T2）
```

## 三条硬规则（与 `AGENTS.md` 一致）

1. **不抄实现。** 插件是闭源的就只记调用契约；`optional/` 里只放我们自己的薄封装。
2. **未实跑的内容只能停在这里和矩阵里。** 想在 `SKILL.md` 写成结论，先升级到 `verified`。
3. **冲突进 Diff notes。** 插件与 UI 行为不一致时，两种观察都保留，由维护者裁决。

## 证据升级路径

`documented-by-plugin`（插件文档/自述，不花额度）
→ `observed`（一次授权实跑，记录日期、消耗、观察结果）
→ `verified`（复验 + 失败路径都写过）

升级一次就更新矩阵对应行的「证据等级」，并在下面补一段实测记录。

## T8 Suno MCP 工具契约

> 版本：Suno 插件 0.1.0 / 2026-12-03。包清单与 MCP 配置显示 HTTPS Streamable HTTP，会话暴露下列 59 个工具 schema。以下能力语义为 `documented-by-plugin`，当前运行权限、精确费率和直接 HTTP 访问条件未明示时记 `unknown`。矩阵通道为 `plugin`。工具名省略宿主添加的命名空间。

### 音乐生成与加工（通道 `plugin`）

- `audio_create` 接受 `description`（Simple）或 `lyrics`（Custom，可带 `style`、`title`）。混用模式可返回 400，纯器乐允许省略两者。还有 `duration`、`duration_guidance`、`duration_strict`、`vocal_gender`、`voice_id`、`workspace_id`、`midi_upload_id`。Suno 登录下，每次两首并扣歌曲额度，准确扣点 unknown。Simple 的 `reference_audio_ids` 最多 10 首，提示词编辑的精确音频选区 unknown。
- `audio_covers_create(id, lyrics, style, voice_id, …)`、`audio_extensions_create(id, continue_at, …)`、`audio_mashups_create(id, additional_audio_id, …)` 要求来源已完成；站内源不可见、无 remix 权限、仍在完成分别可返回 404、403、503。Cover 省略歌词默认器乐，指定声音仍唱。Extend 的起点相对输入片段，并返回延续段；`duration` 为 15–360 秒目标。
- 生成参数 `model` 与 `custom_model_id` 互斥；`controls` 的影响度与怪诞度用 0–1、Variety 用整数 0–4。越界可返回 400，部分控制缺授权可返回 403。Cover／Extend schema 单独注明 Suno 登录时 Variety 非付费功能。`negative_style` 需要高级控制授权。`max_mode` 仅在用户明确指定且套餐支持时使用，额度倍率 unknown。支持 `idempotency_key` 的生成，同键改参返回 409。
- `audio_full_song(id, idempotency_key)` 接收链尾，schema 记载合并免费，通常最多 20 段；站内源说明冲突见矩阵 Diff notes。`audio_retrieve(id)` 读取一条；`audio_wait(id | ids, until)` 最多 12 个，约 50 秒返回，`streaming` 可播放。
- `speech_create(script | prompt, style, duration, backing_music, …)` 要求 Speech 授权，`prompt` 与 `style` 同传为 400，扣点 unknown。`sounds_create(description, loop, tempo, key, …)` 要求 Pro 或以上，产出两个音效，各扣 1 credit。
- `audio_stems_create(id, mode, idempotency_key)` 与 `audio_stems_retrieve(id, group_id)` 提供 `two`／`twelve`，两套分别共 4／24 轨，每套 5／25 credits，人声轨成功才扣费。源须本人已完成歌曲、最长 16 分钟，stem 不能再拆。`audio_midi(id)` 要求 Premier 与对应权限，通常完成扣 10 credits，已有转写或指定生成式 stem 例外。
- `audio_listen(id, question)`／`audio_listen_wait(id)` 免费听辨，最多 5 个待答、200 个／UTC 日，超限 429。`audio_analysis(id)`／`audio_lyrics_alignment(id)` 返回节拍、结构或字词时间，首次读取可能触发免费后台计算。

### 曲库、账号和素材（通道 `plugin`）

- `library_list`／`library_search` 支持 `cursor,limit,workspace_id,liked,visibility,downloaded,origin` 筛选，检索另有 `query`；`library_liked` 以游标分页，`audio_like`／`audio_unlike` 接收歌曲 `id`。schema 记载曲库读和整理免费。
- `workspaces_list`／`workspaces_create`／`workspaces_update_clips` 按查询分页、名称创建或按 `id,add,remove` 移动歌曲。`playlists_list`／`playlists_list_clips` 支持分页；`playlists_create` 用名称、说明和可见性，`playlists_add_clips`／`playlists_remove_clips` 用 `id,clip_ids`；套餐差异 unknown。
- `audio_edit(id, title, lyrics, caption)` 改歌曲资料，文本审核可返回 400。`audio_settings(id, visibility, can_remix)` 管理本人歌曲发布与 remix；公开发布限 100 次／UTC 日，remix 设置限 20 次／分钟。两者都要求 `library:write`，缺授权可返回 403。
- `account_me()`／`account_usage()` 读取身份或套餐用量；`voices_list` 用 `own|loved`、查询和游标，`voices_start()` 把验证交给用户在 Suno 完成。`custom_models_list` 用 `own|shared`、查询和游标。部分工具只接受 Suno 登录，API key 路径可返回 403 或 409。
- `audio_upload_create`／`audio_upload_complete` 接收附件或会话 `id`；`midi_upload_create`／`midi_upload_complete` 类似，完成给 `midi_upload_id`。文档称普通上传不扣歌曲额度。MIDI 的 256 KB 精确边界在创建与完成 schema 中措辞不同；完成时无音符或文件超限返回 400。
- `audio_download` 与 `visuals_download` 在 schema 中可见，但矩阵下载域为 `n/a`。音频工具具有格式、权限和额度拒绝；Visuals 音乐视频可能返回 403 `clip_not_unlocked`。

### Visuals（通道 `plugin`）

- `visuals_models()` 列计价模型。`image_create(prompt, model, aspect, …)` 按生成计价；`video_create` 另有分辨率、5–15 秒时长、首尾帧、歌曲起点及口型参数，按分辨率与秒数计价。两者有 `dry_run`，使用独立 Visuals credits。
- `sequence_create`／`sequence_get`／`sequence_list`／`sequence_update` 建立、查看或修改分镜，`sequence_generate(id, step, shots, dry_run, …)` 最多 8 镜头。`sequence_export(id)` 与 `video_assemble(song_id, clips, …)` 渲染免费，生成分镜计额度。`visuals_library` 分页，`visuals_show`／`visuals_wait` 取指定项，`characters_list`／`characters_save` 管理角色素材。
- `visuals_upload_create(file, bytes, content_type)`／`visuals_upload_complete(id)` 支持图片 ≤10 MB、视频 ≤500 MB；未同意上传条款可返回 403。Visuals 授权不足可返回 404；生成可返回 400 `prompt_refused`，或要求停止的 429 `moderation_limited`。
## Persona 与 Voice（T2，通道：plugin）

- 证据 `documented-by-plugin`。2026-12-03 查阅 Suno 插件 `0.1.0` 的 `voices_list` 和 `voices_start` schema。
- `voices_list(collection, query, cursor, limit)` 分页列出 `own` 或 `loved`。曲目生成、Speech、Cover、Extend 的 schema 接收返回条目的 `voice_id`。API key 调用列表返回 403。
- `voices_start()` 返回 Suno 的用户自验入口。验证完成后由列表发现已就绪的 Voice。API key 调用返回 409。创建资格、额度、失败后的重试行为为 `unknown`。验证由用户在 Suno 完成。
- 浏览器对照（2026-12-03 读取，应用构建版本 `unknown`）。[Persona 帮助页](https://help.suno.com/en/articles/3484161) 记录从曲目的 More Actions → Create → Make Persona 建立，默认公开，可切为私密。Custom 选择 Persona 会填充风格，Persona 可跨歌复用。[Voices FAQ](https://help.suno.com/en/articles/11362433) 记录 Create 表单的 Style Personas 后来移入 Voices。
- [Voices 产品页](https://suno.com/voices) 说明自定义 Voice 需本人验证且归本人使用，Pro／Premier 支持，Free 有限开放。[定价页](https://suno.com/pricing) 将 Free 的 Voices 标为未包含。Free 实际资格和 Persona 的 Free 可用性为 `unknown`。定价页把 Persona 列为 Pro 功能，2024 年的[发布说明](https://suno.com/release-notes/introducing-personas) 只描述早期开放。
- 对他人 Cover／Extend 中的新唱段，[Voices FAQ](https://help.suno.com/en/articles/11362433) 与[产品页](https://suno.com/voices) 对能否保留原 Voice 的描述不同。Persona 在 Cover／Extend 的复用和生成行为为 `unknown`。
- 只读入口观察 `observed`（2026-12-03，匿名 Suno 网页，构建版本 `unknown`）。访问 `/create` 和 `/me/personas` 均跳到登录页。登录后的菜单与试用为 `unknown`。

## 实测记录（等 T9 填写）

> 还没有任何实测记录。**不要凭印象填写。**

| 日期 | 能力 | 通道 | 结果 | 消耗 |
| --- | --- | --- | --- | --- |
| — | — | — | — | — |

## 关联

- 任务：`docs/tasks.zh.md` / `docs/tasks.en.md` 的 T9「插件通道实测」。
- 台账：`docs/capability-matrix.md`（通道 + 证据等级两列）。
