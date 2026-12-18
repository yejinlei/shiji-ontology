<script setup>
import { ref, computed, onMounted } from 'vue';
import TopNav from '../components/TopNav.vue';
import AppFooter from '../components/AppFooter.vue';
import { loadCore } from '../lib/data.js';
import { BODY_LABEL, BODY_ORDER, BODY_COLOR } from '../lib/labels.js';

const ready = ref(false);
const errorMsg = ref('');
const catalog = ref(null);
const filter = ref('all');

const stats = computed(() => (catalog.value ? catalog.value.stats : { byBody: {}, totalChapters: 0 }));

const tabs = computed(() => [{ k: 'all', t: '全部 ' + stats.value.totalChapters }]
  .concat(BODY_ORDER.map((b) => ({ k: b, t: BODY_LABEL[b] + ' ' + (stats.value.byBody[b] || 0) }))));

const list = computed(() => {
  const chapters = (catalog.value && catalog.value.chapters) || [];
  return chapters.filter((c) => filter.value === 'all' || c.body === filter.value);
});

onMounted(async () => {
  try {
    const core = await loadCore();
    catalog.value = core.catalog;
    ready.value = true;
  } catch (e) {
    errorMsg.value = String((e && e.message) || e);
  }
});
</script>

<template>
  <TopNav active="chapters" />
  <main class="main-container">
    <section class="sj-block">
      <h2 class="ink-title">篇目 · 五体</h2>
      <p v-if="!ready && !errorMsg" class="sj-note">数据载入中……</p>
      <p v-else-if="errorMsg" class="sj-note">数据载入失败：{{ errorMsg }}</p>
      <template v-else>
        <p class="sj-note">
          共 {{ stats.totalChapters }} 篇 · 当前显示 <b>{{ list.length }}</b> 篇 ·
          <a href="corpus.html" style="color:#8b0000;text-decoration:underline">前往语料库逐篇对读全文 →</a>
        </p>
        <div class="subtabs" id="sj-tabs">
          <div
            v-for="t in tabs"
            :key="t.k"
            class="subtab"
            :class="{ active: filter === t.k }"
            @click="filter = t.k"
          >{{ t.t }}</div>
        </div>
        <div class="ov-list">
          <div v-for="c in list" :key="c.id" class="ov-card ov-chapter">
            <div class="ov-head">
              <span class="ov-no">卷{{ c.volume }}</span>
              <span class="ov-kind" :style="{ color: BODY_COLOR[c.body], borderColor: BODY_COLOR[c.body] }">{{ BODY_LABEL[c.body] }}</span>
              <span class="ov-title">{{ c.title }}</span>
              <span class="sj-scope">{{ c.scope || '' }}</span>
            </div>
            <div class="ov-brief">{{ c.brief }}</div>
            <div v-if="c.figures && c.figures.length" class="ov-chips">
              <span class="ov-capt">主要人物</span>
              <span v-for="f in c.figures" :key="f" class="ov-chip">{{ f }}</span>
            </div>
            <div class="ov-foot"><a class="ov-read" :href="'corpus.html#ed=baiwen&c=' + c.id + '&s=t'">对读正文 →</a></div>
          </div>
        </div>
      </template>
    </section>
  </main>
  <AppFooter />
</template>
