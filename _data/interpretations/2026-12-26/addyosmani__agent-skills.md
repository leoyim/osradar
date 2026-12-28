---
date: 2026-12-26
repo: addyosmani/agent-skills
category: agent
categoryLabel: SKILL / MCP / Agent
rating: 4
language: JavaScript
stars: 126772
starGain: 139
url: https://github.com/addyosmani/agent-skills
tags: [agent-skills, antigravity, claude-code, codex, cursor, skills]
generatedAt: 2026-12-28T04:48:16.958Z
---

# addyosmani/agent-skills · 项目解读

> **一句话**：把软件交付六阶段固化为代理必须执行的工程技能

| 指标 | 值 |
| --- | --- |
| 分类 | SKILL / MCP / Agent |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | JavaScript |
| 星标 | 126,772 |
| 今日新增 | +139 |
| 仓库 | https://github.com/addyosmani/agent-skills |

## 1. 它解决什么问题

编码代理容易跳过需求澄清、测试与验收直接写实现，产出「看起来对」但缺乏证据的代码，团队难以复用一致的质量门禁。

## 2. 为什么是现在

随着代理承担更长链路的开发任务，如何把资深工程师的流程与质量习惯固化下来成为焦点；该仓库以 12.6 万星成为代理技能类别的关注高地，本期 +139。

## 3. 关键能力

- 以 define/plan/build/verify/review/ship 六阶段组织约 26 个技能，覆盖 /spec、/plan、/build、/test、/review、/ship
- 每个技能包含步骤、检查点与退出条件，强调「流程而非文档」
- 内置反合理化借口清单，针对「稍后再补测试」等常见跳过理由给出对策
- 要求以测试通过、构建输出、运行时数据等证据收尾，不认可「看起来没问题」
- SKILL.md 作为入口渐进式加载参考文件，控制 token 消耗，另附代理人格与检查清单

## 4. 架构与实现

JavaScript/Markdown 的技能集合，通过 Claude Code、Codex、Cursor、Antigravity 等宿主的技能与命令机制注入；以入口文件加按需加载的参考文档组织，配套 Meta 技能判断该用哪个技能。

## 5. 上手路径

1. 按 Quick Start 将技能安装到所用代理宿主并确认命令可用
2. 在一个小功能上从 /spec 走到 /ship，完整体验质量门禁
3. 按团队实际流程裁剪检查点与证据要求
4. 在 CI 中复核技能要求的测试与构建证据是否真实通过

## 6. 风险与边界

- 流程较重，会明显增加交互轮次与 token 消耗，不适合一次性小改动
- 仓库有更名记录，引用旧路径或旧文档链接时需以当前名称为准
- 143 条开放issue、活动分 57，成熟度较高但近期迭代节奏偏缓
- 技能要求为作者自述的工程规范，与团队既有流程冲突时需人工取舍

## 7. 谁该用 / 谁别碰

希望把评审、测试与发布门禁交给代理执行的工程团队与技术负责人；不适合追求极简交互的个人玩具项目。

## 8. 评分依据

热度增速 **79** · 社区规模 **96** · 更新活跃 **57** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：把「代理该按什么流程交付」系统化、可执行化，反合理化与证据约束是亮点；引入时建议先在一个受控项目上校准流程强度。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-26 · 依据仓库 README 与 GitHub 元数据</sub>
