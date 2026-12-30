# 2026-12-30 · 逐项解读目录

本期共 16 个项目，独立解读 16 篇（未撰写 0 篇为 README 兜底）。

## 本期横向观察

- **「在别人的硬件上重画运行层」成为本期最集中的一条线**：tinydroid 把整台手机留给系统，只保留应用所见的那部分——6 MB 内存跑起 Android 应用；PocketNT 把用户态 NT 内核塞进 Android 进程，让 ARM64 原生执行 Windows 程序、x64 走 Prism 转译；nv-uefi-unlocker 则在驱动加载之前回退 GeForce 的张量吞吐限制。三者路径不同（兼容层、内核层、固件层），共同点是都拒绝接受厂商给定的运行边界，而代价分别是兼容列表、权限边界与保修风险。
- **桌面客户端正在被 Go 与 Rust 重写，且默认带代理接口**：motty 用 Go 把终端、SFTP、隧道与远控收进一个窗口，mygo 让纯 Go 单二进制在 GPU 上自绘原生 UI，OpenLogi 用 Rust + GPUI 重做罗技外设驱动，dbx 用 Rust 做出 25 MB 的多数据库客户端并内嵌 MCP 服务器。共同取向很明确：不依赖 Electron，体积与内存回到桌面原生水平，同时把配置写成纯文本、把能力暴露成 CLI 或 MCP，方便被脚本与代理驱动。
- **MCP 从「可选项」变成新项目的默认出口**：Concat 的 concat --mcp、gflow4ai 的本地 MCP 服务、GoAndBypassCloudflare 的 /mcp 端点、dbx 与 PCP 的 MCP 编辑器和端点——本期 16 个项目中至少 5 个把 MCP 做进了第一版。协议本身并不新鲜，真正变化的是产品形态：它们不再只面向人做界面，而是从一开始就假定「有一个代理会来调用我」，因此接口鉴权、任务队列与本地持久化被同步放进架构。
- **程序化视频正在吃掉「剪辑」与「生成」两端**：remotion 把视频定义为 React 组件的输出，可批量渲染到自有集群或 Lambda；Concat 让删除文字等于剪掉画面，并把 MCP 交给代理；gflow4ai 则把图像/视频生成做成持久化队列供代理调用。三者分别对应「编排层」「编辑层」「生成层」，拼起来是一条完整链路：代理写脚本、脚本编排时间线、模型提供素材。剩下的约束更多是许可（Remotion 自定义许可、Concat 的 AGPL）与平台条款，而非技术。
- **老牌基础设施仍然是榜单的稳定器**：ragflow（1,114 天）、remotion（2,380 天）、drawio（3,767 天）、filament（3,070 天）同台上榜，日增从 +21 到 +280 不等，却都在持续交付版本与文档。它们与 2–11 天的新仓（tinydroid、PocketNT、gflow4ai、GoAndBypassCloudflare）形成对照：热度可以一夜起落，但能被反复引用的仍是那些把边界条件、许可与工具链都写清楚的项目。
- **能力与风险同源：本期多个项目的边界需要自己划**：PocketNT 明确不强制 Windows 权限边界、tinydroid 在源码层限制一机一设备、GoAndBypassCloudflare 处理的是人机验证、nv-uefi-unlocker 改动固件前置状态、gflow4ai 依赖个人账号驱动第三方网页、reformed-agent 与 piratecontextprotocol 让代理直接读写本机文件与命令。这些设计都提高了可用性，也把授权、条款与数据边界的判断交回给使用者——选择前值得逐项确认。

## AI / 大模型

- **infiniflow/ragflow** · 🌟🌟🌟🌟🌗 4.5 — 把 RAG 检索与 Agent 能力合进一个上下文数据库（[Markdown](infiniflow__ragflow.md) / [HTML](infiniflow__ragflow.html)）

## SKILL / MCP / Agent

- **jub0t/Concat** · 🌟🌟🌟🌟🌗 4.5 — 本地运行、可被代理驱动的开源视频剪辑器（[Markdown](jub0t__Concat.md) / [HTML](jub0t__Concat.html)）
- **yungSNAT/reformed-agent** · 🌟🌟🌟🌟 4.0 — 不依赖 Python/Node 的 Rust 版 Hermes Agent 运行时（[Markdown](yungSNAT__reformed-agent.md) / [HTML](yungSNAT__reformed-agent.html)）
- **andrew-babo/gflow4ai** · 🌟🌟🌟🌟 4.0 — 让代理调用你自己的 Google Flow 账号生成图像与视频（[Markdown](andrew-babo__gflow4ai.md) / [HTML](andrew-babo__gflow4ai.html)）
- **thom-heinrich/piratecontextprotocol** · 🌟🌟🌟🌟 4.0 — 用一条链接把聊天机器人接到你自己的电脑与数据（[Markdown](thom-heinrich__piratecontextprotocol.md) / [HTML](thom-heinrich__piratecontextprotocol.html)）

## 前端 / Web

- **remotion-dev/remotion** · 🌟🌟🌟🌟🌗 4.5 — 用 React 把视频变成可编程、可批量渲染的代码产物（[Markdown](remotion-dev__remotion.md) / [HTML](remotion-dev__remotion.html)）
- **egoist/mygo** · 🌟🌟🌟🌟 4.0 — 用纯 Go 写桌面与移动应用，可混用原生自绘 UI 与系统 WebView（[Markdown](egoist__mygo.md) / [HTML](egoist__mygo.html)）
- **jgraph/drawio** · 🌟🌟🌟🌟 4.0 — 老牌开源绘图与白板应用的官方测试版仓库（[Markdown](jgraph__drawio.md) / [HTML](jgraph__drawio.html)）

## 后端 / 云原生

- **t8y2/motty** · 🌟🌟🌟🌟🌗 4.5 — 把 SSH、SFTP、端口转发、远程桌面与 AI 助手装进同一个窗口（[Markdown](t8y2__motty.md) / [HTML](t8y2__motty.html)）
- **AprilNEA/OpenLogi** · 🌟🌟🌟🌟🌗 4.5 — 用 Rust 重写的罗技键鼠驱动替代品，本地优先且配置即文本（[Markdown](AprilNEA__OpenLogi.md) / [HTML](AprilNEA__OpenLogi.html)）
- **athuld/GoAndBypassCloudflare** · 🌟🌟🌟🌗 3.5 — 用 Go 与浏览器池替代 FlareSolverr 的 Cloudflare 挑战处理服务（[Markdown](athuld__GoAndBypassCloudflare.md) / [HTML](athuld__GoAndBypassCloudflare.html)）

## 数据 / 数据库

- **t8y2/dbx** · 🌟🌟🌟🌟🌗 4.5 — 25 MB 的跨平台数据库客户端，覆盖 100+ 种数据库并内置 MCP 服务（[Markdown](t8y2__dbx.md) / [HTML](t8y2__dbx.html)）

## 移动 / 桌面 / 跨端

- **everettjf/PocketNT** · 🌟🌟🌟🌟🌗 4.5 — 在 Android 手机上以用户态 NT 内核直接运行 Windows 程序（[Markdown](everettjf__PocketNT.md) / [HTML](everettjf__PocketNT.html)）
- **zhinea/tinydroid** · 🌟🌟🌟🌟🌗 4.5 — 6 MB 内存跑 Android 应用的轻量兼容层，而非完整模拟器（[Markdown](zhinea__tinydroid.md) / [HTML](zhinea__tinydroid.html)）
- **physicsdolphin/nv-uefi-unlocker** · 🌟🌟🌟🌟 4.0 — 在驱动加载前回退 NVIDIA 消费级显卡的张量吞吐限制（[Markdown](physicsdolphin__nv-uefi-unlocker.md) / [HTML](physicsdolphin__nv-uefi-unlocker.html)）
- **google/filament** · 🌟🌟🌟🌟 4.0 — Google 开源的实时基于物理渲染引擎，面向移动端的极致轻量实现（[Markdown](google__filament.md) / [HTML](google__filament.html)）
