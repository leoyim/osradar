---
date: 2026-12-30
repo: google/filament
category: mobile
categoryLabel: 移动 / 桌面 / 跨端
rating: 4
language: C++
stars: 21466
starGain: 82
url: https://github.com/google/filament
tags: [3d-graphics, android, gltf, gltf-viewer, graphics, metal, opengl, opengl-es]
generatedAt: 2026-12-30T02:22:06.130Z
---

# google/filament · 项目解读

> **一句话**：Google 开源的实时基于物理渲染引擎，面向移动端的极致轻量实现

| 指标 | 值 |
| --- | --- |
| 分类 | 移动 / 桌面 / 跨端 |
| 评分 | 🌟🌟🌟🌟 4.0 / 5.0 |
| 语言 | C++ |
| 星标 | 21,466 |
| 今日新增 | +82 |
| 仓库 | https://github.com/google/filament |

## 1. 它解决什么问题

在 Android、iOS 与 Web 上实现稳定、跨平台的 PBR 实时渲染，需要处理着色器编译、材质系统与后端差异；自研引擎成本高，而大型引擎往往过重。

## 2. 为什么是现在

Filament 自 2018 年开源至今仍是移动端实时渲染的工业级参考实现，支持 Android、iOS、Linux、macOS、Windows 与 WASM，当前版本 1.82.0；本期以 21,466 星、单日 +82 持续在榜。

## 3. 关键能力

- 跨平台实时 PBR 渲染：Android、iOS、Linux、macOS、Windows 与 WASM
- 完整工具链：材质编译器 matc、环境光工具 cmgen 等宿主侧工具需与运行时同版本
- 多种接入方式：Android 走 Maven（com.google.android.filament）、iOS 走 CocoaPods
- 面向移动端优化：追求小体积与高能效，提供详细架构文档与示例
- Apache-2.0 许可，由 Google 长期维护，发布节奏稳定（当前 1.82.0）

## 4. 架构与实现

C++ 核心渲染引擎，后端覆盖 OpenGL ES、Vulkan、Metal 与 WebGPU（实验性），着色器以自有材质语言编写并经 matc 编译；提供 Java/Kotlin、Swift/Objective-C 与 JavaScript 绑定。

## 5. 上手路径

1. 按 BUILDING.md 从源码构建，或直接使用各平台发布包（注意工具与运行时版本一致）
2. Android 项目在 Gradle 中加入 com.google.android.filament 依赖，iOS 使用 CocoaPods
3. 先用官方样例与 gltf 查看器验证管线与材质编译流程
4. 接入自有资源时统一用同版本 matc 编译材质，并把 cmgen 产物纳入构建
5. 移动端重点测量帧时间、功耗与显存占用，再决定后端（GLES/Vulkan/Metal）

## 6. 风险与边界

- 引擎以 C++ 为核心，团队需要具备图形学与原生开发能力，学习曲线较陡
- 宿主工具（如 matc）必须与运行时严格同版本，否则材质可能不兼容
- Web/WASM 与最新图形后端的能力边界与桌面/移动端并不完全一致
- 作为底层引擎不提供编辑器，场景制作与资源管线需自行搭建

## 7. 谁该用 / 谁别碰

需要在移动端或跨平台应用中嵌入高性能渲染能力的图形工程师与引擎团队。

## 8. 评分依据

热度增速 **78** · 社区规模 **83** · 更新活跃 **72** · 工程成熟 **100**
（权重 45% / 25% / 18% / 12%，合成分映射到 1.0–5.0 星，按 0.5 取整 → **4.0 星**）

**结论**：成熟、稳定、文档完备的工业级渲染引擎，是移动端 PBR 的可靠底座；接入成本主要在图形管线与工具链，而非引擎本身。

---

<sub>本解读由 OpenSource Radar 每日流水线生成 · 期次 2026-12-30 · 依据仓库 README 与 GitHub 元数据</sub>
