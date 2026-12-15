/* ============================================================
 * 《史记》深度本体论 · 语料库清单（corpus-manifest）
 * 由 research/build_corpus.py 生成，供 corpus.html 多版本对读使用。
 * texts 中的 file 指向 corpus/texts/ 下的正文文件；
 * 正文格式：@@CH@<篇id>@<篇题> 起篇，@@Q@@ 引文，@@TB@@ 表格，其余为段落。
 * ============================================================ */
const SHIJI_CORPUS = {
  updated: '2026-12-15',
  note: '《史记》公开语料与影印资料。正文两本均为白文（无三家注），许可属公有领域；影印本仅列目与来源，未随站发布全文。',

  /* ---- 已入库、可在站内逐篇阅读的版本 ---- */
  texts: [
    {
      id: 'baiwen',
      title: '史记·白文本（维基文库本）',
      abbr: '白文本',
      lang: 'zh-Hant',
      file: 'corpus/texts/shiji_baiwen_tw.txt',
      units: 130,
      chars: 671168,
      kind: '整理本（白文无注）',
      dynasty: '现代录入本',
      editor: '维基文库/公开电子本',
      source: '维基文库《史記》及同源公开电子本（繁体），凡百三十篇',
      note: '白文无注，段落完整、篇题分明，最便通读；「表」篇保留原表格。',
      license: '公有领域（PD-old）',
      primary: true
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

  /* ---- 已下载、以影印件形式保存的资料（本页仅列目与来源） ---- */
  materials: [
    {
      id: 'pinglin',
      title: '史记评林（汇评本）',
      author: '明·凌稚隆 辑评',
      form: 'DJVU 影印',
      extent: '存卷四十（楚世家）',
      size: '2.4 MB',
      edition: '明万历吴兴凌氏自刊本',
      source: '古籍数字化公开件（gxdq）',
      status: 'partial',
      note: '又名《百五十家评史记》，汇集万历以前近150家评语，为「汇评本」代表。今仅获卷一至卷三十以外之残卷影印，未成全帙。'
    },
    {
      id: 'suoyin',
      title: '史记索隐',
      author: '唐·司马贞 撰',
      form: 'PDF 影印',
      extent: '全 7 册',
      size: '36.3 MB',
      edition: '影印本',
      source: '古籍数字化公开件（gxdq）',
      status: 'facsimile',
      note: '三家注之一，单行本影印，可与正文对照考释。'
    },
    {
      id: 'zhiyi',
      title: '史记志疑',
      author: '清·梁玉绳 撰',
      form: 'PDF 影印',
      extent: '全 24 册',
      size: '64.9 MB',
      edition: '影印本',
      source: '古籍数字化公开件（gxdq）',
      status: 'facsimile',
      note: '清人考订《史记》用力最深之作，逐条纠驳史事与文字。'
    },
    {
      id: 'tanyuan',
      title: '史记探源',
      author: '清·崔适 撰',
      form: 'PDF 影印',
      extent: '全 5 册',
      size: '10.6 MB',
      edition: '影印本',
      source: '古籍数字化公开件（gxdq）',
      status: 'facsimile',
      note: '今文经学视角辨《史记》窜乱，为疑古一派代表作。'
    },
    {
      id: 'vbooks',
      title: '史记·刻本复刻',
      author: '汉·司马迁 撰',
      form: 'PDF 影印',
      extent: '6 册',
      size: '6.3 MB',
      edition: '刻本复刻（vBooks）',
      source: 'vBooks 公开复刻件',
      status: 'facsimile',
      note: '旧刻本影印复刻，可据以见古刻行款。'
    },
    {
      id: 'kaozheng',
      title: '史记会注考证',
      author: '日·泷川资言 考证',
      form: '未见全文',
      extent: '—',
      size: '—',
      edition: '上海古籍出版社 2015（8册）',
      source: '公开渠道仅有网盘/试读，未获可入库文本',
      status: 'absent',
      note: '集三家注之后之集大成者。未获授权全文，仅列目以志待补。'
    },
    {
      id: 'jinzhu',
      title: '今注今译一套',
      author: '—',
      form: '未见全文',
      extent: '—',
      size: '—',
      edition: '—',
      source: '未获',
      status: 'absent',
      note: '现代注释译本（如中华书局《史记》全本全注全译），属在版权作品，未入库。'
    }
  ],

  /* ---- 版本状态词表（与本体 schema 对齐） ---- */
  statusVocab: [
    { id: 'readable', label: '全文入库', desc: '已在站内接入逐篇阅读' },
    { id: 'partial', label: '部分入库', desc: '仅获部分卷次或残卷' },
    { id: 'facsimile', label: '仅影印', desc: '仅存影印件，无整理文本' },
    { id: 'absent', label: '未获', desc: '未获可入库文本' }
  ]
};
