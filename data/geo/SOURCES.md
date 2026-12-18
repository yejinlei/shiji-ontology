# 历史地图数据来源与许可

本站「时空」一层的疆域轮廓数据取自开源项目 **江山时序 Jiangshan Atlas**
（<https://github.com/DeanChensj/jiangshan-map>），按阶段快照存放于本目录各子目录。

## 收录范围

- **政权疆域轮廓（polity）**：GPL-3.0。以 aourednik/historical-basemaps 为起点，此后依据史籍手工重绘。
- **周边政权（neighbors.geojson）**：公有领域数据（现代周边国家参考）。
- **古地名对照（topics/places.json）**、**疆域校订说明（topics/dynasty_notes.json）**：GPL-3.0，本项目依据史籍整理。
- **史料来源索引（sources/\*.json）**：GPL-3.0，索引体例，指向史籍卷次与维基文库原文。

## 未收录

- **郡 / 州 / 府级边界**：江山时序该图层源自 **CHGIS V6** 与 **Robert M. Hartwell China Historical GIS**，
  不适用 GPL-3.0，仅限学术、非商业用途且不得再分发，**本站不予收录、不作转载**。
  确需使用者请至 Harvard Dataverse 的 CHGIS 官方渠道按其条款获取，引用格式：
  *CHGIS, Version: 6. © Fairbank Center for Chinese Studies of Harvard University and the
  Center for Historical Geographical Studies at Fudan University, 2016.*

## 使用说明

- 疆域与政区边界均为**示意性近似**，并非测绘成果，不得作为精确或权威依据引用。
- 复用本站政权疆域图层时，请注明「江山时序 Jiangshan Atlas」并附仓库地址。
- 数据仅覆盖公元前 403 年（三家分晋）以降；《史记》所记五帝、夏、商、西周部分不在其范围内，
  该段地理信息由本站依据史籍自建，与 CHGIS V6 点位互校后随 `data/json/places.json` 下发（库内为 `place_norm` 表）。

## 后处理记录

- 坐标精度核查：源数据小数点后最多 2 位（约 1 公里级），已无压缩空间，站内 polity 层实际体量约 11.4 MB，按需单文件加载。
- `s_donghan_e1`、`s_donghan_e2` 两条快照原始数据未标年份与说明，已据同阶段相邻快照推定并标注 `captionProvenance: 推定`。
