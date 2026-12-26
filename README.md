# HentaiPark 视频源：91PinSe（pinse91）

适配 `twobirdsfly/Hentai-Park` 插件协议的 91PinSe 视频源。

## 包含文件

- `pinse91.js`：插件本体，直接放入 HentaiPark 兼容源的 `assets/sources/` 目录即可被识别。
- `index.json`：可直接添加到 HentaiPark 的源索引，插件地址指向本仓库 `main` 分支的 GitHub Raw。

## 已实现

- 视频列表：最新、热门、热播榜、月榜、收藏榜、近期精选、当前热门。
- 搜索、详情、相关推荐、作者／标签／简介提取。
- 从详情页内联脚本还原动态媒体地址（兼容旧的 `var _xxx='base64'` 写法与一般 `atob` 写法）。
- 返回 HLS / MP4 格式与播放所需的 `Referer`。
- 仅允许 `https://91pinse.com`（及 `www.91pinse.com`）的页面、封面与播放地址，避免源被重定向到任意域名。
- 应用版本低于 `0.13.6` 时仅显示为待适配，不执行插件。

## 验证状态（重要）

- **已通过**：插件清单加载、列表／搜索 URL、详情解析、相关推荐过滤、封面与媒体 URL 校验、Base64 → M3U8 还原、atob 回退、非法线路拒绝等本地合成测试。
- **未通过实站验证**：开发环境访问 `91pinse.com` 的 HTTPS 连接被重置（IPv4、IPv6 均是），插件运行时返回 `NETWORK: 站点请求失败`，因此无法确认现在的线上 HTML、图片或播放接口是否仍与旧解析逻辑一致。
- 解析规则参考公开项目 `dee-lii/91pron_python` 的 `dee_spider_91pinse.py`；内容由目标站点提供，插件本身不存储、不代理视频。

## 怎么装进 HentaiPark

HentaiPark 的「添加站点」读取的是一个 **HTTPS 源索引地址**，不是直接粘贴单个 JS 文件，也不是填 `91pinse.com`。

仓库地址：`https://github.com/xiaodd668899-droid/hentaipark-91pinse`

打开 HentaiPark →「我的」→「站点」→「＋」→ 粘贴下面的 **index.json 索引地址** →「预览」→「安装」：

```text
https://raw.githubusercontent.com/xiaodd668899-droid/hentaipark-91pinse/main/index.json
```

安装后在站点列表启用「91PinSe / pinse91」，进入视频区刷新。索引里的插件地址是：

```text
https://raw.githubusercontent.com/xiaodd668899-droid/hentaipark-91pinse/main/pinse91.js
```

Raw 直连已实测返回 HTTP 200。国内移动网络如果打不开 Raw，可给以上两个地址套 `https://gh-proxy.com/` 前缀，或把本仓库导入支持 jsDelivr 的静态加速服务；若修改了 `index.json` 的插件地址，`sha256` 仍是插件文件的校验值，无需因地址变化而修改。

如果更新了 `pinse91.js`、`index.json` 中的 `url` 或校验值有变化，重新计算并替换 `sha256`：

```powershell
(Get-FileHash -Algorithm SHA256 .\pinse91.js).Hash.ToLower()
```

> `index.json` 里默认已填入当前 `pinse91.js` 的 SHA-256：`bcc1440b24964629355d1ed956b6a94900aa1f47faacf9f4ffa583c64e2845e6`。

## 如果不能播放或列表为空

1. 先用手机浏览器（关闭 Wi-Fi 代理或换网络试一次）确认能打开 `https://91pinse.com/`；本机出口被重置不代表你的手机也被重置。
2. 本站部分媒体是加密还原的直链，若目标站更换播放器、脚本变量、域名或增加验证码，需要按最新详情页 HTML 更新 `decodeMedia()` 与 `mediaUrl()`。
3. 手机能打开但 HentaiPark 显示网络错误时，可先在 HentaiPark 的设置里尝试切换直连／代理，或在索引中将 `network.mode` 从 `auto` 改为 `browser`（目前插件配的是 `auto`，失败时自动尝试内嵌浏览器抓取）。

## 卸载与回退

在 HentaiPark 的站点管理中停用或卸载自建源即可；不会改动其它站点。若你要把它并入社区第三方源仓库，可将 `pinse91.js` 放入其 `assets/sources/` 并由仓库生成索引，无需手工维护 `index.json`。
