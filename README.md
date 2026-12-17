# 《史记》深度本体论 · shiji-ontology

四轴七层正交本体 · 纯静态站 · 二十四史系列之一（系列第 1 部）

底本：中华书局点校本《史记》修订本（2014）；三家注：裴骃《集解》、司马贞《索隐》、张守节《正义》。

## 站点页面

- `index.html` 导论·总览：版本体系、五体结构、实体规模
- `chapters.html` 篇目·五体：130 篇分类浏览（本纪 / 表 / 书 / 世家 / 列传）
- `entities.html` 实体·索引：人物、关系图谱、事件、战役、地理、世系、跨史书对照，点开即看档案卡；「关系图谱」子页以力导向呈现 245 人的亲缘与事功网络，点节点即开档案卡
- `corpus.html` 版本阅读：百三十篇（另附序例 7 篇）逐篇阅读，仿《世说新语》本体论的版本阅读版式——子页签分「全本阅读器 / 百三十篇目录 / 版本源流与入藏状况」；正文四态单选（繁体白文 / 简体白文 / 白话今译 / 简白对照），另设 Kanripo 校本（繁、简二本）与序例七篇、影印·考订资料入口；三家注（集解·索隐·正义）可叠加按家显隐；配篇目/人物/事件检索与单篇前后翻篇
- `ontology.html` 本体架构：4 轴 × 7 层 + 类 + 对象属性 + 实例字段规范 + 能力问题
- `series.html` 系列串联：二十四史统一命名空间、跨史统一键（`sameAs` 锚点）落键统计、篇目级跨史对照、时代重叠说明

## 目录结构

```
shiji-ontology/
├── index.html
├── chapters.html
├── corpus.html                    版本阅读（多版本对读）
├── entities.html
├── ontology.html
├── series.html                     系列串联（二十四史跨史聚合）
├── corpus/texts/                  整卷正文（供整卷下载与离线对照）
│   ├── shiji_baiwen_tw.txt        白文本（维基文库本，繁体 130 篇）
│   ├── shiji_baiwen_cn.txt        白文本·简体（130 篇，繁转简）
│   ├── shiji_baiwen_zh.txt        白话今译（130 篇，逐段对应原文）
│   ├── shiji_kanripo_tw.txt       Kanripo 校本（繁体 130 篇）
│   ├── shiji_kanripo_cn.txt       Kanripo 校本·简体（130 篇，繁转简）
│   ├── shiji_sanjiazhu_tw.txt     三家注合编（繁体 137 篇，含序例 7 篇）
│   ├── shiji_sanjiazhu_cn.txt     三家注合编·简体（137 篇）
│   └── chapters/                  按篇拆分件 + index.json 篇目索引（阅读页按需取单篇）
├── sources/                       影印与考订资料（随站入库，可在线查阅下载）
│   ├── A_全文文本/                正文底本原始件（维基文库 / Kanripo 原始仓）
│   ├── B_影印复刻PDF/             史记·刻本复刻（武英殿本选印）8 册
│   ├── C_汇评本/                  史记评林（汇评本）残卷
│   └── D_影印善本/                史记索隐 7 册 · 史记志疑 24 册 · 史记探源 5 册
├── assets/
│   ├── style.css                  古籍风样式（米黄底 / 褐色双线 / 朱红点缀）
│   ├── app.js                     六页渲染逻辑（SHIJI_APP：含力导向关系图谱与异步 JSON 加载）
│   └── vendor/opencc-t2cn.js      OpenCC 繁转简（Apache-2.0）
└── data/
    ├── shiji-ontology-schema.js   本体规范（SHIJI_ONTOLOGY）
    ├── shiji-data.js              主干数据（SHIJI_DATA：12 种版本 + 五体 + 130 篇）
    ├── shiji-figures-1.js         人物卷一 上古—春秋（sjp001–sjp079）
    ├── shiji-figures-2.js         人物卷二 战国—秦（sjp080–sjp148）
    ├── shiji-figures-3.js         人物卷三 秦末—西汉（sjp149–sjp245）
    ├── shiji-events.js            事件 + 战役 + 地理 + 世系 + 跨史对照
    ├── shiji-corpus-manifest.js   语料清单（SHIJI_CORPUS：入库正文 + 影印资料）
    └── json/                      JSON 主数据源（页面经 fetch 加载；data/*.js 为同源离线兜底副本）
        ├── schema.json  catalog.json
        ├── figures.json  events.json
        └── series.json            二十四史统一命名空间、跨史槽位与重叠说明
```

## 正文语料

正文以「数据/页面分离」方式接入：`corpus/texts/*.txt` 存整卷正文，`corpus/texts/chapters/<版本>/<篇id>.txt`
存按篇拆分件（由 `research/split_corpus.py` 生成），阅读页按需只取当前篇，慢链路下亦可秒开；
格式为逐行的 `@@CH@<篇id>@<篇题>` / `@@Q@@引文` / `@@TB@@表格` / 普通段落。语料由
`research/build_corpus.py` 从 `shiji-corpus/` 下的原始下载件清洗生成（Kanripo 校本剔除 org/mandoku
标记与校记行、还原段落）；三家注由 `research/build_sanjiazhu.py` 依公开电子整理本合编入库，十表表体以原表格入篇。

十表（sj013–sj022）表体在含表诸本中均已齐备：白文本、白话本原有的 sj014–sj019 缺表，已由
`research/fill_tables.py` 从三家注同源本去注补入（表体结构与站内既有 sj013/sj020/sj021/sj022 同源同格式），
简体本（白文、Kanripo 校本、三家注三本）由 `research/build_cn.js` 经站内 OpenCC 重新转换。

| 版本 | 性质 | 篇数 | 字数 | 说明 |
| --- | --- | --- | --- | --- |
| 白文本（维基文库本） | 整理本·白文（繁体） | 130 | 约 70 万 | 段落完整、篇题分明，十表表体齐备，通读底本 |
| 白文本·简体 | 整理本·白文（简体） | 130 | 约 70 万 | 繁体白文经 OpenCC 繁转简，逐段对应 |
| 白话今译 | 今译本·白话（本站自产） | 130 | 约 92 万 | 逐段今译，与原文段序一一对齐，可独立通读或对照，表体照录 |
| Kanripo 校本 | 整理本·校本（繁体） | 130 | 约 75 万 | 逐句录入并附校记来源，供对读 |
| Kanripo 校本·简体 | 整理本·校本（简体） | 130 | 约 75 万 | 繁体校本经 OpenCC 繁转简，逐段对应 |
| 三家注合编（繁体） | 注疏本·合编 | 137 | 约 134 万 | 正文逐句夹注，十表表体入篇，注文依集解/索隐/正义分家显隐，另附序例 7 篇 |
| 三家注合编·简体 | 注疏本·合编（简体） | 137 | 约 134 万 | 繁体三家注本经 OpenCC 繁转简，逐段对应 |

影印与考订资料（史记评林·汇评本残卷、史记索隐、史记志疑、史记探源、刻本复刻）已随站入库，存于
`shiji-ontology/sources/`，并在 `corpus.html`「影印与考订资料」栏逐件挂出在线查阅与下载入口；
《史记会注考证》与今注今译未获可入库文本，仅列目。残缺者按实况标注：刻本复刻经考定为武英殿本《史记》
选印件，8 册合计可读约 90 页（第 4 册文件损坏、页数无从考），评林仅存卷四十；二者均不作补配。

## 本地预览

```bash
cd shiji-ontology
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

> 数据层经 `fetch` 加载 JSON，请以 HTTP 服务打开；直接 `file://` 打开时页面会回退到 `data/*.js` 离线副本，功能可用、`sameAs` 等增强字段除外。

## 部署到 GitHub Pages

1. 推送本目录到 `main` 分支；
2. 仓库 Settings → Pages → Source 选 `main / (root)`；
3. 访问 `https://<用户名>.github.io/<仓库名>/`。

## 数据分层与计数

- **本体规范** `shiji-ontology-schema.js`：4 轴（A1 版本注疏 / A2 篇章体例 / A3 人物谱系 / A4 时代典制）、7 层（L0 元模型 … L6 外延）、27 个类、30 条属性（25 条对象属性）与 7 组受控词表；并含跨史书命名空间与实例字段规范。
- **主干** `shiji-data.js`：12 种版本谱系、五体（12/10/8/30/70）、130 篇篇目。
- **人物** 245 位：按时代分三卷；每位含身分、生卒、籍贯、出处篇目（role 分 main / support / minor）、亲属、关系、事件与跨史书对照。
- **事件** 63 起、**战役** 17 场、**地理** 35 处、**世系** 20 系、**跨史书对照** 10 组。
- **跨史统一键** `sameAs`：人物 / 事件 / 战役 / 地理 / 世系五类共 380 项实体全部落键（245 + 63 + 17 + 35 + 20），键值即 `globalKey`。
- **数据分层**：`data/json/*.json` 为唯一真源，页面经 `fetch` 加载；`data/*.js` 为同源离线兜底副本（由 `research/export_data.js` 生成），供 `file://` 直开与校验脚本使用。

## 跨史书统一命名空间

实体全局锚点用 `globalKey`，形如 `figure:xiangyu`、`event:hongmenyan`、`battle:gaixia`，并以同值 `sameAs` 声明跨史统一键；史书前缀 `sj_`（史记）、`hs_`（汉书）、`hhs_`（后汉书）、`sgz_`（三国志），槽位与重叠说明见 `data/json/series.json`。`crossRefs` 记录他书对应篇目，`crossBookMap` 记录篇目级对照。四史共用同一套坐标与键，他史同指实体引用同键即自动挂接成图。

《史记》叙事下限止于汉武帝太初年间，与《后汉书》《三国志》人物无时代重叠；可跨史同指者主要是与《汉书》对应的秦末至西汉人物，及同名地名与制度，故 `sameAs` 为锚点声明（他史子站建成即合并节点），而非对他书实体的引用。

## 实体 ID 规范

| 类型 | 前缀 | 示例 |
| --- | --- | --- |
| 篇目 | `sj0xx` | `sj008`（高祖本纪） |
| 人物 | `sjp###` | `sjp158`（刘邦） |
| 事件 | `sje###` | `sje053`（鸿门宴） |
| 战役 | `sjb###` | `sjb015`（垓下之战） |
| 地理 | `sjg###` | `sjg021`（垓下） |
| 世系 | `sjl###` | `sjl017`（汉室） |
