/**
 * 《史记》深度本体论 · 人物实体数据 · 卷一（A3 人物谱系轴 · L5）
 * 底本：中华书局点校本《史记》修订本（2014）
 * 卷次：上古 · 五帝 · 夏 · 商 · 周 · 春秋（sjp001–sjp079）
 * ID 规范：sjp###；跨史书锚点 globalKey 形如 figure:<slug>。
 * 字段规范见 data/shiji-ontology-schema.js → instanceSpec.fields.Figure。
 */
const SHIJI_FIGURES_1 = [

/* ============ 一、上古 · 五帝（sjp001–sjp007） ============ */
{ id:'sjp001', name:'黄帝', style:null, alias:['轩辕','有熊氏'], role:'emperor', era:'上古', birth:'约前2717', death:'约前2599', nativePlace:'有熊', title:'天子', globalKey:'figure:huangdi',
  chapters:[{id:'sj001',role:'main'},{id:'sj013',role:'minor'},{id:'sj028',role:'minor'},{id:'sj130',role:'minor'}],
  kin:[{target:'sjp004',label:'孙'},{target:'sjp005',label:'曾孙'}],
  relations:[{type:'enemy',target:'sjp002',label:'涿鹿之战擒杀'},{type:'enemy',target:'sjp003',label:'阪泉之战败之'}],
  events:['sje001','sje002'], crossRefs:[{bookCode:'hs',chapters:['hs001'],note:'《汉书·律历志》承其世系'}],
  note:'五帝之首，华夏共祖，号轩辕氏。' },

{ id:'sjp002', name:'蚩尤', style:null, alias:['九黎君'], role:'hegemon', era:'上古', birth:null, death:'约前2700', nativePlace:'九黎', title:'九黎之君', globalKey:'figure:chiyou',
  chapters:[{id:'sj001',role:'support'}],
  kin:[], relations:[{type:'enemy',target:'sjp001',label:'涿鹿败亡'}], events:['sje001'], crossRefs:[],
  note:'涿鹿之战为黄帝所败。' },

{ id:'sjp003', name:'共工', style:null, alias:['共工氏'], role:'hegemon', era:'上古', birth:null, death:null, nativePlace:null, title:'水官', globalKey:'figure:gonggong',
  chapters:[{id:'sj001',role:'minor'},{id:'sj130',role:'minor'}],
  kin:[], relations:[{type:'enemy',target:'sjp001',label:'阪泉之战胜之'}], events:['sje002'], crossRefs:[],
  note:'上古水官，与黄帝战于阪泉。' },

{ id:'sjp004', name:'颛顼', style:null, alias:['高阳氏'], role:'emperor', era:'上古', birth:null, death:null, nativePlace:'高阳', title:'天子', globalKey:'figure:zhuanxu',
  chapters:[{id:'sj001',role:'main'},{id:'sj130',role:'minor'}],
  kin:[{target:'sjp001',label:'祖'}], relations:[], events:[], crossRefs:[],
  note:'五帝之二，黄帝之孙。' },

{ id:'sjp005', name:'帝喾', style:null, alias:['高辛氏'], role:'emperor', era:'上古', birth:null, death:null, nativePlace:'高辛', title:'天子', globalKey:'figure:diku',
  chapters:[{id:'sj001',role:'main'},{id:'sj130',role:'minor'}],
  kin:[{target:'sjp001',label:'曾祖'},{target:'sjp004',label:'族叔'}], relations:[], events:[], crossRefs:[],
  note:'五帝之三，号高辛氏。' },

{ id:'sjp006', name:'尧', style:null, alias:['唐尧','放勋'], role:'emperor', era:'上古', birth:null, death:null, nativePlace:'唐', title:'天子', globalKey:'figure:yao',
  chapters:[{id:'sj001',role:'main'},{id:'sj130',role:'minor'}],
  kin:[{target:'sjp005',label:'父'}], relations:[{type:'succeed',target:'sjp007',label:'禅位于舜'}], events:['sje003'], crossRefs:[],
  note:'五帝之四，禅位于舜。' },

{ id:'sjp007', name:'舜', style:null, alias:['虞舜','重华'], role:'emperor', era:'上古', birth:null, death:null, nativePlace:'虞', title:'天子', globalKey:'figure:shun',
  chapters:[{id:'sj001',role:'main'},{id:'sj014',role:'minor'}],
  kin:[], relations:[{type:'succeed',target:'sjp006',label:'受禅于尧'},{type:'sovereign',target:'sjp008',label:'任禹治水'}], events:['sje003','sje004'], crossRefs:[],
  note:'五帝之五，受尧禅，禅于禹。' },

/* ============ 二、夏（sjp008–sjp013） ============ */
{ id:'sjp008', name:'禹', style:null, alias:['大禹','夏后禹','文命'], role:'emperor', era:'夏', birth:null, death:null, nativePlace:'夏', title:'天子', globalKey:'figure:yu',
  chapters:[{id:'sj002',role:'main'},{id:'sj013',role:'support'},{id:'sj029',role:'minor'}],
  kin:[{target:'sjp009',label:'子'}], relations:[{type:'sovereign',target:'sjp007',label:'事舜治水'}], events:['sje004'], crossRefs:[{bookCode:'hs',chapters:['hs001'],note:'汉承其德运之说'}],
  note:'治水划九州，夏之始祖。' },

{ id:'sjp009', name:'启', style:null, alias:['夏后启'], role:'emperor', era:'夏', birth:null, death:null, nativePlace:'夏', title:'天子', globalKey:'figure:qi',
  chapters:[{id:'sj002',role:'main'}],
  kin:[{target:'sjp008',label:'父'}], relations:[], events:[], crossRefs:[],
  note:'禹子，开家天下之始。' },

{ id:'sjp010', name:'太康', style:null, alias:null, role:'emperor', era:'夏', birth:null, death:null, nativePlace:'夏', title:'天子', globalKey:'figure:taikang',
  chapters:[{id:'sj002',role:'minor'}],
  kin:[{target:'sjp009',label:'祖'}], relations:[], events:[], crossRefs:[],
  note:'启子，失国于后羿。' },

{ id:'sjp011', name:'少康', style:null, alias:null, role:'emperor', era:'夏', birth:null, death:null, nativePlace:'夏', title:'天子', globalKey:'figure:shaokang',
  chapters:[{id:'sj002',role:'minor'}],
  kin:[], relations:[], events:[], crossRefs:[],
  note:'中兴夏室，史称少康中兴。' },

{ id:'sjp012', name:'孔甲', style:null, alias:null, role:'emperor', era:'夏', birth:null, death:null, nativePlace:'夏', title:'天子', globalKey:'figure:kongjia',
  chapters:[{id:'sj002',role:'minor'}],
  kin:[{target:'sjp013',label:'曾孙'}], relations:[], events:[], crossRefs:[],
  note:'夏末乱德之君。' },

{ id:'sjp013', name:'桀', style:null, alias:['夏桀','履癸'], role:'emperor', era:'夏', birth:null, death:null, nativePlace:'夏', title:'天子', globalKey:'figure:jie',
  chapters:[{id:'sj002',role:'support'}],
  kin:[{target:'sjp012',label:'祖'}], relations:[{type:'enemy',target:'sjp014',label:'为汤所灭'}], events:['sje005'], crossRefs:[],
  note:'夏亡国之君，暴虐失德。' },

/* ============ 三、商（sjp014–sjp023） ============ */
{ id:'sjp014', name:'汤', style:null, alias:['商汤','成汤','武汤'], role:'emperor', era:'商', birth:null, death:null, nativePlace:'商', title:'天子', globalKey:'figure:tang',
  chapters:[{id:'sj003',role:'main'},{id:'sj013',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp015',label:'任伊尹为相'},{type:'enemy',target:'sjp013',label:'伐灭夏桀'}], events:['sje005'], crossRefs:[],
  note:'商之始祖，灭夏建商。' },

{ id:'sjp015', name:'伊尹', style:null, alias:['伊挚','阿衡'], role:'general', era:'商', birth:null, death:null, nativePlace:'莘', title:'相', globalKey:'figure:yiyin',
  chapters:[{id:'sj003',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp014',label:'佐汤灭夏'},{type:'master',target:'sjp016',label:'放太甲而教之'}], events:['sje005','sje006'], crossRefs:[],
  note:'商初贤相，放太甲复政。' },

{ id:'sjp016', name:'太甲', style:null, alias:null, role:'emperor', era:'商', birth:null, death:null, nativePlace:'商', title:'天子', globalKey:'figure:taijia',
  chapters:[{id:'sj003',role:'minor'}],
  kin:[{target:'sjp014',label:'孙'}], relations:[{type:'master',target:'sjp015',label:'受教于伊尹'}], events:['sje006'], crossRefs:[],
  note:'汤孙，初立无道，伊尹放之而复辟。' },

{ id:'sjp017', name:'盘庚', style:null, alias:null, role:'emperor', era:'商', birth:null, death:null, nativePlace:'商', title:'天子', globalKey:'figure:pangeng',
  chapters:[{id:'sj003',role:'minor'}],
  kin:[], relations:[], events:['sje007'], crossRefs:[],
  note:'迁都于殷，商室复兴。' },

{ id:'sjp018', name:'武丁', style:null, alias:null, role:'emperor', era:'商', birth:null, death:null, nativePlace:'商', title:'天子', globalKey:'figure:wuding',
  chapters:[{id:'sj003',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp019',label:'用傅说为相'}], events:[], crossRefs:[],
  note:'商中兴之主，史称武丁中兴。' },

{ id:'sjp019', name:'傅说', style:null, alias:null, role:'general', era:'商', birth:null, death:null, nativePlace:null, title:'相', globalKey:'figure:fuyue',
  chapters:[{id:'sj003',role:'minor'}],
  kin:[], relations:[{type:'sovereign',target:'sjp018',label:'起于版筑，武丁举为相'}], events:[], crossRefs:[],
  note:'出身胥靡，武丁举为相。' },

{ id:'sjp020', name:'纣', style:null, alias:['商纣','帝辛'], role:'emperor', era:'商', birth:null, death:'前1046', nativePlace:'商', title:'天子', globalKey:'figure:zhou',
  chapters:[{id:'sj003',role:'support'}],
  kin:[], relations:[{type:'enemy',target:'sjp026',label:'牧野败亡'},{type:'enemy',target:'sjp021',label:'囚箕子'},{type:'enemy',target:'sjp022',label:'杀比干'}], events:['sje008'], crossRefs:[],
  note:'商亡国之君，酒池肉林。' },

{ id:'sjp021', name:'箕子', style:null, alias:null, role:'literati', era:'商', birth:null, death:null, nativePlace:'商', title:'太师', globalKey:'figure:jizi',
  chapters:[{id:'sj003',role:'minor'}],
  kin:[{target:'sjp020',label:'宗亲'}], relations:[{type:'sovereign',target:'sjp020',label:'谏而不听，佯狂为奴'}], events:[], crossRefs:[],
  note:'商之贤臣，陈《洪范》。' },

{ id:'sjp022', name:'比干', style:null, alias:null, role:'literati', era:'商', birth:null, death:'前1047', nativePlace:'商', title:'少师', globalKey:'figure:bigan',
  chapters:[{id:'sj003',role:'minor'}],
  kin:[{target:'sjp020',label:'叔父'}], relations:[{type:'sovereign',target:'sjp020',label:'强谏被剖心'}], events:[], crossRefs:[],
  note:'商之忠臣，谏纣剖心而死。' },

{ id:'sjp023', name:'微子启', style:null, alias:['微子','宋微子'], role:'literati', era:'商', birth:null, death:null, nativePlace:'商', title:'卿士', globalKey:'figure:weiziqi',
  chapters:[{id:'sj038',role:'main'}],
  kin:[{target:'sjp020',label:'庶兄'}], relations:[{type:'sovereign',target:'sjp020',label:'谏纣不听而去'}], events:['sje008'], crossRefs:[],
  note:'纣庶兄，宋之始祖。' },

/* ============ 四、周（sjp024–sjp036） ============ */
{ id:'sjp024', name:'后稷', style:null, alias:['弃','周后稷'], role:'literati', era:'上古', birth:null, death:null, nativePlace:'邰', title:'农官', globalKey:'figure:houji',
  chapters:[{id:'sj004',role:'main'},{id:'sj013',role:'minor'}],
  kin:[], relations:[], events:[], crossRefs:[],
  note:'周之始祖，善稼穑。' },

{ id:'sjp025', name:'文王', style:null, alias:['姬昌','西伯昌'], role:'emperor', era:'西周', birth:null, death:'约前1056', nativePlace:'岐周', title:'西伯', globalKey:'figure:wenwang',
  chapters:[{id:'sj004',role:'main'},{id:'sj014',role:'minor'}],
  kin:[{target:'sjp026',label:'子'}], relations:[{type:'sovereign',target:'sjp037',label:'得姜太公之辅'}], events:['sje009'], crossRefs:[],
  note:'演《周易》，三分天下有其二。' },

{ id:'sjp026', name:'武王', style:null, alias:['姬发','周武王'], role:'emperor', era:'西周', birth:null, death:'约前1043', nativePlace:'岐周', title:'天子', globalKey:'figure:wuwang',
  chapters:[{id:'sj004',role:'main'}],
  kin:[{target:'sjp025',label:'父'},{target:'sjp027',label:'弟'}], relations:[{type:'enemy',target:'sjp020',label:'牧野克商'},{type:'sovereign',target:'sjp037',label:'师事姜太公'}], events:['sje008'], crossRefs:[],
  note:'伐纣灭商，周室肇建。' },

{ id:'sjp027', name:'周公旦', style:null, alias:['周公'], role:'general', era:'西周', birth:null, death:null, nativePlace:'鲁', title:'太师', globalKey:'figure:zhougongdan',
  chapters:[{id:'sj033',role:'main'},{id:'sj004',role:'support'}],
  kin:[{target:'sjp026',label:'兄'},{target:'sjp038',label:'弟'},{target:'sjp039',label:'弟'},{target:'sjp040',label:'弟'}], relations:[{type:'sovereign',target:'sjp029',label:'摄政辅成王'}], events:['sje010'], crossRefs:[],
  note:'制礼作乐，摄政东征。' },

{ id:'sjp028', name:'召公奭', style:null, alias:['召公','燕召公'], role:'general', era:'西周', birth:null, death:null, nativePlace:'燕', title:'太保', globalKey:'figure:zhaogongshi',
  chapters:[{id:'sj034',role:'main'},{id:'sj004',role:'minor'}],
  kin:[], relations:[{type:'sovereign',target:'sjp029',label:'与周公分陕而治'}], events:[], crossRefs:[],
  note:'燕之始祖，与周公分陕而治。' },

{ id:'sjp029', name:'成王', style:null, alias:['姬诵','周成王'], role:'emperor', era:'西周', birth:null, death:null, nativePlace:'岐周', title:'天子', globalKey:'figure:chengwang',
  chapters:[{id:'sj004',role:'support'},{id:'sj033',role:'support'}],
  kin:[{target:'sjp026',label:'父'},{target:'sjp030',label:'子'}], relations:[{type:'master',target:'sjp027',label:'受辅于周公'}], events:['sje010'], crossRefs:[],
  note:'成康之治的开创者。' },

{ id:'sjp030', name:'康王', style:null, alias:['姬钊','周康王'], role:'emperor', era:'西周', birth:null, death:null, nativePlace:'岐周', title:'天子', globalKey:'figure:kangwang',
  chapters:[{id:'sj004',role:'minor'}],
  kin:[{target:'sjp029',label:'父'}], relations:[], events:[], crossRefs:[],
  note:'成康之治，刑措不用。' },

{ id:'sjp031', name:'穆王', style:null, alias:['姬满','周穆王'], role:'emperor', era:'西周', birth:null, death:null, nativePlace:'岐周', title:'天子', globalKey:'figure:muwang',
  chapters:[{id:'sj004',role:'minor'}],
  kin:[], relations:[], events:[], crossRefs:[],
  note:'西征犬戎，作《吕刑》。' },

{ id:'sjp032', name:'厉王', style:null, alias:['姬胡','周厉王'], role:'emperor', era:'西周', birth:null, death:'前828', nativePlace:'岐周', title:'天子', globalKey:'figure:liwang',
  chapters:[{id:'sj004',role:'support'}],
  kin:[], relations:[], events:['sje011'], crossRefs:[],
  note:'专利弭谤，国人暴动而流彘。' },

{ id:'sjp033', name:'宣王', style:null, alias:['姬静','周宣王'], role:'emperor', era:'西周', birth:null, death:'前782', nativePlace:'岐周', title:'天子', globalKey:'figure:xuanwang',
  chapters:[{id:'sj004',role:'support'}],
  kin:[{target:'sjp032',label:'父'},{target:'sjp034',label:'子'}], relations:[], events:[], crossRefs:[],
  note:'宣王中兴。' },

{ id:'sjp034', name:'幽王', style:null, alias:['姬宫湦','周幽王'], role:'emperor', era:'西周', birth:null, death:'前771', nativePlace:'岐周', title:'天子', globalKey:'figure:youwang',
  chapters:[{id:'sj004',role:'support'}],
  kin:[{target:'sjp033',label:'父'},{target:'sjp035',label:'子'}], relations:[], events:['sje012'], crossRefs:[],
  note:'烽火戏诸侯，犬戎破镐京。' },

{ id:'sjp035', name:'平王', style:null, alias:['姬宜臼','周平王'], role:'emperor', era:'东周', birth:null, death:'前720', nativePlace:'洛邑', title:'天子', globalKey:'figure:pingwang',
  chapters:[{id:'sj004',role:'minor'}],
  kin:[{target:'sjp034',label:'父'}], relations:[], events:['sje012'], crossRefs:[],
  note:'东迁洛邑，东周之始。' },

{ id:'sjp036', name:'周赧王', style:null, alias:['姬延'], role:'emperor', era:'战国', birth:null, death:'前256', nativePlace:'洛邑', title:'天子', globalKey:'figure:nanwang',
  chapters:[{id:'sj004',role:'minor'}],
  kin:[], relations:[], events:[], crossRefs:[],
  note:'周之末王，债台高筑。' },

/* ============ 五、西周封国 · 春秋（sjp037–sjp079） ============ */
{ id:'sjp037', name:'姜太公', style:'尚', alias:['吕尚','姜子牙','师尚父'], role:'general', era:'西周', birth:null, death:null, nativePlace:'东海', title:'太师', globalKey:'figure:jiangtaigong',
  chapters:[{id:'sj032',role:'main'},{id:'sj004',role:'minor'}],
  kin:[], relations:[{type:'sovereign',target:'sjp026',label:'佐武王克商'},{type:'sovereign',target:'sjp025',label:'遇文王于渭滨'}], events:['sje008'], crossRefs:[],
  note:'齐之始祖，兵家之祖。' },

{ id:'sjp038', name:'管叔', style:null, alias:['管叔鲜'], role:'feudalLord', era:'西周', birth:null, death:'前1039', nativePlace:'管', title:'监', globalKey:'figure:guanshu',
  chapters:[{id:'sj035',role:'main'}],
  kin:[{target:'sjp026',label:'弟'},{target:'sjp039',label:'弟'}], relations:[{type:'enemy',target:'sjp027',label:'与蔡叔挟武庚叛，为周公所诛'}], events:['sje010'], crossRefs:[],
  note:'三监之一，与武庚叛周。' },

{ id:'sjp039', name:'蔡叔', style:null, alias:['蔡叔度'], role:'feudalLord', era:'西周', birth:null, death:null, nativePlace:'蔡', title:'监', globalKey:'figure:caishu',
  chapters:[{id:'sj035',role:'main'}],
  kin:[{target:'sjp026',label:'弟'},{target:'sjp038',label:'兄'}], relations:[{type:'enemy',target:'sjp027',label:'随管叔叛周，被放'}], events:['sje010'], crossRefs:[],
  note:'三监之一，蔡之始祖。' },

{ id:'sjp040', name:'卫康叔', style:null, alias:['康叔封','卫康叔'], role:'feudalLord', era:'西周', birth:null, death:null, nativePlace:'卫', title:'诸侯', globalKey:'figure:weikangshu',
  chapters:[{id:'sj037',role:'main'}],
  kin:[{target:'sjp026',label:'弟'}], relations:[{type:'sovereign',target:'sjp029',label:'受封于成王'}], events:['sje010'], crossRefs:[],
  note:'卫之始祖，治殷遗民。' },

{ id:'sjp041', name:'鲁隐公', style:null, alias:['姬息姑'], role:'feudalLord', era:'春秋', birth:null, death:'前712', nativePlace:'鲁', title:'诸侯', globalKey:'figure:luyingong',
  chapters:[{id:'sj033',role:'support'}],
  kin:[], relations:[], events:[], crossRefs:[],
  note:'《春秋》所始之君。' },

{ id:'sjp042', name:'郑庄公', style:null, alias:['姬寤生','郑伯'], role:'feudalLord', era:'春秋', birth:null, death:'前701', nativePlace:'郑', title:'诸侯', globalKey:'figure:zhengzhuanggong',
  chapters:[{id:'sj042',role:'main'}],
  kin:[{target:'sjp043',label:'父'}], relations:[], events:[], crossRefs:[],
  note:'春秋初霸，掘地见母。' },

{ id:'sjp043', name:'郑武公', style:null, alias:['姬掘突'], role:'feudalLord', era:'春秋', birth:null, death:'前744', nativePlace:'郑', title:'诸侯', globalKey:'figure:zhengwugong',
  chapters:[{id:'sj042',role:'support'}],
  kin:[{target:'sjp042',label:'子'}], relations:[], events:[], crossRefs:[],
  note:'护卫平王东迁。' },

{ id:'sjp044', name:'齐桓公', style:null, alias:['小白','姜小白'], role:'hegemon', era:'春秋', birth:null, death:'前643', nativePlace:'齐', title:'诸侯', globalKey:'figure:qihuangong',
  chapters:[{id:'sj032',role:'main'},{id:'sj014',role:'minor'}],
  kin:[], relations:[{type:'sovereign',target:'sjp045',label:'任管仲为相'},{type:'master',target:'sjp045',label:'尊王攘夷之谋出管仲'}], events:['sje013'], crossRefs:[],
  note:'春秋首霸，九合诸侯。' },

{ id:'sjp045', name:'管仲', style:'夷吾', alias:['管子','管敬仲'], role:'general', era:'春秋', birth:'约前723', death:'前645', nativePlace:'颍上', title:'相', globalKey:'figure:guanzhong',
  chapters:[{id:'sj062',role:'main'}],
  kin:[], relations:[{type:'sovereign',target:'sjp044',label:'相齐桓公'},{type:'comrade',target:'sjp046',label:'生我者父母，知我者鲍子'}], events:['sje013'], crossRefs:[],
  note:'相齐成霸，著《管子》。' },

{ id:'sjp046', name:'鲍叔牙', style:null, alias:['鲍叔'], role:'general', era:'春秋', birth:null, death:null, nativePlace:'齐', title:'大夫', globalKey:'figure:baoshuyai',
  chapters:[{id:'sj062',role:'support'}],
  kin:[], relations:[{type:'recommend',target:'sjp045',label:'荐管仲于桓公'},{type:'comrade',target:'sjp045',label:'管鲍之交'}], events:[], crossRefs:[],
  note:'举贤不避仇，管鲍之交。' },

{ id:'sjp047', name:'晏婴', style:'仲', alias:['晏子','晏平仲'], role:'general', era:'春秋', birth:null, death:'前500', nativePlace:'夷维', title:'相', globalKey:'figure:yanying',
  chapters:[{id:'sj062',role:'main'}],
  kin:[], relations:[{type:'sovereign',target:null,label:'相齐灵公、庄公、景公三朝'}], events:[], crossRefs:[],
  note:'齐之贤相，节俭力行。' },

{ id:'sjp048', name:'晋文公', style:null, alias:['重耳','晋文'], role:'hegemon', era:'春秋', birth:'前697', death:'前628', nativePlace:'晋', title:'诸侯', globalKey:'figure:jinwengong',
  chapters:[{id:'sj039',role:'main'},{id:'sj014',role:'minor'}],
  kin:[{target:'sjp055',label:'父'}], relations:[{type:'succeed',target:'sjp055',label:'流亡十九年而后立'},{type:'sovereign',target:'sjp049',label:'从亡十九年'}], events:['sje014'], crossRefs:[],
  note:'春秋次霸，城濮败楚。' },

{ id:'sjp049', name:'介子推', style:null, alias:['介之推'], role:'literati', era:'春秋', birth:null, death:null, nativePlace:'晋', title:'士', globalKey:'figure:jiezitui',
  chapters:[{id:'sj039',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp048',label:'割股奉君，隐居绵山'}], events:['sje018'], crossRefs:[],
  note:'不言禄而隐，寒食节所本。' },

{ id:'sjp050', name:'宋襄公', style:'兹甫', alias:['宋襄'], role:'hegemon', era:'春秋', birth:null, death:'前637', nativePlace:'宋', title:'诸侯', globalKey:'figure:songxianggong',
  chapters:[{id:'sj038',role:'main'},{id:'sj014',role:'minor'}],
  kin:[{target:'sjp023',label:'先祖'}], relations:[{type:'enemy',target:'sjp052',label:'泓水之战败于楚'}], events:['sje015'], crossRefs:[],
  note:'泓水之战，宋襄之仁。' },

{ id:'sjp051', name:'楚庄王', style:'旅', alias:['熊旅','楚庄'], role:'hegemon', era:'春秋', birth:null, death:'前591', nativePlace:'楚', title:'诸侯', globalKey:'figure:chuzhuangwang',
  chapters:[{id:'sj040',role:'main'},{id:'sj014',role:'minor'}],
  kin:[{target:'sjp052',label:'祖'}], relations:[{type:'sovereign',target:'sjp069',label:'得孙叔敖之辅'}], events:['sje016'], crossRefs:[],
  note:'问鼎中原，一鸣惊人。' },

{ id:'sjp052', name:'楚成王', style:'恽', alias:['熊恽'], role:'feudalLord', era:'春秋', birth:null, death:'前626', nativePlace:'楚', title:'诸侯', globalKey:'figure:chuchengwang',
  chapters:[{id:'sj040',role:'support'},{id:'sj014',role:'minor'}],
  kin:[{target:'sjp051',label:'孙'}], relations:[{type:'enemy',target:'sjp050',label:'泓水败宋'},{type:'enemy',target:'sjp048',label:'城濮败于晋'}], events:['sje015','sje014'], crossRefs:[],
  note:'楚之强国之君，终为子商臣所弑。' },

{ id:'sjp053', name:'秦穆公', style:'任好', alias:['秦缪公'], role:'hegemon', era:'春秋', birth:null, death:'前621', nativePlace:'秦', title:'诸侯', globalKey:'figure:qinmugong',
  chapters:[{id:'sj005',role:'main'},{id:'sj014',role:'minor'}],
  kin:[], relations:[{type:'sovereign',target:null,label:'得百里奚、蹇叔之辅'}], events:['sje017'], crossRefs:[],
  note:'霸西戎，春秋四霸之一。' },

{ id:'sjp054', name:'齐襄公', style:'诸儿', alias:['姜诸儿'], role:'feudalLord', era:'春秋', birth:null, death:'前686', nativePlace:'齐', title:'诸侯', globalKey:'figure:qixianggong',
  chapters:[{id:'sj032',role:'minor'}],
  kin:[{target:'sjp044',label:'弟'}], relations:[], events:[], crossRefs:[],
  note:'齐桓公之兄，荒淫被杀。' },

{ id:'sjp055', name:'晋献公', style:null, alias:['姬诡诸'], role:'feudalLord', era:'春秋', birth:null, death:'前651', nativePlace:'晋', title:'诸侯', globalKey:'figure:jinxiangong',
  chapters:[{id:'sj039',role:'support'}],
  kin:[{target:'sjp048',label:'子'}], relations:[], events:['sje018'], crossRefs:[],
  note:'宠骊姬，乱晋室。' },

{ id:'sjp056', name:'太伯', style:null, alias:['吴太伯'], role:'feudalLord', era:'西周', birth:null, death:null, nativePlace:'吴', title:'诸侯', globalKey:'figure:taibo',
  chapters:[{id:'sj031',role:'main'}],
  kin:[], relations:[{type:'succeed',target:'sjp025',label:'让国奔吴'}], events:[], crossRefs:[],
  note:'让国奔吴，吴之始祖。' },

{ id:'sjp057', name:'吴王僚', style:null, alias:['姬僚'], role:'feudalLord', era:'春秋', birth:null, death:'前515', nativePlace:'吴', title:'诸侯', globalKey:'figure:wuwangliao',
  chapters:[{id:'sj031',role:'minor'},{id:'sj086',role:'support'}],
  kin:[{target:'sjp058',label:'堂兄'}], relations:[{type:'assassinate',target:'sjp137',label:'为专诸所刺'}], events:['sje019'], crossRefs:[],
  note:'为专诸鱼肠剑所刺。' },

{ id:'sjp058', name:'阖闾', style:null, alias:['姬光','吴阖闾'], role:'hegemon', era:'春秋', birth:null, death:'前496', nativePlace:'吴', title:'诸侯', globalKey:'figure:helv',
  chapters:[{id:'sj031',role:'main'}],
  kin:[{target:'sjp057',label:'堂弟'},{target:'sjp059',label:'子'}], relations:[{type:'sovereign',target:'sjp061',label:'用伍子胥、孙武'},{type:'enemy',target:'sjp052',label:'破楚入郢'}], events:['sje019','sje020'], crossRefs:[],
  note:'用伍子胥、孙武，破楚入郢。' },

{ id:'sjp059', name:'夫差', style:null, alias:['吴王夫差'], role:'feudalLord', era:'春秋', birth:null, death:'前473', nativePlace:'吴', title:'诸侯', globalKey:'figure:fuchai',
  chapters:[{id:'sj031',role:'main'},{id:'sj041',role:'support'}],
  kin:[{target:'sjp058',label:'父'}], relations:[{type:'enemy',target:'sjp064',label:'为勾践所灭'},{type:'enemy',target:'sjp061',label:'赐死伍子胥'}], events:['sje021'], crossRefs:[],
  note:'破越而复为越所灭，自刎而死。' },

{ id:'sjp060', name:'季札', style:null, alias:['延陵季子','公子札'], role:'literati', era:'春秋', birth:null, death:null, nativePlace:'延陵', title:'公子', globalKey:'figure:jizha',
  chapters:[{id:'sj031',role:'support'}],
  kin:[{target:'sjp056',label:'先祖'}], relations:[{type:'succeed',target:'sjp056',label:'让国不受'}], events:[], crossRefs:[],
  note:'观乐知政，让国全节。' },

{ id:'sjp061', name:'伍子胥', style:'员', alias:['伍员','申胥'], role:'general', era:'春秋', birth:null, death:'前484', nativePlace:'楚', title:'相', globalKey:'figure:wuzixu',
  chapters:[{id:'sj031',role:'support'},{id:'sj041',role:'support'},{id:'sj066',role:'main'}],
  kin:[{target:'sjp062',label:'父'}], relations:[{type:'enemy',target:null,label:'父兄为楚平王所杀'},{type:'sovereign',target:'sjp058',label:'佐阖闾破楚'},{type:'enemy',target:'sjp059',label:'忠谏赐死'}], events:['sje020'], crossRefs:[],
  note:'鞭尸三百，忠而见戮。' },

{ id:'sjp062', name:'伍奢', style:null, alias:['伍举之子'], role:'general', era:'春秋', birth:null, death:'前522', nativePlace:'楚', title:'太傅', globalKey:'figure:wushe',
  chapters:[{id:'sj066',role:'support'}],
  kin:[{target:'sjp061',label:'子'}], relations:[{type:'enemy',target:null,label:'为楚平王所杀'}], events:[], crossRefs:[],
  note:'楚太子建之太傅，为费无忌所害。' },

{ id:'sjp063', name:'孙武', style:'长卿', alias:['孙子','孙武子'], role:'general', era:'春秋', birth:null, death:null, nativePlace:'齐', title:'将军', globalKey:'figure:sunwu',
  chapters:[{id:'sj065',role:'main'}],
  kin:[], relations:[{type:'sovereign',target:'sjp058',label:'佐吴阖闾破楚'},{type:'master',target:null,label:'著《孙子兵法》十三篇'}], events:['sje020'], crossRefs:[],
  note:'著《孙子兵法》，兵家至圣。' },

{ id:'sjp064', name:'勾践', style:null, alias:['越王勾践'], role:'hegemon', era:'春秋', birth:null, death:'前465', nativePlace:'越', title:'诸侯', globalKey:'figure:goujian',
  chapters:[{id:'sj041',role:'main'}],
  kin:[], relations:[{type:'enemy',target:'sjp059',label:'卧薪尝胆灭吴'},{type:'sovereign',target:'sjp065',label:'用范蠡'},{type:'sovereign',target:'sjp066',label:'用文种'}], events:['sje021'], crossRefs:[],
  note:'卧薪尝胆，终灭吴称霸。' },

{ id:'sjp065', name:'范蠡', style:'少伯', alias:['陶朱公','鸱夷子皮'], role:'general', era:'春秋', birth:null, death:null, nativePlace:'楚', title:'上将军', globalKey:'figure:fanli',
  chapters:[{id:'sj041',role:'support'},{id:'sj129',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp064',label:'佐勾践灭吴'},{type:'comrade',target:'sjp066',label:'与文种同谋灭吴'}], events:['sje021'], crossRefs:[],
  note:'功成身退，泛舟五湖，后成巨富。' },

{ id:'sjp066', name:'文种', style:'少禽', alias:['大夫种'], role:'general', era:'春秋', birth:null, death:'前472', nativePlace:'楚', title:'大夫', globalKey:'figure:wenzhong',
  chapters:[{id:'sj041',role:'support'}],
  kin:[], relations:[{type:'sovereign',target:'sjp064',label:'佐勾践灭吴'},{type:'comrade',target:'sjp065',label:'与范蠡同谋'},{type:'enemy',target:'sjp064',label:'灭吴后赐剑自刎'}], events:['sje021'], crossRefs:[],
  note:'灭吴七术之一，终赐剑而死。' },

{ id:'sjp067', name:'陈完', style:'敬仲', alias:['田完','田敬仲'], role:'feudalLord', era:'春秋', birth:null, death:null, nativePlace:'齐', title:'工正', globalKey:'figure:chenwan',
  chapters:[{id:'sj036',role:'support'},{id:'sj046',role:'main'}],
  kin:[{target:'sjp068',label:'后裔'}], relations:[{type:'sovereign',target:'sjp044',label:'奔齐为田氏之祖'}], events:[], crossRefs:[],
  note:'陈完奔齐，田氏代齐之始。' },

{ id:'sjp068', name:'田桓子', style:'无宇', alias:['田无宇'], role:'feudalLord', era:'春秋', birth:null, death:null, nativePlace:'齐', title:'大夫', globalKey:'figure:tianhuanzi',
  chapters:[{id:'sj046',role:'support'}],
  kin:[{target:'sjp067',label:'祖'}], relations:[], events:[], crossRefs:[],
  note:'田氏渐强，大斗出小斗入。' },

{ id:'sjp069', name:'孙叔敖', style:'敖', alias:['蔿敖','孙叔'], role:'xunli', era:'春秋', birth:null, death:null, nativePlace:'楚', title:'令尹', globalKey:'figure:sunshuao',
  chapters:[{id:'sj119',role:'main'}],
  kin:[], relations:[{type:'sovereign',target:'sjp051',label:'相楚庄王，修水利'}], events:[], crossRefs:[],
  note:'楚之贤相，循吏之首。' },

{ id:'sjp070', name:'子产', style:'子美', alias:['公孙侨','郑子产'], role:'xunli', era:'春秋', birth:null, death:'前522', nativePlace:'郑', title:'执政', globalKey:'figure:zichan',
  chapters:[{id:'sj042',role:'support'},{id:'sj119',role:'main'}],
  kin:[{target:'sjp042',label:'族人'}], relations:[], events:[], crossRefs:[],
  note:'铸刑书，不毁乡校，郑之贤执政。' },

{ id:'sjp071', name:'老子', style:'聃', alias:['李耳','老聃','太上老君'], role:'literati', era:'春秋', birth:null, death:null, nativePlace:'苦县', title:'守藏室之史', globalKey:'figure:laozi',
  chapters:[{id:'sj063',role:'main'}],
  kin:[], relations:[{type:'master',target:'sjp072',label:'孔子问礼于老子'}], events:[], crossRefs:[],
  note:'道家始祖，著《道德经》。' },

{ id:'sjp072', name:'孔子', style:'仲尼', alias:['孔丘','至圣先师','素王'], role:'confucian', era:'春秋', birth:'前551', death:'前479', nativePlace:'鲁国陬邑', title:'大司寇', globalKey:'figure:kongzi',
  chapters:[{id:'sj047',role:'main'},{id:'sj067',role:'main'},{id:'sj014',role:'minor'}],
  kin:[], relations:[{type:'master',target:'sjp071',label:'问礼于老子'},{type:'master',target:null,label:'弟子三千，有教无类'}], events:['sje022'], crossRefs:[{bookCode:'hs',chapters:['hs030'],note:'《汉书·艺文志》著录其六艺之传'}],
  note:'儒家宗师，布衣入世家之特例。' },

{ id:'sjp073', name:'颜回', style:'子渊', alias:['颜渊'], role:'confucian', era:'春秋', birth:'前521', death:'前481', nativePlace:'鲁', title:'复圣', globalKey:'figure:yanhui',
  chapters:[{id:'sj067',role:'support'},{id:'sj047',role:'support'}],
  kin:[], relations:[{type:'master',target:'sjp072',label:'孔子弟子，四科之首'}], events:[], crossRefs:[],
  note:'一箪食一瓢饮，孔子最称之弟子。' },

{ id:'sjp074', name:'子路', style:'仲由', alias:['仲由','季路'], role:'confucian', era:'春秋', birth:'前542', death:'前480', nativePlace:'鲁', title:'蒲大夫', globalKey:'figure:zilu',
  chapters:[{id:'sj067',role:'support'},{id:'sj047',role:'support'}],
  kin:[], relations:[{type:'master',target:'sjp072',label:'孔子弟子，孔门十哲'}], events:[], crossRefs:[],
  note:'孔门勇者，卫乱结缨而死。' },

{ id:'sjp075', name:'子贡', style:'端木赐', alias:['端木赐','子赣'], role:'diplomat', era:'春秋', birth:'前520', death:'前456', nativePlace:'卫', title:'大夫', globalKey:'figure:zigong',
  chapters:[{id:'sj067',role:'support'},{id:'sj129',role:'support'}],
  kin:[], relations:[{type:'master',target:'sjp072',label:'孔子弟子，货殖致富，结驷连骑'}], events:['sje023'], crossRefs:[],
  note:'一出而存鲁，货殖致富，孔门十哲之一。' },

{ id:'sjp076', name:'司马穰苴', style:'田穰苴', alias:['田穰苴'], role:'general', era:'春秋', birth:null, death:null, nativePlace:'齐', title:'大司马', globalKey:'figure:sima-rangju',
  chapters:[{id:'sj064',role:'main'}],
  kin:[{target:'sjp068',label:'族人'}], relations:[{type:'sovereign',target:null,label:'将齐师御燕晋（齐景公时）'}], events:[], crossRefs:[],
  note:'斩监军庄贾立威，著《司马法》。' },

{ id:'sjp077', name:'扁鹊', style:'越人', alias:['秦越人','扁鹊先生'], role:'physician', era:'战国', birth:'约前407', death:'约前310', nativePlace:'渤海郡鄚', title:'神医', globalKey:'figure:bianque',
  chapters:[{id:'sj105',role:'main'}],
  kin:[], relations:[], events:[], crossRefs:[],
  note:'望闻问切，医术之神。' },

{ id:'sjp078', name:'伯夷', style:null, alias:['孤竹君之子'], role:'literati', era:'商末', birth:null, death:null, nativePlace:'孤竹', title:'隐士', globalKey:'figure:boyi',
  chapters:[{id:'sj061',role:'main'}],
  kin:[{target:'sjp079',label:'弟'}], relations:[{type:'comrade',target:'sjp079',label:'让国同隐首阳'}], events:[], crossRefs:[],
  note:'让国而隐，饿死首阳山。' },

{ id:'sjp079', name:'叔齐', style:null, alias:null, role:'literati', era:'商末', birth:null, death:null, nativePlace:'孤竹', title:'隐士', globalKey:'figure:shuqi',
  chapters:[{id:'sj061',role:'main'}],
  kin:[{target:'sjp078',label:'兄'}], relations:[{type:'comrade',target:'sjp078',label:'让国同隐首阳'}], events:[], crossRefs:[],
  note:'与兄让国，不食周粟。' }
];
