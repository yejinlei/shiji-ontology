import{a as r,c as p,d as e,t as b,n as R,e as _,F as g,w as B,z as H,r as k,A as E,j as y,i as f,o as F,b as T,_ as N,m as V,g as S,h as A,s as D,l as I,y as z,k as U}from"./data.js";import{_ as G}from"./ArchiveOverlay.js";import{t as x}from"./labels.js";function t(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}const L={answerable:{lab:"站内可答",cls:"is-ok"},partial:{lab:"部分可答",cls:"is-part"},gap:{lab:"数据待补",cls:"is-gap"}},K={main:"本传",support:"附见",minor:"旁见"},O={benji:"本纪",biao:"表",shu:"书",shijia:"世家",liezhuan:"列传"},Y=["benji","biao","shu","shijia","liezhuan"];function J(a,l){const s=String(a??"").trim();if(!s)return null;let n=l.find(o=>o.name===s);return n||(n=l.find(o=>(o.alias||[]).indexOf(s)>=0||o.style===s),n)?n:l.find(o=>o.name.indexOf(s)>=0)||null}function P(a,l){const s=l.idx.ch.get(a);if(!s)return"";const n=(l.bodies||[]).find(i=>i.id===s.body)||{},o=(s.figures||[]).map(i=>{const c=(l.figures||[]).find(w=>w.name===i);return c?`<span class="cq-chip sj-jump" data-fig="${c.id}">${t(i)}</span>`:`<span class="cq-chip">${t(i)}</span>`}).join(""),u=l.chapters||[];return`
    <div class="cq-res-head"><span class="cq-badge">${t(O[s.body]||s.body)}</span><b>卷${s.volume} · ${t(s.title)}</b></div>
    <div class="cq-fields">
      <div><span>五体</span><b>${t(O[s.body]||s.body)}</b>${n.volumeRange?"<i>"+t(n.volumeRange)+"</i>":""}</div>
      <div><span>卷次</span><b>第 ${s.volume} 卷</b></div>
      <div><span>篇序</span><b>五体之内第 ${s.seq} 篇</b></div>
      <div><span>全书次第</span><b>第 ${u.findIndex(i=>i.id===s.id)+1} 篇</b></div>
      <div><span>时代范围</span><b>${t(s.scope||"—")}</b></div>
    </div>
    <p class="cq-brief"><b>篇旨</b>${t(s.brief||"—")}</p>
    ${n.desc?`<p class="cq-dim">五体之义：${t(n.desc)}　<a class="cq-link" href="corpus.html#c=${s.id}">打开本篇 ›</a></p>`:`<p class="cq-dim"><a class="cq-link" href="corpus.html#c=${s.id}">打开本篇 ›</a></p>`}
    ${o?`<div class="cq-block"><b>本篇人物</b><div class="cq-chiplist">${o}</div></div>`:""}`}function Q(a,l){const s=l.labels&&l.labels.role||{},n=l.labels&&l.labels.rel||{},o=(a.chapters||[]).map(i=>{const c=l.idx.ch.get(i.id);return c?`<a class="cq-chlink" href="corpus.html#c=${c.id}"><span>卷${c.volume} 《${t(c.title)}》</span><b>${t(K[i.role]||i.role||"")}</b></a>`:""}).join(""),u=(a.relations||[]).map(i=>{const c=l.idx.fig.get(i.target);return c?`<span class="cq-chip sj-jump" data-fig="${c.id}">${t(n[i.type]||i.type)} · ${t(c.name)}</span>`:""}).join("");return`
    <div class="cq-res-head"><span class="cq-badge">${t(s[a.role]||a.role||"—")}</span><b>${t(a.name)}${a.style?"<i>字"+t(a.style)+"</i>":""}</b></div>
    <div class="cq-fields">
      <div><span>身份类目</span><b>${t(s[a.role]||a.role||"—")}</b></div>
      <div><span>时代</span><b>${t(a.era||"—")}</b></div>
      <div><span>官职爵位</span><b>${t(a.title||"—")}</b></div>
      <div><span>见于篇目</span><b>${(a.chapters||[]).length} 篇</b></div>
      <div><span>跨史统一键</span><b class="cq-key">${t(a.globalKey||"—")}</b></div>
    </div>
    <div class="cq-block"><b>所涉篇目</b><div class="cq-chlinks">${o||'<span class="sj-dim">无</span>'}</div></div>
    ${u?`<div class="cq-block"><b>人物关系</b><div class="cq-chiplist">${u}</div></div>`:""}
    ${a.note?`<p class="cq-brief"><b>小传</b>${t(a.note)}</p>`:""}`}function W(a){const l=a.cq.cq4,s=l.chapters.filter(i=>i.count>0).map(i=>`<tr><td>卷${i.volume}</td><td>${t(i.title)}</td><td>${t(i.bodyLabel)}</td><td class="cq-num">${i.count}</td><td class="sj-dim">${t(i.roles.join("、"))}</td></tr>`).join(""),n=l.noComment.map(i=>`<span class="cq-chip">卷${i.id.slice(3).replace(/^0+/,"")}—${t(i.title)}<i>${t(i.bodyLabel)}</i></span>`).join(""),o=l.multi.map(i=>`<span class="cq-chip">${t(i.title)}<i>${i.count} 处</i></span>`).join(""),u=l.concepts.map(i=>`
    <div class="cq-concept">
      <b>${t(i.title)}</b>
      <p>${t(i.thesis)}</p>
      <div class="cq-chiplist">${(i.chapters||[]).map(c=>c.id?`<a class="cq-chlink" href="corpus.html#c=${c.id}"><span>《${t(c.title)}》</span></a>`:"").join("")}</div>
    </div>`).join("");return`
    <div class="sj-stats">
      <div class="stat-pill"><b>${l.total}</b><span>「太史公曰」处数</span></div>
      <div class="stat-pill"><b>${l.chaptersWith}</b><span>含有此论之篇</span></div>
      <div class="stat-pill"><b>${l.noComment.length}</b><span>全篇无论赞</span></div>
      <div class="stat-pill"><b>${l.multi.length}</b><span>一篇多处</span></div>
    </div>
    <p class="cq-dim">检索底本：${t(l.source)}。${t(l.crossCheck.note)}</p>
    ${l.crossCheck.diff.length?`<div class="cq-block"><b>两本互异之篇（校本／白文本）</b><div class="cq-chiplist">${l.crossCheck.diff.map(i=>`<span class="cq-chip">${t(i.title)}<i>${i.kanripo} / ${i.baiwen}</i></span>`).join("")}</div></div>`:""}
    <div class="cq-block"><b>逐篇分布（按卷次）</b>
      <div class="cq-tablewrap"><table class="sj-table cq-table"><thead><tr><th>卷</th><th>篇名</th><th>体</th><th>处数</th><th>位置</th></tr></thead><tbody>${s}</tbody></table></div>
    </div>
    <div class="cq-two">
      <div class="cq-block"><b>全篇无论赞者（${l.noComment.length} 篇）</b><div class="cq-chiplist">${n}</div></div>
      <div class="cq-block"><b>一篇两见以上者（${l.multi.length} 篇）</b><div class="cq-chiplist">${o}</div></div>
    </div>
    <div class="cq-block"><b>史义概念层（以主题研究八议题为归属）</b>
      <p class="cq-dim">${t(l.conceptNote)}</p>
      <div class="cq-concepts">${u}</div>
    </div>`}function X(a){return`
    <div class="cq-tablewrap"><table class="sj-table">
      <thead><tr><th>篇目</th><th>所记典制</th><th>沿革（篇旨）</th><th>论赞</th><th>正文</th></tr></thead>
      <tbody>${a.cq.cq5.books.map(s=>`
    <tr>
      <td><b>卷${s.volume} ${t(s.title)}</b>${s.scope?'<i class="sj-dim"> · '+t(s.scope)+"</i>":""}</td>
      <td>${t(s.institution)}</td>
      <td>${t(s.brief)}</td>
      <td class="cq-num">${s.taishigong}</td>
      <td><a class="cq-link" href="corpus.html#c=${s.id}">阅读 ›</a></td>
    </tr>`).join("")}</tbody>
    </table></div>
    <p class="cq-dim">${t(a.cq.cq5.basis)}</p>`}function Z(a,l){const s=l.cq.cq6.lineages.find(c=>c.id===a);if(!s)return"";const n=l.labels&&l.labels.role||{},o=s.members.map(c=>`<span class="cq-chip sj-jump" data-fig="${c.id}">${t(c.name)}<i>${t(n[c.role]||c.era||"")}</i></span>`).join(""),u=s.events.map(c=>`<div class="cq-evrow"><span class="cq-ev-year">${t(c.year)}</span><span class="sj-jump" data-ev="${c.id}">${t(c.name)}</span><i>${t(c.kind)}</i></div>`).join("")||'<p class="sj-dim">库内无该世系成员所涉大事。</p>',i=s.chapters.map(c=>`<a class="cq-chlink" href="corpus.html#c=${c.id}"><span>《${t(c.title)}》</span></a>`).join("");return`
    <div class="cq-res-head"><span class="cq-badge">${t(s.polity)}</span><b>${t(s.name)}</b></div>
    <div class="cq-fields">
      <div><span>国 / 朝</span><b>${t(s.polity)}</b></div>
      <div><span>始祖或首封</span><b>${t(s.ancestorName||"—")}</b></div>
      <div><span>入谱人数</span><b>${s.memberCount} 人</b></div>
      <div><span>所涉大事</span><b>${s.eventCount} 件</b></div>
    </div>
    ${s.note?`<p class="cq-brief"><b>世系说明</b>${t(s.note)}</p>`:""}
    <div class="cq-block"><b>世系成员</b><div class="cq-chiplist">${o||'<span class="sj-dim">无</span>'}</div></div>
    <div class="cq-block"><b>大事编年</b>${u}</div>
    ${i?`<div class="cq-block"><b>所涉篇目</b><div class="cq-chlinks">${i}</div></div>`:""}`}function ss(a){const l=a.cq.cq8.汉书.map(n=>`
    <tr>
      <td><b>《${t(n.sjTitle)}》</b><i class="sj-dim"> · ${t(n.sjChapter)}</i></td>
      <td>${n.counterparts.length?n.counterparts.map(o=>"《"+t(o.title)+'》<i class="sj-dim">（'+t(o.chapterId)+"）</i>").join("、"):'<span class="sj-dim">《汉书》无对应专篇</span>'}</td>
      <td class="sj-dim">${t(n.note)}</td>
    </tr>`).join(""),s=a.cq.cq8.books.map(n=>`<div class="cq-bk ${n.status==="gap"?"is-gap":"is-ok"}"><b>${t(n.label)}</b><span class="cq-status ${n.status==="gap"?"is-gap":"is-ok"}">${n.status==="gap"?"待建":"已列对照"}</span><p>${t(n.note)}</p></div>`).join("");return`
    <div class="cq-tablewrap"><table class="sj-table">
      <thead><tr><th>《史记》篇</th><th>对应篇目</th><th>体例之变</th></tr></thead>
      <tbody>${l}</tbody>
    </table></div>
    <p class="cq-dim">${t(a.cq.cq8.note)}</p>
    <div class="cq-books">${s}</div>`}function ts(a){return`
    <div class="cq-gapbox">
      <p class="cq-gap-t">本站现状：${t(a.answer)}</p>
      <p class="cq-gap-k"><b>所需数据</b>${t(a.dataset)}</p>
    </div>`}const as=["id"],es={class:"cq-head"},is={class:"cq-no"},ls={class:"cq-qwrap"},ns={class:"cq-q"},cs={class:"cq-meta"},os={class:"cq-coord"},ds={class:"cq-dataset"},rs={class:"cq-pickrow"},ps=["label"],us=["value"],vs=["innerHTML"],bs={class:"cq-pickrow"},qs={id:"cq-fig-list"},hs=["value"],$s=["innerHTML"],ms={class:"cq-pickrow"},gs=["value"],ks=["innerHTML"],fs={class:"cq-gapbox cq-gap-inline"},js={class:"cq-gap-k"},ys=["innerHTML"],_s={__name:"CqCard",props:{q:{type:Object,required:!0},ctx:{type:Object,required:!0}},emits:["open"],setup(a,{emit:l}){const s=a,n=l,o=f(""),u=f(""),i=f(""),c=y(()=>L[s.q.status]||L.gap),w=y(()=>Y.map(m=>({label:O[m],items:(s.ctx.chapters||[]).filter(d=>d.body===m)}))),M=y(()=>o.value?P(o.value,s.ctx):'<p class="cq-hint">选择篇目后，显示其五体归属、卷次与篇旨。</p>'),h=y(()=>{if(!u.value)return'<p class="cq-hint">输入或选择人物姓名（库内 245 人），显示其身份与所涉篇目。</p>';const m=J(u.value,s.ctx.figures||[]);return m?Q(m,s.ctx):'<p class="cq-hint">未找到该人物，请改用候选列表中的姓名（或表字、别称）。</p>'}),v=y(()=>i.value?Z(i.value,s.ctx):'<p class="cq-hint">选择后，显示世系成员、始祖与所涉大事编年。</p>'),$=y(()=>{const m=s.q.ui;return m==="taishigong"?W(s.ctx):m==="book"?X(s.ctx):m==="intertext"?ss(s.ctx):m==="chapter"||m==="figure"||m==="state"?"":ts(s.q)});function j(m){const d=m.target.closest("[data-fig]");if(d&&!m.target.closest("a")){n("open",{kind:"figure",id:d.dataset.fig});return}const q=m.target.closest("[data-ev]");q&&!m.target.closest("a")&&n("open",{kind:"event",id:q.dataset.ev})}return(m,d)=>(r(),p("article",{class:R(["cq-card",c.value.cls]),id:a.q.id},[e("header",es,[e("span",is,b(a.q.id),1),e("div",ls,[e("h3",ns,b(a.q.q),1),e("div",cs,[e("span",os,b(a.q.by),1),e("span",{class:R(["cq-status",c.value.cls])},b(c.value.lab),3)])])]),e("p",ds,[d[3]||(d[3]=e("b",null,"数据源",-1)),_(b(a.q.dataset),1)]),e("div",{class:"cq-answer",onClick:j},[a.q.ui==="chapter"?(r(),p(g,{key:0},[e("div",rs,[e("label",null,[d[5]||(d[5]=_("篇目 ",-1)),B(e("select",{class:"cq-select","onUpdate:modelValue":d[0]||(d[0]=q=>o.value=q)},[d[4]||(d[4]=e("option",{value:""},"— 选择篇目（130 篇）—",-1)),(r(!0),p(g,null,k(w.value,q=>(r(),p("optgroup",{key:q.label,label:q.label},[(r(!0),p(g,null,k(q.items,C=>(r(),p("option",{key:C.id,value:C.id},"卷"+b(C.volume)+" "+b(C.title),9,us))),128))],8,ps))),128))],512),[[H,o.value]])])]),e("div",{class:"cq-result",innerHTML:M.value},null,8,vs)],64)):a.q.ui==="figure"?(r(),p(g,{key:1},[e("div",bs,[e("label",null,[d[6]||(d[6]=_("人物 ",-1)),B(e("input",{class:"cq-input",list:"cq-fig-list","onUpdate:modelValue":d[1]||(d[1]=q=>u.value=q),placeholder:"输入姓名，如 项羽、孔子、卫青"},null,512),[[E,u.value]]),e("datalist",qs,[(r(!0),p(g,null,k(a.ctx.figures||[],q=>(r(),p("option",{key:q.id,value:q.name},null,8,hs))),128))])])]),e("div",{class:"cq-result",innerHTML:h.value},null,8,$s)],64)):a.q.ui==="state"?(r(),p(g,{key:2},[e("div",ms,[e("label",null,[d[8]||(d[8]=_("国 / 朝 ",-1)),B(e("select",{class:"cq-select","onUpdate:modelValue":d[2]||(d[2]=q=>i.value=q)},[d[7]||(d[7]=e("option",{value:""},"— 选择诸侯国或朝代（20 家）—",-1)),(r(!0),p(g,null,k(a.ctx.cq.cq6.lineages,q=>(r(),p("option",{key:q.id,value:q.id},b(q.polity)+" · "+b(q.name),9,gs))),128))],512),[[H,i.value]])])]),e("div",{class:"cq-result",innerHTML:v.value},null,8,ks),e("div",fs,[e("p",js,[d[9]||(d[9]=e("b",null,"都城缺口",-1)),_(b(a.ctx.cq.cq6.gap),1)])])],64)):(r(),p("div",{key:3,innerHTML:$.value},null,8,ys))])],10,as))}},ws={class:"main-container"},Cs={class:"sj-block cq-hero"},Ls={class:"ink-title"},Ms={key:0,class:"sj-note"},Bs={key:1,class:"sj-note"},Ts={class:"sj-note"},xs={class:"sj-stats"},Rs={class:"stat-pill"},Os={class:"stat-pill"},Hs={class:"stat-pill"},Ss={class:"stat-pill"},Es={class:"cq-nav"},Fs=["href"],Ns={class:"cq-anchor-no"},Vs={key:0,class:"sj-block"},As={class:"cq-list"},Ds={key:1,class:"sj-block"},Is={class:"cq-method"},zs={class:"sj-dim"},Us={__name:"CqPage",setup(a){const l=f(!1),s=f(""),n=f(null),o=f([]),u=D({cq:null,chapters:[],bodies:[],figures:[],idx:{fig:new Map,ev:new Map,bt:new Map,pl:new Map,ln:new Map,ch:new Map},labels:{role:{},kind:{},rel:{}}});function i(h,v){o.value=o.value.concat([{kind:h,id:v}])}function c(){o.value=o.value.slice(0,-1)}function w(){o.value=[]}function M(h){return L[h.status]||L.gap}return F(async()=>{try{const h=await I(),v=await fetch("./data/json/cq.json");if(!v.ok)throw new Error("能力问题数据缺失：cq.json");const $=await v.json();n.value=$,u.cq=$,u.chapters=h.catalog.chapters||[],u.bodies=h.catalog.bodies||[],u.figures=h.figures,u.idx=z(h),u.labels={role:x(h.schema,"roleCategory"),kind:x(h.schema,"eventKind"),rel:x(h.schema,"relationType")},l.value=!0}catch(h){s.value=String(h&&h.message||h)}}),(h,v)=>(r(),p(g,null,[T(N,{active:"cq"}),e("main",ws,[e("section",Cs,[e("h2",Ls,b(n.value?n.value.meta.title:"能力问题 · 作答台"),1),!l.value&&!s.value?(r(),p("p",Ms,"数据载入中……")):s.value?(r(),p("p",Bs,"数据载入失败："+b(s.value),1)):(r(),p(g,{key:2},[e("p",Ts,b(n.value.meta.subtitle),1),e("div",xs,[e("div",Rs,[e("b",null,b(n.value.meta.counts.total),1),v[2]||(v[2]=e("span",null,"能力问题",-1))]),e("div",Os,[e("b",null,b(n.value.meta.counts.answerable),1),v[3]||(v[3]=e("span",null,"站内可答",-1))]),e("div",Hs,[e("b",null,b(n.value.meta.counts.partial),1),v[4]||(v[4]=e("span",null,"部分可答",-1))]),e("div",Ss,[e("b",null,b(n.value.meta.counts.gap),1),v[5]||(v[5]=e("span",null,"数据待补",-1))])]),e("nav",Es,[(r(!0),p(g,null,k(n.value.questions,$=>(r(),p("a",{key:$.id,class:R(["cq-anchor",M($).cls]),href:"#"+$.id},[e("span",Ns,b($.id),1),_(b($.short||""),1)],10,Fs))),128))])],64))]),l.value?(r(),p("section",Vs,[e("div",As,[(r(!0),p(g,null,k(n.value.questions,$=>(r(),V(_s,{key:$.id,q:$,ctx:u,onOpen:v[0]||(v[0]=j=>i(j.kind,j.id))},null,8,["q","ctx"]))),128))])])):S("",!0),l.value?(r(),p("section",Ds,[v[6]||(v[6]=e("h2",{class:"ink-title"},"口径与方法",-1)),e("ul",Is,[(r(!0),p(g,null,k(n.value.meta.method,($,j)=>(r(),p("li",{key:j},b($),1))),128))]),e("p",zs,b(n.value.meta.sourceNote),1)])):S("",!0)]),T(A),T(G,{stack:o.value,idx:u.idx,labels:u.labels,onClose:w,onBack:c,onJump:v[1]||(v[1]=$=>i($.kind,$.id))},null,8,["stack","idx","labels"])],64))}};U(Us).mount("#app");
