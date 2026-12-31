/**
 * 从 Natural Earth 公有领域数据生成本地地名坐标表（仅名称与点坐标，不含边界几何）。
 * 数据源：
 *   ne_10m_populated_places.geojson（城市点，仅保留 POP_MAX ≥ 50000）
 *   ne_110m_admin_0_countries.geojson（国家标注点 LABEL_X/LABEL_Y）
 * 用法：node tools/build-gazetteer.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'tools', 'geodata');
const read = (f) => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));

const places = read('ne_10m_populated_places.geojson');
const countries = read('ne_110m_admin_0_countries.geojson');

const cities = places.features
  .map((f) => {
    const p = f.properties || {};
    const [lng, lat] = f.geometry?.coordinates || [];
    const name = (p.NAMEASCII || p.NAME || '').trim();
    if (!name || !Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    return {
      name,
      admin: (p.ADMIN || '').trim(),
      cc: (p.ISO_A2 || '').trim(),
      lat: Number(lat.toFixed(4)),
      lng: Number(lng.toFixed(4)),
      pop: Number(p.POP_MAX || 0),
    };
  })
  .filter(Boolean)
  .filter((c) => c.pop >= 50000);

const countryList = countries.features
  .map((f) => {
    const p = f.properties || {};
    const lng = Number(p.LABEL_X);
    const lat = Number(p.LABEL_Y);
    const name = (p.NAME || p.NAME_LONG || p.ADMIN || '').trim();
    if (!name || !Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    return {
      name,
      long: (p.NAME_LONG || '').trim(),
      cc: (p.ISO_A2 || '').trim(),
      lat: Number(lat.toFixed(4)),
      lng: Number(lng.toFixed(4)),
    };
  })
  .filter(Boolean);

const out = {
  source: 'Natural Earth 1:10m populated places (POP_MAX ≥ 50000) + 1:110m country label points (public domain)',
  cities,
  countries: countryList,
};

const target = path.join(DIR, 'gazetteer.json');
fs.writeFileSync(target, JSON.stringify(out));
console.log(`gazetteer: ${cities.length} cities, ${countryList.length} countries, ${(JSON.stringify(out).length / 1024).toFixed(1)} KB`);
