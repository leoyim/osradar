---
date: 2026-12-31
repo: Kaos599/Maglev
category: mobile
categoryLabel: 移动 / 桌面 / 跨端
rating: 4
language: TypeScript
stars: 2029
starGain: null
url: https://github.com/Kaos599/Maglev
tags: [1dm-alternative, adblock, android, bittorrent, bittorrent-client, download-manager, idm-alternative, instagram-reels-downloader]
generatedAt: 2026-12-31T01:57:33.234Z
---

# Kaos599/Maglev · 项目解读

> **一句话**：Android 上的种子、下载管理与视频下载合一工具

| 指标 | 值 |
| --- | --- |
| 分类 | 移动 / 桌面 / 跨端 |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | TypeScript |
| 星标 | 2,029 |
| 今日新增 | — |
| 仓库 | https://github.com/Kaos599/Maglev |

## 1. 它解决什么问题

手机上同时下载磁力、网盘文件与社媒视频，需要多个应用来回切换，且广告与账号限制多。

## 2. 为什么是现在

项目 59 天已发布 v1.8，内置 50+ 资源搜索与 RSS 自动下载；本期 2,029★。

## 3. 关键能力

- BitTorrent 客户端、下载管理器与视频下载合一
- 支持 YouTube、Instagram Reels、X 等站点的视频下载
- 暂停续传、自动获取字幕与剧集、50+ 资源搜索
- 自动下载 RSS 订阅
- 内置无广告浏览器，无需账号

## 4. 架构与实现

基于 React Native 与 Expo（app/、modules/、native/、android-test-key/），原生模块承担下载与 BT 引擎；docs-site/ 与 site/ 存放文档，fastlane 与 release-notes 管理发布。

## 5. 上手路径

1. 从 Releases 下载 APK 或按 README 从源码构建
2. 首次启动仅授予必要的存储与通知权限
3. 先用 RSS 或公开资源测试下载与续传
4. 涉及流媒体下载时确认平台条款与当地版权规定
5. 定期检查版本更新

## 6. 风险与边界

- 从 YouTube、Instagram、X 下载视频可能违反平台条款与版权规定
- 内置资源搜索来源不一，内容合法性需自行判断
- 应用需要较广的存储与网络权限
- 新项目、单一主要维护者，稳定性仍在打磨

## 7. 谁该用 / 谁别碰

需要 Android 端离线下载与管理媒体文件的用户。

## 8. 评分依据

热度增速 **90** · 社区规模 **60** · 更新活跃 **66** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：功能集成度高、体验取向明确；建议仅用于有权下载的内容，并在合规前提下使用。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-31 · 依据仓库 README 与 GitHub 元数据</sub>
