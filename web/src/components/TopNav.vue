<script setup>
defineProps({ active: { type: String, default: '' } });

const NAV = [
  ['index.html', 'home', '导论·总览'],
  ['chapters.html', 'chapters', '篇目·五体'],
  ['corpus.html', 'corpus', '版本阅读'],
  ['entities.html', 'entities', '实体·索引'],
  ['atlas.html', 'atlas', '时空地图'],
  ['map.html', 'map', '历朝舆图'],
  ['ontology.html', 'ontology', '本体架构'],
  ['cq.html', 'cq', '能力问题'],
  ['themes.html', 'themes', '主题研究'],
  ['series.html', 'series', '系列串联'],
];
</script>

<template>
  <nav class="topnav">
    <div class="topnav-inner">
      <a class="topnav-brand" href="index.html">《史记》深度本体论</a>
      <span class="topnav-sub">OWL 2 DL · 六轴七层 · 纪传之祖</span>
      <div class="topnav-links">
        <a v-for="[href, key, label] in NAV" :key="key" :href="href" :class="{ active: key === active }">{{ label }}</a>
      </div>
    </div>
  </nav>
</template>
