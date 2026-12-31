---
date: 2026-12-31
repo: airbnb/lottie-ios
category: mobile
categoryLabel: 移动 / 桌面 / 跨端
rating: 4.5
language: Swift
stars: 26998
starGain: null
url: https://github.com/airbnb/lottie-ios
tags: [animation, bodymovin, custom-transitions, ios, ios-animation, ios-transition, keyframes, swift]
generatedAt: 2026-12-31T01:57:33.234Z
---

# airbnb/lottie-ios · 项目解读

> **一句话**：在 iOS 原生渲染 After Effects 矢量动画

| 指标 | 值 |
| --- | --- |
| 分类 | 移动 / 桌面 / 跨端 |
| 评分 | 🌟🌟🌟🌟🌗 4.5 / 5.0 |
| 语言 | Swift |
| 星标 | 26,998 |
| 今日新增 | — |
| 仓库 | https://github.com/airbnb/lottie-ios |

## 1. 它解决什么问题

设计稿动效跨端还原成本高，逐帧图片或手写 Core Animation 都难以维护。

## 2. 为什么是现在

项目已维护十年（3,737 天），4.6.x 持续修复渲染引擎细节；本期 26,998★，仍是 iOS 动效的事实标准之一。

## 3. 关键能力

- 原生解析并实时渲染 bodymovin JSON 动画
- 支持播放、循环、分段与进度控制
- 覆盖 iOS、macOS、tvOS、visionOS，并与 Android、Web 版本同源
- 支持 Swift Package Manager、CocoaPods 与 Carthage
- 多套渲染引擎可切换（主线程与 Core Animation）

## 4. 架构与实现

Swift 框架（Sources/、Tests/），以 Lottie.xcworkspace 管理；示例与 AeFiles 演示工程放在 Example/ 与 _AeFiles/；发布 XCFramework 二进制。

## 5. 上手路径

1. 用 Swift Package Manager 或 CocoaPods 接入，先跑 Example
2. 让设计用 bodymovin 导出 JSON，核对版本兼容
3. 在大列表或复杂动画上对比两套渲染引擎的性能
4. 检查减弱动效偏好与内存占用
5. 升级前阅读版本说明，锁定主版本

## 6. 风险与边界

- 极复杂动画可能占用较高 CPU 与内存，需实测
- 依赖 After Effects 导出格式，部分特性无法完全还原
- 老牌项目历史 API 较多，迁移需阅读指南
- 仅覆盖 Apple 平台，跨端需配合其他实现

## 7. 谁该用 / 谁别碰

iOS 与 macOS 客户端开发者、动效设计协作团队。

## 8. 评分依据

热度增速 **95** · 社区规模 **85** · 更新活跃 **65** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.5 星**）

**结论**：成熟度与稳定性经过十年验证，是 Apple 平台动效的默认选择；新项目建议直接从最新主版本接入。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-31 · 依据仓库 README 与 GitHub 元数据</sub>
