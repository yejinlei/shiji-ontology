<script setup>
import { ref, computed, onMounted } from 'vue';
import TopNav from '../components/TopNav.vue';
import AppFooter from '../components/AppFooter.vue';
import { loadCore } from '../lib/data.js';

const ready = ref(false);
const errorMsg = ref('');
const o = ref(null);

const CLASS_LABEL = {
  Figure: '人物 Figure',
  Event: '事件 Event',
  Battle: '战役 Battle',
  Place: '地理 Place',
  Lineage: '世系 Lineage',
};

const objectProps = computed(() => (o.value ? o.value.properties.filter((p) => p.type === 'object') : []));

const specSections = computed(() => {
  const spec = o.value && o.value.instanceSpec;
  const fields = (spec && spec.fields) || {};
  return Object.keys(fields).map((cls) => ({
    cls,
    label: CLASS_LABEL[cls] || cls,
    rows: fields[cls],
  }));
});

onMounted(async () => {
  try {
    const core = await loadCore();
    o.value = core.schema;
    ready.value = true;
  } catch (e) {
    errorMsg.value = String((e && e.message) || e);
  }
});
</script>

<template>
  <TopNav active="ontology" />
  <main class="main-container">
    <p v-if="!ready && !errorMsg" class="sj-note">数据载入中……</p>
    <p v-else-if="errorMsg" class="sj-note">数据载入失败：{{ errorMsg }}</p>
    <template v-else>
      <section class="sj-block">
        <h2 class="ink-title">本体架构 · {{ o.meta.architecture }}</h2>
        <p class="sj-note">{{ o.meta.formalism }}</p>
        <div class="card-grid">
          <div v-for="a in o.axes" :key="a.id" class="card sj-axis-card">
            <h3><span class="sj-axis-id">{{ a.id }}</span> {{ a.label }}</h3>
            <p class="sj-axis-en">{{ a.en }}</p>
            <p>{{ a.desc }}</p>
            <p class="sj-feat"><span v-for="c in a.classes" :key="c" class="sj-chip">{{ c }}</span></p>
          </div>
        </div>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">七层抽象阶梯</h2>
        <table class="sj-table">
          <thead><tr><th>层</th><th>名称</th><th>说明</th></tr></thead>
          <tbody>
            <tr v-for="l in o.layers" :key="l.id">
              <td class="sj-layer-id">{{ l.id }}</td>
              <td><b>{{ l.label }}</b><br><span class="sj-dim">{{ l.en }}</span></td>
              <td>{{ l.desc }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">类（Classes）</h2>
        <table class="sj-table">
          <thead><tr><th>类</th><th>坐标</th><th>定义</th></tr></thead>
          <tbody>
            <tr v-for="c in o.classes" :key="c.id">
              <td><b>{{ c.label }}</b><br><span class="sj-dim">{{ c.id }}</span></td>
              <td><span class="sj-axis-id">{{ c.axis }}</span> / <span class="sj-layer-id">{{ c.layer }}</span></td>
              <td>{{ c.def }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">对象属性（Object Properties）</h2>
        <table class="sj-table">
          <thead><tr><th>属性</th><th>定义域 → 值域</th><th>说明</th></tr></thead>
          <tbody>
            <tr v-for="p in objectProps" :key="p.id">
              <td><b>{{ p.label }}</b><br><span class="sj-dim">{{ p.id }}</span></td>
              <td>{{ p.domain }} → {{ p.range }}</td>
              <td>{{ p.def || '' }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section v-if="specSections.length" class="sj-block">
        <h2 class="ink-title">实例字段规范（Instance Spec）</h2>
        <p v-if="o.instanceSpec.note" class="sj-note">{{ o.instanceSpec.note }}</p>
        <p v-if="o.instanceSpec.idScheme" class="sj-note">
          <b>ID 规则：</b>{{ o.instanceSpec.idScheme.pattern }}　例：{{ o.instanceSpec.idScheme.example }}
        </p>
        <p v-if="o.instanceSpec.globalKey" class="sj-note">
          <b>跨史键：</b>{{ o.instanceSpec.globalKey.pattern }}　例：{{ o.instanceSpec.globalKey.example }}
        </p>
        <div class="sj-spec-sections">
          <template v-for="sec in specSections" :key="sec.cls">
            <h3 class="sj-spec-class">{{ sec.label }}<span class="sj-dim"> · {{ sec.rows.length }} 字段</span></h3>
            <table class="sj-table">
              <thead><tr><th>字段</th><th>类型</th><th>必选</th><th>说明</th></tr></thead>
              <tbody>
                <tr v-for="r in sec.rows" :key="r.k">
                  <td><code class="sj-code">{{ r.k }}</code></td>
                  <td><span class="sj-type">{{ r.t || '' }}</span></td>
                  <td><span v-if="r.req" class="sj-req">必填</span><span v-else class="sj-dim">选填</span></td>
                  <td>{{ r.def || '' }}</td>
                </tr>
              </tbody>
            </table>
          </template>
        </div>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">能力问题（Competency Questions）</h2>
        <p class="sj-note">
          下列八问即本体的验收标准，逐条作答见 <a class="cq-link" href="cq.html">能力问题 · 作答台</a>：可答者由站内数据实时计算，数据未备者如实标缺并列出所缺之类与属性。
        </p>
        <table class="sj-table">
          <thead><tr><th>编号</th><th>问题</th><th>回答路径</th></tr></thead>
          <tbody>
            <tr v-for="q in o.competencyQuestions" :key="q.id">
              <td class="sj-layer-id">{{ q.id }}</td>
              <td>{{ q.q }}</td>
              <td><span class="sj-dim">{{ q.by }}</span></td>
            </tr>
          </tbody>
        </table>
      </section>
    </template>
  </main>
  <AppFooter />
</template>
