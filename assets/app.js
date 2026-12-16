/* ============================================================
 * 《史记》深度本体论 · 前端渲染（app.js v0.2）
 * 四页：home（导论·总览）/ chapters（篇目·五体）
 *       entities（实体·索引：人物·事件·战役·地理·世系·跨史对照）
 *       ontology（本体架构）
 * 数据来自 SHIJI_DATA、SHIJI_ONTOLOGY、SHIJI_FIGURES_1/2/3、SHIJI_EVENTS。
 * ============================================================ */

const SHIJI_APP = (function () {

  const BODY_LABEL = { benji: '本纪', biao: '表', shu: '书', shijia: '世家', liezhuan: '列传' };
  const BODY_ORDER = ['benji', 'biao', 'shu', 'shijia', 'liezhuan'];
  const BODY_COLOR = {
    benji: '#8b0000', biao: '#8b6914', shu: '#0f6b52',
    shijia: '#1d4ed8', liezhuan: '#7c2d12'
  };
  const BOOK_LABEL = { sj: '史记', hs: '汉书', hhs: '后汉书', sgz: '三国志' };

  /* ---- 词表标签 ---- */
  function termLabels(name) {
    const o = {};
    try {
      (SHIJI_ONTOLOGY.vocabularies[name].terms || []).forEach(t => { o[t.id] = t.label; });
    } catch (e) { /* 词表缺失时退化为 id */ }
    return o;
  }
  const ROLE_LABEL = termLabels('roleCategory');
  const KIND_LABEL = termLabels('eventKind');
  const REL_LABEL = termLabels('relationType');

  /* ---- 实体集合（数据文件缺省时退化为空） ---- */
  const FIG = (typeof SHIJI_FIGURES_1 !== 'undefined' ? SHIJI_FIGURES_1 : [])
    .concat(typeof SHIJI_FIGURES_2 !== 'undefined' ? SHIJI_FIGURES_2 : [])
    .concat(typeof SHIJI_FIGURES_3 !== 'undefined' ? SHIJI_FIGURES_3 : []);
  const EV = (typeof SHIJI_EVENTS !== 'undefined' ? SHIJI_EVENTS
    : { events: [], battles: [], places: [], lineages: [], crossBookMap: [] });

  const IDX = {
    fig: new Map(FIG.map(x => [x.id, x])),
    ev: new Map(EV.events.map(x => [x.id, x])),
    bt: new Map(EV.battles.map(x => [x.id, x])),
    pl: new Map(EV.places.map(x => [x.id, x])),
    ln: new Map(EV.lineages.map(x => [x.id, x])),
    ch: new Map(SHIJI_DATA.chapters.map(x => [x.id, x]))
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
          <span class="sj-meta-item"><b>${FIG.length}</b> 位人物 · <b>${EV.events.length}</b> 事件</span>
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
          <a class="card sj-navcard" href="entities.html">
            <h3>实体 · 索引</h3>
            <p>${FIG.length} 位人物、${EV.events.length} 起事件、${EV.battles.length} 场战役，兼及地理、世系与跨史书对照。</p>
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
      <div class="ov-card ov-chapter" data-ch="${c.id}">
        <div class="ov-head">
          <span class="ov-no">${volText(c)}</span>
          <span class="ov-kind" style="color:${BODY_COLOR[c.body]};border-color:${BODY_COLOR[c.body]}">${BODY_LABEL[c.body]}</span>
          <span class="ov-title">${esc(c.title)}</span>
          <span class="sj-scope">${esc(c.scope || '')}</span>
        </div>
        <div class="ov-brief">${esc(c.brief)}</div>
        ${c.figures && c.figures.length ? '<div class="ov-chips"><span class="ov-capt">主要人物</span>' +
          c.figures.map(f => '<span class="ov-chip">' + esc(f) + '</span>').join('') + '</div>' : ''}
        <div class="ov-foot"><a class="ov-read" href="corpus.html#ed=baiwen&c=${c.id}&s=t">对读正文 →</a></div>
      </div>`).join('');

    el('main-content').innerHTML = `
      <section class="sj-block">
        <h2 class="ink-title">篇目 · 五体</h2>
        <p class="sj-note">共 ${d.stats.totalChapters} 篇 · 当前显示 <b>${list.length}</b> 篇 · <a href="corpus.html" style="color:#8b0000;text-decoration:underline">前往语料库逐篇对读全文 →</a></p>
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

  /* ========================= 实体 · 索引 ========================= */
  const ENT_TABS = [
    ['figure', '人物'], ['event', '事件'], ['battle', '战役'],
    ['place', '地理'], ['lineage', '世系'], ['crossbook', '跨史对照']
  ];
  let entTab = 'figure';
  let figQuery = '';
  let entBound = false;

  function roleTag(role) {
    const label = ROLE_LABEL[role] || role || '其他';
    return `<span class="ec-kind ec-kind-person">${esc(label)}</span>`;
  }

  function figureCard(f) {
    return `<div class="ov-card sj-click" data-fig="${f.id}">
      <div class="ov-head">
        <span class="ov-no">${f.id}</span>
        ${roleTag(f.role)}
        <span class="ov-title">${esc(f.name)}</span>
        <span class="sj-scope">${esc(f.era || '')}</span>
      </div>
      <div class="ov-brief">${esc([f.title, f.style ? '字' + f.style : '', (f.birth || '?') + '—' + (f.death || '?'), f.nativePlace].filter(Boolean).join(' · '))}</div>
      <div class="ov-chips"><span class="ov-capt">出处</span>${(f.chapters || []).map(c => `<span class="ov-chip">${esc(chapterTitle(c.id))}</span>`).join('')}</div>
    </div>`;
  }

  function chapterTitle(id) {
    const c = IDX.ch.get(id);
    return c ? c.title : id;
  }

  function eventCard(e) {
    const ps = (e.persons || []).map(p => IDX.fig.get(p) ? IDX.fig.get(p).name : p);
    return `<div class="ov-card sj-click" data-ev="${e.id}">
      <div class="ov-head">
        <span class="ov-no">${esc(e.year)}</span>
        <span class="ec-kind ec-kind-event">${esc(KIND_LABEL[e.kind] || e.kind)}</span>
        <span class="ov-title">${esc(e.name)}</span>
        <span class="sj-scope">${esc(e.era || '')}</span>
      </div>
      <div class="ov-brief">${esc(e.note || '')}</div>
      <div class="ov-chips"><span class="ov-capt">人物</span>${ps.slice(0, 6).map(n => `<span class="ov-chip">${esc(n)}</span>`).join('')}${ps.length > 6 ? `<span class="ov-capt">等 ${ps.length} 人</span>` : ''}</div>
    </div>`;
  }

  function battleCard(b) {
    const place = IDX.pl.get(b.place);
    const sideText = (b.sides || []).map(s => esc(s.side) + '（' + (s.persons || []).map(p => IDX.fig.get(p) ? IDX.fig.get(p).name : p).join('、') + '）').join(' 对 ');
    return `<div class="ov-card">
      <div class="ov-head">
        <span class="ov-no">${esc(b.year)}</span>
        <span class="ec-kind ec-kind-event">战役</span>
        <span class="ov-title">${esc(b.name)}</span>
        <span class="sj-scope">${esc(place ? place.name : '')}</span>
      </div>
      <div class="ov-brief">${sideText}</div>
      <div class="ov-brief">结果：${esc(b.result)}。${esc(b.note || '')}</div>
      <div class="ov-chips"><span class="ov-capt">出处</span>${(b.chapters || []).map(c => `<span class="ov-chip">${esc(chapterTitle(c))}</span>`).join('')}</div>
    </div>`;
  }

  function placeCard(g) {
    return `<div class="ov-card">
      <div class="ov-head">
        <span class="ov-no">${g.id}</span>
        <span class="ec-kind ec-kind-place">${esc(g.level || '地')}</span>
        <span class="ov-title">${esc(g.name)}</span>
        ${g.capitalOf ? `<span class="sj-scope">${esc(g.capitalOf)} 都</span>` : ''}
      </div>
      <div class="ov-brief">今地：${esc(g.modernName || '待考')}。${esc(g.note || '')}</div>
    </div>`;
  }

  function lineageCard(l) {
    const anc = IDX.fig.get(l.ancestor);
    return `<div class="ov-card">
      <div class="ov-head">
        <span class="ov-no">${l.id}</span>
        <span class="ec-kind ec-kind-person">${esc(l.polity || '世系')}</span>
        <span class="ov-title">${esc(l.name)}</span>
        <span class="sj-scope">始祖 ${esc(anc ? anc.name : l.ancestor)}</span>
      </div>
      <div class="ov-brief">${esc(l.note || '')}</div>
      <div class="ov-chips"><span class="ov-capt">成员 ${(l.members || []).length} 人</span>${(l.members || []).map(m => { const x = IDX.fig.get(m); return `<span class="ov-chip sj-click" data-fig="${m}">${esc(x ? x.name : m)}</span>`; }).join('')}</div>
    </div>`;
  }

  function renderEntities() {
    const tabs = ENT_TABS.map(([k, t]) => {
      const n = k === 'figure' ? FIG.length : k === 'event' ? EV.events.length : k === 'battle' ? EV.battles.length : k === 'place' ? EV.places.length : k === 'lineage' ? EV.lineages.length : EV.crossBookMap.length;
      return `<div class="subtab${entTab === k ? ' active' : ''}" data-t="${k}">${t} ${n}</div>`;
    }).join('');

    let body = '';
    let bar = '';

    if (entTab === 'figure') {
      const q = figQuery.trim();
      const list = FIG.filter(f => !q || f.name.indexOf(q) >= 0 || (f.alias || []).some(a => a.indexOf(q) >= 0) || (f.style || '').indexOf(q) >= 0);
      bar = `<div class="sj-ef-bar">
        <input class="sj-input" id="sj-fig-search" placeholder="搜人物名 / 字 / 别名，如：项羽、孔丘" value="${esc(q)}">
        <span class="sj-count">共 ${list.length} / ${FIG.length} 位</span>
      </div>`;
      body = `<div class="sj-grid">${list.map(figureCard).join('')}</div>`;
    } else if (entTab === 'event') {
      bar = `<div class="sj-ef-bar"><span class="sj-count">共 ${EV.events.length} 起 · 依纪年先后排列</span></div>`;
      body = `<div class="sj-grid">${EV.events.map(eventCard).join('')}</div>`;
    } else if (entTab === 'battle') {
      bar = `<div class="sj-ef-bar"><span class="sj-count">共 ${EV.battles.length} 场</span></div>`;
      body = `<div class="sj-grid">${EV.battles.map(battleCard).join('')}</div>`;
    } else if (entTab === 'place') {
      bar = `<div class="sj-ef-bar"><span class="sj-count">共 ${EV.places.length} 处</span></div>`;
      body = `<div class="sj-grid">${EV.places.map(placeCard).join('')}</div>`;
    } else if (entTab === 'lineage') {
      bar = `<div class="sj-ef-bar"><span class="sj-count">共 ${EV.lineages.length} 系</span></div>`;
      body = `<div class="sj-grid">${EV.lineages.map(lineageCard).join('')}</div>`;
    } else {
      const rows = EV.crossBookMap.map(m => `
        <tr>
          <td><b>${esc(m.sjTitle)}</b><br><span class="sj-dim">${esc(m.sjChapter)}</span></td>
          <td>${(m.counterparts || []).map(c => `<span class="sj-chip">${esc(BOOK_LABEL[c.bookCode] || c.bookCode)}·${esc(c.title)}</span>`).join('') || '<span class="sj-dim">他书无对应篇目</span>'}</td>
          <td>${esc(m.note || '')}</td>
        </tr>`).join('');
      bar = `<div class="sj-ef-bar"><span class="sj-count">以《史记》篇目为纲，列出其在《汉书》等书中的对应篇目</span></div>`;
      body = `<table class="sj-table"><thead><tr><th>《史记》篇目</th><th>他书对应</th><th>说明</th></tr></thead><tbody>${rows}</tbody></table>`;
    }

    el('main-content').innerHTML = `
      <section class="sj-block">
        <h2 class="ink-title">实体 · 索引</h2>
        <p class="sj-note">以 ${FIG.length} 位人物、${EV.events.length} 起事件、${EV.battles.length} 场战役、${EV.places.length} 处地理、${EV.lineages.length} 条世系为实例，逐一挂接篇目。</p>
        <div class="subtabs" id="sj-ent-tabs">${tabs}</div>
        ${bar}
        ${body}
      </section>`;

    el('sj-ent-tabs').addEventListener('click', function (e) {
      const t = e.target.closest('.subtab');
      if (!t) return;
      entTab = t.dataset.t;
      renderEntities();
    });

    const search = el('sj-fig-search');
    if (search) search.addEventListener('input', function (e) { figQuery = e.target.value; renderEntities(); });

    if (!entBound) {
      entBound = true;
      el('main-content').addEventListener('click', function (e) {
        const figEl = e.target.closest('[data-fig]');
        if (figEl) { openFigureCard(figEl.dataset.fig); return; }
        const evEl = e.target.closest('[data-ev]');
        if (evEl) { openEventCard(evEl.dataset.ev); return; }
      });
    }
  }

  /* ========================= 人物档案卡 ========================= */
  function overlay(inner) {
    if (!document.body) return;
    const wrap = document.createElement('div');
    wrap.className = 'pc-overlay';
    wrap.innerHTML = inner;
    wrap.addEventListener('click', function (e) {
      const jump = e.target.closest('.sj-jump');
      if (jump) {
        const fig = jump.dataset.fig, ev = jump.dataset.ev;
        wrap.remove();
        if (fig) openFigureCard(fig);
        else if (ev) openEventCard(ev);
        return;
      }
      if (e.target === wrap || e.target.closest('.pc-close')) wrap.remove();
    });
    document.body.appendChild(wrap);
    return wrap;
  }

  function openFigureCard(id) {
    const f = IDX.fig.get(id);
    if (!f) return;
    const kinHtml = (f.kin || []).map(k => `<span class="pc-rel-item sj-jump" data-fig="${k.target}">${esc(IDX.fig.get(k.target) ? IDX.fig.get(k.target).name : k.target)}<b> · ${esc(k.label || '')}</b></span>`).join('') || '<span class="sj-dim">无</span>';
    const relHtml = (f.relations || []).map(r => `<span class="pc-rel-item sj-jump" data-fig="${r.target}">${esc(REL_LABEL[r.type] || r.type)} · ${esc(IDX.fig.get(r.target) ? IDX.fig.get(r.target).name : r.target)}<b> ${esc(r.label || '')}</b></span>`).join('') || '<span class="sj-dim">无</span>';
    const evHtml = (f.events || []).map(e => { const x = IDX.ev.get(e); return x ? `<span class="pc-rel-item sj-jump" data-ev="${e}">${esc(x.year)} · ${esc(x.name)}</span>` : ''; }).join('') || '<span class="sj-dim">无</span>';
    const chHtml = (f.chapters || []).map(c => `<span class="pc-rel-item">${esc(chapterTitle(c.id))}<b> · ${c.role === 'main' ? '本传' : c.role === 'support' ? '参见' : '旁及'}</b></span>`).join('') || '<span class="sj-dim">无</span>';
    const cbHtml = (f.crossRefs || []).map(c => `<span class="pc-rel-item">${esc(BOOK_LABEL[c.bookCode] || c.bookCode)}：${(c.chapters || []).map(esc).join('、')}${c.note ? '（' + esc(c.note) + '）' : ''}</span>`).join('') || '<span class="sj-dim">无</span>';

    overlay(`
      <div class="pc-card">
        <div class="pc-head" style="background:#8b0000">
          <div class="pc-title">${esc(f.name)}${f.style ? `<span class="pc-style">字 ${esc(f.style)}</span>` : ''}</div>
          <div class="pc-sub">${esc(f.id)} · ${esc(ROLE_LABEL[f.role] || f.role || '')}${f.title ? ' · ' + esc(f.title) : ''}</div>
        </div>
        <div class="pc-body">
          <div class="pc-sec"><span class="pc-k">时代</span><span class="pc-v">${esc(f.era || '—')}</span></div>
          <div class="pc-sec"><span class="pc-k">生卒</span><span class="pc-v">${esc((f.birth || '?') + ' — ' + (f.death || '?'))}</span></div>
          <div class="pc-sec"><span class="pc-k">籍贯</span><span class="pc-v">${esc(f.nativePlace || '—')}</span></div>
          <div class="pc-sec"><span class="pc-k">别称</span><span class="pc-v">${esc((f.alias || []).join('、') || '—')}</span></div>
          <div class="pc-sec"><span class="pc-k">篇目</span><span class="pc-v pc-rel">${chHtml}</span></div>
          <div class="pc-sec"><span class="pc-k">亲属</span><span class="pc-v pc-rel">${kinHtml}</span></div>
          <div class="pc-sec"><span class="pc-k">关系</span><span class="pc-v pc-rel">${relHtml}</span></div>
          <div class="pc-sec"><span class="pc-k">事件</span><span class="pc-v pc-rel">${evHtml}</span></div>
          <div class="pc-sec"><span class="pc-k">跨史</span><span class="pc-v pc-rel">${cbHtml}</span></div>
        </div>
        <div class="pc-foot"><button class="pc-close">关闭</button></div>
      </div>`);
  }

  function openEventCard(id) {
    const e = IDX.ev.get(id);
    if (!e) return;
    const ps = (e.persons || []).map(p => IDX.fig.get(p) ? `<span class="pc-rel-item sj-jump" data-fig="${p}">${esc(IDX.fig.get(p).name)}</span>` : '').join('') || '<span class="sj-dim">无</span>';
    const gs = (e.places || []).map(g => IDX.pl.get(g) ? `<span class="pc-rel-item">${esc(IDX.pl.get(g).name)}</span>` : '').join('') || '<span class="sj-dim">无</span>';
    const chs = (e.chapters || []).map(c => `<span class="pc-rel-item">${esc(chapterTitle(c))}</span>`).join('') || '<span class="sj-dim">无</span>';
    const bt = EV.battles.filter(b => b.event === id).map(b => `<span class="pc-rel-item">${esc(b.year)} · ${esc(b.name)} — ${esc(b.result)}</span>`).join('');

    overlay(`
      <div class="pc-card">
        <div class="pc-head" style="background:#b45309">
          <div class="pc-title">${esc(e.name)}</div>
          <div class="pc-sub">${esc(e.id)} · ${esc(e.year)} · ${esc(KIND_LABEL[e.kind] || e.kind)}</div>
        </div>
        <div class="pc-body">
          <div class="pc-sec"><span class="pc-k">时代</span><span class="pc-v">${esc(e.era || '—')}</span></div>
          <div class="pc-sec"><span class="pc-k">释义</span><span class="pc-v">${esc(e.note || '—')}</span></div>
          <div class="pc-sec"><span class="pc-k">涉及人物</span><span class="pc-v pc-rel">${ps}</span></div>
          <div class="pc-sec"><span class="pc-k">地点</span><span class="pc-v pc-rel">${gs}</span></div>
          ${bt ? `<div class="pc-sec"><span class="pc-k">关联战役</span><span class="pc-v pc-rel">${bt}</span></div>` : ''}
          <div class="pc-sec"><span class="pc-k">出处</span><span class="pc-v pc-rel">${chs}</span></div>
        </div>
        <div class="pc-foot"><button class="pc-close">关闭</button></div>
      </div>`);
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

    const specRows = (o.instanceSpec && o.instanceSpec.fields)
      ? Object.keys(o.instanceSpec.fields).map(k => `<tr><td><b>${esc(k)}</b></td><td>${esc(o.instanceSpec.fields[k])}</td></tr>`).join('')
      : '';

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

      ${specRows ? `<section class="sj-block">
        <h2 class="ink-title">实例字段规范（Instance Spec）</h2>
        <table class="sj-table"><thead><tr><th>字段</th><th>说明</th></tr></thead><tbody>${specRows}</tbody></table>
      </section>` : ''}

      <section class="sj-block">
        <h2 class="ink-title">能力问题（Competency Questions）</h2>
        <table class="sj-table"><thead><tr><th>编号</th><th>问题</th><th>回答路径</th></tr></thead>
        <tbody>${cqRows}</tbody></table>
      </section>`;
  }

  /* ========================= 语料 · 多版本对读 ========================= */
  const CORPUS = (typeof SHIJI_CORPUS !== 'undefined') ? SHIJI_CORPUS : { texts: [], materials: [], statusVocab: [] };
  const CORPUS_CACHE = {};                 // '版本id|篇id' -> { id, title, blocks }（按篇缓存）
  const rdState = { edition: 'baiwen', chapter: 'sj001', script: 't', parallel: false, loading: false, notes: { jj: true, sy: true, zy: true } };
  let rdBound = false;

  const STATUS_LABEL = {};
  (CORPUS.statusVocab || []).forEach(s => { STATUS_LABEL[s.id] = s.label; });

  function openccConv(s) {
    if (rdState.script !== 'cn') return s;
    try {
      if (typeof OpenCC === 'undefined') return s;
      if (!openccConv._f) openccConv._f = OpenCC.Converter({ from: 'tw', to: 'cn' });
      return openccConv._f(s);
    } catch (e) { return s; }
  }

  /* 三家注：注文标记与分家 */
  const NOTE_HOUSES = [
    { k: 'jj', re: /集解/, label: '集解', cls: 'rd-n-jj' },
    { k: 'sy', re: /索隱|索隐/, label: '索隐', cls: 'rd-n-sy' },
    { k: 'zy', re: /正義|正义/, label: '正义', cls: 'rd-n-zy' }
  ];
  /* 附录·序例（戏剧本所附七篇） */
  const SJZ_UNITS = [
    ['sjz01', '史記集解序'], ['sjz02', '補史記序'], ['sjz03', '史記索隱序'],
    ['sjz04', '史記索隱後序'], ['sjz05', '史記正義序'], ['sjz06', '史記正義論例謚法解'],
    ['sjz07', '補史記・三皇本紀']
  ];
  // 规范化文本中的 SJZ_UNITS 印章
  const HOUSE_RE = /〔([^〕]{1,16})〕/g;
  function houseOf(label) {
    for (let i = 0; i < NOTE_HOUSES.length; i++) {
      if (NOTE_HOUSES[i].re.test(label)) return NOTE_HOUSES[i];
    }
    return null;
  }
  function isAnnotated(ed) { return ed && (ed.id === 'sanjiazhu' || ed.id === 'sanjiazhu_cn'); }

  function parseCorpusText(txt) {
    const map = {};
    let cur = null;
    txt.split('\n').forEach(function (ln) {
      const s = ln.replace(/\s+$/, '');
      if (!s || s.indexOf('@@META@') === 0) return;
      const m = s.match(/^@@CH@(sj(?:z\d{2}|\d{3}))@(.*)$/);
      if (m) { cur = map[m[1]] = { id: m[1], title: m[2], blocks: [] }; return; }
      if (!cur) return;
      if (s.indexOf('@@Q@@') === 0) cur.blocks.push({ t: 'q', v: s.slice(5) });
      else if (s.indexOf('@@TB@@') === 0) cur.blocks.push({ t: 't', v: s.slice(6) });
      else cur.blocks.push({ t: 'p', v: s });
    });
    return map;
  }

  /* 按篇取文：整卷已拆为 corpus/texts/chapters/<版本>/<篇id>.txt，阅读页只拉当前篇 */
  function corpusDir(ed) {
    return (ed && ed.chapterDir) ? ed.chapterDir : ('corpus/texts/chapters/' + ((ed && ed.id) || ''));
  }
  function loadCorpusUnit(edId, chapterId) {
    const key = edId + '|' + chapterId;
    if (CORPUS_CACHE[key]) return Promise.resolve(CORPUS_CACHE[key]);
    const ed = (CORPUS.texts || []).find(t => t.id === edId);
    if (!ed) return Promise.reject(new Error('未知版本 ' + edId));
    const url = corpusDir(ed) + '/' + chapterId + '.txt';
    return fetch(url).then(function (res) {
      if (!res.ok) throw new Error(url + ' 载入失败（HTTP ' + res.status + '）');
      return res.text();
    }).then(function (txt) {
      CORPUS_CACHE[key] = parseCorpusText(txt)[chapterId] || null;
      return CORPUS_CACHE[key];
    });
  }

  function parseRdHash() {
    const h = (location.hash || '').replace(/^#/, '');
    h.split('&').forEach(function (kv) {
      const i = kv.indexOf('='); if (i < 0) return;
      const k = kv.slice(0, i), v = decodeURIComponent(kv.slice(i + 1));
      if (k === 'ed' && CORPUS.texts.some(t => t.id === v)) rdState.edition = v;
      else if (k === 'c' && /^sj(?:z\d{2}|\d{3})$/.test(v)) rdState.chapter = v;
      else if (k === 's' && (v === 't' || v === 'cn')) rdState.script = v;
      else if (k === 'n') { rdState.notes = { jj: v.indexOf('jj') >= 0, sy: v.indexOf('sy') >= 0, zy: v.indexOf('zy') >= 0 }; }
      else if (k === 'p') rdState.parallel = (v === '1');
    });
  }
  function rdHash() {
    let h = '#ed=' + encodeURIComponent(rdState.edition) + '&c=' + rdState.chapter + '&s=' + rdState.script + '&p=' + (rdState.parallel ? '1' : '0');
    if (isAnnotated(corpusEdition())) {
      const n = ['jj', 'sy', 'zy'].filter(k => rdState.notes[k]).join('');
      h += '&n=' + (n || '0');
    }
    return h;
  }

  function corpusEdition() { return (CORPUS.texts || []).find(t => t.id === rdState.edition) || CORPUS.texts[0]; }
  function corpusChapterNo() {
    const m = /^sj(\d{3})$/.exec(rdState.chapter);
    return m ? parseInt(m[1], 10) : null;
  }
  function sjzIndex(id) { return SJZ_UNITS.findIndex(u => u[0] === id); }
  function chapterMeta(id) {
    if (/^sjz/.test(id)) {
      const i = sjzIndex(id);
      return { title: i >= 0 ? SJZ_UNITS[i][1] : id, body: 'appendix', no: null };
    }
    const c = IDX.ch.get(id);
    return c ? { title: c.title, body: c.body, no: c.volume } : { title: id, body: 'benji', no: null };
  }

  function renderReaderToc() {
    let html = '';
    BODY_ORDER.forEach(function (b) {
      const items = SHIJI_DATA.chapters.filter(c => c.body === b);
      if (!items.length) return;
      html += '<div class="rd-toc-group" style="border-left-color:' + BODY_COLOR[b] + '">' + BODY_LABEL[b] + '</div>';
      html += items.map(function (c) {
        const no = c.volume;
        return '<a class="reader-toc-item' + (c.id === rdState.chapter ? ' active' : '') + '" href="' + rdHash().replace(/c=sj(z\d{2}|\d{3})/, 'c=' + c.id) + '" data-c="' + c.id + '"><span class="rd-toc-no">' + no + '</span>' + esc(c.title) + '</a>';
      }).join('');
    });
    const ed = corpusEdition();
    if (ed && ed.units > 130 && isAnnotated(ed)) {
      html += '<div class="rd-toc-group" style="border-left-color:#8a6d3b">附录·序例</div>';
      html += SJZ_UNITS.map(function (u) {
        const label = rdState.script === 'cn' ? openccConv(u[1]) : u[1];
        return '<a class="reader-toc-item' + (u[0] === rdState.chapter ? ' active' : '') + '" href="' + rdHash().replace(/c=sj(z\d{2}|\d{3})/, 'c=' + u[0]) + '" data-c="' + u[0] + '"><span class="rd-toc-no">附</span>' + esc(label) + '</a>';
      }).join('');
    }
    return html;
  }

  function blockHTML(b) {
    const ed = corpusEdition();
    let v = (ed.lang === 'zh-Hans') ? b.v : openccConv(b.v);
    if (b.t === 'q') return '<blockquote class="rd-quote">' + esc(v) + '</blockquote>';
    if (b.t === 't') return '<div class="rd-table-wrap">' + v + '</div>';
    if (!isAnnotated(ed)) return '<p>' + esc(v) + '</p>';
    /* 三家注：拆分正文与注文 */
    const parts = [];
    let last = 0;
    NOTE_HOUSES.forEach(function(h) { if(!rdState.notes[h.k]) h._skip=true; else h._skip=false; });
    v.replace(HOUSE_RE, function (m, label, pos) {
      const plain = v.substring(last, pos);
      if (plain) parts.push({ t:'txt', v: plain });
      const hp = houseOf(label);
      if (hp && !hp._skip) {
        parts.push({ t:'note', house: hp.k, label: label, v: '' });
      } else if(!hp) {
        parts.push({ t:'mark', v: m });
      }
      last = pos + m.length;
      return '';
    });
    if (last < v.length) parts.push({ t:'txt', v: v.substring(last) });
    // 把注文块内容（直到下一标记）拼回
    const segs=[];
    for(let i=0;i<parts.length;i++){
      const p=parts[i];
      if(p.t==='note'){
        let buf='';
        while(i+1<parts.length && parts[i+1].t==='txt'){ buf+=parts[++i].v; }
        p.v=buf;
      }
      segs.push(p);
    }
    let out='';
    segs.forEach(function(s){
      if(s.t==='txt') out+=esc(s.v);
      else if(s.t==='mark') out+='<span class="rd-foreign-mark">'+esc(s.v)+'</span>';
      else if(s.t==='note') out+='<span class="rd-note rd-n-'+s.house+'"><span class="rd-n-label">'+esc(s.label)+'</span>'+esc(s.v)+'</span>';
    });
    return '<p class="rd-p-annotated">'+out+'</p>';
  }

  function blockZH(b) {
    if (b.t === 't') return '';
    const v = b.v;
    if (b.t === 'q') return '<blockquote class="rd-quote rd-zh">' + esc(v) + '</blockquote>';
    return '<p class="rd-zh">' + esc(v) + '</p>';
  }

  function renderReaderBody() {
    const host = el('rd-body');
    if (!host) return;
    const ed = corpusEdition();
    const meta = chapterMeta(rdState.chapter);
    const no = meta.no;
    host.innerHTML = '<div class="rd-loading">正在载入《' + esc(ed.abbr || ed.title) + '》正文…</div>';
    rdState.loading = true;
    const needPara = rdState.parallel && (ed.id === 'baiwen' || ed.id === 'baiwen_cn');
    const jobs = [loadCorpusUnit(ed.id, rdState.chapter)];
    if (needPara) jobs.push(loadCorpusUnit('zh', rdState.chapter));
    Promise.all(jobs).then(function (res) {
      rdState.loading = false;
      const c = res[0];
      if (!c) {
        host.innerHTML = '<div class="empty-state"><p>该篇在本版本文本中暂缺。</p></div>';
        return;
      }
      const zhC = needPara ? res[1] : null;
      const chars = c.blocks.reduce((a, x) => a + (x.t === 't' ? 0 : x.v.length), 0);
      let prev = null, next = null;
      if (no != null) {
        prev = no > 1 ? 'sj' + String(no - 1).padStart(3, '0') : null;
        next = no < 130 ? 'sj' + String(no + 1).padStart(3, '0') : (ed.units > 130 ? 'sjz01' : null);
        if (next === 'sjz01') next = ed.units > 130 ? 'sjz01' : null;
      } else {
        const i = sjzIndex(rdState.chapter);
        prev = i > 0 ? SJZ_UNITS[i - 1][0] : 'sj130';
        next = i >= 0 && i < SJZ_UNITS.length - 1 ? SJZ_UNITS[i + 1][0] : null;
      }
      const langNote = ed.lang === 'zh-Hans' ? (ed.id === 'zh' ? '白话今译' : '简体正文') : (rdState.script === 'cn' ? '简体（繁转简）' : '繁体原文');
      const noteBar = isAnnotated(ed)
        ? '<div class="rd-notebar">注文显示：' + NOTE_HOUSES.map(function (h) {
            return '<button class="rd-nbtn' + (rdState.notes[h.k] ? ' on' : '') + '" data-house="' + h.k + '">' + h.label + '</button>';
          }).join('') + '<span class="rd-notebar-hint">点击切换三家注显示</span></div>'
        : '';
      const bodyHTML = c.blocks.map(function (b, i) {
        let h = blockHTML(b);
        if (zhC && zhC.blocks[i]) h += blockZH(zhC.blocks[i]);
        return h;
      }).join('');
      const pager = function (id, label, dir) {
        const m = chapterMeta(id);
        if (dir === 'prev') return '<a class="btn btn-sm" href="' + rdHash().replace(/c=sj(z\d{2}|\d{3})/, 'c=' + id) + '">← ' + label + ' ' + esc(m.title) + '</a>';
        return '<a class="btn btn-sm" href="' + rdHash().replace(/c=sj(z\d{2}|\d{3})/, 'c=' + id) + '">' + label + ' ' + esc(m.title) + ' →</a>';
      };
      host.innerHTML =
        '<div class="rd-head">' +
          '<div class="rd-head-line"><span class="ov-kind" style="color:' + (BODY_COLOR[meta.body] || '#8a6d3b') + ';border-color:' + (BODY_COLOR[meta.body] || '#8a6d3b') + '">' + (BODY_LABEL[meta.body] || '序例') + '</span>' +
          '<h3 class="rd-title">' + esc(meta.title) + ' <span class="rd-orig">' + esc(c.title) + '</span></h3></div>' +
          '<div class="rd-head-sub">' + (no != null ? '卷 ' + no + ' / 130 · ' : '附录·序例 · ') + esc(ed.abbr || ed.title) + ' · 约 ' + chars + ' 字 · ' + langNote + (zhC ? ' · 逐段对照白话' : '') + '</div>' +
        '</div>' +
        noteBar +
        '<article class="reader-content ancient-text">' + bodyHTML + '</article>' +
        '<nav class="rd-pager">' +
          (prev ? pager(prev, no != null && no > 1 ? '卷 ' + (no - 1) : '上一篇', 'prev') : '<span></span>') +
          (next ? pager(next, no != null && no < 130 ? '卷 ' + (no + 1) : '下一篇', 'next') : '<span></span>') +
        '</nav>';
      const toc = el('rd-toc');
      if (toc) {
        const act = toc.querySelector('.reader-toc-item.active');
        if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest' });
      }
      if (window.scrollTo) window.scrollTo({ top: 0, behavior: 'smooth' });
    }).catch(function (err) {
      rdState.loading = false;
      host.innerHTML = '<div class="empty-state"><h3>正文未能载入</h3><p>' + esc(String(err.message || err)) +
        '</p><p class="text-sm">本页正文以独立文件保存（corpus/texts/），请通过 http(s) 访问本页；直接以本地文件方式打开时浏览器会拦截读取。</p></div>';
    });
  }

  function materialCard(m) {
    const cls = 'mat-status mat-' + (m.status || 'absent');
    const files = m.files || [];
    const fileHtml = files.length
      ? '<details class="sj-mat-files"><summary>影印件 ' + files.length + ' 件 · 在线查阅</summary>' +
        files.map(f => '<a class="sj-mat-file" href="' + encodeURI(f.path) + '" target="_blank" rel="noopener">' + esc(f.label) + '</a>').join('') +
        '</details>'
      : '';
    return '<div class="card sj-mat-card">' +
      '<h3>' + esc(m.title) + ' <span class="' + cls + '">' + esc(STATUS_LABEL[m.status] || m.status) + '</span></h3>' +
      '<p class="sj-mat-sub">' + esc([m.author, m.form, m.extent, m.size].filter(Boolean).join(' · ')) + '</p>' +
      '<p>' + esc(m.note || '') + '</p>' +
      fileHtml +
      '<p class="sj-mat-src">底本/来源：' + esc(m.edition || '—') + (m.source ? '（' + esc(m.source) + '）' : '') + '</p>' +
      '</div>';
  }

  function renderCorpus() {
    parseRdHash();
    const ed = corpusEdition();
    if (ed.lang === 'zh-Hans' && rdState.script !== 'cn') rdState.script = 'cn';
    const edOpts = CORPUS.texts.map(t =>
      '<option value="' + esc(t.id) + '"' + (t.id === ed.id ? ' selected' : '') + '>' + esc(t.title) + '（' + esc(t.kind) + '）</option>').join('');
    const matCards = CORPUS.materials.map(materialCard).join('');
    const versionRows = SHIJI_DATA.editions.map(e =>
      '<tr><td><b>' + esc(e.name) + '</b></td><td>' + esc(e.role || '') + '</td><td>' + esc(e.dynasty || e.publisher || '') + (e.year ? ' ' + e.year : '') + '</td><td>' + esc(e.note || '') + '</td></tr>').join('');
    const canPara = (ed.id === 'baiwen' || ed.id === 'baiwen_cn');
    const scriptBtns = ed.lang === 'zh-Hans' ? ''
      : '<span class="font-bold" style="margin-left:8px">语体：</span>' +
        '<button class="btn btn-sm' + (rdState.script === 't' ? ' active' : '') + '" data-script="t">繁体</button>' +
        '<button class="btn btn-sm' + (rdState.script === 'cn' ? ' active' : '') + '" data-script="cn">简体</button>';
    const paraBtn = canPara
      ? '<button class="btn btn-sm' + (rdState.parallel ? ' active' : '') + '" id="rd-parallel">对照白话</button>'
      : '';
    const caveatLine = CORPUS.texts.filter(t => t.caveat).map(t =>
      '<p class="rd-caveat"><b>' + esc(t.abbr || t.title) + '</b>：' + esc(t.caveat) + '</p>').join('');

    el('main-content').innerHTML = `
      <section class="sj-block">
        <h2 class="ink-title">语料 · 多版本对读</h2>
        <p class="sj-note">《史记》百三十篇全文已入库 ${CORPUS.texts.length} 种文本：繁体白文、简体白文、白话今译、Kanripo 校本，以及「三家注」（集解·索隐·正义）合编本繁体与简体二本。三家注本正文逐句夹注，注文以〔集解〕〔索隱〕〔正義〕标记，可在正文上方按家显示或隐藏；序例七篇另附于目录末。底本仍以中华书局点校本修订本（2014）为准。</p>
        ${caveatLine}
        <div class="reader-toolbar" id="rd-toolbar">
          <label class="font-bold">版本：</label>
          <select id="rd-edition" class="rd-select">${edOpts}</select>
          ${scriptBtns}
          ${paraBtn}
          <span class="rd-tool-note" id="rd-note">共 ${ed.units} 篇 · 约 ${(ed.chars / 10000).toFixed(1)} 万字</span>
          <a class="rd-tool-link" href="${esc(ed.file)}" download>整卷下载 ↓</a>
          <a class="rd-tool-link" href="chapters.html">篇目·五体 →</a>
        </div>
        <div class="reader-layout">
          <aside class="reader-toc" id="rd-toc">${renderReaderToc()}</aside>
          <div class="reader-body"><div id="rd-body"><div class="rd-loading">正在准备…</div></div></div>
        </div>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">影印与考订资料</h2>
        <p class="sj-note">与正文相关的影印本、注疏与考订著作，影印件已随站入库，可就地在线查阅与下载；未获全文者仅列目。底本仍以中华书局点校本修订本（2014）为准。</p>
        <div class="card-grid">${matCards}</div>
      </section>

      <section class="sj-block">
        <h2 class="ink-title">版本总表（校勘依据）</h2>
        <table class="sj-table"><thead><tr><th>版本</th><th>性质</th><th>时代/刊者</th><th>说明</th></tr></thead><tbody>${versionRows}</tbody></table>
      </section>`;

    el('rd-edition').addEventListener('change', function (e) {
      rdState.edition = e.target.value;
      location.hash = rdHash();
      renderCorpus();
    });
    el('rd-toolbar').addEventListener('click', function (e) {
      const btn = e.target.closest('[data-script]');
      if (btn) { rdState.script = btn.dataset.script; location.hash = rdHash(); renderCorpus(); }
    });
    const pb = el('rd-parallel');
    if (pb) pb.addEventListener('click', function () {
      rdState.parallel = !rdState.parallel; location.hash = rdHash(); renderCorpus();
    });
    const rb = el('rd-body');
    if (rb && !rb._noteBound) {
      rb._noteBound = true;
      rb.addEventListener('click', function (e) {
        const b = e.target.closest('.rd-nbtn');
        if (b) {
          const k = b.dataset.house;
          rdState.notes[k] = !rdState.notes[k];
          location.hash = rdHash();
          renderCorpus();
        }
      });
    }
    if (!rdBound) {
      rdBound = true;
      window.addEventListener('hashchange', function () { if (el('rd-body')) { parseRdHash(); renderCorpus(); } });
    }
    renderReaderBody();
  }

  /* ========================= 入口 ========================= */
  function appInit(page) {
    if (page === 'home') renderHome();
    else if (page === 'chapters') renderChapters();
    else if (page === 'entities') renderEntities();
    else if (page === 'ontology') renderOntology();
    else if (page === 'corpus') renderCorpus();
  }

  return { appInit, openFigureCard, openEventCard, stats: { figures: FIG.length, events: EV.events.length, battles: EV.battles.length, places: EV.places.length, lineages: EV.lineages.length } };
})();
