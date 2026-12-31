---
date: 2026-12-31
repo: anhao/ai-pose-gallery-zh
category: ai
categoryLabel: AI / 大模型
rating: 4
language: TypeScript
stars: 13394
starGain: 304
url: https://github.com/anhao/ai-pose-gallery-zh
tags: [ai-art, character-design, character-reference, character-sheet, chinese, cloudflare-pages, cloudflare-workers, comfyui]
generatedAt: 2026-12-31T01:57:33.234Z
---

# anhao/ai-pose-gallery-zh · 项目解读

> **一句话**：三站合一的 AI 绘画角色参考库与 ComfyUI 插件

| 指标 | 值 |
| --- | --- |
| 分类 | AI / 大模型 |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | TypeScript |
| 星标 | 13,394 |
| 今日新增 | +304 |
| 仓库 | https://github.com/anhao/ai-pose-gallery-zh |

## 1. 它解决什么问题

AI 绘画参考素材分散在多个站点、元数据为日文，检索与本地化不便；角色三视图、姿势、服装与人像之间也缺少统一入口。

## 2. 为什么是现在

v2.0 完成三站合一与全量中文化，新增角色卡创作台、AI 合成台与 ComfyUI 原生节点，并开放 Remote MCP 端点；本期 13,394★、单日 +304。

## 3. 关键能力

- 四大参考图库：1,000 张原创角色卡（三视图 + 服装拆解）、1,439 张姿势与深度图、3,224 套服装、1,499 位人像
- AI 角色合成台 /studio 与角色卡创作台 /character-studio，可对接 GPT Image、Gemini、Qwen、Doubao、PixAI 等模型
- ComfyUI 原生自定义节点插件，可在工作流内直接检索与调用图库
- Remote MCP 端点（/mcp）与 8 个只读工具，供 Claude、Cursor 等代理零安装接入
- 中文 / English / ไทย / 한국어 四语界面，Cloudflare Pages 与 Workers 部署

## 4. 架构与实现

前端为 Vite + React 静态站点，数据以 JSON 元数据与本地或在线图片构成；worker.ts 提供 MCP 与站点接口，functions/ 处理边缘逻辑；comfyui_plugin/ 为独立节点包，data/ 与 thumbs/ 存放索引与缩略图。

## 5. 上手路径

1. 直接访问在线站点，或按 package.json 用 pnpm 本地起开发服务
2. 把 comfyui_plugin 放入 ComfyUI 的 custom_nodes 并重启，确认节点出现
3. 按 README 的 MCP 指南把 /mcp 端点加入代理配置，先调只读检索工具
4. 保持默认 SFW 安全模式，核对图库来源与原作者许可后再用于创作
5. 商用或二次分发前逐项确认各图库的授权范围与署名要求

## 6. 风险与边界

- 图库包含 18+ 分区（默认隐藏），使用需遵守年龄限制与平台合规要求
- 多数素材源自第三方作者站点，许可与再分发条件以原作者声明为准
- 仓库体积约 1.5 GB，克隆与部署需考虑带宽与存储
- 合成台依赖外部模型 API，涉及密钥管理与调用费用

## 7. 谁该用 / 谁别碰

AI 绘画与角色设计创作者、ComfyUI 用户，以及需要图像参考检索能力的代理开发者。

## 8. 评分依据

热度增速 **88** · 社区规模 **81** · 更新活跃 **55** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：工程完成度高（插件、MCP、多语言与边缘部署齐备），但素材授权与内容分级需自行把关；适合作为参考检索工具，不建议直接用于对外分发素材。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-31 · 依据仓库 README 与 GitHub 元数据</sub>
