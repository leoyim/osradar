---
date: 2026-12-30
repo: egoist/mygo
category: frontend
categoryLabel: 前端 / Web
rating: 4
language: Go
stars: 9088
starGain: 65
url: https://github.com/egoist/mygo
tags: []
generatedAt: 2026-12-30T02:22:06.130Z
---

# egoist/mygo · 项目解读

> **一句话**：用纯 Go 写桌面与移动应用，可混用原生自绘 UI 与系统 WebView

| 指标 | 值 |
| --- | --- |
| 分类 | 前端 / Web |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | Go |
| 星标 | 9,088 |
| 今日新增 | +65 |
| 仓库 | https://github.com/egoist/mygo |

## 1. 它解决什么问题

Electron 打包体积与内存占用偏大；Tauri 需要 Rust 侧能力；而 Go 生态的游戏/桌面库多依赖 cgo 与各平台各自的绑定，难以一套代码覆盖桌面与手机。

## 2. 为什么是现在

MyGo 以「纯 Go、零 cgo」为卖点，同时提供 GPU 自绘的原生 UI 工具包与系统 WebView 双路径，并支持 iOS/Android。本期单日 +65 星，94 天累计 9,088 星。

## 3. 关键能力

- 两种界面任选并可混用：系统 WebView（WKWebView / WebKitGTK / WebView2）或纯 Go 原生 UI（ui 包，由引擎在 GPU 自绘）
- 纯 Go、无 cgo：可在任意机器交叉编译各桌面平台，并同时支持 iOS 与 Android
- 类型化 IPC：绑定 Go 服务、经 channel 流式推送，TypeScript 客户端由 Go 代码自动生成
- 原生 UI 工具包：flexbox/grid 布局、文本输入法、虚拟列表、SVG 图标、动画、无障碍与截图测试
- 打包与分发：应用包、安装器（Windows）、deb/rpm/PKGBUILD、代码签名、公证与差分自动更新

## 4. 架构与实现

核心为自研的 Go UI 引擎与平台层（窗口、菜单、托盘、对话框、通知、文件关联等），WebView 路径通过系统 WebView 承载前端并桥接绑定；原生路径不依赖 HTML/JS，单二进制几 MB。

## 5. 上手路径

1. 按 README 示例创建项目并执行 go run，先跑通一个 WebView 窗口与 Go 方法绑定
2. 对比原生 ui 包的控件示例，判断业务界面适合自绘还是 Web 技术栈
3. 有移动端需求时验证模拟器热重载与真机打包流程
4. 使用内置打包能力生成 Launchpad 可发布的安装器，并接通签名与更新通道
5. 中大型项目建议先评估第三方 Web 前端生态与原生控件的覆盖度

## 6. 风险与边界

- 项目仍处快速迭代期（94 天、205 个未结 issue），API 稳定性与长期维护需要观察
- 原生 UI 工具包为新自研实现，控件丰富度与平台差异需自行验证
- 移动端热重载与打包链路依赖本机工具链配置
- macOS 公证与自动更新需自备开发者证书与签名密钥

## 7. 谁该用 / 谁别碰

Go 技术栈团队、希望以单二进制交付桌面与移动应用的个人开发者。

## 8. 评分依据

热度增速 **85** · 社区规模 **74** · 更新活跃 **73** · 工程成熟 **85**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：「纯 Go + 双 UI 路径」在同类方案中少见且完成度较高，适合中小型工具类应用；生态成熟度仍不及 Tauri/Electron，建议先用真实页面做一轮兼容性验证。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-30 · 依据仓库 README 与 GitHub 元数据</sub>
