---
date: 2026-12-30
repo: athuld/GoAndBypassCloudflare
category: backend
categoryLabel: 后端 / 云原生
rating: 3.5
language: Go
stars: 393
starGain: null
url: https://github.com/athuld/GoAndBypassCloudflare
tags: [arr-stack, bypasser, cloudflare, cloudflare-bypass, docker, docker-compose, flaresolverr, golang]
generatedAt: 2026-12-30T02:22:06.130Z
---

# athuld/GoAndBypassCloudflare · 项目解读

> **一句话**：用 Go 与浏览器池替代 FlareSolverr 的 Cloudflare 挑战处理服务

| 指标 | 值 |
| --- | --- |
| 分类 | 后端 / 云原生 |
| 评分 | 🌟🌟🌟🌗 3.5 / 5.0 |
| 语言 | Go |
| 星标 | 393 |
| 今日新增 | — |
| 仓库 | https://github.com/athuld/GoAndBypassCloudflare |

## 1. 它解决什么问题

自动化采集与自托管 *arr 工具链常被 Cloudflare 的人机验证挡住；既有方案 FlareSolverr 启动慢、内存高，重复请求也要重新等待浏览器完成挑战。

## 2. 为什么是现在

GoAndBypassCloudflare 兼容 FlareSolverr 与 CloudflareBypassForScraping 的 API，复用 Camoufox 浏览器池并把挑战通过后的 Cookie 缓存下来，宣称重复请求可到毫秒级；11 天 393 星，属于新出现的高完成度替代品。

## 3. 关键能力

- API 兼容：保留 FlareSolverr 的 GET / 与 POST /v1，以及 /cookies、/html、/fetch、/turnstile 等路由
- 浏览器池与缓存：Camoufox 为默认引擎，每请求独立上下文并支持按请求代理，通过后的 Cookie 与响应可缓存
- 请求镜像：携带 x-hostname 转发任意路径与方法，使用匹配的 TLS/HTTP2/HTTP3 指纹
- 内置 MCP 服务：/mcp（Streamable HTTP）把 cookies、fetch、Turnstile、缓存状态暴露为工具
- 运维能力：/health、可选 x-auth-token、脱敏日志、OpenAPI 文档、Docker 镜像与 TUI 请求面板

## 4. 架构与实现

Go 单二进制服务，内嵌浏览器池管理与挑战处理逻辑，Camoufox 默认引擎、Chromium 可覆盖；缓存层保存已通过的会话，快速路径直接复放请求；提供 Docker/Compose 部署与独立 Go 包。

## 5. 上手路径

1. 用提供的 ghcr 镜像或 docker compose 启动，并先访问 /health 确认就绪
2. 用单个站点做 request.get 验证，观察首次耗时与重复请求的缓存命中
3. 按需设置 x-auth-token 保护接口，避免服务暴露在公网
4. 迁移现有 FlareSolverr 客户端时，确认响应结构与错误码兼容
5. 评估内存与并发：浏览器池会常驻，容器需配置足够共享内存

## 6. 风险与边界

- 绕过人机验证可能违反目标网站的服务条款或当地法律，仅应用于已获授权或自有站点
- 浏览器池占用内存较高（自测闲置约 355 MiB，峰值 756 MiB）
- 项目仅 11 天、由单一维护者主导，长期维护与对抗升级能力待观察
- 抓取内容需遵守版权与隐私法规，避免高频请求造成对方服务压力

## 7. 谁该用 / 谁别碰

维护自托管 *arr 堆栈或自有站点点抓流程的工程师，且具备合规判断能力。

## 8. 评分依据

热度增速 **92** · 社区规模 **48** · 更新活跃 **63** · 工程成熟 **80**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **3.5 星**）

**结论**：接口兼容与性能设计都比较扎实，是 FlareSolverr 的一个有力替代；但用途敏感，使用前必须确认授权边界与合规要求。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-30 · 依据仓库 README 与 GitHub 元数据</sub>
