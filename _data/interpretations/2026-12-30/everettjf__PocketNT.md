---
date: 2026-12-30
repo: everettjf/PocketNT
category: mobile
categoryLabel: 移动 / 桌面 / 跨端
rating: 4.5
language: C++
stars: 2455
starGain: null
url: https://github.com/everettjf/PocketNT
tags: [android, arm64, compatibility-layer, direct3d, emulation, kernel, nt-kernel, vulkan]
generatedAt: 2026-12-30T02:22:06.130Z
---

# everettjf/PocketNT · 项目解读

> **一句话**：在 Android 手机上以用户态 NT 内核直接运行 Windows 程序

| 指标 | 值 |
| --- | --- |
| 分类 | 移动 / 桌面 / 跨端 |
| 评分 | 🌟🌟🌟🌟🌗 4.5 / 5.0 |
| 语言 | C++ |
| 星标 | 2,455 |
| 今日新增 | — |
| 仓库 | https://github.com/everettjf/PocketNT |

## 1. 它解决什么问题

在手机上使用 Windows 桌面软件通常依赖虚拟机、云电脑或远程桌面，体验与成本都不理想；而 Wine 等兼容层主要在 x86 桌面运行，难以直接跑在 ARM 手机上。

## 2. 为什么是现在

PocketNT 自 0.1.0 起在 4 天内获得 2,455 星：它以用户态 NT 内核把未修改的 Windows 程序与微软 DLL 载入普通 Android 进程，ARM64 原生执行，x64 与 x86 借助 Windows 自带 Prism 转译器，不再需要虚拟机。

## 3. 关键能力

- 用户态 NT 内核：加载未修改的 Windows 程序与系统 DLL，直接响应其系统调用
- 多架构：ARM64 原生运行，x64 与 32 位 x86 通过 Windows 11 for Arm 的 Prism 转译
- 图形与声音：通过 Vulkan 提供 Direct3D 11（0.3.0 起 OpenGL 3.3），Direct2D/DirectWrite，音频走 Android 音频栈
- 桌面与外壳：自有开始菜单、任务栏、窗口切换、通知区，资源管理器式文件操作与安装包（MSI）支持
- 已验证程序清单：Edge、Firefox、VS Code、LibreOffice、Paint.NET、VLC、7-Zip、Notepad++、Git、Node.js、Python 等

## 4. 架构与实现

C++ 实现的用户态 NT 内核与系统服务层运行在 Android 应用进程内，负责 PE 加载、DLL 解析、系统调用应答与窗口消息；图形经 Vulkan 转译到 D3D11，桌面外壳与资源管理器由 PocketNT 自带。

## 5. 上手路径

1. 准备一台 Android 手机并预留充足存储（需要下载 Windows 组件与运行时）
2. 按项目提供的官网/视频指引完成手机端初始化与 Windows 语言包选择
3. 从清单中挑选已知可运行的程序逐个验证，先试 ARM64 版本以获最佳性能
4. x64/32 位程序依赖 Prism，测试时优先选择清单中标注的版本
5. 遇到失败程序时按模板提交 issue（设备型号、程序版本、日志）

## 6. 风险与边界

- 项目非常年轻且目前仅在一台设备（Pixel 10 Pro）上验证，兼容性高度依赖机型与系统版本
- 作者明确说明不强制 Windows 自身的权限边界（文件权限、AppContainer 等），不要用来运行不可信程序
- 运行 Windows 程序需要自行准备合法的 Windows 授权与安装介质
- 不支持的模块仍较多（应用商店打包应用、打印、AAC、防火墙、计划任务等）

## 7. 谁该用 / 谁别碰

喜欢在移动设备上折腾桌面软件的极客，以及研究 Windows 兼容层的开发者。

## 8. 评分依据

热度增速 **98** · 社区规模 **63** · 更新活跃 **90** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.5 星**）

**结论**：技术路径与已有成果都让人眼前一亮，已是可玩的开源项目；但成熟度与兼容性仍在早期，不适合当作可靠的生产工具。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-30 · 依据仓库 README 与 GitHub 元数据</sub>
