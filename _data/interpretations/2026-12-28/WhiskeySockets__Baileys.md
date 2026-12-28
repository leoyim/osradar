---
date: 2026-12-28
repo: WhiskeySockets/Baileys
category: frontend
categoryLabel: 前端 / Web
rating: 4
language: TypeScript
stars: 12127
starGain: 35
url: https://github.com/WhiskeySockets/Baileys
tags: [bun, deno, nodejs, reverse-engineering, typescript, websockets, whatsapp-web, ws]
generatedAt: 2026-12-28T02:06:40.262Z
---

# WhiskeySockets/Baileys · 项目解读

> **一句话**：用 TypeScript 与 Socket 接入 WhatsApp Web 协议

| 指标 | 值 |
| --- | --- |
| 分类 | 前端 / Web |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | TypeScript |
| 星标 | 12,127 |
| 今日新增 | +35 |
| 仓库 | https://github.com/WhiskeySockets/Baileys |

## 1. 它解决什么问题

WhatsApp 官方没有开放个人号机器人接口，企业想自建消息机器人或做协议研究时，缺少可维护、低资源占用的开源库。

## 2. 为什么是现在

Baileys 持续跟进 WhatsApp 多设备协议，仓库拆分为核心、VoIP、加密等包并加入文档站、llms.txt 与 MCP 检索，方便开发者与 AI 代理快速查阅协议细节。

## 3. 关键能力

- 通过 WebSocket 连接 WhatsApp Web，支持多设备登录
- 提供消息收发、媒体、群组与事件处理等完整 API
- 仓库拆分 baileys、baileys-core、baileys-voip、libsignal、protococktail 等包
- 文档站提供 llms.txt 与 MCP 服务，便于代理检索
- 兼容 Node.js、Bun、Deno 等 JavaScript 运行时

## 4. 架构与实现

核心库以 TypeScript 实现 WhatsApp Web 协议编解码与噪声加密握手，Rust 组件处理性能敏感部分；通过事件总线暴露会话与消息变化，调用方以插件式方式处理业务逻辑。

## 5. 上手路径

1. 在 Node.js 或 Bun 项目中安装 baileys 包并生成配对码或二维码
2. 保存返回的设备凭据并在下次启动时复用，避免重复登录
3. 监听消息事件，实现过滤、自动回复或归档逻辑
4. 在测试账号上验证重连、媒体下载与群组操作

## 6. 风险与边界

- 属非官方实现，可能因协议变化失效或触发账号封禁
- 将个人号用于批量自动化可能违反平台条款
- 设备凭据与聊天数据敏感，需加密存储并最小化权限
- 不要用于垃圾信息、骚扰或未获授权的数据采集

## 7. 谁该用 / 谁别碰

需要自建 WhatsApp 机器人、研究即时通讯协议或做客服工具的开发者。

## 8. 评分依据

热度增速 **74** · 社区规模 **80** · 更新活跃 **72** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：社区活跃、文档完善的问题解决型库；技术上有参考价值，但使用前必须接受账号与合规风险，仅建议在受控账号与合法场景下使用。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-28 · 依据仓库 README 与 GitHub 元数据</sub>
