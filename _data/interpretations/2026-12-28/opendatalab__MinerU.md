---
date: 2026-12-28
repo: opendatalab/MinerU
category: agent
categoryLabel: SKILL / MCP / Agent
rating: 4.5
language: Python
stars: 87237
starGain: 963
url: https://github.com/opendatalab/MinerU
tags: [ai4science, document-analysis, docx, extract-data, layout-analysis, ocr, parser, pdf]
generatedAt: 2026-12-28T02:06:40.262Z
---

# opendatalab/MinerU · 项目解读

> **一句话**：把复杂 PDF 与 Office 文档转成 Agent 可引用的结构化数据

| 指标 | 值 |
| --- | --- |
| 分类 | SKILL / MCP / Agent |
| 评分 | 🌟🌟🌟🌟🌗 4.5 / 5.0 |
| 语言 | Python |
| 星标 | 87,237 |
| 今日新增 | +963 |
| 仓库 | https://github.com/opendatalab/MinerU |

## 1. 它解决什么问题

论文、财报与扫描文档版式复杂，直接抽取文本会丢失表格、公式与阅读顺序，导致 RAG 与代理引用失真；自建解析流程需要处理 OCR、版面分析和大文件分块。

## 2. 为什么是现在

文档解析正成为 Agent 工作流的基础设施；MinerU 4.5 以更小模型达到更高精度，同时提供 MCP、SDK、CLI 与多语言检索，适配模型上下文增长后的长文档处理需求。

## 3. 关键能力

- 解析 PDF、Word、PPT、扫描件并输出 Markdown/JSON 等 LLM 友好格式
- 支持超长、超宽与折叠页校正，保留表格、公式与图片位置关系
- 内置 OCR 与版面分析，提供多语言检索与按页/块引用
- 提供 Python SDK、命令行、可选 WebUI 与面向编码代理的 MCP 服务
- 4.5 版核心包更精简，并按 flash/basic/standard/advanced 分档模型

## 4. 架构与实现

采用版面检测、OCR、表格与公式识别等模块化模型串联，Python 库统一调度；解析结果附带页码与内容块坐标，以便下游引用定位；服务端与 WebUI 拆分为可选组件，核心依赖更轻。

## 5. 上手路径

1. 按平台文档安装 Python 包或使用 uv/pip 安装 MinerU 4.5 核心依赖
2. 准备需要解析的 PDF，执行命令行或调用 Python SDK 生成 Markdown/JSON
3. 在 Agent 中接入 MCP 服务，用自然语言请求解析并引用页码
4. 对含有复杂表格与公式的样张抽检输出，确认模型档位与硬件匹配

## 6. 风险与边界

- 复杂扫描件、手写内容与特殊字体仍可能出现识别误差
- 默认许可证为自定义条款，商业使用前需核对仓库许可文件
- 模型权重与 GPU 资源需要提前准备，大文档处理耗时较长
- 解析敏感文档时应使用本地部署，避免数据外传

## 7. 谁该用 / 谁别碰

构建 RAG、知识库、财报/论文分析流水线的团队与需要处理大量文档的个人。

## 8. 评分依据

热度增速 **97** · 社区规模 **92** · 更新活跃 **65** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.5 星**）

**结论**：成熟度高、生态完整的文档解析工具，4.5 版的精度与包体优化有实际价值；把它放在本地流水线并加入抽样校验，是目前较稳妥的用法。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-28 · 依据仓库 README 与 GitHub 元数据</sub>
