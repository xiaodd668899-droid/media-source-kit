# media-source-kit

轻量媒体目录源适配工具。

## 包含文件

- `pinse91.js`：适配插件协议的视频源插件本体，放入兼容宿主的 `assets/sources/` 目录即可被识别。
- `index.json`：源索引，插件地址指向本仓库 `main` 分支的 GitHub Raw。

## 已实现

- 视频列表：最新、热门、热播榜、月榜、收藏榜、近期精选、当前热门。
- 搜索、详情、相关推荐、作者／标签／简介提取。
- 从详情页内联脚本还原动态媒体地址（兼容旧的 Base64 变量写法与一般 `atob` 写法）。
- 返回 HLS / MP4 格式与播放所需的 `Referer`。
- URL 域名校验，避免源被重定向到配置之外的站点。
- 宿主版本低于 `0.13.6` 时仅显示为待适配，不执行插件。
- `0.1.1`：收窄 Cloudflare 质询识别，不再把正常页面里的 `challenge-platform` 脚本或 Turnstile 组件误判为拦截页。

## 验证状态

- **已通过**：插件清单加载、列表／搜索 URL、详情解析、相关推荐过滤、封面与媒体 URL 校验、Base64 → M3U8 还原、atob 回退、非法线路拒绝等本地合成测试。
- **未通过实站验证**：开发环境访问目标站点的 HTTPS 连接被重置，插件运行时返回 `NETWORK: 站点请求失败`，因此无法确认现在的线上 HTML、图片或播放接口是否仍与解析逻辑一致。解析规则参考公开项目的页面解析实现；内容由目标站点提供，插件本身不存储、不代理视频。

## 宿主弹出站点确认页时

宿主读取视频列表时，如果目标站返回了真正的 Cloudflare 人机验证页，会显示站点域名和「打开原站」。点击「打开原站」，在内嵌页面完成验证并等待站点正常显示，再点击「重新读取原内容」或「完成」。如果页面一直转圈或打不开，先切换网络或代理。`0.1.1` 只修复正常页面被误判的问题，真实质询仍然需要这一步。

## 安装

兼容宿主读取的是一个 **HTTPS 源索引地址**，不是直接粘贴单个 JS 文件，也不是填站点域名。

仓库地址：`https://github.com/xiaodd668899-droid/media-source-kit`

在宿主的「我的」→「站点」→「＋」中粘贴下面的索引地址 →「预览」→「安装」：

```text
https://raw.githubusercontent.com/xiaodd668899-droid/media-source-kit/main/index.json
```

安装后在站点列表启用 `pinse91`，进入视频区刷新。索引里的插件地址是：

```text
https://raw.githubusercontent.com/xiaodd668899-droid/media-source-kit/main/pinse91.js
```

Raw 直连已实测返回 HTTP 200。如果移动网络打不开 Raw，可给以上两个地址套 `https://gh-proxy.com/` 前缀。如果更新了 `pinse91.js`、索引中的 `url` 或校验值有变化，重新计算并替换 `sha256`：

```powershell
(Get-FileHash -Algorithm SHA256 .\pinse91.js).Hash.ToLower()
```

## 如果不能播放或列表为空

1. 先用手机浏览器（关闭 Wi-Fi 代理或换网络试一次）确认能打开目标站点；本机出口被重置不代表你的手机也被重置。
2. 部分媒体是动态还原的直链，若目标站更换播放器、脚本变量、域名或增加验证码，需要按最新详情页 HTML 更新 `decodeMedia()` 与 `mediaUrl()`。
3. 手机能打开但宿主显示网络错误时，可先在宿主设置里尝试切换直连／代理，或把插件的 `network.mode` 从 `auto` 改为 `browser`。

## 卸载与回退

在宿主的站点管理中停用或卸载自建源即可；不会改动其它站点。若要并入社区第三方源仓库，可将 `pinse91.js` 放入其 `assets/sources/` 并由仓库生成索引，无需手工维护 `index.json`。
