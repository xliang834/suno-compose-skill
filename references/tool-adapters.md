> 版本：ego-browser 0.15.x（DSH）/ Playwright 1.5x / 原生 CDP，2026-11 观察

# 工具适配层：把本技能的操作翻译到你自己的浏览器工具

本仓库的正文按 DSH 的 ego-browser 写，但所有动作都只是「查 DOM → 真实鼠标/键盘事件 → 断言」。
换用别的浏览器工具时按下面的表对应，不要照抄工具名。

## 操作对照表

| 本仓库写法（ego-browser） | Playwright | 原生 CDP | 通用降级做法 |
| --- | --- | --- | --- |
| `ego_js({ expression })` | `page.evaluate(fn)` | `Runtime.evaluate` | 注入临时脚本读 DOM；无 eval 就用无障碍树/截图 |
| `ego_snapshot()` | `locator.ariaSnapshot()` / locator 文本 | `DOM.getDocument` + 自取 | Suno 是重 SPA，快照常为空：优先 DOM 读取 |
| `ego_click(selector)` | `locator.click()`；需坐标时用 `page.mouse.move/down/up` | `Input.dispatchMouseEvent`（move→down→up） | 先 `scrollIntoView`，再按 `getBoundingClientRect()` 中心点 |
| `ego_fill(selector, text)` | `locator.fill(text)` / `locator.pressSequentially(text)` | `Input.insertText` | Lexical 编辑器不认：改用 editor state 注入（见 upload-and-login.md） |
| `ego_key("Control+a")` | `keyboard.press('Control+A')` | `Input.dispatchKeyEvent` | 先断言焦点元素 |
| `ego_hover(selector)` | `locator.hover()` | `Input.dispatchMouseEvent({type:'mouseMoved'})` | hover 后必须断言目标 `width > 0` 再点 |
| `ego_screenshot()` | `page.screenshot()` | `Page.captureScreenshot` | 仅供视觉核对，不能当语义证据 |
| `ego_wait_for_human()` | 等页面状态，如 `locator.waitFor()` | 无内置，用轮询 | 轮询登录态/挑战消失；等待期间别重试点击 |
| `ego_tabs({action:'list'})` | `browser.contexts()` 后逐个 `context.pages()` | `Target.getTargets` | 多标签/多上下文时先定位正确页面，避免操作到 about:blank |
| `ego_download()` | `page.waitForEvent('download')` | `Page.setDownloadBehavior` | **本仓库禁止下载**：不要实现这条 |

## T1 Playwright 与 CDP 实测

> 版本：Playwright Core 1.65.2、Chrome 158.0.8127.88 / 2026-12-03；已登录 Suno UI 版本 unknown。

- 本地测试页复验两轮。Chromium 的 `locator.ariaSnapshot()` 返回按钮名称，`page.accessibility` 为 `undefined`。普通 input 的 `fill`、键盘替换和读取校验通过；这一结果不覆盖 Lexical。
- 本地测试页的按钮被遮挡时，默认 `locator.click()` 返回 `TimeoutError`。移除遮挡后，先读取 `boundingBox()`，再派发 `move → down → up`，检查 `aria-pressed` 更新。遇到遮挡先重新读 DOM 与命中点。
- `context.pages()` 返回当前测试页。CDP 用 `DOM.getDocument` 后调用 `DOM.querySelector`，缺失元素返回 `nodeId: 0`。
- 在两个干净的浏览器上下文分别只读访问 Suno `/me` 与 `/create`，都跳到登录路由。运行时采集了旧版参考选择器的存在性和矩形，未见可见的搜索、设源或 Extend 控件。此结果只描述匿名界面，已登录的「设源 → Extend → 验证」仍为 `unknown`。

## 通用三步法（所有工具都适用）

1. **查**：`document.querySelectorAll(sel)` → 取 `getBoundingClientRect()`、`textContent`、
   `aria-*`、`width/height`。
2. **做**：滚动到视口内 → 真实鼠标移入 → `mousePressed` → `mouseReleased`（或等价的键盘事件派发）。
3. **验**：URL、`aria-valuenow`、`textContent`、`width > 0`、生成结果行是否出现。

## 常见映射陷阱

- **JS `element.click()` 不等于用户点击**：Suno 的菜单/按钮常监听 pointer 事件，JS click 在部分菜单项
  上静默失败。要用真实输入事件。
- **React 受控输入**：直接 `el.value = x` 不触发 state 更新。用原生 setter + `input`/`change` 事件，
  或输入法级键入。
- **`dispatchEvent(new KeyboardEvent(...))` 的时序**：React 18 会批处理，事件间隔留 50–60ms。
- **无障碍树对 canvas/自定义渲染无效**：相关区域只能截图 + 人工核对，别硬解析。
- **窗口尺寸变化会移动控件**：每次操作前重新取 rect，不要复用上一次的坐标。
