---
date: 2026-12-29
repo: lusor-ai/lusor
category: mobile
categoryLabel: 移动 / 桌面 / 跨端
rating: 4
language: TypeScript
stars: 2634
starGain: 920
url: https://github.com/lusor-ai/lusor
tags: [android, android-automation, blood, herdr-layout, herdr-mod, ios-automation, iphone, mobile-automation]
generatedAt: 2026-12-29T01:55:32.487Z
---

# lusor-ai/lusor · 项目解读

> **一句话**：让编码代理操作真实手机的应用自动化工具链

| 指标 | 值 |
| --- | --- |
| 分类 | 移动 / 桌面 / 跨端 |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | TypeScript |
| 星标 | 2,634 |
| 今日新增 | +920 |
| 仓库 | https://github.com/lusor-ai/lusor |

## 1. 它解决什么问题

模拟器无法覆盖真实应用中的登录态、推送与厂商差异；移动端自动化脚本又常因页面变化而脆弱，需要兼顾确定性脚本与 AI 代理的容错能力。

## 2. 为什么是现在

编码代理开始承担端到端操作任务，但缺少可靠的「手眼」去操作真机；Lusor 把本地 CLI、云端真机、屏幕结构化读取与 App 导航技能打包，让 Claude、Codex 等代理可以直接驱动 iPhone 与 Android 设备。

## 3. 关键能力

- npx lusor-ai 本地 CLI：Android 支持 Wi-Fi/adb 与模拟器，iPhone 需 Mac 运行 WebDriverAgent
- 云端真机集群，按约 40 美元/月每台提供托管 Android 设备
- 把屏幕内容读成 Markdown，并提供带引用的 { ref, seq } 快照与确定性脚本
- 提供 @lusor/sdk 2.1.0、Playwright-over-CDP 与多编码代理接入示例
- 内置 App Skills 与 Lusor Kits，覆盖常见应用的导航手册与可运行任务
- 公开 AndroidWorld 等基准成绩，支持可选本地录制

## 4. 架构与实现

本地或云端设备通过 adb、WebDriverAgent 与自定义代理通信，设备侧采集界面结构并转换为 Markdown 与可引用快照；执行层可在确定性 phone 脚本与 AI 代理回退间切换，SDK 与 CLI 共用同一套设备协议，云端由托管设备池承载。

## 5. 上手路径

1. 准备 Node.js 环境，先在本地 Android 设备或模拟器运行 npx lusor-ai 验证连接
2. 让代理读取一屏界面，检查 Markdown 输出与 ref 引用是否准确
3. 在目标应用上编写或录制确定性脚本，再让代理处理页面变化分支
4. 需要 iOS 时准备 Mac 与 WebDriverAgent 环境，或评估云端真机方案
5. 上线前核对账号、隐私数据与目标应用条款，设置操作频率与审计日志

## 6. 风险与边界

- 云端真机按台计费，长期或大规模使用成本需提前核算
- 驱动真实应用自动化可能违反目标平台条款，需确认授权与使用范围
- iPhone 本地流程依赖 Mac 与签名配置，部署维护成本较高
- 操作涉及账号登录态与个人数据，录制与日志需做好脱敏和访问控制

## 7. 谁该用 / 谁别碰

做移动端代理自动化、真机回归测试、App 导航研究与移动端数据流程的团队。

## 8. 评分依据

热度增速 **99** · 社区规模 **65** · 更新活跃 **64** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：把真机集群、屏幕结构化与代理执行结合起来，切中移动端自动化的真实缺口；适合作为研究与团队自用自动化工具，商用前需解决条款与隐私合规。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-29 · 依据仓库 README 与 GitHub 元数据</sub>
