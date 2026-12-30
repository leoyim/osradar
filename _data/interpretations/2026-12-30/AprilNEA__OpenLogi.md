---
date: 2026-12-30
repo: AprilNEA/OpenLogi
category: backend
categoryLabel: 后端 / 云原生
rating: 4.5
language: Rust
stars: 28028
starGain: 114
url: https://github.com/AprilNEA/OpenLogi
tags: [dpi, gpui, hid, hidpp, local-first, logitech, logitech-mouse, logitech-options]
generatedAt: 2026-12-30T02:22:06.130Z
---

# AprilNEA/OpenLogi · 项目解读

> **一句话**：用 Rust 重写的罗技键鼠驱动替代品，本地优先且配置即文本

| 指标 | 值 |
| --- | --- |
| 分类 | 后端 / 云原生 |
| 评分 | 🌟🌟🌟🌟🌗 4.5 / 5.0 |
| 语言 | Rust |
| 星标 | 28,028 |
| 今日新增 | +114 |
| 仓库 | https://github.com/AprilNEA/OpenLogi |

## 1. 它解决什么问题

罗技官方 Options+ 体积大、依赖常驻服务且长期不支持 Linux；可编程按键、手势与 DPI 配置被锁定在专有软件里，无法脚本化或版本管理。

## 2. 为什么是现在

OpenLogi 以 Rust + GPUI 原生实现，直接通过 HID++ 与 UVC 协议与设备通信，并提供 TOML 配置与 CLI 自动化接口；220 天累计 28,028 星、单日 +114，说明市场对官方外设软件的不满长期存在。

## 3. 关键能力

- 设备接入：Logi Bolt / Unifying 接收器、蓝牙与有线，展示电量与充电状态，可管理接收器配对槽位
- 按键与手势：按键重映射、单击/长按与组合键、手势动作、Actions Ring 环形菜单，支持按应用切换配置
- 指针与滚轮：DPI 预设与切换、指针速度与回报率、Precision Mode、SmartShift 滚轮模式
- 键盘与灯光：媒体键/表情/截图等专用键绑定，背光与 Fn 锁定，锁定状态屏幕提示
- 可脚本化与可移植：所有配置为一份 TOML；提供 GUI 之外的 CLI 与 JSON 自动化 API（DPI、SmartShift、Fn-lock 等）

## 4. 架构与实现

Rust 编写，界面基于 GPUI 自绘，跨 macOS、Linux、Windows；设备通信走 HID++（Logitech 私有协议）与 UVC，配置以 TOML 单文件保存，另暴露本机自动化 API 与硬件诊断命令。

## 5. 上手路径

1. 从 Releases 下载对应平台安装包，或按文档从源码构建
2. 首次运行授予输入监控与辅助功能权限（macOS 需额外注意）
3. 连接设备后在界面中验证按键、DPI 与电量读取是否正常
4. 将配置整理为一份 TOML，纳入个人 dotfiles 同步
5. 需要脚本化时调用 CLI 或自动化 API，并保留回退到默认配置的步骤

## 6. 风险与边界

- 项目自述处于活跃开发阶段、尚未稳定，配置与功能可能变动
- 非官方实现依赖对 HID++ 协议的逆向理解，部分新设备或固件可能不兼容
- 需要较高的系统权限（输入监控、辅助功能），请确认来源与版本后再授予
- 未结 issue 较多（约 925），遇到问题需自行检索或参与排查

## 7. 谁该用 / 谁别碰

使用罗技键鼠的开发者与 Linux 用户，以及希望用配置文件统一管理外设行为的进阶用户。

## 8. 评分依据

热度增速 **93** · 社区规模 **82** · 更新活跃 **72** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.5 星**）

**结论**：方向明确、实现语言与架构选择合适，TOML 配置与 CLI 是相对官方软件的实质优势；仍处开发期，重要工作机使用前建议先在备用设备验证。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-30 · 依据仓库 README 与 GitHub 元数据</sub>
