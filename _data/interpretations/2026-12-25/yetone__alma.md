---
date: 2026-12-25
repo: yetone/alma
category: mobile
categoryLabel: 移动 / 桌面 / 跨端
rating: 4
language: Go
stars: 1443
starGain: null
url: https://github.com/yetone/alma
tags: []
generatedAt: 2026-12-25T02:00:59.468Z
---

# yetone/alma · 项目解读

> **一句话**：跨五端的 AI 代理宿主与图形客户端

| 指标 | 值 |
| --- | --- |
| 分类 | 移动 / 桌面 / 跨端 |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | Go |
| 星标 | 1,443 |
| 今日新增 | — |
| 仓库 | https://github.com/yetone/alma |

## 1. 它解决什么问题

多个编码代理分散在终端，用户需要在桌面与手机间查看各会话状态、判断哪个在等待回复并远程接管。

## 2. 为什么是现在

代理运行时间长、需要随时审批；herdr 等宿主出现后，带图形界面与多端同步的客户端成为需求。

## 3. 关键能力

- 把 Claude Code、Codex、pi 等代理显示为对话，并提示哪一个在等待回复
- 自带代理，支持多家模型供应商、技能、MCP、内置浏览器与本地记忆
- 原生桌面（Go + Mygo）覆盖 macOS、Windows、Linux
- iOS（Swift 6/SwiftUI）与 Android（Kotlin/Compose）原生客户端
- 端到端加密中继连接手机与桌面

## 4. 架构与实现

仓库分 desktop-native、electron（Node 后端 sidecar，REST+WS、SQLite/Drizzle）、server-go（Go 移植，未完成部分回调 Node）、ios-native、android-native、relay-server 与共享契约（线程账本、加密中继、API 类型）。

## 5. 上手路径

1. 从 alma.now 下载对应平台客户端
2. 在桌面端连接本机已有代理
3. 配置模型供应商并验证对话显示
4. 配对手机端并测试中继连接

## 6. 风险与边界

- 仓库成立仅 1 天，仍处早期快速重构阶段（Go 端口尚未完全替代 Node）
- 跨端与中继涉及加密密钥和账号安全，需审查部署方式
- 自带代理会消耗模型额度
- 个人维护项目，长期可持续性待观察

## 7. 谁该用 / 谁别碰

需要在多设备间查看和接管编码代理的重度用户。

## 8. 评分依据

热度增速 **98** · 社区规模 **60** · 更新活跃 **83** · 工程成熟 **85**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：架构完整度超出一般新仓（原生五端、中继与账本规范），但成熟度与安全性需要时间验证，建议尝鲜而非生产依赖。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-25 · 依据仓库 README 与 GitHub 元数据</sub>
