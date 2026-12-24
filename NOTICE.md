# 来源与第三方许可

本项目是在若干开源成果基础上改造而成的融合版，感谢原作者。以下逐项说明来源；
再分发时请一并保留本文件与对应许可文件。

## 代码来源

| 来源 | 用途 | 许可 |
| --- | --- | --- |
| [Interactive Xmas Tree](https://github.com/HairuFan/interactive-xmas-tree) · Copyright (c) 2025 Hairu Fan | 圣诞树主体动效与场景结构 | MIT，见 [LICENSE-interactive-xmas-tree.txt](LICENSE-interactive-xmas-tree.txt) |
| [Noel Particle Tree](https://github.com/1250422131/noel-particle-tree) · Copyright (c) 2026 Mzying022 | 手势判断逻辑与祝福触发（`src/hand-control.js`） | MIT，见 [LICENSE-gestures.txt](LICENSE-gestures.txt) |
| [Three.js](https://threejs.org/) | 3D 渲染（`vendor/three.min.js`） | MIT，见 [vendor/LICENSE-three.txt](vendor/LICENSE-three.txt) |
| [MediaPipe Tasks Vision 0.10.21](https://developers.google.com/mediapipe) · Copyright Google LLC | 手部关键点识别运行时与 `hand_landmarker.task` 模型 | Apache-2.0，见 [vendor/Apache-2.0.txt](vendor/Apache-2.0.txt) |
| 文鼎 PL 字体笔画数据（`vendor/hanzi-medians.js`） | 手写体汉字描红 | 见 [vendor/ARPHICPL.TXT](vendor/ARPHICPL.TXT) |
| Hershey 拉丁字形（`vendor/hershey-latin.js`） | 手写体英文字母 | 见 [vendor/HERSHEY-NOTICE.txt](vendor/HERSHEY-NOTICE.txt) |

## 本仓库新增的部分

贺卡工作台（`src/editor.js`）、分享链接（`functions/`）、离线打包脚本、
场景改造与移动端适配等，由 aaa923 以 MIT 许可发布，见 [LICENSE](LICENSE)。

## 关于音乐

仓库**不包含任何音频文件**。`generated/defaults.js` 里的 `window.noelDefaultTrack`
默认是 `null`，即无背景音乐。

工作台支持使用者自己选择本地音频，那部分音频只存在使用者自己的浏览器与导出文件里，
不进入本仓库。如果你要公开部署，请先确认你使用的音乐已获得授权。

## 再分发说明

上述上游代码均为 MIT 或 Apache-2.0，允许再分发与修改，前提是保留版权声明与许可文本，
本仓库已逐个保留对应许可文件。若你基于本项目再发布，请同样保留：

1. [LICENSE](LICENSE)（本项目新增部分的 MIT 声明）
2. [LICENSE-interactive-xmas-tree.txt](LICENSE-interactive-xmas-tree.txt)
3. [LICENSE-gestures.txt](LICENSE-gestures.txt)
4. [vendor/](vendor/) 目录内的 Three.js、Apache-2.0、ARPHICPL、HERSHEY 声明
5. 本 NOTICE.md

致谢：没有 Hairu Fan、Mzying022 以及 Google MediaPipe 团队的公开成果，这个项目不会存在。
