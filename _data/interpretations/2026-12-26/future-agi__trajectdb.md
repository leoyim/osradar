---
date: 2026-12-26
repo: future-agi/trajectdb
category: data
categoryLabel: 数据 / 数据库
rating: 4
language: Rust
stars: 181
starGain: 64
url: https://github.com/future-agi/trajectdb
tags: [ai-agents, clickhouse, database, mcp, multimodal, observability, opentelemetry, postgresql]
generatedAt: 2026-12-28T04:48:16.958Z
---

# future-agi/trajectdb · 项目解读

> **一句话**：以 ATQL 查询智能体轨迹与多模态遥测的 Rust 单二进制数据库

| 指标 | 值 |
| --- | --- |
| 分类 | 数据 / 数据库 |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | Rust |
| 星标 | 181 |
| 今日新增 | +64 |
| 仓库 | https://github.com/future-agi/trajectdb |

## 1. 它解决什么问题

智能体轨迹、宽属性追踪、语音与多模态遥测兼具时序、树状执行与检索需求，用通用数据库拼接日志与向量库会带来 ETL 与关联查询成本。

## 2. 为什么是现在

Agent 轨迹数据规模与可回放需求上升，同属 future-agi 的评估平台需要轨迹底座；该项目成立 12 天获 181★、单日 +64，热度分位 97。

## 3. 关键能力

- 以 ATQL 扩展 ANSI PostgreSQL 与 ClickHouse SQL，支持 TRAJECTORY 轨迹模式匹配
- 提供 SHOW TREE、SHOW TIMELINE、DIFF TRAJECTORIES、REPLAY、ANALYZE CACHE 等执行取证能力
- 支持 BM25 与向量混合检索 RRF(...)，以及零 ETL 的 Parquet/Iceberg 联查
- 可嵌入式运行、以小于 215 KiB 的 WASM 运行于浏览器、单节点部署或运行在 S3/GCS
- 提供预编译二进制、Homebrew、Docker 与纯 Python 标准库的浏览器 IDE TrajectDB Studio

## 4. 架构与实现

Rust 单二进制数据库，SQL 层兼容 PostgreSQL/ClickHouse 语法并叠加轨迹扩展；部署形态覆盖嵌入式、浏览器 WASM、单节点与对象存储，README 列出在 CI 中执行的基准与验证脚本。

## 5. 上手路径

1. 按 Install 选择预编译二进制、Homebrew 或 Docker 启动本地回环演示
2. 用 ATQL 的 20 秒示例导入一段轨迹并尝试 TRAJECTORY 与 SHOW TREE
3. 在本地复现 README 列出的基准与验证脚本，核对指标
4. 按需启用 Parquet/Iceberg 零 ETL 联查或浏览器 IDE

## 6. 风险与边界

- 「PB 级」「2,000 属性宽轨迹」及基准数字均为 README 自述，需在自有数据上复现
- 成立约 12 天却有 80 条开放 issue，接口与性能表现仍在早期阶段
- 与 future-agi/future-agi 同源，生态与路线存在耦合，选型时应一并评估两个项目的演进
- Apache-2.0 许可；浏览器 WASM 与对象存储形态下的数据权限与凭据管理需自行设计

## 7. 谁该用 / 谁别碰

研究智能体轨迹存储、回放与执行取证的基础设施工程师；不适合需要长期稳定商业支持的团队直接依赖。

## 8. 评分依据

热度增速 **97** · 社区规模 **40** · 更新活跃 **78** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：把轨迹查询、取证与混合检索收进一个 Rust 二进制，方向新颖且与同源评估平台互补；极新、自述指标多，宜以小规模数据复现后再判断。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-26 · 依据仓库 README 与 GitHub 元数据</sub>
