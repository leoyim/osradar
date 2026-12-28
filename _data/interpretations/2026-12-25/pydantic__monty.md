---
date: 2026-12-25
repo: pydantic/monty
category: backend
categoryLabel: 后端 / 云原生
rating: 4.5
language: Rust
stars: 9873
starGain: 118
url: https://github.com/pydantic/monty
tags: [python, rust, sandbox, sandboxing]
generatedAt: 2026-12-25T02:00:59.468Z
---

# pydantic/monty · 项目解读

> **一句话**：用 Rust 写成的轻量 Python 沙箱，专门运行 AI 生成的代码

| 指标 | 值 |
| --- | --- |
| 分类 | 后端 / 云原生 |
| 评分 | 🌟🌟🌟🌟🌗 4.5 / 5.0 |
| 语言 | Rust |
| 星标 | 9,873 |
| 今日新增 | +118 |
| 仓库 | https://github.com/pydantic/monty |

## 1. 它解决什么问题

在服务端运行 LLM 生成的代码需要隔离，但容器沙箱启动慢、资源开销大，难以支撑高频、短时的执行请求。

## 2. 为什么是现在

代理与代码执行需求激增，需要毫秒级启动、边界清晰的安全解释环境。

## 3. 关键能力

- 池化后检出沙箱实例不到 1 毫秒，网络托管版约 20 毫秒
- 沙箱内不存在文件系统、环境变量与网络，只能通过宿主传入的函数与挂载交互
- 提供 Python、JavaScript/TypeScript、Rust 三种包
- 支持同步/异步会话池与受限宿主函数
- 商业侧 Agent Sandboxes 复用同一执行器并提供运行追踪

## 4. 架构与实现

Rust 实现的 Python 解释器子集，支持 Python 3.15 相关语法与特性；以宿主函数作为能力边界，商业版 Pydantic Logfire Agent Sandboxes 在网络上托管同一批 worker 并记录每次执行。

## 5. 上手路径

1. 用 `uv add pydantic-monty`、`npm install @pydantic/monty` 或 `cargo add monty` 安装
2. 用 pool.checkout() 获取会话并执行模型生成的代码
3. 只向沙箱暴露必要的宿主函数
4. 记录执行结果与异常用于审计

## 6. 风险与边界

- 仍是 Python 子集，第三方库与不支持的语法会失败
- 安全边界取决于宿主暴露的函数，错误暴露文件或网络能力会引入风险
- 项目 issue 320+，接口仍在演进
- 使用托管版与日志追踪会产生额外数据流与费用

## 7. 谁该用 / 谁别碰

需要在服务端安全执行模型生成代码的平台工程师。

## 8. 评分依据

热度增速 **92** · 社区规模 **75** · 更新活跃 **73** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.5 星**）

**结论**：以解释器级隔离换取启动速度，思路清晰；落地前要摸清其语言子集与宿主函数边界。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-25 · 依据仓库 README 与 GitHub 元数据</sub>
