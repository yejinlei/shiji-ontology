/* ============================================================
 * 《史记》深度本体论 · 前端渲染（app.js v0.1）
 * 三页：home（导论·总览）/ chapters（篇目·五体）/ ontology（本体架构）
 * 数据来自 SHIJI_DATA 与 SHIJI_ONTOLOGY 两个全局对象。
 * ============================================================ */

const SHIJI_APP = (function () {

  const BODY_LABEL = { benji: '本纪', biao: '表', shu: '书', shijia: '世家', liezhuan: '列传' };
  const BODY_ORDER = ['benji', 'biao', 'shu', 'shijia', 'liezhuan'];
  const BODY_COLOR = {
    benji: '#8b0000', biao: '#8b6914', shu: '#0f6b52',
    shijia: '#1d4ed8', liezhuan: '#7c2d12'
  };

  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function volText(ch) { return '卷' + ch.volume; }

  /* ========================= 首页 · 导论 ========================= */
  function renderHome() {
    const d = SHIJI_DATA, o = SHIJI_ONTOLOGY;
    const edCards = d.editions.filter(e => e.role === '底本' || e.role === '底本来源' || e.role === '参校本' || e.role === '注疏参考' || e.role === '今注参考')
      .map(e => `
      <div class="card">
        <h3>${esc(e.name)}${e.role === '底本' ? ' <span class="sj-tag sj-tag-base">底本</span>' : ''}</h3>
        <p>${esc(e.publisher || e.author || '')}${e.year ? ' · ' + e.year : ''}</p>
        <p>${esc(e.note || '')}</p>
        ${e.features ? '<p class="sj-feat">' + e.features.map(f => '<span class="sj-chip">' + esc(f) + '</span>').join('') + '</p>' : ''}
      </div>`).join('');

    const bodyStats = BODY_ORDER.map(b => {
      const n = d.stats.byBody[b], pct = Math.round(n / d.stats.totalChapters * 100);
      return `<div class="stat-row">
        <span class="stat-label">${BODY_LABEL[b]}</span>
        <span class="stat-track"><span class="stat-bar" style="width:${pct}%;background:${BODY_COLOR[b]}"></span></span>
        <span class="stat-value">${n} 篇</span>
      </div>`;
    }).join('');

    el('main-content').innerHTML = `
      <section class="sj-hero">
        <h1 class="sj-hero-title">《史记》深度本体论</h1>
        <p class="sj-hero-sub">Records of the Grand Historian · Deep Ontology</p>
        <p class="sj-hero-desc">${esc(o.meta.scope)}</p>
        <div class="sj-hero-meta">
          <span class="sj-meta-item"><b>4</b> 轴 × <b>7</b> 层正交本体</span>
          <span class="sj-meta-item"><b>${d.stats.totalChapters}</b> 篇 · <b>${d.stats.totalVolumes}</b> 卷</span>
          <span class="sj-meta-item">三家注 · <b>${d.stats.editions}</b> 种版本</span>
          <span class="sj-meta-item">系列：${esc(o.series.title)}</span>
        </div>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">五体结构</h2>
        <p class="sj-note">《史记》立纪传体之规模，以本纪、表、书、世家、列传五体统摄全书一百三十篇。</p>
        <div class="sj-body-grid">
          ${BODY_ORDER.map(b => {
            const body = d.bodies.find(x => x.id === b);
            return `<div class="sj-body-card" style="border-top-color:${BODY_COLOR[b]}">
              <div class="sj-body-name">${BODY_LABEL[b]} <span class="sj-body-count">${body.count} 篇</span></div>
              <div class="sj-body-range">${esc(body.volumeRange)}</div>
              <div class="sj-body-desc">${esc(body.desc)}</div>
            </div>`;
          }).join('')}
        </div>
        <div class="sj-stats">${bodyStats}</div>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">版本体系</h2>
        <p class="sj-note">以中华书局点校本《史记》修订本（2014）为底本，广校宋刻至清刻诸本及日本古钞、敦煌写本；三家注合刊。</p>
        <div class="card-grid">${edCards}</div>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">本站结构</h2>
        <div class="card-grid">
          <a class="card sj-navcard" href="chapters.html">
            <h3>篇目 · 五体</h3>
            <p>按本纪 / 表 / 书 / 世家 / 列传分类浏览一百三十篇，含卷次、提要、主要人物。</p>
          </a>
          <a class="card sj-navcard" href="ontology.html">
            <h3>本体架构</h3>
            <p>4 轴 × 7 层正交本体：版本注疏、篇章体例、人物谱系、时代典制四轴与七层抽象阶梯。</p>
          </a>
        </div>
      </section>`;
  }

  /* ========================= 篇目 · 五体 ========================= */
  let chapterFilter = 'all';

  function renderChapters() {
    const d = SHIJI_DATA;
    const list = d.chapters.filter(c => chapterFilter === 'all' || c.body === chapterFilter);

    const tabs = [['all', '全部 ' + d.stats.totalChapters]]
      .concat(BODY_ORDER.map(b => [b, BODY_LABEL[b] + ' ' + d.stats.byBody[b]]))
      .map(([k, t]) => `<div class="subtab${chapterFilter === k ? ' active' : ''}" data-f="${k}">${t}</div>`).join('');

    const cards = list.map(c => `
      <div class="ov-card">
        <div class="ov-head">
          <span class="ov-no">${volText(c)}</span>
          <span class="ov-kind" style="color:${BODY_COLOR[c.body]};border-color:${BODY_COLOR[c.body]}">${BODY_LABEL[c.body]}</span>
          <span class="ov-title">${esc(c.title)}</span>
          <span class="sj-scope">${esc(c.scope || '')}</span>
        </div>
        <div class="ov-brief">${esc(c.brief)}</div>
        ${c.figures && c.figures.length ? '<div class="ov-chips"><span class="ov-capt">主要人物</span>' +
          c.figures.map(f => '<span class="ov-chip">' + esc(f) + '</span>').join('') + '</div>' : ''}
      </div>`).join('');

    el('main-content').innerHTML = `
      <section class="sj-block">
        <h2 class="ink-title">篇目 · 五体</h2>
        <p class="sj-note">共 ${d.stats.totalChapters} 篇 · 当前显示 <b>${list.length}</b> 篇</p>
        <div class="subtabs" id="sj-tabs">${tabs}</div>
        <div class="ov-list">${cards}</div>
      </section>`;

    el('sj-tabs').addEventListener('click', function (e) {
      const t = e.target.closest('.subtab');
      if (!t) return;
      chapterFilter = t.dataset.f;
      renderChapters();
    });
  }

  /* ========================= 本体架构 ========================= */
  function renderOntology() {
    const o = SHIJI_ONTOLOGY;

    const axisCards = o.axes.map(a => `
      <div class="card sj-axis-card">
        <h3><span class="sj-axis-id">${a.id}</span> ${esc(a.label)}</h3>
        <p class="sj-axis-en">${esc(a.en)}</p>
        <p>${esc(a.desc)}</p>
        <p class="sj-feat">${a.classes.map(c => '<span class="sj-chip">' + esc(c) + '</span>').join('')}</p>
      </div>`).join('');

    const layerRows = o.layers.map(l => `
      <tr>
        <td class="sj-layer-id">${l.id}</td>
        <td><b>${esc(l.label)}</b><br><span class="sj-dim">${esc(l.en)}</span></td>
        <td>${esc(l.desc)}</td>
      </tr>`).join('');

    const classRows = o.classes.map(c => `
      <tr>
        <td><b>${esc(c.label)}</b><br><span class="sj-dim">${esc(c.id)}</span></td>
        <td><span class="sj-axis-id">${c.axis}</span> / <span class="sj-layer-id">${c.layer}</span></td>
        <td>${esc(c.def)}</td>
      </tr>`).join('');

    const propRows = o.properties.filter(p => p.type === 'object').map(p => `
      <tr>
        <td><b>${esc(p.label)}</b><br><span class="sj-dim">${esc(p.id)}</span></td>
        <td>${esc(p.domain)} → ${esc(p.range)}</td>
        <td>${esc(p.def || '')}</td>
      </tr>`).join('');

    const cqRows = o.competencyQuestions.map(q => `
      <tr><td class="sj-layer-id">${q.id}</td><td>${esc(q.q)}</td><td><span class="sj-dim">${esc(q.by)}</span></td></tr>`).join('');

    el('main-content').innerHTML = `
      <section class="sj-block">
        <h2 class="ink-title">本体架构 · ${esc(o.meta.architecture)}</h2>
        <p class="sj-note">${esc(o.meta.formalism)}</p>
        <div class="card-grid">${axisCards}</div>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">七层抽象阶梯</h2>
        <table class="sj-table"><thead><tr><th>层</th><th>名称</th><th>说明</th></tr></thead>
        <tbody>${layerRows}</tbody></table>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">类（Classes）</h2>
        <table class="sj-table"><thead><tr><th>类</th><th>坐标</th><th>定义</th></tr></thead>
        <tbody>${classRows}</tbody></table>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">对象属性（Object Properties）</h2>
        <table class="sj-table"><thead><tr><th>属性</th><th>定义域 → 值域</th><th>说明</th></tr></thead>
        <tbody>${propRows}</tbody></table>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">能力问题（Competency Questions）</h2>
        <table class="sj-table"><thead><tr><th>编号</th><th>问题</th><th>回答路径</th></tr></thead>
        <tbody>${cqRows}</tbody></table>
      </section>`;
  }

  /* ========================= 入口 ========================= */
  function appInit(page) {
    if (page === 'home') renderHome();
    else if (page === 'chapters') renderChapters();
    else if (page === 'ontology') renderOntology();
  }

  return { appInit };
})();
