# media-source-kit

轻量媒体目录源适配工具。

## 包含文件

- `pinse91.js`：适配插件协议的视频源插件本体，放入兼容宿主的 `assets/sources/` 目录即可被识别。
- `index.json`：源索引，插件地址经 `gh-proxy.com` 指向本仓库 `main` 分支的 GitHub Raw。

## 已实现

- 视频列表：最新、热门、热播榜、月榜、收藏榜、近期精选、当前热门。
- 搜索、详情、相关推荐、作者／标签／简介提取。
- 播放：`0.1.3` 调用站点的 `POST /api/videos/<作品编号>/playback` 接口，随请求发送同源接口要求的 `X-Requested-With: XMLHttpRequest` 与 `Origin: https://91pinse.com`，解析返回的主线路和可选备用线路，再交给宿主原生播放器直接播放 HLS / MP4。
- 原生媒体请求携带站点允许的 `Referer` / `Origin`。HLS 分片按实际传输内容处理，不依赖 `.ts` 或 `.mp4` 文件扩展名。
- URL 域名校验，避免源被重定向到配置之外的站点。
- 宿主版本低于 `0.13.6` 时仅显示为待适配，不执行插件。
- `0.1.1`：收窄 Cloudflare 质询识别，不再把正常页面里的 `challenge-platform` 脚本或 Turnstile 组件误判为拦截页。

## 验证状态

- **已通过本地合成测试**：清单加载、版本号、`videos` 导出、POST 方法与请求头、公开 HTTPS 地址校验、HLS 格式和首选标记、脚本语法检查。
- **已通过官方 Node 插件运行器实测**：通过本机代理访问真实站点，`detail(439002)`、`feed(latest, {page:1})`、`videos(439002)` 均成功；`videos` 返回站点签发的公网 HLS 地址，清单和分段实测可获取，分段为 MPEG-TS 数据。
- **待真机确认**：开发机不能替代 iPhone 宿主做 AVPlayer/HLS 解码验证；`0.1.2` 的内嵌网页路线在真机停在站点封面，已由 `0.1.3` 的原生播放路线取代。插件本身不存储、不代理视频。

## 宿主弹出站点确认页时

宿主读取视频列表时，如果目标站返回了真正的 Cloudflare 人机验证页，会显示站点域名和「打开原站」。点击「打开原站」，在内嵌页面完成验证并等待站点正常显示，再点击「重新读取原内容」或「完成」。如果页面一直转圈或打不开，先切换网络或代理。`0.1.1` 只修复正常页面被误判的问题，真实质询仍然需要这一步。

## 安装

兼容宿主读取的是一个 **HTTPS 源索引地址**，不是直接粘贴单个 JS 文件，也不是填站点域名。

仓库地址：`https://github.com/xiaodd668899-droid/media-source-kit`

在宿主的「我的」→「站点」→「＋」中粘贴下面的索引地址 →「预览」→「安装」：

```text
https://gh-proxy.com/https://raw.githubusercontent.com/xiaodd668899-droid/media-source-kit/main/index.json
```

安装后在站点列表启用 `pinse91`，进入视频区刷新。索引里的插件地址同样经过 `gh-proxy.com`：

```text
https://gh-proxy.com/https://raw.githubusercontent.com/xiaodd668899-droid/media-source-kit/main/pinse91.js
```

目标网络无法直连 GitHub Raw 时必须使用上面的 `gh-proxy.com` 地址。如果更新了 `pinse91.js`、索引中的 `url` 或校验值有变化，重新计算并替换 `sha256`：

```powershell
(Get-FileHash -Algorithm SHA256 .\pinse91.js).Hash.ToLower()
```

## 如果不能播放或列表为空

1. 先用手机浏览器（关闭 Wi-Fi 代理或换网络试一次）确认能打开目标站点；本机出口被重置不代表你的手机也被重置。
2. `0.1.3` 使用原生播放器，不应再出现 `0.1.2` 的站点封面内嵌网页。请卸载旧版并安装新版索引；只点“检查更新”不一定会替换固定版本的索引。
3. 如果列表、详情正常但原生播放阶段仍失败，记录具体错误文案：`BLOCKED` 对应“访问受限”，`NETWORK/TIMEOUT` 对应网络，`UNSUPPORTED` 对应没有可用地址；这些比旧版通用报错更能定位是接口、网络还是宿主解码问题。
4. 手机能打开但宿主显示网络错误时，可在宿主设置里切换直连／代理，或把插件的 `network.mode` 从 `auto` 改为 `browser`。

## 卸载与回退

在宿主的站点管理中停用或卸载自建源即可；不会改动其它站点。若要并入社区第三方源仓库，可将 `pinse91.js` 放入其 `assets/sources/` 并由仓库生成索引，无需手工维护 `index.json`。
