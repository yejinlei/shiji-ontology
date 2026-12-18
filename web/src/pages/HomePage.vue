<script setup>
import { ref, computed, onMounted } from 'vue';
import TopNav from '../components/TopNav.vue';
import AppFooter from '../components/AppFooter.vue';
import { loadCore } from '../lib/data.js';
import { BODY_LABEL, BODY_ORDER, BODY_COLOR } from '../lib/labels.js';

const ready = ref(false);
const errorMsg = ref('');
const catalog = ref(null);
const ontology = ref(null);
const figures = ref([]);
const eventBook = ref({ events: [], battles: [], places: [], lineages: [], crossBookMap: [] });

/* 首页版本卡只列「底本 / 底本来源 / 参校本 / 注疏参考 / 今注参考」五类，口径与老页一致 */
const ED_ROLES = ['底本', '底本来源', '参校本', '注疏参考', '今注参考'];

const edList = computed(() => ((catalog.value && catalog.value.editions) || [])
  .filter((e) => ED_ROLES.indexOf(e.role) >= 0));

const bodyCards = computed(() => BODY_ORDER
  .map((b) => ((catalog.value && catalog.value.bodies) || []).find((x) => x.id === b))
  .filter(Boolean));

const bodyStats = computed(() => {
  if (!catalog.value) return [];
  const stats = catalog.value.stats;
  return BODY_ORDER.map((b) => {
    const n = (stats.byBody || {})[b] || 0;
    return { label: BODY_LABEL[b], color: BODY_COLOR[b], n, pct: Math.round((n / stats.totalChapters) * 100) };
  });
});

const navCards = computed(() => [
  {
    href: 'chapters.html',
    title: '篇目 · 五体',
    desc: '按本纪 / 表 / 书 / 世家 / 列传分类浏览一百三十篇，含卷次、提要、主要人物。',
  },
  {
    href: 'entities.html',
    title: '实体 · 索引',
    desc: `${figures.value.length} 位人物、${eventBook.value.events.length} 起事件、${eventBook.value.battles.length} 场战役，兼及地理、世系与跨史书对照；附力导向关系图谱。`,
  },
  {
    href: 'atlas.html',
    title: '时空地图',
    desc: 'Albers 等积投影的历朝政区底图，按年切换政权疆域与一级政区，叠加自然水系、长城运河与历代聚落；人物、事件、战役落到现代经纬度。',
  },
  {
    href: 'map.html',
    title: '历朝舆图',
    desc: '可缩放平移的交互地图，按年叠加历朝疆域、聚落与站内实体落点，可选叠加在线底图；点任意落点即开档案。',
  },
  {
    href: 'corpus.html',
    title: '版本阅读',
    desc: '一百三十篇逐篇阅读，顶部分层开关条四层：正文四态·繁简白话对照、三家注按家切换、序例七篇入口、影印与考订资料索引。',
  },
  {
    href: 'ontology.html',
    title: '本体架构',
    desc: '6 轴 × 7 层正交本体：版本注疏、篇章体例、人物谱系、时代典制、时间、地理六轴与七层抽象阶梯。',
  },
  {
    href: 'themes.html',
    title: '主题研究',
    desc: '天人之际、通古今之变等八个思想史议题，据本文与三家注立说；附人物群像、十七役编年与世系结构。',
  },
  {
    href: 'series.html',
    title: '系列串联',
    desc: '二十四史统一命名空间与跨史统一键；本书实体已落锚点，四史同指即自动挂接成图。',
  },
]);

onMounted(async () => {
  try {
    const core = await loadCore();
    catalog.value = core.catalog;
    ontology.value = core.schema;
    figures.value = core.figures;
    eventBook.value = core.events;
    ready.value = true;
  } catch (e) {
    errorMsg.value = String((e && e.message) || e);
  }
});
</script>

<template>
  <TopNav active="home" />
  <main class="main-container">
    <p v-if="!ready && !errorMsg" class="sj-note">数据载入中……</p>
    <p v-else-if="errorMsg" class="sj-note">数据载入失败：{{ errorMsg }}</p>
    <template v-else>
      <section class="sj-hero">
        <h1 class="sj-hero-title">《史记》深度本体论</h1>
        <p class="sj-hero-sub">Records of the Grand Historian · Deep Ontology</p>
        <p class="sj-hero-desc">{{ ontology.meta.scope }}</p>
        <div class="sj-hero-meta">
          <span class="sj-meta-item"><b>4</b> 轴 × <b>7</b> 层正交本体</span>
          <span class="sj-meta-item"><b>{{ catalog.stats.totalChapters }}</b> 篇 · <b>{{ catalog.stats.totalVolumes }}</b> 卷</span>
          <span class="sj-meta-item"><b>{{ figures.length }}</b> 位人物 · <b>{{ eventBook.events.length }}</b> 事件</span>
          <span class="sj-meta-item">三家注 · <b>{{ catalog.stats.editions }}</b> 种版本</span>
          <span class="sj-meta-item">系列：{{ ontology.series.title }}</span>
        </div>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">五体结构</h2>
        <p class="sj-note">《史记》立纪传体之规模，以本纪、表、书、世家、列传五体统摄全书一百三十篇。</p>
        <div class="sj-body-grid">
          <div v-for="b in bodyCards" :key="b.id" class="sj-body-card" :style="{ borderTopColor: BODY_COLOR[b.id] }">
            <div class="sj-body-name">{{ BODY_LABEL[b.id] }} <span class="sj-body-count">{{ b.count }} 篇</span></div>
            <div class="sj-body-range">{{ b.volumeRange }}</div>
            <div class="sj-body-desc">{{ b.desc }}</div>
          </div>
        </div>
        <div class="sj-stats">
          <div v-for="s in bodyStats" :key="s.label" class="stat-row">
            <span class="stat-label">{{ s.label }}</span>
            <span class="stat-track"><span class="stat-bar" :style="{ width: s.pct + '%', background: s.color }"></span></span>
            <span class="stat-value">{{ s.n }} 篇</span>
          </div>
        </div>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">版本体系</h2>
        <p class="sj-note">以中华书局点校本《史记》修订本（2014）为底本，广校宋刻至清刻诸本及日本古钞、敦煌写本；三家注合刊。</p>
        <div class="card-grid">
          <div v-for="e in edList" :key="e.id" class="card">
            <h3>{{ e.name }}<span v-if="e.role === '底本'" class="sj-tag sj-tag-base">底本</span></h3>
            <p>{{ e.publisher || e.author || '' }}{{ e.year ? ' · ' + e.year : '' }}</p>
            <p>{{ e.note || '' }}</p>
            <p v-if="e.features" class="sj-feat">
              <span v-for="f in e.features" :key="f" class="sj-chip">{{ f }}</span>
            </p>
          </div>
        </div>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">本站结构</h2>
        <div class="card-grid">
          <a v-for="c in navCards" :key="c.href" class="card sj-navcard" :href="c.href">
            <h3>{{ c.title }}</h3>
            <p>{{ c.desc }}</p>
          </a>
        </div>
      </section>
    </template>
  </main>
  <AppFooter />
</template>
