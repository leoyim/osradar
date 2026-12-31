---
date: 2026-12-31
repo: JuliusBrussee/caveman
category: ai
categoryLabel: AI / 大模型
rating: 4
language: Go
stars: 129620
starGain: 197
url: https://github.com/JuliusBrussee/caveman
tags: [ai, anthropic, caveman, claude, claude-code, llm, meme, prompt-engineering]
generatedAt: 2026-12-31T01:57:33.234Z
---

# JuliusBrussee/caveman · 项目解读

> **一句话**：让编码代理少说废话、少读上下文的省钱技能与本地代理

| 指标 | 值 |
| --- | --- |
| 分类 | AI / 大模型 |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | Go |
| 星标 | 129,620 |
| 今日新增 | +197 |
| 仓库 | https://github.com/JuliusBrussee/caveman |

## 1. 它解决什么问题

编码代理的账单有很大一部分花在冗长回答与长工具输出上，而开发者往往只需要结论与可回滚的改动。

## 2. 为什么是现在

5.0 新增 Read less 读题能力并默认开启全部节省项；自述在 Terminal-Bench 4 上每解决任务比 Codex 便宜 21%，本期 129,620★、+197。

## 3. 关键能力

- Caveman 语音风格：压缩回答长度，同时保留原始内容可恢复
- Read less：按问题裁剪读取的上下文，自述会话成本下降 42.9%
- Blocks：代码模式下脚本只写一次并复用执行结果，示例中一次测试运行由 397 token 降至 76
- 覆盖 30+ 代理与 CLI，含 Claude Code 插件、Codex、Gemini CLI、OpenCode 等
- 本地运行，使用本机已有登录与密钥，一条 npx 命令安装

## 4. 架构与实现

Go 编写的本地代理与命令（engine、proxy、mcp、hooks、installer 等目录），通过插件与钩子接入各家编码代理，在请求与工具输出路径上做压缩与缓存；仓库附带 benchmarks、evals 与测试套件。

## 5. 上手路径

1. 在 Node.js 22.13+ 环境执行 npx @caveman-ai/cli@latest，确认将改动的代理配置
2. 先用只读问答对比开启前后的回答长度与可读性
3. 在测试命令上观察 Blocks 的 token 变化并确认结果可复现
4. 需要回退时保留原始输出或关闭对应开关
5. 在自有任务集上复测节省幅度，不直接采信官方基准

## 6. 风险与边界

- 压缩输出可能丢失细节，复杂排错与文档场景建议保留原模式
- 基准由项目自测，模型与价格变动会影响实际节省
- 安装会改写多个代理配置，需确认变更范围并保留备份
- 项目由单一作者主导提交，长期维护依赖社区参与

## 7. 谁该用 / 谁别碰

日常使用 Claude Code、Codex 等编码代理且关注 token 成本的开发者。

## 8. 评分依据

热度增速 **80** · 社区规模 **95** · 更新活跃 **65** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：思路直接、开关清晰，适合愿意用少量可读性换成本的个人与团队；建议小范围对比后再全量启用。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-31 · 依据仓库 README 与 GitHub 元数据</sub>
