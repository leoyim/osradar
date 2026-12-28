---
date: 2026-12-26
repo: apache/paimon
category: data
categoryLabel: 数据 / 数据库
rating: 4.5
language: Java
stars: 3478
starGain: null
url: https://github.com/apache/paimon
tags: [big-data, data-ingestion, flink, paimon, real-time-analytics, spark, streaming-datalake, table-store]
generatedAt: 2026-12-28T04:48:16.958Z
---

# apache/paimon · 项目解读

> **一句话**：面向 Flink 与 Spark 的实时湖仓表格式

| 指标 | 值 |
| --- | --- |
| 分类 | 数据 / 数据库 |
| 评分 | 🌟🌟🌟🌟🌗 4.5 / 5.0 |
| 语言 | Java |
| 星标 | 3,478 |
| 今日新增 | — |
| 仓库 | https://github.com/apache/paimon |

## 1. 它解决什么问题

流批一体场景里，既有表格式难以兼顾高吞吐流式更新与批量分析，实时写入与历史查询之间的快照一致性和列演进成本较高。

## 2. 为什么是现在

实时湖仓架构逐渐落地，Flink 社区出身的 Paimon 以 LSM 主键表与 Data Evolution 补齐流式更新和列级演进，成为 Apache 顶级项目之一；本期按 velocity 口径入榜。

## 3. 关键能力

- Append 表与主键表共享版本化快照和基于 manifest 的文件管理
- 主键表采用 LSM 布局支持流式更新，同时服务流批作业
- Append 表可开启 Data Evolution，按行 ID 对齐列文件、仅更新选中列并保留未触及列的文件
- Data Evolution 使用位置列合并，独立于主键表的 LSM 合并
- 与 Flink、Spark 集成，前身 Flink Table Store，架构借鉴 Iceberg

## 4. 架构与实现

Java 实现的湖仓表格式，以快照与 manifest 管理文件，主键表走 LSM 合并、Append 表可选位置列合并；README 主要提供 ASF 协作、邮件列表、Slack 与 Maven 构建说明，设计细节见 paimon.apache.org。

## 5. 上手路径

1. 在 Flink 或 Spark 环境中引入匹配版本的 Paimon 依赖
2. 创建一张 Append 表或主键表，跑通流式写入与批式读取
3. 按更新模式评估是否开启 Data Evolution 并验证列级更新
4. 通过 mvn clean install -DskipTests 参与构建或从官网文档核对引擎版本兼容矩阵

## 6. 风险与边界

- 1,083 条开放 issue，主键表压缩与 Data Evolution 的参数调优需要结合引擎版本实测
- 本期按 velocity 口径统计热度，未给出单日新增星标，不宜直接比较涨幅
- README 以协作与构建说明为主，功能细节与最佳实践需回到官网文档，存在信息差
- Apache-2.0 许可；与 Iceberg、Hudi 等表格式并存，迁移与选型需评估工具链支持

## 7. 谁该用 / 谁别碰

正在用 Flink/Spark 构建流批一体湖仓的数据平台与实时数仓团队。

## 8. 评分依据

热度增速 **93** · 社区规模 **70** · 更新活跃 **78** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.5 星**）

**结论**：在实时更新与列级演进上设计取舍明确，是实时湖仓方向的重要选项；落地前应在目标 Flink/Spark 版本上做压缩与查询性能验证。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-26 · 依据仓库 README 与 GitHub 元数据</sub>
