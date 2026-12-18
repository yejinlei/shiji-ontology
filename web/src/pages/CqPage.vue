<script setup>
/* 能力问题作答台（原 cq.html）：八条能力问题逐条作答，
 * 可答者由站内数据实时计算，未备者如实标缺。 */
import { ref, reactive, shallowRef, onMounted } from 'vue';
import TopNav from '../components/TopNav.vue';
import AppFooter from '../components/AppFooter.vue';
import CqCard from '../components/CqCard.vue';
import ArchiveOverlay from '../components/ArchiveOverlay.vue';
import { loadCore, buildIdx } from '../lib/data.js';
import { termLabels } from '../lib/labels.js';
import { CQ_STATUS } from '../lib/cq.js';

const ready = ref(false);
const errorMsg = ref('');
const cq = ref(null);
const stack = ref([]);

const ctx = reactive({
  cq: null,
  chapters: [],
  bodies: [],
  figures: [],
  idx: { fig: new Map(), ev: new Map(), bt: new Map(), pl: new Map(), ln: new Map(), ch: new Map() },
  labels: { role: {}, kind: {}, rel: {} },
});

function open(kind, id) { stack.value = stack.value.concat([{ kind, id }]); }
function back() { stack.value = stack.value.slice(0, -1); }
function closeOverlay() { stack.value = []; }

function statusOf(q) { return CQ_STATUS[q.status] || CQ_STATUS.gap; }

onMounted(async () => {
  try {
    const core = await loadCore();
    const cqRes = await fetch('./data/json/cq.json');
    if (!cqRes.ok) throw new Error('能力问题数据缺失：cq.json');
    const cqData = await cqRes.json();
    cq.value = cqData;
    ctx.cq = cqData;
    ctx.chapters = core.catalog.chapters || [];
    ctx.bodies = core.catalog.bodies || [];
    ctx.figures = core.figures;
    ctx.idx = buildIdx(core);
    ctx.labels = {
      role: termLabels(core.schema, 'roleCategory'),
      kind: termLabels(core.schema, 'eventKind'),
      rel: termLabels(core.schema, 'relationType'),
    };
    ready.value = true;
  } catch (e) {
    errorMsg.value = String((e && e.message) || e);
  }
});
</script>

<template>
  <TopNav active="cq" />
  <main class="main-container">
    <section class="sj-block cq-hero">
      <h2 class="ink-title">{{ cq ? cq.meta.title : '能力问题 · 作答台' }}</h2>
      <p v-if="!ready && !errorMsg" class="sj-note">数据载入中……</p>
      <p v-else-if="errorMsg" class="sj-note">数据载入失败：{{ errorMsg }}</p>
      <template v-else>
        <p class="sj-note">{{ cq.meta.subtitle }}</p>
        <div class="sj-stats">
          <div class="stat-pill"><b>{{ cq.meta.counts.total }}</b><span>能力问题</span></div>
          <div class="stat-pill"><b>{{ cq.meta.counts.answerable }}</b><span>站内可答</span></div>
          <div class="stat-pill"><b>{{ cq.meta.counts.partial }}</b><span>部分可答</span></div>
          <div class="stat-pill"><b>{{ cq.meta.counts.gap }}</b><span>数据待补</span></div>
        </div>
        <nav class="cq-nav">
          <a v-for="q in cq.questions" :key="q.id" class="cq-anchor" :class="statusOf(q).cls" :href="'#' + q.id"><span class="cq-anchor-no">{{ q.id }}</span>{{ q.short || '' }}</a>
        </nav>
      </template>
    </section>

    <section v-if="ready" class="sj-block">
      <div class="cq-list">
        <CqCard v-for="q in cq.questions" :key="q.id" :q="q" :ctx="ctx" @open="(o) => open(o.kind, o.id)" />
      </div>
    </section>

    <section v-if="ready" class="sj-block">
      <h2 class="ink-title">口径与方法</h2>
      <ul class="cq-method"><li v-for="(x, i) in cq.meta.method" :key="i">{{ x }}</li></ul>
      <p class="sj-dim">{{ cq.meta.sourceNote }}</p>
    </section>
  </main>
  <AppFooter />
  <ArchiveOverlay :stack="stack" :idx="ctx.idx" :labels="ctx.labels" @close="closeOverlay" @back="back" @jump="(j) => open(j.kind, j.id)" />
</template>
