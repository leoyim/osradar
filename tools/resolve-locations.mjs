/**
 * 存量回刷：通过本地已认证的 gh CLI 获取 GitHub owner 的 location 文本，
 * 再用本地 Natural Earth 地名表（tools/geodata/gazetteer.json）离线解析经纬度。
 *
 * 原则：不猜坐标；空值、歧义、无法唯一匹配的地点一律留空。
 * 产物：_data/locations.json（构建期只读缓存，不改动现有报告结构）。
 *
 * 用法：node tools/resolve-locations.mjs [--force]
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GAZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'geodata', 'gazetteer.json'), 'utf8'));
const force = process.argv.includes('--force');
const rematch = process.argv.includes('--rematch');

/** 仅做常见别名归一化（不臆造新坐标，仍落回 Natural Earth 地名表） */
const ALIASES = {
  wien: 'vienna',
  'new york city': 'new york',
  nyc: 'new york',
  sf: 'san francisco',
  'washington dc': 'washington',
  'viet nam': 'vietnam',
  czech: 'czechia',
  'korea south': 'south korea',
  'south korea': 'south korea',
  prc: 'china',
  'p r c': 'china',
  中国: 'china',
  deutschland: 'germany',
  nederland: 'netherlands',
  espana: 'spain',
  italia: 'italy',
  brasil: 'brazil',
  turkiye: 'turkey',
  't rkiye': 'turkey',
  uae: 'united arab emirates',
  'hong kong sar': 'hong kong',
};
const aliasOf = (p) => ALIASES[p] || p;

const norm = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, ' ')
    .trim();

const cityIndex = new Map();
for (const c of GAZ.cities) {
  const key = norm(c.name);
  if (!key) continue;
  const arr = cityIndex.get(key) || [];
  arr.push(c);
  cityIndex.set(key, arr);
}
const countryIndex = new Map();
const addCountry = (key, c) => {
  const k = norm(key);
  if (k && !countryIndex.has(k)) countryIndex.set(k, c);
};
for (const c of GAZ.countries) {
  addCountry(c.name, c);
  addCountry(c.long, c);
  if (c.cc) addCountry(c.cc, c);
}
addCountry('usa', GAZ.countries.find((c) => norm(c.name) === 'united states of america'));
addCountry('us', GAZ.countries.find((c) => norm(c.name) === 'united states of america'));
addCountry('united states', GAZ.countries.find((c) => norm(c.name) === 'united states of america'));
addCountry('uk', GAZ.countries.find((c) => norm(c.name) === 'united kingdom'));
addCountry('great britain', GAZ.countries.find((c) => norm(c.name) === 'united kingdom'));

const NOISE = new Set([
  'remote', 'distributed', 'worldwide', 'everywhere', 'global', 'internet',
  'earth', 'nowhere', 'online', 'anywhere', 'virtual', 'home', 'self employed',
]);

function matchPlace(raw) {
  if (!raw) return { lat: null, lng: null, place: null, confidence: 'empty' };
  const parts = String(raw)
    .split(/[,|/]/)
    .map(norm)
    .filter((p) => p && !NOISE.has(p));
  if (!parts.length) return { lat: null, lng: null, place: null, confidence: 'non-geographic' };

  // 优先匹配城市；同名多城时只用额外的行政/国家词消歧
  for (const part of parts) {
    const hits = cityIndex.get(aliasOf(part));
    if (!hits || !hits.length) continue;
    if (hits.length === 1) {
      const c = hits[0];
      return { lat: c.lat, lng: c.lng, place: `${c.name}${c.admin ? ', ' + c.admin : ''}`, confidence: 'city' };
    }
    const filtered = hits.filter((c) =>
      parts.some(
        (p) =>
          p !== part &&
          (p === norm(c.admin) || p === norm(c.cc) || (countryIndex.get(p) && countryIndex.get(p).name === c.admin))
      )
    );
    if (filtered.length === 1) {
      const c = filtered[0];
      return { lat: c.lat, lng: c.lng, place: `${c.name}${c.admin ? ', ' + c.admin : ''}`, confidence: 'city+region' };
    }
    // 多个候选且无法消歧 → 不落点
    return { lat: null, lng: null, place: null, confidence: 'ambiguous' };
  }

  // 其次匹配国家/地区标注点
  for (let i = parts.length - 1; i >= 0; i--) {
    const c = countryIndex.get(aliasOf(parts[i]));
    if (!c) continue;
    if (c.lat === null || c.lng === null) continue;
    return { lat: c.lat, lng: c.lng, place: c.name, confidence: 'country' };
  }

  return { lat: null, lng: null, place: null, confidence: 'unmatched' };
}

// ---------- 1. 收集全部唯一 owner ----------
const reportsDir = path.join(ROOT, '_data', 'reports');
const files = fs.readdirSync(reportsDir).filter((f) => f.endsWith('.json')).sort();
const owners = new Set();
for (const f of files) {
  const issue = JSON.parse(fs.readFileSync(path.join(reportsDir, f), 'utf8'));
  for (const cat of issue.categories || []) {
    for (const it of cat.items || []) owners.add(it.owner);
  }
}
const ownerList = [...owners].sort();

// ---------- 2. 读取已有缓存，支持断点续跑 ----------
const outPath = path.join(ROOT, '_data', 'locations.json');
let existing = { entries: {} };
if (!force && fs.existsSync(outPath)) {
  try {
    existing = JSON.parse(fs.readFileSync(outPath, 'utf8'));
  } catch {
    existing = { entries: {} };
  }
}
const entries = { ...(existing.entries || {}) };
const pending = ownerList.filter((o) => force || !entries[o] || !entries[o].fetched_at);

// ---------- 3. gh GraphQL 批量获取 location ----------
const BATCH = 40;
const fetchList = rematch ? [] : pending;
let fetched = 0;
for (let i = 0; i < fetchList.length; i += BATCH) {
  const batch = fetchList.slice(i, i + BATCH);
  const fields = batch
    .map((o, j) => `u${j}: repositoryOwner(login: ${JSON.stringify(o)}) { ... on User { location } ... on Organization { location } }`)
    .join('\n');
  const query = `query { ${fields} }`;
  let data;
  try {
    const stdout = execFileSync('gh', ['api', 'graphql', '--input', '-'], {
      input: JSON.stringify({ query }),
      encoding: 'utf8',
      maxBuffer: 8 * 1024 * 1024,
      cwd: ROOT,
    });
    data = JSON.parse(stdout).data || {};
  } catch (err) {
    console.error(`GraphQL batch ${i / BATCH + 1} failed:`, String(err.message || err).slice(0, 200));
    continue;
  }
  batch.forEach((o, j) => {
    const loc = (data[`u${j}`] && data[`u${j}`].location) || '';
    const matched = matchPlace(loc);
    entries[o] = {
      location: String(loc).trim().slice(0, 160),
      lat: matched.lat,
      lng: matched.lng,
      place: matched.place,
      confidence: matched.confidence,
      fetched_at: new Date().toISOString().slice(0, 10),
    };
    fetched++;
  });
  process.stdout.write(`\rGitHub location: ${Math.min(i + BATCH, fetchList.length)}/${fetchList.length}`);
}
if (rematch) {
  for (const e of Object.values(entries)) {
    if (!e.fetched_at) continue;
    const m = matchPlace(e.location);
    e.lat = m.lat;
    e.lng = m.lng;
    e.place = m.place;
    e.confidence = m.confidence;
  }
}
console.log('');

// ---------- 4. 写缓存与覆盖率 ----------
const located = Object.values(entries).filter((e) => Number.isFinite(e.lat) && Number.isFinite(e.lng)).length;
const withLocation = Object.values(entries).filter((e) => e.location).length;
const result = {
  meta: {
    source: 'GitHub GraphQL user.location + local Natural Earth gazetteer (public domain)',
    gazetteer: GAZ.source,
    updated: new Date().toISOString().slice(0, 10),
    owners: ownerList.length,
    withLocation,
    located,
    coverage: ownerList.length ? Math.round((located / ownerList.length) * 100) : 0,
  },
  entries,
};
fs.writeFileSync(outPath, JSON.stringify(result));
console.log(
  `owners=${ownerList.length}, fetched=${fetched}, with_location=${withLocation}, located=${located} (${result.meta.coverage}%)`
);
const byConf = {};
Object.values(entries).forEach((e) => {
  byConf[e.confidence] = (byConf[e.confidence] || 0) + 1;
});
console.log('confidence:', JSON.stringify(byConf));
