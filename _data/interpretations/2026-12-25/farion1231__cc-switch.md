---
date: 2026-12-25
repo: farion1231/cc-switch
category: agent
categoryLabel: SKILL / MCP / Agent
rating: 4.5
language: Rust
stars: 163807
starGain: 309
url: https://github.com/farion1231/cc-switch
tags: [ai-tools, claude-code, codex, deepseek-harness, desktop-app, grok, grokbuild, hermes]
generatedAt: 2026-12-25T02:00:59.468Z
---

# farion1231/cc-switch · 项目解读

> **一句话**：跨平台桌面工具，一键切换 API 服务商并管理 MCP/技能

| 指标 | 值 |
| --- | --- |
| 分类 | SKILL / MCP / Agent |
| 评分 | 🌟🌟🌟🌟🌗 4.5 / 5.0 |
| 语言 | Rust |
| 星标 | 163,807 |
| 今日新增 | +309 |
| 仓库 | https://github.com/farion1231/cc-switch |

## 1. 它解决什么问题

同时使用多个 CLI 编码助手时，切换模型供应商要手改 JSON/TOML/YAML，MCP、Skills 与提示词也分散在各处，维护成本高。

## 2. 为什么是现在

模型供应商与编码代理宿主数量爆发，本地配置文件越来越碎，需要统一的桌面管理入口。

## 3. 关键能力

- 一键切换 API 服务商，免去手改配置文件
- 集中管理 MCP、Skills 与 Prompts
- 覆盖 Claude Code、Codex、Gemini CLI、Grok Build、OpenCode、Hermes、DeepSeek Harness、GitHub Copilot CLI、WorkBuddy 等二十余个工具
- 基于 Tauri 的桌面端支持 macOS、Windows、Linux
- 官方明确唯一官网为 ccswitch.io

## 4. 架构与实现

基于 Tauri 的跨平台桌面应用，Rust 后端配合前端界面，读取并改写各 CLI 的本地配置，实现供应商切换与扩展项管理。

## 5. 上手路径

1. 从官网或发布页下载对应平台安装包
2. 导入现有的服务商配置与密钥
3. 切换到目标服务商并确认 CLI 生效
4. 在界面中统一管理 MCP 与提示词

## 6. 风险与边界

- 工具会读写各助手配置与 API 密钥，需保护本机账户安全
- README 含赞助商推广链接，官方声明仅 ccswitch.io 为唯一官网，需谨防仿冒站
- 第三方中转服务的稳定性与隐私政策需自行评估
- issue 800+ 说明功能复杂、问题面较广

## 7. 谁该用 / 谁别碰

同时管理多个编码代理与 API 服务商的开发者。

## 8. 评分依据

热度增速 **89** · 社区规模 **96** · 更新活跃 **74** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.5 星**）

**结论**：解决了真实而高频的配置痛点，跨平台桌面形态成熟；使用重点在于确认官网来源并审慎管理密钥。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-25 · 依据仓库 README 与 GitHub 元数据</sub>
