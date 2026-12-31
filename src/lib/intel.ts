/**
 * 跨期聚合（构建期）：首页情报中心、趋势监测、项目档案共用。
 * 只读 _data/ 已有数据，不新增抓取，不虚构指标。
 */
import { listDates, loadAllIssues, loadLocations } from './load';
import { allProjects, langStats, type Project } from './projects';
import { num } from './format';
import type { Issue, IssueItem } from './schema';

export type CategorySlice = {
  id: string;
  label: string;
  short: string;
  count: number;
  share: number;
};

export type TrendPoint = {
  date: string;
  label: string;
  candidates: number;
  selected: number;
  suppressed: number;
  totalGain: number;
};

export type TimelineEvent = {
  kind: 'edition' | 'new' | 'hot' | 'alert';
  text: string;
  sub: string;
  /** 相对站点 base 的路径（不含前导 /），由模板拼上 base */
  href?: string;
};

export type TimelineDay = {
  date: string;
  no: number;
  events: TimelineEvent[];
};

export type IntelMetric = {
  code: string;
  en: string;
  label: string;
  value: string;
  helper: string;
  trend?: { dir: 'up' | 'down' | 'flat'; text: string };
  href?: string;
};

export type IntelOverview = {
  editions: number;
  latest: Issue;
  latestNo: number;
  earliestDate: string;
  latestDate: string;
  tracked: number;
  languageCount: number;
  freshToday: number;
  gainToday: number;
  gainPrev: number;
  topGainer: IssueItem | null;
  metrics: IntelMetric[];
  categoriesToday: CategorySlice[];
  categoryTotals: CategorySlice[];
  languages: Array<{ lang: string; count: number; share: number }>;
  trend: TrendPoint[];
  ranking: IssueItem[];
  hot: IssueItem[];
  timeline: TimelineDay[];
};

const itemsOf = (issue: Issue): IssueItem[] => issue.categories.flatMap((c) => c.items);

const gainOf = (it: IssueItem): number => (typeof it.starGain === 'number' && it.starGain > 0 ? it.starGain : 0);

const totalGainOf = (issue: Issue): number => itemsOf(issue).reduce((sum, it) => sum + gainOf(it), 0);

let cache: IntelOverview | null = null;

export function intelOverview(): IntelOverview {
  if (cache) return cache;

  const dates = listDates();
  const issues = loadAllIssues(); // 倒序：最新在前
  const latest = issues[0];
  const prev = issues[1];
  const latestItems = itemsOf(latest);
  const prevItems = prev ? itemsOf(prev) : [];

  const tracked = allProjects().length;
  const languages = langStats();

  // 首次出现日期：按时间正序扫描，第一次出现即收录日
  const firstSeen = new Map<string, string>();
  const newByDate = new Map<string, number>();
  for (let i = issues.length - 1; i >= 0; i--) {
    const issue = issues[i];
    let fresh = 0;
    for (const it of itemsOf(issue)) {
      if (!firstSeen.has(it.full_name)) {
        firstSeen.set(it.full_name, issue.date);
        fresh += 1;
      }
    }
    newByDate.set(issue.date, fresh);
  }

  const freshToday = latestItems.filter((it) => firstSeen.get(it.full_name) === latest.date).length;

  const gainToday = totalGainOf(latest);
  const gainPrev = prev ? totalGainOf(prev) : 0;
  const deltaPct = gainPrev > 0 ? Math.round(((gainToday - gainPrev) / gainPrev) * 100) : null;

  const topGainer =
    latestItems.slice().sort((a, b) => gainOf(b) - gainOf(a) || b.stars - a.stars)[0] ?? null;

  const byHeat = (a: IssueItem, b: IssueItem): number =>
    (gainOf(b) || b.heat || 0) - (gainOf(a) || a.heat || 0) || b.stars - a.stars;

  const hot = latestItems.slice().sort(byHeat).slice(0, 6);
  const ranking = latestItems.slice().sort(byHeat).slice(0, 8);

  const categoriesToday: CategorySlice[] = latest.categories.map((c) => ({
    id: c.id,
    label: c.label,
    short: c.short || c.label,
    count: c.items.length,
    share: latest.stats.selected > 0 ? Math.round((c.items.length / latest.stats.selected) * 100) : 0,
  }));

  // 全站分类分布：按条目记录数聚合（跨 57 期）
  const catMap = new Map<string, { label: string; short: string; count: number }>();
  let totalRows = 0;
  for (const issue of issues) {
    for (const cat of issue.categories) {
      const cur = catMap.get(cat.id);
      if (cur) {
        cur.count += cat.items.length;
        cur.label = cat.label;
        cur.short = cat.short || cat.label;
      } else {
        catMap.set(cat.id, {
          label: cat.label,
          short: cat.short || cat.label,
          count: cat.items.length,
        });
      }
      totalRows += cat.items.length;
    }
  }
  const categoryTotals: CategorySlice[] = [...catMap.entries()]
    .map(([id, v]) => ({
      id,
      label: v.label,
      short: v.short,
      count: v.count,
      share: totalRows > 0 ? Math.round((v.count / totalRows) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  const langTotal = languages.reduce((s, l) => s + l.count, 0);
  const langTop = languages.slice(0, 8).map((l) => ({
    lang: l.lang,
    count: l.count,
    share: langTotal > 0 ? Math.round((l.count / langTotal) * 100) : 0,
  }));

  // 近 14 期趋势（按时间正序）
  const recent = issues.slice(0, 14).reverse();
  const trend: TrendPoint[] = recent.map((issue) => ({
    date: issue.date,
    label: issue.date.slice(5),
    candidates: issue.stats.candidates,
    selected: issue.stats.selected,
    suppressed: issue.stats.suppressedByHistory,
    totalGain: totalGainOf(issue),
  }));

  // 情报时间线：最近 8 期的真实事件
  const timeline: TimelineDay[] = issues.slice(0, 8).map((issue, idx) => {
    const no = issues.length - idx;
    const items = itemsOf(issue);
    const top = items.slice().sort(byHeat)[0];
    const removed = issue.removed ?? [];
    const events: TimelineEvent[] = [
      {
        kind: 'edition',
        text: `第 ${String(no).padStart(3, '0')} 期发布`,
        sub: `入选 ${issue.stats.selected} · 候选 ${issue.stats.candidates} · 去重拦截 ${issue.stats.suppressedByHistory}`,
        href: `posts/${issue.date}/`,
      },
    ];
    const fresh = newByDate.get(issue.date) ?? 0;
    if (fresh > 0) {
      events.push({
        kind: 'new',
        text: `首次收录 ${fresh} 个项目`,
        sub: `${issue.date} 进入监测视野`,
      });
    }
    if (top && gainOf(top) > 0) {
      events.push({
        kind: 'hot',
        text: `${top.full_name} 日增 +${num(gainOf(top))}`,
        sub: `${top.language || '未标注'} · ${num(top.stars)} stars`,
        href: `projects/repo/${top.full_name.replace('/', '__')}/`,
      });
    }
    if (removed.length > 0) {
      const names = removed
        .slice(0, 3)
        .map((r) => r.full_name)
        .join('、');
      events.push({
        kind: 'alert',
        text: `移除 ${removed.length} 项风险条目`,
        sub: removed.length > 3 ? `${names} 等` : names,
        href: 'removed/',
      });
    }
    return { date: issue.date, no, events };
  });

  const metrics: IntelMetric[] = [
    {
      code: 'M-01',
      en: 'TRACKED REPOS',
      label: '收录项目总量',
      value: num(tracked),
      helper: `覆盖 ${issues.length} 期 · ${languages.length} 种语言`,
      href: 'projects/',
    },
    {
      code: 'M-02',
      en: 'SELECTED TODAY',
      label: '本期入选',
      value: num(latest.stats.selected),
      helper: `候选 ${num(latest.stats.candidates)} · 去重拦截 ${num(latest.stats.suppressedByHistory)}`,
      href: `posts/${latest.date}/`,
    },
    {
      code: 'M-03',
      en: 'NEW SIGNALS',
      label: '本期新增',
      value: num(freshToday),
      helper:
        latest.stats.selected > 0
          ? `首次进入监测视野 · 占本期 ${Math.round((freshToday / latest.stats.selected) * 100)}%`
          : '首次进入监测视野',
    },
    {
      code: 'M-04',
      en: 'STAR VELOCITY',
      label: '当日涨星',
      value: gainToday > 0 ? `+${num(gainToday)}` : '0',
      helper:
        deltaPct === null
          ? '上期无基线对比 · 本期真实日增合计'
          : `较上期 ${deltaPct > 0 ? '+' : ''}${deltaPct}% · 上期 +${num(gainPrev)}`,
      trend:
        deltaPct === null
          ? undefined
          : { dir: deltaPct > 0 ? 'up' : deltaPct < 0 ? 'down' : 'flat', text: `${deltaPct > 0 ? '+' : ''}${deltaPct}%` },
    },
    {
      code: 'M-05',
      en: 'TOP MOVER',
      label: '当日最高日增',
      value: topGainer && gainOf(topGainer) > 0 ? `+${num(gainOf(topGainer))}` : '—',
      helper: topGainer ? `${topGainer.full_name} · 评分 ${topGainer.rating.toFixed(1)}` : '本期暂无日增数据',
      href: topGainer ? `projects/repo/${topGainer.full_name.replace('/', '__')}/` : undefined,
    },
  ];

  cache = {
    editions: dates.length,
    latest,
    latestNo: dates.length,
    earliestDate: dates[dates.length - 1],
    latestDate: dates[0],
    tracked,
    languageCount: languages.length,
    freshToday,
    gainToday,
    gainPrev,
    topGainer,
    metrics,
    categoriesToday,
    categoryTotals,
    languages: langTop,
    trend,
    ranking,
    hot,
    timeline,
  };
  return cache;
}

/* ---------- 项目档案：跨期出现记录 ---------- */

export type Appearance = {
  date: string;
  no: number;
  rank: number;
  categoryId: string;
  categoryLabel: string;
  rating: number;
  stars: number;
  starGain: number | null;
};

let appearanceMap: Map<string, Appearance[]> | null = null;

function buildAppearances(): Map<string, Appearance[]> {
  const issues = loadAllIssues();
  const map = new Map<string, Appearance[]>();
  issues.forEach((issue, idx) => {
    const no = issues.length - idx;
    for (const cat of issue.categories) {
      for (const it of cat.items) {
        const list = map.get(it.full_name) ?? [];
        list.push({
          date: issue.date,
          no,
          rank: it.rank,
          categoryId: cat.id,
          categoryLabel: cat.short || cat.label,
          rating: it.rating,
          stars: it.stars,
          starGain: typeof it.starGain === 'number' ? it.starGain : null,
        });
        map.set(it.full_name, list);
      }
    }
  });
  appearanceMap = map;
  return map;
}

/** 某个项目在全部期次中的上榜记录（新→旧） */
export function appearancesOf(fullName: string): Appearance[] {
  const map = appearanceMap ?? buildAppearances();
  return (map.get(fullName) ?? []).slice().sort((a, b) => b.date.localeCompare(a.date));
}

/* ---------- 项目地理分布 ---------- */

export type GeoProject = {
  project: Project;
  lat: number;
  lng: number;
  place: string;
  confidence: string;
  slug: string;
};

let geoCache: { items: GeoProject[]; total: number; located: number; coverage: number; withLocation: number } | null =
  null;

/** 仅返回有可信坐标的项目；无坐标/歧义项一律不落点 */
export function geoProjects() {
  if (geoCache) return geoCache;
  const projects = allProjects();
  const locs = loadLocations();
  const items: GeoProject[] = [];
  let withLocation = 0;
  for (const p of projects) {
    const loc = locs[p.owner];
    if (!loc) continue;
    if (loc.location) withLocation += 1;
    if (typeof loc.lat !== 'number' || typeof loc.lng !== 'number' || !loc.place) continue;
    if (!Number.isFinite(loc.lat) || !Number.isFinite(loc.lng)) continue;
    items.push({
      project: p,
      lat: loc.lat,
      lng: loc.lng,
      place: loc.place,
      confidence: loc.confidence,
      slug: p.full_name.replace('/', '__'),
    });
  }
  geoCache = {
    items,
    total: projects.length,
    located: items.length,
    coverage: projects.length ? Math.round((items.length / projects.length) * 100) : 0,
    withLocation,
  };
  return geoCache;
}
