# 登录、歌词注入与交互细节

> 版本：ego-browser 0.15.x（DSH）/ Suno v6 UI / 2026-11 观察；工具名按参考实现写，映射见 tool-adapters.md。

## 登录（Suno + Google OAuth）
- Suno 用 Google OAuth + 通行密钥（passkey），会跳到 `accounts.google.com`。
- 自动化浏览器默认 `navigator.webdriver === true`，Google 风控会跳 `signin/rejected`（「无法登录」）。
- 缓解方式（Chromium 系通用）：启动参数加 `--disable-blink-features=AutomationControlled`。
  - 在 DSH 里是 ego-browser 的配置项，例如 profile 的 `cordis.patch.yml` 中：

    ```yaml
    - id: ego-browser
      name: dsh-ego-browser
      config:
        chromeArgs: "--disable-blink-features=AutomationControlled"
    ```

  - 重启浏览器 / DSH 后，先断言 `navigator.webdriver === false` 再走登录。
  - 这是已知缓解而非保证；Google 的策略会变。
- 人工环节（登录、二次验证、人机验证、支付）交给用户：说明要做什么，然后用 `ego_wait_for_human` 等待。等待时**显式传 space**（先 `ego_tabs` 查真实 space id），否则可能解析到 about:blank 立即返回。
- Suno 是重 JS 应用，`ego_snapshot` 常返回空树：用 `ego_js` 读 DOM、用截图做视觉核对。

## Lexical 歌词编辑器
- 歌词区是 Lexical 富文本（`data-lexical-editor="true"`）。`document.execCommand('insertText')` 无效，Ctrl+A 也常被抢焦点。
- 可靠替换方式：拿到 editor 实例，解析 JSON state 后整体写入：

```js
const el = document.querySelector('[data-lexical-editor="true"]')
const editor = el.__lexicalEditor
const lines = ['第一句歌词', '第二句歌词']
const state = {
  root: {
    children: lines.map((text) => ({
      children: [{ detail: 0, format: 0, mode: 'normal', style: '', text, type: 'text', version: 1 }],
      direction: 'ltr', format: '', indent: 0, type: 'paragraph', version: 1,
    })),
    direction: 'ltr', format: '', indent: 0, type: 'root', version: 1,
  },
}
editor.setEditorState(editor.parseEditorState(JSON.stringify(state)))
```

- Styles 是普通 `textarea[aria-label="Styles"]`，Song Title 是普通 input，可以直接填。
- 生成按钮 aria-label：Cover 模式 `button[aria-label="Create song"]`，Extend 模式 `button[aria-label="Extend"]`。

## 设源后自动填歌词
- 设源成功后，歌词区会自动填入源 clip 的 ASR 转录（常是错字或不同版本）。**必须先 `Ctrl+A` + `Backspace` 清空**，再填用户指定的歌词，否则生成结果会照着错字唱。

## Duration 设置（键盘事件派发）
1. 先 `scrollIntoView` 到「More Options」并点开（折叠面板会裁剪滑块）。
2. 点「Custom」→ 出现 `[role="slider"][aria-label="Duration"]` 与 `input[aria-label="Duration"]`（默认 3:00）。
3. 设值用 KeyboardEvent，不要用鼠标拖动：

```js
const s = document.querySelector('[role="slider"][aria-label="Duration"]')
const press = (key) => {
  s.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
}
// PageDown ±10s, ArrowLeft/ArrowRight ±1s, Home/End 到端点
for (const key of ['ArrowLeft', 'ArrowLeft', 'ArrowLeft']) press(key)
```

- **每次事件之间间隔 50–60ms**：快速连续派发会被 React 18 批处理合并（实测连发 65 次只生效 5 次）。
- 元素即使 `focus()` 返回 false（被折叠面板裁剪），派发依然生效。
- 验证：`aria-valuenow` 与 `input.value` 同时更新（如 120 / "2:00"）。
- 无效做法：点轨道、`ego_fill` 输入框、原生 setter（React state 不更新）、按住鼠标分步拖动（2026-11 实测失败：折叠面板里 thumb 被裁剪，`elementFromPoint` 落在轨道上）。

## 批量改名
- 在 Library 执行。`[aria-label="Edit title"]` 默认宽度为 0，必须先用真实鼠标 hover 到**标题文字本身的精确中心**：
  1. 用 `h2/h3/[class*=title]` 的 `getBoundingClientRect()` 取真实 `y`，hover 到 `(x + w/2, y + h/2)`（不是行的中心），等约 900ms。
  2. 确认 `[aria-label="Edit title"]` 的 `width > 5` 再点；点后断言 `document.activeElement.tagName === 'INPUT'`。
  3. `Ctrl+A` → 输入新名 → `Enter`。
- 验证：行文本前 40 字包含新名。改名后该行可能从当前搜索结果里消失，属正常。

## Library 歌单与链接分享（T6）

> 版本：Suno Web / 2026-12-03 只读；Library 页面构建号 unknown。

- 公开说明把创建歌单放在 Library。2026-08-19 的更新说明写明从歌单内部可添加和重排歌曲。当前登录后菜单、单曲移除入口及移除结果为 `unknown`。[歌单说明](https://suno.com/release-notes/playlists) · [歌单更新](https://suno.com/release-notes/playlist-improvements-on-web-and-ios)
- Suno 将歌单分享描述为站内网页链接。接收者可用链接打开歌单，另有公开可搜索的歌单。当前新建歌单默认可见性、哪些歌单可匿名打开，以及撤销分享后旧链接是否失效均为 `unknown`。[链接说明](https://suno.com/release-notes/playlists) · [搜索说明](https://suno.com/release-notes/suno-playlists-are-searchable)
- 单曲有独立的 Link Only 与 Publish。官方说明称 Link Only 单曲可凭直链访问，Publish 会让作品显示在公开资料页。撤下公开展示后原直链是否仍可用，需单独验证。[单曲分享](https://help.suno.com/en/articles/2565761) · [公开展示](https://help.suno.com/en/articles/2551361)
- 匿名打开 `/me` 返回 HTTP 307 到 `/sign-in`，登录页显示 Welcome to Suno。全零占位歌单路径 `/playlist/00000000-0000-0000-0000-000000000000` 返回 HTTP 404。该测试只覆盖无效链接分支。

## 滑块与布局坑
- **折叠面板裁剪**：Weirdness / Style Influence / Audio Influence / Variety 默认在「More Options」折叠面板里，折叠时高度塌陷为 0，坐标点击与拖动全部落空。先点「More Options」（`aria-expanded` false → true）再操作；左侧边栏的「More」不是这个按钮。
- **toast 遮挡**：操作中出现的 toast（如「… moved to trash」）浮在控件上方，`elementFromPoint` 会命中 toast。等它超时消失，或点 Undo。
- **视口尺寸变化**：窗口缩放会改变控件坐标与可见性（Duration 输入框甚至随折叠面板一起消失）。失败时先查 `window.innerWidth` 与控件 rect。
- 破坏性操作（删除、批量改、Replace）先用一个不重要的对象做最小验证。

## 稳定性
- one-shot 模式下页面状态可能在多次调用之间丢失（标签页退化成 about:blank）。发现页面空了先 `page.reload`，再重走「设源 → 切模式 → …」。
- 交互失败优先怀疑「元素不可见 / 被遮挡 / 视口变了」，而不是「点击没生效」。

## 每次操作的三步模式
1. 查：`getBoundingClientRect()`、`textContent`、`width/height`。
2. 做：点中心 / 派发事件 / 填值。
3. 验：`aria-valuenow`、URL、`textContent`、`width > 0`。

已知失败路径直接跳过：Create 页 Browse 不弹框、拖 Duration 滑块、`ego_fill` 填 chips 型输入、JS click 菜单项不稳（用真实鼠标）。
