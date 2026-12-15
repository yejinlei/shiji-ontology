/**
 * 《史记》深度本体论 · 人物实体数据 · 卷二（A3 人物谱系轴 · L5）
 * 底本：中华书局点校本《史记》修订本（2014）
 * 卷次：战国 · 秦（sjp080–sjp148）
 * ID 规范：sjp###；跨史书锚点 globalKey 形如 figure:<slug>。
 */
const SHIJI_FIGURES_2 = [

/* ============ 一、战国（sjp080–sjp123） ============ */
{ id:'sjp080', name:'魏文侯', style:null, alias:['魏斯'], role:'feudalLord', era:'战国', birth:null, death:'前396', nativePlace:'魏', title:'诸侯', globalKey:'figure:weiwenhou',
  chapters:[{id:'sj044',role:'main'}],
  kin:[], relations:[{type:'sovereign',target:null,label:'师事卜子夏、段干木，任西门豹'}], events:[], crossRefs:[],
  note:'战国初魏之强君，开霸业。' },

{ id:'sjp081', name:'赵武灵王', style:'雍', alias:['赵雍'], role:'feudalLord', era:'战国', birth:null, death:'前295', nativePlace:'赵', title:'诸侯', globalKey:'figure:zhaowulingwang',
  chapters:[{id:'sj043',role:'main'}],
  kin:[], relations:[], events:['sje024'], crossRefs:[],
  note:'胡服骑射，拓地北疆。' },

{ id:'sjp082', name:'燕昭王', style:'职', alias:['姬职','燕昭'], role:'feudalLord', era:'战国', birth:null, death:'前279', nativePlace:'燕', title:'诸侯', globalKey:'figure:yanzhaowang',
  chapters:[{id:'sj034',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp083',label:'筑黄金台招乐毅'}], events:['sje025'], crossRefs:[],
  note:'招贤纳士，筑黄金台，伐齐复仇。' },

{ id:'sjp083', name:'乐毅', style:null, alias:['乐卿'], role:'general', era:'战国', birth:null, death:null, nativePlace:'灵寿', title:'上将军', globalKey:'figure:yueyi',
  chapters:[{id:'sj080',role:'main'}],
  kin:[], relations:[{type:'sovereign',target:'sjp082',label:'为燕昭王将'},{type:'enemy',target:'sjp132',label:'下齐七十余城'}], events:['sje025'], crossRefs:[],
  note:'连下齐七十余城，报书《报燕惠王书》。' },

{ id:'sjp084', name:'韩非', style:'非', alias:['韩非子'], role:'literati', era:'战国', birth:'约前280', death:'前233', nativePlace:'韩', title:'公子', globalKey:'figure:hanfei',
  chapters:[{id:'sj063',role:'support'}],
  kin:[], relations:[{type:'master',target:'sjp100',label:'师事荀子'},{type:'enemy',target:'sjp142',label:'为李斯所谗，死于狱'},{type:'rival',target:'sjp142',label:'同门相忌'}], events:[], crossRefs:[],
  note:'法家集大成者，著《韩非子》。' },

{ id:'sjp085', name:'齐威王', style:'因齐', alias:['田因齐'], role:'feudalLord', era:'战国', birth:null, death:'前320', nativePlace:'齐', title:'诸侯', globalKey:'figure:qiweiwang',
  chapters:[{id:'sj046',role:'support'},{id:'sj032',role:'minor'}],
  kin:[{target:'sjp132',label:'子'}], relations:[{type:'sovereign',target:null,label:'用邹忌、田忌、孙膑'}], events:[], crossRefs:[],
  note:'齐国中兴，一鸣惊人之主。' },

{ id:'sjp086', name:'庄子', style:'子休', alias:['庄周','南华真人'], role:'literati', era:'战国', birth:'约前369', death:'约前286', nativePlace:'蒙', title:'漆园吏', globalKey:'figure:zhuangzi',
  chapters:[{id:'sj063',role:'support'}],
  kin:[], relations:[{type:'master',target:'sjp071',label:'承老子道家之学'}], events:[], crossRefs:[],
  note:'道家宗师，著《庄子》。' },

{ id:'sjp087', name:'孙膑', style:null, alias:['孙伯灵'], role:'general', era:'战国', birth:null, death:null, nativePlace:'阿鄄', title:'军师', globalKey:'figure:sunbin',
  chapters:[{id:'sj065',role:'main'}],
  kin:[{target:'sjp063',label:'后裔'}], relations:[{type:'enemy',target:'sjp089',label:'膑刑之仇'},{type:'sovereign',target:'sjp085',label:'为齐军师'}], events:['sje026','sje027'], crossRefs:[],
  note:'围魏救赵、马陵之战，著《孙膑兵法》。' },

{ id:'sjp088', name:'吴起', style:null, alias:['吴子'], role:'general', era:'战国', birth:null, death:'前381', nativePlace:'卫', title:'令尹', globalKey:'figure:wuqi',
  chapters:[{id:'sj065',role:'main'}],
  kin:[], relations:[{type:'master',target:'sjp072',label:'受业于曾申，传《左传》'},{type:'enemy',target:null,label:'变法树敌，为楚贵戚所射杀'}], events:[], crossRefs:[],
  note:'历仕鲁、魏、楚，著《吴子》。' },

{ id:'sjp089', name:'庞涓', style:null, alias:null, role:'general', era:'战国', birth:null, death:'前341', nativePlace:'魏', title:'将军', globalKey:'figure:pangjuan',
  chapters:[{id:'sj065',role:'support'}],
  kin:[], relations:[{type:'enemy',target:'sjp087',label:'忌其才而膑之，终败死于马陵'},{type:'rival',target:'sjp087',label:'同门相害'}], events:['sje026','sje027'], crossRefs:[],
  note:'忌孙膑之才，终败死马陵道。' },

{ id:'sjp090', name:'商鞅', style:'卫鞅', alias:['公孙鞅','卫鞅','商君'], role:'general', era:'战国', birth:'约前390', death:'前338', nativePlace:'卫', title:'大良造', globalKey:'figure:shangyang',
  chapters:[{id:'sj068',role:'main'},{id:'sj005',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp124',label:'佐秦孝公变法'}], events:['sje028'], crossRefs:[],
  note:'两次变法，秦国富强，终车裂。' },

{ id:'sjp091', name:'苏秦', style:'季子', alias:['苏子'], role:'diplomat', era:'战国', birth:null, death:'前284', nativePlace:'东周洛阳', title:'纵约长', globalKey:'figure:suqin',
  chapters:[{id:'sj069',role:'main'}],
  kin:[{target:'sjp092',label:'同门'}], relations:[{type:'master',target:null,label:'师事鬼谷先生'},{type:'ally',target:null,label:'合纵六国以抗秦'},{type:'rival',target:'sjp092',label:'合纵连横相争'}], events:['sje029'], crossRefs:[],
  note:'佩六国相印，合纵抗秦。' },

{ id:'sjp092', name:'张仪', style:null, alias:['张子'], role:'diplomat', era:'战国', birth:null, death:'前309', nativePlace:'魏', title:'相', globalKey:'figure:zhangyi',
  chapters:[{id:'sj070',role:'main'}],
  kin:[{target:'sjp091',label:'同门'}], relations:[{type:'sovereign',target:'sjp134',label:'相秦惠文王'},{type:'rival',target:'sjp091',label:'连横破合纵'},{type:'enemy',target:'sjp133',label:'欺楚怀王，绝齐'}] , events:['sje030'], crossRefs:[],
  note:'连横事秦，欺楚绝齐。' },

{ id:'sjp093', name:'樗里子', style:'疾', alias:['严君疾','樗里疾'], role:'general', era:'战国', birth:null, death:'前300', nativePlace:'秦', title:'相', globalKey:'figure:chulizi',
  chapters:[{id:'sj071',role:'main'}],
  kin:[{target:'sjp134',label:'弟'}], relations:[], events:[], crossRefs:[],
  note:'秦惠文王异母弟，号智囊。' },

{ id:'sjp094', name:'甘茂', style:null, alias:null, role:'general', era:'战国', birth:null, death:null, nativePlace:'下蔡', title:'左丞相', globalKey:'figure:ganmao',
  chapters:[{id:'sj071',role:'main'}],
  kin:[{target:'sjp095',label:'祖'}], relations:[{type:'sovereign',target:'sjp135',label:'佐秦武王拔宜阳'}], events:['sje031'], crossRefs:[],
  note:'拔宜阳，后奔齐、楚。' },

{ id:'sjp095', name:'甘罗', style:null, alias:['甘罗君'], role:'diplomat', era:'战国', birth:null, death:null, nativePlace:'下蔡', title:'上卿', globalKey:'figure:ganluo',
  chapters:[{id:'sj071',role:'support'}],
  kin:[{target:'sjp094',label:'后裔'}], relations:[{type:'sovereign',target:'sjp127',label:'事吕不韦，十二岁为使'}], events:[], crossRefs:[],
  note:'十二岁为上卿，说赵割五城。' },

{ id:'sjp096', name:'魏冉', style:null, alias:['穰侯'], role:'general', era:'战国', birth:null, death:null, nativePlace:'秦', title:'相', globalKey:'figure:weiran',
  chapters:[{id:'sj072',role:'main'}],
  kin:[{target:'sjp125',label:'舅'},{target:'sjp128',label:'族亲'}], relations:[{type:'sovereign',target:'sjp125',label:'相秦昭襄王，四任相国'}], events:[], crossRefs:[],
  note:'宣太后之弟，穰侯，屡为秦相。' },

{ id:'sjp097', name:'白起', style:null, alias:['公孙起','武安君'], role:'general', era:'战国', birth:null, death:'前257', nativePlace:'郿', title:'武安君', globalKey:'figure:baiqi',
  chapters:[{id:'sj073',role:'main'}],
  kin:[], relations:[{type:'sovereign',target:'sjp125',label:'事秦昭襄王'},{type:'enemy',target:'sjp129',label:'长平坑赵卒四十万'}], events:['sje032'], crossRefs:[],
  note:'战国名将，长平之战坑赵卒。' },

{ id:'sjp098', name:'王翦', style:null, alias:null, role:'general', era:'秦', birth:null, death:null, nativePlace:'频阳', title:'将军', globalKey:'figure:wangjian',
  chapters:[{id:'sj073',role:'main'}],
  kin:[{target:'sjp148',label:'孙'}], relations:[{type:'sovereign',target:'sjp126',label:'为秦灭楚、赵'},{type:'enemy',target:'sjp117',label:'以反间除李牧'}], events:['sje033'], crossRefs:[],
  note:'灭赵、楚，秦并天下之首功。' },

{ id:'sjp099', name:'孟子', style:'轲', alias:['孟轲','亚圣'], role:'confucian', era:'战国', birth:'约前372', death:'约前289', nativePlace:'邹', title:'亚圣', globalKey:'figure:mengzi',
  chapters:[{id:'sj074',role:'main'}],
  kin:[], relations:[{type:'master',target:'sjp072',label:'受业子思之门人'}], events:[], crossRefs:[],
  note:'儒家亚圣，倡仁政王道。' },

{ id:'sjp100', name:'荀子', style:'卿', alias:['荀卿','孙卿'], role:'confucian', era:'战国', birth:'约前313', death:'约前238', nativePlace:'赵', title:'兰陵令', globalKey:'figure:xunzi',
  chapters:[{id:'sj074',role:'main'}],
  kin:[], relations:[{type:'master',target:'sjp072',label:'承孔门后学'},{type:'master',target:'sjp084',label:'授徒韩非'},{type:'master',target:'sjp142',label:'授徒李斯'}], events:[], crossRefs:[],
  note:'先秦儒学的总结者，著《荀子》。' },

{ id:'sjp101', name:'邹衍', style:null, alias:['驺衍','邹子'], role:'literati', era:'战国', birth:null, death:null, nativePlace:'齐', title:'稷下先生', globalKey:'figure:zouyan',
  chapters:[{id:'sj074',role:'support'}],
  kin:[], relations:[], events:[], crossRefs:[],
  note:'创五德终始说，大九州说。' },

{ id:'sjp102', name:'孟尝君', style:'田文', alias:['田文','薛公'], role:'feudalLord', era:'战国', birth:null, death:'前279', nativePlace:'齐', title:'相', globalKey:'figure:mengchangjun',
  chapters:[{id:'sj075',role:'main'}],
  kin:[{target:'sjp068',label:'宗族'}], relations:[{type:'sovereign',target:null,label:'食客三千，鸡鸣狗盗脱秦'},{type:'recommend',target:'sjp103',label:'用冯驩营三窟'}], events:['sje034'], crossRefs:[],
  note:'战国四公子之一，养士三千。' },

{ id:'sjp103', name:'冯驩', style:null, alias:['冯谖','冯煖'], role:'knights', role:'knightErrant', era:'战国', birth:null, death:null, nativePlace:'齐', title:'舍人', globalKey:'figure:fengxuan',
  chapters:[{id:'sj075',role:'support'}],
  kin:[], relations:[{type:'subordinate',target:'sjp102',label:'为孟尝君营凿三窟'}], events:[], crossRefs:[],
  note:'焚券市义，为孟尝君复相位。' },

{ id:'sjp104', name:'平原君', style:'赵胜', alias:['赵胜','平原君'], role:'feudalLord', era:'战国', birth:null, death:'前251', nativePlace:'赵', title:'相', globalKey:'figure:pingyuanjun',
  chapters:[{id:'sj076',role:'main'}],
  kin:[{target:'sjp130',label:'宗族'}], relations:[{type:'recommend',target:'sjp105',label:'拔毛遂于门下，自荐定盟'}], events:['sje035'], crossRefs:[],
  note:'战国四公子之一，邯郸解围。' },

{ id:'sjp105', name:'毛遂', style:null, alias:null, role:'diplomat', era:'战国', birth:null, death:null, nativePlace:'赵', title:'门客', globalKey:'figure:maosui',
  chapters:[{id:'sj076',role:'support'}],
  kin:[], relations:[{type:'subordinate',target:'sjp104',label:'自荐于平原君，定楚赵之盟'}], events:['sje035'], crossRefs:[],
  note:'毛遂自荐，歃血定盟。' },

{ id:'sjp106', name:'虞卿', style:null, alias:['虞庆'], role:'diplomat', era:'战国', birth:null, death:null, nativePlace:null, title:'上卿', globalKey:'figure:yuqing',
  chapters:[{id:'sj076',role:'main'}],
  kin:[], relations:[{type:'sovereign',target:'sjp130',label:'说赵孝成王合纵'}], events:[], crossRefs:[],
  note:'游说之臣，著《虞氏春秋》。' },

{ id:'sjp107', name:'侯嬴', style:null, alias:['侯生'], role:'literati', era:'战国', birth:null, death:null, nativePlace:'魏', title:'大梁夷门监', globalKey:'figure:houying',
  chapters:[{id:'sj077',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp109',label:'为信陵君定窃符之策'},{type:'recommend',target:'sjp108',label:'荐朱亥'}], events:['sje036'], crossRefs:[],
  note:'夷门监者，窃符救赵之谋出其手。' },

{ id:'sjp108', name:'朱亥', style:null, alias:null, role:'knights', role:'knightErrant', era:'战国', birth:null, death:null, nativePlace:'魏', title:'屠者', globalKey:'figure:zhuhai',
  chapters:[{id:'sj077',role:'support'}],
  kin:[], relations:[{type:'subordinate',target:'sjp109',label:'椎杀晋鄙，夺军救赵'}], events:['sje036'], crossRefs:[],
  note:'力士，椎杀晋鄙于军门。' },

{ id:'sjp109', name:'信陵君', style:'魏无忌', alias:['魏无忌','公子无忌'], role:'feudalLord', era:'战国', birth:null, death:'前243', nativePlace:'魏', title:'公子', globalKey:'figure:xinlingjun',
  chapters:[{id:'sj077',role:'main'}],
  kin:[{target:'sjp080',label:'宗族'}], relations:[{type:'recommend',target:'sjp107',label:'礼事侯嬴'},{type:'enemy',target:'sjp126',label:'率五国兵却秦'}], events:['sje036'], crossRefs:[],
  note:'战国四公子之首，窃符救赵。' },

{ id:'sjp110', name:'春申君', style:'黄歇', alias:['黄歇','春申君'], role:'feudalLord', era:'战国', birth:null, death:'前238', nativePlace:'楚', title:'令尹', globalKey:'figure:chunshenjun',
  chapters:[{id:'sj078',role:'main'}],
  kin:[], relations:[{type:'sovereign',target:null,label:'相楚二十余年'},{type:'enemy',target:'sjp111',label:'为李园所弑'}], events:['sje037'], crossRefs:[],
  note:'战国四公子之一，终为李园所害。' },

{ id:'sjp111', name:'李园', style:null, alias:null, role:'general', era:'战国', birth:null, death:'前228', nativePlace:'赵', title:'外戚', globalKey:'figure:liyuan',
  chapters:[{id:'sj078',role:'support'}],
  kin:[{target:'sjp110',label:'姻亲'}], relations:[{type:'assassinate',target:'sjp110',label:'伏刺客弑春申君'}], events:['sje037'], crossRefs:[],
  note:'进妹于春申君，后弑之夺权。' },

{ id:'sjp112', name:'范雎', style:'叔', alias:['范睢','应侯'], role:'diplomat', era:'战国', birth:null, death:null, nativePlace:'魏', title:'相', globalKey:'figure:fanju',
  chapters:[{id:'sj079',role:'main'}],
  kin:[], relations:[{type:'sovereign',target:'sjp125',label:'说秦昭襄王远交近攻'},{type:'enemy',target:'sjp097',label:'谗杀白起'}], events:['sje038'], crossRefs:[],
  note:'远交近攻之策的提出者，应侯。' },

{ id:'sjp113', name:'蔡泽', style:null, alias:['刚成君'], role:'diplomat', era:'战国', birth:null, death:null, nativePlace:'燕', title:'相', globalKey:'figure:caize',
  chapters:[{id:'sj079',role:'main'}],
  kin:[], relations:[{type:'succeed',target:'sjp112',label:'说退范雎而代之相'}], events:[], crossRefs:[],
  note:'以口舌取相位，继范雎为秦相。' },

{ id:'sjp114', name:'廉颇', style:null, alias:null, role:'general', era:'战国', birth:null, death:null, nativePlace:'赵', title:'上卿', globalKey:'figure:lianpo',
  chapters:[{id:'sj081',role:'main'}],
  kin:[], relations:[{type:'comrade',target:'sjp115',label:'将相和，为刎颈之交'},{type:'enemy',target:'sjp097',label:'拒秦于长平'},{type:'rival',target:'sjp116',label:'同为赵将'}], events:['sje032'], crossRefs:[],
  note:'负荆请罪，战国赵之名将。' },

{ id:'sjp115', name:'蔺相如', style:null, alias:null, role:'general', era:'战国', birth:null, death:null, nativePlace:'赵', title:'上卿', globalKey:'figure:linxiangru',
  chapters:[{id:'sj081',role:'main'}],
  kin:[], relations:[{type:'comrade',target:'sjp114',label:'将相和，刎颈之交'},{type:'sovereign',target:'sjp130',label:'完璧归赵，渑池之会'}], events:['sje032'], crossRefs:[],
  note:'完璧归赵，智勇双全。' },

{ id:'sjp116', name:'赵奢', style:null, alias:['马服君'], role:'general', era:'战国', birth:null, death:null, nativePlace:'赵', title:'将军', globalKey:'figure:zhaoshe',
  chapters:[{id:'sj081',role:'support'}],
  kin:[{target:'sjp129',label:'子'}], relations:[], events:[], crossRefs:[],
  note:'阏与之战大破秦军，号马服君。' },

{ id:'sjp117', name:'李牧', style:null, alias:['武安君'], role:'general', era:'战国', birth:null, death:'前229', nativePlace:'赵', title:'武安君', globalKey:'figure:limu',
  chapters:[{id:'sj081',role:'support'}],
  kin:[], relations:[{type:'enemy',target:'sjp098',label:'为秦反间所杀'}], events:[], crossRefs:[],
  note:'北破匈奴，南拒强秦，赵之长城。' },

{ id:'sjp118', name:'田单', style:null, alias:null, role:'general', era:'战国', birth:null, death:null, nativePlace:'齐', title:'相', globalKey:'figure:tiandan',
  chapters:[{id:'sj082',role:'main'}],
  kin:[{target:'sjp085',label:'宗族'}], relations:[{type:'enemy',target:'sjp083',label:'火牛阵复齐七十城'},{type:'sovereign',target:'sjp132',label:'立齐襄王'}], events:['sje039'], crossRefs:[],
  note:'火牛破燕，复齐七十余城。' },

{ id:'sjp119', name:'鲁仲连', style:null, alias:['鲁连'], role:'diplomat', era:'战国', birth:null, death:null, nativePlace:'齐', title:'布衣', globalKey:'figure:luzhonglian',
  chapters:[{id:'sj083',role:'main'}],
  kin:[], relations:[{type:'recommend',target:'sjp104',label:'义不帝秦，说退秦军'}], events:[], crossRefs:[],
  note:'义不帝秦，功成不受赏。' },

{ id:'sjp120', name:'邹阳', style:null, alias:null, role:'literati', era:'西汉', birth:null, death:null, nativePlace:'齐', title:'文学之士', globalKey:'figure:zouyang',
  chapters:[{id:'sj083',role:'main'}],
  kin:[], relations:[], events:[], crossRefs:[],
  note:'著《狱中上书自明》，辞采雄辩。' },

{ id:'sjp121', name:'程婴', style:null, alias:null, role:'knightErrant', era:'春秋', birth:null, death:null, nativePlace:'晋', title:'门客', globalKey:'figure:chengying',
  chapters:[{id:'sj043',role:'support'}],
  kin:[], relations:[{type:'comrade',target:'sjp122',label:'共谋存赵氏孤儿'}], events:['sje040'], crossRefs:[],
  note:'存赵氏孤儿，义烈千秋。' },

{ id:'sjp122', name:'公孙杵臼', style:null, alias:null, role:'knights', role:'knightErrant', era:'春秋', birth:null, death:null, nativePlace:'晋', title:'门客', globalKey:'figure:gongsunchujiu',
  chapters:[{id:'sj043',role:'support'}],
  kin:[], relations:[{type:'comrade',target:'sjp121',label:'舍身存赵孤'}], events:['sje040'], crossRefs:[],
  note:'舍身取义，死以存赵氏孤儿。' },

{ id:'sjp123', name:'屈原', style:'原', alias:['屈平','三闾大夫'], role:'literati', era:'战国', birth:'约前340', death:'约前278', nativePlace:'楚', title:'左徒', globalKey:'figure:quyuan',
  chapters:[{id:'sj084',role:'main'}],
  kin:[{target:'sjp141',label:'后裔'}], relations:[{type:'sovereign',target:'sjp133',label:'事楚怀王，被谗见疏'},{type:'enemy',target:null,label:'为上官大夫、靳尚所谗'}], events:['sje041'], crossRefs:[],
  note:'《离骚》《天问》，投汨罗以殉国。' },

/* ============ 二、秦（sjp124–sjp148） ============ */
{ id:'sjp124', name:'秦孝公', style:'渠梁', alias:['嬴渠梁'], role:'feudalLord', era:'战国', birth:'前381', death:'前338', nativePlace:'秦', title:'诸侯', globalKey:'figure:qinxiaogong',
  chapters:[{id:'sj005',role:'support'},{id:'sj068',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp090',label:'任商鞅变法，下招贤令'}], events:['sje028'], crossRefs:[],
  note:'变法图强，秦之崛起之始。' },

{ id:'sjp125', name:'秦昭襄王', style:'稷', alias:['嬴稷','昭襄王'], role:'feudalLord', era:'战国', birth:'前325', death:'前251', nativePlace:'秦', title:'诸侯', globalKey:'figure:qinzhaoxiangwang',
  chapters:[{id:'sj005',role:'support'},{id:'sj073',role:'support'},{id:'sj079',role:'support'}],
  kin:[{target:'sjp096',label:'甥'}], relations:[{type:'sovereign',target:'sjp097',label:'用白起'},{type:'sovereign',target:'sjp112',label:'用范雎'},{type:'sovereign',target:'sjp096',label:'任魏冉为相'}], events:['sje032','sje038'], crossRefs:[],
  note:'秦在位最久之君，长平破赵。' },

{ id:'sjp126', name:'秦始皇', style:'政', alias:['嬴政','赵政','始皇帝'], role:'emperor', era:'秦', birth:'前259', death:'前210', nativePlace:'秦', title:'皇帝', globalKey:'figure:qinshihuang',
  chapters:[{id:'sj006',role:'main'},{id:'sj087',role:'support'}],
  kin:[{target:'sjp145',label:'子'},{target:'sjp144',label:'子'}], relations:[{type:'sovereign',target:'sjp142',label:'用李斯为丞相'},{type:'sovereign',target:'sjp140',label:'任蒙恬北筑长城'},{type:'sovereign',target:'sjp098',label:'用王翦灭六国'},{type:'enemy',target:'sjp136',label:'荆轲刺之未中'}], events:['sje042','sje043'], crossRefs:[{bookCode:'hs',chapters:['hs001'],note:'《汉书》承其郡县之制'}],
  note:'并六国、称皇帝、废封建、置郡县。' },

{ id:'sjp127', name:'吕不韦', style:null, alias:['文信侯','吕子'], role:'diplomat', era:'战国', birth:null, death:'前235', nativePlace:'阳翟', title:'相国', globalKey:'figure:lvbuwei',
  chapters:[{id:'sj085',role:'main'}],
  kin:[{target:'sjp126',label:'相国，或以之为假父'}], relations:[{type:'sovereign',target:'sjp126',label:'相秦，编《吕氏春秋》'},{type:'enemy',target:'sjp128',label:'进嫪毐而终为其累'},{type:'recommend',target:'sjp095',label:'用甘罗'}], events:['sje042'], crossRefs:[],
  note:'奇货可居，编《吕氏春秋》，终饮鸩死。' },

{ id:'sjp128', name:'嫪毐', style:null, alias:null, role:'flatterer', era:'秦', birth:null, death:'前238', nativePlace:'秦', title:'长信侯', globalKey:'figure:laoai',
  chapters:[{id:'sj085',role:'support'}],
  kin:[{target:'sjp126',label:'太后之嬖，或称假父'}], relations:[{type:'enemy',target:'sjp127',label:'与吕不韦相倾'},{type:'enemy',target:'sjp126',label:'作乱被车裂'}], events:['sje044'], crossRefs:[],
  note:'窃太后宠，谋反被诛。' },

{ id:'sjp129', name:'赵括', style:null, alias:['马服子'], role:'general', era:'战国', birth:null, death:'前260', nativePlace:'赵', title:'将军', globalKey:'figure:zhaokuo',
  chapters:[{id:'sj081',role:'support'}],
  kin:[{target:'sjp116',label:'父'}], relations:[{type:'enemy',target:'sjp097',label:'长平败殁'}], events:['sje032'], crossRefs:[],
  note:'纸上谈兵，长平覆军。' },

{ id:'sjp130', name:'赵孝成王', style:'丹', alias:['赵丹'], role:'feudalLord', era:'战国', birth:null, death:'前245', nativePlace:'赵', title:'诸侯', globalKey:'figure:zhaoxiaochengwang',
  chapters:[{id:'sj043',role:'support'},{id:'sj081',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp104',label:'用平原君'},{type:'sovereign',target:'sjp115',label:'用蔺相如'},{type:'sovereign',target:'sjp106',label:'用虞卿'}], events:['sje032','sje035'], crossRefs:[],
  note:'长平之战、邯郸之围之赵君。' },

{ id:'sjp131', name:'燕王哙', style:'哙', alias:null, role:'feudalLord', era:'战国', birth:null, death:'前314', nativePlace:'燕', title:'诸侯', globalKey:'figure:yanwangkua',
  chapters:[{id:'sj034',role:'support'}],
  kin:[{target:'sjp082',label:'先祖'}], relations:[], events:['sje045'], crossRefs:[],
  note:'禅位于子之，酿燕国内乱。' },

{ id:'sjp132', name:'齐湣王', style:'地', alias:['田地','齐闵王'], role:'feudalLord', era:'战国', birth:null, death:'前284', nativePlace:'齐', title:'诸侯', globalKey:'figure:qiminwang',
  chapters:[{id:'sj032',role:'support'},{id:'sj080',role:'support'}],
  kin:[{target:'sjp085',label:'父'}], relations:[{type:'enemy',target:'sjp083',label:'为乐毅所破，走死'},{type:'sovereign',target:'sjp118',label:'为其所立（襄王）'}], events:['sje025'], crossRefs:[],
  note:'灭宋骄横，招五国伐齐，走死莒。' },

{ id:'sjp133', name:'楚怀王', style:'槐', alias:['熊槐'], role:'feudalLord', era:'战国', birth:null, death:'前296', nativePlace:'楚', title:'诸侯', globalKey:'figure:chuhuaiwang',
  chapters:[{id:'sj040',role:'support'},{id:'sj084',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp123',label:'用屈原而旋疏之'},{type:'enemy',target:'sjp092',label:'为张仪所欺，客死于秦'}], events:['sje030'], crossRefs:[],
  note:'信谗疏贤，为秦所欺，客死咸阳。' },

{ id:'sjp134', name:'秦惠文王', style:'驷', alias:['嬴驷'], role:'feudalLord', era:'战国', birth:'前356', death:'前311', nativePlace:'秦', title:'王', globalKey:'figure:qinxiwenwang',
  chapters:[{id:'sj005',role:'support'}],
  kin:[{target:'sjp093',label:'弟'},{target:'sjp125',label:'子'}], relations:[{type:'sovereign',target:'sjp092',label:'任张仪为相，行连横'},{type:'enemy',target:'sjp090',label:'车裂商鞅'}], events:['sje030'], crossRefs:[],
  note:'称王，车裂商鞅而存其法。' },

{ id:'sjp135', name:'秦武王', style:'荡', alias:['嬴荡'], role:'feudalLord', era:'战国', birth:'前329', death:'前307', nativePlace:'秦', title:'王', globalKey:'figure:qinwuwang',
  chapters:[{id:'sj005',role:'support'}],
  kin:[{target:'sjp134',label:'父'}], relations:[{type:'sovereign',target:'sjp094',label:'用甘茂拔宜阳'}], events:['sje031'], crossRefs:[],
  note:'举鼎绝膑而死，在位四年。' },

{ id:'sjp136', name:'荆轲', style:null, alias:['庆卿','荆卿'], role:'assassin', era:'战国', birth:null, death:'前227', nativePlace:'卫', title:'刺客', globalKey:'figure:jingke',
  chapters:[{id:'sj086',role:'main'}],
  kin:[], relations:[{type:'assassinate',target:'sjp126',label:'图穷匕见，刺秦未中'}], events:['sje046'], crossRefs:[],
  note:'风萧萧兮易水寒，刺秦王不成而死。' },

{ id:'sjp137', name:'专诸', style:null, alias:['鱄设诸'], role:'assassin', era:'春秋', birth:null, death:'前515', nativePlace:'吴', title:'刺客', globalKey:'figure:zhuanzhu',
  chapters:[{id:'sj086',role:'main'}],
  kin:[], relations:[{type:'assassinate',target:'sjp057',label:'鱼肠剑刺吴王僚'},{type:'sovereign',target:'sjp058',label:'为公子光所使'}], events:['sje019'], crossRefs:[],
  note:'鱼肠藏剑，刺僚而死。' },

{ id:'sjp138', name:'豫让', style:null, alias:null, role:'assassin', era:'战国', birth:null, death:null, nativePlace:'晋', title:'刺客', globalKey:'figure:yurang',
  chapters:[{id:'sj086',role:'main'}],
  kin:[], relations:[{type:'assassinate',target:null,label:'漆身吞炭，刺赵襄子未成'}], events:[], crossRefs:[],
  note:'士为知己者死，伏桥刺赵襄子。' },

{ id:'sjp139', name:'聂政', style:null, alias:null, role:'assassin', era:'战国', birth:null, death:'前397', nativePlace:'轵', title:'刺客', globalKey:'figure:niezheng',
  chapters:[{id:'sj086',role:'main'}],
  kin:[], relations:[{type:'assassinate',target:null,label:'刺韩相侠累，自毁面目而死'}], events:[], crossRefs:[],
  note:'白虹贯日，刺侠累后自屠出肠。' },

{ id:'sjp140', name:'蒙恬', style:null, alias:null, role:'general', era:'秦', birth:null, death:'前210', nativePlace:'齐', title:'将军', globalKey:'figure:mengtian',
  chapters:[{id:'sj088',role:'main'},{id:'sj006',role:'support'}],
  kin:[{target:'sjp141',label:'弟'}], relations:[{type:'sovereign',target:'sjp126',label:'北逐匈奴，筑长城'},{type:'enemy',target:'sjp143',label:'为赵高矫诏逼死'}], events:['sje043'], crossRefs:[],
  note:'筑长城、御匈奴，终赐死。' },

{ id:'sjp141', name:'蒙毅', style:null, alias:null, role:'general', era:'秦', birth:null, death:'前210', nativePlace:'齐', title:'上卿', globalKey:'figure:mengyi',
  chapters:[{id:'sj088',role:'main'}],
  kin:[{target:'sjp140',label:'兄'}], relations:[{type:'sovereign',target:'sjp126',label:'位至上卿，出则参乘'},{type:'enemy',target:'sjp143',label:'为赵高所谮杀'}], events:[], crossRefs:[],
  note:'蒙恬之弟，秦之重臣，同为赵高所害。' },

{ id:'sjp142', name:'李斯', style:null, alias:['通古'], role:'general', era:'秦', birth:'约前280', death:'前208', nativePlace:'上蔡', title:'丞相', globalKey:'figure:lisi',
  chapters:[{id:'sj087',role:'main'},{id:'sj006',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp126',label:'佐始皇定郡县、书同文'},{type:'master',target:'sjp100',label:'师事荀子'},{type:'rival',target:'sjp084',label:'谗害韩非'},{type:'enemy',target:'sjp143',label:'为赵高所诬，腰斩'}], events:['sje042','sje047'], crossRefs:[],
  note:'秦之丞相，《谏逐客书》之作者，终腰斩咸阳市。' },

{ id:'sjp143', name:'赵高', style:null, alias:null, role:'flatterer', era:'秦', birth:null, death:'前207', nativePlace:'秦', title:'中车府令', globalKey:'figure:zhaogao',
  chapters:[{id:'sj087',role:'support'},{id:'sj006',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp144',label:'挟二世以专权'},{type:'enemy',target:'sjp142',label:'诬杀李斯'},{type:'assassinate',target:'sjp144',label:'弑秦二世'}], events:['sje047'], crossRefs:[],
  note:'指鹿为马，终为子婴所诛。' },

{ id:'sjp144', name:'秦二世', style:null, alias:['胡亥','嬴胡亥'], role:'emperor', era:'秦', birth:'前230', death:'前207', nativePlace:'秦', title:'皇帝', globalKey:'figure:qinershi',
  chapters:[{id:'sj006',role:'support'},{id:'sj087',role:'support'}],
  kin:[{target:'sjp126',label:'父'}], relations:[{type:'sovereign',target:'sjp143',label:'听赵高矫诏篡立'},{type:'enemy',target:'sjp145',label:'矫诏赐死扶苏'}], events:['sje047','sje048'], crossRefs:[],
  note:'沙丘之变篡立，为赵高所弑。' },

{ id:'sjp145', name:'扶苏', style:null, alias:['公子扶苏'], role:'general', era:'秦', birth:null, death:'前210', nativePlace:'秦', title:'公子', globalKey:'figure:fusu',
  chapters:[{id:'sj006',role:'support'}],
  kin:[{target:'sjp126',label:'父'}], relations:[{type:'enemy',target:'sjp143',label:'为赵高矫诏赐死'}], events:['sje048'], crossRefs:[],
  note:'始皇长子，监军上郡，矫诏自杀。' },

{ id:'sjp146', name:'子婴', style:null, alias:['秦王子婴'], role:'emperor', era:'秦', birth:null, death:'前206', nativePlace:'秦', title:'秦王', globalKey:'figure:ziying',
  chapters:[{id:'sj006',role:'support'}],
  kin:[{target:'sjp126',label:'宗族'}], relations:[{type:'enemy',target:'sjp143',label:'诛赵高'},{type:'enemy',target:'sjp158',label:'降刘邦，旋为项羽所杀'}], events:['sje049'], crossRefs:[],
  note:'秦之末主，系颈以组，降于轵道。' },

{ id:'sjp147', name:'章邯', style:null, alias:null, role:'general', era:'秦', birth:null, death:'前205', nativePlace:'秦', title:'少府', globalKey:'figure:zhanghan',
  chapters:[{id:'sj006',role:'support'},{id:'sj007',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp144',label:'率骊山刑徒平叛'},{type:'enemy',target:'sjp152',label:'巨鹿败降项羽'},{type:'enemy',target:'sjp158',label:'后为刘邦所破，自杀'}], events:['sje050'], crossRefs:[],
  note:'秦末支柱，巨鹿败降，后自刎。' },

{ id:'sjp148', name:'王离', style:null, alias:null, role:'general', era:'秦', birth:null, death:'前207', nativePlace:'秦', title:'将军', globalKey:'figure:wangli',
  chapters:[{id:'sj006',role:'minor'},{id:'sj007',role:'support'}],
  kin:[{target:'sjp098',label:'祖'}], relations:[{type:'enemy',target:'sjp152',label:'巨鹿被围，为项羽所虏'}], events:['sje050'], crossRefs:[],
  note:'王翦之孙，巨鹿之役为项羽所俘。' }
];
