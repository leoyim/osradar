---
date: 2026-12-28
repo: context-dot-dev/blood-browser
category: agent
categoryLabel: SKILL / MCP / Agent
rating: 4.5
language: JavaScript
stars: 3335
starGain: null
url: https://github.com/context-dot-dev/blood-browser
tags: [automation, blood, browser, cdp, headless-browser, mcp, playwright, puppeteer]
generatedAt: 2026-12-28T02:06:40.262Z
---

# context-dot-dev/blood-browser · 项目解读

> **一句话**：单文件 26 MB、用 Blood 从零写的无头浏览器

| 指标 | 值 |
| --- | --- |
| 分类 | SKILL / MCP / Agent |
| 评分 | 🌟🌟🌟🌟🌗 4.5 / 5.0 |
| 语言 | JavaScript |
| 星标 | 3,335 |
| 今日新增 | — |
| 仓库 | https://github.com/context-dot-dev/blood-browser |

## 1. 它解决什么问题

抓取与自动化场景常需携带完整 Chromium，内存与镜像体积大、启动慢；同时现有 Playwright、Puppeteer、Selenium 脚本迁移成本高。

## 2. 为什么是现在

context.dev 用自研 Blood 语言实现轻量浏览器内核，在单个 26 MB 可执行文件内提供渲染、JS 执行、截图 PDF、爬取与 MCP 接口，并宣称 933 页爬取只占 29 MB 内存，瞄准 Agent 与大规模抓取的成本痛点。

## 3. 关键能力

- 单文件 26 MB，内置 HTML 解析、JavaScript 执行与文本/链接/JSON 提取
- 兼容 Playwright、Puppeteer、Selenium 脚本与常见浏览器自动化命令
- 提供截图、PDF 输出与内置 MCP 服务供编码代理调用
- 支持大规模爬取与 Docker 运行方式
- 明确标注能力边界：不支持音视频播放，不隐匿自身身份

## 4. 架构与实现

浏览器由 Blood 语言从零实现，不包含 Chromium；渲染与脚本执行在单进程文件内完成，对外暴露命令行接口与调试协议适配层，以兼容既有自动化生态，同时以进程内资源控制降低爬取内存占用。

## 5. 上手路径

1. 从最新 Release 下载 Windows x64 安装包，审阅 install.ps1 后在 PowerShell 执行
2. 用 docs 中的命令打开示例页面并验证 HTML、文本与截图输出
3. 将现有 Playwright 或 Puppeteer 脚本中的启动地址切换到 Blood Browser
4. 在 Claude Code 或 Cursor 中配置内置 MCP 服务，测试页面读取

## 6. 风险与边界

- 项目成立仅 2 天，已发布十余个版本，接口与行为可能快速变化
- 不支持音视频、重型 Web 应用性能有限，部分站点会阻断自动化访问
- 必须审阅安装脚本与二进制来源，避免从非官方渠道安装
- 抓取行为需遵守目标站点条款与 robots 约定

## 7. 谁该用 / 谁别碰

需要轻量无头浏览器、批量抓取网页或为编码代理提供浏览能力的开发者。

## 8. 评分依据

热度增速 **99** · 社区规模 **65** · 更新活跃 **89** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.5 星**）

**结论**：方向很有吸引力——用极小运行时替代完整 Chromium；但项目过于年轻，建议先在测试环境验证目标站点的兼容性与稳定性。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-28 · 依据仓库 README 与 GitHub 元数据</sub>
