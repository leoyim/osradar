---
date: 2026-12-28
repo: TargetZero1/paperbat
category: mobile
categoryLabel: 移动 / 桌面 / 跨端
rating: 4
language: Rust
stars: 1141
starGain: null
url: https://github.com/TargetZero1/paperbat
tags: [adobe-acrobat, adobe-acrobat-alternative, cli, cross-platform, desktop-app, hayro, leptos, lopdf]
generatedAt: 2026-12-28T02:06:40.262Z
---

# TargetZero1/paperbat · 项目解读

> **一句话**：6.3 MB 的纯 Rust 离线 PDF 编辑器与 MCP 工具

| 指标 | 值 |
| --- | --- |
| 分类 | 移动 / 桌面 / 跨端 |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | Rust |
| 星标 | 1,141 |
| 今日新增 | — |
| 仓库 | https://github.com/TargetZero1/paperbat |

## 1. 它解决什么问题

常见 PDF 编辑器体积大、需订阅或上传文件；开发者和脚本使用者还需要稳定的命令行与代理调用方式，来处理批量 PDF 任务。

## 2. 为什么是现在

本地优先与轻量桌面工具需求上升；paperbat 用 Tauri + Leptos WASM 把编辑器压到约 6.3 MB，并同时提供 CLI 与 MCP 服务，覆盖人工与自动化两种使用方式。

## 3. 关键能力

- 约 6.3 MB 桌面端，支持离线打开、编辑与保存 PDF
- 提供 36 条命令的 CLI 与 23 个工具的 MCP 服务
- 内置离线模板、PDF Spaces、批量任务与搜索
- 通过 Scoop、AppImage 与 GitHub Releases 安装，Winget 正在提交
- 纯 Rust 实现，支持 Windows、Linux 与跨平台构建

## 4. 架构与实现

界面层采用 Tauri 与 Leptos（编译为 WASM），PDF 解析与编辑使用 Rust 的 lopdf 等库；核心能力抽象为命令与 MCP 工具，供桌面 UI、CLI 与 AI 代理复用，所有处理在本地完成。

## 5. 上手路径

1. 在 Windows 使用 scoop 安装，或从 Releases 下载对应平台包
2. 打开测试 PDF，试用文本/页面编辑并另存为新文件
3. 在终端运行 paperbat 命令查看帮助并批量处理样例
4. 在编码代理中配置 MCP 服务，限定可访问的目录范围

## 6. 风险与边界

- 项目成立仅 18 天，功能较广但稳定性与边界场景需验证
- PDF 编辑可能改变原文件结构，操作前请保留原始副本
- MCP 与 CLI 可读写本地文件，应限制授权范围
- Winget 尚未合并，安装应认准官方来源

## 7. 谁该用 / 谁别碰

需要轻量离线 PDF 编辑的用户，以及希望脚本化处理 PDF 的开发者与代理使用者。

## 8. 评分依据

热度增速 **92** · 社区规模 **56** · 更新活跃 **70** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：体积与功能组合有吸引力，CLI 与 MCP 是加分项；但新项目仍需观察，建议用于非关键文档并做好备份。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-28 · 依据仓库 README 与 GitHub 元数据</sub>
