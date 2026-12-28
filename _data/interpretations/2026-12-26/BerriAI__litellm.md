---
date: 2026-12-26
repo: BerriAI/litellm
category: ai
categoryLabel: AI / 大模型
rating: 4.5
language: Python
stars: 66078
starGain: 271
url: https://github.com/BerriAI/litellm
tags: [ai-gateway, anthropic, azure-openai, bedrock, gateway, langchain, litellm, llm]
generatedAt: 2026-12-28T04:48:16.958Z
---

# BerriAI/litellm · 项目解读

> **一句话**：一个网关统一接入上百家模型服务商，并管住密钥、成本与护栏

| 指标 | 值 |
| --- | --- |
| 分类 | AI / 大模型 |
| 评分 | 🌟🌟🌟🌟🌗 4.5 / 5.0 |
| 语言 | Python |
| 星标 | 66,078 |
| 今日新增 | +271 |
| 仓库 | https://github.com/BerriAI/litellm |

## 1. 它解决什么问题

应用一旦要接入多家模型供应商，就得维护多套 SDK、鉴权与计费口径，切换模型还要改代码；团队共享密钥时更难追踪谁花了多少、如何限流与加护栏。

## 2. 为什么是现在

模型供应商数量持续扩张、企业开始把多模型路由与成本核算收进统一入口，AI 网关成为推理侧的基础设施层；LiteLLM 以 OpenAI 兼容格式和代理服务形态积累了 6.6 万星，本期仍保持 +271 的稳定增长。

## 3. 关键能力

- 用 OpenAI 格式统一调用自述的 100+ 家模型服务商，覆盖 OpenAI、Anthropic、Gemini、Bedrock、Azure 等，亦可直接作 Python SDK 集成
- Proxy Server 提供虚拟密钥、支出追踪、护栏、负载均衡与管理后台
- README 列出 A2A 协议、MCP Bridge 与 MCP Gateway 等代理互联能力
- 组件化拆分网关/后端/UI，配套托管 Postgres（读写）、Redis、版本化对象存储与自动生成的 MASTER KEY
- README 自述在 1k RPS 下 P95 延迟 8ms

## 4. 架构与实现

Python 生态为主、自述含 Rust 核心，提供 Python SDK 与可集中部署的代理服务；生产形态把网关、后端与 UI 拆为独立服务，依赖托管 Postgres、Redis 与对象存储保存代理状态，密钥交由云厂商密钥管理服务。

## 5. 上手路径

1. 按官方文档用 pip 安装并以 Python SDK 跑通一次 OpenAI 格式调用
2. 需要团队共享时启动 Proxy Server，配置模型与虚拟密钥
3. 开启支出追踪、护栏与负载均衡，接入管理后台
4. 在自有并发流量下复测延迟，并核对 LICENSE 条款

## 6. 风险与边界

- GitHub 许可标识为 NOASSERTION，商用前需人工阅读仓库 LICENSE 确认授权
- 100+ 供应商与 8ms P95 等数字均属 README 自述与基准口径，需按自身网络与模型复测
- 虚拟密钥、MASTER KEY 与日志集中存储，网关成为单点高权限组件，需做好密钥与审计隔离
- 6,480 条开放 issue 反映功能面广、边缘场景多，升级前宜锁定版本

## 7. 谁该用 / 谁别碰

需要统一多模型入口、做成本分摊与权限治理的 AI 平台与后端团队；不适合只想调单一模型 API 的轻量脚本。

## 8. 评分依据

热度增速 **91** · 社区规模 **93** · 更新活跃 **80** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.5 星**）

**结论**：代理侧事实标准之一，定位与功能密度都经过大规模验证；落地重点在许可核对、密钥治理与用自己的负载复测性能。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-26 · 依据仓库 README 与 GitHub 元数据</sub>
