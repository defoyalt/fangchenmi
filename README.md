# 禁止偷懒（狠版） Chrome 扩展

## 功能
- 访问指定域名（含子域名、HTTP/HTTPS）时，立即显示全屏遮罩，禁止交互和滚动。
- 显示「禁止偷懒」+ 30 秒倒计时，倒计时结束自动关闭当前标签页。
- 域名名单可在 Options 页面配置，自动规范化输入（可粘贴完整 URL，只取 hostname）。

## 安装
1) 打开 `chrome://extensions`，启用右上角“开发者模式”。
2) 选择“加载已解压的扩展程序”，指向本目录。

## 配置域名
1) 在扩展卡片点击“扩展程序选项”。
2) 在文本框中一行一个域名（如 `youtube.com`）；也可粘贴完整 URL，保存时会提取 hostname。
3) 点击“保存”，立即生效。

## 使用与测试
- 打开命中的域名或其子域名页面，即可看到遮罩与倒计时；0 秒后标签页被自动关闭。
- 需临时停用时，在 `chrome://extensions` 中关闭本扩展开关。

## 权限
- `storage`：存储拦截域名列表。
- `tabs`：倒计时结束后关闭当前标签页。
- `host_permissions: <all_urls>`：在任意页面执行 content script 进行匹配。

---

# No Lazy (Hard Mode) Chrome Extension

## Features
- On any listed domain (including subdomains, HTTP/HTTPS), shows a full-screen overlay blocking interaction and scroll.
- Displays “禁止偷懒” with a 30s countdown; when it hits zero, the current tab closes automatically.
- Domains are configurable via the Options page; input is normalized (full URLs allowed, hostname extracted).

## Install
1) Open `chrome://extensions`, enable “Developer mode”.
2) Click “Load unpacked” and select this folder.

## Configure domains
1) In the extension card, open “Extension options”.
2) Enter one domain per line (e.g., `youtube.com`); full URLs are OK—hostname is extracted on save.
3) Click “Save”; it takes effect immediately.

## Use & test
- Visiting a listed domain or its subdomains will show the overlay and countdown; at zero, the tab auto-closes.
- To disable temporarily, turn off the extension toggle in `chrome://extensions`.

## Permissions
- `storage`: store the blocked domain list.
- `tabs`: close the current tab after countdown.
- `host_permissions: <all_urls>`: run the content script on all pages for matching.
