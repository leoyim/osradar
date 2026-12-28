# 2026-12-25 · 逐项解读目录

本期共 20 个项目，独立解读 20 篇（未撰写 0 篇为 README 兜底）。

## 本期横向观察

- **编码代理的「控制面」正成为独立产品层**：pingdotgg/t3code 以统一客户端收编十余种本机代理并支持手机审批，farion1231/cc-switch 管理二十余个 CLI 的供应商与 MCP 配置，affaan-m/ECC 把技能与护栏做成可安装插件，elvisc06/antigravity-context-viewer 专门显示上下文与配额，yetone/alma 将代理宿主做到五端同步。它们都不训练模型，卖点是把分散的代理会话、配置、额度与审批收敛到一个界面，这一层的竞争在本期集中显现。
- **代理的记忆与检索开始收敛为嵌入式引擎**：xerj-org/xerj 用单个 Rust 二进制把 BM25、向量、混合检索、MCP 与自研 facts 模型打包，TencentCloud/Octop 将可迁移记忆随工作区一起部署，pola-rs/polars 作为本地查询底座长期在榜。共同方向是把「检索与记忆」从外部服务下沉为进程内或单机可携带的组件，降低延迟与运维成本；同时也对存取边界与数据可控性提出更高要求。
- **把方法论固化为代理可执行的规则**：awslabs/aidlc-workflows 用分阶段规则把编码助手纳入可验证的交付流程，affaan-m/ECC 通过技能与本能规则约束代理行为，kalil0321/reverse-api-engineer 把「录流量写客户端」固化成固定流水线。三者都把人的工作方法编码成代理可反复执行的步骤，说明提示词之外的「流程资产」正在产品化；代价是更长的交互链路与更高的 token 消耗。
- **执行边界与可见性成为 AI 基础设施的新分层**：pydantic/monty 以 Rust 解释器实现毫秒级 Python 沙箱，默认不提供文件系统与网络，只通过宿主函数暴露能力；antigravity-context-viewer 把上下文构成、配额与首字延迟做成可查账本；reverse-api-engineer 则提醒流量与站点数据会流向模型。能力越靠近执行与数据，边界设计、用量审计与可回溯性越先于功能列表被讨论。
- **传统资料与大规模数据工程结合的一类开源项目**：Renhuai123/ziwei-doushu 把排盘算法、17 集课堂录像的逐帧校读笔记与 51.8 万张命盘数据一并开源，压缩后仍约 38.58 GB。它不属于通用软件基础设施，却展示了另一种开源形态：以代码复现传统知识体系，并以大规模数据与文献标注作为主要交付物。此类项目的价值应在其资料与工程层面衡量，输出内容不构成预测或决策依据。
- **成熟基础设施仍是长期锚点**：twbs/bootstrap、microsoft/playwright、pola-rs/polars、localsend/localsend、2dust/v2rayNG 等长期项目今日仍在榜，新增星标不多，但版本节奏、文档与迁移指南完整。它们的新动向上，Playwright 把测试能力延伸为代理可用的 CLI 与 MCP，Bootstrap 默认分支进入 6.0 alpha；新项目证明「能做什么」，这些老项目回答「出问题时怎么办」。

## AI / 大模型

- **pingdotgg/t3code** · 🌟🌟🌟🌟🌗 4.5 — 把本机编码代理统一收进一个可远程审批的控制台（[Markdown](pingdotgg__t3code.md) / [HTML](pingdotgg__t3code.html)）
- **kalil0321/reverse-api-engineer** · 🌟🌟🌟🌟 4.0 — 让代理浏览网站并把它逆向成带类型的 API 客户端（[Markdown](kalil0321__reverse-api-engineer.md) / [HTML](kalil0321__reverse-api-engineer.html)）
- **awslabs/aidlc-workflows** · 🌟🌟🌟🌟 4.0 — 把 AI 编码助手纳入分阶段、可验证的交付流程（[Markdown](awslabs__aidlc-workflows.md) / [HTML](awslabs__aidlc-workflows.html)）
- **Thysrael/Horizon** · 🌟🌟🌟🌟 4.0 — 自建 AI 新闻雷达，每天生成中英文简报（[Markdown](Thysrael__Horizon.md) / [HTML](Thysrael__Horizon.html)）

## SKILL / MCP / Agent

- **xerj-org/xerj** · 🌟🌟🌟🌟🌗 4.5 — 一个 Rust 二进制里的 AI 原生检索引擎与 MCP 服务（[Markdown](xerj-org__xerj.md) / [HTML](xerj-org__xerj.html)）
- **TencentCloud/Octop** · 🌟🌟🌟🌟🌗 4.5 — 腾讯云开源的多人多代理自托管 AI 助手（[Markdown](TencentCloud__Octop.md) / [HTML](TencentCloud__Octop.html)）
- **affaan-m/ECC** · 🌟🌟🌟🌟🌗 4.5 — 面向编码代理的技能、记忆与安全增强系统（[Markdown](affaan-m__ECC.md) / [HTML](affaan-m__ECC.html)）
- **farion1231/cc-switch** · 🌟🌟🌟🌟🌗 4.5 — 跨平台桌面工具，一键切换 API 服务商并管理 MCP/技能（[Markdown](farion1231__cc-switch.md) / [HTML](farion1231__cc-switch.html)）

## 前端 / Web

- **twbs/bootstrap** · 🌟🌟🌟🌟🌗 4.5 — 持续演进的响应式前端框架（[Markdown](twbs__bootstrap.md) / [HTML](twbs__bootstrap.html)）
- **microsoft/playwright** · 🌟🌟🌟🌟🌗 4.5 — 一套 API 驱动三大浏览器的测试与自动化框架（[Markdown](microsoft__playwright.md) / [HTML](microsoft__playwright.html)）
- **elvisc06/antigravity-context-viewer** · 🌟🌟🌟🌟 4.0 — 实时查看 Antigravity 上下文窗口与额度用量（[Markdown](elvisc06__antigravity-context-viewer.md) / [HTML](elvisc06__antigravity-context-viewer.html)）
- **Renhuai123/ziwei-doushu** · 🌟🌟🌟🌟 4.0 — 开源紫微斗数排盘引擎与配套数据（[Markdown](Renhuai123__ziwei-doushu.md) / [HTML](Renhuai123__ziwei-doushu.html)）

## 后端 / 云原生

- **pydantic/monty** · 🌟🌟🌟🌟🌗 4.5 — 用 Rust 写成的轻量 Python 沙箱，专门运行 AI 生成的代码（[Markdown](pydantic__monty.md) / [HTML](pydantic__monty.html)）
- **Reukix/Reloc2** · 🌟🌟🌟🌟 4.0 — 利用证书解析漏洞改写 Apple 定位响应的 Go 代理（[Markdown](Reukix__Reloc2.md) / [HTML](Reukix__Reloc2.html)）

## 数据 / 数据库

- **pola-rs/polars** · 🌟🌟🌟🌟 4.0 — 用 Rust 编写的 DataFrame 与 SQL 查询引擎（[Markdown](pola-rs__polars.md) / [HTML](pola-rs__polars.html)）

## 开发工具 / 效率

- **khang99kl/ai-pentest** · 🌟🌟🌟🌟 4.0 — 面向授权资产的 Python Web 安全评估工具包（[Markdown](khang99kl__ai-pentest.md) / [HTML](khang99kl__ai-pentest.html)）

## 移动 / 桌面 / 跨端

- **yetone/alma** · 🌟🌟🌟🌟 4.0 — 跨五端的 AI 代理宿主与图形客户端（[Markdown](yetone__alma.md) / [HTML](yetone__alma.html)）
- **localsend/localsend** · 🌟🌟🌟🌟 4.0 — 开源跨平台 AirDrop 替代品（[Markdown](localsend__localsend.md) / [HTML](localsend__localsend.html)）
- **Setups-Works/getfoss** · 🌟🌟🌟🌟 4.0 — 基于 GitHub API 的开源应用商店式目录（[Markdown](Setups-Works__getfoss.md) / [HTML](Setups-Works__getfoss.html)）
- **2dust/v2rayNG** · 🌟🌟🌟🌟 4.0 — 支持 Xray 与 v2fly 内核的 Android V2Ray 客户端（[Markdown](2dust__v2rayNG.md) / [HTML](2dust__v2rayNG.html)）
