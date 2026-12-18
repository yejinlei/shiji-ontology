<script setup>
import { ref, shallowRef, computed, onMounted, watch, nextTick } from 'vue';
import TopNav from '../components/TopNav.vue';
import AppFooter from '../components/AppFooter.vue';
import ArchiveOverlay from '../components/ArchiveOverlay.vue';
import { loadCore, loadAtlas, buildIdx } from '../lib/data.js';
import { atYear, qualityLabel } from '../lib/labels.js';

const RAD = Math.PI / 180;

/* ---------- 投影：Albers 等积圆锥（中国标准参数） ---------- */
const AB = { lon0: 105, lat0: 35, phi1: 25, phi2: 47 };
const AB_N = (Math.sin(AB.phi1 * RAD) + Math.sin(AB.phi2 * RAD)) / 2;
const AB_C = Math.cos(AB.phi1 * RAD) ** 2 + 2 * AB_N * Math.sin(AB.phi1 * RAD);
const AB_R0 = Math.sqrt(AB_C - 2 * AB_N * Math.sin(AB.lat0 * RAD)) / AB_N;

function albers(lon, lat) {
  const th = AB_N * (lon - AB.lon0) * RAD;
  const r = Math.sqrt(Math.max(1e-9, AB_C - 2 * AB_N * Math.sin(lat * RAD))) / AB_N;
  return [r * Math.sin(th), AB_R0 - r * Math.cos(th)];
}

const VIEW = { lon0: 74, lon1: 135, lat0: 16, lat1: 53 };
const AB_EXT = (() => {
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (let lon = VIEW.lon0; lon <= VIEW.lon1; lon += 2) {
    for (let lat = VIEW.lat0; lat <= VIEW.lat1; lat += 1) {
      const [x, y] = albers(lon, lat);
      if (x < x0) x0 = x; if (x > x1) x1 = x;
      if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
  }
  return { x0, x1, y0, y1, w: x1 - x0, h: y1 - y0 };
})();

let SC = { s: 1, ox: 0, oy: 0 };
function fit(W, H) {
  const s = Math.min(W / AB_EXT.w, H / AB_EXT.h);
  SC = { s, ox: (W - AB_EXT.w * s) / 2, oy: (H - AB_EXT.h * s) / 2 };
}
function proj(W, H, lon, lat) {
  const [x, y] = albers(lon, lat);
  return [(x - AB_EXT.x0) * SC.s + SC.ox, H - ((y - AB_EXT.y0) * SC.s + SC.oy)];
}

/* ---------- 配色 ---------- */
const C = {
  paper: '#f7efdd', land: '#ece0c2', landEdge: '#bda87e',
  water: '#cfe0e6', river: '#7ba6b8', neigh: '#e0d8c6', neighEdge: '#c3b79c',
  polity: 'rgba(160,52,40,.15)', polityEdge: '#8b1a1a',
  region: 'rgba(120,88,46,.30)',
  grid: 'rgba(120,90,50,.10)',
};
const PIN = { figure: '#8b5a2b', event: '#b03a2c', battle: '#6a3d9a' };
const CORRIDOR_COLOR = { wall: '#7a5a2e', road: '#b07d3a', canal: '#2f7f96', sea: '#2f6f96' };

/* ---------- 状态 ---------- */
const ready = ref(false);
const errorMsg = ref('');
const atlas = shallowRef(null);
const places = ref([]);
const idx = shallowRef({ fig: new Map(), ev: new Map(), bt: new Map(), pl: new Map(), ln: new Map(), ch: new Map() });
const labels = ref({ role: {}, kind: {}, rel: {} });
const stack = ref([]);

const t = ref(-300);
const geoIdx = shallowRef(null);
const base = shallowRef({ provinces: null, rivers: null, lakes: null, neighbors: null });
const snap = shallowRef(null);
const snapId = ref('');
const corridors = shallowRef(null);
const settlements = shallowRef(null);
const showTerrain = ref(true);
const showCorridor = ref(true);
const showSettle = ref(true);
const visibleCount = ref(0);
const tip = ref({ show: false, left: 0, top: 0, html: '' });
const canvasEl = ref(null);
const placeQuery = ref('');
const snapCache = new Map();

let pts = [];

const CW = 1200;
const CH = 724;

function phaseAt(v) {
  const G = geoIdx.value;
  if (!G) return null;
  for (const dy of G.dynasties || []) {
    for (const ph of dy.phases || []) {
      const lo = ph.from == null ? -99999 : ph.from;
      const hi = ph.to == null ? 99999 : ph.to;
      if (v >= lo && v <= hi) return ph;
    }
  }
  return null;
}
function dynAt(v) {
  const G = geoIdx.value;
  if (!G) return null;
  for (const dy of G.dynasties || []) {
    const lo = dy.from == null ? -99999 : dy.from;
    const hi = dy.to == null ? 99999 : dy.to;
    if (v >= lo && v <= hi) return dy;
  }
  return null;
}
const curPhase = computed(() => phaseAt(t.value));
const periodLabel = computed(() => {
  const d = dynAt(t.value);
  if (d) return d.title;
  return t.value < -403 ? '上古 · 无疆域快照' : '—';
});
const S = computed(() => (atlas.value && atlas.value.stats)
  || { figures: 0, events: 0, battles: 0, figuresLocated: 0, eventsLocated: 0, battlesLocated: 0 });

const filteredPlaces = computed(() => {
  const k = placeQuery.value.trim();
  return places.value.filter((x) => !k || (x.key || '').indexOf(k) >= 0 || (x.modern || '').indexOf(k) >= 0);
});

function eachRing(geom, fn) {
  const g = geom;
  if (!g) return;
  if (g.type === 'Polygon') g.coordinates.forEach((r) => fn(r, true));
  else if (g.type === 'MultiPolygon') g.coordinates.forEach((p) => p.forEach((r) => fn(r, true)));
  else if (g.type === 'LineString') fn(g.coordinates, false);
  else if (g.type === 'MultiLineString') g.coordinates.forEach((l) => fn(l, false));
}
function path(ctx, ring) {
  ring.forEach((c, i) => {
    const p = proj(CW, CH, c[0], c[1]);
    if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]);
  });
}

async function loadGeo(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error('missing ' + url);
  return r.json();
}

async function ensureSnap() {
  const ph = curPhase.value;
  if (!ph || !ph.file) return;
  if (snapId.value === ph.snapshot) return;
  if (snapCache.has(ph.snapshot)) {
    snap.value = snapCache.get(ph.snapshot);
    snapId.value = ph.snapshot;
    return;
  }
  const gj = await loadGeo('./data/geo/' + ph.file);
  snapCache.set(ph.snapshot, gj);
  snap.value = gj;
  snapId.value = ph.snapshot;
}

function corridorShown(p) {
  return true;
}
function settleShown(f, v) {
  const p = f.properties || {};
  const lo = p.from == null ? p.appear : p.from;
  const hi = p.to == null ? p.vanish : p.to;
  if (p.appear != null && v < p.appear) return false;
  if (p.vanish != null && v > p.vanish) return false;
  if (lo != null && hi != null) return v >= lo - 1 && v <= hi + 1;
  return true;
}

function drawGraticule(ctx) {
  ctx.strokeStyle = C.grid; ctx.lineWidth = 0.5;
  for (let lon = 80; lon <= 130; lon += 10) {
    ctx.beginPath();
    for (let lat = VIEW.lat0; lat <= VIEW.lat1; lat += 1) {
      const pt = proj(CW, CH, lon, lat);
      if (lat === VIEW.lat0) ctx.moveTo(pt[0], pt[1]); else ctx.lineTo(pt[0], pt[1]);
    }
    ctx.stroke();
  }
  for (let lat = 20; lat <= 50; lat += 10) {
    ctx.beginPath();
    for (let lon = VIEW.lon0; lon <= VIEW.lon1; lon += 1) {
      const pt = proj(CW, CH, lon, lat);
      if (lon === VIEW.lon0) ctx.moveTo(pt[0], pt[1]); else ctx.lineTo(pt[0], pt[1]);
    }
    ctx.stroke();
  }
}

function drawBase(ctx) {
  const B = base.value;
  if (!showTerrain.value) return;
  if (B.neighbors) {
    ctx.beginPath();
    B.neighbors.features.forEach((f) => eachRing(f.geometry, (r) => path(ctx, r)));
    ctx.fillStyle = C.neigh; ctx.fill();
    ctx.strokeStyle = C.neighEdge; ctx.lineWidth = 0.5; ctx.stroke();
  }
  if (B.provinces) {
    ctx.beginPath();
    B.provinces.features.forEach((f) => eachRing(f.geometry, (r) => path(ctx, r)));
    ctx.fillStyle = C.land; ctx.fill();
    ctx.strokeStyle = C.landEdge; ctx.lineWidth = 0.5; ctx.stroke();
  }
  if (B.lakes) {
    ctx.beginPath();
    B.lakes.features.forEach((f) => eachRing(f.geometry, (r) => path(ctx, r)));
    ctx.fillStyle = C.water; ctx.fill();
  }
  if (B.rivers) {
    ctx.beginPath();
    B.rivers.features.forEach((f) => eachRing(f.geometry, (r) => path(ctx, r)));
    ctx.strokeStyle = C.river; ctx.lineWidth = 0.6; ctx.stroke();
  }
}

function drawSnap(ctx) {
  const g = snap.value;
  if (!g) return;
  // region 先画（细线），polity 后画（填充）
  g.features.forEach((f) => {
    if ((f.properties || {}).layer !== 'region') return;
    ctx.beginPath(); eachRing(f.geometry, (r) => path(ctx, r));
    ctx.strokeStyle = C.region; ctx.lineWidth = 0.6; ctx.stroke();
  });
  g.features.forEach((f) => {
    if ((f.properties || {}).layer !== 'polity') return;
    ctx.beginPath(); eachRing(f.geometry, (r) => path(ctx, r));
    ctx.fillStyle = C.polity; ctx.fill();
    ctx.strokeStyle = C.polityEdge; ctx.lineWidth = 1.0; ctx.stroke();
  });
}

function drawCorridor(ctx) {
  const g = corridors.value;
  if (!g || !showCorridor.value) return;
  g.features.forEach((f) => {
    const k = f.properties.kind || 'wall';
    ctx.beginPath(); eachRing(f.geometry, (r) => path(ctx, r));
    ctx.strokeStyle = CORRIDOR_COLOR[k] || '#7a5a2e';
    ctx.lineWidth = k === 'wall' ? 1.6 : 1.1;
    ctx.setLineDash(k === 'sea' ? [5, 4] : []);
    ctx.stroke();
    ctx.setLineDash([]);
  });
}

function drawSettle(ctx) {
  const g = settlements.value;
  if (!g || !showSettle.value) return;
  ctx.textAlign = 'center';
  ctx.font = '11px "STSong", "SimSun", serif';
  g.features.forEach((f) => {
    if (!settleShown(f, t.value)) return;
    const c = f.geometry.coordinates;
    const p = proj(CW, CH, c[0], c[1]);
    const cap = f.properties.capital;
    ctx.beginPath();
    ctx.arc(p[0], p[1], cap ? 2.8 : 1.6, 0, Math.PI * 2);
    ctx.fillStyle = cap ? 'rgba(139,26,26,.85)' : 'rgba(120,100,60,.45)';
    ctx.fill();
    if (cap) {
      ctx.fillStyle = 'rgba(60,30,8,.9)';
      ctx.fillText(f.properties.ancient || '', p[0], p[1] - 5);
    }
  });
}

function collect(v) {
  const out = [];
  const A = atlas.value;
  if (!A) return out;
  const inSpan = (v, a, b) => {
    const lo = a == null ? -99999 : a, hi = b == null ? 99999 : b;
    return v >= lo && v <= hi;
  };
  (A.figures || []).forEach((f) => {
    if (inSpan(v, f.tFrom, f.tTo) && f.lon != null)
      out.push({ k: 'figure', id: f.id, name: f.name, lon: f.lon, lat: f.lat, sub: f.era + ' · ' + (f.nativePlace || '籍贯未详') });
  });
  (A.events || []).forEach((e) => {
    if (inSpan(v, e.tFrom, e.tTo) && e.lon != null)
      out.push({ k: 'event', id: e.id, name: e.name, lon: e.lon, lat: e.lat, sub: e.year + ' · ' + (e.placeNames || '') });
  });
  (A.battles || []).forEach((b) => {
    if (b.yearNum != null && Math.abs(b.yearNum - v) <= 30 && b.lon != null)
      out.push({ k: 'battle', id: b.id, name: b.name, lon: b.lon, lat: b.lat, sub: b.year + ' · ' + (b.result || '') });
  });
  return out;
}

function draw() {
  const cv = canvasEl.value;
  if (!cv) return;
  fit(CW, CH);
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, CW, CH);
  ctx.fillStyle = C.paper; ctx.fillRect(0, 0, CW, CH);
  drawGraticule(ctx);
  drawBase(ctx);
  drawSnap(ctx);
  drawCorridor(ctx);
  drawSettle(ctx);
  const list = collect(t.value);
  pts = [];
  list.forEach((p) => {
    const xy = proj(CW, CH, p.lon, p.lat);
    pts.push({ x: xy[0], y: xy[1], p });
    ctx.beginPath();
    ctx.arc(xy[0], xy[1], p.k === 'battle' ? 4.4 : 3.2, 0, Math.PI * 2);
    ctx.fillStyle = PIN[p.k]; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 0.8; ctx.stroke();
  });
  visibleCount.value = list.length;
}

function hit(ev) {
  const cv = canvasEl.value;
  if (!cv) return null;
  const r = cv.getBoundingClientRect();
  const x = (ev.clientX - r.left) * CW / r.width;
  const y = (ev.clientY - r.top) * CH / r.height;
  let best = null, bd = 1e9;
  pts.forEach((o) => {
    const d = (o.x - x) ** 2 + (o.y - y) ** 2;
    if (d < bd) { bd = d; best = o; }
  });
  return (best && bd < 100) ? best : null;
}
function onMove(ev) {
  const cv = canvasEl.value;
  if (!cv) return;
  const h = hit(ev);
  if (h) {
    const r = cv.getBoundingClientRect();
    tip.value = { show: true, left: ev.clientX - r.left + 12, top: ev.clientY - r.top + 12, html: '<b>' + h.p.name + '</b><br>' + h.p.sub };
    cv.style.cursor = 'pointer';
  } else { tip.value = { ...tip.value, show: false }; cv.style.cursor = 'default'; }
}
function onLeave() { tip.value = { ...tip.value, show: false }; }
function onClick(ev) {
  const h = hit(ev);
  if (!h) return;
  open(h.p.k === 'figure' ? 'figure' : 'event', h.p.id);
}
function open(kind, id) { stack.value = stack.value.concat([{ kind, id }]); }
function back() { stack.value = stack.value.slice(0, -1); }
function close() { stack.value = []; }

const eraFigCount = (era) => ((atlas.value && atlas.value.figures) || []).filter((f) => f.era === era).length;
const eraEvCount = (era) => ((atlas.value && atlas.value.events) || []).filter((e) => e.era === era).length;
const conflictTip = (x) => ((x.quality === 'conflict' && x.conflictKm != null)
  ? '与史籍坐标约差 ' + Math.round(x.conflictKm) + ' km，已取史籍坐标为准' : '');

let pending = false;
async function refresh() {
  if (!ready.value) return;
  await ensureSnap();
  draw();
}
watch(t, () => { refresh(); });
watch([showTerrain, showCorridor, showSettle], () => draw());

onMounted(async () => {
  try {
    const [core, a, gi] = await Promise.all([
      loadCore(), loadAtlas(), loadGeo('./data/geo/index.json'),
    ]);
    atlas.value = a.atlas;
    places.value = a.places;
    idx.value = buildIdx(core);
    geoIdx.value = gi;
    const [prov, rivers, lakes, neigh, corr, settle] = await Promise.all([
      loadGeo('./data/geo/base/provinces.geojson').catch(() => null),
      loadGeo('./data/geo/modern/rivers.geojson').catch(() => null),
      loadGeo('./data/geo/modern/lakes.geojson').catch(() => null),
      loadGeo('./data/geo/neighbors.geojson').catch(() => null),
      loadGeo('./data/geo/corridors.geojson').catch(() => null),
      loadGeo('./data/geo/settlements.geojson').catch(() => null),
    ]);
    base.value = { provinces: prov, rivers, lakes, neighbors: neigh };
    corridors.value = corr;
    settlements.value = settle;
    await ensureSnap();
    ready.value = true;
    await nextTick();
    draw();
  } catch (e) {
    errorMsg.value = String((e && e.message) || e);
  }
});
</script>

<template>
  <TopNav active="atlas" />
  <main class="main-container">
    <section class="sj-block">
      <h2 class="ink-title">时空地图 · 时间与地理两轴</h2>
      <p class="sj-note">以时间轴与地理坐标两轴定位站内实体；底图为 Albers 等积圆锥投影的历朝政区面（政权疆域 + 一级政区），随时代自动切换。</p>
      <p v-if="!ready && !errorMsg" class="sj-note">数据载入中……</p>
      <p v-else-if="errorMsg" class="sj-note">数据载入失败：{{ errorMsg }}</p>
      <template v-else>
        <div class="at-stats">
          <div class="stat-pill"><b>{{ S.figuresLocated }}</b><span>人物落点 / {{ S.figures }}</span></div>
          <div class="stat-pill"><b>{{ S.eventsLocated }}</b><span>事件落点 / {{ S.events }}</span></div>
          <div class="stat-pill"><b>{{ S.battlesLocated }}</b><span>战役落点 / {{ S.battles }}</span></div>
          <div class="stat-pill"><b>{{ visibleCount }}</b><span>当前时段可见</span></div>
        </div>
        <div class="at-controls">
          <label class="at-tl">时间轴 <input type="range" min="-2900" max="25" step="5" v-model.number="t"></label>
          <span class="at-tnow">当前 <b>{{ atYear(t) }}</b> · 底图 <b>{{ periodLabel }}</b></span>
        </div>
        <div class="at-toggles">
          <label><input type="checkbox" v-model="showTerrain"> 自然底图</label>
          <label><input type="checkbox" v-model="showCorridor"> 长城运河</label>
          <label><input type="checkbox" v-model="showSettle"> 历代聚落</label>
        </div>
        <div class="at-mapwrap">
          <canvas ref="canvasEl" :width="CW" :height="CH" @mousemove="onMove" @mouseleave="onLeave" @click="onClick"></canvas>
          <div class="at-tip" :style="{ display: tip.show ? 'block' : 'none', left: tip.left + 'px', top: tip.top + 'px' }" v-html="tip.html"></div>
        </div>
        <div class="at-legend">
          <span><i style="background:#8b5a2b"></i>人物</span>
          <span><i style="background:#b03a2c"></i>事件</span>
          <span><i style="background:#6a3d9a"></i>战役</span>
          <span class="at-tip-inline">悬停看点名，点击开档案</span>
        </div>
      </template>
    </section>

    <section v-if="ready" class="sj-block">
      <h2 class="ink-title">时代分布 · 时间维一览</h2>
      <table class="sj-table">
        <thead><tr><th>时代</th><th>纪年区间</th><th>人物</th><th>事件</th></tr></thead>
        <tbody>
          <tr v-for="er in atlas.era" :key="er.era">
            <td>{{ er.era }}</td>
            <td>{{ atYear(er.fromYear) }} — {{ atYear(er.toYear) }}</td>
            <td>{{ eraFigCount(er.era) }}</td>
            <td>{{ eraEvCount(er.era) }}</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section v-if="ready" class="sj-block">
      <h2 class="ink-title">地名规范化 · 古名与今地对照</h2>
      <p class="sj-note">共 {{ places.length }} 条地名，按 CHGIS V6 点位与史注核定今地、经纬与依据；区域型地名（匈奴、漠北、狄等）无点坐标，不落点。</p>
      <div class="sj-ef-bar">
        <input class="sj-input" v-model="placeQuery" placeholder="搜古名 / 今地，如：平阳、洛阳、邯郸">
        <span class="sj-count">共 {{ filteredPlaces.length }} / {{ places.length }} 条</span>
      </div>
      <div class="sj-tablewrap">
        <table class="sj-table">
          <thead><tr><th>古名</th><th>类型</th><th>今地</th><th>经纬</th><th>互校</th><th>依据</th></tr></thead>
          <tbody>
            <tr v-for="(x, i) in filteredPlaces" :key="(x.key || '') + '#' + i">
              <td><b>{{ x.key }}</b></td>
              <td>{{ x.locType }}</td>
              <td>{{ x.modern }}</td>
              <td>{{ x.lon != null && x.lat != null ? x.lon.toFixed(3) + ', ' + x.lat.toFixed(3) : '—' }}</td>
              <td>
                <b v-if="x.quality === 'conflict'" :title="conflictTip(x)">{{ qualityLabel(x.quality) }}</b>
                <span v-else class="sj-dim" :title="conflictTip(x)">{{ qualityLabel(x.quality) }}</span>
              </td>
              <td class="sj-dim">{{ x.src }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </main>
  <AppFooter extra="政权疆域与一级政区底图引自「江山时序 Jiangshan Atlas」（GPL-3.0，https://github.com/DeanChensj/jiangshan-map）；现代省界取自 DataV GeoAtlas。" />
  <ArchiveOverlay :stack="stack" :idx="idx" :labels="labels" @close="close" @back="back" @jump="(j) => open(j.kind, j.id)" />
</template>
