---
date: 2026-12-25
repo: elvisc06/antigravity-context-viewer
category: frontend
categoryLabel: 前端 / Web
rating: 4
language: JavaScript
stars: 3818
starGain: 232
url: https://github.com/elvisc06/antigravity-context-viewer
tags: [antigravity, antigravity-cli, antigravity-extension, antigravity-i18n, antigravity-ide, antigravity-plugin, antigravity-plugins, context-window]
generatedAt: 2026-12-25T02:00:59.468Z
---

# elvisc06/antigravity-context-viewer · 项目解读

> **一句话**：实时查看 Antigravity 上下文窗口与额度用量

| 指标 | 值 |
| --- | --- |
| 分类 | 前端 / Web |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | JavaScript |
| 星标 | 3,818 |
| 今日新增 | +232 |
| 仓库 | https://github.com/elvisc06/antigravity-context-viewer |

## 1. 它解决什么问题

使用 Google Antigravity 时，上下文被什么占满、5 小时/7 天配额消耗到哪、生成速度如何，缺少直观视图，多账号切换也只能手工处理。

## 2. 为什么是现在

长上下文代理开发成为常态，上下文构成与配额管理直接影响效率与成本。

## 3. 关键能力

- 实时检查上下文窗口与单次请求构成
- 追踪 5 小时/7 天模型配额、首字延迟与生成速度
- 多账号自动切换与本地台账
- 52 周 token 分析、12 卡片工作台、上下文树图与请求账本
- 支持 21 种界面语言，最新 v1.1.50 于 2026-12-25 发布

## 4. 架构与实现

JavaScript 扩展/插件形态，面向 Antigravity Desktop 与 CLI，在本地维护请求与用量账本，并适配技能、规则与 MCP schema 的可视化。

## 5. 上手路径

1. 按文档安装扩展或插件并重启宿主
2. 授予本地读取权限
3. 观察一次会话的上下文构成与配额变化
4. 按需配置多账号切换与状态徽章

## 6. 风险与边界

- 依赖 Antigravity 私有接口与界面结构，宿主更新可能导致读数偏差或失效
- 需要本地落盘用量数据，涉及账号信息时注意权限与存储
- 第三方工具与宿主官方无关
- 版本更新频繁，需关注兼容性说明

## 7. 谁该用 / 谁别碰

重度使用 Google Antigravity 的开发者与需要管理多账号额度的团队。

## 8. 评分依据

热度增速 **96** · 社区规模 **66** · 更新活跃 **62** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：切中 Antigravity 用户最直接的痛点——上下文与配额可见性；对宿主变化的适配持续性是其长期风险。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-25 · 依据仓库 README 与 GitHub 元数据</sub>
