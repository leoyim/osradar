---
date: 2026-12-26
repo: KettuAI/Kettu
category: agent
categoryLabel: SKILL / MCP / Agent
rating: 4
language: TypeScript
stars: 2588
starGain: 296
url: https://github.com/KettuAI/Kettu
tags: [agent-client-protocol, agentic-coding, ai-agents, ai-coding, claude-code, codex, coding-agents, desktop-app]
generatedAt: 2026-12-28T04:48:16.958Z
---

# KettuAI/Kettu · 项目解读

> **一句话**：把几十个编码代理并排收进一个本地优先的工作台

| 指标 | 值 |
| --- | --- |
| 分类 | SKILL / MCP / Agent |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | TypeScript |
| 星标 | 2,588 |
| 今日新增 | +296 |
| 仓库 | https://github.com/KettuAI/Kettu |

## 1. 它解决什么问题

同时用多个 CLI 编码代理时，窗口、审批、文件 diff、终端与手机端查看彼此割裂，来回切换成本高；而多数统一界面要求上云或绑定账号。

## 2. 为什么是现在

并行使用多代理成为重度开发者的常态，本地优先与端到端加密的多端协同需求上升；Kettu 以桌面工作台加移动端形态在 66 天内积累 2,588★、单日 +296。

## 3. 关键能力

- 在一个窗口内并排运行自述的约 50 个编码代理，最多九个分栏，复用现有 CLI、订阅与自定义 API 服务商
- 运行前检查语法高亮 diff 与被标记命令，支持结构化审批与多步应答
- 统一侧栏聚合文件、diff、Git 状态、每会话终端、会话板与实时产物
- 内置页面、文档、幻灯片、PDF 与 Office 文件预览标注，并可导出
- 提供 iOS/Android/HarmonyOS 与 Web 客户端，支持 LAN、SSH 或自托管中继及端到端加密

## 4. 架构与实现

TypeScript 桌面/多端应用，本地优先：代码、会话与凭据留在用户设备，无对话遥测；远端通过 Wi-Fi、Tailscale、SSH 配对或自部署 kettu-relay，远程流量与可选工作区同步走端到端加密。

## 5. 上手路径

1. 从官网或发布页下载桌面端，确认本机已登录要使用的编码代理 CLI
2. 新建分栏并指定代理，体验 diff 与命令审批流程
3. 按需要选择 LAN、Tailscale/SSH 或自部署 kettu-relay 进行配对
4. 在手机或 Web 端连接，测试审批与产物预览

## 6. 风险与边界

- AGPL-3.0 许可，商业集成或对外提供网络服务前需确认合规义务
- 开放 issue 达 1,116 条，远超同期 2,588★ 的健康比例，稳定性与平台覆盖仍需打磨
- 「50 个编码代理」「零对话遥测」为 README 自述，实际集成深度与加密范围需按版本核验
- 复用用户订阅与自定义 API 服务商，多分栏并行会快速消耗额度并集中保管凭据

## 7. 谁该用 / 谁别碰

同时运行多个 CLI 编码代理、希望在桌面与手机间审批与查看产物的个人开发者；对许可证敏感的商业团队需先做合规评估。

## 8. 评分依据

热度增速 **91** · 社区规模 **63** · 更新活跃 **78** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：切中多代理并行的真实痛点，本地优先与多端加密的设计有辨识度；但 issue 规模与 AGPL 许可提示其仍在快速打磨期，适合尝鲜而非关键生产依赖。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-26 · 依据仓库 README 与 GitHub 元数据</sub>
