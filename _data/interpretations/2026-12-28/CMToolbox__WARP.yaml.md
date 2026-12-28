---
date: 2026-12-28
repo: CMToolbox/WARP.yaml
category: backend
categoryLabel: 后端 / 云原生
rating: 4
language: JavaScript
stars: 1573
starGain: null
url: https://github.com/CMToolbox/WARP.yaml
tags: [clash-meta, cloudflare-warp, cloudflare-workers, masque, mihomo, serverless, shadowrocket, warp]
generatedAt: 2026-12-28T02:06:40.262Z
---

# CMToolbox/WARP.yaml · 项目解读

> **一句话**：用 Cloudflare Worker 生成 WARP 订阅链接的管理面板

| 指标 | 值 |
| --- | --- |
| 分类 | 后端 / 云原生 |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | JavaScript |
| 星标 | 1,573 |
| 今日新增 | — |
| 仓库 | https://github.com/CMToolbox/WARP.yaml |

## 1. 它解决什么问题

想要在 mihomo、Clash Meta 或小火箭中使用 Cloudflare WARP 出口，需要自行处理协议配置与订阅格式，手动维护成本高。

## 2. 为什么是现在

Cloudflare Workers 支持 AmneziaWG 与 MASQUE 等协议，借助 Serverless 部署即可生成个人订阅；项目将部署流程压缩为绑定 KV、设置变量与一键部署。

## 3. 关键能力

- 单文件 Worker 后端 + 管理面板，部署到 Cloudflare Workers
- 生成可导入 mihomo / Clash Meta / 小火箭的订阅链接
- 支持 AmneziaWG 与 MASQUE（HTTP/2、HTTP/3）等 WARP 协议
- 可选 VPN Gate 住宅落地节点
- 通过 ADMIN 变量与 KV 命名空间保存配置与账号信息

## 4. 架构与实现

Worker 接收订阅请求，按配置生成 Clash/mihomo YAML 或小火箭格式订阅；管理面板用于初始化、查看订阅链接与切换出口选项，配置持久化在 Workers KV 中；可选功能通过 Worker 调用外部住宅节点。

## 5. 上手路径

1. 在 Cloudflare Workers 创建应用并绑定 KV 命名空间为 KV
2. 设置环境变量 ADMIN 作为管理员密码，上传仓库脚本或使用 Deploy 按钮
3. 访问分配的 workers.dev 域名，登录后完成初始化
4. 复制订阅链接导入客户端，测试连通性并按需切换住宅出口

## 6. 风险与边界

- 仓库未声明开源许可证，二次分发与商用前需联系作者确认
- 依赖 Cloudflare 平台政策与第三方节点，可用性不受个人控制
- 使用网络代理工具须遵守所在地法律法规与目标服务条款
- 管理员密码与订阅地址应妥善保管，避免公开泄露

## 7. 谁该用 / 谁别碰

熟悉 Cloudflare Workers、希望在自有环境下生成管理 WARP 订阅链接的网络技术爱好者。

## 8. 评分依据

热度增速 **96** · 社区规模 **64** · 更新活跃 **66** · 工程成熟 **70**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：部署门槛低、功能聚焦，适合已有 Cloudflare 账号的技术用户尝试；但许可证缺失且生态依赖强，长期维护与合规使用需自行评估。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-28 · 依据仓库 README 与 GitHub 元数据</sub>
