---
date: 2026-12-25
repo: localsend/localsend
category: mobile
categoryLabel: 移动 / 桌面 / 跨端
rating: 4
language: Dart
stars: 106095
starGain: 258
url: https://github.com/localsend/localsend
tags: [dart, file-sharing, flutter, flutter-apps]
generatedAt: 2026-12-25T02:00:59.468Z
---

# localsend/localsend · 项目解读

> **一句话**：开源跨平台 AirDrop 替代品

| 指标 | 值 |
| --- | --- |
| 分类 | 移动 / 桌面 / 跨端 |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | Dart |
| 星标 | 106,095 |
| 今日新增 | +258 |
| 仓库 | https://github.com/localsend/localsend |

## 1. 它解决什么问题

跨系统互传文件依赖云盘或数据线，AirDrop 只在苹果生态内可用，第三方工具又常需联网或注册账号。

## 2. 为什么是现在

跨设备协作与隐私需求持续存在，局域网直传无需服务器即可完成。

## 3. 关键能力

- 在局域网内与附近设备互传文件与消息，无需互联网
- 通过 REST API 与 HTTPS 直接通信，不经第三方服务器
- 覆盖 Android、iOS、macOS、Windows、Linux 并提供命令行接口
- 提供各平台安装包与完整文档
- 支持多语言界面

## 4. 架构与实现

Dart/Flutter 应用；设备在局域网中相互发现并通过 HTTPS 直连传输，不依赖外部服务器或中心化账号。

## 5. 上手路径

1. 从官方渠道或应用商店安装对应版本
2. 确保收发设备在同一局域网
3. 选择目标设备发送文件
4. 在受管网络中确认本地发现与端口可达

## 6. 风险与边界

- 依赖局域网发现，部分企业或公共 Wi-Fi 会阻断
- 公共网络下需留意陌生人投送与文件来源
- issue 1,200+，个别平台稳定性与版本差异需验证
- 接收方对文件内容不做沙箱隔离，打开前应确认来源

## 7. 谁该用 / 谁别碰

需要跨 Windows/macOS/Linux/手机本地互传的用户与团队。

## 8. 评分依据

热度增速 **95** · 社区规模 **93** · 更新活跃 **23** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：定位与实现都干净，长期高星说明可靠性获认可；今日 +258 属成熟项目的常规波动。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-25 · 依据仓库 README 与 GitHub 元数据</sub>
