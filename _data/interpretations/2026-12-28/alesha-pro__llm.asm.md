---
date: 2026-12-28
repo: alesha-pro/llm.asm
category: ai
categoryLabel: AI / 大模型
rating: 4
language: Assembly
stars: 9740
starGain: 179
url: https://github.com/alesha-pro/llm.asm
tags: [assembly, avx2, bare-metal, gpu, llm, machine-learning, nasm, nvidia]
generatedAt: 2026-12-28T02:06:40.262Z
---

# alesha-pro/llm.asm · 项目解读

> **一句话**：绕过 Linux 与 CUDA 的裸机 Ring-0 汇编 AI 实验

| 指标 | 值 |
| --- | --- |
| 分类 | AI / 大模型 |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | Assembly |
| 星标 | 9,740 |
| 今日新增 | +179 |
| 仓库 | https://github.com/alesha-pro/llm.asm |

## 1. 它解决什么问题

常规模型推理依赖操作系统、CUDA 与驱动栈；要让模型在最底层直接控制硬件并自我扩展应用，需要一套从 UEFI 到 GPU 指令都可控的极简运行时。

## 2. 为什么是现在

个人项目开始探索「模型作为操作系统内核代理」的边界：llm.asm 用纯汇编与手写 SASS 在 RTX 3090 上运行 Qwen4-35B-A3B，并内置 C 编译器让模型热重载 Ring-0 应用，代表硬件级 AI 实验的一类方向。

## 3. 关键能力

- 纯 UEFI x86-64 Ring-0 引导，不依赖 Linux、CUDA、驱动与 libc
- 手写 SM86 SASS 与量化推理内核，在单卡 22 GB 显存内运行 35B 级模型与 64K 上下文
- 内置 Tiny C 编译器与 RAM-FS，可编译标准 C 子集并在 Ring-0 内执行
- 模型可通过 app write/read/list/run 等指令热重载 16 个应用槽位
- 提供约 22 Hz 的分屏帧缓冲界面、GPU HUD 与本地 HTTP 接口

## 4. 架构与实现

启动后由汇编引导器初始化私有页表、PCIe BAR0 与显存映射，加载自定义 SASS 推理内核；模型权重通过 EFI 块设备协议流式读取，模型生成的 C 应用经内置编译器在内存中生成机器码并由运行时沙箱执行。

## 5. 上手路径

1. 确认主板支持 UEFI、使用 RTX 3090 并准备空白 U 盘
2. 按 README 的 Quick Start 构建引导镜像并写入 U 盘
3. 在目标机器从 UEFI 启动，按屏幕提示下载或放置量化模型权重
4. 通过左侧对话窗测试推理，按 F1 查看 GPU HUD 与热重载应用示例

## 6. 风险与边界

- Ring-0 裸机程序可完全控制硬件，错误的启动介质或指令可能损坏数据
- 仅适配特定 CPU、UEFI 与 RTX 3090 环境，通用性有限
- 自述性能与指令级数据需要按文档自行复现，仓库未声明标准开源许可证
- 快速迭代中的实验性项目，不建议用于生产或存放敏感数据

## 7. 谁该用 / 谁别碰

关注底层系统、GPU 指令、操作系统与 AI 推理交叉领域的实验者与研究者。

## 8. 评分依据

热度增速 **81** · 社区规模 **77** · 更新活跃 **68** · 工程成熟 **80**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：极硬核的可行性实验，展示把模型放进 Ring-0 的完整链路；把它当作可复现的研究范例更合适，而不是可直接部署的工具。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-28 · 依据仓库 README 与 GitHub 元数据</sub>
