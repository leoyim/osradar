# 2026-12-31 · 逐项解读目录

本期共 21 个项目，独立解读 21 篇（未撰写 0 篇为 README 兜底）。

## 本期横向观察

- **代理的成本与纪律开始被单独定价**：caveman 用更短的输出和更小的上下文直接对账单下手，superpowers 用需求澄清、TDD 与子代理评审约束代理的行为，paperclip 与 superplane 则把任务、权限、审批和成本放进组织与流水线。三者分别对应「省 token」「管过程」「管组织」，共同点是代理不再被当作一个聊天窗口，而是被当作需要计量、审计和约束的劳动力。
- **桌面与渲染运行时在去壳、去云化**：raea 把视频与动效渲染放回本机 GPU，渲染过程由代码描述、代理修改；kestrel 用一个 Rust 二进制替代多个数据库与集群客户端；nsh 用 Rust 与 TSX 在六端调用原生视图；lottie-ios 继续用原生渲染承担动效。它们的共同取向是拒绝 WebView 与 Electron 这层通用壳，把性能和输入体验交回平台本身，代价则是逐端适配与验证成本。
- **工具默认长出一个代理接口**：FluxDown 内置 MCP 服务器管理下载，react-bits 用 MCP 让代理查找与安装组件，ai-pose-gallery 开放 Remote MCP 端点供只读检索，raea、superpowers 与 paperclip 都以技能或适配器形式接入编码代理。MCP 与技能包已经不再是可以后补的特性，而是新项目第一版就假定的调用入口。
- **素材、组件与设计规范被做成可检索的资产**：ai-pose-gallery-zh 把三个日文参考站合成带索引、合成台与 ComfyUI 插件的工作台，react-bits 把 220+ 动效组件做成可预览、可被代理检索的目录，unslop 则把「什么样的界面像 AI 生成的」写成可执行的检查清单。它们都在把过去散落在设计稿、网盘与经验里的东西，变成可被程序和代理复用的结构化资产，同时把授权与分级问题带到台前。
- **七年老将与七天新秀同台**：本期 21 项里既有 dbeaver（4,089 天）、lottie-ios（3,737 天）、memos（1,848 天）这样长期维护的基础设施，也有 kestrel（7 天）、Maglev（59 天）、unslop（62 天）、dsh-Go（67 天）这样的新项目；中位年龄约 271 天。老项目靠生态与稳定性，新项目靠切中一个新痛点，评判标准并不相同：前者看升级与兼容，后者看是否能撑过第一个版本周期。
- **能力与边界同源，使用前需自行划线**：dsh-Go 的部分平台安装包未签名且可远程控制设备，Maglev 支持从第三方平台下载视频，ai-pose-gallery 图库含 18+ 分区且素材来自第三方作者，deer-flow 的管理员权限等同主机代码执行，raea、react-bits、superplane 与 nsh 的许可为非标准条款。这些设计都提升了可用性，也把授权、合规与安全的判断交回使用者，选择前值得逐项确认。

## AI / 大模型

- **firecrawl/firecrawl** · 🌟🌟🌟🌟🌗 4.5 — 把网页变成代理可读知识的抓取与检索基础设施（[Markdown](firecrawl__firecrawl.md) / [HTML](firecrawl__firecrawl.html)）
- **anhao/ai-pose-gallery-zh** · 🌟🌟🌟🌟 4.0 — 三站合一的 AI 绘画角色参考库与 ComfyUI 插件（[Markdown](anhao__ai-pose-gallery-zh.md) / [HTML](anhao__ai-pose-gallery-zh.html)）
- **JuliusBrussee/caveman** · 🌟🌟🌟🌟 4.0 — 让编码代理少说废话、少读上下文的省钱技能与本地代理（[Markdown](JuliusBrussee__caveman.md) / [HTML](JuliusBrussee__caveman.html)）
- **unslothai/unsloth** · 🌟🌟🌟🌟 4.0 — 在本地运行与微调大模型的桌面应用与训练库（[Markdown](unslothai__unsloth.md) / [HTML](unslothai__unsloth.html)）

## SKILL / MCP / Agent

- **shinyobjectz/raea** · 🌟🌟🌟🌟🌗 4.5 — 让代理用代码直接渲染视频、动效与游戏（[Markdown](shinyobjectz__raea.md) / [HTML](shinyobjectz__raea.html)）
- **obra/superpowers** · 🌟🌟🌟🌟🌗 4.5 — 给编码代理装上一套完整的软件开发方法论（[Markdown](obra__superpowers.md) / [HTML](obra__superpowers.html)）
- **paperclipai/paperclip** · 🌟🌟🌟🌟🌗 4.5 — 在浏览器里像管理公司一样管理一支 AI 代理团队（[Markdown](paperclipai__paperclip.md) / [HTML](paperclipai__paperclip.html)）
- **bytedance/deer-flow** · 🌟🌟🌟🌟🌗 4.5 — 可扩展的长程 SuperAgent 运行框架（[Markdown](bytedance__deer-flow.md) / [HTML](bytedance__deer-flow.html)）

## 前端 / Web

- **heydamir/unslop** · 🌟🌟🌟🌟 4.0 — 把「AI 味」界面改回有设计感的 Claude 技能（[Markdown](heydamir__unslop.md) / [HTML](heydamir__unslop.html)）
- **DavidHDev/react-bits** · 🌟🌟🌟🌟 4.0 — 220+ 动效 React 组件库，同时面向人和代理（[Markdown](DavidHDev__react-bits.md) / [HTML](DavidHDev__react-bits.html)）

## 后端 / 云原生

- **zerx-lab/FluxDown** · 🌟🌟🌟🌟 4.0 — Rust 写的多协议下载管理器，带浏览器扩展与 MCP（[Markdown](zerx-lab__FluxDown.md) / [HTML](zerx-lab__FluxDown.html)）
- **ashishps1/awesome-system-design-resources** · 🌟🌟🌟🌟 4.0 — 系统设计学习与面试准备的免费资源索引（[Markdown](ashishps1__awesome-system-design-resources.md) / [HTML](ashishps1__awesome-system-design-resources.html)）
- **sequester0/kestrel** · 🌟🌟🌟🌟 4.0 — 用一个原生 Rust 客户端连数据库、队列、集群与 Jenkins（[Markdown](sequester0__kestrel.md) / [HTML](sequester0__kestrel.html)）
- **rorygallagher2024/glasshouse** · 🌟🌟🌟🌟 4.0 — 给已 root 的 LG webOS 电视一套本地化的控制与隐私工具（[Markdown](rorygallagher2024__glasshouse.md) / [HTML](rorygallagher2024__glasshouse.html)）

## 数据 / 数据库

- **usememos/memos** · 🌟🌟🌟🌟 4.0 — 自托管的轻量笔记与个人时间线（[Markdown](usememos__memos.md) / [HTML](usememos__memos.html)）
- **dbeaver/dbeaver** · 🌟🌟🌟🌟 4.0 — 支持 350+ 驱动的通用数据库客户端（[Markdown](dbeaver__dbeaver.md) / [HTML](dbeaver__dbeaver.html)）

## 开发工具 / 效率

- **superplanehq/superplane** · 🌟🌟🌟🌟 4.0 — 把编码代理编排成一条可审查的软件流水线（[Markdown](superplanehq__superplane.md) / [HTML](superplanehq__superplane.html)）

## 移动 / 桌面 / 跨端

- **ccch1mneyyy/dsh-Go** · 🌟🌟🌟🌟🌗 4.5 — 把手上的编码代理装进手机，也能远程驱动电脑（[Markdown](ccch1mneyyy__dsh-Go.md) / [HTML](ccch1mneyyy__dsh-Go.html)）
- **airbnb/lottie-ios** · 🌟🌟🌟🌟🌗 4.5 — 在 iOS 原生渲染 After Effects 矢量动画（[Markdown](airbnb__lottie-ios.md) / [HTML](airbnb__lottie-ios.html)）
- **Kaos599/Maglev** · 🌟🌟🌟🌟 4.0 — Android 上的种子、下载管理与视频下载合一工具（[Markdown](Kaos599__Maglev.md) / [HTML](Kaos599__Maglev.html)）
- **longbridge/nsh** · 🌟🌟🌟🌟 4.0 — 用 Rust 与 TSX 写一次、六端原生渲染的 UI 框架（[Markdown](longbridge__nsh.md) / [HTML](longbridge__nsh.html)）
