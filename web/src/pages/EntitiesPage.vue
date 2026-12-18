<script setup>
import { ref, shallowRef, computed, onMounted } from 'vue';
import TopNav from '../components/TopNav.vue';
import AppFooter from '../components/AppFooter.vue';
import NamePanel from '../components/NamePanel.vue';
import EntityCard from '../components/EntityCard.vue';
import RelationGraph from '../components/RelationGraph.vue';
import ArchiveOverlay from '../components/ArchiveOverlay.vue';
import { loadCore, loadAtlas, buildIdx } from '../lib/data.js';
import { ENT_TABS, termLabels, BOOK_LABEL } from '../lib/labels.js';

const ready = ref(false);
const errorMsg = ref('');
const figures = ref([]);
const eventBook = ref({ events: [], battles: [], places: [], lineages: [], crossBookMap: [] });
const names = ref(null);
const idx = shallowRef({ fig: new Map(), ev: new Map(), bt: new Map(), pl: new Map(), ln: new Map(), ch: new Map() });
const labels = ref({ role: {}, kind: {}, rel: {} });

const entTab = ref('figure');
const figQuery = ref('');
const stack = ref([]);

const counts = computed(() => ({
  figure: figures.value.length,
  event: eventBook.value.events.length,
  battle: eventBook.value.battles.length,
  place: eventBook.value.places.length,
  lineage: eventBook.value.lineages.length,
  graph: figures.value.length,
  crossbook: eventBook.value.crossBookMap.length,
}));

const figList = computed(() => {
  const q = figQuery.value.trim();
  return figures.value.filter((f) => !q
    || f.name.indexOf(q) >= 0
    || (f.alias || []).some((a) => a.indexOf(q) >= 0)
    || (f.style || '').indexOf(q) >= 0);
});

function open(kind, id) { stack.value = stack.value.concat([{ kind, id }]); }
function back() { stack.value = stack.value.slice(0, -1); }
function close() { stack.value = []; }

onMounted(async () => {
  try {
    const core = await loadCore();
    figures.value = core.figures;
    eventBook.value = core.events;
    idx.value = buildIdx(core);
    labels.value = {
      role: termLabels(core.schema, 'roleCategory'),
      kind: termLabels(core.schema, 'eventKind'),
      rel: termLabels(core.schema, 'relationType'),
    };
    try {
      const a = await loadAtlas();
      names.value = a.names;
    } catch (e) { /* 称谓清洗面板缺失时静默降级 */ }
    ready.value = true;
  } catch (e) {
    errorMsg.value = String((e && e.message) || e);
  }
});
</script>

<template>
  <TopNav active="entities" />
  <main class="main-container">
    <section class="sj-block">
      <h2 class="ink-title">实体 · 索引</h2>
      <p v-if="!ready && !errorMsg" class="sj-note">数据载入中……</p>
      <p v-else-if="errorMsg" class="sj-note">数据载入失败：{{ errorMsg }}</p>
      <template v-else>
        <p class="sj-note">以 {{ figures.length }} 位人物、{{ eventBook.events.length }} 起事件、{{ eventBook.battles.length }} 场战役、{{ eventBook.places.length }} 处地理、{{ eventBook.lineages.length }} 条世系为实例，逐一挂接篇目。</p>
        <div class="subtabs" id="sj-ent-tabs">
          <div v-for="[k, t] in ENT_TABS" :key="k" class="subtab" :class="{ active: entTab === k }" @click="entTab = k">{{ t }} {{ counts[k] }}</div>
        </div>

        <template v-if="entTab === 'figure'">
          <div class="sj-ef-bar">
            <input class="sj-input" v-model="figQuery" placeholder="搜人物名 / 字 / 别名，如：项羽、孔丘">
            <span class="sj-count">共 {{ figList.length }} / {{ figures.length }} 位</span>
          </div>
          <NamePanel :names="names" />
          <div class="sj-grid">
            <EntityCard v-for="f in figList" :key="f.id" kind="figure" :item="f" :idx="idx" :labels="labels" @open="open('figure', f.id)" />
          </div>
        </template>

        <template v-else-if="entTab === 'graph'">
          <RelationGraph :figures="figures" :labels="labels" @open="(id) => open('figure', id)" />
        </template>

        <template v-else-if="entTab === 'event'">
          <div class="sj-ef-bar"><span class="sj-count">共 {{ eventBook.events.length }} 起 · 依纪年先后排列</span></div>
          <div class="sj-grid">
            <EntityCard v-for="e in eventBook.events" :key="e.id" kind="event" :item="e" :idx="idx" :labels="labels" @open="open('event', e.id)" />
          </div>
        </template>

        <template v-else-if="entTab === 'battle'">
          <div class="sj-ef-bar"><span class="sj-count">共 {{ eventBook.battles.length }} 场</span></div>
          <div class="sj-grid">
            <EntityCard v-for="b in eventBook.battles" :key="b.id" kind="battle" :item="b" :idx="idx" :labels="labels" />
          </div>
        </template>

        <template v-else-if="entTab === 'place'">
          <div class="sj-ef-bar"><span class="sj-count">共 {{ eventBook.places.length }} 处</span></div>
          <div class="sj-grid">
            <EntityCard v-for="g in eventBook.places" :key="g.id" kind="place" :item="g" :idx="idx" :labels="labels" />
          </div>
        </template>

        <template v-else-if="entTab === 'lineage'">
          <div class="sj-ef-bar"><span class="sj-count">共 {{ eventBook.lineages.length }} 系</span></div>
          <div class="sj-grid">
            <EntityCard v-for="l in eventBook.lineages" :key="l.id" kind="lineage" :item="l" :idx="idx" :labels="labels" @jump="(j) => open(j.kind, j.id)" />
          </div>
        </template>

        <template v-else>
          <div class="sj-ef-bar"><span class="sj-count">以《史记》篇目为纲，列出其在《汉书》等书中的对应篇目</span></div>
          <table class="sj-table">
            <thead><tr><th>《史记》篇目</th><th>他书对应</th><th>说明</th></tr></thead>
            <tbody>
              <tr v-for="(m, i) in eventBook.crossBookMap" :key="i">
                <td><b>{{ m.sjTitle }}</b><br><span class="sj-dim">{{ m.sjChapter }}</span></td>
                <td>
                  <span v-for="c in (m.counterparts || [])" :key="c.title" class="sj-chip">{{ BOOK_LABEL[c.bookCode] || c.bookCode }}·{{ c.title }}</span>
                  <span v-if="!(m.counterparts || []).length" class="sj-dim">他书无对应篇目</span>
                </td>
                <td>{{ m.note || '' }}</td>
              </tr>
            </tbody>
          </table>
        </template>
      </template>
    </section>
  </main>
  <AppFooter />
  <ArchiveOverlay
    :stack="stack"
    :idx="idx"
    :labels="labels"
    @close="close"
    @back="back"
    @jump="(j) => open(j.kind, j.id)"
  />
</template>
