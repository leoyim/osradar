---
date: 2026-12-31
repo: ccch1mneyyy/dsh-Go
category: mobile
categoryLabel: 移动 / 桌面 / 跨端
rating: 4.5
language: Dart
stars: 86102
starGain: 1284
url: https://github.com/ccch1mneyyy/dsh-Go
tags: [ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin]
generatedAt: 2026-12-31T01:57:33.234Z
---

# ccch1mneyyy/dsh-Go · 项目解读

> **一句话**：把手上的编码代理装进手机，也能远程驱动电脑

| 指标 | 值 |
| --- | --- |
| 分类 | 移动 / 桌面 / 跨端 |
| 评分 | 🌟🌟🌟🌟🌗 4.5 / 5.0 |
| 语言 | Dart |
| 星标 | 86,102 |
| 今日新增 | +1,284 |
| 仓库 | https://github.com/ccch1mneyyy/dsh-Go |

## 1. 它解决什么问题

编码代理多绑定桌面或终端，离开电脑后无法查看进度、批准命令或继续对话。

## 2. 为什么是现在

覆盖 Android、iOS、HarmonyOS、Windows、macOS、Linux 六端，支持多家代理共存与多设备协作；本期 86,102★、单日 +1,284，v2.4.0 刚发布。

## 3. 关键能力

- 原生客户端接入 DeepSeek Harness 及 Claude Code、Codex、Antigravity、Gemini CLI、OpenCode 等
- 模型渠道统一填写 API Key 多代理共享，可通过 SSH 连接未安装 DSH 的机器
- Agent Hive：把手机、电脑与服务器上的代理放进同一协作房间
- 手机端权限控制、命令审批队列与后台任务
- Companion Room 等桌面化交互模块，可切换简洁模式

## 4. 架构与实现

Flutter/Dart 客户端（app/、runtime/、packages/、sdk/），各代理通过 ACP 或命令行适配接入；cloudflare/ 提供中转与信箱，docs/ 存放架构与指南；发布物为各平台安装包（部分未签名）。

## 5. 上手路径

1. 从 Releases 或官网下载对应平台包，Android 可直接安装 APK
2. 在模型渠道填入 API Key，先测试一个代理的对话与文件读取
3. 需要连电脑时配置 SSH，确认密钥与主机指纹
4. 关闭不需要的模块，保留简洁模式
5. iOS 与 HarmonyOS 未签名包需自行评估侧载风险

## 6. 风险与边界

- iOS 与 HarmonyOS 安装包未签名，侧载存在来源与更新风险
- 远程控制与命令审批涉及真实设备权限，应开启默认保护
- 社区第三方客户端，上游 DeepSeek Harness 接口变化可能影响兼容
- 单一主贡献者、迭代极快，升级前建议备份配置

## 7. 谁该用 / 谁别碰

需要在手机上使用或远程管理编码代理的开发者。

## 8. 评分依据

热度增速 **100** · 社区规模 **91** · 更新活跃 **78** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.5 星**）

**结论**：覆盖面与完成度在同类移动端客户端中突出；建议先用于只读查看与审批，确认稳定后再开放写操作。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-31 · 依据仓库 README 与 GitHub 元数据</sub>
