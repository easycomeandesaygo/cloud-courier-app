'use strict';
// Level • topic • headword • meaning • collocation • translation • gate type • choices • contrast or note.
const GLOSS = (function buildGloss(rows){
 return rows.split('\n').map((line,i)=>{
   const [lv,topic,en,zh,phrase,cn,mode,answer,b,c,note]=line.split('|')
   const level=+lv,kind=+mode,id='f3x'+(i+1)
   const tag=['近义词','反义词','固定搭配'][kind]
   const text=kind===2?phrase.replace(new RegExp('\\b'+en+'\\b'),'___'):phrase
   const q=kind===2?'补全搭配，表达「'+cn+'」。':'这段搭配里，'+en+' 的'+tag+'是？'
   const why=phrase+' 意为「'+cn+'」。'+(kind===2?note:en+' 在这里表示「'+zh+'」，'+(kind===1?'与 '+answer+'（'+note+'）意思相反。':'最接近 '+answer+'。'))
   LEX.push({kind,id,word:kind===2?text:en,text,tag,level,q,opts:[answer,b,c],a:0,why})
   return {en,zh,phrase,level,id,topic,cn}
 })
})(`1|环境|protect|保护|protect wildlife|保护野生动物|0|guard|harm|warn|
1|环境|reduce|减少|reduce waste|减少浪费|0|cut|reuse|recycle|
1|环境|recycle|回收再加工|recycle waste|回收废弃物|0|reprocess|abandon|export|
1|环境|pollute|污染|pollute rivers|污染河流|0|contaminate|drain|filter|
1|环境|woodland|林地|natural woodland|天然林地|0|forest|coast|earth|
1|环境|shore|海岸|a rocky shore|岩石海岸|0|coast|earth|rubbish|
1|环境|soil|土壤|garden soil|花园土壤|0|earth|rubbish|forest|
1|环境|waste|垃圾|household waste|家庭垃圾|0|rubbish|forest|coast|
1|环境|dry|干燥的|a dry climate|干燥的气候|1|wet|hot|cold|潮湿的
1|环境|clean|洁净的|clean air|洁净的空气|1|dirty|fresh|empty|肮脏的
1|环境|wild|野生的|wild animals|野生动物|1|tame|free|fierce|驯养的
1|环境|rough|风浪大的|rough seas|风浪很大的海面|1|calm|deep|bare|平静的
1|环境|save|节约|save water|节约用水|1|waste|reduce|reuse|浪费
1|环境|destroy|破坏|destroy habitats|破坏栖息地|1|protect|pollute|disturb|保护
1|环境|plant|种植|plant trees|植树|0|grow|emit|conserve|
1|环境|release|排放|release gases|排放气体|0|emit|conserve|ruin|
1|环境|rainfall|降雨|heavy rainfall|充沛的降雨|0|rain|moisture|flood|
1|环境|stream|小溪|a mountain stream|山间小溪|0|brook|lake|pond|
1|环境|region|地区|a vast region|辽阔的地区|0|area|border|population|
1|环境|season|季节|a wet season|雨季|0|time of year|weather|forecast|
1|交通|route|线路|a bus route|公交线路|0|path|timetable|ticket|
1|交通|fare|票价|a train fare|火车票价|0|ticket cost|ticket type|travel time|
1|交通|trip|旅程|a long trip|漫长的旅程|0|journey|distance|vehicle|
1|交通|jam|拥堵|a traffic jam|堵车|0|blockage|crossroads|accident|
1|交通|flights|航班|frequent flights|频繁的航班|0|air journeys|airports|airlines|
1|交通|safe|安全的|a safe crossing|安全的过街处|1|unsafe|slow|busy|不安全的
1|交通|crowded|拥挤的|a crowded bus|拥挤的公交车|1|empty|busy|open|空的
1|交通|narrow|狭窄的|a narrow road|狭窄的道路|1|wide|steep|long|宽的
1|交通|board|登上|board a train|登上列车|0|get on|pass by|get off|
1|交通|cross|横穿|cross the road|横穿马路|0|go across|run along|block|
1|交通|delay|延误|delay a flight|推迟航班|1|advance|call off|put off|提前
1|交通|reach|到达|reach the exit|到达出口|0|get to|get on|go across|
1|交通|port|港口|a busy port|繁忙的港口|0|harbour|way|stop|
1|交通|road|道路|a village road|乡间道路|0|way|bend|lane|
1|交通|stop|停靠站|a bus stop|公交站|2|stop|hold|pause|bus stop 是公交停靠站，不能把表示短暂停顿的 pause 直接当作车站。
1|交通|sign|标志|a road sign|道路标志|0|marker|harbour|way|
1|交通|carry|运输|carry goods|运输货物|0|transport|weigh|buy|
1|交通|fix|修理|fix a car|修车|0|repair|drive|sell|
1|交通|park|停放|park a vehicle|停放车辆|2|park|perch|plant|停放车辆用 park a vehicle，perch 通常描述鸟栖息在高处。
1|交通|follow|沿着走|follow a route|沿指定路线行进|0|stick to|shorten|plan|
1|教育|campus|校园|a university campus|大学校园|0|college site|lesson|quiz|
1|教育|class|课|an evening class|晚间课程|0|lesson|quiz|assignment|
1|教育|test|测验|a short test|小测验|0|quiz|text|class|
1|教育|task|任务|a difficult task|艰巨的任务|0|assignment|skill|score|
1|教育|learn|学习|learn new skills|学习新技能|0|acquire|teach|forget|
1|教育|teach|教授|teach adults|教授成年人|0|instruct|select|fail|
1|教育|choose|选择|choose a course|选择课程|0|select|complete|cancel|
1|教育|pass|通过|pass an exam|通过考试|1|fail|take|revise|不及格
1|教育|clever|聪明的|a clever student|聪明的学生|1|dull|curious|talented|迟钝的
1|教育|hard|困难的|a hard question|难题|1|easy|typical|lengthy|容易的
1|教育|basic|基础的|a basic skill|基本技能|1|advanced|useful|vital|高级的
1|教育|useful|有用的|a useful book|有用的书|0|helpful|costly|thick|
1|教育|topic|主题|a history topic|历史话题|0|subject|summary|lecture|
1|教育|skill|技能|a language skill|语言技能|0|ability|mark|regulation|
1|教育|score|分数|a high score|高分|0|mark|method|record|
1|教育|rule|规定|a strict rule|严格的规定|0|regulation|subject|ability|
1|教育|check|核查|check answers|核对答案|0|verify|clarify|say again|
1|教育|explain|解释|explain an idea|解释一个想法|0|clarify|repeat|memorise|
1|教育|repeat|重复|repeat a word|重复单词|0|say again|summarise|analyse|
1|教育|remember|记得|remember facts|记住事实|0|recall|verify|clarify|
1|社会|resident|居民|an elderly resident|老年居民|0|inhabitant|visitor|commuter|
1|社会|community|社区|the local community|当地社区|0|local group|location|authority|
1|社会|town|城镇|a small town|小城镇|0|urban area|valley|junction|
1|社会|street|街道|a quiet street|安静的街道|0|road|inhabitant|local group|
1|社会|fair|公正的|a fair decision|公正的决定|1|unfair|neutral|wise|不公正的
1|社会|free|免费的|a free service|免费服务|2|free|freely|freedom|这里修饰名词 service，要用形容词 free，而不是副词 freely 或名词 freedom。
1|社会|low|低的|a low income|低收入|1|high|fixed|weekly|高的
1|社会|shared|共用的|a shared kitchen|共用厨房|0|communal|cheap|rented|
1|社会|help|帮助|help neighbours|帮助邻居|0|assist|oppose|replace|
1|社会|join|加入|join a group|加入团体|0|enter|lead|form|
1|社会|share|合住|share a flat|合租公寓|0|live jointly|sublet|sell|
1|社会|move|搬迁|move house|搬家|0|relocate|renovate|purchase|
1|社会|risk|风险|a serious risk|重大风险|0|danger|accident|benefit|
1|社会|need|需求|a housing need|住房需求|0|requirement|entitlement|occasion|
1|社会|right|权利|a legal right|法定权利|0|entitlement|occasion|danger|
1|社会|event|活动|a local event|当地活动|0|occasion|danger|requirement|
1|社会|equal|相等的|equal pay|同等薪酬|1|unequal|low|basic|不相等的
1|社会|quiet|安静的|a quiet suburb|安静的郊区|1|noisy|silent|empty|吵闹的
1|社会|friendly|友好的|a friendly host|友好的主人|1|hostile|polite|strange|不友好的
1|社会|large|成员多的|a large family|大家庭|1|small|close|young|小的
1|经济|wage|工资|a monthly wage|月薪|0|pay|debt|contract|
1|经济|shop|商店|a small shop|小商店|0|store|label|customer|
1|经济|firm|公司|a local firm|当地公司|0|company|customer|factory|
1|经济|job|工作|a new job|新工作|0|position|location|employer|
1|经济|earn|赚取|earn a salary|挣工资|2|earn|do|win|通过工作挣得工资用 earn a salary，win 多用于赢得奖项。
1|经济|spend|花费|spend money|花钱|1|save|invest|lend|节省
1|经济|hire|雇用|hire workers|招聘工人|1|dismiss|train|recruit|解雇
1|经济|lend|借出|lend money|借钱给别人|1|borrow|spend|owe|借入
1|经济|cheap|便宜的|a cheap ticket|便宜的票|1|expensive|simple|basic|昂贵的
1|经济|expensive|昂贵的|an expensive car|昂贵的汽车|0|costly|cheap|firm|
1|经济|busy|繁忙的|a busy market|繁忙的市场|0|lively|profitable|large|
1|经济|full|全额的|a full refund|全额退款|1|partial|fixed|total|部分的
1|经济|drop|下降|a sharp drop|大幅下跌|0|fall|charge|goal|
1|经济|fee|费用|a small fee|少量费用|0|charge|benefit|debt|
1|经济|target|目标|a sales target|销售目标|0|goal|estimate|record|
1|经济|deal|交易|an export deal|出口交易|0|agreement|fall|charge|
1|经济|buy|购买|buy products|购买产品|0|purchase|sell|borrow|
1|经济|sell|出售|sell goods|出售商品|1|buy|trade|supply|购买
1|经济|own|拥有|own a business|拥有企业|0|possess|sell|launch|
1|经济|run|经营|run a factory|经营工厂|0|manage|supply|repair|
1|科技|device|设备|a mobile device|移动设备|0|gadget|user|programme|
1|科技|error|错误|a data error|数据错误|0|mistake|update|input|
1|科技|tool|工具|a new tool|新工具|0|instrument|feature|file|
1|科技|team|团队|a support team|支持团队|0|group|skill|product|
1|科技|send|发送|send a message|发送消息|1|receive|reply|write|接收
1|科技|store|储存|store data|储存数据|0|keep|share|process|
1|科技|delete|删除|delete a file|删除文件|1|retain|display|send|保留
1|科技|connect|连接|connect devices|连接设备|1|disconnect|update|combine|断开连接
1|科技|simple|简单的|a simple design|简单的设计|1|complex|plain|normal|复杂的
1|科技|smart|智能的|a smart system|智能系统|0|intelligent|digital|cheap|
1|科技|slow|缓慢的|a slow network|缓慢的网络|1|fast|weak|wireless|快速的
1|科技|broken|损坏的|a broken screen|损坏的屏幕|0|damaged|bright|blank|
1|科技|search|搜寻|search for files|搜索文件|0|look|wait|pay|
1|科技|build|创建|build a website|创建网站|0|create|browse|block|
1|科技|copy|复制|copy a file|复制文件|0|duplicate|relocate|remove|
1|科技|block|阻止|block access|阻止访问|1|allow|control|detect|允许
1|科技|call|通话|a phone call|电话通话|0|conversation|news report|picture|
1|科技|bulletin|简报|a daily bulletin|每日简报|0|news report|channel|reporter|
1|科技|image|图像|a screen image|屏幕图像|0|picture|screen|camera|
1|科技|clip|短片|a video clip|视频片段|0|short film|full film|caption|
1|健康|diet|日常饮食|a healthy diet|健康饮食|0|food intake|lifestyle|body weight|
1|健康|illness|疾病|a common illness|常见疾病|0|disease|break|workout|
1|健康|rest|休息|a short rest|短暂休息|0|break|journey|walk|
1|健康|exercise|锻炼|daily exercise|日常锻炼|0|workout|habit|treatment|
1|健康|healthy|健康的|healthy adults|健康的成年人|0|fit|weak|ill|
1|健康|weak|微弱的|a weak pulse|微弱的脉搏|1|strong|steady|irregular|强劲的
1|健康|sick|生病的|a sick child|生病的孩子|1|well|active|young|健康的
1|健康|serious|严重的|a serious injury|严重损伤|1|minor|acute|painful|轻微的
1|健康|avoid|避免|avoid injury|避免受伤|0|prevent|treat|detect|
1|健康|treat|治疗|treat patients|治疗患者|0|care for|examine|visit|
1|健康|heal|使愈合|heal a wound|使伤口愈合|0|mend|clean|cover|
1|健康|feed|喂养|feed a baby|喂养婴儿|0|nourish|prevent|wash|
1|健康|doctor|医生|a hospital doctor|医院医生|0|physician|patient|pharmacist|
1|健康|injury|受伤|a sports injury|运动损伤|0|harm|disease|training|
1|健康|pain|疼痛|back pain|背痛|0|ache|wound|infection|
1|健康|habit|习惯|a sleeping habit|睡眠习惯|0|routine|diet|event|
1|健康|fresh|新鲜的|fresh fruit|新鲜水果|1|stale|raw|sweet|不新鲜的
1|健康|light|少量的|a light meal|简餐|1|heavy|low-cost|hot|丰盛的
1|健康|regular|有规律的|regular exercise|规律锻炼|1|irregular|intense|daily|不规律的
1|健康|health|健康|a health risk|健康风险|0|well-being|clinic|treatment|
1|文化|custom|习俗|a local custom|当地习俗|0|tradition|tale|performance|
1|文化|story|故事|a folk story|民间故事|0|tale|tradition|custom|
1|文化|show|演出|a theatre show|戏剧演出|0|performance|celebration|tradition|
1|文化|festival|节庆|a music festival|音乐节|0|celebration|rehearsal|concert|
1|文化|famous|著名的|a famous actor|著名演员|0|well-known|wealthy|successful|
1|文化|popular|受欢迎的|a popular song|受欢迎的歌曲|0|well-liked|recent|traditional|
1|文化|modern|现代的|a modern museum|现代博物馆|1|ancient|urban|current|古代的
1|文化|rare|罕见的|a rare painting|罕见的画作|1|common|popular|ancient|常见的
1|文化|visit|参观|visit a museum|参观博物馆|0|go to|study|describe|
1|文化|enjoy|享受|enjoy a concert|欣赏音乐会|0|delight in|organise|review|
1|文化|design|设计|design a poster|设计海报|0|plan|print|display|
1|文化|paint|画出|paint a scene|描绘场景|0|depict|frame|exhibit|
1|文化|language|语言|a foreign language|外语|0|tongue|celebrity|bearer|
1|文化|star|明星|a film star|电影明星|0|celebrity|audience|director|
1|文化|holder|持有人|a ticket holder|持票人|0|bearer|price|seller|
1|文化|crowd|人群|a small crowd|一小群人|0|gathering|tongue|celebrity|
1|文化|live|实时的|a live broadcast|直播|1|recorded|national|weekly|录制的
1|文化|local|本地的|a local tradition|本地传统|1|foreign|nearby|popular|外地的
1|文化|beautiful|美丽的|a beautiful view|美景|1|ugly|unusual|pleasant|丑陋的
1|文化|strange|奇怪的|a strange sound|奇怪的声音|1|familiar|sudden|clear|熟悉的
1|学术|example|例子|a clear example|清楚的例子|0|instance|proposal|account|
1|学术|plan|计划|a research plan|研究计划|0|proposal|result|debate|
1|学术|report|报告|a short report|简短报告|0|account|cause|instance|
1|学术|reason|原因|a possible reason|可能的原因|0|cause|instance|proposal|
1|学术|collect|收集|collect data|收集数据|0|gather|analyse|compare|
1|学术|compare|比较|compare two results|比较两个结果|0|weigh up|combine|calculate|
1|学术|find|找到|find a solution|找到解决办法|0|discover|tally|gather|
1|学术|count|计数|count the votes|统计票数|0|tally|gather|announce|
1|学术|true|真实的|a true statement|真实的陈述|1|false|vague|plain|虚假的
1|学术|false|错误的|a false claim|不实的说法|0|untrue|negative|doubtful|
1|学术|key|关键的|a key finding|关键发现|0|important|obvious|recent|
1|学术|clear|明显的|a clear pattern|清晰的规律|1|unclear|specific|general|不清楚的
1|学术|answer|答案|a final answer|最终答案|0|response|question|method|
1|学术|idea|想法|a rough idea|大致的想法|0|notion|shift|section|
1|学术|change|变化|a big change|巨大变化|0|shift|section|response|
1|学术|part|部分|a small part|一小部分|0|section|response|notion|
1|学术|ask|提出|ask a question|提出问题|2|ask|tell|talk|提出问题用 ask a question，tell 常接故事或消息。
1|学术|present|展示|present results|展示结果|0|display|withhold|predict|
1|学术|prove|证明|prove a point|证明一个观点|0|demonstrate|assume|question|
1|学术|solve|解决|solve a problem|解决问题|0|resolve|measure|ignore|
1|趋势|growth|增长|a steady growth rate|稳定的增长率|1|decline|strength|stability|减少
1|趋势|trend|趋势|a clear trend|明显趋势|0|direction|peak|cycle|
1|趋势|gap|差距|a small gap|小差距|0|difference|proportion|total|
1|趋势|period|时期|a short period|短暂时期|0|interval|expansion|direction|
1|趋势|sudden|突然的|a sudden fall|突然下降|1|gradual|steep|regular|逐渐的
1|趋势|steady|稳定的|a steady pace|平稳的速度|1|unsteady|minor|even|不平稳的
1|趋势|great|大量的|a great deal of effort|大量努力|2|great|strong|heavy|a great deal of 是固定数量表达，后面接不可数名词。
1|趋势|tiny|极小的|a tiny amount|极少量|0|minute|total|exact|
1|趋势|begin|开始|begin a project|启动项目|1|finish|plan|launch|完成
1|趋势|end|结束|end a debate|结束辩论|0|finish|interrupt|lead|
1|趋势|continue|继续|continue the work|继续工作|1|stop|delay|start|停止
1|趋势|pause|暂停|pause the trial|暂停试验|0|suspend|extend|complete|
1|趋势|main|主要的|the main cause|主要原因|0|principal|usual|lengthy|
1|趋势|common|常见的|a common feature|常见特征|1|unusual|popular|simple|不寻常的
1|趋势|long|漫长的|a long process|漫长的过程|1|short|slow|complex|短暂的
1|趋势|brief|简短的|a brief summary|简短摘要|1|lengthy|simple|exact|冗长的
1|趋势|roughly|大约|roughly half|大约一半|0|about|exactly|always|
1|趋势|nearly|几乎|sales nearly doubled|销量几乎翻倍|0|almost|only|fully|
1|趋势|slowly|缓慢地|temperatures rose slowly|气温缓慢上升|0|gradually|rapidly|suddenly|
1|趋势|quickly|迅速地|demand rose quickly|需求迅速增长|0|rapidly|slowly|slightly|
2|环境|habitat|栖息地|a natural habitat|天然栖息地|0|home|food chain|climate|
2|环境|erosion|侵蚀|coastal erosion|海岸侵蚀|0|wearing away|flooding|warming|
2|环境|reserve|储备|a water reserve|水资源储备|0|stock|outlet|container|
2|环境|emissions|排放物|industrial emissions|工业排放物|0|discharges|resources|storage|
2|环境|renewable|可再生的|renewable energy|可再生能源|1|nonrenewable|natural|green|不可再生的
2|环境|toxic|有毒的|toxic waste|有毒废物|1|harmless|recycled|liquid|无害的
2|环境|dense|茂密的|a dense forest|茂密的森林|1|sparse|evergreen|lush|稀疏的
2|环境|fragile|脆弱的|a fragile ecosystem|脆弱的生态系统|1|robust|diverse|rare|强健的
2|环境|restore|修复|restore wetlands|修复湿地|0|renew|take in|get rid|
2|环境|absorb|吸收|absorb heat|吸收热量|0|take in|give off|transfer|
2|环境|dispose|处理掉|dispose of waste|处理废物|0|get rid|endanger|renew|
2|环境|threaten|威胁|threaten wildlife|威胁野生动物|0|endanger|renew|take in|
2|环境|landscape|景观|a remote landscape|偏远地区的景观|0|scenery|climate|territory|
2|环境|shelter|庇护所|a wildlife shelter|野生动物庇护所|0|refuge|incline|rocky ridge|
2|环境|slope|斜坡|a steep slope|陡坡|0|incline|rocky ridge|scenery|
2|环境|reef|礁|a coral reef|珊瑚礁|0|rocky ridge|open water|rock pool|
2|环境|harsh|严酷的|a harsh climate|严酷的气候|1|mild|stable|dry|轻微的
2|环境|diverse|多样化的|a diverse habitat|多样化的栖息地|1|uniform|unusual|widespread|单一的
2|环境|mutual|共同的|a mutual benefit|共同利益|0|shared|financial|lasting|
2|环境|gradual|逐渐的|a gradual thaw|逐渐解冻|1|sudden|annual|natural|突然的
2|交通|network|网络|a rail network|铁路网络|0|system|station|junction|
2|交通|terminal|航站楼|an air terminal|机场航站楼|0|station|departure|entrance|
2|交通|crossing|过境点|a border crossing|边境口岸|0|entry point|ship|system|
2|交通|vessel|船只|a passenger vessel|客船|0|ship|system|station|
2|交通|direct|直接的|a direct route|直接路线|1|indirect|rapid|straight|间接的
2|交通|efficient|高效的|efficient use of fuel|高效利用燃料|1|wasteful|frequent|minimal|浪费的
2|交通|convenient|方便的|a convenient route|便利路线|0|handy|late|indirect|
2|交通|delayed|推迟的|a delayed departure|推迟发车|0|late|cancelled|indirect|
2|交通|distribute|分发|distribute leaflets|分发传单|0|hand out|sort|receive|
2|交通|deliver|递送|deliver parcels|递送包裹|0|bring|collect|weigh|
2|交通|inspect|检查|inspect vehicles|检查车辆|0|examine|register|repair|
2|交通|replace|替换|replace engines|更换发动机|0|substitute|retain|inspect|
2|交通|traffic|交通流量|heavy traffic|车流量大|2|traffic|journey|fare|交通流量大用 heavy traffic。journey 表示行程，fare 表示车费。
2|交通|bend|弯道|a dangerous bend|危险弯道|0|curve|edge|lane|
2|交通|journey|旅程|a journey abroad|出国旅行|0|trip|direction|route|
2|交通|hub|枢纽|a transport hub|交通枢纽|0|centre|destination|boundary|
2|交通|restrict|限制|restrict parking|限制停车|0|limit|lengthen|banish|
2|交通|extend|延长|extend a railway|延长铁路线|0|lengthen|drive|set up|
2|交通|operate|驾驶|operate a vehicle|驾驶车辆|0|drive|set up|limit|
2|交通|install|安装|install cameras|安装摄像头|0|set up|repair|remove|
2|教育|scheme|方案|a training scheme|培训方案|0|programme|material|evaluation|
2|教育|content|内容|course content|课程内容|0|material|evaluation|condition|
2|教育|assessment|评估|a final assessment|期末评估|0|evaluation|condition|programme|
2|教育|requirement|必要条件|an entry requirement|入学条件|0|condition|programme|material|
2|教育|practical|实用的|a practical skill|实用技能|0|useful|symbolic|physical|
2|教育|formal|正式的|a formal lesson|正式课程|1|informal|planned|direct|非正式的
2|教育|complex|复杂的|a complex topic|复杂的话题|0|complicated|autonomous|useful|
2|教育|independent|自主的|an independent learner|自主学习者|1|dependent|talented|social|依赖他人的
2|教育|enrol|注册入学|enrol in college|注册上大学|0|register|graduate|teach|
2|教育|revise|复习|revise for exams|复习备考|0|review|apply|evaluate|
2|教育|assess|评估|assess progress|评估进步|0|evaluate|record|predict|
2|教育|attend|出席|attend lectures|听讲座|0|go to|prepare|give|
2|教育|lecture|讲座|a university lecture|大学讲座|0|talk|teacher|mark|
2|教育|tutor|辅导教师|a course tutor|课程导师|0|teacher|mark|funding|
2|教育|grade|成绩|a high grade|高分|0|mark|funding|talk|
2|教育|grant|资助金|a research grant|科研资助|0|funding|talk|teacher|
2|教育|capable|有能力的|a capable student|能力强的学生|1|incapable|qualified|new|无能力的
2|教育|relevant|相关的|a relevant example|相关例子|1|irrelevant|specific|familiar|不相关的
2|教育|mandatory|强制的|a mandatory module|必修模块|1|optional|practical|graded|可选的
2|教育|typical|典型的|a typical mistake|典型错误|1|unusual|ordinary|serious|不寻常的
2|社会|authority|政府机构|a local authority|地方政府|0|council|amenity|standard|
2|社会|facility|设施|a public facility|公共设施|0|amenity|standard|argument|
2|社会|norm|行为规范|a social norm|社会规范|0|standard|argument|council|
2|社会|dispute|争论|a public dispute|公开争论|0|argument|conference|agreement|
2|社会|legal|法定的|a legal obligation|法定义务|0|statutory|voluntary|normal|
2|社会|charitable|慈善的|a charitable donation|慈善捐赠|0|benevolent|affluent|at risk|
2|社会|wealthy|富裕的|a wealthy district|富裕的地区|1|poor|average|stable|贫穷的
2|社会|vulnerable|易受伤害的|a vulnerable group|弱势群体|0|at risk|protected|privileged|
2|社会|promote|促进|promote equality|促进平等|0|encourage|regulate|announce|
2|社会|tackle|应对|tackle poverty|应对贫困|0|address|report|observe|
2|社会|represent|代表|represent voters|代表选民|0|speak for|apply|invite|
2|社会|enforce|执行|enforce the law|执法|0|apply|amend|propose|
2|社会|duty|责任|a legal duty|法定责任|0|obligation|action plan|small group|
2|社会|policy|政策|a local policy|当地政策|0|action plan|small group|worry|
2|社会|minority|少数群体|an ethnic minority|少数族群|0|small group|worry|obligation|
2|社会|concern|担忧|a common concern|普遍的担忧|0|worry|obligation|action plan|
2|社会|elderly|年长的|an elderly person|老年人|0|aged|retired|disabled|
2|社会|regional|地区性的|a regional policy|地区政策|0|local|nonviolent|twofold|
2|社会|peaceful|和平的|a peaceful protest|和平抗议|1|violent|public|planned|暴力的
2|社会|dual|双重的|a dual role|双重角色|0|twofold|single|shared|
2|经济|surge|激增|a price surge|价格激增|0|jump|decline|forecast|
2|经济|forecast|预测|a sales forecast|销售预测|0|prediction|target|analysis|
2|经济|enterprise|企业|a small enterprise|小型企业|0|business|grant|jump|
2|经济|subsidy|补贴|a public subsidy|政府补贴|0|grant|jump|prediction|
2|经济|affordable|负担得起的|an affordable home|可负担的住房|0|within reach|high-value|luxurious|
2|经济|profitable|盈利的|a profitable business|盈利的企业|1|unprofitable|stable|costly|不盈利的
2|经济|stable|稳定的|a stable currency|稳定的货币|1|unstable|secure|foreign|不稳定的
2|经济|modest|不高的|a modest income|不高的收入|0|limited|in budget|lucrative|
2|经济|invest|投入|invest capital|投入资本|0|put in|raise|borrow|
2|经济|compete|竞争|compete for clients|争夺客户|0|vie|cooperate|search|
2|经济|attract|吸引|attract investors|吸引投资者|0|draw|advise|meet|
2|经济|supply|供应|supply goods|供应商品|0|provide|produce|import|
2|经济|cost|成本|a production cost|生产成本|0|expense|emergency|price cut|
2|经济|crisis|危机|a financial crisis|金融危机|0|emergency|price cut|associate|
2|经济|discount|折扣|a cash discount|现金折扣|0|price cut|associate|expense|
2|经济|partner|伙伴|a trading partner|贸易伙伴|0|associate|expense|emergency|
2|经济|commercial|商业的|a commercial aim|商业目的|0|business|short-term|foreign|
2|经济|temporary|临时的|a temporary post|临时职位|1|permanent|seasonal|official|永久的
2|经济|overseas|海外的|an overseas market|海外市场|0|foreign|domestic|expanding|
2|经济|growing|增长中的|a growing industry|发展中的行业|1|shrinking|foreign|profitable|萎缩的
2|科技|fault|故障|a technical fault|技术故障|0|defect|revision|entry|
2|科技|update|更新|a software update|软件更新|0|revision|password|display|
2|科技|record|记录|a digital record|电子记录|0|entry|obstacle|defect|
2|科技|barrier|屏障|a security barrier|安全屏障|0|obstacle|protocol|advantage|
2|科技|advanced|先进的|an advanced device|先进设备|0|high-tech|protected|mobile|
2|科技|secure|安全的|a secure website|安全的网站|1|unsafe|public|private|不安全的
2|科技|portable|便携的|a portable charger|便携充电器|0|mobile|fixed|durable|
2|科技|wireless|无线的|a wireless connection|无线连接|0|cable-free|portable|protected|
2|科技|develop|开发|develop an app|开发应用|0|create|pick up|move|
2|科技|detect|探测到|detect a signal|检测信号|0|pick up|transmit|amplify|
2|科技|transfer|传输|transfer data|传输数据|0|move|track|create|
2|科技|monitor|监测|monitor performance|监测性能|0|track|create|improve|
2|科技|feature|特征|a design feature|设计特点|0|attribute|version|technique|
2|科技|model|型号|a product model|产品型号|0|version|pattern|technique|
2|科技|method|方法|a technical method|技术方法|0|technique|breakdown|attribute|
2|科技|failure|失灵|a system failure|系统失灵|1|success|delay|progress|成功
2|科技|novel|新颖的|a novel approach|新颖的方法|1|familiar|recent|clever|熟悉的
2|科技|digital|数字化的|a digital format|数字格式|0|electronic|by hand|small|
2|科技|manual|手工的|a manual process|手工操作过程|2|manual|manually|mechanise|修饰 process 需要形容词，manual 表示由人手工完成。
2|科技|minor|轻微的|a minor fault|轻微故障|1|major|urgent|sudden|重大的
2|健康|condition|疾病|a medical condition|疾病|0|illness|meal|reaction|
2|健康|meal|一餐|a school meal|学校餐食|2|meal|eat|dine|school meal 指学校供应的一餐。eat 和 dine 都是动词。
2|健康|response|反应|a stress response|应激反应|0|reaction|sign|illness|
2|健康|symptom|症状|a physical symptom|身体症状|0|sign|illness|meal|
2|健康|severe|严重的|a severe infection|严重感染|1|mild|frequent|obvious|轻微的
2|健康|mild|轻微的|a mild headache|轻微头痛|0|slight|standard|severe|
2|健康|vital|不可或缺的|a vital organ|重要器官|0|essential|standard|healthy|
2|健康|routine|常规的|a routine check|常规检查|0|standard|serious|slight|
2|健康|prevent|预防|prevent disease|预防疾病|0|ward off|get over|diagnose|
2|健康|recover|康复|recover from injury|伤后康复|0|get better|sustain|ease|
2|健康|maintain|保持|maintain fitness|保持健康|0|sustain|ease|ward off|
2|健康|relieve|减轻|relieve pain|缓解疼痛|0|ease|avoid|worsen|
2|健康|benefit|益处|a health benefit|健康益处|0|advantage|cause|consequence|
2|健康|procedure|操作流程|a medical procedure|医疗操作|0|process|target|disease|
2|健康|goal|目标|a fitness goal|健身目标|0|target|disease|advantage|
2|健康|disorder|病症|a common disorder|常见病症|0|disease|advantage|process|
2|健康|balanced|均衡的|a balanced diet|均衡饮食|0|well-rounded|long-term|damaging|
2|健康|chronic|慢性的|a chronic illness|慢性病|1|acute|mild|serious|急性的
2|健康|harmful|有害的|a harmful habit|有害习惯|1|beneficial|common|risky|有益的
2|健康|mental|脑力的|a mental task|脑力任务|0|cognitive|physical|emotional|
2|文化|monument|纪念物|a historic monument|历史纪念碑|0|memorial|display|custom|
2|文化|exhibition|展览|a public exhibition|公开展览|0|display|custom|spectators|
2|文化|tradition|传统|a family tradition|家庭传统|0|custom|ancestry|memorial|
2|文化|audience|观众|a local audience|当地观众|0|spectators|memorial|display|
2|文化|original|原作的|an original painting|绘画原作|0|not a copy|modern|popular|
2|文化|historic|有历史意义的|a historic moment|历史性时刻|0|momentous|typical|modern|
2|文化|classic|典型的|a classic example|典型案例|0|typical|dated|exceptional|
2|文化|unique|独一无二的|a unique style|独特风格|0|distinctive|ordinary|common|
2|文化|perform|表演|perform a play|表演戏剧|0|act out|write|direct|
2|文化|display|展示|display artwork|展示艺术品|0|exhibit|sell|collect|
2|文化|translate|翻译|translate a poem|翻译诗歌|0|render|write|publish|
2|文化|inspire|激励|inspire artists|激励艺术家|0|motivate|hire|exhibit|
2|文化|object|物件|a museum object|博物馆藏品|0|item|location|subject|
2|文化|venue|举办场地|a concert venue|音乐会场地|0|location|subject|self-image|
2|文化|theme|主题|a literary theme|文学主题|0|subject|self-image|item|
2|文化|identity|身份认同|a cultural identity|文化认同|0|self-image|item|location|
2|文化|distinct|独特的|a distinct style|鲜明风格|0|distinctive|inventive|countrywide|
2|文化|creative|富有创意的|a creative solution|创造性解决方案|0|inventive|countrywide|deserving|
2|文化|national|全国性的|a national symbol|国家象征|0|countrywide|deserving|distinctive|
2|文化|worthy|值得支持的|a worthy cause|值得支持的事业|0|deserving|familiar|legal|
2|学术|aim|目的|a research aim|研究目的|0|purpose|explanation|subset|
2|学术|theory|理论|a general theory|一般理论|0|explanation|evidence|conclusion|
2|学术|sample|样本|a survey sample|调查样本|0|subset|result|purpose|
2|学术|outcome|结果|a possible outcome|可能结果|0|result|purpose|method|
2|学术|analyse|分析|analyse data|分析数据|0|examine|gather|forecast|
2|学术|identify|确定|identify causes|查明原因|0|pinpoint|forecast|compare|
2|学术|predict|预测|predict changes|预测变化|0|forecast|verify|examine|
2|学术|confirm|证实|confirm findings|证实发现|0|verify|challenge|announce|
2|学术|logical|合乎逻辑的|a logical argument|合乎逻辑的论证|1|illogical|brief|strict|不合逻辑的
2|学术|specific|具体的|a specific example|具体例子|1|general|relevant|exact|笼统的
2|学术|similar|相似的|a similar pattern|相似模式|1|different|common|related|不同的
2|学术|significant|显著的|a significant effect|显著影响|0|notable|reasonable|particular|
2|学术|definition|定义|a legal definition|法律定义|0|meaning|element|difference|
2|学术|factor|因素|a key factor|关键因素|0|element|difference|opinion|
2|学术|contrast|明显差异|a clear contrast|鲜明对比|0|difference|agreement|similarity|
2|学术|view|看法|an expert view|专家观点|0|opinion|meaning|element|
2|学术|conduct|开展|conduct research|开展研究|0|carry out|pay for|summarise|
2|学术|gather|收集|gather evidence|收集证据|0|collect|sum up|explain|
2|学术|summarise|总结|summarise results|概括结果|0|sum up|predict|gather|
2|学术|interpret|解读|interpret data|解读数据|0|explain|carry out|collect|
2|趋势|decrease|减少|a slight decrease|小幅下降|1|increase|range|peak|增长
2|趋势|peak|峰值|a sharp peak|尖峰|0|high point|share|span|
2|趋势|proportion|比例|a small proportion|小比例|0|share|cost|rate|
2|趋势|range|范围|a wide range|很广的范围|0|span|decline|frequency|
2|趋势|dramatic|幅度巨大的|a dramatic rise|急剧增长|0|striking|gradual|lasting|
2|趋势|slight|轻微的|a slight change|轻微变化|1|major|slow|brief|重大的
2|趋势|continuous|连续的|a continuous process|连续过程|1|intermittent|time-related|sudden|间断的
2|趋势|temporal|时间上的|a temporal pattern|时间模式|0|time-related|economic|regional|
2|趋势|exceed|超过|exceed expectations|超出预期|0|surpass|differ|stay|
2|趋势|vary|各不相同|vary in size|大小各异|0|differ|stay|double|
2|趋势|remain|保持|remain stable|保持稳定|0|stay|double|vary|
2|趋势|double|使翻倍|to double production|使产量翻倍|2|double|twice|doubling|to 后用动词原形 double，表示使产量增至原来的两倍。twice 是副词，doubling 不是原形。
2|趋势|total|总共的|the total cost|总成本|0|overall|last|mean|
2|趋势|final|最后的|the final stage|最后阶段|1|first|annual|previous|最初的
2|趋势|average|平均的|the average figure|平均数值|0|mean|prior|overall|
2|趋势|previous|先前的|the previous year|上一年|1|next|initial|current|下一个的
2|趋势|sharply|大幅地|prices rose sharply|价格急剧上涨|0|steeply|slowly|a little|
2|趋势|gradually|逐渐地|costs fell gradually|成本逐渐下降|0|slowly|rapidly|repeatedly|
2|趋势|slightly|小幅地|sales rose slightly|销量略增|1|greatly|gradually|steadily|大幅地
2|趋势|exactly|恰好|profits exactly doubled|利润刚好翻倍|0|precisely|steeply|slowly|
3|环境|deficit|缺口|a water deficit|水资源缺口|1|surplus|reserve|demand|盈余
3|环境|sanctuary|保护区|a wildlife sanctuary|野生动物保护区|0|refuge|decline|special role|
3|环境|degradation|退化|soil degradation|土壤退化|0|decline|conservation|drought|
3|环境|niche|生态位|an ecological niche|生态位|0|special role|shelter|population|
3|环境|pristine|原生态的|a pristine forest|原始森林|0|untouched|polluted|ancient|
3|环境|arid|干旱的|an arid region|干旱地区|1|humid|windy|cold|潮湿的
3|环境|finite|有限的|a finite resource|有限资源|1|infinite|natural|abundant|无限的
3|环境|precarious|不稳定的|a precarious balance|脆弱的平衡|1|stable|equal|fragile|稳定的
3|环境|rehabilitate|修复|rehabilitate damaged land|修复受损土地|0|restore|pollute|exploit|
3|环境|contaminate|污染|contaminate groundwater|污染地下水|0|pollute|restrain|exploit|
3|环境|curb|控制|curb emissions|控制排放|0|restrain|exploit|restore|
3|环境|harness|利用|harness wind energy|利用风能|0|exploit|restrict|store|
3|环境|catchment|集水区|a river catchment|河流集水区|0|basin|source|stream|
3|环境|debris|废弃物|marine debris|海洋垃圾|0|rubbish|dry spell|passage|
3|环境|drought|旱灾|a prolonged drought|长期干旱|0|dry spell|passage|basin|
3|环境|corridor|通道|a wildlife corridor|野生动物通道|0|passage|basin|rubbish|
3|环境|ecological|生态的|ecological balance|生态平衡|2|ecological|ecology|ecologist|修饰 balance 需要形容词 ecological。ecology 是学科，ecologist 是研究者。
3|环境|depleted|被大量消耗的|a depleted stock|被大量消耗的库存|0|reduced|recovered|untapped|
3|环境|sparse|稀疏的|a sparse population|稀疏的人口|0|scattered|immense|settled|
3|环境|vast|广阔的|a vast expanse|广阔的区域|1|tiny|dense|bare|极小的
3|交通|interchange|换乘枢纽|a rail interchange|铁路换乘枢纽|0|junction|choke point|work trip|
3|交通|bottleneck|瓶颈|a traffic bottleneck|交通瓶颈|0|choke point|junction|shortcut|
3|交通|commute|通勤|a daily commute|日常通勤|0|work trip|travel cost|delay|
3|交通|freight|货物|commercial freight|商业货物|0|cargo|junction|choke point|
3|交通|congested|拥堵的|a congested road|拥堵的公路|0|clogged|dangerous|damaged|
3|交通|viable|可行的|a viable alternative|可行的替代方案|1|unworkable|dangerous|costly|不可行的
3|交通|hazardous|危险的|a hazardous crossing|危险路口|1|safe|busy|crowded|安全的
3|交通|integrated|一体化的|an integrated network|一体化网络|0|unified|clogged|workable|
3|交通|divert|使改道|divert traffic|分流车辆|0|redirect|reduce|ban|
3|交通|ease|缓解|ease congestion|缓解拥堵|0|relieve|measure|worsen|
3|交通|facilitate|使更便捷|facilitate travel|便利出行|0|make easier|discourage|postpone|
3|交通|upgrade|升级|upgrade infrastructure|升级基础设施|0|improve|inspect|preserve|
3|交通|toll|通行费|a road toll|道路通行费|0|fee|diversion|enlargement|
3|交通|detour|绕路|a long detour|绕远路|0|diversion|enlargement|crash|
3|交通|expansion|扩建|a port expansion|港口扩建|0|enlargement|crash|fee|
3|交通|collision|碰撞|a head-on collision|正面碰撞|0|crash|fee|diversion|
3|交通|adjacent|相邻的|an adjacent lane|相邻车道|0|neighbouring|parallel|empty|
3|交通|dedicated|专用的|a dedicated lane|专用车道|0|reserved|marked|expensive|
3|交通|strategic|战略性的|a strategic location|具有战略意义的位置|0|key|expensive|neighbouring|
3|交通|costly|昂贵的|a costly overhaul|昂贵的大修|0|expensive|neighbouring|reserved|
3|教育|syllabus|课程大纲|a course syllabus|课程大纲|0|outline|motivation|requirement|
3|教育|incentive|激励因素|a learning incentive|学习动力|0|motivation|requirement|exemption|
3|教育|prerequisite|先决条件|a course prerequisite|选课先决条件|0|requirement|advice|outline|
3|教育|waiver|费用豁免|a tuition waiver|学费减免|0|exemption|discount|charge|
3|教育|vocational|职业技能的|a vocational course|职业课程|0|job-related|inflexible|open to all|
3|教育|rigid|死板的|a rigid curriculum|死板的课程体系|1|flexible|clear|complex|灵活的
3|教育|inclusive|包容的|an inclusive classroom|包容性课堂|0|open to all|capable|job-related|
3|教育|competent|称职的|a competent instructor|称职的教师|0|capable|job-related|inflexible|
3|教育|foster|培养|foster creativity|培养创造力|0|nurture|assess|demand|
3|教育|accommodate|顾及并满足|accommodate different needs|满足不同需求|0|cater for|identify|ignore|
3|教育|consolidate|巩固|consolidate knowledge|巩固知识|0|strengthen|share|test|
3|教育|cultivate|培养|cultivate curiosity|培养好奇心|0|develop|discourage|measure|
3|教育|aptitude|天赋|an aptitude for maths|数学天赋|0|talent|honesty|independence|
3|教育|integrity|诚信|academic integrity|学术诚信|0|honesty|skill|authority|
3|教育|autonomy|自主性|learner autonomy|学习者自主性|1|dependence|intelligence|ownership|依赖
3|教育|supervisor|指导老师|a research supervisor|科研导师|0|adviser|talent|honesty|
3|教育|comprehensive|全面的|a comprehensive review|全面评审|1|partial|detailed|lengthy|部分的
3|教育|abstract|抽象的|an abstract concept|抽象概念|1|concrete|corrective|technical|具体的
3|教育|remedial|补救性的|a remedial class|补习课|0|corrective|choosy|thorough|
3|教育|selective|择优录取的|a selective school|择优录取的学校|0|choosy|inclusive|vocational|
3|社会|reform|改革|a political reform|政治改革|0|change|decline|structure|
3|社会|stigma|污名|a social stigma|社会污名|0|disgrace|structure|disparity|
3|社会|framework|框架|a legal framework|法律框架|0|structure|disparity|change|
3|社会|inequality|不平等|a regional inequality|地区不平等|1|equality|agreement|bias|平等
3|社会|marginalised|被边缘化的|a marginalised group|被边缘化的群体|0|excluded|exploited|disputed|
3|社会|contentious|有争议的|a contentious issue|有争议的问题|0|disputed|law-making|citizen's|
3|社会|legislative|立法的|a legislative body|立法机构|0|law-making|citizen's|excluded|
3|社会|civic|公民的|a civic duty|公民义务|0|citizen's|private|commercial|
3|社会|combat|与之斗争|combat inequality|消除不平等|0|fight|defend|carry out|
3|社会|uphold|维护|uphold rights|维护权利|0|defend|change|reject|
3|社会|implement|实施|implement reforms|落实改革|0|carry out|intervene in|fight|
3|社会|mediate|调解|mediate a dispute|调解争端|0|intervene in|postpone|provoke|
3|社会|verdict|裁决|a court verdict|法庭裁决|0|ruling|trial|appeal|
3|社会|mandate|授权|an official mandate|官方授权|0|authority|movement|net|
3|社会|migration|迁移|a mass migration|大规模迁徙|0|movement|conflict|shortage|
3|社会|net|保障机制|a safety net|安全保障|2|net|nest|knot|a safety net 字面是安全网，引申为能兜底的保障机制。
3|社会|credible|可信的|a credible witness|可信的证人|1|unreliable|unbiased|neutral|不可靠的
3|社会|impartial|公正的|an impartial judge|公正的法官|1|biased|penal|strict|有偏见的
3|社会|punitive|惩罚性的|a punitive measure|惩罚性措施|0|penal|obligatory|believable|
3|社会|binding|有约束力的|a binding agreement|有约束力的协议|1|nonbinding|unfair|costly|无约束力的
3|经济|recession|经济衰退|a deep recession|严重的经济衰退|1|boom|deficit|shortage|繁荣
3|经济|levy|征收的税款|a tax levy|征税|0|charge|subsidy|repayment|
3|经济|surplus|盈余|a trade surplus|贸易顺差|0|excess|income|downturn|
3|经济|revenue|营收|annual revenue|年度营收|0|income|downturn|charge|
3|经济|volatile|波动剧烈的|a volatile market|波动剧烈的市场|1|stable|profitable|quiet|稳定的
3|经济|lucrative|利润丰厚的|a lucrative contract|利润丰厚的合同|0|profitable|strict|budgetary|
3|经济|austere|紧缩的|an austere budget|紧缩的预算|0|strict|annual|growing|
3|经济|fiscal|财政的|a fiscal policy|财政政策|0|budgetary|voluntary|industrial|
3|经济|stimulate|刺激|stimulate demand|刺激需求|0|boost|supply|measure|
3|经济|subsidise|提供补贴|subsidise transport|补贴交通|0|help fund|vary|recover|
3|经济|diversify|使多样化|diversify exports|实现出口多样化|0|vary|boost|recover|
3|经济|recoup|弥补|recoup losses|弥补损失|0|recover|increase|estimate|
3|经济|venture|风险项目|a business venture|商业投资项目|0|enterprise|customs duty|upswing|
3|经济|tariff|关税|a trade tariff|贸易关税|0|customs duty|upswing|subgroup|
3|经济|boom|繁荣期|an economic boom|经济繁荣期|0|upswing|subgroup|enterprise|
3|经济|segment|细分市场|a target segment|目标细分市场|0|subgroup|enterprise|customs duty|
3|经济|fierce|强劲的|a fierce competitor|强劲的对手|0|formidable|demanding|wealthy|
3|经济|laborious|费力的|a laborious task|费力的任务|0|demanding|wealthy|undue|
3|经济|affluent|富裕的|an affluent household|富裕家庭|1|poor|urban|traditional|贫穷的
3|经济|excessive|过高的|an excessive fee|过高的收费|1|reasonable|undue|unfair|合理的
3|科技|breakthrough|突破|a technical breakthrough|技术突破|0|leap forward|limitation|early model|
3|科技|constraint|限制|a storage constraint|存储限制|0|limitation|early model|leak|
3|科技|prototype|原型|a research prototype|研究原型|0|early model|leak|leap forward|
3|科技|breach|数据泄露|a data breach|数据泄露|0|leak|limitation|outage|
3|科技|sophisticated|精密复杂的|a sophisticated device|精密设备|0|advanced|unnecessary|expandable|
3|科技|redundant|多余的|a redundant component|多余的部件|0|unnecessary|expandable|low-cost|
3|科技|scalable|可扩展的|a scalable solution|可扩展的解决方案|0|expandable|sturdy|advanced|
3|科技|robust|结实可靠的|a robust design|结实可靠的设计|0|sturdy|advanced|unnecessary|
3|科技|streamline|精简流程|streamline a process|精简流程|0|simplify|model|put to use|
3|科技|simulate|模拟|simulate traffic|模拟交通|0|model|put to use|invent|
3|科技|deploy|部署|deploy new tools|部署新工具|0|put to use|invent|simplify|
3|科技|devise|设计出|devise a method|设计一种方法|0|invent|improve|evaluate|
3|科技|outage|服务中断|a network outage|网络中断|0|disruption|overload|repair|
3|科技|malfunction|故障|a device malfunction|设备故障|0|failure|feature|upgrade|
3|科技|specification|技术规格|a technical specification|技术规格|0|requirement|fix|test|
3|科技|patch|修补程序|a software patch|软件补丁|0|fix|disruption|failure|
3|科技|intuitive|容易上手的|an intuitive interface|易上手的界面|0|easy to use|attractive|complicated|
3|科技|seamless|衔接顺畅的|a seamless transition|平稳过渡|0|smooth|repeated|rapid|
3|科技|recurring|反复发生的|a recurring fault|反复出现的故障|0|repeated|incompatible|easy to use|
3|科技|compatible|兼容的|compatible software|兼容的软件|1|incompatible|unreliable|adaptable|不兼容的
3|健康|outbreak|突然暴发|a disease outbreak|疾病暴发|0|flare-up|recovery|treatment|
3|健康|recovery|康复|a rapid recovery|迅速康复|0|healing|consumption|disruption|
3|健康|intake|摄入量|daily intake|每日摄入量|0|consumption|disruption|flare-up|
3|健康|disturbance|紊乱|a sleep disturbance|睡眠紊乱|0|disruption|flare-up|healing|
3|健康|sedentary|久坐少动的|a sedentary lifestyle|久坐的生活方式|1|active|busy|balanced|活跃的
3|健康|contagious|有传染性的|a contagious illness|传染病|0|infectious|hard to spot|severe|
3|健康|subtle|不易察觉的|a subtle symptom|不明显的症状|1|obvious|severe|mild|明显的
3|健康|acute|严重的|an acute crisis|严重危机|0|severe|inactive|infectious|
3|健康|compound|使加剧|compound the problem|使问题加剧|0|worsen|give|discourage|
3|健康|administer|施予|administer treatment|施予治疗|0|give|discourage|increase|
3|健康|deter|阻止|deter unhealthy behaviour|抑制不健康行为|0|discourage|increase|worsen|
3|健康|boost|提高|boost immunity|提高免疫力|0|increase|worsen|give|
3|健康|prevalence|流行程度|the prevalence of obesity|肥胖的流行程度|0|frequency|feature|treatment|
3|健康|trait|特征|a genetic trait|遗传特征|0|feature|treatment|routine|
3|健康|remedy|疗法|an effective remedy|有效疗法|0|treatment|routine|diagnosis|
3|健康|regimen|养生方案|a daily regimen|日常养生方案|0|routine|frequency|feature|
3|健康|persistent|持续的|a persistent cough|持续咳嗽|1|short-lived|fatal|severe|短暂的
3|健康|lethal|致命的|a lethal dose|致命剂量|1|nonfatal|moderate|small|不致命的
3|健康|strenuous|费力的|strenuous exercise|剧烈运动|0|demanding|nourishing|lasting|
3|健康|nutritious|富含营养的|a nutritious meal|营养丰富的一餐|0|nourishing|simple|filling|
3|文化|legacy|遗产|a cultural legacy|文化遗产|0|heritage|big display|description|
3|文化|spectacle|壮观场面|a public spectacle|公众奇观|0|big display|audience|festival|
3|文化|account|记述|a historical account|历史记述|0|description|category|heritage|
3|文化|genre|体裁|a literary genre|文学体裁|0|category|heritage|big display|
3|文化|authentic|真实的|an authentic artefact|真品文物|1|fake|symbolic|elaborate|伪造的
3|文化|iconic|标志性的|an iconic building|标志性建筑|0|symbolic|modern|ordinary|
3|文化|intricate|错综复杂的|an intricate design|复杂精细的设计|0|elaborate|famous|genuine|
3|文化|renowned|享有盛名的|a renowned composer|知名作曲家|0|famous|genuine|symbolic|
3|文化|depict|描绘|depict rural life|描绘乡村生活|0|portray|bring back|honour|
3|文化|evoke|唤起|evoke memories|唤起回忆|0|bring back|record|forget|
3|文化|commemorate|纪念|commemorate a victory|纪念胜利|0|honour|go beyond|portray|
3|文化|transcend|超越|transcend borders|跨越国界|0|go beyond|portray|bring back|
3|文化|archive|档案库|a public archive|公共档案库|0|repository|prohibition|talent|
3|文化|taboo|禁忌|a cultural taboo|文化禁忌|0|prohibition|talent|theme|
3|文化|flair|艺术天赋|artistic flair|艺术天赋|0|talent|theme|repository|
3|文化|motif|反复出现的主题|a striking motif|鲜明的主题|0|theme|repository|prohibition|
3|文化|contemporary|当代的|a contemporary novel|当代小说|0|modern|holy|gripping|
3|文化|sacred|神圣的|a sacred site|神圣之地|1|secular|ancient|legal|世俗的
3|文化|compelling|扣人心弦的|a compelling story|扣人心弦的故事|0|gripping|wistful|modern|
3|文化|nostalgic|怀旧的|a nostalgic mood|怀旧的情绪|0|wistful|modern|holy|
3|学术|hypothesis|假设|a plausible hypothesis|合理的假设|0|assumption|evidence|certainty|
3|学术|anomaly|异常现象|a statistical anomaly|统计异常|0|irregularity|basis|constraint|
3|学术|premise|前提|a key premise|关键前提|0|basis|consequence|result|
3|学术|limitation|局限|a study limitation|研究局限|0|constraint|assumption|irregularity|
3|学术|concise|简洁的|a concise summary|简洁的摘要|1|wordy|faulty|brief|冗长啰嗦的
3|学术|consistent|一贯的|a consistent pattern|一贯的模式|0|uniform|faulty|variable|
3|学术|flawed|有缺陷的|a flawed argument|有缺陷的论证|1|sound|lengthy|brief|可靠的
3|学术|comparable|相似的|a comparable sample|相似的样本|0|similar|reliable|constant|
3|学术|corroborate|证实|corroborate a claim|证实说法|0|confirm|disprove|deduce|
3|学术|refute|驳倒|refute an argument|驳倒论点|0|disprove|deduce|develop|
3|学术|infer|推断|infer meaning|推断含义|0|deduce|develop|confirm|
3|学术|formulate|构建|formulate a theory|构建理论|0|develop|confirm|disprove|
3|学术|conclusion|结论|a preliminary conclusion|初步结论|0|inference|reason|hypothesis|
3|学术|variable|可变因素|a study variable|研究变量|0|factor|result|purpose|
3|学术|rationale|理由|a clear rationale|清楚的理由|0|reason|evidence|inference|
3|学术|link|联系|a causal link|因果联系|0|connection|inference|factor|
3|学术|persuasive|有说服力的|a persuasive argument|有说服力的论证|0|convincing|emotional|painstaking|
3|学术|incidental|附带的|an incidental finding|意外发现|0|secondary|painstaking|non-numeric|
3|学术|meticulous|细致的|a meticulous review|细致的评审|0|painstaking|non-numeric|convincing|
3|学术|qualitative|定性的|a qualitative study|定性研究|1|quantitative|descriptive|anecdotal|定量的
3|趋势|downturn|下滑|a marked downturn|明显下滑|0|decline|level period|variations|
3|趋势|plateau|平稳期|a long plateau|漫长的平稳期|0|level period|peak|decline|
3|趋势|fluctuations|波动|a series of fluctuations|一系列波动|0|variations|gap|decline|
3|趋势|divide|差距|a widening divide|不断扩大的差距|0|gap|decline|level period|
3|趋势|marginal|微小的|a marginal gain|微小收益|1|substantial|sudden|yearly|可观的
3|趋势|drastic|剧烈的|a drastic reduction|大幅削减|0|radical|occasional|lasting|
3|趋势|intermittent|断断续续的|an intermittent supply|间歇性供应|0|on and off|lasting|slight|
3|趋势|sustained|持续的|a sustained rise|持续增长|1|short-lived|slight|gradual|短暂的
3|趋势|plunge|暴跌|prices plunge|价格暴跌|1|soar|drop sharply|collapse|飙升
3|趋势|soar|飞涨|profits soar|利润飞涨|0|rocket|fluctuate|level off|
3|趋势|rebound|反弹|sales rebound|销售反弹|0|recover|level off|drop sharply|
3|趋势|stabilise|趋于稳定|numbers stabilise|数量趋稳|0|level off|drop sharply|rocket|
3|趋势|phase|阶段|the initial phase|初始阶段|0|stage|limit|path|
3|趋势|threshold|临界值|an upper threshold|上限阈值|0|limit|trend|duration|
3|趋势|trajectory|变化轨迹|the overall trajectory|整体变化轨迹|0|path|point|stage|
3|趋势|point|转折点|a turning point|转折点|2|point|marking|arrow|turning point 是固定搭配，指情况发生重要转变的时刻。
3|趋势|markedly|显著地|demand rose markedly|需求显著上升|0|noticeably|slightly|consistently|
3|趋势|marginally|小幅地|sales grew marginally|销售小幅增长|0|slightly|rapidly|steadily|
3|趋势|steadily|平稳地|prices fell steadily|价格稳步下跌|0|consistently|sharply|slightly|
3|趋势|twofold|两倍的|a twofold increase|增长至原来的两倍|0|two times|three times|half as much|`)
