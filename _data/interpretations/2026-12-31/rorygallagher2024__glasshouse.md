---
date: 2026-12-31
repo: rorygallagher2024/glasshouse
category: backend
categoryLabel: 后端 / 云原生
rating: 4
language: JavaScript
stars: 3141
starGain: 79
url: https://github.com/rorygallagher2024/glasshouse
tags: [adblock, adblocker, home-assistant, lgtv, mqtt, smart-tv, webos]
generatedAt: 2026-12-31T01:57:33.234Z
---

# rorygallagher2024/glasshouse · 项目解读

> **一句话**：给已 root 的 LG webOS 电视一套本地化的控制与隐私工具

| 指标 | 值 |
| --- | --- |
| 分类 | 后端 / 云原生 |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | JavaScript |
| 星标 | 3,141 |
| 今日新增 | +79 |
| 仓库 | https://github.com/rorygallagher2024/glasshouse |

## 1. 它解决什么问题

LG 电视系统自带广告、遥测与难以替换的主屏，远程控制又依赖云端；想让电视融入智能家居也缺少本地接口。

## 2. 为什么是现在

项目已积累 3,141★、258 fork，发布节奏极快（日更多个版本），本期 +79。

## 3. 关键能力

- 替换主屏、输入选择器与节目指南，或叠加 Glasshouse Bar
- 一键关闭广告追踪、屏幕识别与用量上报，撤回 LG 数据同意
- 手机或电脑当遥控器，带触控板与键盘，也可直接跑在电视上
- 重映射遥控器按键、应用切换与输入切换
- Home Assistant 与 MQTT 集成，IPTV 与天线频道合并，系统监控与屏保

## 4. 架构与实现

运行在电视上的 JavaScript 应用加本地服务（server/、native/、hbc/），通过 webOS 的 Homebrew Channel 安装；仪表盘为静态站点，另提供 Android 应用与 Home Assistant 蓝图；脚本与探测工具辅助适配不同机型。

## 5. 上手路径

1. 确认电视机型在兼容列表，并已通过 Homebrew Channel 完成 root
2. 按 Quickstart 安装服务与电视端应用，先备份原厂设置
3. 在仪表盘逐项开启隐私与主屏替换，观察是否影响保修
4. 接入 Home Assistant 前先验证 MQTT 本地连通
5. 关注固件更新策略，避免升级导致 root 失效

## 6. 风险与边界

- 需要 root 电视，可能影响保修与官方应用（如流媒体 DRM 限制）
- 修改系统组件存在变砖风险，务必确认机型与恢复路径
- 涉及关闭厂商遥测与广告，需自行评估服务条款
- 发布频率高，升级前应阅读变更说明

## 7. 谁该用 / 谁别碰

拥有 LG webOS 电视、愿意 root 并重视隐私与本地控制的用户。

## 8. 评分依据

热度增速 **88** · 社区规模 **65** · 更新活跃 **71** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：功能面广且更新活跃，是 webOS 电视本地化改造的代表项目；前提是接受 root 带来的风险与维护成本。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-31 · 依据仓库 README 与 GitHub 元数据</sub>
