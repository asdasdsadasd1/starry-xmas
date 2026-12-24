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
git clone https://github.com/aaa923/starry-xmas.git
cd starry-xmas
python3 build-export-assets.py   # 生成 generated/ 离线资源包
python3 preview.py               # 本地预览 http://127.0.0.1:12251/
```

Windows 用户也可以直接双击 `启动圣诞树工作台.cmd`，它会把上面两步一起做完。

**不想装 Python**：到 [Releases](https://github.com/aaa923/starry-xmas/releases) 下载预构建的 `starry-xmas-generated.zip`，把里面的 `generated/` 解压到项目根目录即可。

首次构建后可以直接打开 `index.html`；但要用摄像头手势，建议通过本机预览地址访问——浏览器对 `file://` 的摄像头权限限制较多。

## 做一张自己的贺卡

1. 打开「工作面板」，在「贺卡」里填写称呼、正文和落款，点「预览贺卡」检查手写效果
2. 选择树的模板与配色，调整手写标题和祝福文字
3. 在「回忆」里添加最多 6 张照片，可填日期和说明
4. 预览确认后点「导出 HTML」——导出文件包含照片、音乐和手势模型，不含工作面板

草稿存在当前浏览器本地。直接打开文件和用本机网址访问，分别保存各自的草稿。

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
