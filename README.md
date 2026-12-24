# 星夜圣诞树 · Starry Xmas

一棵能拆信、看照片、用手势旋转星光的 3D 圣诞树贺卡。纯静态页面，可离线打开，手机和电脑都能看。

**在线演示**：<https://aaa923.github.io/starry-xmas/scene.html>（GitHub Pages，直接看树）
**工作台**：<https://aaa923.github.io/starry-xmas/>

> **致谢与来源**
> 本项目是在 [Interactive Xmas Tree](https://github.com/HairuFan/interactive-xmas-tree)（Copyright © 2025 Hairu Fan，MIT）与
> [Noel Particle Tree](https://github.com/1250422131/noel-particle-tree)（Copyright © 2026 Mzying022，MIT）基础上改造而成。
> 手部识别使用 Google MediaPipe Tasks Vision（Apache-2.0），手写体字形来自文鼎 PL 与 Hershey 数据。
> 没有这些公开成果，这个项目不会存在。完整来源与许可见 [NOTICE.md](NOTICE.md)。

## 能做什么

用浏览器打开工作台，写好祝福、选好照片，就能导出一个独立的 HTML 文件。收信人可以离线打开，读完信再点「去看圣诞树」。

- **拆信**：手写体逐字书写，轻触信纸可跳过
- **照片**：最多 6 张，沿树身环绕，点相框看大图
- **手势**：摄像头识别，摊掌散开、握拳聚拢、双手缩放
- **分享**：生成在线链接，30 天自动过期
- **三种树**：礼盒与爱心、银星与极光、金色烟花

## 快速开始

需要 Python 3.9+ 和支持 WebGL 的浏览器。构建脚本只用 Python 标准库，无需 npm install。

```sh
git clone https://github.com/<你的用户名>/starry-xmas.git   # 换成你 fork 的地址
cd starry-xmas
python3 build-export-assets.py   # 生成 generated/ 离线资源包
python3 preview.py               # 本地预览 http://127.0.0.1:12251/
```

Windows 用户也可以直接双击 `启动圣诞树工作台.cmd`，它会把上面两步一起做完。

**不想装 Python**：到 [Releases](https://github.com/aaa923/starry-xmas/releases) 下载预构建的 `starry-xmas-generated.zip`，把里面的 `generated/` 解压到项目根目录即可。

首次构建后可以直接打开 `index.html`；但要用摄像头手势，建议通过本机预览地址访问——浏览器对 `file://` 的摄像头权限限制较多。

预览服务会同时打印本机在局域网里的地址，同一 WiFi 下的手机可以用它打开看树；不过那个地址是 http，摄像头手势会被浏览器拒绝授权。首次运行时 Windows 会弹防火墙提示，给「专用网络」放行即可。

## 做一张自己的贺卡

1. 打开「工作面板」，在「贺卡」里填写称呼、正文和落款，点「预览贺卡」检查手写效果
2. 选择树的模板与配色，调整手写标题和祝福文字
3. 在「回忆」里添加最多 6 张照片，可填日期和说明
4. 预览确认后点「导出 HTML」——导出文件包含照片、音乐和手势模型，不含工作面板

草稿存在当前浏览器本地。直接打开文件和用本机网址访问，分别保存各自的草稿。

## 搞一份属于自己的（GitHub Pages）

只想要一个能看的网址、不折腾 KV 的话，GitHub Pages 最快，全程网页操作：

> 交给 AI 助手带你做也行，让它照这四步走。**别让它在你电脑上起 `python3 preview.py`**——那给的是 `127.0.0.1`，手机上打不开，那个服务只适合你自己在本机预览。

1. **Fork**：仓库页面右上角 `Fork` → `Create fork`，得到你完全独立的一份 `https://github.com/<你的用户名>/starry-xmas`
2. 在你自己的仓库里：`Settings` → 左侧 `Pages`
3. `Source` 选 `Deploy from a branch`，`Branch` 选 `gh-pages`，目录 `/ (root)`，点 `Save`
4. 等 1–2 分钟，得到 `https://<你的用户名>.github.io/starry-xmas/`

fork 会把所有分支一起复制过来，`gh-pages` 在里面，所以第 3 步能直接选到。

> **`gh-pages` 里放的是构建产物，不是源码。** 你直接改 `src/`、`index.html` 里的任何东西，Pages 都不会变，它读的是 `gh-pages` 分支上那份。想让改源码自动生效，走下面的 Cloudflare Pages 连 Git；或者每次改完本地重新构建，再把 `dist/` 推一遍 `gh-pages`。

仓库里没有 `gh-pages` 分支时，本地先构建再把产物推上去：

```sh
python3 build-export-assets.py
python3 prepare_deploy.py
cd dist
git init -b gh-pages
git add -A -f
git commit -m "deploy"
git push -f <你 fork 的仓库地址> gh-pages
```

页面上有两个入口，在手机上用哪个：

| 地址 | 用途 |
| --- | --- |
| `.../scene.html` | 直接进场景看树，不用先经过工作台 |
| `.../` | 工作台：写贺卡、选照片、导出 |

> GitHub Pages 上**分享链接用不了**。`functions/api/card` 是 Cloudflare Pages Functions，静态托管不会执行它，点「分享链接」会失败。要分享请走下面的 Cloudflare Pages。

> 想换成自己的祝福和照片，不必改代码：用工作台写好、导出一份 HTML，那就是属于你的那一张。

## 在手机上打开

- 手机浏览器直接开 `https://` 开头的地址就行，iOS Safari、安卓 Chrome、微信内置浏览器都能跑
- 微信里加载慢，点右上角「···」→「在浏览器打开」
- 想要独立图标：iOS 用 Safari「分享」→「添加到主屏幕」；安卓 Chrome 菜单 →「添加到主屏幕」
- **手势控制必须走 https**：`getUserMedia` 只在 https 或 localhost 下可用。本地 `python3 preview.py` 启动后，同一 WiFi 的手机用打印出来的局域网地址能看树，但摄像头一定会被浏览器拒绝授权。要在手机上用手势，只能访问公网 https 地址
- 工作台在手机上可以操作，但**导出 HTML 建议在电脑上做**：要加载 26 MB 的手势模型，手机上容易中断
- 导出的贺卡 HTML 适合电脑上双击打开，或者自己留档。**手机上直接开本地 .html 基本不可行**——微信收到 html 附件不能预览，iOS 文件 App 也没有「用浏览器打开」。想让朋友在手机上看，用分享链接，或者把导出的文件也部署到公网

## 部署到 Cloudflare Pages

页面是纯静态的，分享功能依赖一个 KV 命名空间。

```sh
npm install
npx wrangler kv namespace create CARDS_KV   # 把返回的 id 填进 wrangler.toml
python3 build-export-assets.py
python3 prepare_deploy.py                    # 整理到 dist/
npx wrangler pages deploy dist
```

`wrangler.toml` 里的 `id` 是占位符 `<YOUR_KV_ID>`，必须换成自己创建的空间 id。

> **GitHub Pages 的演示只能看，不能分享。** Pages 是纯静态托管，`functions/` 里的 `/api/card` 接口不会生效，演示站上点「分享链接」会失败。要用分享功能，请部署到 Cloudflare Pages。

也可以把仓库接到 Cloudflare Pages 的 Git 集成，构建命令填 `python3 build-export-assets.py && python3 prepare_deploy.py`，输出目录填 `dist`。

## 手势控制

点击「手势控制」并允许摄像头。识别全部在本机完成，页面不保存也不上传摄像头画面。

| 动作 | 效果 |
| --- | --- |
| 单手左右移动或转腕 | 旋转星光和照片 |
| 摊掌 / 握拳 | 散开星光 / 聚拢成树 |
| 双手靠近 / 拉开 | 缩小 / 放大 |
| 伸出食指 | 拨动星光 |
| 拇指食指捏合 | 保持散开 |
| 交叉拇指食指、其余三指收拢 | 爱心彩蛋 |
| OK 手势 | 左右两束烟花先后绽放 |

设备负载高时，页面会自动降低渲染分辨率和倒影刷新频率；浏览器不支持后台识别时，回退到低频兼容模式。

## 项目结构

| 路径 | 用途 |
| --- | --- |
| `index.html` | 工作台入口 |
| `scene.html` | 开场、圣诞树、导出共用的场景 |
| `src/` | 界面、动画、手势判断、照片与导出逻辑 |
| `functions/` | Cloudflare Pages Functions，分享链接的读写 |
| `vendor/` | Three.js、MediaPipe 模型与运行时、字形数据及许可 |
| `assets/` | 贺卡封面图 |
| `build-export-assets.py` | 生成离线资源包（`generated/`） |
| `prepare_deploy.py` | 整理发布目录（`dist/`） |
| `preview.py` | 本地预览服务器 |

## 仓库里没有什么

- **`generated/`**：构建产物，由 `build-export-assets.py` 从 `vendor/` 和 `scene.html` 重新生成
- **`dist/`**：发布目录，由 `prepare_deploy.py` 生成
- **音频文件**：项目不含任何音乐，`noelDefaultTrack` 默认为 `null`。要用配乐请自备并确认授权，不要把私人音频提交上来
- **`node_modules/`**：只有一个 wrangler 开发依赖

`vendor/` 里 26 MB 是 MediaPipe 的 wasm 与手部模型，为了让别人 clone 后无需联网下载就能构建，所以直接放进仓库。

## 许可

本项目新增部分的许可见 [LICENSE](LICENSE)（MIT，Copyright © 2026 aaa923）。
上游代码与素材的版权归各自作者，许可见 [NOTICE.md](NOTICE.md) 及 `vendor/` 内的许可文件。
再分发时请一并保留这些声明。
