---
date: 2026-12-29
repo: Companion-Inc/feynman
category: tools
categoryLabel: 开发工具 / 效率
rating: 4
language: TypeScript
stars: 10926
starGain: 228
url: https://github.com/Companion-Inc/feynman
tags: [ai-agent, arxiv, cli, literature-review, pi-coding-agent, research]
generatedAt: 2026-12-29T01:55:32.487Z
---

# Companion-Inc/feynman · 项目解读

> **一句话**：把文献调研与深度研究做成可调用的代理命令行

| 指标 | 值 |
| --- | --- |
| 分类 | 开发工具 / 效率 |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | TypeScript |
| 星标 | 10,926 |
| 今日新增 | +228 |
| 仓库 | https://github.com/Companion-Inc/feynman |

## 1. 它解决什么问题

做技术调研或文献综述时，研究者要在检索、筛选、阅读与引用核对之间反复切换；直接让通用聊天模型总结又容易遗漏来源或产生不实引用，过程难以复用。

## 2. 为什么是现在

编码代理与 MCP 工具生态让「多代理并行检索 + 引用核查」的工作流可以命令行化；项目把深度研究、文献综述和普通问答拆成不同子命令，并允许接入 Zotero 等个人知识库与本地模型。

## 3. 关键能力

- feynman 命令支持主题问答、lit 文献综述与 deepresearch 深度研究等工作流
- 深度研究采用并行研究员与引用检查，输出结构化报告
- 支持通过 MCP 接入 Zotero 等个人工具与数据源
- 提供 macOS/Linux/Windows 安装脚本、npm 包与本地模型/编辑器配置
- 附带面向 Codex 与 OpenCode 的 skills-only 打包方式
- 公开匿名遥测范围，可用环境变量关闭

## 4. 架构与实现

CLI 以 TypeScript 实现，解析命令后按工作流派发研究任务，并行调用多个研究代理与检索工具，汇总阶段执行引用核对并生成报告；模型供应商、本地模型与 MCP 工具通过配置接入，可选编辑器集成。

## 5. 上手路径

1. 通过官方脚本或 npm install -g @companion-ai/feynman 安装，并准备 Node.js 22.22+
2. 运行 feynman setup 登录或配置模型供应商，必要时接入本地模型
3. 先用 feynman "问题" 做一次小范围问答，检查引用来源
4. 再运行 feynman lit 或 feynman deepresearch 生成调研报告并逐条核对引用
5. 如需接入个人文献库，使用 feynman mcp add 配置 Zotero 等工具

## 6. 风险与边界

- 自动生成的综述可能遗漏关键文献或误读结论，正式使用前需回原文核对
- 默认向 PostHog 发送匿名使用数据（不含提示与论文内容），可在意时关闭
- 调用外部模型时研究主题与检索内容会发送至所选供应商，敏感课题需评估
- 工具输出不构成学术引用规范或事实保证，研究者需对最终内容负责

## 7. 谁该用 / 谁别碰

做文献调研、技术选型、竞品分析与技术尽调的研发人员、研究生与内容研究者。

## 8. 评分依据

热度增速 **89** · 社区规模 **77** · 更新活跃 **59** · 工程成熟 **90**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：把研究流程拆成可组合的子命令并公开遥测范围，方向务实；适合作为调研提速工具，但引用核验和结论判断仍必须由人完成。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-29 · 依据仓库 README 与 GitHub 元数据</sub>
