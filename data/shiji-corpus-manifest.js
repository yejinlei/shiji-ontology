/* ============================================================
 * 《史记》深度本体论 · 语料库清单（corpus-manifest）
 * 供 corpus.html 多版本对读与影印资料查阅使用。
 * texts 中的 file 指向 corpus/texts/ 下的正文文件；
 * materials 中的 files 指向 sources/ 下的影印/资料件（随站入库）。
 * 正文格式：@@CH@<篇id>@<篇题> 起篇，@@Q@@ 引文，@@TB@@ 表格，其余为段落。
 * ============================================================ */
const SHIJI_CORPUS = {
  updated: '2026-12-15',
  note: '《史记》公开语料与影印资料。正文两本均为白文（无三家注），许可属公有领域；影印件已随站入库，可就地查阅与下载。',

  /* ---- 已入库、可在站内逐篇阅读的版本 ---- */
  texts: [
    {
      id: 'baiwen',
      title: '史记·白文本（维基文库本）',
      abbr: '白文本',
      lang: 'zh-Hant',
      file: 'corpus/texts/shiji_baiwen_tw.txt',
      units: 130,
      chars: 613756,
      kind: '整理本（白文无注）',
      dynasty: '现代录入本',
      editor: '维基文库/公开电子本',
      source: '维基文库《史記》及同源公开电子本（繁体），凡百三十篇',
      note: '白文无注，段落完整、篇题分明，最便通读；「表」篇保留原表格。',
      license: '公有领域（PD-old）',
      primary: true
    },
    {
      id: 'baiwen_cn',
      title: '史记·白文本（简体）',
      abbr: '简体白文',
      lang: 'zh-Hans',
      file: 'corpus/texts/shiji_baiwen_cn.txt',
      units: 130,
      chars: 613756,
      kind: '整理本（白文无注·简体）',
      dynasty: '现代录入本',
      editor: '据白文本排版自动繁转简',
      source: '以站内白文本为底，经 OpenCC tw→cn 转换',
      note: '简体白文，与繁体白文本逐段对应，便于简体环境通读；「表」篇保留原表格。',
      license: '公有领域（PD-old）',
      primary: false
    },
    {
      id: 'zh',
      title: '史记·白话今译',
      abbr: '白话本',
      lang: 'zh-Hans',
      file: 'corpus/texts/shiji_baiwen_zh.txt',
      units: 130,
      chars: 836912,
      kind: '今译本（白话·本站自产）',
      dynasty: '现代今译',
      editor: '本站组织今译',
      source: '据站内白文本逐段今译，段段对应原文',
      note: '百三十篇逐段今译白话，与原文段序一一对齐，可独立通读，也可在原文下逐段对照。专名保留原文用字，「表」篇表格照录。',
      license: '本站自产，供研究通读使用',
      primary: false
    },
    {
      id: 'kanripo',
      title: '史记·Kanripo 校本',
      abbr: 'Kanripo本',
      lang: 'zh-Hant',
      file: 'corpus/texts/shiji_kanripo_tw.txt',
      units: 130,
      chars: 785792,
      kind: '整理本（校本，附校记来源）',
      dynasty: '现代录入本',
      editor: 'Kanripo 汉籍リポジトリ（KR2a0001）',
      source: 'Kanripo KR2a0001《史記》，base edition = tls',
      note: '逐句录入并附「篇.段.句」编号与中华书局1959、王利器、泷川资言、Nienhauser 等参校出处，可与他本对读。',
      license: 'CC BY-SA / Kanripo 开放文本',
      primary: false
    }
  ],

  /* ---- 已随站入库的影印与考订资料 ---- */
  materials: [
    {
      id: "pinglin",
      title: "史记评林（汇评本）",
      author: "明·凌稚隆 辑评",
      form: "DJVU 影印",
      extent: "存卷四十（楚世家）",
      size: "2.5 MB",
      edition: "明万历吴兴凌氏自刊本",
      source: "古籍数字化公开件（gxdq）",
      status: "partial",
      hosted: true,
      files: [
        { label: "史记评林_卷四十_凌稚隆辑_gxdq.djvu", path: "sources/C_汇评本/史记评林_卷四十_凌稚隆辑_gxdq.djvu" },
      ],
      note: "又名《百五十家评史记》，汇集万历以前近150家评语，为「汇评本」代表。今仅获残卷影印（存卷四十），已随站入库。"
    },
    {
      id: "suoyin",
      title: "史记索隐",
      author: "唐·司马贞 撰",
      form: "PDF 影印",
      extent: "全 7 册",
      size: "36.3 MB",
      edition: "影印本（单行本）",
      source: "古籍数字化公开件（gxdq）",
      status: "facsimile",
      hosted: true,
      files: [
        { label: "史记索隐_司马贞_第1册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记索隐_司马贞_第1册.pdf" },
        { label: "史记索隐_司马贞_第2册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记索隐_司马贞_第2册.pdf" },
        { label: "史记索隐_司马贞_第3册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记索隐_司马贞_第3册.pdf" },
        { label: "史记索隐_司马贞_第4册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记索隐_司马贞_第4册.pdf" },
        { label: "史记索隐_司马贞_第5册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记索隐_司马贞_第5册.pdf" },
        { label: "史记索隐_司马贞_第6册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记索隐_司马贞_第6册.pdf" },
        { label: "史记索隐_司马贞_第7册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记索隐_司马贞_第7册.pdf" },
      ],
      note: "三家注之一，单行本影印全 7 册，可与正文对照考释。"
    },
    {
      id: "zhiyi",
      title: "史记志疑",
      author: "清·梁玉绳 撰",
      form: "PDF 影印",
      extent: "全 24 册",
      size: "64.9 MB",
      edition: "影印本",
      source: "古籍数字化公开件（gxdq）",
      status: "facsimile",
      hosted: true,
      files: [
        { label: "史记志疑_梁玉绳_第1册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第1册.pdf" },
        { label: "史记志疑_梁玉绳_第2册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第2册.pdf" },
        { label: "史记志疑_梁玉绳_第3册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第3册.pdf" },
        { label: "史记志疑_梁玉绳_第4册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第4册.pdf" },
        { label: "史记志疑_梁玉绳_第5册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第5册.pdf" },
        { label: "史记志疑_梁玉绳_第6册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第6册.pdf" },
        { label: "史记志疑_梁玉绳_第7册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第7册.pdf" },
        { label: "史记志疑_梁玉绳_第8册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第8册.pdf" },
        { label: "史记志疑_梁玉绳_第9册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第9册.pdf" },
        { label: "史记志疑_梁玉绳_第10册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第10册.pdf" },
        { label: "史记志疑_梁玉绳_第11册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第11册.pdf" },
        { label: "史记志疑_梁玉绳_第12册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第12册.pdf" },
        { label: "史记志疑_梁玉绳_第13册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第13册.pdf" },
        { label: "史记志疑_梁玉绳_第14册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第14册.pdf" },
        { label: "史记志疑_梁玉绳_第15册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第15册.pdf" },
        { label: "史记志疑_梁玉绳_第16册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第16册.pdf" },
        { label: "史记志疑_梁玉绳_第17册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第17册.pdf" },
        { label: "史记志疑_梁玉绳_第18册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第18册.pdf" },
        { label: "史记志疑_梁玉绳_第19册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第19册.pdf" },
        { label: "史记志疑_梁玉绳_第20册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第20册.pdf" },
        { label: "史记志疑_梁玉绳_第21册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第21册.pdf" },
        { label: "史记志疑_梁玉绳_第22册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第22册.pdf" },
        { label: "史记志疑_梁玉绳_第23册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第23册.pdf" },
        { label: "史记志疑_梁玉绳_第24册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记志疑_梁玉绳_第24册.pdf" },
      ],
      note: "清人考订《史记》用力最深之作，逐条纠驳史事与文字。"
    },
    {
      id: "tanyuan",
      title: "史记探源",
      author: "清·崔适 撰",
      form: "PDF 影印",
      extent: "全 5 册",
      size: "10.6 MB",
      edition: "影印本",
      source: "古籍数字化公开件（gxdq）",
      status: "facsimile",
      hosted: true,
      files: [
        { label: "史记探源_崔适_第1册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记探源_崔适_第1册.pdf" },
        { label: "史记探源_崔适_第2册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记探源_崔适_第2册.pdf" },
        { label: "史记探源_崔适_第3册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记探源_崔适_第3册.pdf" },
        { label: "史记探源_崔适_第4册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记探源_崔适_第4册.pdf" },
        { label: "史记探源_崔适_第5册.pdf", path: "sources/D_影印善本/gxdq_史记研究/史记探源_崔适_第5册.pdf" },
      ],
      note: "今文经学视角辨《史记》窜乱，为疑古一派代表作。"
    },
    {
      id: "vbooks",
      title: "史记·刻本复刻",
      author: "汉·司马迁 撰",
      form: "PDF 影印",
      extent: "8 册",
      size: "11 MB",
      edition: "刻本复刻（vBooks）",
      source: "vBooks 公开复刻件",
      status: "facsimile",
      hosted: true,
      files: [
        { label: "vBooks_01.pdf", path: "sources/B_影印复刻PDF/vBooks_史记_刻本复刻/vBooks_01.pdf" },
        { label: "vBooks_02.pdf", path: "sources/B_影印复刻PDF/vBooks_史记_刻本复刻/vBooks_02.pdf" },
        { label: "vBooks_03.pdf", path: "sources/B_影印复刻PDF/vBooks_史记_刻本复刻/vBooks_03.pdf" },
        { label: "vBooks_04.pdf", path: "sources/B_影印复刻PDF/vBooks_史记_刻本复刻/vBooks_04.pdf" },
        { label: "vBooks_05.pdf", path: "sources/B_影印复刻PDF/vBooks_史记_刻本复刻/vBooks_05.pdf" },
        { label: "vBooks_06.pdf", path: "sources/B_影印复刻PDF/vBooks_史记_刻本复刻/vBooks_06.pdf" },
        { label: "vBooks_07.pdf", path: "sources/B_影印复刻PDF/vBooks_史记_刻本复刻/vBooks_07.pdf" },
        { label: "vBooks_08.pdf", path: "sources/B_影印复刻PDF/vBooks_史记_刻本复刻/vBooks_08.pdf" },
      ],
      note: "旧刻本影印复刻 8 册，可据以见古刻行款。"
    },
    {
      id: "kaozheng",
      title: "史记会注考证",
      author: "日·泷川资言 考证",
      form: "未见全文",
      extent: "—",
      size: "—",
      edition: "上海古籍出版社 2015（8册）",
      source: "公开渠道仅有网盘/试读，未获可入库文本",
      status: "absent",
      hosted: false,
      files: [],
      note: "集三家注之后之集大成者。未获授权全文，仅列目以志待补。"
    },
    {
      id: "jinzhu",
      title: "今注今译一套",
      author: "—",
      form: "未见全文",
      extent: "—",
      size: "—",
      edition: "—",
      source: "未获",
      status: "absent",
      hosted: false,
      files: [],
      note: "现代注释译本（如中华书局《史记》全本全注全译），属在版权作品，未入库。"
    },
  ],

  /* ---- 版本状态词表（与本体 schema 对齐） ---- */
  statusVocab: [
    { id: 'readable', label: '全文入库', desc: '已在站内接入逐篇阅读' },
    { id: 'partial', label: '残卷入藏', desc: '仅获部分卷次或残卷，影印件已随站入库' },
    { id: 'facsimile', label: '影印入藏', desc: '影印件已随站入库，可在线查阅与下载' },
    { id: 'absent', label: '未获', desc: '未获可入库文本' }
  ]
};
