<script setup>
import { ref, shallowRef, computed, onMounted, watch, nextTick } from 'vue';
import TopNav from '../components/TopNav.vue';
import AppFooter from '../components/AppFooter.vue';
import ArchiveOverlay from '../components/ArchiveOverlay.vue';
import { loadCore, loadAtlas, buildIdx } from '../lib/data.js';
import { atYear, qualityLabel, termLabels } from '../lib/labels.js';

const ATLAS_VIEW = { lon0: 96, lon1: 135, lat0: 16, lat1: 49 };
/* 底图阶段表：18 阶段政权疆域层（polity），年份区间用于时间轴定位 */
const AT_PERIOD = [
  ['zhanguo', '战国', -403, -222, 'zhanguo/s_zhanguo_a.geojson'],
  ['qin', '秦', -221, -202, 'qin/s_qin.geojson'],
  ['xihan', '西汉', -202, 24, 'xihan/s_xihan_a.geojson'],
  ['donghan', '东汉', 25, 220, 'donghan/s_donghan.geojson'],
  ['sanguo', '三国', 220, 280, 'sanguo/s_sanguo.geojson'],
  ['xijin', '西晋', 280, 316, 'xijin/s_xijin.geojson'],
  ['dongjin', '东晋', 317, 420, 'dongjin/s_dongjin_317.geojson'],
  ['nanbei', '南北朝', 420, 581, 'nanbei/s_nanbei_0.geojson'],
  ['sui', '隋', 581, 618, 'sui/s_sui.geojson'],
  ['tang', '唐', 618, 907, 'tang/s_tang_0.geojson'],
  ['wudai', '五代十国', 907, 960, 'wudai/s_wudai_955.geojson'],
  ['beisong', '北宋', 960, 1127, 'beisong/s_beisong_a.geojson'],
  ['nansong', '南宋', 1127, 1279, 'nansong/s_nansong_1127.geojson'],
  ['yuan', '元', 1279, 1367, 'yuan/s_yuan.geojson'],
  ['ming', '明', 1368, 1644, 'ming/s_ming_0a.geojson'],
  ['qing', '清', 1644, 1912, 'qing/s_qing_1652.geojson'],
  ['roc', '民国', 1912, 1949, 'roc/s_roc.geojson'],
  ['prc', '当代', 1949, 9999, 'prc/s_prc.geojson'],
];
const AT_PERIOD_LABEL = {};
const AT_PERIOD_FILE = {};
AT_PERIOD.forEach((r) => { AT_PERIOD_LABEL[r[0]] = r[1]; AT_PERIOD_FILE[r[0]] = r[4]; });
const AT_COLOR = { figure: '#8b5a2b', event: '#b03a2c', battle: '#6a3d9a' };

const ready = ref(false);
const errorMsg = ref('');
const atlas = shallowRef(null);
const places = ref([]);
const idx = shallowRef({ fig: new Map(), ev: new Map(), bt: new Map(), pl: new Map(), ln: new Map(), ch: new Map() });
const labels = ref({ role: {}, kind: {}, rel: {} });
const stack = ref([]);

const t = ref(-1000);
const base = shallowRef(null);
const basePeriod = ref(null);
const visibleCount = ref(0);
const tip = ref({ show: false, left: 0, top: 0, html: '' });
const canvasEl = ref(null);
const placeQuery = ref('');

let pts = [];

function atPeriod(v) {
  if (v == null) return 'xihan';
  for (const r of AT_PERIOD) if (v <= r[3]) return r[0];
  return 'prc';
}
function atInSpan(v, a, b) {
  if (v == null) return false;
  const lo = a == null ? -99999 : a;
  const hi = b == null ? 99999 : b;
  return v >= lo && v <= hi;
}
function atProj(W, H, lon, lat) {
  const v = ATLAS_VIEW;
  return [(lon - v.lon0) / (v.lon1 - v.lon0) * W, (v.lat1 - lat) / (v.lat1 - v.lat0) * H];
}

const periodKey = computed(() => atPeriod(t.value));
const periodLabel = computed(() => AT_PERIOD_LABEL[periodKey.value]);
const S = computed(() => (atlas.value && atlas.value.stats)
  || { figures: 0, events: 0, battles: 0, figuresLocated: 0, eventsLocated: 0, battlesLocated: 0 });

const filteredPlaces = computed(() => {
  const k = placeQuery.value.trim();
  return places.value.filter((x) => !k || (x.key || '').indexOf(k) >= 0 || (x.modern || '').indexOf(k) >= 0);
});

async function loadBase(period) {
  if (basePeriod.value === period && base.value) return;
  try {
    const r = await fetch('./data/geo/' + AT_PERIOD_FILE[period]);
    if (r.ok) { base.value = await r.json(); basePeriod.value = period; }
  } catch (e) { /* 底图缺失时仅绘点位 */ }
}

function drawBase(ctx, W, H, gj) {
  if (!gj) return;
  (gj.features || []).forEach((f) => {
    const g = f.geometry;
    if (!g) return;
    const role = (f.properties || {}).role;
    const polys = g.type === 'Polygon' ? [g.coordinates] : (g.type === 'MultiPolygon' ? g.coordinates : []);
    polys.forEach((rings) => {
      ctx.beginPath();
      rings.forEach((ring) => {
        ring.forEach((c, i) => {
          const pt = atProj(W, H, c[0], c[1]);
          if (i) ctx.lineTo(pt[0], pt[1]); else ctx.moveTo(pt[0], pt[1]);
        });
        ctx.closePath();
      });
      ctx.fillStyle = role === 'main' ? 'rgba(176,58,44,.15)' : 'rgba(188,172,140,.20)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(122,90,50,.38)';
      ctx.lineWidth = 0.6;
      ctx.stroke();
    });
  });
}

function collect(v) {
  const out = [];
  const A = atlas.value;
  if (!A) return out;
  (A.figures || []).forEach((f) => {
    if (atInSpan(v, f.tFrom, f.tTo) && f.lon != null) {
      out.push({ k: 'figure', id: f.id, name: f.name, lon: f.lon, lat: f.lat, sub: f.era + ' · ' + (f.nativePlace || '籍贯未详') });
    }
  });
  (A.events || []).forEach((e) => {
    if (atInSpan(v, e.tFrom, e.tTo) && e.lon != null) {
      out.push({ k: 'event', id: e.id, name: e.name, lon: e.lon, lat: e.lat, sub: e.year + ' · ' + (e.placeNames || '') });
    }
  });
  (A.battles || []).forEach((b) => {
    if (b.yearNum != null && Math.abs(b.yearNum - v) <= 30 && b.lon != null) {
      out.push({ k: 'battle', id: b.id, name: b.name, lon: b.lon, lat: b.lat, sub: b.year + ' · ' + (b.result || '') });
    }
  });
  return out;
}

function draw() {
  const cv = canvasEl.value;
  if (!cv) return;
  const W = cv.width;
  const H = cv.height;
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#fbf6ea';
  ctx.fillRect(0, 0, W, H);
  drawBase(ctx, W, H, base.value);
  ctx.strokeStyle = 'rgba(120,90,50,.12)';
  ctx.lineWidth = 0.5;
  for (let lon = 100; lon <= 130; lon += 5) {
    const x = atProj(W, H, lon, 0)[0];
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let lat = 20; lat <= 45; lat += 5) {
    const y = atProj(W, H, 0, lat)[1];
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  const list = collect(t.value);
  pts = [];
  list.forEach((p) => {
    const xy = atProj(W, H, p.lon, p.lat);
    pts.push({ x: xy[0], y: xy[1], p });
    ctx.beginPath();
    ctx.arc(xy[0], xy[1], p.k === 'battle' ? 4.6 : 3.4, 0, Math.PI * 2);
    ctx.fillStyle = AT_COLOR[p.k];
    ctx.globalAlpha = 0.82;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(255,255,255,.72)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  });
  visibleCount.value = list.length;
}

function hit(ev) {
  const cv = canvasEl.value;
  if (!cv) return null;
  const r = cv.getBoundingClientRect();
  const x = (ev.clientX - r.left) * cv.width / r.width;
  const y = (ev.clientY - r.top) * cv.height / r.height;
  let best = null;
  let bd = 1e9;
  pts.forEach((o) => {
    const d = (o.x - x) ** 2 + (o.y - y) ** 2;
    if (d < bd) { bd = d; best = o; }
  });
  return (best && bd < 90) ? best : null;
}

function onMove(ev) {
  const cv = canvasEl.value;
  if (!cv) return;
  const h = hit(ev);
  if (h) {
    const r = cv.getBoundingClientRect();
    tip.value = { show: true, left: ev.clientX - r.left + 12, top: ev.clientY - r.top + 12, html: '<b>' + h.p.name + '</b><br>' + h.p.sub };
    cv.style.cursor = 'pointer';
  } else {
    tip.value = { show: false, left: tip.value.left, top: tip.value.top, html: tip.value.html };
    cv.style.cursor = 'default';
  }
}
function onLeave() { tip.value = { show: false, left: tip.value.left, top: tip.value.top, html: tip.value.html }; }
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

watch(t, async () => {
  if (!ready.value) return;
  draw();
  await loadBase(periodKey.value);
  draw();
});

onMounted(async () => {
  try {
    const [core, a] = await Promise.all([loadCore(), loadAtlas()]);
    atlas.value = a.atlas;
    places.value = a.places;
    idx.value = buildIdx(core);
    labels.value = {
      role: termLabels(core.schema, 'roleCategory'),
      kind: termLabels(core.schema, 'eventKind'),
      rel: termLabels(core.schema, 'relationType'),
    };
    await loadBase(periodKey.value);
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
      <p class="sj-note">以时间轴（前 2900 — 公元 25）与地理坐标两轴定位站内实体；底图取历朝政区面，随时代自动切换。点位可悬停查看、点击开实体档案。</p>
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
        <div class="at-mapwrap">
          <canvas ref="canvasEl" width="1180" height="560" @mousemove="onMove" @mouseleave="onLeave" @click="onClick"></canvas>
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
  <AppFooter extra="政权疆域底图引自「江山时序 Jiangshan Atlas」（GPL-3.0，https://github.com/DeanChensj/jiangshan-map），仅保留可再分发之 polity 层。" />
  <ArchiveOverlay :stack="stack" :idx="idx" :labels="labels" @close="close" @back="back" @jump="(j) => open(j.kind, j.id)" />
</template>
