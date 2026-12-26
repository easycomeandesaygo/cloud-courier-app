'use strict';
// Cloud Courier 4.0 — Extended Lexicon (GLOSS/LEX), Sentence Jigsaw (SENTENCES),
// Academic Proofreader (PROOFS), and Sky Telegraph Dictation (TELE).

;(function buildGloss4(rows) {
  rows.trim().split('\n').forEach((line, i) => {
    const [lv, topic, en, zh, phrase, cn, mode, answer, b, c, note] = line.split('|');
    const level = +lv, kind = +mode, id = 'f4x' + (i + 1);
    const tag = ['近义词', '反义词', '固定搭配'][kind];
    const text = kind === 2 ? phrase.replace(new RegExp('\\b' + en + '\\b'), '___') : phrase;
    const q = kind === 2 ? '补全搭配，表达「' + cn + '」。' : '这段搭配里，' + en + ' 的' + tag + '是？';
    const why = phrase + ' 意为「' + cn + '」。' + (
      kind === 2
        ? note
        : en + ' 在这里表示「' + zh + '」，' + (kind === 1 ? '与 ' + answer + '（' + note + '）意思相反。' : '最接近 ' + answer + '。')
    );
    const entry = { en, zh, phrase, level, id, topic, cn };
    GLOSS.push(entry);
    if (typeof glossById === 'object' && glossById) glossById[id] = entry;
    LEX.push({ kind, id, word: kind === 2 ? text : en, text, tag, level, q, opts: [answer, b, c], a: 0, why });
  });
})(`1|环境|valley|山谷|a deep valley|深邃的山谷|0|dale|cliff|desert|
1|环境|pond|池塘|a village pond|村边池塘|0|small pool|ocean|glacier|
1|环境|flood|洪水|a sudden flood|突如其来的洪水|0|deluge|breeze|frost|
1|环境|weed|杂草|pull up a weed|拔除杂草|0|wild plant|timber|harvest|
1|环境|shallow|浅的|shallow water|浅水区|1|deep|muddy|calm|深的
1|环境|damp|潮湿的|damp ground|潮湿的地面|1|parched|fertile|flat|干透的
1|环境|melt|融化|melt in spring|在春季融化|1|freeze|boil|flow|结冰
1|环境|litter|乱扔的垃圾|drop litter|随手乱扔垃圾|2|litter|letter|ladder|drop litter 是固定搭配，意为乱扔垃圾；letter 是信件，ladder 是梯子。
1|交通|cabin|飞机客舱|an aircraft cabin|飞机客舱|0|compartment|runway|engine|
1|交通|platform|火车站台|a railway platform|火车站台|0|boarding area|tunnel|seat|
1|交通|pedal|踩踏板骑行|pedal uphill|踩踏板骑上坡|0|cycle|steer|drift|
1|交通|luggage|随身行李|hand luggage|随身行李|0|baggage|passport|receipt|
1|交通|depart|启程发车|depart on time|准点发车|1|arrive|wait|board|抵达
1|交通|steep|陡峭的|a steep hill|陡峭的山坡|1|gentle|narrow|paved|平缓的
1|交通|seatbelt|安全带|fasten a seatbelt|系好安全带|2|seatbelt|seatback|footpath|fasten a seatbelt 表示系好安全带；seatback 指椅背。
1|交通|ferry|渡轮|catch a ferry|搭乘渡轮|2|ferry|lorry|runway|过海或渡河常说 catch a ferry；lorry 是卡车，runway 是跑道。
1|教育|pupil|小学生|a primary pupil|小学生|0|schoolchild|dean|author|
1|教育|essay|习作短文|write an essay|撰写短文|0|composition|chart|timetable|
1|教育|library|图书馆|a public library|公共图书馆|0|book centre|gym|canteen|
1|教育|mistake|笔误失误|spot a mistake|发现差错|0|slip|prize|chapter|
1|教育|absent|缺席的|absent from school|缺课未到校|1|present|keen|polite|出席的
1|教育|polite|有礼貌的|a polite reply|礼貌的回答|1|rude|shy|loud|粗鲁的
1|教育|homework|家庭作业|hand in homework|提交家庭作业|2|homework|housework|teamwork|向老师交作业用 hand in homework；housework 指家务劳动。
1|教育|note|课堂笔记|take a note|记下一条笔记|2|note|notice|notion|记录要点用 take a note；notice 是告示，notion 是观念。
1|社会|neighbour|隔壁邻居|a close neighbour|近邻|0|nearby resident|stranger|tourist|
1|社会|charity|慈善团体|a local charity|当地慈善组织|0|aid group|court|factory|
1|社会|guest|宾客|a welcome guest|受欢迎的客人|0|visitor|landlord|guard|
1|社会|queue|等候队列|wait in a queue|排队等候|0|waiting line|crowd|circle|
1|社会|alone|独自地|live alone|独自居住|1|together|nearby|abroad|一起地
1|社会|noisy|嘈杂喧闹的|a noisy street|嘈杂的街区|1|peaceful|crowded|narrow|宁静的
1|社会|volunteer|自愿帮忙|volunteer to help|自愿提供帮助|2|volunteer|voluntary|volume|此处需要动词原形 volunteer（自愿做）；voluntary 是形容词。
1|社会|trust|彼此信任|build mutual trust|建立互信|2|trust|truth|trace|build trust 表示建立信任；truth 指事实真相，trace 指痕迹。
1|经济|coin|金属硬币|a silver coin|银币|0|metal money|cheque|loan|
1|经济|loan|银行贷款|repay a loan|偿还贷款|0|borrowed sum|gift|tax|
1|经济|bill|缴费账单|a power bill|电费账单|0|invoice|bonus|wallet|
1|经济|tax|税款|pay income tax|缴纳所得税|0|state levy|profit|refund|
1|经济|rich|富有的|a rich merchant|富有的商人|1|poor|wise|young|贫穷的
1|经济|borrow|借入款项|borrow cash|借入现金|1|lend|earn|count|借出
1|经济|cash|现钞现金|pay in cash|用现金支付|2|cash|coin|cost|pay in cash 是固定搭配，表示用现金付款，不用单数 coin 或 cost。
1|经济|sale|特价销售|on sale today|今日特价出售|2|sale|sell|sold|介词 on 后接名词构成 on sale（特价出售或上市销售），sell 是动词。
1|科技|screen|显示屏|a touch screen|触控屏幕|0|display panel|cable|battery|
1|科技|keyboard|电脑键盘|a wired keyboard|有线键盘|0|typing board|speaker|lens|
1|科技|battery|蓄电池|charge a battery|给电池充电|0|power cell|switch|wire|
1|科技|folder|文件夹|open a folder|打开文件夹|0|directory|signal|chip|
1|科技|online|联网在线的|an online meeting|线上会议|1|offline|remote|instant|离线的
1|科技|bright|高亮度的|a bright screen|明亮的屏幕|1|dim|flat|wide|暗淡的
1|科技|click|点击点选|click an icon|点击图标|2|click|clock|crack|鼠标或触屏点选图标用 click an icon；clock 是时钟，crack 是裂纹。
1|科技|password|登录密码|enter a password|输入密码|2|password|passport|passage|登录系统需输入口令 enter a password；passport 是护照。
1|健康|nurse|医护护士|a ward nurse|病房护士|0|care worker|chemist|coach|
1|健康|clinic|门诊诊所|a dental clinic|牙科诊所|0|medical centre|wardrobe|bakery|
1|健康|fever|发烧发热|a high fever|高烧|0|high heat|cough|rash|
1|健康|sleep|夜间睡眠|deep sleep|深度睡眠|0|slumber|appetite|breath|
1|健康|hungry|饥饿的|feel hungry|感到饥饿|1|full|tired|thirsty|吃饱的
1|健康|awake|清醒未眠的|stay awake|保持清醒|1|asleep|calm|fit|睡着的
1|健康|pill|药丸药片|swallow a pill|吞服药片|2|pill|peel|pile|服药用 swallow a pill；peel 指果皮，pile 指一堆物品。
1|健康|cold|伤风感冒|catch a cold|患上感冒|2|cold|cool|chill|患感冒常用固定搭配 catch a cold，不用形容词 cool。
1|文化|poem|诗篇诗歌|recite a poem|朗诵一首诗|0|verse|novel|script|
1|文化|drum|鼓乐器|beat a drum|击鼓|0|percussion|flute|violin|
1|文化|statue|雕塑雕像|a stone statue|石雕像|0|sculpture|banner|frame|
1|文化|actor|戏剧演员|a stage actor|舞台剧演员|0|performer|critic|poet|
1|文化|loud|响亮的|loud applause|响亮的掌声|1|faint|steady|warm|微弱的
1|文化|funny|滑稽风趣的|a funny play|风趣的戏剧|1|solemn|short|lively|庄重严肃的
1|文化|role|主要角色|play a key role|扮演关键角色|2|role|rule|roll|扮演角色或发挥作用都用 play a role；rule 是规则，roll 是翻滚。
1|文化|photo|摄影照片|take a photo|拍一张照片|2|photo|poster|paint|拍照固定说 take a photo；poster 是海报，paint 是颜料。
1|学术|chart|统计图表|a bar chart|柱状图|0|graph|chapter|index|
1|学术|fact|客观事实|a proven fact|已证实的事实|0|reality|guess|rumour|
1|学术|list|目录清单|compile a list|整理一份清单|0|catalogue|summary|quote|
1|学术|page|书页版面|the front page|头版首页|0|sheet|margin|cover|
1|学术|correct|正确无误的|a correct answer|正确答案|1|wrong|neat|brief|错误的
1|学术|same|完全相同的|the same result|相同的结果|1|different|clear|final|不同的
1|学术|sense|合理意义|make clear sense|讲得通有道理|2|sense|scene|scent|make sense 是固定搭配，意为合情合理、讲得通。
1|学术|detail|详尽细节|in great detail|非常详细地|2|detail|data|draft|in great detail 是固定短语，表示详尽细致地阐述。
1|趋势|climb|逐步攀升|numbers climb fast|数值快速攀升|0|go up|pause|settle|
1|趋势|half|二分之一|more than half|超过一半|0|fifty percent|a quarter|a tenth|
1|趋势|top|最高点位|reach the top|升至顶端|0|summit|middle|base|
1|趋势|step|行动步骤|the next step|下一步骤|0|action stage|limit|sum|
1|趋势|early|早期的|an early stage|早期阶段|1|late|middle|rapid|晚期的
1|趋势|fast|高速快捷的|a fast recovery|快速回升|1|sluggish|steady|recent|迟缓的
1|趋势|rate|变化速率|at a steady rate|以稳定的速率|2|rate|rank|ratio|at a ... rate 表示以某种速度或比率变化；rank 是排名。
1|趋势|whole|完整总体|as a whole|作为一个整体|2|whole|hole|all|as a whole 是固定短语，意为总体来看、作为整体。
1|城市|square|城市广场|a central square|市中心广场|0|plaza|alley|cellar|
1|城市|tower|高层塔楼|an office tower|办公塔楼|0|high-rise|cottage|shed|
1|城市|bridge|跨河桥梁|a river bridge|跨河大桥|0|crossing span|tunnel|pier|
1|城市|corner|街道拐角|a street corner|街道拐角|0|road angle|roof|lawn|
1|城市|flat|单元公寓|a rented flat|出租公寓|0|apartment|barn|tent|
1|城市|tidy|整洁有序的|a tidy courtyard|整洁的院落|1|messy|shady|paved|杂乱的
1|城市|indoor|室内的|an indoor market|室内市场|1|outdoor|local|central|户外的
1|城市|empty|空置未用的|an empty lot|空置地块|1|occupied|level|fenced|被占用的
1|城市|bench|公共长椅|a park bench|公园长椅|2|bench|beach|batch|供市民休息的长椅是 park bench；beach 是海滩，batch 是批次。
1|城市|lamp|街边路灯|a street lamp|街道路灯|2|lamp|lump|camp|street lamp 指街边路灯；lump 指块状物，camp 指营地。
1|媒体|news|新闻报道|local news|本地新闻|0|press reports|fables|lyrics|
1|媒体|paper|日常报纸|a daily paper|日报|0|newspaper|leaflet|diary|
1|媒体|radio|无线电广播|a radio station|广播电台|0|broadcasting|cinema|gallery|
1|媒体|reader|报刊读者|a regular reader|忠实读者|0|subscriber|printer|actor|
1|媒体|letter|读者来信|a reader letter|读者来信|0|written note|banner|ticket|
1|媒体|real|纪实真实的|real events|真实事件|1|fictional|recent|urgent|虚构的
1|媒体|open|公开透明的|open debate|公开讨论|1|secret|brief|lively|秘密的
1|媒体|daily|每日刊发的|a daily column|每日专栏|0|everyday|annual|rare|
1|媒体|press|新闻报界|the local press|当地媒体报界|2|press|print|post|the local press 特指当地新闻界或报刊媒体。
1|媒体|air|播出状态|go on air|开始直播放送|2|air|ear|era|go on air 是广播电视固定表达，意为开始播出节目。
2|环境|wetland|沼泽湿地|a coastal wetland|滨海湿地|0|marshland|desert|quarry|
2|环境|glacier|冰川冰河|a melting glacier|消融中的冰川|0|ice sheet|volcano|canyon|
2|环境|harvest|农作收成|an autumn harvest|秋季收成|0|crop yield|drought|pasture|
2|环境|wildlife|野生生物|marine wildlife|海洋野生生物|0|wild fauna|livestock|timber|
2|环境|fertile|肥沃高产的|fertile farmland|肥沃的农田|1|barren|flat|damp|贫瘠的
2|环境|abundant|充沛富足的|abundant rainfall|充沛的降水|1|scarce|seasonal|mild|稀缺的
2|环境|conserve|节约保育|conserve energy|节约能源|2|conserve|convert|converse|节约并保护能源用 conserve energy；convert 是转换，converse 是交谈。
2|环境|species|生物物种|endangered species|濒危物种|2|species|spices|spaces|endangered species 指濒危物种；spices 是香料，spaces 是空间。
2|交通|runway|机场跑道|a wet runway|湿滑的跑道|0|landing strip|hangar|cabin|
2|交通|cargo|船载货物|bulk cargo|大宗散货|0|shipment|crew|fare|
2|交通|tunnel|地下隧道|an undersea tunnel|海底隧道|0|underpass|viaduct|harbour|
2|交通|transit|公交客运|rapid transit|快速公共交通|0|mass transport|parking|storage|
2|交通|punctual|准点守时的|a punctual train|准点的列车|1|overdue|express|crowded|晚点的
2|交通|vacant|空余未占的|a vacant seat|空座位|1|taken|padded|front|已占的
2|交通|lane|专用车道|a cycle lane|自行车专用道|2|lane|line|lawn|道路上的专用车道用 lane（如 cycle lane）；line 多指线路，lawn 是草坪。
2|交通|aboard|登船或登机|welcome aboard|欢迎登机乘船|2|aboard|abroad|broad|登上船只或飞机用 aboard；abroad 意为在国外，切勿混淆拼写。
2|教育|seminar|专题研讨课|a weekly seminar|每周研讨课|0|study group|exam|ceremony|
2|教育|diploma|毕业文凭|earn a diploma|获得文凭|0|certificate|textbook|uniform|
2|教育|scholar|研究学者|a visiting scholar|访问学者|0|academic|freshman|janitor|
2|教育|literacy|读写素养|adult literacy|成人读写能力|0|reading skill|athletics|attendance|
2|教育|optional|选修自选的|an optional module|选修模块|1|compulsory|popular|brief|必修的
2|教育|fluent|流利顺畅的|fluent speech|流利的口语表达|1|halting|loud|formal|断续不流畅的
2|教育|degree|大学学位|pursue a degree|攻读学位|2|degree|decree|grade|攻读大学学位用 pursue a degree；decree 是法令，grade 是分数等级。
2|教育|major|大学主修|major in biology|主修生物学|2|major|master|manage|major in 加学科表示在大学主修某专业。
2|社会|citizen|市民公民|a senior citizen|老年公民|0|national|tourist|founder|
2|社会|welfare|社会福利|social welfare|社会福利保障|0|public aid|taxation|commerce|
2|社会|pension|退休养老金|a state pension|国家养老金|0|retirement pay|fine|tuition|
2|社会|poverty|贫困匮乏|extreme poverty|极端贫困|0|hardship|luxury|harmony|
2|社会|voluntary|自愿无偿的|voluntary work|志愿工作|1|compulsory|paid|skilled|强制的
2|社会|urban|城镇都市的|urban residents|城镇居民|1|rural|coastal|native|乡村的
2|社会|census|人口普查|a national census|全国人口普查|2|census|consensus|censor|统计全国人口用 national census；consensus 是共识，censor 是审查。
2|社会|peer|同辈同龄人|peer pressure|同辈压力|2|peer|pair|pier|peer pressure 是高频固定搭配，指同龄人或同辈带来的心理压力。
2|经济|budget|经费预算|an annual budget|年度预算|0|spending plan|receipt|penalty|
2|经济|export|出口贸易|boost grain export|扩大粮食出口|1|import|output|retail|进口
2|经济|retail|商品零售|the retail sector|零售行业|0|shop trade|mining|farming|
2|经济|debt|欠款债务|clear a debt|清偿债务|0|liability|dividend|bonus|
2|经济|scarce|紧缺匮乏的|scarce capital|稀缺资金|1|plentiful|borrowed|liquid|充裕的
2|经济|booming|兴旺繁荣的|a booming market|繁荣的市场|1|slumping|local|closed|低迷下滑的
2|经济|profit|经营利润|make a profit|获得利润|2|profit|prophet|profile|盈利固定用 make a profit；prophet 是先知，profile 是简介。
2|经济|refund|退还款项|claim a refund|申请退款|2|refund|refuse|reform|要求退还款项用 claim a refund；refuse 是拒绝，reform 是改革。
2|科技|sensor|感应传感器|a motion sensor|动作传感器|0|detector|battery|antenna|
2|科技|server|网络服务器|a cloud server|云端服务器|0|host machine|printer|mouse|
2|科技|engine|检索运算引擎|a search engine|搜索引擎|0|lookup tool|browser|cable|
2|科技|backup|备份副本|a daily backup|每日数据备份|0|reserve copy|virus|glitch|
2|科技|virtual|虚拟仿真的|a virtual tour|虚拟导览|1|physical|visual|online|实体真实的
2|科技|automated|自动控制的|automated sorting|自动分拣|1|manual|digital|rapid|人工操作的
2|科技|launch|上线发布|launch a platform|推出新平台|2|launch|lunch|lounge|上线产品或平台用 launch；lunch 是午餐，lounge 是休息室。
2|科技|access|访问权限|grant user access|授予用户访问权|2|access|excess|assess|grant access 表示授予访问权限；excess 是过量，assess 是评估。
2|健康|vaccine|免疫疫苗|a flu vaccine|流感疫苗|0|immunisation|bandage|syrup|
2|健康|therapy|康复治疗|speech therapy|言语治疗|0|treatment plan|surgery|allergy|
2|健康|allergy|过敏反应|a peanut allergy|花生过敏|0|sensitivity|fracture|fatigue|
2|健康|fatigue|疲乏劳累|muscle fatigue|肌肉疲劳|0|exhaustion|strength|posture|
2|健康|immune|有免疫力的|immune to virus|对病毒有免疫力|1|susceptible|healthy|calm|易受感染的
2|健康|wholesome|有益健康的|wholesome food|有益健康的食物|1|unhealthy|cooked|frozen|不健康的
2|健康|dose|服药剂量|a single dose|单次剂量|2|dose|doze|dock|药物的一剂用 dose；doze 意为打瞌睡。
2|健康|ward|医院病房|a maternity ward|产科病房|2|ward|word|yard|医院分科病房用 ward；yard 指院子。
2|文化|gallery|美术展览馆|an art gallery|美术馆|0|art museum|stadium|studio|
2|文化|portrait|人物肖像|a royal portrait|王室肖像画|0|likeness|scenery|sketch|
2|文化|craft|传统手艺|traditional craft|传统手工艺|0|handiwork|machinery|sport|
2|文化|ritual|传统礼仪|an ancient ritual|古老仪式|0|ceremony|debate|journey|
2|文化|ancient|远古年代的|ancient ruins|古代遗迹|1|modern-day|famous|stone|现今现代的
2|文化|native|母语本土的|a native speaker|母语使用者|1|non-native|fluent|local|非母语的
2|文化|heritage|文化传承遗产|cultural heritage|文化遗产|2|heritage|inheritance|habitat|国家或民族代代相传的文化遗产用 cultural heritage。
2|文化|stage|演出舞台|on the main stage|在主舞台上|2|stage|stairs|staff|演出所在的舞台用 on the main stage。
2|学术|journal|学术期刊|a medical journal|医学期刊|0|periodical|brochure|textbook|
2|学术|survey|问卷调研|an annual survey|年度调查|0|opinion poll|theorem|essay|
2|学术|quote|原文引语|a direct quote|直接引语|0|citation|heading|footnote|
2|学术|draft|文稿初稿|a rough draft|粗略初稿|0|first version|verdict|index|
2|学术|valid|站得住脚的|a valid point|合理的论点|1|invalid|brief|bold|不成立的
2|学术|accurate|准确无误的|accurate figures|精确的数据|1|inaccurate|rounded|recent|有误差的
2|学术|source|文献资料源|a primary source|一手资料来源|2|source|sauce|course|primary source 是学术常用搭配，指第一手文献或原始资料。
2|学术|aspect|问题层面|study every aspect|研究各个层面|2|aspect|expect|respect|探讨问题的各个方面用 aspect；expect 是期待，respect 是尊重。
2|趋势|upward|向上的|an upward curve|上升曲线|1|downward|steady|flat|向下的
2|趋势|rapid|急促快速的|a rapid shift|迅速转变|1|gradual|recent|clear|渐进的
2|趋势|fraction|极小部分|a tiny fraction|很小一部分|0|small share|majority|total|
2|趋势|majority|大多数份额|the vast majority|绝大多数|1|minority|bulk|half|少数派
2|趋势|dip|短暂下探|a brief dip|短暂小幅回落|0|slight drop|leap|plateau|
2|趋势|leap|大幅跃升|a sudden leap|突然跃升|0|big jump|pause|decline|
2|趋势|pace|演进步伐|keep pace with|跟上变化步伐|2|pace|place|piece|keep pace with 是雅思高频搭配，意为与某趋势保持同步增速。
2|趋势|scale|规模尺度|on a global scale|在全球规模上|2|scale|score|scope|on a ... scale 是固定搭配，表示在某种规模或范围上。
2|城市|suburb|城郊住宅区|a leafy suburb|绿树成荫的郊区|0|outskirts|downtown|harbour|
2|城市|skyline|城市天际线|the city skyline|城市天际线|0|roof profile|pavement|sewer|
2|城市|pavement|街边人行道|a wide pavement|宽阔的人行道|0|sidewalk|motorway|runway|
2|城市|district|行政功能区|a business district|商业区|0|city quarter|village|meadow|
2|城市|avenue|林荫大道|a wide avenue|宽阔林荫大道|0|boulevard|alleyway|footpath|
2|城市|housing|住宅供给|public housing|公共保障住房|0|homes supply|commerce|storage|
2|城市|bustling|熙攘热闹的|a bustling market|热闹繁忙的集市|1|deserted|covered|modern|冷清空旷的
2|城市|spacious|宽敞开阔的|a spacious lobby|宽敞的大堂|1|cramped|bright|clean|狭小局促的
2|城市|zone|划定区域|a pedestrian zone|步行街区|2|zone|tone|cone|城市规划中的特定功能区常用 zone，如 pedestrian zone（步行区）。
2|城市|storey|建筑楼层|a six-storey block|六层高的楼宇|2|storey|story|store|英式英语中建筑楼层拼作 storey，而 story 指故事。
2|媒体|headline|新闻大标题|top news headline|头条新闻标题|0|main title|footnote|index|
2|媒体|column|评论专栏|a weekly column|每周专栏文章|0|feature piece|advert|receipt|
2|媒体|channel|播送频道|a news channel|新闻频道|0|tv station|script|poster|
2|媒体|footage|录像片段|archive footage|档案影像片段|0|film clips|lyrics|portraits|
2|媒体|rumour|传闻谣言|spread a rumour|散布传言|0|hearsay|verdict|report|
2|媒体|viewer|节目观众|a regular viewer|常看节目的观众|0|tv watcher|editor|sponsor|
2|媒体|biased|带偏见的|biased reporting|带有偏见的报道|1|neutral|live|brief|中立的
2|媒体|factual|纪实客观的|factual reporting|基于事实的报道|1|fabricated|topical|printed|捏造的
2|媒体|coverage|报道覆盖面|extensive coverage|广泛深入的报道|2|coverage|cover|covering|新闻媒体对事件的报道规模用 media 或 extensive coverage。
2|媒体|viral|裂变传播的|go viral online|在网络上迅速走红|2|viral|vital|visual|go viral 是固定搭配，形容视频或帖文快速扩散走红。
3|环境|estuary|潮汐河口湾|a tidal estuary|潮汐河口|0|river mouth|glacier|summit|
3|环境|canopy|林木树冠层|the forest canopy|森林树冠层|0|upper foliage|root bed|subsoil|
3|环境|aquifer|地下含水层|a deep aquifer|深层含水层|0|water strata|reservoir|geyser|
3|环境|biodiversity|生物多样性|rich biodiversity|丰富的生物多样性|0|species variety|monoculture|erosion|
3|环境|endemic|某地特有的|an endemic bird|当地特有鸟类|1|widespread|migratory|aquatic|分布广泛的
3|环境|biodegradable|可生物降解的|biodegradable wrap|可降解包装膜|1|non-degradable|recycled|light|不可降解的
3|环境|mitigate|缓和减轻|mitigate risk|减缓气候风险|2|mitigate|migrate|imitate|减轻负面影响或风险用 mitigate；migrate 是迁徙，imitate 是模仿。
3|环境|offset|抵消补偿|offset carbon use|抵消碳排放|2|offset|onset|outset|offset carbon 表示通过植树等方式抵消碳排；onset 与 outset 均指开端。
3|交通|haulage|大宗货运业|road haulage|公路货运业务|0|freight trade|commuting|aviation|
3|交通|artery|交通主干线|a main artery|主要交通干道|0|trunk route|alleyway|lay-by|
3|交通|aviation|民用航空业|civil aviation|民用航空|0|air transport|shipping|railways|
3|交通|gridlock|交通大瘫痪|urban gridlock|城市交通瘫痪|0|standstill|free flow|detour|
3|交通|navigable|可通航的|a navigable canal|可通航的运河|1|impassable|tidal|narrow|无法通行的
3|交通|outbound|出城离港的|outbound flights|出港航班|1|inbound|scheduled|direct|进港返程的
3|交通|fleet|运营车队|an electric fleet|电动运营车队|2|fleet|float|flight|同一机构运营的车队、机队或船队统称 fleet。
3|交通|junction|互通交叉口|a busy junction|繁忙的交通路口|2|junction|function|conjunction|道路交汇处或立交出入口用 junction；function 是功能。
3|教育|pedagogy|教学理论法|modern pedagogy|现代教学法|0|teaching art|tuition|enrolment|
3|教育|curriculum|学校总课程|core curriculum|核心课程体系|0|study course|campus|dormitory|
3|教育|dissertation|长篇学位论文|a phd dissertation|博士学位论文|0|long thesis|handout|quiz|
3|教育|stipend|科研生活津贴|a monthly stipend|每月科研津贴|0|allowance|penalty|invoice|
3|教育|rote|死记硬背的|rote learning|机械死记硬背|1|comprehension|oral|rapid|理解领悟
3|教育|didactic|灌输说教的|a didactic style|灌输式教学风格|1|exploratory|strict|formal|探究启发式的
3|教育|enrolment|注册入学人数|student enrolment|学生注册人数|2|enrolment|employment|endowment|学校招收注册的人数用 enrolment；endowment 指捐赠基金。
3|教育|illiteracy|文盲状态|combat illiteracy|扫除文盲现象|2|illiteracy|illegality|illness|combat illiteracy 是高频搭配，意为努力消除文盲现象。
3|社会|cohesion|社会凝聚力|social cohesion|社会凝聚力|0|solidarity|friction|apathy|
3|社会|disparity|悬殊落差|wealth disparity|贫富悬殊差距|0|imbalance|harmony|parity|
3|社会|demographics|人口结构特征|age demographics|年龄人口结构|0|population mix|geography|customs|
3|社会|entitlement|法定应享权益|leave entitlement|法定休假权益|0|legal claim|burden|charity|
3|社会|destitute|赤贫无依的|destitute families|赤贫家庭|1|prosperous|nuclear|rural|富足兴旺的
3|社会|egalitarian|主张平等的|egalitarian values|平等主义价值观|1|elitist|democratic|civic|精英等级制的
3|社会|fabric|社会组织肌理|the social fabric|社会基本肌理|2|fabric|factory|faction|the social fabric 是惯用隐喻搭配，指维系社会的组织与关系网络。
3|社会|mobility|阶层流动性|upward mobility|社会阶层向上流动|2|mobility|morality|mortality|upward 或 social mobility 特指社会阶层或职业地位的流动。
3|经济|inflation|通货膨胀|curb inflation|抑制通货膨胀|1|deflation|taxation|output|通货紧缩
3|经济|monopoly|市场垄断权|a state monopoly|国家专营垄断|0|sole control|free trade|merger|
3|经济|dividend|股息分红|an annual dividend|年度股息分红|0|profit share|tariff|deficit|
3|经济|procurement|机构采购|public procurement|公共政府采购|0|purchasing|auditing|marketing|
3|经济|solvent|有偿债能力的|remain solvent|保持偿付能力|1|bankrupt|liquid|taxed|破产资不抵债的
3|经济|stagnant|停滞不振的|a stagnant economy|停滞的经济|1|vibrant|domestic|regulated|充满活力的
3|经济|yield|投资回报率|a high bond yield|高债券收益率|2|yield|field|shield|金融与农业语境中常用 yield 表示产出或投资回报率。
3|经济|overhead|日常营运开支|cut fixed overhead|削减固定运营开支|2|overhead|overhaul|overlook|企业房租水电等日常固定成本称为 overhead；overhaul 是大修。
3|科技|algorithm|计算机算法|a search algorithm|检索算法|0|coded rule|hardware|battery|
3|科技|bandwidth|网络传输带宽|limited bandwidth|有限的网络带宽|0|data capacity|voltage|screen|
3|科技|encryption|加密技术|strong encryption|高强度数据加密|0|data coding|deletion|display|
3|科技|latency|响应延迟|low data latency|低数据传输延迟|0|response lag|storage|brightness|
3|科技|obsolete|老旧淘汰的|obsolete hardware|已淘汰的硬件|1|cutting-edge|portable|wired|前沿尖端的
3|科技|autonomous|自主操控的|autonomous drones|自主飞行无人机|1|piloted|wireless|compact|人工驾驶的
3|科技|calibrate|标定校准|calibrate sensors|校准传感器|2|calibrate|celebrate|collaborate|精密仪器调节刻度与精度用 calibrate；celebrate 是庆祝。
3|科技|embed|嵌入植入|embed a microchip|嵌入微芯片|2|embed|embody|embrace|将芯片或代码植入设备内部用 embed；embody 是体现。
3|健康|pathogen|致病病原体|airborne pathogen|空气传播病原体|0|disease germ|nutrient|antibody|
3|健康|diagnosis|临床诊断|an early diagnosis|早期医学诊断|0|medical finding|recovery|dosage|
3|健康|longevity|长寿高龄|human longevity|人类长寿|0|long lifespan|fertility|fatigue|
3|健康|metabolism|新陈代谢|a fast metabolism|旺盛的新陈代谢|0|body chemistry|posture|appetite|
3|健康|benign|良性无害的|a benign tumour|良性肿瘤|1|malignant|chronic|painful|恶性的
3|健康|dormant|潜伏休眠的|a dormant virus|潜伏期病毒|1|active|airborne|rare|活跃发作的
3|健康|onset|病症发作期|symptom onset|症状初现期|2|onset|offset|outset|疾病或不良状态开始发作常用 onset；offset 意为抵消。
3|健康|efficacy|药物临床疗效|vaccine efficacy|疫苗临床效力|2|efficacy|efficiency|affection|药物或疫苗在临床上的有效治疗作用称为 efficacy。
3|文化|artefact|馆藏出土文物|a bronze artefact|青铜器文物|0|historic relic|blueprint|fable|
3|文化|folklore|民间传说故事|regional folklore|地方民俗传说|0|oral legends|statutes|portraits|
3|文化|patronage|艺术赞助|royal patronage|王室艺术赞助|0|sponsorship|censorship|imitation|
3|文化|vernacular|本土方言风貌|local vernacular|当地本土语言风格|0|native idiom|jargon|script|
3|文化|indigenous|原住土著的|indigenous art|原住民艺术|1|imported|classical|abstract|外来引进的
3|文化|ephemeral|转瞬即逝的|ephemeral fashion|短暂易逝的潮流|1|enduring|vibrant|popular|历久弥新的
3|文化|curator|馆长策展人|a museum curator|博物馆策展人|2|curator|creator|creditor|负责博物馆藏品管理与展览策划的专业人员是 curator。
3|文化|homage|崇高敬意|pay homage to|向经典致敬|2|homage|home|hostage|pay homage to 是固定搭配，表示对前人或经典作品表达敬意。
3|学术|paradigm|理论研究范式|a new paradigm|新的研究范式|0|thought model|footnote|glossary|
3|学术|empirical|实证观察的|empirical evidence|实证研究证据|1|theoretical|valid|published|纯理论推导的
3|学术|caveat|限定警示说明|a key caveat|关键的附带说明|0|warning note|proof|summary|
3|学术|consensus|普遍学界共识|broad consensus|广泛的学术共识|1|disagreement|precision|inquiry|意见分歧
3|学术|ambiguous|含糊歧义的|ambiguous wording|模棱两可的措辞|1|explicit|concise|formal|明确清晰的
3|学术|rigorous|严密苛刻的|rigorous testing|严密的测试验证|1|sloppy|lengthy|novel|粗疏草率的
3|学术|scrutiny|严格核查审视|under close scrutiny|受到严格审视|2|scrutiny|security|scarcity|under close scrutiny 是固定学术表达，指理论或数据接受严格核查。
3|学术|correlation|统计相关性|strong correlation|强统计相关性|2|correlation|collection|correction|两个变量同步变化的关系称为 correlation，注意不等同于因果。
3|趋势|exponential|指数级倍增的|exponential rise|指数级激增|0|accelerating|linear|modest|
3|趋势|volatility|剧烈波动度|price volatility|价格波动程度|1|stability|inflation|volume|稳定性
3|趋势|outlier|统计离群值|a data outlier|异常离群数据|0|extreme value|median|baseline|
3|趋势|baseline|参照基准线|above the baseline|高于初始基准线|0|reference line|summit|margin|
3|趋势|negligible|微乎其微的|a negligible shift|微不足道的变化|1|pronounced|steady|recent|显著明显的
3|趋势|cyclical|周期往复的|a cyclical pattern|周期性变化规律|1|erratic|upward|annual|无规律波动的
3|趋势|tandem|协同并进|rise in tandem|同步协同上升|2|tandem|random|custom|in tandem 是固定搭配，表示两项指标协同一致地变化。
3|趋势|outstrip|在规模上超越|outstrip supply|在数量上超过供给|2|outstrip|outskirts|outbreak|outstrip supply 是经典表达，意为需求增长快于并超过供给。
3|城市|sprawl|城市无序蔓延|curb urban sprawl|遏制城市无序扩张|0|unplanned spread|renewal|zoning|
3|城市|precinct|步行商业专区|a retail precinct|零售步行专区|0|pedestrian zone|highway|cellar|
3|城市|facade|建筑外立面|a glass facade|玻璃幕墙外立面|0|building front|foundation|attic|
3|城市|retrofit|节能翻新改造|retrofit old flats|翻新改造旧公寓|0|modernise|demolish|abandon|
3|城市|derelict|荒废破败的|derelict buildings|荒废破败的建筑|1|well-kept|historic|brick|维护良好的
3|城市|cosmopolitan|多元国际化的|cosmopolitan life|国际化都市生活|1|provincial|coastal|crowded|狭隘地方性的
3|城市|congestion|道路拥堵状况|urban congestion|城市交通拥堵|0|road crowding|drainage|lighting|
3|城市|brownfield|旧工业棕地|a brownfield site|旧工业待开发地块|2|brownfield|greenhouse|battlefield|brownfield site 是城市规划术语，指可重新开发利用的旧工业用地。
3|城市|demolish|爆破拆除|demolish a tower|拆除旧塔楼|2|demolish|diminish|polish|拆除建筑物用 demolish；diminish 指数量减少，polish 指打磨。
3|城市|zoning|土地分区规划|strict zoning laws|严格的分区规划法|2|zoning|cloning|toning|zoning laws 指城市土地用途分区规划法规。
3|媒体|editorial|报刊社论|a sharp editorial|犀利的报刊社论|0|opinion piece|weather map|classified|
3|媒体|censorship|内容审查制|strict censorship|严格的媒体审查|0|press control|publicity|syndication|
3|媒体|tabloid|通俗小报|a noisy tabloid|喧嚣的通俗小报|0|popular paper|journal|manual|
3|媒体|propaganda|偏向性宣传|state propaganda|官方舆论宣传|0|biased publicity|neutral news|archive|
3|媒体|objective|客观中立的|objective news|客观公正的新闻|1|partisan|topical|weekly|偏颇党派性的
3|媒体|sensational|耸人听闻的|sensational claims|博眼球的夸大说法|1|measured|printed|urgent|审慎克制的
3|媒体|credibility|媒体公信力|media credibility|新闻媒体公信力|0|trustworthiness|circulation|revenue|
3|媒体|syndicate|多渠道联发|syndicate columns|向多报联发专栏|0|publish widely|retract|censor|
3|媒体|retract|撤回失实报道|retract a story|公开撤回报道|2|retract|attract|extract|媒体撤回不实报道用 retract a story；attract 是吸引，extract 是提取。
3|媒体|echo|同温层回声|an echo chamber|信息回音室效应|2|echo|ego|era|echo chamber（回音室）指受众只接触与自身立场相似信息的舆论环境。`);

;(function buildSentences4() {
  function chunks(level, rows) {
    for (const row of rows.trim().split('\n')) {
      const [sentence, zh, why] = row.trim().split('|');
      SENTENCES.push({ en: sentence.split('/'), zh, why, level });
    }
  }

  chunks(1, `
Exports of coffee/rose steadily/over the first half/of the period.|该时期前半段咖啡出口量稳步上升。|over the first half of 指前半段时间，steadily 修饰动词 rose。
The pie chart/compares how/households divide/their monthly budgets.|饼图比较家庭如何分配每月预算。|how 引导宾语从句，divide their monthly budgets 采用陈述语序。
Rail passengers/accounted for/just over a third of/all daily commuters.|铁路乘客占每日通勤总人数的三分之一略多。|account for 表示占比，just over a third of 后接总体范围。
Water consumption/reached a peak of/ninety litres/per person each day.|用水量达到每人每天九十升的峰值。|reach a peak of 后接具体最高数值，per person 表示人均。
The new clinic/was built/directly opposite/the central bus station.|新诊所建在中央公交车站的正对面。|directly opposite 作方位状语，无需再加介词 to。
Raw timber/is transported/by lorry/to the nearest sawmill.|原木由卡车运往最近的锯木厂。|被动语态 is transported 突出工序对象，by lorry 表运输工具。
Crushed glass/is melted/in a furnace/before being reshaped.|碎玻璃在熔炉中熔化，随后重新塑形。|before 后接被动动名词 being reshaped，与主语 crushed glass 一致。
A cycle track/now runs along/the northern bank/of the canal.|一条自行车道如今沿着运河北岸延伸。|run along 常用于雅思地图题，描述道路沿水岸或边界走向。
Fewer young adults/choose to read/printed newspapers/nowadays.|如今选择阅读纸质报纸的年轻人更少了。|fewer 修饰可数复数名词 young adults，printed 作前置定语。
 Museums allow/local residents/to explore history/at no extra cost.|博物馆让当地居民无需额外花费即可探索历史。|allow someone to do 表示使某人得以做某事，at no extra cost 表免费。
Green spaces/provide city dwellers/with a quiet place/to unwind.|绿地为城市居民提供了一处放松身心的安静场所。|provide someone with something 是固定双宾搭配，to unwind 作后置定语。
Strict speed limits/help to reduce/the severity of/road accidents.|严格的限速有助于减轻交通事故的严重程度。|help to do 表有助于，the severity of 指事故的严重程度。
Many small towns/rely heavily on/seasonal income/from tourism.|许多小镇高度依赖旅游业带来的季节性收入。|rely heavily on 中副词 heavily 修饰动词 rely，说明依赖程度。
Parents should teach/young children/how to verify/online stories.|家长应当教年幼的孩子如何核实网络消息。|teach someone how to do 结构清晰，verify 意为核实真伪。
High housing costs/prevent many graduates/from living near/their workplaces.|高昂的住房成本使许多毕业生无法住在工作地点附近。|prevent someone from doing 表示阻碍某人做某事，from 不可省略。
Regular breaks/during long shifts/can improve/worker concentration.|长班期间定期休息能提升员工注意力。|during long shifts 限定 breaks，can improve 说明积极效果。
The table illustrates/changes in/average class sizes/across four regions.|表格展示了四个地区平均班级规模的变化。|illustrate changes in 引出图表核心指标，across 表示覆盖范围。
Spending on books/remained lower than/that on/digital subscriptions.|购书支出一直低于数字订阅支出。|that 指代不可数名词 spending，避免与前文重复。
Two new footpaths/were added/to connect the car park/with the beach.|新增了两条步道，将停车场与海滩连接起来。|to connect 作目的状语，connect A with B 表示连接两地。
Fresh tea leaves/are spread out/on bamboo trays/to lose moisture.|新鲜茶叶铺在竹盘上以散去水分。|be spread out 描述平铺工序，to lose moisture 说明该步目的。
Local markets/enable farmers/to sell produce/directly to consumers.|本地集市使农户能够直接向消费者出售农产品。|enable someone to do 表赋能，directly 修饰介词短语 to consumers。
Noise from traffic/can disturb sleep/and raise/daily stress levels.|交通噪音会干扰睡眠并推高日常压力水平。|情态动词 can 后并列两个动词原形 disturb 与 raise。
Clear road signs/make it easier/for visitors/to navigate the city.|清晰的道路标识让游客更容易在城市中辨认方向。|make it easier for someone to do 中 it 为形式宾语。
Schools ought to/balance academic study/with regular/outdoor exercise.|学校应当在学业学习与规律户外锻炼之间取得平衡。|ought to 后接动词原形，balance A with B 表示兼顾两者。
A reliable ferry/is vital for/villagers living on/outer islands.|可靠的渡轮对居住在外岛的村民至关重要。|be vital for 表对某群体不可或缺，living on 作后置定语。
Solar panels/on factory roofs/can cut/annual electricity bills.|工厂屋顶上的太阳能板能削减年度电费账单。|on factory roofs 限定太阳能板位置，cut 在此意为降低削减。
Public libraries/offer quiet desks/for students who/lack study space.|公共图书馆为缺乏学习空间的学生提供安静书桌。|who 引导定语从句修饰复数名词 students，故谓语用原形 lack。
Excessive packaging/adds unnecessary weight/to household/waste collections.|过度包装给生活垃圾清运增加了不必要的重量。|add A to B 表示把某物增加到另一事物之中。
Community gardens/encourage neighbours/to share tools/and growing tips.|社区菜园鼓励邻里共享工具与种植经验。|encourage someone to do 后接并列宾语 tools and growing tips。
Evening classes/give working adults/a second chance/to gain qualifications.|夜校课程给在职成年人提供了获取资质的第二次机会。|give someone something 双宾结构后接不定式 to gain 作定语。
The survey shows/a clear preference/for compact flats/near rail hubs.|调查显示人们明显偏爱靠近铁路枢纽的小户型公寓。|preference for 后接偏好的对象，near rail hubs 进一步限定位置。
Filtered water/is pumped back/into the boiler/to save energy.|过滤后的水被泵回锅炉以节约能源。|be pumped back into 描述循环回流流程，to save energy 表目的。
`);

  chunks(2, `
While urban populations/expanded rapidly,/rural numbers/declined at a steady pace.|城市人口迅速扩张的同时，乡村人口以平稳速度下降。|while 置于句首表对比，前后两分句在主语和走向上形成工整对照。
The proportion of energy/derived from wind/more than tripled/over the ten-year period.|十年间来自风能的能源占比增长到了三倍以上。|derived from wind 为过去分词短语修饰 energy，more than tripled 作谓语。
Freight carried by water/remained the cheapest option,/despite taking/considerably longer.|尽管耗时明显更长，水路货运仍然是最便宜的选择。|despite 是介词，后接动名词短语 taking considerably longer。
The factory floor/was reorganised/so that raw materials/could move directly/to the assembly line.|车间布局经过重新调整，使原材料能够直接送达装配线。|so that 引导目的状语从句，常搭配情态动词 could。
Once the seeds/have been washed/and sorted by size,/they are roasted/at a low temperature.|种子经清洗并按大小分拣后，会在低温下进行烘焙。|once 引导的时间从句用现在完成时被动语态，强调前序工序先完成。
The old dockyard/on the eastern shore/has been transformed into/a lively waterfront/lined with cafes.|东岸的旧船厂已被改造成排满咖啡馆的热闹滨水区。|transform A into B 的被动式描述地图功能更新，lined with 作后置定语。
Spending on preventive care/accounts for only/a small fraction of/the total health budget.|预防性医疗支出仅占卫生总预算的很小一部分。|动名词短语 Spending on ... 作单数主语，谓语用 accounts for。
The number of readers/accessing news via phones/overtook that of/newspaper buyers/five years ago.|五年前通过手机获取新闻的读者人数超过了买报人数。|accessing ... 后置修饰 readers，that of 指代 the number of。
Investing in tram networks/not only eases congestion/but also improves/air quality/in dense districts.|投资有轨电车网不仅能缓解拥堵，还能改善高密度城区的空气质量。|动名词作主语配单数谓语 eases 与 improves，not only ... but also 连接并列谓语。
Children who grow up/in multilingual homes/tend to adapt/more readily to/unfamiliar cultures.|在多语家庭长大的孩子往往更容易适应陌生文化。|tend to do 表普遍倾向，adapt more readily to 中 to 是介词。
Without clear rules/on data privacy,/consumers may hesitate/to adopt/digital payment tools.|若缺乏明确的数据隐私规定，消费者在采用数字支付工具时可能会犹豫。|without 短语提出反面假设条件，hesitate to do 表示犹豫做某事。
Subsidising fresh produce/would make a balanced diet/far more affordable/for families/on modest incomes.|补贴新鲜果蔬能让收入不高的家庭更容易负担均衡饮食。|make + 宾语 + 形容词补语（far more affordable），on modest incomes 限定家庭。
A major drawback/of open-plan offices/is that constant noise/makes sustained focus/hard to achieve.|开放式办公室的一大弊端是持续噪音使人难以保持专注。|is that 引出表语从句解释具体弊端，make + 宾语 + 形容词 + to do。
Local newspapers/play a vital role/in holding city councils/accountable for/how public funds are spent.|地方报纸在监督市政机构对公共资金使用负责方面发挥关键作用。|hold someone accountable for 表示使某人对某事负有责任，后接宾语从句。
Preserving historic facades/while upgrading interiors/allows cities to retain/their distinct character.|保留历史外立面并升级内部设施，能让城市留住独特风貌。|while 加现在分词作伴随补充，动名词短语 Preserving ... 作单数主语。
Employees who commute/for more than an hour/report lower satisfaction/than those living/closer to work.|通勤超过一小时的员工报告的满意度低于住得离单位更近的人。|those 指代前文的复数名词 employees，living closer 作后置定语。
The chart reveals/a striking mismatch/between the skills/graduates possess/and those employers seek.|图表揭示了毕业生所具备技能与雇主所寻求技能之间的明显错配。|between A and B 中 those 指代复数名词 skills，后接省略关系词的定语从句。
After reaching/an all-time high,/export earnings/dropped sharply/and took three years to recover.|出口收入创下历史新高后急剧下跌，花了三年才得以恢复。|after 加动名词简省时间从句，主句并列两个过去式谓语 dropped 与 took。
Heated air/is forced upward/through the chamber,/carrying fine dust/into a collection bag.|热空气被向上压入腔室，将细微粉尘带入集尘袋中。|现在分词短语 carrying ... 作伴随结果状语，自然衔接流程下一步。
Rather than building/wider ring roads,/planners should prioritise/frequent bus services/along busy corridors.|与其拓宽环城公路，规划者不如优先加密繁忙走廊沿线的公交班次。|rather than 后接动名词与句意形成取舍对比，prioritise 后接核心对策。
When museums lend/rare objects abroad,/they broaden public appreciation/of shared/human heritage.|博物馆向海外出借珍贵藏品时，能拓宽公众对人类共同遗产的欣赏。|broaden appreciation of 意为增进对某事物的理解与欣赏。
Overreliance on/automated translation/may weaken the incentive/for students to master/foreign languages.|过度依赖自动翻译可能会削弱学生精通外语的动力。|overreliance on 作主语，the incentive for someone to do 说明何种动力。
An ageing population/places growing demands/on pension systems/as well as/community care facilities.|人口老龄化对养老金体系以及社区照护设施提出了日益增长的需求。|place demands on 意为对……提出要求或造成压力，as well as 连接并列介词宾语。
Courses that combine/classroom theory/with workplace placements/prepare graduates better/for practical challenges.|将课堂理论与职场实习相结合的课程能让学生更好应对实际挑战。|combine A with B 在定语从句中修饰复数 courses，主句谓语用 prepare。
Even modest rises/in sea temperature/can disrupt the breeding/of species that inhabit/shallow coral reefs.|即便是小幅的海温上升，也会扰乱栖息于浅海珊瑚礁物种的繁殖。|even 强调幅度虽小影响却大，that inhabit 引导定语从句修饰 species。
By converting/derelict rail lines/into shaded walkways,/the city created/new recreational corridors.|通过将废弃铁路线改造成林荫步道，该市打造了新的休闲廊道。|by + doing 说明达成结果的手段，convert A into B 表用途转换。
Few residents objected/to the wind farm/once they were shown/how much it would lower/local power tariffs.|一旦看到风电场能大幅降低本地电价，就几乎没有居民反对该项目了。|few 表否定含义（几乎没有），once 引出态度转变的条件。
The survey highlights/the degree to which/household recycling rates/depend on convenient/kerbside collection.|该调查突显了家庭回收率在多大程度上取决于便捷的路边清运服务。|the degree to which 后接完整陈述句，对应 depend to that degree。
Charging lorries/higher tolls at peak hours/encourages haulage firms/to schedule deliveries/overnight.|高峰时段向货车收取更高通行费，会促使货运公司将配送安排在夜间。|动名词短语 Charging ... 作主语，谓语用单数 encourages。
Although digital archives/save shelf space,/they require ongoing funding/to migrate files/to newer formats.|尽管数字档案节省书架空间，却需要持续经费才能把文件迁移到新格式。|although 引出优点作让步，主句点出长期维护成本，论证富有层次。
A sharp drop/in construction output/was partly offset/by steady growth/in repair and maintenance.|建筑产出的大幅下滑被维修保养业务的稳步增长部分抵消。|be partly offset by 是雅思图表经典搭配，表示增减相互抵消一部分。
Unless young reporters/are trained to cross-check/statistical claims,/misleading headlines/will continue to spread.|除非年轻记者接受核验统计数据的训练，否则误导性标题仍会继续传播。|unless 相当于 if ... not，从句用一般现在时表条件，主句用将来时。
`);

  chunks(3, `
Not until the bypass/opened to heavy freight/did air quality/in the historic quarter/begin to show improvement.|直到绕城公路向重型货运开放，历史街区的空气质量才开始好转。|Not until 引导的时间状语置于句首时，主句须部分倒装（did ... begin）。
What made the drop/in manufacturing jobs/so damaging/was the speed with which/local suppliers collapsed.|令制造业岗位减少如此具有破坏性的，是当地供应商随之倒闭的速度。|What 引导主语从句，with which 对应 collapse with that speed。
Had municipal planners/protected the floodplain/from commercial development,/the storm damage/would have been far milder.|假如市政规划者当初保护洪泛区免遭商业开发，风暴损失本会轻微得多。|Had 提前构成与过去事实相反的虚拟条件句，主句用 would have been。
The chart demonstrates that/the countries spending most/on tertiary education/are not invariably those/with the highest productivity.|图表表明，高等教育支出最多的国家未必总是生产率最高的国家。|not invariably 体现学术写作审慎语气，those 指代 countries。
Once the concentrated brine/has passed through/the membrane,/the purified water is piped/to storage reservoirs/while salt residue is recycled.|浓缩盐水通过滤膜后，纯净水被管道输送至蓄水库，盐渣则被回收利用。|once 完成时从句衔接双线流程，while 并列说明两种产物的不同去向。
So rapid was the shift/towards mobile banking/that rural branches closed/before older customers/could adapt to the app.|向移动银行的转型如此迅猛，以至于老年客户还没适应应用，乡村网点就已关闭。|So + 形容词置于句首引发主系倒装（was the shift），与 that 构成结果状语从句。
The argument that/congestion charges penalise/low-income drivers/carries weight only where/public transit remains inadequate.|拥堵费惩罚低收入司机的论点，只有在公共交通仍不完善的地区才站得住脚。|that 引导同位语从句解释 argument，carry weight 意为有分量、有说服力。
Far from diminishing/the appeal of live concerts,/streaming platforms have expanded/the audience willing to pay/for touring performances.|流媒体平台非但没有削弱现场音乐会的吸引力，反而扩大了愿为巡演付费的受众。|Far from doing 意为非但没有……反而……，是反驳单向假设的高分句式。
To attribute the rise/in childhood myopia/solely to screen exposure/is to overlook the lack/of daytime outdoor play.|将儿童近视率上升完全归因于屏幕接触，就会忽视日间户外活动不足这一因素。|不定式短语 To attribute ... 作主语，表语亦用不定式 to overlook 保持结构对称。
The two coastal wards/recorded almost identical/population growth,/yet they diverged sharply/in the type of housing built.|两个滨海选区录得几乎相同的人口增长，但在新建住房类型上却出现鲜明分化。|yet 连接转折分句，diverge in 表示在某一方面走向分化。
Where traditional apprenticeship/schemes remain well funded,/youth unemployment tends to stay/well below the national mean.|在传统学徒制项目经费充足的地区，青年失业率往往远低于全国均值。|where 引导地点或情境状语从句，well below 表示大幅低于。
Only by comparing/long-term reoffending rates/can researchers judge/whether community service/proves more effective than prison.|只有通过比较长期再犯率，研究人员才能判断社区服务是否比监禁更有效。|Only by doing 置于句首触发主句倒装（can researchers judge），whether 引导宾语从句。
The refurbished wing/retains its brick exterior,/whereas the courtyard within/has been roofed over with glass/to house a reading hall.|翻新后的侧翼保留了砖砌外墙，而内部庭院则加盖了玻璃顶棚以容纳阅览大厅。|whereas 精准对比建筑内外两处不同改造手法，be roofed over with 描述加顶改造。
Little consideration/appears to have been given/to how small retailers/would cope with the loss/of short-stay parking bays.|似乎很少有人考虑小零售商将如何应对短时停车位取消带来的冲击。|Little 赋予全句否定意义，appear to have been given 为不定式完成被动式。
The more heavily/a media outlet depends/on viral engagement,/the greater the temptation/to favour outrage over nuance.|媒体机构越依赖病毒式互动，偏爱煽动情绪而非细致分析的诱惑就越大。|the more ..., the greater ... 句型，后半句省略系动词 is，凝练有力。
Whether autonomous shuttles/gain public acceptance/hinges less on/top speed than on/a proven safety record.|自动驾驶接驳车能否获得公众认可，与其说取决于最高车速，不如说取决于可靠的安全记录。|Whether 主语从句配单数谓语 hinges on，less on A than on B 突出真正关键因素。
Any surplus heat/recovered from the kilns/is channelled back/to preheat incoming clay,/thereby cutting fuel consumption.|从窑炉回收的任何余热都会被导回用于预热进料黏土，从而降低燃料消耗。|recovered from 后置修饰余热，thereby 加现在分词引出直接节能效果。
Compelling manufacturers/to supply spare parts/for at least ten years/would curb the premature disposal/of domestic appliances.|强制制造商在至少十年内供应备件，将遏制家用电器过早被丢弃的现象。|动名词短语 Compelling ... 作主语，premature disposal 精准表达过早废弃。
The correlation between/urban tree cover/and lower summer mortality/persists even after/household income is controlled for.|即使在控制家庭收入变量之后，城市树木覆盖率与夏季较低死亡率之间的相关性依然存在。|persist 表示规律持续成立，control for 是统计学表达“控制某混杂变量”。
Much of the productivity/gained through remote work/can be eroded if staff/feel obliged to answer/messages late at night.|如果员工觉得必须在深夜回复消息，远程办公带来的大部分效率提升都可能被蚕食。|gained through 后置修饰不可数名词 productivity，be eroded 指逐渐被削弱。
Were universities/to allocate grants/purely by graduate salaries,/disciplines vital to cultural life/would face chronic underfunding.|倘若大学纯粹按毕业生薪资分配拨款，对文化生活至关重要的学科将面临长期经费不足。|Were ... to do 构成将来假设虚拟语气，vital to 后置修饰 disciplines。
What distinguishes successful/urban regeneration projects/is the involvement of tenants/at the design stage/rather than token consultation later.|成功城市更新项目的独特之处在于租户在设计阶段便参与其中，而非事后象征性征询。|What 主语从句聚焦核心差异，token consultation 指流于形式的咨询。
Although per-capita emissions/in the service sector fell,/aggregate carbon output rose/owing to rapid growth/in air freight.|尽管服务业人均排放量有所下降，但由于航空货运快速增长，碳排放总量依然上升。|对比 per-capita（人均）与 aggregate（总量），owing to 引出客观成因。
A dataset drawn solely/from voluntary online polls/is bound to overrepresent/groups with strong opinions/and reliable connectivity.|仅取自自愿网络投票的数据集必然会过度代表观点强烈且网络通畅的群体。|drawn from 修饰 dataset，be bound to do 表示必然会带来某种偏差。
By the end of/the twenty-year projection,/solar and wind combined/are forecast to supply/nearly two thirds of grid power.|到二十年预测期末，太阳能与风能合计预计将供应近三分之二的电网电力。|combined 后置修饰并列主语，be forecast to do 用于严谨表达图表远期预测。
No amount of investment/in hospital beds/can compensate for/a failure to regulate/air pollution and processed food.|在医院床位上投入再多资金，也无法弥补在治理空气污染与加工食品方面的失职。|No amount of + 不可数名词置于句首表达强否定，compensate for 意为弥补。
The newly excavated square/lies on the very spot/where timber warehouses stood/prior to the harbour fire/two centuries ago.|新发掘的广场恰好位于两百年前海港大火之前木结构仓库所在的原址。|the very spot 强调同一地点，prior to 是学术语体中比 before 更正式的介词。
Insofar as standardised tests/reward rapid recall,/they risk sidelining pupils/whose strengths lie in/sustained creative inquiry.|就标准化考试奖励快速记忆而言，它们可能会边缘化擅长持久创造性探究的学生。|Insofar as 引导限定范围状语从句，whose 引导定语从句指明学生特长所在。
The steep decline/in cinema attendance/among teenagers was accompanied/not by less viewing overall,/but by a migration to short video.|青少年影院观影人数的急剧下降，伴随的并非总观看量减少，而是向短视频的迁移。|be accompanied not by A, but by B 精准揭示表象背后的结构性转移。
Should coastal aquifers/be pumped faster than/rainwater can replenish them,/saltwater intrusion will render/nearby farmland unusable.|一旦沿海含水层的抽水速度超过雨水补给速度，海水倒灌将导致附近农田无法耕种。|Should 置于句首构成万一发生某情况的条件句，render + 宾语 + 形容词补语。
While public subsidies/helped launch electric buses,/long-term viability depends on/reducing battery weight/and turnaround charging times.|尽管公共补贴帮助启动了电动公交，但长期可行性取决于减轻电池重量和缩短充电周转时间。|while 表让步，depend on 后接两个并列动名词目标（共用 reducing）。
It is precisely because/scientific consensus evolves/with fresh evidence/that provisional findings must be/reported with clear caveats.|正因为科学共识会随新证据而演进，阶段性研究发现才必须附带清晰的限定说明予以报道。|It is precisely because ... that ... 强调句型突出因果逻辑，caveats 指限定条件。
`);
})();

window.PROOFS = (function buildProofs4(rows) {
  return rows.trim().split('\n').map((line, i) => {
    const [lv, tag, pStr, errStr, fStr, zh, why] = line.trim().split('|');
    return {
      id: 'p4x' + (i + 1),
      level: +lv,
      tag,
      parts: pStr.split('~'),
      err: +errStr,
      fixes: fStr.split('~'),
      zh,
      why
    };
  });
})(`1|主谓一致|The proportion of commuters~who rely on regional trains~have increased steadily~over the past decade.|2|has increased steadily~were increasing steadily~have been increased steadily|过去十年间，依赖城际列车的通勤者比例稳步上升。|主语中心词是单数名词 proportion，而非定语从句中的 commuters，谓语应用单数 has increased。
1|可数与量化|Less university graduates~chose traditional banking jobs~after remote tech firms~expanded their hiring.|0|Fewer university graduates~A little university graduates~Much fewer university graduate|远程科技企业扩大招聘后，选择传统银行岗位的大学毕业生减少了。|graduates 是可数名词复数，表示“更少的”应用 Fewer 而非修饰不可数名词的 Less。
1|时态与时间|Average wheat output~across the three provinces~rose by twelve per cent~since 2010 to 2018.|3|from 2010 to 2018.~since 2010 until 2018.~between 2010 to 2018.|2010 年至 2018 年间，这三个省份的小麦平均产量上升了 12%。|过去已结束的起止年份且主句用一般过去时 rose，应搭配 from ... to ... 或 between ... and ...，不能用 since。
1|被动与语态|Once the cocoa beans~was dried in the sun,~workers pack them neatly~into breathable jute sacks.|1|have been dried in the sun,~was drying in the sun,~had dried on the sun,|可可豆在阳光下晒干后，工人将其整齐装入透气的麻袋中。|beans 为复数且流程描述采用现在时态，once 从句应用复数被动完成时 have been dried。
1|连词与从句|Although electric buses~cost more to purchase~at the outset,~but they cut fuel bills.|3|they cut fuel bills.~and they cut fuel bills.~yet they cut fuel bills.|尽管电动公交车初期购置成本更高，但能削减燃料开支。|英语中 although 与 but（或 yet）不能同时连接同一组主从句，保留句首 Although 即可。
1|词性与词形|Ticket sales for evening concerts~recovered remarkable quickly~during the final quarter~of the survey period.|1|recovered remarkably quickly~recovered remarkable quick~was recovered remarkably quickly|在调查期的最后一个季度，晚间音乐会门票销量恢复得异常迅速。|修饰副词 quickly 必须使用副词 remarkably，不能用形容词 remarkable。
1|数据介词|The bar chart illustrates~a sharp increase of~the number of households~owning solar panels.|1|a sharp increase in~a sharp increase to~a sharp increase by|柱状图展示了拥有太阳能板的家庭数量的大幅增长。|表示“在某项指标上的增长”应用名词 increase 搭配介词 in；increase of 后通常接具体增幅数值。
1|被动与语态|At the final stage,~the cooled glass bottles~are carefully inspecting~before leaving the plant.|2|are carefully inspected~are careful inspected~have carefully inspecting|在最后阶段，冷却后的玻璃瓶在出厂前会接受仔细检查。|玻璃瓶是“被检查”的对象，be 动词 are 后应接过去分词 inspected 构成被动语态。
1|冠词与限定|Public libraries provide~free access to journals~for students who attend~an local university.|3|a local university.~an locally university.~the locals university.|公共图书馆为就读当地大学的学生提供免费期刊阅览服务。|local 以辅音音素 /l/ 开头，不定冠词应用 a 而非 an。
1|主谓一致|The total number of~international tourists visiting~the island each summer~exceed two million.|3|exceeds two million.~are exceeding two million.~have exceeded two millions.|每年夏天到访该岛的国际游客总数超过两百万人次。|the total number of 作主语时中心词是单数 number，一般现在时谓语须用第三人称单数 exceeds。
1|可数与量化|Many small startups~lack sufficient informations~about export regulations~in overseas markets.|1|lack sufficient information~lack a sufficient informations~lacks many information|许多小型初创企业缺乏关于海外市场出口法规的充足信息。|information 是不可数名词，没有复数形式 informations，也不能加不定冠词。
1|比较与指代|The average winter rainfall~in the western valley~was far higher than~the eastern plateau.|3|that on the eastern plateau.~those in the eastern plateau.~them of the eastern plateau.|西部山谷的冬季平均降雨量远高于东部高原。|比较对象是不可数的平均降雨量 rainfall，不能直接与地点 plateau 比较，需用单数指示代词 that 指代。
1|分词与定语|Electricity generating by~offshore wind turbines~supplies nearly a quarter~of coastal homes.|0|Electricity generated by~Electricity is generating by~Electricity which generate by|海上风力涡轮机产生的电力供应了近四分之一的沿海家庭。|主句已有谓语 supplies，句首分词修饰被产生的 electricity 应用过去分词 generated by。
1|时态与时间|In 1995, the old warehouse~has been demolished~to make room for~a modern ferry terminal.|1|was demolished~have been demolished~is being demolished|1995 年，旧仓库被拆除，为建造现代化渡轮码头腾出空间。|句首有明确过去时间状语 In 1995，谓语必须用一般过去时被动语态 was demolished，不能用现在完成时。
1|词性与词形|Throughout the five-year trial,~monthly maintenance costs~remained relatively stably~across all three depots.|2|remained relatively stable~remained relative stably~was remained relatively stable|在五年试验期内，三个车场的月度维护成本均保持相对稳定。|系动词 remain 后应接形容词 stable 作表语，副词 relatively 修饰该形容词。
1|主谓一致|Cycling to work~every weekday morning~not only saves money~but also improve fitness.|3|but also improves fitness.~but also improving fitness.~and also are improving fitness.|每个工作日早晨骑车通勤不仅省钱，还能增强体质。|动名词短语 Cycling to work 作单数主语，not only ... but also 连接的并列谓语都应用第三人称单数（saves 与 improves）。
1|连词与从句|Because public transport fares~rose twice last year,~so more commuters switched~to shared carpools.|2|more commuters switched~therefore commuters switched~that more commuters switched|由于去年公共交通票价上涨了两次，更多通勤者改用了拼车出行。|英语中 because 与 so 不能连用，已有 Because 引导原因从句，主句前须去掉 so。
1|数据介词|According to the table,~coal accounted to~almost forty per cent~of total power output.|1|coal accounted for~coal accounted with~coal was accounted for|根据表格数据，煤炭占总发电量的近 40%。|表示“占（多大比例）”是固定短语动词 account for，且为主动形式，不用 account to。
1|冠词与限定|An university education~equips young adults~with analytical skills~needed in modern workplaces.|0|A university education~An universities education~One of university education|大学教育使年轻人具备现代职场所必需的分析技能。|university 虽然以元音字母 u 开头，但首音为半元音 /j/，前面不定冠词必须用 A。
1|被动与语态|A dramatic fall was occurred~in domestic flight bookings~almost immediately~after the storm hit.|0|A dramatic fall occurred~A dramatic fall is occurred~Dramatic falls was occurred|风暴来袭后，国内航班预订量几乎立即出现了急剧下降。|occur 是不及物动词，绝对不能使用被动语态 was occurred，直接用过去式 occurred 即可。
1|可数与量化|The city council invested~a large number of money~in upgrading street lamps~along riverside paths.|1|a large amount of money~a large numbers of money~many amounts of moneys|市政委员会投入大量资金升级沿河步道的路灯。|money 是不可数名词，应搭配 a large amount of（或 a great deal of），a number of 只能接可数复数名词。
1|比较与指代|Online language courses~are often more cheaper~than evening classes~held in city colleges.|1|are often much cheaper~are often more cheap~is often far cheaper|线上语言课程通常比城市学院开设的夜校课程便宜得多。|cheaper 已经是比较级，前面不能再叠加 more；可用 much 或 far 修饰比较级表程度。
1|分词与定语|Residents lived near~the northern ring road~complained frequently about~overnight lorry noise.|0|Residents living near~Residents were lived near~Residents who was living near|住在北环路附近的居民经常投诉夜间货车噪音。|句中真正的谓语是 complained，修饰主语 Residents 的主动后置定语应用现在分词短语 living near。
1|时态与时间|By the end of 2040,~solar generation is projected~supplying more than half~of regional electricity.|2|to supply more than half~supplied more than half~will supplying more than half|预计到 2040 年底，太阳能发电将供应全区一半以上的电力。|固定预测表达 be projected to do 后接动词不定式 to supply，不能接动名词 supplying。
1|主谓一致|Each of the four districts~have received extra funding~to build sheltered racks~for commuter bicycles.|1|has received extra funding~were receiving extra funding~have been receive extra funding|四个区各自都获得了额外拨款，用于建造带遮棚的通勤自行车停放架。|Each of + 复数名词作主语时，语法中心词是单数 Each，谓语动词须用单数 has received。
1|数据介词|Between May and August,~average reservoir levels~dropped from eighty per cent~by fifty-five per cent.|3|to fifty-five per cent.~at fifty-five per cent.~of fifty-five per cent.|5 月至 8 月间，水库平均水位从 80% 降至 55%。|前面有起点介词 from，后面引出下降后的终点数值必须配对使用 to；by 用于表示净降幅（25%）。
1|词性与词形|A lack of affordable~childcare remains a~significance barrier to~full-time work for parents.|2|significant barrier to~significantly barrier to~signify barrier for|缺乏可负担的托儿服务仍然是家长从事全职工作的一大显著障碍。|修饰名词 barrier 需要形容词 significant，significance 是名词。
1|连词与从句|Despite the weather was~unusually cold in April,~visitor numbers at outdoor~markets stayed high.|0|Although the weather was~Despite that weather was~In spite of the weather was|尽管四月天气异常寒冷，露天集市的游客人数依然居高不下。|despite 和 in spite of 是介词，后面不能直接接主谓完整的句子；接完整从句应用连词 Although。
1|被动与语态|In the second tank,~impurities are remove~by passing the water~through fine sand filters.|1|impurities are removed~impurities is removed~impurities are removing|在第二个水箱中，通过让水穿过细砂滤层来去除杂质。|be 动词 are 后必须用过去分词 removed 才能构成正确的被动语态。
1|冠词与限定|According to the survey,~majority of respondents~preferred flexible hours~to a tiny pay rise.|1|the majority of respondents~most of the respondent~a majorities of respondents|调查显示，大多数受访者更喜欢弹性工时，而非微小的加薪。|固定表达“大多数……”作主语特指调查群体中的多数时，需加定冠词写成 the majority of respondents。
1|定语与从句|The community clinic~which nurses give~free dietary advice~opens every Saturday morning.|1|where nurses give~which nurses gives~whom nurses are giving|护士在其中提供免费饮食建议的那家社区诊所每周六上午开放。|先行词 clinic 在定语从句中作地点状语（从句主谓宾完整 nurses give advice），关系词应用 where（或 at which）。
1|比较与指代|Teenagers spend almost~twice as many time~watching short videos~as reading printed books.|1|twice as much time~twice as more time~two times many time|青少年看短视频花的时间几乎是读纸质书的两倍。|time 表示“时间”时是不可数名词，倍数同级比较应使用 twice as much time ... as ...。
1|时态与时间|The map shows that~a pedestrian footbridge~will replace the ferry~five years ago.|3|five years from now.~in five years before.~since five years ago.|地图显示，五年后一座人行天桥将取代渡轮。|主句谓语为一般将来时 will replace，时间状语不能用表过去的 five years ago，应改为表未来的 five years from now。
1|主谓一致|There is several reasons~why rural bus routes~require ongoing subsidies~from regional authorities.|0|There are several reasons~There has several reasons~There was a several reasons|乡村公交线路需要地区政府持续补贴，原因有好几点。|There be 句型遵循就近一致原则，主语是复数名词 several reasons，系动词须用 are。
1|数据介词|Monthly expenditure in~fresh fruit and vegetables~stood at forty pounds~for an average family.|0|Monthly expenditure on~Monthly expenditure with~Monthly expenditure by|普通家庭每月在新鲜果蔬上的支出为四十英镑。|名词 expenditure（或 spending）表示“在某物上的花销”固定搭配介词 on，不用 in。
1|可数与量化|Hospitals purchased new~diagnostic equipments~to shorten waiting times~for outpatient scans.|1|diagnostic equipment~diagnostics equipments~a diagnostic equipments|医院添置了新的诊断设备，以缩短门诊扫描的等候时间。|equipment 是不可数集合名词，永远没有复数词尾 -s，也不能直接用不定冠词 a 修饰。
1|词性与词形|Introducing stricter fines~can effective deter drivers~from parking illegally~in dedicated bus lanes.|1|can effectively deter drivers~can effectiveness deter drivers~can be effective deter drivers|引入更严格的罚款能有效阻止司机在公交专用道违章停车。|修饰动词原形 deter 必须用副词 effectively，形容词 effective 不能直接修饰实义动词。
1|分词与定语|Students wish to borrow~reference books overnight~must register their cards~at the main desk.|0|Students wishing to borrow~Students wished to borrow~Students are wishing to borrow|希望隔夜借阅工具书的学生必须在总服务台登记借书证。|主句已有谓语 must register，句首不能再用动词原形 wish，应用现在分词 wishing 作主动后置定语。
1|被动与语态|Over the past thirty years,~three small fishing ponds~along the southern coast~have been disappeared.|3|have disappeared.~were disappeared.~have been disappearingly.|过去三十年间，南海岸沿线的三个小鱼塘消失了。|disappear 是不及物动词，没有被动语态，现在完成时应直接写为 have disappeared。
1|连词与从句|The council widened pavements,~however, congestion at~the central roundabout~continued to worsen.|1|; however, congestion at~, although congestion at~so however congestion at|市政部门拓宽了人行道；然而，中央环岛的拥堵依然持续恶化。|however 是连接副词而非并列连词，不能仅用逗号连接两个独立分句（逗号拼接错误），前面需用分号或句号。
1|冠词与限定|A hour of brisk walking~along the coastal path~helps office workers~relieve daily stress.|0|An hour of brisk walking~The hours of brisk walking~One hours of brisk walking|沿着海滨步道快走一小时，有助于上班族缓解日常压力。|hour 首字母 h 不发音，以元音音素 /aʊə/ 开头，单数不定冠词必须用 An hour。
1|主谓一致|A growing number of~freelance designers chooses~to rent desks in~shared neighbourhood studios.|1|freelance designers choose~freelance designer choose~freelance designers is choosing|越来越多的自由设计师选择在共享社区工作室租用工位。|a (growing) number of 意为“许多”，修饰复数名词 designers 作主语时谓语须用复数形式 choose（区别于 the number of）。
1|数据介词|Exports of dairy products~peaked on ninety thousand~tonnes before falling back~in the final year.|1|peaked at ninety thousand~peaked to ninety thousand~peaked by ninety thousand|乳制品出口量在达到九万吨的峰值后，于最后一年有所回落。|动词 peak 表示“在某一具体数值达到峰值”时固定搭配介词 at（peaked at ...）。
1|比较与指代|Salaries in financial~advisory firms remained~consistently higher than~that in manufacturing.|3|those in manufacturing.~this in manufacturing.~them of manufacturing.|金融咨询企业的薪资水平一直高于制造业的薪资。|被指代的先行词是复数名词 Salaries，比较结构中须用复数代词 those 而非单数 that。
1|时态与时间|The diagram demonstrates~how rainwater collected~from apartment roofs~was purified for reuse.|3|is purified for reuse.~had purified for reuse.~were purifying for reuse.|该流程图展示了从公寓屋顶收集的雨水是如何净化回用的。|常规工艺流程图描述普遍客观工序，主句与前文为现在时语境，此处应用一般现在时被动语态 is purified。
1|词性与词形|Subsidising rail passes~is an economic way~for commuters to cut~their monthly travel bills.|1|is an economical way~is an economics way~is a more economy way|对通勤者而言，补贴铁路月票是削减每月出行开支的一种经济实惠的方式。|economic 意为“经济学的、宏观经济的”，表示“省钱实惠的、节约的”应用 economical。
1|可数与量化|Only a few progress~was made in reducing~plastic waste before~the deposit scheme began.|0|Only little progress~Only a few progresses~Only few of progress|在押金回收计划启动前，减少塑料垃圾方面几乎没取得什么进展。|progress 是不可数名词，不能用修饰可数复数的 a few，表微少应用 little（或 very little）。
1|定语与从句|The botanist studied~rare alpine plants,~many of them~thrive on rocky slopes.|2|many of which~many of whom~that many of them|这位植物学家研究了珍稀高山植物，其中许多在岩石山坡上繁茂生长。|逗号后无并列连词 and，不能用人称代词 them 直接造分句；非限制性定语从句指物应用 many of which。
1|被动与语态|Once the recycled pulp~has pressed into sheets,~warm rollers remove~any remaining water.|1|has been pressed into sheets,~has pressing into sheets,~was press into sheets,|再生纸浆被压制成薄片后，温热滚轴会去除任何残留水分。|纸浆 pulp 是“被压制”的对象，现在完成时被动语态不可漏掉 been，应为 has been pressed。
1|数据介词|Over a ten-year span,~household car ownership~rose from forty per cent~to sixty per cent, an increase in twenty points.|3|to sixty per cent, an increase of twenty points.~to sixty per cent, an increase at twenty points.~to sixty per cent, an increase to twenty points.|十年间家庭拥车率从 40% 升至 60%，增幅达 20 个百分点。|名词 increase 后接“具体净增数值（20 个百分点）”时应用介词 of；in 后接的是发生变化的指标名称。
1|主谓一致|Neither the mayor~nor local shopkeepers~supports closing the bridge~for six full months.|2|support closing the bridge~is supporting close the bridge~has support closing the bridge|市长和当地店主都不支持将这座桥全封闭整整六个月。|neither ... nor ... 连接并列主语时遵循就近原则，靠近谓语的 shopkeepers 为复数，谓语应用 support。
1|词性与词形|New noise barriers~along the expressway~proved highly successfully~at protecting nearby schools.|2|proved highly successful~proved high successfully~was proved highly successful|高速公路沿线的新隔音屏在保护附近学校方面证明非常成功。|prove 在此作系动词（证明是……），后接形容词 successful 作表语，副词 highly 修饰该形容词。
1|连词与从句|Unless cities will build~safer cycle junctions,~many hesitant commuters~will continue driving cars.|0|Unless cities build~Unless cities would built~Unless cities are build|除非城市建设更安全的自行车道交叉口，否则许多犹豫不决的通勤者仍会继续开车。|unless 引导条件状语从句遵循“主将从现”原则，从句用一般现在时 build 表将来条件，不用 will build。
1|比较与指代|Working from home~on three weekdays~requires greater self-discipline~than to work in offices.|3|than working in offices.~than work inside offices.~as working in offices.|每周三天居家办公比在办公室工作需要更强的自律。|比较级 than 前后结构应平行对称，主语是动名词短语 Working from home，than 后也应用动名词 working in offices。
1|冠词与限定|Chart data from~United Kingdom show~a steady rise in~offshore wind capacity.|1|the United Kingdom show~an United Kingdom show~United Kingdoms shows|来自英国的图表数据显示海上风电装机容量稳步上升。|由普通名词（Kingdom, States, Republic 等）构成的专有国名前必须加定冠词 the。
1|可数与量化|A great deal of accidents~have been prevented~on high-rise sites~by strict building codes.|0|A great number of accidents~A great amount of accidents~Much deal of accidents|严格的建筑规范防止了高层建筑工地上的大量事故。|accidents 是可数名词复数，不能搭配修饰不可数名词的 a great deal of，应改为 A great number of。
1|时态与时间|Before the tunnel opened~in 2016, ferry passengers~have waited over an hour~during winter storms.|2|had waited over an hour~has waited over an hour~are waiting over an hour|在 2016 年隧道开通之前，渡轮乘客在冬季风暴期间往往要等一个多小时。|参照时间点 Before ... opened in 2016 已经是过去，“过去的过去”应用过去完成时 had waited。
1|分词与定语|The museum features~an interactive hall~designing to introduce~astronomy to schoolchildren.|2|designed to introduce~which designing to introduce~was designed to introduce|这家博物馆设有一个互动展厅，旨在向中小学生介绍天文学。|展厅 hall 是“被设计”的对象，作后置定语时应用过去分词短语 designed to introduce。
1|主谓一致|Access to clean parks~play a vital part~in preventive healthcare~across dense cities.|1|plays a vital part~are playing a vital part~have played vital part|在高密度城市中，能够便利使用洁净公园在预防性医疗保健中起着关键作用。|主语中心词是句首不可数抽象名词 Access（to clean parks 是介词短语），谓语动词须用第三人称单数 plays。
1|数据介词|At the start of~the period shown,~spending on leisure~stood on twelve per cent.|3|stood at twelve per cent.~stood in twelve per cent.~stood by twelve per cent.|在所示时期的起点，休闲支出定格在 12%。|雅思图表高频短语 stand at + 数值 表示“某时间点数值处于……水平”，介词固定用 at。
2|分词与定语|Comparing with rail freight,~short-haul air cargo~generates far greater~carbon emissions per tonne.|0|Compared with rail freight,~Comparing to rail freight,~Having comparing with rail freight,|与铁路货运相比，短途航空货运每吨产生的碳排放要高得多。|句首状语表示“与……相比”时，逻辑主语 air cargo 是被拿来比较的对象，固定使用过去分词短语 Compared with。
2|主谓一致|What concerns urban planners~most about sprawl~are the rising cost~of extending sewer lines.|2|is the rising cost~were the rising cost~have been the rising cost|令城市规划者对无序扩张最感担忧的，是延伸排污管网不断上涨的成本。|What 引导的主语从句作单数看待，且表语中心词也是单数名词 the rising cost，系动词须用 is。
2|时态与时间|By the time the port~expansion was completed,~container traffic has already~doubled in volume.|2|container traffic had already~container traffic have already~container traffic is already|到港口扩建完工时，集装箱货运量已经翻了一番。|By the time + 一般过去时（was completed）表示截止到过去某时点已完成的动作，主句须用过去完成时 had doubled。
2|连词与从句|The trial scheme succeeded~not because fines rose,~and because collection times~became far more reliable.|2|but because collection times~or because collection times~so because collection times|试点方案之所以成功，不是因为罚款提高了，而是因为清运时间变得可靠得多。|not because ... but because ... 是固定并列对比结构，意为“不是因为……而是因为……”，不能用 and。
2|词性与词形|Even a relative minor~delay at a hub airport~can disrupt connecting flights~across three continents.|0|Even a relatively minor~Even an relative minor~Even relatively a minor|即便枢纽机场出现相对轻微的延误，也可能打乱横跨三大洲的中转航班。|修饰形容词 minor 需要副词 relatively，形容词 relative 不能修饰另一个形容词。
2|被动与语态|Raw sewage must prevent~from entering the estuary~during periods of~exceptionally heavy rainfall.|0|Raw sewage must be prevented~Raw sewage must preventing~Raw sewage must been prevented|在特大暴雨期间，必须防止未经处理的污水流入河口湾。|污水 sewage 是“被阻止”的对象，情态动词后应用被动式 must be prevented from doing。
2|比较与指代|The proportion of adults~reading e-books in 2020~was nearly triple~those recorded in 2012.|3|that recorded in 2012.~them recorded in 2012.~what were recorded in 2012.|2020 年阅读电子书的成年人比例几乎是 2012 年记录值的三倍。|先行词是单数名词 The proportion，后文指代“2012 年记录的那个比例”必须用单数代词 that。
2|可数与量化|Researchers found little~evidences to suggest~that longer school days~automatically raise test scores.|1|evidence to suggest~an evidence to suggest~pieces evidence suggesting|研究人员几乎没有发现证据表明延长在校时间会自动提高考试分数。|evidence 是不可数名词，没有复数形式 evidences；little 直接修饰不可数名词 evidence 表示“几乎没有”。
2|数据介词|Over the second decade,~manufacturing employment fell~for eighteen per cent,~reaching a record low.|1|by eighteen per cent,~at eighteen per cent,~with eighteen per cent,|在第二个十年间，制造业就业率下降了 18%，跌至历史最低点。|表示上升或下降的“净幅度差值”应搭配介词 by（fell by 18%）；for 用于表示持续时长。
2|冠词与限定|The number of bird species~nesting in the marsh~rose sharply after~pesticide ban took effect.|3|the pesticide ban took effect.~pesticides ban took effect.~an pesticide ban took effect.|农药禁令生效后，在沼泽筑巢的鸟类物种数量大幅增加。|ban 是单数可数名词，特指上文或当地实施的那项禁令时不能裸奔，须加定冠词 the（或不定冠词 a）。
2|定语与从句|The scholarship scheme~supports rural apprentices,~most of who~must rent rooms in town.|2|most of whom~most of they~of whom most of|该奖学金计划资助乡村学徒，其中大多数人必须在城里租房。|介词 of 之后指代人（apprentices）作关系代词宾格时，必须使用 whom，不能用主格 who 或人称代词 they。
2|主谓一致|Not only the library~but also two museums~in the harbour quarter~is open until nine.|3|are open until nine.~was open until nine.~has opened until nine.|在海港片区，不仅图书馆，还有两家博物馆也开放至九点。|not only ... but also ... 连接并列主语遵循就近原则，靠近谓语的 two museums 是复数，系动词应用 are。
2|连词与从句|Only after the bridge~had passed stress tests~heavy lorries were allowed~to cross the gorge.|2|were heavy lorries allowed~heavy lorries was allowed~did heavy lorries allowed|直到大桥通过承重测试后，重型货车才获准驶过峡谷。|Only after + 状语从句置于句首时，主句必须部分倒装，将被动助动词 were 提前到主语 heavy lorries 之前。
2|词性与词形|High staff turnover~can seriously undermine~the consistent of care~in residential nursing homes.|2|the consistency of care~the consistently of care~a consistent of caring|高员工流失率会严重削弱养老院照护服务的连贯一致性。|定冠词 the 与介词 of 之间需要名词中心词 consistency，consistent 是形容词。
2|分词与定语|Having roast at high~temperatures for twenty minutes,~the coffee beans release~a rich aromatic oil.|0|Having been roasted at high~Having roasting at high~Being roast at high|在高温下烘焙二十分钟后，咖啡豆释放出浓郁的芳香油脂。|主句主语 coffee beans 是“被烘焙”的对象且动作先于 release 完成，句首应用完成被动分词 Having been roasted。
2|数据介词|The survey reveals~a marked contrast among~the spending habits of~retirees and young tenants.|1|a marked contrast between~a marked contrast with~a marked contrast to|调查揭示了退休人员与年轻租户消费习惯之间的鲜明反差。|比较明确的两组对象（retirees and young tenants）之间的差异，搭配 a contrast between A and B，不用 among。
2|被动与语态|The historic market hall,~which badly damaged~during the winter flood,~reopened last month.|1|which was badly damaged~which badly damaging~that has badly damaged|在冬季洪水中严重受损的历史集市大厅已于上月重新开放。|定语从句中大厅 market hall 是“被损坏”的对象，damaged 在此作过去分词，前面不可漏掉助动词 was。
2|比较与指代|Per-capita water usage~in resort hotels~is roughly four times~as high than local homes.|3|as high as in local homes.~higher as local homes.~as highest as local homes.|度假酒店的人均用水量大约是当地居民家庭的四倍。|倍数同级比较结构必须用 as + 原级 + as（不能混用 as high than），且补出介词 in 保持比较状语对称。
2|可数与量化|A growing amount of~commuters now combine~folding bicycles with~suburban rail services.|0|A growing number of~A growing amounts of~The growing deal of|如今越来越多的通勤者将折叠自行车与市郊铁路服务结合起来出行。|commuters 是可数名词复数，不能用修饰不可数名词的 amount of，必须用 number of。
2|时态与时间|The chart tracks changes~in literacy rates over~thirty years, started in~1990 and ending in 2020.|2|thirty years, starting in~thirty years, had started in~thirty years, and start in|该图表追踪了三十年间识字率的变化，始于 1990 年，止于 2020 年。|句中谓语已是 tracks，逗号后与 ending in 2020 并列修饰三十年的起止范围，应用现在分词 starting in。
2|主谓一致|The availability of grants~have encouraged thousands~of private landlords~to insulate old roofs.|1|has encouraged thousands~are encouraging thousands~were encouraged thousands|补贴资金的提供，已促使数千名私人房东为老旧屋顶加装保温层。|主语核心词是不可数单数名词 availability（grants 是介词 of 的宾语），现在完成时须用单数 has encouraged。
2|连词与从句|Regardless of how efficient~is a recycling plant,~contaminants in unsorted bins~still lower output quality.|1|a recycling plant is,~does a recycling plant be,~is it a recycling plant,|无论回收厂效率有多高，未分类垃圾桶中的污染物仍会降低产出质量。|how efficient 引导介词宾语从句（让步从句），从句内部必须保持陈述语序 a recycling plant is，不能倒装。
2|冠词与限定|Children who learn~to play musical instrument~often show stronger~auditory memory in school.|1|to play a musical instrument~to play the musical instruments~playing musical instrument|学习演奏一种乐器的儿童在学校往往表现出更强的听觉记忆力。|instrument 是单数可数名词，泛指“学习演奏一种乐器”须加不定冠词 a（play a musical instrument）。
2|词性与词形|Strict zoning regulations~prevent heavy industry~from encroaching on~ecology sensitive wetlands.|3|ecologically sensitive wetlands.~ecological sensitively wetlands.~ecology sensitivity wetlands.|严格的分区规划法规防止重工业蚕食生态敏感湿地。|修饰形容词 sensitive 需要副词 ecologically（“在生态上敏感的”），名词 ecology 不能直接修饰形容词。
2|定语与从句|The report examined~three coastal cities,~none of them had~invested in tidal barriers.|2|none of which had~none of that had~and none of which|报告考察了三座沿海城市，其中没有一座投资建设过防潮闸。|逗号后无并列连词 and，连接主从句必须用关系代词 none of which，若用 none of them 会造成逗号拼接病句。
2|被动与语态|After the clay bricks~are shaped in moulds,~they leave to dry~for forty-eight hours.|2|they are left to dry~they are leaving dry~they have left drying|黏土砖在模具中定型后，会被静置晾干四十八小时。|they 指代黏土砖 bricks，是被放置晾干的对象，须用被动结构 be left to do（are left to dry）。
2|数据介词|Comparing with eleven per cent~fifteen years earlier,~newspaper spending dropped~to just two per cent.|0|Compared with eleven per cent~Comparing to eleven per cent~In comparing eleven per cent|与十五年前的 11% 相比，报纸支出降至仅 2%。|句首对比状语表示“与……相比”时，固定使用过去分词短语 Compared with，不用现在分词 Comparing with。
2|主谓一致|Every one of the~five rural clinics~lack full-time pharmacists~during the winter season.|2|lacks full-time pharmacists~are lacking full-time pharmacist~have lacked a pharmacists|冬季期间，这五家乡村诊所全都缺乏全职药剂师。|Every one of + 复数名词作主语时，语法中心词是单数 one，一般现在时谓语须用单数 lacks。
2|比较与指代|To prevent urban heat,~planting street trees~proves far more effective~than to paint roofs white.|3|than painting roofs white.~than paint roofs white.~as painting roofs white.|为缓解城市热岛效应，种植行道树证明比把屋顶刷白有效得多。|主语位置使用了动名词短语 planting street trees，比较连词 than 后也应使用动名词 painting 保持结构平行。
2|可数与量化|Commuters experienced~far fewer traffic congestion~once synchronized signals~were installed downtown.|1|far less traffic congestion~far fewer traffics congestion~many less traffic congestions|市中心安装同步信号灯后，通勤者遭遇的交通拥堵明显减少。|congestion（以及 traffic）是不可数名词，表示“更少的”必须用 far less 而非修饰可数复数的 fewer。
2|时态与时间|Since the tramline opened~in 2014, retail footfall~along the high street~grew by thirty per cent.|3|has grown by thirty per cent.~had grew by thirty per cent.~was grown by thirty per cent.|自 2014 年有轨电车开通以来，商业街的客流量增长了 30%。|Since + 过去时间点作时间状语表示从过去持续到现在的变化，主句须用现在完成时 has grown。
2|连词与从句|Whether should universities~prioritise pure research~over vocational training~remains hotly debated.|0|Whether universities should~If should universities~That whether universities should|大学是否应优先发展基础研究而非职业培训，目前仍存在激烈争论。|Whether 引导主语从句时，从句内部必须采用陈述语序 Whether universities should，助动词不能提前。
2|被动与语态|Any batch of milk~that fails quality checks~is immediately discard~before bottling begins.|2|is immediately discarded~is immediate discarding~has immediately discard|任何未通过质量检测的牛奶批次都会在装瓶开始前被立即废弃处理。|牛奶批次 batch 是“被丢弃”的对象，系动词 is 与副词 immediately 后须用过去分词 discarded。
2|分词与定语|Equipped with smart meters,~households can monitor~electricity consume by~individual appliances.|2|electricity consumed by~electricity consuming by~electricity is consumed by|安装智能电表后，家庭可以监测各个电器所消耗的电量。|句中已有谓语 can monitor，修饰不可数名词 electricity 的后置被动定语应用过去分词 consumed by。
2|数据介词|The proportion of freight~moved by inland barges~remained unchanged on~seven per cent throughout.|2|remained unchanged at~remained unchanged by~remained unchanged in|通过内河驳船运输的货运比例在整个时期内一直维持在 7% 不变。|表示数值维持在某一具体水平不变，固定搭配介词 at（remained unchanged at 7%）。
2|主谓一致|Along the eastern harbour~stands three converted silos~that now house studios~for local ceramic artists.|1|stand three converted silos~is standing three converted silos~has stood three converted silos|东港沿岸矗立着三座改造后的筒仓，如今用作当地陶艺家的工作室。|介词短语 Along ... 置于句首引发全部倒装，真正的主语是后面的复数名词 three converted silos，谓语须用复数 stand。
2|词性与词形|Media literacy lessons~help teenagers distinguish~reliable journalism from~sensation online rumours.|3|sensational online rumours.~sensationally online rumours.~sensationalism online rumours.|媒介素养课程帮助青少年区分可靠的新闻报道与耸人听闻的网络谣言。|修饰名词短语 online rumours 需要形容词 sensational（耸人听闻的），sensation 是名词。
2|冠词与限定|In historic harbour towns,~private cars are~excluded daily from~city centre.|3|the city centre.~an city centre.~each city centres.|在历史海港城镇，每天都禁止私家车驶入市中心。|city centre 是单数可数名词短语，特指城镇的市中心区域须加定冠词 the city centre。
2|比较与指代|The output of copper~at the northern mine~exceeded the southern mine~by forty thousand tonnes.|2|exceeded that of the southern mine~exceeded those of the southern mine~exceeded than the southern mine|北部矿区的铜产量比南部矿区的铜产量高出四万吨。|比较对象是“铜产量（The output）”，不能拿产量直接与矿区（mine）相比，需补单数代词结构 that of。
2|定语与从句|Tenants face steep fines~in residential blocks~which household waste~is left in corridors.|2|where household waste~which household wastes~whom household waste|在将生活垃圾堆放在走廊里的居民楼内，租户会面临高额罚款。|定语从句 household waste is left in corridors 结构完整，先行词 residential blocks 作地点状语，关系副词用 where。
2|可数与量化|A great deal of energies~is wasted whenever~desalination plants operate~without heat recovery.|0|A great deal of energy~A great many energies~A large number of energy|每当海水淡化厂在没有热回收装置的情况下运转时，都会浪费大量能源。|energy 表示“能源、能量”时为不可数名词，没有复数形式 energies，搭配 A great deal of energy。
2|时态与时间|The forecast indicates~that global rail demand~would double over~the next fifteen years.|2|will double over~had doubled over~was doubling over|预测表明，未来十五年全球铁路出行需求将翻一番。|主句谓语 indicates 为一般现在时，陈述面向未来的客观预测（the next fifteen years），宾语从句应用一般将来时 will double。
2|分词与定语|Lacking adequate cold storage,~nearly a third of~harvested fruit spoils~before reach urban markets.|3|before reaching urban markets.~before reached urban markets.~before it reaching urban markets.|由于缺乏充足的冷藏设施，近三分之一采收的水果在运抵城市市场前就已腐坏。|介词/连词 before 后若不接完整从句，应接动名词短语 reaching urban markets，不能直接接动词原形 reach。
2|被动与语态|Rapid technological shifts~have been taken place~across newspaper publishing~over the past decade.|1|have taken place~were taken place~have been taking places|过去十年间，整个报纸出版行业发生了迅速的技术变革。|take place（发生）是不及物短语动词，绝对不能用于被动语态，现在完成时应为 have taken place。
2|连词与从句|So noisy the building site was~late at night~that nearby hotels offered~guests complimentary earplugs.|0|So noisy was the building site~So noisy did the building site~Such noisy was the building site|夜间建筑工地如此吵闹，以至于附近酒店向住客免费提供耳塞。|So + 形容词置于句首时，主句主系结构必须倒装为 So noisy was the building site。
2|主谓一致|A series of public~consultations on flood~defences were scheduled~to conclude next Friday.|2|is scheduled~have been schedule~were scheduling|关于防洪设施的一系列公众咨询定于下周五结束。|a series of + 复数名词作主语表示“一整套、一系列（整体安排）”时，在严谨学术语法中中心词是单数 series，谓语常用单数 is scheduled。
2|数据介词|At forty-two per cent,~housing represented the~largest single category~into household expenditure.|3|of household expenditure.~at household expenditure.~by household expenditure.|住房占 42%，是家庭总支出中最大的一个单项类别。|表示“某一总体中的类别或组成部分”，category 后应搭配介词 of（the largest category of household expenditure）。
2|词性与词形|Subsidised evening ferries~enable islanders to~access mainland hospitals~convenient throughout winter.|3|conveniently throughout winter.~convenience throughout winter.~more convenient throughout winter.|有补贴的晚间渡轮使岛民在整个冬季都能便利地前往大陆医院就医。|修饰动词短语 access mainland hospitals 必须使用副词 conveniently，不能用形容词 convenient。
2|冠词与限定|Research suggests that~the regular exposure~to daylight improves~sleep quality among nurses.|1|regular exposure~a regular exposures~an regular exposure|研究表明，规律接触自然日光能改善护士群体的睡眠质量。|exposure 在此泛指“接触日光”这一抽象不可数概念，前面不需要加定冠词 the。
2|定语与从句|The council approved~a new tram depot,~the roof of it~will support solar panels.|2|the roof of which~whose the roof~of which roof|市政委员会批准建造一座新有轨电车车场，其屋顶将铺设太阳能板。|逗号后无并列连词，引导非限制性定语从句表示“车场的屋顶”应用 the roof of which（或 whose roof，不能加 the）。
2|比较与指代|No other renewable source~grew as rapidly~during the period~than offshore wind power.|3|as offshore wind power.~like offshore wind power.~with offshore wind power.|在该时期内，没有任何其他可再生能源像海上风电那样增长迅速。|前面使用了同级比较标志 as rapidly，后面必须用 as 引出比较对象（as rapidly ... as ...），不能混搭 than。
2|可数与量化|Supervisors should offer~constructive feedbacks~rather than vague praise~on student dissertations.|1|constructive feedback~a constructive feedbacks~many constructive feedback|导师应当对学生的学位论文给出建设性反馈，而非笼统的表扬。|feedback（反馈意见）是不可数名词，没有复数形式 feedbacks。
2|被动与语态|In the third chamber,~crushed limestone adds~to neutralise acidity~in the molten mixture.|1|crushed limestone is added~crushed limestone adding~crushed limestone has add|在第三个腔室中，加入碎石灰石以中和熔融混合物中的酸性。|碎石灰石 limestone 是“被加入”的工序原料，须用一般现在时被动语态 is added。
2|时态与时间|Prior to the 2008~financial downturn, banks~have lent generously~to commercial developers.|2|had lent generously~has lent generously~are lending generously|在 2008 年金融衰退之前，银行曾慷慨地向商业开发商放贷。|Prior to the 2008 financial downturn 设定了过去的基准时间点，发生在此之前的动作须用过去完成时 had lent。
2|主谓一致|The percentage of teenagers~who verify news sources~before sharing posts~remain worryingly low.|3|remains worryingly low.~are remaining worryingly low.~have remained worryingly low.|在转发帖子前核实新闻来源的青少年百分比仍然低得令人担忧。|the percentage of + 复数名词作主语时，语法中心词是单数 percentage，谓语动词须用第三人称单数 remains。
2|连词与从句|Despite having invested~heavily in automation,~yet the warehouse still~relies on seasonal packers.|2|the warehouse still~but the warehouse still~so the warehouse still|尽管在自动化上投入了巨资，该仓库仍然依赖季节性打包工。|句首已有介词短语 Despite having invested 表让步，主句前不能再叠用转折词 yet 或 but。
2|词性与词形|Urban wetlands act as~natural sponges that~lessen the severe~of flash flooding.|2|lessen the severity~lessen the severely~lessening the severe|城市湿地发挥着天然海绵的作用，能减轻突发洪水的严重程度。|定冠词 the 与介词 of 之间作动词 lessen 的宾语，必须使用名词 severity（严重程度），severe 是形容词。
2|数据介词|Over a twenty-year span,~forest cover expanded~from twelve per cent~at twenty-one per cent.|3|to twenty-one per cent.~by twenty-one per cent.~in twenty-one per cent.|二十年间，森林覆盖率从 12% 扩大到了 21%。|from ... to ... 为起止数值固定介词搭配，终点值 21% 前须用介词 to。
2|分词与定语|Hundreds of letters~wrote by dockworkers~during the nineteenth century~survive in the archive.|1|written by dockworkers~writing by dockworkers~were written by dockworkers|十九世纪码头工人撰写的数百封信件至今留存于该档案馆中。|主句谓语是 survive，修饰 letters 的后置被动定语须用过去分词 written，wrote 是一般过去时谓语形式。
2|冠词与限定|Few economists predicted~such sharp rebound~in regional tourism~after travel rules eased.|1|such a sharp rebound~so a sharp rebound~such sharp rebounds of|很少有经济学家预料到出行规定放宽后地区旅游业会出现如此急剧的反弹。|rebound 在此为单数可数名词，such 修饰带形容词的单数可数名词时结构为 such + a/an + adj. + n.（或用 so sharp a rebound）。
3|连词与从句|Not until the estuary~suffered a toxic bloom~municipal authorities began~monitoring agricultural runoff.|2|did municipal authorities begin~municipal authorities had begun~began municipal authorities to|直到河口湾暴发有毒水华，市政当局才开始监测农业径流。|Not until + 从句置于句首时，主句必须采用部分倒装结构（did + 主语 + 动词原形 begin）。
3|主谓一致|Neither falling ad sales~nor rising paper costs~explains why local~readership collapsed.|2|explain why local~is explaining why local~has explained why local|广告收入下滑与纸张成本上涨，都无法解释当地读者群为何骤减。|neither ... nor ... 遵循就近一致原则，靠近谓语的主语是复数名词 rising paper costs，谓语须用复数 explain。
3|比较与指代|The energy density~of liquid hydrogen~is far greater~than lithium-ion batteries.|3|than that of lithium-ion batteries.~than those of lithium-ion batteries.~as that of lithium-ion batteries.|液氢的能量密度远高于锂离子电池的能量密度。|严谨学术比较中，不可数单数核心词 density 不能直接与电池 batteries 相比，须补单数指示代词结构 that of。
3|分词与定语|Viewing from an~ecological perspective,~converting marshes into car~parks destroys carbon sinks.|0|Viewed from an~Having viewing from an~To viewing from an|从生态视角来看，将沼泽改建为停车场会破坏碳汇。|固定评注及视角分词惯用法（或以主句事件为逻辑主语被审视）应写为 Viewed from an ecological perspective，不能用主动 Viewing。
3|时态与时间|Had the embankment~been reinforced earlier,~floodwaters will not have~inundated the subway.|2|floodwaters would not have~floodwaters did not have~floodwaters would not had|假如堤坝早些得到加固，洪水原本就不会淹没地铁。|Had ... been reinforced 是与过去事实相反的虚拟倒装条件句，主句谓语必须用 would not have + 过去分词。
3|被动与语态|Scarcely any consensus~has been emerged~regarding how generative~tools should be graded.|1|has emerged~was emerged~have been emerging|关于生成式工具应当如何评分，目前几乎尚未达成任何共识。|emerge（出现、浮现）是不及物动词，没有被动语态，现在完成时直接用 has emerged。
3|词性与词形|A preoccupation with~quarterly profit margins~often breeds reluctant~to fund basic research.|2|often breeds reluctance~often breeds reluctantly~often breed a reluctant|过度执着于季度利润率，往往会滋生不愿资助基础研究的倾向。|及物动词 breeds 后需要名词作宾语，reluctance 是名词（不情愿），reluctant 是形容词。
3|定语与从句|The longitudinal survey~tracked forty cohorts,~the youngest of them~entered school in 2015.|2|the youngest of which~the youngest of whom~that the youngest of which|这项纵向调查追踪了四十个样本群组，其中最年轻的一组于 2015 年入学。|逗号后连接非限制性定语从句指代前文事物（cohorts，群组批次），须用关系代词 which（the youngest of which）。
3|数据介词|Rural house prices~increased only marginal~during the period,~rising by two per cent.|1|increased only marginally~increased only marginality~was increased marginally|在此期间，乡村房价仅微幅上涨，增幅为 2%。|修饰不及物动词 increased 必须使用副词 marginally（微幅地），不能用形容词 marginal。
3|连词与从句|Hardly the new ticketing~portal had gone live~when server latency~brought sales to a halt.|0|Hardly had the new ticketing~Hardly did new ticketing~No sooner had the new ticketing|新票务门户网站刚一上线，服务器延迟就令售票陷入停顿。|Hardly ... when ... 句型中，Hardly 置于句首时其所在主句必须将过去完成时助动词 had 提前构成部分倒装（No sooner 需配 than）。
3|可数与量化|Much of the machineries~installed in the textile~mill forty years ago~now requires replacement.|0|Much of the machinery~Many of the machineries~A large number of machinery|四十年前安装在这家纺织厂的大部分机械设备如今都需要更换。|machinery 是不可数总称名词，没有复数形式 machineries，与 Much of the 搭配并接单数谓语 requires。
3|主谓一致|The extent to which~automated vehicles reduce~urban gridlock depend~on shared ridership rates.|2|urban gridlock depends~urban gridlock are depending~urban gridlocks depending|自动驾驶汽车能在多大程度上缓解城市拥堵，取决于共享乘车率。|整句主语的核心词是单数抽象名词 The extent（to which 引导定语从句），主句谓语须用单数 depends。
3|冠词与限定|Only fraction of~discarded electronics~in developing cities~undergoes certified recycling.|0|Only a fraction of~Only the fractions of~Only few fraction of|在发展中城市，废弃电子产品只有很小一部分经过了认证回收处理。|fraction 是单数可数名词，“仅一小部分”必须加不定冠词写成 Only a fraction of。
3|定语与从句|Planners must safeguard~riparian corridors~which migratory birds~depend for winter forage.|2|on which migratory birds~where migratory birds~that migratory birds|规划者必须保护迁徙鸟类冬季觅食所依赖的滨水生态廊道。|定语从句谓语是固定搭配 depend on（depend on riparian corridors），关系代词 which 前不能漏掉介词 on（on which）。
3|被动与语态|Once excess brine~has extracted from~the desalination stream,~minerals are crystallised.|1|has been extracted from~has extracting from~was extract from|从海水淡化水流中提取出多余浓盐水后，矿物质便被结晶析出。|浓盐水 excess brine 是“被提取”的对象，once 从句的现在完成时被动语态必须写为 has been extracted。
3|比较与指代|Mortality from heatwaves~was markedly lower~in tree-lined avenues~than treeless industrial zones.|3|than in treeless industrial zones.~than those of industrial zones.~as in treeless industrial zones.|林荫大道沿线的热浪死亡率明显低于无树的工业区。|比较状语 in tree-lined avenues 带有介词 in，than 之后也须保留介词 in，避免误将死亡率与工业区本身相比较。
3|时态与时间|Were central banks~to raise interest rates~abruptly tomorrow, small~exporters will face insolvency.|3|exporters would face insolvency.~exporters had faced insolvency.~exporters will have faced insolvency.|倘若央行明天突然大幅加息，小型出口商将面临破产危机。|Were ... to raise 是对将来小概率假设的虚拟条件句，主句谓语须用过去将来式 would face 而非真实条件句的 will face。
3|词性与词形|Unchecked coastal dredging~poses an irrevocability~threat to seagrass beds~that shelter juvenile fish.|1|poses an irrevocable~poses an irrevocably~pose an irrevocable|不受限制的近海疏浚对庇护幼鱼的海草床构成了不可逆转的威胁。|冠词 an 与名词 threat 之间需要形容词 irrevocable（不可挽回的）作定语，irrevocability 是名词。
3|连词与从句|Albeit renewable capacity~expanded at record speed,~grid storage lagged behind~peak evening demand.|0|Although renewable capacity~Despite renewable capacity~Whereas renewable capacity despite|尽管可再生能源装机容量以创纪录速度扩张，电网储能仍落后于晚高峰需求。|在规范现代学术英语中，albeit 一般只接形容词、副词或短语，不引导带有限定动词（expanded）的完整主谓从句，此处应用 Although。
3|主谓一致|More than three quarters~of the timber harvested~in these highlands~are exported as pulp.|3|is exported as pulp.~were exporting as pulp.~have exported as pulp.|这片高地采伐的木材中，超过四分之三作为纸浆出口。|分数或百分数 + of + 名词作主语时，谓语单复数取决于 of 后的名词；timber 是不可数名词，谓语须用单数 is exported。
3|数据介词|Industrial water demand~levelled off at fifty~megalitres, whereas domestic~usage surged with thirty per cent.|3|usage surged by thirty per cent.~usage surged at thirty per cent.~usage surged of thirty per cent.|工业用水需求稳定在五千万升，而生活用水量则激增了 30%。|动词 surge（激增）后接具体增长百分比幅度时，必须使用介词 by（surged by 30%）。
3|分词与定语|Archival parish ledgers~dated back to~the seventeenth century~reveal regional grain yields.|1|dating back to~which was dated back to~having been dated back to|可追溯至十七世纪的教区档案账册揭示了当时的地区粮食产量。|短语动词 date back to（追溯到）是不及物主动用法，无被动形式，作后置定语时一律用现在分词 dating back to。
3|可数与量化|A disproportionate amount~of municipal subsidies~was channelled towards~stadiums with low attendance.|0|A disproportionate share~A disproportionate numbers~Disproportionate deal|不成比例的一大块市政补贴被投向了上座率低迷的体育场馆。|subsidies 是可数名词复数，严谨学术写作中修饰可数复数不宜用 amount of，应改为 share（或 proportion / number）of。
3|连词与从句|No sooner the embargo~on grain exports been lifted~than wholesale flour prices~stabilised across ports.|0|No sooner had the embargo~No sooner did the embargo~Hardly had the embargo|粮食出口禁令刚一解除，各港口的面粉批发价就趋于稳定。|No sooner ... than ... 结构中，No sooner 置于句首须将过去完成时助动词 had 提前构成部分倒装。
3|比较与指代|The acoustic insulation~of cross-laminated timber~rivals, if not exceeds,~conventional concrete slabs.|3|that of conventional concrete slabs.~those of conventional concrete slabs.~them in conventional concrete slabs.|交叉层压木材的隔音性能可与传统混凝土板相媲美，甚至犹有过之。|主语是单数抽象属性 The acoustic insulation，比较宾语不能直接写混凝土板本身，须用单数代词结构 that of 指代隔音性能。
3|词性与词形|Mandatory calorie labels~had a negligible~affect on takeaway~choices among busy commuters.|2|effect on takeaway~effective on takeaway~affecting on takeaway|强制性热量标签对繁忙通勤者的外卖选择几乎没有产生什么影响。|形容词 negligible 后需要单数名词作 had 的宾语，have an effect on 中 effect 是名词，affect 通常作动词。
3|定语与从句|Civic trust erodes~in media ecosystems~which algorithmic feeds~amplify partisan outrage.|1|in media ecosystems where~in media ecosystems that~at media ecosystems which|在算法信息流放大党派愤怒情绪的媒介生态中，公众信任会受到侵蚀。|定语从句 algorithmic feeds amplify partisan outrage 主谓宾完整，先行词 media ecosystems 作抽象地点状语，须用关系副词 where（或 in which）。
3|被动与语态|Should groundwater extraction~exceed natural recharge,~land subsidence will~inevitably be ensued.|3|inevitably ensue.~inevitably be ensuing.~inevitably ensued.|一旦地下水开采量超过自然补给量，地面沉降必将随之发生。|ensue（随之发生）是不及物动词，绝无被动语态 be ensued，will 后直接接动词原形 ensue。
3|主谓一致|Clustered around the~geothermal vent is~dozens of endemic~crustaceans unknown elsewhere.|1|geothermal vent are~geothermal vent was~geothermal vent has been|聚集在热液喷口周围的是数十种其他地方未曾发现的特有甲壳类动物。|分词短语 Clustered around ... 置于句首构成表语倒装，主语是复数 dozens of endemic crustaceans，系动词须用复数 are。
3|冠词与限定|Access to the green space~within walking distance~measurably lowers cortisol~among apartment residents.|0|Access to green space~Access to a green spaces~Accesses to an green space|步行范围内拥有绿地空间，能显著降低公寓居民的皮质醇水平。|green space 在此泛指“城市绿地空间”这一不可数抽象整体概念，前面不应加定冠词 the。
3|时态与时间|It is high time~metropolitan councils~invest seriously in~permeable street surfaces.|2|invested seriously in~have invested seriously in~will invest seriously in|大都市市政机构早该认真投资建设透水街道铺面了。|It is (high) time (that) ... 句型表示“早该做某事（却尚未充分做）”，从句谓语须使用一般过去时 invested（或 should invest）表虚拟语气。
3|数据介词|Accounting of nearly half~of total mining revenue,~lithium exports tripled~in annual value.|0|Accounting for nearly half~Accounted for nearly half~Accounting to nearly half|锂出口占矿业总营收的近一半，其年度出口额增长至三倍。|句首现在分词短语作伴随状语，“占（多大比例）”固定用 Accounting for，不用 Accounting of。
3|连词与从句|Only by decoupling~freight growth from~diesel consumption cities~can meet clean-air targets.|2|diesel consumption can cities~diesel consumption cities could~diesel consumption do cities|只有将货运增长与柴油消耗脱钩，城市才能实现清洁空气目标。|Only + 介词短语（by decoupling ...）置于句首时，主句必须部分倒装，将情态动词 can 移至主语 cities 之前（can cities meet）。
3|分词与定语|Left unaddressed, microplastics~which accumulating in estuaries~may enter food~webs consumed by humans.|1|accumulating in estuaries~which accumulates in estuaries~were accumulating in estuaries|若置之不理，在河口湾富集的微塑料可能会进入人类食用的食物网。|关系代词 which 不能直接接现在分词 accumulating（缺少助动词 are），直接用现在分词短语 accumulating in estuaries 作后置定语最简练规范。
3|可数与量化|Scarcely a decade~after the smelter closed,~a remarkable diversity~of lichens were colonising slag.|3|of lichens was colonising slag.~of lichen were colonised slag.~of lichens have colonising slag.|冶炼厂关闭仅不到十年，种类惊人的地衣便已开始在矿渣上定居繁衍。|主语中心词是单数名词 a remarkable diversity（of lichens 是介词短语），搭配过去时间语境，单数谓语应用 was colonising。
3|比较与指代|So pronounced was~the demographic shift~that pensioners soon~outnumbered young adults twice.|3|outnumbered young adults two to one.~outnumbered twice than young adults.~was outnumbering young adults twice.|人口结构转变如此显著，以至于退休人员数量很快达到了年轻人的两倍。|动词 outnumber（数量超过）表示两倍比例关系时不能直接加副词 twice，地道用法是 outnumber A two to one（或 by two to one）。
3|词性与词形|While strict censorship~may silence dissent~temporarily, it breeds~deep public cynical.|3|deep public cynicism.~deeply public cynical.~deep public cynically.|尽管严格的审查或许能暂时压制异议，却会滋生深层的公众犬儒主义与不信任。|及物动词 breeds 后接形容词 deep 和 public，末尾中心词必须是抽象名词 cynicism，不能用形容词 cynical。
3|定语与从句|The symposium drafted~ethical guidelines,~adherence to them~is mandatory for grant holders.|2|adherence to which~adherence of whom~which adherence to|研讨会起草了伦理准则，遵守这些准则是受资助者的强制义务。|逗号后无连词连接两个分句，指代前文 guidelines 须用“名词 + 介词 + 关系代词”结构 adherence to which。
3|被动与语态|All glass vials~must sterilise thoroughly~in pressurized steam~prior to vaccine filling.|1|must be sterilised thoroughly~must sterilising thoroughly~must been sterilised thoroughly|所有玻璃药瓶在灌装疫苗前都必须在高压蒸汽中彻底灭菌。|玻璃药瓶 vials 是“被灭菌”的对象，情态动词 must 后须用被动形式 be sterilised。
3|主谓一致|What distinguishes enduring~public squares from~windswept plazas are~human-scale tree shade.|2|windswept plazas is~windswept plazas were~windswept plazas have been|令经久不衰的公共广场区别于空旷漏风广场的，是宜人尺度的树荫。|What 引导主语从句且表语核心词是不可数单数名词 shade，主句系动词必须使用单数 is。
3|连词与从句|Much as digital~textbooks lower printing~costs, but prolonged~screen reading tires eyes.|2|costs, prolonged~costs; however prolonged~costs, yet prolonged|尽管电子教材降低了印刷成本，但长时间屏幕阅读容易使眼睛疲劳。|Much as 置于句首相当于 Although（意为“尽管”），引导让步状语从句，主句前绝对不能再加 but 或 yet。
3|时态与时间|By 2035, offshore~arrays are forecast~to have been replaced~all remaining coal plants.|2|to have replaced~to be replaced~having been replaced|预计到 2035 年，海上风电阵列将已取代所有剩余的燃煤电厂。|主语 offshore arrays（海上风电阵列）是主动“取代（replace）”燃煤电厂的一方，不定式完成时应用主动式 to have replaced，不能误用被动式。
3|数据介词|At the peak~of the boom,~exports stood at~triple of the 1990 figure.|3|triple the 1990 figure.~triple than the 1990 figure.~three times of the 1990 figure.|在繁荣期顶峰，出口额达到了 1990 年数值的三倍。|倍数词 double / triple / twice 后直接接 the + 名词（triple the 1990 figure），中间不能加介词 of。
3|可数与量化|Far fewer archival footage~survives from early~regional television broadcasts~than historians once assumed.|0|Far less archival footage~Far fewer archival footages~A few archival footage|早期地方电视广播留存下来的档案影像素材比历史学家曾以为的要少得多。|footage（影像素材）是不可数名词，不能用修饰可数复数的 fewer 修饰，也不加 -s，应改为 Far less archival footage。
3|词性与词形|Corporate sustainability pledges~without independent audits~remain largely symbol~in global supply chains.|2|remain largely symbolic~remain large symbolically~remains largely symbol|若缺乏独立审计，企业的可持续发展承诺在全球供应链中很大程度上只是象征性的。|系动词 remain 后需要形容词 symbolic 作表语，副词 largely 修饰该形容词；symbol 是名词。
3|分词与定语|Meltwater from glaciers~situating high above~the arid central plain~feeds the stone aqueduct.|1|situated high above~which situating high above~were situated high above|来自高居干旱中部平原之上的冰川融水注入这条石砌引水渠。|表示“位于某处”固定为 be situated，作后置定语修饰 glaciers 时须用过去分词 situated，不能用主动 situating。
3|被动与语态|In automated greenhouses,~fine nutrient mist~is regulars sprayed~onto suspended plant roots.|2|is regularly sprayed~is regular spraying~has regularly spray|在自动化温室中，细密营养雾气被定期喷洒在悬空的植物根系上。|修饰过去分词 sprayed 须用副词 regularly，构成一般现在时被动语态 is regularly sprayed。
3|比较与指代|Per-passenger emissions~on intercity coaches~are a fraction~those on domestic flights.|3|of those on domestic flights.~than those on domestic flights.~that on domestic flights.|城际大巴的人均排放量仅为国内航班人均排放量的一小部分。|a fraction of ... 是固定搭配（……的一小部分），后接复数代词 those 指代 emissions，不能漏掉介词 of。
3|冠词与限定|Rarely has such~comprehensive dataset on~urban noise pollution~been made publicly available.|1|a comprehensive dataset on~the comprehensive datasets on~an comprehensive dataset on|如此全面的城市噪音污染数据集得以向公众开放，实属罕见。|dataset 是单数可数名词，such 后接形容词修饰单数可数名词时须用 such a comprehensive dataset。
3|定语与从句|The white paper~outlines three scenarios,~under none of them~does carbon peak before 2030.|2|under none of which~under none of that~none of which under|白皮书概述了三种情景，在任何一种情景下碳排放都不会在 2030 年前达峰。|逗号后无并列连词，连接两个主谓分句（后句还带有否定倒装 does carbon peak）必须使用“介词 + 关系代词”结构 under none of which。
3|连词与从句|Little municipal planners realised~how rapidly dockland~tramways would revive~derelict brick warehouses.|0|Little did municipal planners realise~Little had municipal planners realised~Few did municipal planners realise|市政规划者当时几乎没意识到港区有轨电车会如此迅速地盘活废弃砖砌仓库。|否定副词 Little 置于句首修饰一般过去时实义动词时，主句须借助助动词 did 构成部分倒装（Little did ... realise）。
3|分词与定语|Equipping with acoustic~sensors along the hull,~the survey vessel mapped~deep ocean trenches.|0|Equipped with acoustic~Having equipping with acoustic~Being equip with acoustic|船体沿线配备声学传感器后，这艘科考船绘制了深海海沟地图。|固定搭配 be equipped with（配备有……）作句首状语修饰主语 vessel 时，必须使用过去分词 Equipped with。
3|时态与时间|The excavation confirmed~that timber piles~have been driven~centuries before stone bridges.|2|had been driven~were driving~has been driven|发掘工作证实，在石桥出现几个世纪之前，木桩就已被打入河床。|主句谓语 confirmed 为过去时，且后有 centuries before 标示“过去的过去”，从句须用过去完成时被动语态 had been driven。
3|数据介词|Over the entire~thirty-year horizon,~rail's modal share~hovered into nine per cent.|3|hovered around nine per cent.~hovered by nine per cent.~hovered with nine per cent.|在整个三十年跨度内，铁路的出行方式占比一直在 9% 上下徘徊。|动词 hover 表示数据在某一数值附近小幅波动徘徊时，搭配介词 around（或 near / at），不能用 into。
3|词性与词形|Unregulated algorithmic trading~can amplify market~volatile during periods~of macroeconomic uncertainty.|2|volatility during periods~volatiles during periods~volatileness during periods|在宏观经济不确定时期，缺乏监管的算法交易可能会放大市场波动性。|及物动词 amplify 后接名词 market 作定语，中心词必须是抽象名词 volatility（波动性），volatile 是形容词。
3|主谓一致|Accompanying the decline~in glacier mass~have been a measurable~shift in river seasonality.|1|has been a measurable~were a measurable~are being a measurable|伴随着冰川质量缩减而来的，是河流季节性规律的可测量转变。|分词短语 Accompanying ... 置于句首引起表语倒装，真正的主语是后面的单数名词短语 a measurable shift，助动词须用单数 has been。
3|被动与语态|Insofar as public~broadcasts rely on~licence fees, editorial~independence can safeguard.|3|independence can be safeguarded.~independence can safeguarding.~independence can been safeguarded.|只要公共广播依靠牌照费维持运营，编辑独立性就能得到保障。|编辑独立性 independence 是“被保障”的对象，情态动词 can 后必须使用被动语态 can be safeguarded。
3|比较与指代|Unlike conventional dams,~run-of-river turbines~generate power without~flooding upstream valleys.|0|Unlike those in conventional dams,~Dislike conventional dams,~Unlikely conventional dams,|与传统大坝中的涡轮机不同，径流式涡轮机无需淹没上游山谷即可发电。|主语是 run-of-river turbines（涡轮机），句首介词 Unlike 后的对比对象应同为涡轮机（those in conventional dams），避免将涡轮机与大坝整体错位对比。
3|冠词与限定|Seldom has a~single infrastructure project~provoked the such fierce~debate among hydrologists.|2|provoked such fierce~provoked a such fierce~provoked so fierce a debates|单一基础设施项目在水文学家中引发如此激烈的争论，实属罕见。|fierce debate 在此作泛指或不可数抽象讨论，such 修饰形容词 + 名词时前面绝对不能加定冠词 the（直接写 such fierce debate）。
3|可数与量化|A growing body~of empirical researches~links nocturnal light~pollution to disrupted pollination.|1|of empirical research~of an empirical research~of empirical researching|越来越多的实证研究将夜间光污染与授粉受扰联系起来。|research（科学研究）在学术英语中是不可数名词，通常不使用复数 researches，a growing body of research 搭配单数谓语 links。`);


window.TELE = (function buildTele4(rows) {
  return rows.trim().split('\n').map((line, i) => {
    const [lv, tag, voice, clue, tokStr, disStr, why] = line.trim().split('|');
    return {
      id: 't4x' + (i + 1),
      level: +lv,
      tag,
      voice,
      clue,
      tokens: tokStr.split('~'),
      distractors: disStr.split('~'),
      why
    };
  });
})(`1|空港调度|Flight briefing: the evening ferry now departs from Gate Fourteen at quarter past seven.|晚间渡轮现改由【 ___ 】于【 ___ 】出发。|Gate 14~7:15 p.m.|Gate 40~7:50 p.m.~6:45 p.m.|fourteen 尾音重读为 14（区别于 forty 40）；quarter past seven 即七点一刻（7:15）。
1|票务报价|A return rail ticket to the coastal harbour costs sixteen pounds fifty for full-time students.|全日制学生前往海港的往返火车票价为【 ___ 】，票种为【 ___ 】。|£16.50~return ticket|£60.15~£16.15~single ticket|sixteen 为 16，fifty 为 50 便士（£16.50）；return ticket 指往返票，区别于单程票 single ticket。
1|邮政编码|Please send the signed application form to our regional office at postcode MK4 8JT before Friday.|请于周五前将签妥的申请表寄至邮编为【 ___ 】的地区办公室，截止日为【 ___ 】前。|MK4 8JT~Friday|MK4 8GJ~NK4 8JT~Thursday|英式邮编中 J 读作 /dʒeɪ/、T 读作 /tiː/（勿与 G 混淆），M 与 N 注意鼻音部位区分。
1|班车改点|Notice to passengers: the shuttle bus will wait at Bay Eighteen, not Bay Eighty, at half past nine.|乘客请注意：接驳巴士将于【 ___ 】在【 ___ 】候客。|9:30~Bay 18|8:30~Bay 80~Bay 8|not Bay Eighty 排除了干扰项 80，正确停靠位是 Bay Eighteen（18）；half past nine 为九点半。
1|校园登记|New library cards can be collected from Room Three-oh-two on the ground floor every Wednesday morning.|新借书证可于每【 ___ 】上午在【 ___ 】的【 ___ 】领取。|Wednesday~ground floor~Room 302|Thursday~first floor~Room 320|three-oh-two 中 oh 代表数字 0，即 302 室（区别于 320 室）；ground floor 在英式英语中指一楼（底楼）。
1|行李寄存|Left luggage lockers near the north exit charge three pounds eighty for up to twelve hours.|北出口附近的行李寄存柜收费【 ___ 】，最长可存放【 ___ 】。|£3.80~12 hours|£3.18~£8.30~20 hours|three pounds eighty 为 £3.80（区别于 eighteen £3.18）；up to twelve hours 指最长 12 小时。
1|场馆方位|The botany greenhouse stands directly opposite the science block, right beside the small bicycle shed.|植物温室位于科学楼的【 ___ 】，紧挨着【 ___ 】。|opposite~bicycle shed|behind~sports hall~main gate|directly opposite 表示正对面，right beside 引出紧邻参照物 bicycle shed（自行车棚）。
1|日期更正|Our harbour clean-up was set for Tuesday the thirteenth, sorry, Thursday the fifteenth of May.|海港清洁活动最终定于五月【 ___ 】（星期【 ___ 】）举行。|15 May~Thursday|13 May~Tuesday~50 May|说话人用 sorry 自我更正，否定了先说的 Tuesday the thirteenth，最终日期为 5 月 15 日周四。
1|电话分机|If the cargo desk is busy, please dial extension double seven four nine to leave a message.|若货运服务台占线，请拨打分机号【 ___ 】进行【 ___ 】。|7749~leave a message|7449~7794~book a taxi|英式听力报号中 double seven 表示两个连续的 7，后接 four nine 即 7749。
1|课程押金|Participants on the pottery workshop pay a fifteen-pound deposit, which covers clay and firing tools.|陶艺工坊学员需缴纳【 ___ 】押金，费用包含黏土与【 ___ 】。|£15~firing tools|£50~aprons~textbooks|fifteen-pound 为 15 英镑（重音在后，区别于 fifty 50）；covers 后明确列出包含黏土和烧制工具。
1|渡轮航程|In calm weather the crossing to Lighthouse Island takes forty-five minutes on the fast catamaran.|风平浪静时，乘坐快速双体船前往灯塔岛的航程耗时【 ___ 】，船型为【 ___ 】。|45 minutes~fast catamaran|55 minutes~15 minutes~steam ferry|forty-five 为 45 分钟；on the fast catamaran 指明所乘交通工具为快速双体船。
1|开放时段|During winter months, the maritime museum opens at quarter to ten and closes at four thirty.|冬季期间，海事博物馆于【 ___ 】开馆，并于【 ___ 】闭馆。|9:45 a.m.~4:30 p.m.|10:15 a.m.~10:45 a.m.~4:13 p.m.|quarter to ten 意为“差一刻十点”，即 9:45（切勿误听为 quarter past ten 10:15）。
1|快递规格|Standard airmail parcels must weigh under seventeen kilograms and measure no more than ninety centimetres.|标准航空邮包重量须低于【 ___ 】，尺寸不得超过【 ___ 】。|17 kg~90 cm|70 kg~19 cm~7 kg|seventeen 为 17 千克（区别于 seventy 70）；ninety 为 90 厘米（区别于 nineteen 19）。
1|宿舍报修|Please report any faulty heaters to the warden at Flat Sixteen B on Maple Avenue.|请将故障取暖器向位于【 ___ 】的【 ___ 】管理员报修。|Maple Avenue~Flat 16B|Marble Avenue~Flat 60B~Flat 16D|Maple（枫树）注意与 Marble 区分；Sixteen B 为 16B 室，字母 B /biː/ 与 D /diː/ 注意清浊辅音。
1|讲座签到|Guest passes for tonight's astronomy talk are waiting at the south entrance from twenty to seven.|今晚天文学讲座的嘉宾证自【 ___ 】起在【 ___ 】处待领。|6:40 p.m.~south entrance|7:20 p.m.~north entrance~east entrance|twenty to seven 指差二十分钟七点，即 6:40（twenty past seven 才是 7:20）。
1|餐食预订|Roughly thirty delegates requested vegetarian lunches today, while thirteen asked for gluten-free meal boxes.|今日大约【 ___ 】名代表要求素食午餐，另有【 ___ 】人要求无麸质餐盒。|30 delegates~13 people|13 delegates~30 people~33 people|thirty（30，首音节重读）对应素食代表，thirteen（13，尾音节重读）对应无麸质餐盒。
1|租车费用|Hiring an electric bike costs twelve pounds a day, including a helmet and a waterproof map.|租用电动自行车每天收费【 ___ 】，费用已包含【 ___ 】与【 ___ 】。|£12 a day~helmet~waterproof map|£20 a day~spare battery~cycle lock|twelve 为 12 英镑（区别于 twenty 20）；including 引出两件随附物品：头盔和防水地图。
1|航班变更|Due to dense fog, Flight CA409 to Edinburgh has been delayed until ten past eleven.|因大雾天气，飞往爱丁堡的【 ___ 】航班延误至【 ___ 】起飞。|CA409~11:10|CA490~10:11~10:50|four-oh-nine 即 409（区别于 490）；ten past eleven 是十一点过十分（11:10），不是 10:11。
1|会员折扣|Annual swimming passes normally cost eighty pounds, but local residents receive a twenty per cent discount.|年度游泳卡原价【 ___ 】，但本地居民可享受【 ___ 】折扣。|£80~20% off|£18~12% off~25% off|eighty 为 80 英镑（区别于 eighteen 18）；twenty per cent discount 即八折（20% off）。
1|集合地点|Field-trip coaches leave from behind the sports pavilion, opposite the old clock tower, at eight sharp.|实地考察大巴将于【 ___ 】从老钟楼对面的【 ___ 】后方准时发车。|8:00~sports pavilion|8:30~student union~clock tower|eight sharp 意为八点整（8:00）；leave from behind the sports pavilion 指明上车点在体育馆后方。
1|地址拼写|Our new repair workshop is on Bridlington Street; that is B-R-I-D-L-I-N-G-T-O-N, near the canal.|我们的新维修工坊位于运河附近的【 ___ 】街，门前紧邻【 ___ 】。|Bridlington~the canal|Burlington~Bridgwater~the railway|雅思听力拼写题常逐字母核对地名 Bridlington，注意 d 与 l 相连，不拼作 Burlington。
1|图书续借|Journals may be borrowed for up to fourteen days, though reference atlases cannot leave the reading room.|期刊最长可借阅【 ___ 】，但参考地图集不得带出【 ___ 】。|14 days~reading room|40 days~basement stack~computer lab|fourteen days 为两周 14 天（区别于 forty 40 天）；cannot leave the reading room 限定仅限阅览室使用。
1|温室湿度|Keep the seedling cabin at nineteen degrees during daylight and reduce humidity to sixty-five per cent.|日间请将育苗舱温度保持在【 ___ 】，并将湿度调低至【 ___ 】。|19°C~65%|90°C~56%~75%|nineteen degrees 为 19 摄氏度（90 度不合育苗常理且读音为 ninety）；sixty-five 为 65%。
1|集市摊位|Organic honey is sold at Stall Twenty-seven in the covered market every Saturday morning.|【 ___ 】每逢【 ___ 】上午在室内集市的【 ___ 】摊位出售。|Organic honey~Saturday~Stall 27|Fresh cheese~Sunday~Stall 72|首槽对应商品有机蜂蜜（Organic honey），时间每周六（Saturday），摊位号 27（区别于 72）。
1|体检预约|Please arrive fifteen minutes before your dental check at ten twenty to complete the health form.|请于【 ___ 】的牙科检查前提前【 ___ 】到场填写健康表。|10:20~15 minutes|10:12~50 minutes~20 minutes|ten twenty 即 10:20；arrive fifteen minutes before 表示提前 15 分钟到场。
1|货运泊位|Timber barges should moor at Pier Seven, whereas passenger launches use Pier Seventeen further east.|木材驳船应停靠在【 ___ 】，而客运汽艇则使用更靠东的【 ___ 】。|Pier 7~Pier 17|Pier 71~Pier 70~Pier 77|whereas 对比两类船只泊位：木材驳船用 Pier 7，客艇用东侧的 Pier 17（勿误听为 Pier 70 或 71）。
1|展览导览|Free audio guides are available in six languages at the cloakroom beside the courtyard fountain.|庭院喷泉旁的【 ___ 】免费提供含【 ___ 】种语言的语音导览机。|cloakroom~6 languages|bookshop~16 languages~7 languages|six languages 为 6 种语言；at the cloakroom 指明领取处为衣帽寄存处。
1|缴费截止|Tuition instalments for the autumn term fall due on the twenty-third of September without exception.|秋季学期的学费分期款一律于【 ___ 】到期，面向【 ___ 】学期。|23 September~autumn term|21 September~30 September~spring term|twenty-third 为 23 日（序数词尾音 -third，区别于 twenty-first 21 日）。
1|路线长度|The coastal cycle trail stretches for eighteen point five kilometres along a flat gravel embankment.|滨海自行车道沿平坦砾石堤岸延伸，全长【 ___ 】，路面材质为【 ___ 】。|18.5 km~gravel|80.5 km~18.9 km~asphalt|eighteen point five 为 18.5 公里（区别于 eighty 80.5）；flat gravel embankment 点明砾石路面。
1|实验室安全|Visitors entering Lab Four must wear protective goggles and leave mobile phones in steel lockers.|进入四号实验室的访客必须佩戴【 ___ 】，并将手机存放在【 ___ 】内。|protective goggles~steel lockers|ear defenders~wooden trays~coat pockets|wear protective goggles 指佩戴护目镜；leave phones in steel lockers 指存入钢制储物柜。
1|夜班补贴|Warehouse packers working after midnight earn an extra four pounds forty per hour on weekdays.|午夜后工作的仓库打包工在【 ___ 】每小时可多挣【 ___ 】补贴。|weekdays~£4.40|weekends~£4.14~£14.40|four pounds forty 为 £4.40（区别于 fourteen £4.14）；on weekdays 指工作日而非周末。
1|船票退改|Cancellations made at least forty-eight hours before sailing qualify for a full cash refund.|至少在开航前【 ___ 】取消预订，方可获得【 ___ 】。|48 hours~full cash refund|24 hours~half refund~travel voucher|forty-eight hours 为 48 小时；qualify for a full cash refund 指符合全额现金退款条件。
1|广播频道|Tune your emergency receiver to ninety-eight point four megahertz for hourly marine gale warnings.|请将应急接收机调至【 ___ 】兆赫，收听每小时一次的【 ___ 】。|98.4 MHz~marine gale warnings|89.4 MHz~98.8 MHz~traffic bulletins|ninety-eight point four 为 98.4（勿把十位个位颠倒为 89.4）；gale warnings 为海上大风警报。
1|社区课程|Beginner carpentry runs on Monday evenings, no, wait, Tuesday evenings, because the workshop needs ventilation repairs.|初级木工课最终定在【 ___ 】晚上开课，原因是工坊需维修【 ___ 】。|Tuesday~ventilation|Monday~lighting~flooring|说话人用 no, wait 自我修正，将时间由周一改为周二晚；needs ventilation repairs 指通风系统维修。
1|邮编与门牌|Deliver the chilled vaccine boxes to Clinic Fifty-six at postcode CB3 9DP before noon.|请于【 ___ 】前将冷藏疫苗箱送至邮编为【 ___ 】的【 ___ 】号诊所。|noon~CB3 9DP~Clinic 56|midnight~CB3 9BP~Clinic 65|before noon 指正午十二点前；英式邮编中 D /diː/ 与 B /biː/ 易混；Fifty-six 为 56 号诊所。
1|停车收费|Short-stay bays outside the station are free for twenty minutes, then cost two pounds ten per hour.|车站外的短时车位前【 ___ 】免费，此后每小时收费【 ___ 】。|20 minutes~£2.10|12 minutes~£2.20~£10.20|free for twenty minutes 指前 20 分钟免费；two pounds ten 即 2 英镑 10 便士（£2.10）。
1|志愿者招募|We hoped forty residents would join the river survey, and in the end fifty-two turned up.|我们原本希望 40 名居民参加河流调查，最终实际到场【 ___ 】人，调查对象为【 ___ 】。|52 residents~river survey|40 residents~42 residents~bird count|forty 是原先预期人数（干扰项），in the end fifty-two turned up 给出实际到场人数 52 人。
1|观景台限流|For structural safety, no more than thirty-five visitors may stand on the glass walkway simultaneously.|出于结构安全考虑，同时站在【 ___ 】上的游客不得超过【 ___ 】人。|glass walkway~35 visitors|stone tower~53 visitors~15 visitors|no more than thirty-five 为上限 35 人；glass walkway 指玻璃栈道。
1|洗衣房规定|Coin machines in the basement laundry accept fifty-pence pieces and close promptly at quarter to eleven.|地下洗衣房的投币机接收【 ___ 】硬币，并于【 ___ 】准时关闭。|50p coins~10:45 p.m.|15p coins~11:15 p.m.~11:45 p.m.|fifty-pence pieces 为 50 便士硬币（区别于 fifteen 15p）；quarter to eleven 为差一刻十一点（10:45）。
1|饮水点位置|Refillable water stations have been installed beside Gate Thirteen and outside the main arrival lounge.|可续水饮水点已安装在【 ___ 】旁边以及主【 ___ 】外侧。|Gate 13~arrival lounge|Gate 30~departure hall~baggage claim|Gate Thirteen 为 13 号登机口（区别于 thirty 30）；arrival lounge 指到达大厅休息区。
2|调研方法|Instead of posting paper questionnaires, our team conducted forty-five telephone interviews with rural general practitioners.|研究团队没有寄送纸质问卷，而是对乡村全科医生开展了【 ___ 】次【 ___ 】。|45~telephone interviews|54~paper questionnaires~focus groups|Instead of 排除了纸质问卷（干扰项），实际采用的方法是 45 次电话访谈（telephone interviews）。
2|场馆迁址|The career fair originally booked for the Great Hall has been moved to the riverside annex.|原定在大礼堂举办的招聘会现已改至【 ___ 】举行，活动主题为【 ___ 】。|riverside annex~career fair|Great Hall~science fair~main gymnasium|originally booked for the Great Hall 是原计划干扰项，has been moved to 引出最终场地河畔附楼。
2|周期频率|Water samples from the upper estuary are tested fortnightly, whereas heavy metals are checked quarterly.|河口湾上游水样【 ___ 】检测一次，而重金属指标则【 ___ 】核查一次。|fortnightly~quarterly|weekly~monthly~annually|英式高频时间词 fortnightly 意为“每两周一次”，quarterly 意为“每季度一次”。
2|论文修改|Your draft literature review relies too heavily on secondary summaries rather than peer-reviewed primary sources.|你的文献综述初稿过度依赖二手摘要，而缺乏经同行评审的【 ___ 】，当前稿件阶段为【 ___ 】。|primary sources~draft review|secondary summaries~final thesis~media clippings|rather than 引出导师真正要求补充的核心材料：peer-reviewed primary sources（同行评审一手文献）。
2|费用构成|The field-course fee of two hundred and sixty pounds covers rail travel and hostel accommodation, excluding evening meals.|【 ___ 】的实地课程费包含【 ___ 】与旅舍住宿，但不包含【 ___ 】。|£260~rail travel~evening meals|£216~coach hire~breakfast|two hundred and sixty 为 £260（区别于 £216）；covers 包含铁路出行，excluding 排除晚餐。
2|图表转折|Following a sharp decline in spring, freight tonnage stabilised at roughly eighty thousand tonnes throughout autumn.|春季出现【 ___ 】之后，货运吨位在整个秋季稳定在约【 ___ 】吨。|a sharp decline~80,000|a slight dip~18,000~800,000|a sharp decline（急剧下降）是雅思听力趋势标志词；eighty thousand 为八万（80,000）。
2|建筑改造|Architects retained the brick warehouse facade, while converting the dark interior into a bright public reading hall.|建筑师保留了仓库的【 ___ 】，同时将昏暗内部改造成了明亮的【 ___ 】。|brick facade~reading hall|timber roof~concert venue~indoor market|retained 对应保留下来的砖砌外立面（brick facade），converting ... into 引出新用途公共阅览大厅。
2|实验分组|Volunteers in the control group kept their normal diet, whereas the trial cohort reduced salt intake by half.|【 ___ 】中的志愿者维持日常饮食，而试验组则将【 ___ 】减少了一半。|control group~salt intake|pilot group~sugar intake~daily calories|control group 为科学实验中的“对照组”；reduced salt intake by half 指盐摄入量减半。
2|预约变更|Dr Patel can supervise your dissertation tutorial at twenty-five past three on Thursday, not Wednesday afternoon.|帕特尔博士可在【 ___ 】的【 ___ 】指导你的学位论文辅导课。|Thursday~3:25 p.m.|Wednesday~3:35 p.m.~2:35 p.m.|not Wednesday 排除周三；twenty-five past three 为三点二十五分（3:25，区别于 twenty-five to four 3:35）。
2|押金退还|Audio recorders must be returned to the media desk by four fifteen, otherwise a twelve-pound late fine applies.|录音设备须于【 ___ 】前归还媒体服务台，否则将收取【 ___ 】逾期罚款。|4:15 p.m.~£12 fine|4:50 p.m.~£20 fine~£15 fine|four fifteen 即 4:15（区别于 four fifty 4:50）；twelve-pound late fine 为 12 英镑逾期罚金。
2|生态廊道|Planting native hedgerows between arable fields creates sheltered wildlife corridors for nocturnal insects and nesting songbirds.|在耕地之间种植本土树篱，能为夜行昆虫与筑巢鸣禽创造受庇护的【 ___ 】，植被类型为【 ___ 】。|wildlife corridors~native hedgerows|open pastures~imported pines~wetland ponds|native hedgerows 为本土树篱，wildlife corridors（野生动物通道）是雅思听力生态高频词组。
2|能源补贴|Households installing roof insulation qualify for a municipal grant covering up to two thirds of labour costs.|安装【 ___ 】的家庭有资格申请市政补助，最高可覆盖人工成本的【 ___ 】。|roof insulation~two thirds|solar batteries~three quarters~one third|roof insulation 指屋顶保温层；up to two thirds 即最高达三分之二（约 66.7%）。
2|地图方位|Walk past the circular pond, cross the stone footbridge, and the herbarium sits on your left beside the orchard.|走过【 ___ 】并穿过【 ___ 】，植物标本馆就在你的左侧，紧邻【 ___ 】。|circular pond~stone footbridge~the orchard|square lawn~wooden gate~the car park|按行进顺序依次经过圆形池塘（circular pond）、石制人行桥（stone footbridge），终点紧邻果园（the orchard）。
2|样本偏差|Because the commuter poll was conducted only at mainline rail stations, bus passengers were severely underrepresented.|由于通勤调查仅在【 ___ 】开展，导致【 ___ 】在样本中的代表性严重不足。|mainline rail stations~bus passengers|suburban tram stops~cyclists~pedestrians|因果逻辑题：调查仅在干线火车站进行，直接导致公交乘客（bus passengers）代表性不足。
2|馆藏保护|Fragile parchment manuscripts are stored in oxygen-free cabinets where relative humidity never exceeds forty-two per cent.|脆弱的羊皮纸手稿存放在【 ___ 】柜中，柜内相对湿度绝不超过【 ___ 】。|oxygen-free~42%|dust-proof~24%~52%|oxygen-free cabinets 指无氧储藏柜；forty-two per cent 为 42%（勿颠倒为 24%）。
2|实习要求|Second-year engineering students complete a six-week industrial placement before choosing their final-year specialisation module.|工程系二年级学生在选定毕业学年专业模块前，需完成为期【 ___ 】的【 ___ 】。|6 weeks~industrial placement|16 weeks~overseas exchange~lab exam|six-week（6 周，区别于 sixteen 16 周）；industrial placement 指企业工业实习。
2|交通分流|Banning delivery vans from the pedestrian precinct after ten a.m. cut midday noise levels by almost a quarter.|上午十点后禁止配送货车驶入【 ___ 】，使正午噪音水平降低了近【 ___ 】。|pedestrian precinct~a quarter|ring road~a third~half|pedestrian precinct 指步行商业专区；almost a quarter 表示将近四分之一（25%）。
2|学术诚信|Every direct quotation in your essay must include a page number, as well as a full bibliography entry.|论文中的每一处直接引语都必须注明【 ___ 】，并附上完整的【 ___ 】条目。|page number~bibliography|word count~appendix~footnote|direct quotation 需标注具体页码（page number）并在参考文献目录（bibliography）列出完整信息。
2|气候观测|Core samples drilled from mountain glaciers reveal a marked surge in atmospheric soot after eighteen seventy.|从山地冰川钻取的岩芯样本揭示，【 ___ 】年之后大气烟尘出现了【 ___ 】。|1870~a marked surge|1817~1970~a gradual dip|eighteen seventy 代表年份 1870 年（区别于 eighteen seventeen 1817）；a marked surge 指显著激增。
2|志愿排班|Morning marshals report to the west marquee at quarter to seven, while afternoon crews take over at twelve thirty.|早班引导员于【 ___ 】到西侧大帐篷报到，午班人员则于【 ___ 】接班。|6:45 a.m.~12:30 p.m.|7:15 a.m.~12:13 p.m.~1:30 p.m.|quarter to seven 为 6:45（差一刻七点），twelve thirty 为 12:30（注意与 twelve thirteen 12:13 区分）。
2|制造工序|Once crushed ore leaves the rotary kiln, cold water jets cool the pellets prior to magnetic separation.|碎矿石离开回转窑后，冷水喷流会先冷却颗粒，随后再进入【 ___ 】工序，前一步设备为【 ___ 】。|magnetic separation~rotary kiln|chemical washing~storage silo~filter press|prior to magnetic separation 指在磁选工序之前冷却；leaves the rotary kiln 指明前序设备为回转窑。
2|票价分层|Peak commuter passes apply before nine thirty, whereas off-peak cards offer unlimited tram travel for four pounds ninety.|早高峰通勤卡适用于【 ___ 】之前，而非高峰卡仅需【 ___ 】即可无限次乘坐有轨电车。|9:30 a.m.~£4.90|9:13 a.m.~£4.19~£9.40|nine thirty 为 9:30；four pounds ninety 为 £4.90（注意与 nineteen £4.19 区分）。
2|讲座结构|Today's seminar examines three urban cooling strategies, starting with street canyons before turning to green roofs and permeable paving.|今日研讨课探讨三种城市降温策略：先讲【 ___ 】，随后依次转向【 ___ 】与【 ___ 】。|street canyons~green roofs~permeable paving|wind tunnels~white walls~solar blinds|starting with 引出第一项街道峡谷，before turning to 依次引出后两项绿色屋顶与透水铺装。
2|退课规定|Students may switch optional modules without penalty during the first fortnight, provided their academic tutor signs the form.|学生在开课头【 ___ 】内可免罚更换选修模块，前提是【 ___ 】在表格上签字。|first fortnight~academic tutor|first month~department dean~admissions clerk|fortnight 指两周（十四天）；provided 引出必要条件：学术导师（academic tutor）签字。
2|海运保险|Standard freight insurance covers storm damage up to fifteen thousand pounds, but excludes delays caused by port strikes.|标准货运险承保最高达【 ___ 】的【 ___ 】，但排除因【 ___ 】导致的延误。|£15,000~storm damage~port strikes|£50,000~fire loss~customs checks|fifteen thousand 为 £15,000（区别于 £50,000），承保风暴损失（storm damage），排除港口罢工（port strikes）。
2|调查结论|Contrary to popular belief, working from home three days a week raised output rather than harming team cohesion.|与普遍看法相反，每周居家办公三天不仅没有损害【 ___ 】，反而提高了【 ___ 】。|team cohesion~output|staff morale~commute times~office rent|rather than harming team cohesion（而非损害团队凝聚力）与 raised output（提高产出）构成转折对照。
2|考古地层|Beneath the nineteenth-century cobbles, excavators uncovered a Roman drainage ditch dating back nearly eighteen hundred years.|在十九世纪鹅卵石路面之下，发掘人员发现了可追溯至近【 ___ 】年前的古罗马【 ___ 】。|1,800~drainage ditch|800~granary wall~pottery kiln|eighteen hundred years 即 1,800 年；Roman drainage ditch 指古罗马排水沟渠。
2|图书馆改造|Quiet study carrels have moved to the third floor so the ground level can host collaborative group discussions.|安静自习隔间已迁至【 ___ 】，以便腾出一楼空间供学生开展【 ___ 】。|third floor~group discussions|second floor~silent exams~book sales|moved to the third floor 指迁往三楼；host collaborative group discussions 指举办小组合作讨论。
2|医学随访|Patients receiving the new nasal spray reported fewer seasonal allergies, with only mild dryness as a side effect.|使用新型鼻喷雾剂的患者报告【 ___ 】减少，仅出现轻微干燥这一【 ___ 】。|seasonal allergies~side effect|chronic headaches~dosage error~immune fever|fewer seasonal allergies 指季节性过敏减少；as a side effect 指作为副作用。
2|城市湿地|Restoring reed beds along the canal reduced phosphorus runoff by thirty-eight per cent within just eighteen months.|修复运河沿线的芦苇床，在短短【 ___ 】内使磷径流污染减少了【 ___ 】。|18 months~38%|80 months~83%~28%|eighteen months 为 18 个月；thirty-eight per cent 为 38%。
2|讲座变更|Professor Lin's lecture on media censorship will still run on Friday, though in Theatre C instead of Theatre B.|林教授关于【 ___ 】的讲座仍于【 ___ 】举行，但地点改至【 ___ 】。|media censorship~Friday~Theatre C|press ownership~Thursday~Theatre B|三个关键信息依次为讲座主题媒介审查、时间周五、新场地 Theatre C（排除原场地 Theatre B）。
2|农艺试验|Intercropping maize with legumes enriched soil nitrogen naturally, allowing farmers to cut synthetic fertiliser use by forty per cent.|将玉米与豆科作物间作能自然增加【 ___ 】，使农户得以将合成化肥用量削减【 ___ 】。|soil nitrogen~40%|crop moisture~14%~4%|enriched soil nitrogen 指富集土壤氮素；forty per cent 为 40%（区别于 fourteen 14%）。
2|社区能源|Seventy-five households joined the solar cooperative last spring, generating enough surplus power to light the village clinic.|去年春天有【 ___ 】户家庭加入太阳能合作社，所产富余电力足以照亮【 ___ 】。|75 households~village clinic|57 households~primary school~parish hall|seventy-five 为 75 户；surplus power 用于照亮乡村诊所（village clinic）。
2|课程评分|Assessment for the urban design studio splits into sixty per cent portfolio work and forty per cent oral presentation.|城市设计工坊的考核由【 ___ 】的作品集与 40% 的【 ___ 】两部分组成。|60%~oral presentation|16%~written exam~group report|sixty per cent（60%）对应作品集（portfolio），40% 对应口头展示（oral presentation）。
2|船闸维护|Navigation through Lock Fourteen closes from midnight until six a.m. tomorrow while engineers replace a hydraulic valve.|明日午夜至清晨六点【 ___ 】暂停通航，以便工程师更换【 ___ 】。|Lock 14~hydraulic valve|Lock 40~timber gate~signal lamp|Lock Fourteen 为 14 号船闸（区别于 forty 40）；replace a hydraulic valve 指更换液压阀。
2|饮食调研|Among shift workers surveyed, late-night caffeine intake showed a clear correlation with fragmented sleep rather than daytime alertness.|在受访轮班工人中，深夜摄入咖啡因与【 ___ 】呈现出明显的【 ___ 】，而非提升日间警觉度。|fragmented sleep~clear correlation|rapid recovery~causal proof~longer dreams|showed a clear correlation with fragmented sleep 指与睡眠碎片化存在显著相关性。
2|冷链运输|Chilled seafood containers must stay below minus eighteen degrees throughout rail transit to prevent bacterial spoilage.|冷冻海鲜集装箱在铁路运输全程须保持在【 ___ 】以下，以防止【 ___ 】。|−18°C~bacterial spoilage|−8°C~−80°C~ice melting|minus eighteen degrees 即零下 18 摄氏度（−18°C）；prevent bacterial spoilage 指防止细菌腐败。
2|展览门票|Entry to the permanent sculpture collection remains free, whereas the special tapestry exhibition costs eleven pounds fifty.|常设雕塑馆维持【 ___ 】入场，而特别挂毯展票价则为【 ___ 】。|free~£11.50|£5.50~£11.15~£15.11|permanent collection 免费（free），special exhibition 收费 11 英镑 50 便士（£11.50）。
2|学术研讨|Before submitting your ethical approval form, ensure all interview participants receive a plain-language consent sheet to sign.|提交伦理审批表前，请确保所有受访者都收到一份通俗易懂的【 ___ 】予以签署，当前文件为【 ___ 】。|consent sheet~ethical approval|payment slip~budget claim~reading list|consent sheet 指知情同意书；ethical approval form 指科研伦理审批表。
2|水源保护|Installing smart meters across nineteen apartment blocks cut daily water leakage from ninety litres per flat to sixteen.|在【 ___ 】栋公寓楼安装智能水表后，每户每日漏水量由【 ___ 】降至【 ___ 】。|19 blocks~90 litres~16 litres|90 blocks~19 litres~60 litres|nineteen blocks（19 栋）、起点 ninety litres（90 升）、终点 sixteen（16 升），集中锤炼 -teen 与 -ty 听辨。
3|统计显著性|In our longitudinal study of six hundred commuters, reduced noise exposure yielded a statistically significant drop in blood pressure.|在这项针对 600 名通勤者的【 ___ 】中，降低噪音暴露带来了具有【 ___ 】的血压下降。|longitudinal study~statistically significant|cross-sectional poll~marginally relevant~purely anecdotal|longitudinal study（纵向追踪研究）与 statistically significant（统计学显著的）均为雅思 Part 4 核心学术搭配。
3|政策评估|Subsidising biofuel crops seemed attractive initially, yet rising food prices proved an unintended consequence across grain-importing nations.|补贴生物燃料作物起初看似诱人，但粮价上涨却成了粮食进口国面临的一项【 ___ 】，政策手段为补贴【 ___ 】。|unintended consequence~biofuel crops|inevitable triumph~wind turbines~import tariffs|unintended consequence（意想不到的后果）是雅思听力讲座分析政策副作用的经典路标词。
3|实验方法|To eliminate observer bias, the clinical trial employed a double-blind protocol with a three per cent margin of error.|为消除【 ___ 】，该临床试验采用了【 ___ 】方案，其【 ___ 】为 3%。|observer bias~double-blind~margin of error|selection bias~single-sample~drop-out rate|依次对应三个核心实验方法术语：观察者偏差（observer bias）、双盲（double-blind）与误差幅度（margin of error）。
3|逻辑关系|Economic expansion and carbon reduction are no longer mutually exclusive, provided grid storage scales alongside offshore wind capacity.|只要【 ___ 】与海上风电装机同步扩展，经济增长与碳减排便不再是【 ___ 】。|grid storage~mutually exclusive|coal mining~closely aligned~identical goals|mutually exclusive（相互排斥的、不可兼得的）与 provided 引导的条件共同构成学术讲座核心论断。
3|生态固碳|Coastal salt marshes outperform mature woodland in carbon sequestration, trapping organic sediment up to four times faster per hectare.|滨海盐沼在【 ___ 】方面优于成熟林地，每公顷捕获有机沉积物的速度最高快达【 ___ 】。|carbon sequestration~four times|soil erosion~forty times~fourteen times|carbon sequestration 指碳封存/固碳；up to four times faster 指快达四倍。
3|收益递减|Beyond seventy hours of revision, test scores plateaued sharply, illustrating the law of diminishing returns in rote cramming.|复习超过【 ___ 】小时后，测试分数急剧进入平台期，印证了机械突击中的【 ___ 】规律。|70 hours~diminishing returns|17 hours~exponential growth~constant yield|seventy hours 为 70 小时；diminishing returns（收益递减规律）解释为何继续堆时间分数不再上升。
3|城市微气候|Replacing dark asphalt with high-albedo paving lowered nocturnal street temperatures by two point four degrees during August heatwaves.|用高反照率铺装取代深色沥青，在八月热浪期间使夜间街道温度降低了【 ___ 】，被替换材料为【 ___ 】。|2.4°C~dark asphalt|4.2°C~2.14°C~granite slabs|two point four degrees 为 2.4°C；replacing A with B 中被取代的旧材料 A 是 dark asphalt（深色沥青）。
3|人口转型|Census projections point to a pronounced demographic shift, with citizens aged over sixty-five reaching twenty-eight per cent by 2045.|人口普查预测指向一场显著的【 ___ 】：到【 ___ 】年，65 岁以上公民占比将达到【 ___ 】。|demographic shift~2045~28%|migration wave~2035~82%|3 个有序槽位：demographic shift（人口结构转型）、2045 年（by 2045）、28%（twenty-eight per cent）。
3|文献考证|Historians treat the harbour ledger as a reliable primary source, even though three winter pages sustained minor water damage.|尽管有三页冬季记录受了轻微水渍损坏，历史学家仍将该海港账册视为可靠的【 ___ 】，受损规模为【 ___ 】。|primary source~3 winter pages|secondary critique~13 pages~30 pages|reliable primary source 指可靠的一手史料；three winter pages 指三页冬季账目。
3|水文预警|Once groundwater extraction surpasses natural aquifer recharge, irreversible land subsidence threatens low-lying coastal railways and sewer mains.|一旦地下水开采量超过天然【 ___ 】，不可逆的【 ___ 】便会威胁低洼沿海铁路与排污干管。|aquifer recharge~land subsidence|surface runoff~tidal surge~glacier melt|aquifer recharge 指含水层补给，land subsidence 指地面沉降，构成完整水文因果链。
3|同行评审|All submissions to the symposium undergo blind peer review, with an acceptance rate hovering around eighteen per cent.|提交至该研讨会的全部稿件均须经过【 ___ 】，录用率徘徊在【 ___ 】左右。|blind peer review~18%|open public vote~80%~8%|blind peer review（双盲/匿名同行评审）与 hovering around eighteen per cent（约 18%，区别于 80%）。
3|交通替代|Until hydrogen freight locomotives become commercially viable, electrified rail corridors remain the only scalable alternative to diesel haulage.|在氢能货运机车具备【 ___ 】之前，电气化铁路走廊仍是柴油货运唯一【 ___ 】替代方案。|commercial viability~scalable|aesthetic appeal~temporary~manual|become commercially viable（具备商业可行性）与 scalable alternative（可扩展的替代方案）为高频工程学术表达。
3|海洋酸化|Rising dissolved carbon dioxide lowers seawater pH, hindering shell calcification among oyster larvae by roughly thirty-four per cent.|溶解二氧化碳增加会降低海水酸碱度，使牡蛎幼体的【 ___ 】受阻约【 ___ 】。|shell calcification~34%|gill respiration~43%~14%|shell calcification 指贝壳钙化过程；thirty-four per cent 为 34%（勿颠倒为 43%）。
3|媒介素养|Algorithmic curation tends to reinforce confirmation bias, shielding passive readers from credible counterarguments on complex civic issues.|算法推荐往往会强化【 ___ 】，使被动读者难以接触到复杂公共议题上可信的【 ___ 】。|confirmation bias~counterarguments|brand loyalty~press releases~tabloid gossip|confirmation bias（确认偏误）与 counterarguments（反方论据）是传播学与雅思阅读听力核心概念。
3|建筑节能|Retrofitting triple-glazed windows across the brutalist housing estate cut winter heating demand by nearly two fifths.|在该粗野主义住宅区加装改造【 ___ 】，使冬季供暖需求削减了近【 ___ 】。|triple-glazed windows~two fifths|rooftop skylights~two thirds~three fifths|triple-glazed windows 指三层中空玻璃窗；two fifths 即五分之二（40%）。
3|电网调度|During evening peak capacity, pumped-storage hydro stations release reservoir water within ninety seconds to stabilise grid frequency.|在晚间【 ___ 】时段，抽水蓄能水电站可在【 ___ 】内放水发电，以稳定电网频率。|peak capacity~90 seconds|off-peak lull~19 seconds~9 minutes|peak capacity 指峰值负荷时段；ninety seconds 为 90 秒（区别于 nineteen 19 秒）。
3|多指标听辨|The pilot desalination membrane removed ninety-nine point two, sorry, ninety-nine point six per cent of salt at fourteen bars pressure.|试点【 ___ 】在【 ___ 】巴压力下最终脱除了【 ___ 】的盐分。|desalination membrane~14~99.6%|carbon filter~40~99.2%|说话人用 sorry 将 99.2% 修正为 99.6%；fourteen bars 为 14 巴压力（区别于 forty 40）。
3|考古测年|Radiocarbon dating of charred barley grains pushed the settlement's founding back to fourteen eighty BCE, three centuries earlier than thought.|炭化大麦粒的【 ___ 】将该聚落的建立时间推前至公元前【 ___ 】年，比原先认为的早了【 ___ 】。|radiocarbon dating~1480 BCE~3 centuries|tree-ring counting~1418 BCE~3 decades|3 个有序槽位：radiocarbon dating（放射性碳测年）、1480 BCE（区别于 1418）、3 centuries（三个世纪）。
3|城市更新|Mandating inclusionary zoning ensured thirty per cent of waterfront flats remained affordable, preventing the displacement of dockland families.|强制推行包容性【 ___ 】确保了滨水公寓中有【 ___ 】维持平价，防止了港区家庭遭遇【 ___ 】。|zoning~30%~displacement|taxation~13%~overcrowding|三个有序槽位：分区规划（zoning）、30%（区别于 thirteen 13%）、被迫迁离（displacement）。
3|流行病学|Although symptom onset occurred within forty-eight hours, viral shedding peaked two days prior, complicating contact tracing at airports.|尽管【 ___ 】发生在 48 小时内，病毒排毒却在两天前就已达峰，使机场的【 ___ 】变得复杂。|symptom onset~contact tracing|full recovery~baggage screening~vaccine storage|symptom onset（症状发作）与 contact tracing（密切接触者追踪）是公共卫生核心词组。
3|农业生态|Monoculture plantations suffer acute vulnerability to fungal blights, whereas agroforestry buffers microclimates and sustains pollinator diversity.|【 ___ 】种植园极易遭受真菌疫病侵害，而混农林体系则能缓冲微气候并维持【 ___ 】。|monoculture~pollinator diversity|crop-rotation~chemical runoff~soil salinity|monoculture（单一栽培）与 pollinator diversity（授粉昆虫多样性）形成鲜明生态对照。
3|语音学讲座|Children exposed to tonal dialects before eighteen months retain finer pitch discrimination when learning musical intervals later on.|在【 ___ 】月龄前接触声调方言的儿童，日后学习音乐音程时会保留更敏锐的【 ___ 】。|18 months~pitch discrimination|8 months~rhythm memory~reading speed|eighteen months 为 18 个月；pitch discrimination 指音高辨别能力。
3|工业闭环|Waste heat captured from data-centre servers warms neighbouring greenhouses, cutting municipal natural-gas consumption by seventeen hundred megawatt-hours.|从数据中心服务器回收的【 ___ 】为邻近温室供暖，使市政天然气消耗减少了【 ___ 】兆瓦时。|waste heat~1,700 MWh|cooling water~7,000 MWh~700 MWh|waste heat 指余热/废热；seventeen hundred 即 1,700（区别于 seven thousand 7,000）。
3|海洋保护区|Satellite tracking confirmed that establishing a no-take marine sanctuary doubled spawning biomass beyond its boundary within six years.|卫星追踪证实，设立禁捕【 ___ 】在【 ___ 】内使保护区边界外的产卵生物量【 ___ 】。|marine sanctuary~6 years~doubled|shipping lane~16 years~tripled|3 个有序槽位：marine sanctuary（海洋保护区）、6 years（六年）、doubled（翻倍）。
3|经济学假设|Classical models assume rational consumers have complete price transparency, an assumption rarely met in opaque insurance markets.|古典模型假设理性消费者拥有完全的【 ___ 】，但这一假设在不透明的【 ___ 】市场中极少成立。|price transparency~insurance|income equality~commodity~housing|price transparency 指价格透明度；opaque insurance markets 指不透明的保险市场。
3|冰芯气候|Air bubbles trapped at three hundred and forty metres depth record methane concentrations from twelve thousand years ago.|封存在【 ___ 】米深处的气泡，记录了距今【 ___ 】年前的甲烷浓度。|340 m~12,000 years|314 m~20,000 years~2,000 years|three hundred and forty 为 340 米（区别于 314）；twelve thousand 为一万两千年（12,000）。
3|古建筑修复|Lime mortar allows historic masonry to breathe naturally, whereas impermeable cement traps moisture and accelerates frost spalling.|石灰砂浆能让历史石墙自然透气，而不透水的【 ___ 】则会锁住湿气并加速【 ___ 】。|cement~frost spalling|plaster~timber rot~paint fading|impermeable cement 指不透水水泥；frost spalling 指冻融剥落损坏。
3|科研资助|Grant reviewers penalised proposals lacking a falsifiable hypothesis, regardless of how sophisticated their computational simulations appeared.|无论计算机模拟显得多么精密，缺乏【 ___ 】的申请书都会被评审扣分，评价环节为【 ___ 】。|falsifiable hypothesis~grant review|commercial sponsor~ethics audit~field survey|falsifiable hypothesis（可证伪的科学假设）是科学哲学与研究设计核心术语。
3|港口自动化|Automated cranes lifted container turnaround speed by twenty-nine per cent, yet retraining dockworkers required an eighteen-month transition.|【 ___ 】将集装箱周转速度提升了【 ___ 】，但码头工人转岗再培训需要【 ___ 】的过渡期。|Automated cranes~29%~18-month|Manual forklifts~92%~80-month|三个槽位依次对应自动化起重机、提升幅度 29%（twenty-nine）及再培训周期 18 个月（eighteen-month）。
3|心理声学|Continuous low-frequency hum from ventilation ducts impairs reading comprehension far more severely than intermittent birdcalls at higher decibels.|通风管道持续发出的【 ___ 】嗡鸣对【 ___ 】的损害，远比分贝更高的间歇性鸟鸣严重得多。|low-frequency~reading comprehension|high-pitched~motor coordination~visual acuity|low-frequency hum 指低频噪音，impairs reading comprehension 指损害阅读理解表现。
3|水权分配|Upstream irrigation quotas are recalibrated every April based on snowpack telemetry rather than historical fifty-year rainfall averages.|上游灌溉配额每年四月依据【 ___ 】重新校准，而非沿用历史五十年【 ___ 】均值。|snowpack telemetry~rainfall|reservoir depth~evaporation~riverbed silt|based on A rather than B：实际依据是积雪遥测数据（snowpack telemetry），而非历史降雨均值。
3|出版趋势|Open-access journals waive reader subscription walls, shifting publication costs onto university libraries and research funding councils instead.|【 ___ 】期刊免除了读者订阅门槛，转而将出版成本转移给大学图书馆与【 ___ 】。|open-access~funding councils|print-only~private donors~student unions|open-access journals（开放获取期刊）与 research funding councils（科研资助委员会）。
3|湿地重金属|Constructed reed lagoons removed eighty-six per cent of dissolved zinc before treated effluent rejoined the chalk stream.|人工芦苇塘在经处理的尾水重新汇入【 ___ 】之前，去除了其中【 ___ 】的溶解锌。|chalk stream~86%|tidal marsh~68%~16%|rejoined the chalk stream 指汇入白垩溪流；eighty-six per cent 为 86%（勿颠倒为 68%）。
3|供应链韧性|Holding buffer inventory adds warehouse overhead, yet just-in-time manufacturing proved acutely fragile during semiconductor shipping bottlenecks.|保留【 ___ 】会增加仓储管理开支，但准时制生产在【 ___ 】航运瓶颈期间暴露出极度脆弱性。|buffer inventory~semiconductor|surplus staff~raw timber~crude oil|buffer inventory 指缓冲库存；semiconductor shipping bottlenecks 指半导体运输瓶颈。
3|夜间照明|Switching street lamps to shielded amber LEDs curbed skyglow by half while preserving visibility at pedestrian crossings.|将路灯更换为带遮光罩的【 ___ 】LED 灯，将【 ___ 】削减了一半，同时保留了【 ___ 】处的能见度。|amber~skyglow~pedestrian crossings|blue-white~power draw~motorway exits|依次抓取光谱颜色琥珀色（amber）、治理对象夜空光污染（skyglow）与安全点位人行横道（pedestrian crossings）。
3|动物迁徙|Ringed arctic terns logged seventy-one thousand kilometres annually, detouring eastward to exploit prevailing tailwinds over open ocean.|环志北极燕鸥每年飞行里程达【 ___ 】公里，会向东绕行以借助开阔洋面上的盛行【 ___ 】。|71,000 km~tailwinds|17,000 km~headwinds~warm currents|seventy-one thousand 为 71,000 公里（区别于 seventeen thousand 17,000）；tailwinds 指顺风（区别于逆风 headwinds）。
3|社会流动性|Longitudinal tax records indicate that early childhood childcare quality predicts upward mobility more reliably than teen test scores.|纵向税务记录表明，【 ___ 】托育质量比青少年考试分数更能可靠预测【 ___ 】。|early childhood~upward mobility|secondary school~starting wages~career switches|early childhood childcare quality 与 upward mobility（社会阶层向上流动）。
3|地热供暖|Drilling two-kilometre boreholes carries steep upfront capital risk, although operating expenditure stays negligible for four decades thereafter.|钻探【 ___ 】深的钻孔前期资本风险高昂，但此后【 ___ 】内的运营支出几乎微不足道。|2 km~4 decades|12 km~4 years~14 years|two-kilometre boreholes 为 2 公里钻孔；four decades 即四十年（区别于 four years 四年）。
3|语料库语言学|Spoken academic corpora show lecturers deploy hedging phrases like 'arguably' seventeen times per hour to signal epistemic caution.|口语学术语料库显示，讲师每小时使用【 ___ 】次诸如 arguably 之类的【 ___ 】，以表达认知审慎。|17 times~hedging phrases|70 times~idiomatic slang~rhetorical questions|seventeen times 为 17 次（区别于 seventy 70 次）；hedging phrases 指模糊限制语/审慎措辞。
3|公众咨询|Without early public consultation, technically sound floodgates still face legal injunctions from riverside residents over lost harbour views.|若缺乏早期【 ___ 】，技术上完备的防洪闸仍可能因遮挡海港景观而遭到沿河居民申请【 ___ 】。|public consultation~legal injunctions|cost auditing~tax rebates~media boycotts|public consultation（公众咨询）与 legal injunctions（法院禁令）是城市治理高频术语。`);
