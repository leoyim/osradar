---
date: 2026-12-31
repo: paperclipai/paperclip
category: agent
categoryLabel: SKILL / MCP / Agent
rating: 4.5
language: TypeScript
stars: 125734
starGain: 425
url: https://github.com/paperclipai/paperclip
tags: [acpx, agent-orchestration, agent-skills, agentic-ai, ai-agents, ai-engineering, ai-governance, ai-tools]
generatedAt: 2026-12-31T01:57:33.234Z
---

# paperclipai/paperclip · 项目解读

> **一句话**：在浏览器里像管理公司一样管理一支 AI 代理团队

| 指标 | 值 |
| --- | --- |
| 分类 | SKILL / MCP / Agent |
| 评分 | 🌟🌟🌟🌟🌗 4.5 / 5.0 |
| 语言 | TypeScript |
| 星标 | 125,734 |
| 今日新增 | +425 |
| 仓库 | https://github.com/paperclipai/paperclip |

## 1. 它解决什么问题

同时使用多个代理时，任务、权限、技能、成本与历史分散在各工具里，缺少统一的任务分配、审核与治理。

## 2. 为什么是现在

项目 303 天积累 125,734★，持续高频更新到 v2026.1221.0；本期 +425，仍是代理编排类热度最高的项目之一。

## 3. 关键能力

- 代理任务管理：任务、审批与评审门，可按 diff、截图与测试验收
- 组织架构：人与代理混合的角色、权限、委派与作用域密钥
- 代理培训：技能工作室、评测与测试运行、技能版本历史
- 运行时：跨模型与代理适配器、沙箱、MCP、SSO、RBAC 与成本控制
- 心跳机制：代理按任务分配、跟进消息或计划唤醒

## 4. 架构与实现

Node.js 服务端加 React 前端（server/、ui/、cli/、packages/、skills/ 等），以 pnpm 与 Turborepo 管理多包；任务与文档持久化在自有数据库，适配器以子进程或远程会话方式运行代理。

## 5. 上手路径

1. 用 npx 或 Docker 按 Quickstart 起本地实例，先创建单人工作区
2. 接入一个常用代理并填入 API Key，观察心跳与任务领取
3. 配置一条从任务到审批的完整流程，验证锁与审计
4. 团队试用前规划角色、密钥作用域与成本上限
5. 阅读「What Paperclip is not」确认能力边界

## 6. 风险与边界

- 安装包与镜像体积较大，自托管需要数据库与队列运维
- 代理被授予文件与命令权限，需配合沙箱与最小权限
- 迭代非常快，升级前应阅读发布说明并备份数据
- issue 数量较多（6,764），部分功能问题依赖社区响应

## 7. 谁该用 / 谁别碰

同时运行多个代理的团队、平台工程与 IT 管理者。

## 8. 评分依据

热度增速 **94** · 社区规模 **97** · 更新活跃 **80** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.5 星**）

**结论**：定位清晰（代理的「公司操作系统」），治理与审计做得比多数编排器完整；建议先单团队试点，再评估跨部门推广。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-31 · 依据仓库 README 与 GitHub 元数据</sub>
