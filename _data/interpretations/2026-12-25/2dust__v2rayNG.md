---
date: 2026-12-25
repo: 2dust/v2rayNG
category: mobile
categoryLabel: 移动 / 桌面 / 跨端
rating: 4
language: Kotlin
stars: 68429
starGain: 84
url: https://github.com/2dust/v2rayNG
tags: [android, proxy, shadowsocks, socks5, trojan, v2fly, v2ray, vless]
generatedAt: 2026-12-25T02:00:59.468Z
---

# 2dust/v2rayNG · 项目解读

> **一句话**：支持 Xray 与 v2fly 内核的 Android V2Ray 客户端

| 指标 | 值 |
| --- | --- |
| 分类 | 移动 / 桌面 / 跨端 |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | Kotlin |
| 星标 | 68,429 |
| 今日新增 | +84 |
| 仓库 | https://github.com/2dust/v2rayNG |

## 1. 它解决什么问题

在 Android 上使用多种代理协议需要统一客户端，并管理 geoip/geosite 数据与订阅配置。

## 2. 为什么是现在

长期维护的老项目仍保持更新节奏，今日获得 +84 的稳定关注。

## 3. 关键能力

- 支持 Xray 与 v2fly 核心及多种代理协议
- geoip.dat 与 geosite.dat 数据管理，可手动导入官方或第三方数据
- 订阅与配置管理、分享链接导入
- 仓库附带 Android 工程与内核 AAR（AndroidLibXrayLite / AndroidLibV2rayLite）的构建说明
- GPL-3.0 开源

## 4. 架构与实现

Kotlin Android 应用配合 aar 封装的 Go 内核，UI 与核心分离；geo 数据存放于应用私有目录，可由应用内下载增强版本或手动替换。

## 5. 上手路径

1. 从发布页下载并安装 APK
2. 导入订阅或手动配置
3. 确认 geoip/geosite 数据来源与版本
4. 如需自编译，按开发指南更新内核 AAR

## 6. 风险与边界

- 代理工具的使用须遵守所在地区法律法规，仅用于合法合规场景
- 第三方订阅与配置文件存在安全风险
- README 提示内置内核 AAR 可能过时，自编译需更新
- 流量经过所选中转节点，隐私取决于服务提供方

## 7. 谁该用 / 谁别碰

需要在 Android 上管理代理连接的开发者与用户。

## 8. 评分依据

热度增速 **72** · 社区规模 **92** · 更新活跃 **65** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：老牌客户端，功能与生态成熟；作为工具本身持续维护，合规使用与配置来源是使用前必须确认的两点。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-25 · 依据仓库 README 与 GitHub 元数据</sub>
