# 《史记》深度本体论 · shiji-ontology

四轴七层正交本体 · 纯静态站 · 二十四史系列之一（系列第 1 部）

底本：中华书局点校本《史记》修订本（2014）；三家注：裴骃《集解》、司马贞《索隐》、张守节《正义》。

## 目录结构

```
shiji-ontology/
├── index.html                     导论·总览（版本体系 + 五体统计）
├── chapters.html                  篇目·五体（130 篇分类浏览）
├── ontology.html                  本体架构（4 轴 × 7 层 + 类 + 属性）
├── assets/
│   ├── style.css                  古籍风样式（米黄底 / 褐色双线 / 朱红点缀）
│   └── app.js                     三页渲染逻辑（SHIJI_APP）
└── data/
    ├── shiji-ontology-schema.js   本体规范（SHIJI_ONTOLOGY）
    └── shiji-data.js              数据（SHIJI_DATA：版本 + 五体 + 130 篇）
```

## 本地预览

```bash
cd shiji-ontology
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

## 部署到 GitHub Pages

1. 新建仓库并把本目录文件推送到 `main` 分支；
2. 仓库 Settings → Pages → Source 选 `main / (root)`；
3. 访问 `https://<用户名>.github.io/<仓库名>/`。

## 数据分层

- **本体规范** `data/shiji-ontology-schema.js`：定义 4 轴（A1 版本注疏 / A2 篇章体例 / A3 人物谱系 / A4 时代典制）、7 层（L0 元模型 … L6 外延）、27 个类、23 个对象属性与 5 组受控词表。
- **数据** `data/shiji-data.js`：12 种版本谱系、五体（12/10/8/30/70）、130 篇篇目（含卷次、提要、主要人物）。

## 当前进度（v0.1）

- [x] 版本体系：底本（修订本）+ 参校本与注疏参考共 12 种
- [x] 五体结构与 130 篇篇目清单（卷次 1–130 连续、体例计数校验通过）
- [x] 本体架构页与导论页

## 后续扩展（接口已预留）

- 人物（Person）、事件（Event）、战役（Battle）、地理（Place）、制度（Institution）实例
- 三家注条文（CommentaryText）与校勘异文（VariantReading）逐篇挂接
- 新增「版本阅读」「关系图谱」「专题深研」页
- 二十四史串联：每部史书复用同一 schema 与页面骨架，仅追加 `data/` 文件，由系列总页汇总
