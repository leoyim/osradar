# OSRadar 改版前审计（Phase 1）

> 审计对象：`leoyim/osradar`（原 `github-opensource-radar`；站点品牌 `OSRADAR` / `osradar.leoyim.cn`）
> 审计时间：2026-12-28　数据快照：`_data/reports/2026-10-23.json` → `2026-12-25.json`（57 期）

## 1. 技术栈分析

| 层 | 现状 |
|---|---|
| 框架 | Astro `7.5.3`（`package.json` 声明 `^7.4.13`），`output: 'static'`，`build.format: 'directory'` |
| 语言 | TypeScript（`astro/tsconfigs/strict`），`.astro` 单文件组件 |
| 渲染 | 全静态构建期生成；无客户端框架、无运行时接口请求 |
| 样式 | 单文件 `src/styles/global.css`（4124 行）+ `stats.astro` / `removed.astro` 局部 `<style>`；旧版“中文书籍 / 纸墨双色印刷”体系 + 七套中国风配色 + 明暗主题 |
| 脚本 | 原生内联/模块脚本：筛选、排序、搜索、分页联动、解读浮层、外链提示、主题与配色切换、滚动进度环、回到顶部 |
| 构建期依赖 | `marked`（解读 Markdown 渲染）、`sanitize-html`（白名单消毒）、`lunar-javascript`（农历/节气离线推算） |
| 其他依赖 | `three`（仅历史折扇模型的构建工具使用，页面当前未加载）；`playwright-core`（dev） |
| 数据层 | `src/lib/load.ts` 只读 `_data/`：`reports/`（57）、`summaries/`、`series/`（1125）、`interpretations/`（55 个日期目录）、`owners.json`、`blacklist.json` |
| 校验 | `src/lib/schema.ts` 构建期契约校验（失败即终止） |
| 安全 | `Base.astro` 内联 meta CSP；外链统一 `rel="noopener noreferrer"`；外链跳转前原生 `<dialog>` 告知 |
| 部署 | GitHub Actions → GitHub Pages，自定义域名，`SITE_URL=/SITE_BASE` 注入 |

## 2. 页面与路由清单

| 路由 | 文件 | 现有功能 |
|---|---|---|
| `/` | `src/pages/index.astro` → `IssueView` | 最新一期完整内容：电讯条、期号/日期/基线、头版统计、方向雷达、视角/方向筛选、分类条目、观象台（农历/节气/热度说明/方向分布/本期移除）、评分/指标/走势/解读、移除附录、本期观察、上下期 |
| `/posts/<date>/` | `src/pages/posts/[date].astro`（57 页） | 单期永久链接，内容同首页一期，含上下期导航 |
| `/archive/` | `src/pages/archive.astro` | 按年份分组的全部期次目录，期号、日期、星期、节气标记、条目数 |
| `/projects/` | `src/pages/projects/index.astro` | 全部项目目录第 1 页；封面统计；语言筛选（30 语言链接）；关键字即时搜索（`?q=`）；三维排序（最近/涨星/评分，`?sort=`）；空状态 |
| `/projects/<page>/` | `src/pages/projects/[page].astro`（40+ 页） | 静态分页第 2..N 页（`PAGE_SIZE = 24`） |
| `/projects/lang/<lang>/` | `src/pages/projects/lang/[lang]/index.astro` | 按语言收窄的第 1 页 |
| `/projects/lang/<lang>/<page>/` | `src/pages/projects/lang/[lang]/[page].astro` | 按语言分页第 2..N 页 |
| `/stats/` | `src/pages/stats.astro` | 跨期聚合 6 张表：每期规模、评分分布、语言分布、单日涨星前十、榜单常客、移除台账索引（含批次/分组/深链到证据链） |
| `/removed/` | `src/pages/removed.astro` | 风险记录：判定标准（3 类，带当期命中数）、同批投放批次说明、公开台账列表、每条证据链 `<details>`、建议、关于名单 |

**说明**：站点没有独立“项目详情页”，项目详情目前由期次页条目（`#repo-<owner>__<repo>`）+ “详细解读”浮层承载；`/projects/` 行点击回到该仓库最近一期锚点。

## 3. 功能清单（真实实现）

- 最新一期日报与单期永久链接；上一期/下一期翻页。
- 视角筛选（`roleScores` 的角色键：前端 / 后端 / DevOps / AI 应用 / 数据）——重算每条相关度并重排。
- 方向筛选（分类 chip）——隐藏其它 `section.cat`，滚动定位；筛选态写入 URL `?role=&cat=`，支持前进后退与分享。
- “方向”chip 随滚动弱高亮；筛选条横向滚动 + 滚轮转横滚 + 两端渐隐 + 箭头。
- 条目卡片：排名、owner 头像（离线缓存 + 首字兜底）、描述/中文摘要/亮点、topics、评分（5 格 0.5 分制）、相关度条、星标/热度/forks/许可、四项评分依据（热度/社区/活跃/成熟）、星标走势 sparkline。
- 详细解读：构建期 Markdown→HTML（`marked` + `sanitize-html`），原生 `<dialog>` 浮层，ESC/点遮罩/关闭按钮，`#read-*` 无 JS 兜底。
- 本期观察（上游 `index.md` 的“本期横向观察”或 `overrides/observations/<date>.md` 覆盖）。
- 本期移除附录 + 完整台账链接；移除项证据链折叠。
- 农历/节气（`lunar-javascript` 构建期离线推算）：期次页“观象”面板、归档节气标记、统计页最近农历。
- 归档按年分组目录。
- 项目索引：全部项目去重、语言筛选与静态分页、关键字检索（多词 AND、命中高亮 `<mark>`）、排序、URL 状态、计数、空状态。
- 趋势/长期观察：6 张跨期聚合表与台账深链。
- 风险提示：判定标准、批次说明、公开过滤（`disclosure: internal` / `off-topic` 不公示）、证据链、锚点深链。
- 全局：导航当前页高亮、外链跳转一次会话提示、回到顶部、滚动进度环、跳到主要内容、`prefers-reduced-motion`、明暗切换、七套配色持久化。
- 页面元信息：标题/描述/canonical/og:url/theme-color/CI 状态徽标。

## 4. API 与数据模型清单

- **无后端 API、无运行时网络请求**；全部数据在构建期从 `_data/` 读取：
  - `reports/<date>.json` → `Issue`：`date / generatedAt / baseline{prevSnapshotDate,heatBasis} / stats{candidates,selected,suppressedByHistory,removed,...} / categories[]{id,label,short,emoji,accent,desc,items[]} / suppressed[] / removed[] / watchlist[]`；`IssueItem`：`rank, full_name, owner, name, url, homepage, description, language, topics[], stars, forks, open_issues, starGain, heat, heatBasis, heatPercentile, ageDays, created_at, pushed_at, license, rating, composite, breakdown{heat,community,activity,maturity}, roleScores, readme{...}`。
  - `summaries/<date>.json` → 按 `full_name` 合并 `summary_zh / highlight_zh`。
  - `series/<owner>__<name>.json` → `SeriesPoint[]`：`date, stars, forks?, rating?, rank?`。
  - `interpretations/<date>/*.md` + 同目录 `index.md` → 逐项详细解读 / 本期横向观察（`overrides/observations/` 可覆盖）。
  - `blacklist.json` → `RemovalLedger`：`meta{updated,version,policyZh,count,publicCount,campaigns[]}` + `entries[]`（`full_name, category, categoryLabel, state, disclosure, removedAt, issues[], score, evidence[]{type,label,detail}, verdict, advice, snapshot{...}`）。
  - `owners.json` → `owner → avatar URL`。
- 派生层：`lib/projects.ts`（去重项目 `Project`、语言 `LangStat`、分页、`catalogTotals`）、`lib/format.ts`、`lib/almanac.ts`、`lib/interpretations.ts`。
- 契约校验：`assertIssue` / `assertSeries`。

## 5. 现有 UI 问题（相对本次目标）

1. 视觉体系是“纸墨书籍 / 双色印刷”，与军事科幻、机甲工业、战术控制台方向完全不符；配色为 7 套中国风 + 明暗双主题，品牌识别不统一。
2. 首页以“日报头版”为唯一首屏，缺少清晰的品牌首屏（OSRADAR / OPEN SOURCE INTELLIGENCE CENTER）与核心数据概览、跨期趋势、增长排行、热门项目、情报时间线的层级。
3. 现有雷达为固定坐标光点（`BLIP_POS`），点位与真实类别数量无关，只是排版占位。
4. 导航只有五个文字栏目 + 配色下拉 + 明暗印章，缺全局搜索入口与系统状态读数。
5. 没有独立项目档案页；项目指标、星标历史、上榜历史、解读分散在期次页条目与浮层中，无法直接定位/分享单个项目。
6. 图表基本是 CSS 进度条 / 小 sparkline，缺少可交互的跨期趋势图与清晰坐标轴/图例/Tooltip。
7. 图标、状态指示、空/加载/错误状态没有统一规范；部分页面局部样式与全局 token 两套并存。
8. 375px 窄屏下导航控件（五栏 + 配色 + 印章）拥挤，可点击性一般。

## 6. 改版映射方案

| 现有功能 | 当前实现 | 改版后视觉表达 | 改动范围 |
|---|---|---|---|
| 首页 `/` | 最新一期头版 + 电讯 + 雷达 + 观象台 | **INTELLIGENCE CENTER**：品牌首屏（雷达/坐标/系统状态）+ 核心数据概览 + 趋势分析 + 增长排行 + 热门项目 + 情报时间线 + 今日情报（最新一期完整内容） | 模板/UI/UX，数据与交互保留 |
| 最新一期 / 单期 `/posts/<date>/` | 期次页完整日报 | **DAILY INTELLIGENCE / 今日情报**：期号封面、数据雷达、条款筛选、条目档案卡、侧栏读数、观察简报、上下期 | UI/UX，模板微调 |
| 归档 `/archive/` | 按年目录 | **情报档案 · EDITION ARCHIVE**：年份分组、期次行、节气/星期标记 | UI/UX |
| 项目索引 `/projects/` + 分页 + 语言页 | 目录 + 搜索/语言/排序/分页 | **项目档案库 · PROJECT DOSSIERS**：检索控制台、语言筛选、排序、档案行（新增“档案”入口） | UI/UX + 新增档案链接 |
| 跨期聚合 `/stats/` | 6 张统计表 | **趋势监测 · TREND MONITOR**：交互式跨期趋势图 + 分布条 + 排行 + 台账索引 | UI/UX + 图表增强 |
| 风险提示 `/removed/` | 判定标准 + 批次 + 证据链 | **风险提示 · RISK & INTEGRITY ALERT**：告警面板、判定标准、批次说明、证据链 | UI/UX |
| （新增亮点）项目档案 | 无独立路由 | `/projects/repo/<slug>/`：项目档案（指标、技术属性、趋势、上榜历史、解读、外部资源） | 新增只读页面，复用现有数据 |
| 全局导航 | 五栏 + 配色 + 明暗 | 工业控制台导航：OSRADAR 标识、五栏（情报中心/情报档案/项目档案/趋势监测/风险提示）、全局搜索（dialog → `/projects/?q=`）、系统状态、仓库入口 | UI/UX + 新增全局搜索 |
| 详细解读浮层 | 原生 `<dialog>` | 硬边 HUD 终端面板，交互不变 | UI/UX |
| 视角/方向筛选、滚动高亮、URL 状态 | 内联脚本 | 保留全部逻辑，样式改为条款 chip / 状态条 | 仅样式，逻辑不动 |
| 农历节气 | 观象面板 / 归档标记 | 保留为历法读数/时间标记 | 保留 |
| 明暗切换 / 七套中国风配色 | localStorage + data 属性 | 按新规范统一为单套战术深色体系（品牌色固定），移除配色下拉与昼夜切换 | UI/UX 取舍（见下） |
| 外链提示 / 回到顶部 / 进度环 / 跳转链接 / reduced-motion | 内联脚本 | 全部保留并重绘 | 样式 + 保留脚本 |

**取舍说明**：设计规范明确指定单套深色配色（`--color-bg: #111820` 等）并要求“全站统一军事科幻工业风格”，因此移除七套中国风配色与昼夜切换控件；站点仍保留 `prefers-reduced-motion` 适配。所有业务数据、路由、筛选/搜索/排序/分页/弹窗/外链提示等交互保持不动。

## 7. 三个设计亮点的落地

1. **情报雷达 Intelligence Radar**：`src/components/RadarScope.astro`，按最新一期真实分类与条目数计算极坐标点位、半径与标签；用于首页首屏与期次页，替代原固定坐标 `BLIP_POS`。
2. **情报时间线 Intelligence Timeline**：首页由最近 8 期真实数据生成事件（期次发布、首次收录数、当日最高日增、本期移除），按日期分组；数据来自 `_data/reports`。
3. **项目档案 Project Dossier**：`/projects/repo/<slug>/`，展示基础指标、技术属性、评分矩阵、星标历史曲线、上榜历史日志、详细解读与外部资源；全部取自现有 `_data`，不改数据结构。
