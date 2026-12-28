---
date: 2026-12-25
repo: pingdotgg/t3code
category: ai
categoryLabel: AI / 大模型
rating: 4.5
language: TypeScript
stars: 111049
starGain: 1051
url: https://github.com/pingdotgg/t3code
tags: [agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding]
generatedAt: 2026-12-25T02:00:59.468Z
---

# pingdotgg/t3code · 项目解读

> **一句话**：把本机编码代理统一收进一个可远程审批的控制台

| 指标 | 值 |
| --- | --- |
| 分类 | AI / 大模型 |
| 评分 | 🌟🌟🌟🌟🌗 4.5 / 5.0 |
| 语言 | TypeScript |
| 星标 | 111,049 |
| 今日新增 | +1,051 |
| 仓库 | https://github.com/pingdotgg/t3code |

## 1. 它解决什么问题

开发者常同时使用 Claude Code、Codex、OpenCode 等多个编码代理，会话分散在不同终端与 IDE 中；离开工位后既看不到进度，也无法批准下一步操作。

## 2. 为什么是现在

编码代理进入多供应商并行阶段，用户订阅了多家服务，需要一层不绑定模型的控制面来统一会话、权限与远程接管；T3 Code 以 ACP 协议接入十余种代理。

## 3. 关键能力

- 在本机驱动 Claude Code、Codex、OpenCode、Grok Build、Antigravity、Kiro、Pi、Muse Code、GitHub Copilot 及任意 ACP 代理
- 桌面、Web、iOS、Android 共享同一服务端与线程列表，可在电脑上开线、手机上继续
- 每个线程可使用独立 git worktree，查看 diff 后一键提交、推送并创建 PR
- 通过局域网、Tailscale 或 T3 Connect 连接远程机器上的代理
- 不转售 token，直接使用用户已登录的代理与订阅

## 4. 架构与实现

TypeScript 实现的服务端与多端客户端组成控制面：服务在本机调用已安装的代理，统一线程、审批与 Git 集成；桌面端提供 macOS/Windows/Linux 安装包，也可经 brew、winget、scoop、nix 或 deb 安装，移动端为独立 App 连接同一服务端。

## 5. 上手路径

1. 从官网或包管理器安装对应平台桌面端
2. 确认本机已安装并登录要使用的编码代理
3. 新建线程并选择代理，观察会话与审批流程
4. 如需移动端接管，在手机 App 中配对同一服务端并测试远程网络

## 6. 风险与边界

- 项目体量较大、迭代频繁，issue 超过 2,600 条，部分平台与功能仍在演进
- 远程访问会把本机代理能力暴露给连接设备，需妥善保管 T3 Connect 与局域网凭据
- 多代理并行会快速消耗模型订阅额度
- 仓库允许自定义品牌 fork，但需遵守其商标条款

## 7. 谁该用 / 谁别碰

同时订阅多个编码代理的个人开发者，以及需要远程审阅与审批的小团队。

## 8. 评分依据

热度增速 **99** · 社区规模 **96** · 更新活跃 **80** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.5 星**）

**结论**：定位清晰——不做代理本身，而做代理的控制面；若你已在本机使用多个 CLI 代理并希望离开工位也能推进任务，这是目前集成面较宽的选择之一。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-25 · 依据仓库 README 与 GitHub 元数据</sub>
