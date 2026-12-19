<script setup>
defineProps({ active: { type: String, default: '' } });

/* 顶层菜单：按用户要求精简为五项。
 * 原「篇目·五体」「能力问题」「系列串联」并入「主题研究」，
 * 原「实体·索引」并入「本体架构」，故不再单列。 */
const NAV = [
  ['index.html', 'home', '总览'],
  ['corpus.html', 'corpus', '版本阅读'],
  ['map.html', 'geo', '时空舆图'],
  ['ontology.html', 'ontology', '本体架构'],
  ['themes.html', 'themes', '主题研究'],
];

/* 跨子站入口：中国通史本体论（总站）的时空舆图页。
 * 两站同属 yejinlei.github.io 域，主题风格记忆可跨站延续。 */
const TOTAL_URL = 'https://yejinlei.github.io/china-history/map.html';
</script>

<template>
  <nav class="topnav">
    <div class="topnav-inner">
      <a class="topnav-brand" href="index.html">《史记》深度本体论</a>
      <span class="topnav-sub">OWL 2 DL · 六轴七层 · 纪传之祖</span>
      <div class="topnav-links">
        <a v-for="[href, key, label] in NAV" :key="key" :href="href" :class="{ active: key === active }">{{ label }}</a>
        <a class="topnav-out" :href="TOTAL_URL" title="前往中国通史本体论 · 时空舆图">总站舆图 ↗</a>
      </div>
    </div>
  </nav>
</template>
