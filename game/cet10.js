'use strict';
// Cloud Courier 10.0: CET-4 & CET-6 Paragraph Translation Studio (30 Passages) & Writing Cabin (20 Tasks)
// Features 15-point official rubric scoring, VOCAB8 high-level word detection, key-chunk hit highlighting, and TTS model audio!

const CET_TRANS = [
 // ======================== CET-4 (15 Passages: ct01..ct15) ========================
 {id:'ct01', exam:'cet4', topic:'传统文化', title:'中国茶文化与待客之道',
  zh:'中国是茶的故乡，饮茶传统已有数千年历史。在中国文化中，以茶待客不仅是礼貌的体现，更是增进友谊的重要方式。如今，随着健康意识的提升，越来越多的年轻人开始喜爱传统茶饮，中国茶也通过国际贸易走向了世界各地。',
  vocab:[
   ['hometown of tea|birthplace of tea','茶的故乡'],
   ['thousands of years','数千年'],
   ['serve tea to guests|offer tea to guests','以茶待客'],
   ['promote friendship|strengthen friendship|deepen friendship','增进友谊'],
   ['health awareness|awareness of health','健康意识'],
   ['international trade','国际贸易']
  ],
  ref:'China is the birthplace of tea, and the tradition of drinking tea dates back thousands of years. In Chinese culture, serving tea to guests is not only a sign of politeness, but also an important way to strengthen friendship. Today, with the rise of health awareness, an increasing number of young people are becoming fond of traditional tea drinks, and Chinese tea has also reached every corner of the world through international trade.'},
 {id:'ct02', exam:'cet4', topic:'非遗技艺', title:'民间剪纸艺术',
  zh:'剪纸是中国最受欢迎的民间艺术之一。每逢春节或婚礼等喜庆时刻，人们常常用红纸剪出寓意吉祥的图案贴在窗户上，以祈求好运与幸福。近年来，许多学校开设了剪纸课程，帮助青少年了解并传承这一宝贵的文化遗产。',
  vocab:[
   ['paper-cutting|paper cutting','剪纸'],
   ['folk art','民间艺术'],
   ['Spring Festival','春节'],
   ['good luck and happiness|good fortune','好运与幸福'],
   ['pass on|inherit','传承'],
   ['cultural heritage','文化遗产']
  ],
  ref:'Paper-cutting is one of the most popular folk arts in China. During festive occasions such as the Spring Festival or weddings, people often cut auspicious patterns out of red paper and paste them on windows to pray for good luck and happiness. In recent years, many schools have offered paper-cutting courses to help teenagers understand and pass on this precious cultural heritage.'},
 {id:'ct03', exam:'cet4', topic:'现代交通', title:'中国高铁与出行变革',
  zh:'过去十多年里，中国的高速铁路网络发展迅速，总里程位居世界第一。高铁不仅安全准时、乘坐舒适，还大大缩短了城市之间的通行时间。便捷的高铁让人们周末跨城旅游成为日常，有力促进了沿线地区的经济增长。',
  vocab:[
   ['high-speed rail|high-speed railway','高速铁路'],
   ['rank first in the world|tops the world','位居世界第一'],
   ['on time|punctual','准时'],
   ['shorten|reduce','缩短'],
   ['economic growth|economic development','经济增长']
  ],
  ref:'Over the past decade, China\'s high-speed railway network has expanded rapidly, with its total mileage ranking first in the world. High-speed trains are not only safe, punctual, and comfortable, but have also greatly shortened travel time between cities. Convenient high-speed rail has made weekend intercity travel part of daily life and strongly boosted economic growth in regions along the lines.'},
 {id:'ct04', exam:'cet4', topic:'数字生活', title:'移动支付普及',
  zh:'在中国，移动支付已经深入人们日常生活的方方面面。无论是去超市购物、在餐馆就餐，还是乘坐公共交通，人们只需用智能手机扫一扫二维码即可完成付款。这种支付方式既节省了找零的时间，也推动了数字经济的繁荣。',
  vocab:[
   ['mobile payment','移动支付'],
   ['daily life|everyday life','日常生活'],
   ['public transport|public transportation','公共交通'],
   ['QR code|scan','二维码/扫一扫'],
   ['digital economy','数字经济']
  ],
  ref:'In China, mobile payment has penetrated every aspect of people\'s daily lives. Whether shopping in supermarkets, dining at restaurants, or taking public transportation, people only need to scan a QR code with their smartphones to complete a payment. This payment method saves the time of making change and promotes the prosperity of the digital economy.'},
 {id:'ct05', exam:'cet4', topic:'生态保护', title:'国宝大熊猫保护',
  zh:'大熊猫不仅是中国独有的珍稀动物，也是世界自然保护的象征。为了保护大熊猫的栖息地，中国在四川等地建立了大片自然保护区，并恢复了大片竹林。经过多年的持续努力，野生大熊猫的数量稳步增长。',
  vocab:[
   ['giant panda','大熊猫'],
   ['rare animal|endangered species','珍稀动物'],
   ['habitat','栖息地'],
   ['nature reserve','自然保护区'],
   ['steady growth|steadily increased|risen steadily','稳步增长']
  ],
  ref:'The giant panda is not only a rare animal unique to China, but also a global symbol of nature conservation. To protect giant pandas\' habitats, China has established extensive nature reserves in Sichuan and other regions and restored vast bamboo forests. Thanks to years of continuous efforts, the population of wild giant pandas has increased steadily.'},
 {id:'ct06', exam:'cet4', topic:'传统节日', title:'中秋赏月与团圆',
  zh:'中秋节在每年农历八月十五庆祝，是中国最重要的传统节日之一。在这一天晚上，全家人通常会聚在一起吃团圆饭、品尝各种口味的月饼，并欣赏明亮的圆月。对于远离家乡的人来说，圆月寄托着他们对亲人的深深思念。',
  vocab:[
   ['Mid-Autumn Festival','中秋节'],
   ['lunar calendar','农历'],
   ['reunion dinner|family reunion','团圆饭/团圆'],
   ['mooncake','月饼'],
   ['full moon','圆月']
  ],
  ref:'Celebrated on the fifteenth day of the eighth month of the lunar calendar, the Mid-Autumn Festival is one of the most important traditional festivals in China. On this evening, family members usually gather for a reunion dinner, taste mooncakes of various flavors, and admire the bright full moon. For those far from home, the full moon carries their deep longing for loved ones.'},
 {id:'ct07', exam:'cet4', topic:'绿色出行', title:'共享单车与低碳生活',
  zh:'共享单车在中国各大城市随处可见，有效解决了市民“最后一公里”的出行难题。骑共享单车不仅能够锻炼身体、避开交通拥堵，还能减少汽车尾气排放。越来越多的市民选择绿色出行，为改善城市空气质量贡献力量。',
  vocab:[
   ['shared bike|bike-sharing','共享单车'],
   ['last mile|last kilometer','最后一公里'],
   ['traffic jam|traffic congestion','交通拥堵'],
   ['emission|exhaust','排放/尾气'],
   ['air quality','空气质量']
  ],
  ref:'Shared bikes can be seen everywhere in major Chinese cities, effectively solving the "last-mile" travel problem for residents. Riding shared bikes not only helps people exercise and avoid traffic congestion, but also reduces vehicle exhaust emissions. More and more citizens are choosing green travel, contributing to better urban air quality.'},
 {id:'ct08', exam:'cet4', topic:'校园与社会', title:'大学生志愿服务',
  zh:'近年来，越来越多的中国大学生利用课余时间和寒暑假参与志愿服务。他们走进社区照料独居老人，前往乡村学校辅导儿童功课，或在大型体育赛事中担任翻译。志愿活动不仅帮助了他人，也培养了年轻人的社会责任感。',
  vocab:[
   ['college student|university student','大学生'],
   ['volunteer service|voluntary work','志愿服务'],
   ['rural school','乡村学校'],
   ['sense of social responsibility','社会责任感'],
   ['spare time|free time','课余时间']
  ],
  ref:'In recent years, an increasing number of Chinese college students have participated in volunteer services during their spare time and vacations. They enter communities to care for elderly people living alone, visit rural schools to tutor children, or serve as interpreters at major sports events. Volunteering not only helps others, but also fosters a strong sense of social responsibility in young people.'},
 {id:'ct09', exam:'cet4', topic:'中华文字', title:'中国书法之美',
  zh:'中国书法是一门独特的汉字书写艺术，至今已有三千多年的历史。练习书法不仅需要掌握毛笔与墨汁的使用技巧，还能让人静下心来，培养耐心与专注力。如今，中国书法在海外也吸引了众多外国爱好者学习。',
  vocab:[
   ['Chinese calligraphy','中国书法'],
   ['Chinese character','汉字'],
   ['writing brush|ink','毛笔/墨汁'],
   ['patience and concentration|focus','耐心与专注力'],
   ['enthusiast|lover','爱好者']
  ],
  ref:'Chinese calligraphy is a unique art of writing Chinese characters with a history of over three thousand years. Practicing calligraphy not only requires mastering the skills of using a writing brush and ink, but also calms the mind and cultivates patience and concentration. Today, Chinese calligraphy has attracted many foreign enthusiasts overseas as well.'},
 {id:'ct10', exam:'cet4', topic:'文化热潮', title:'博物馆成为热门打卡地',
  zh:'如今，“逛博物馆”已成为中国年轻人周末休闲的热门选择。各地博物馆纷纷推出免费开放政策，并利用虚拟现实等数字技术让古老文物“活”起来。丰富多彩的文创纪念品更是深受游客喜爱，拉近了公众与历史的距离。',
  vocab:[
   ['museum','博物馆'],
   ['virtual reality|digital technology','虚拟现实/数字技术'],
   ['cultural relic|artifact','文物'],
   ['souvenir|creative cultural product','纪念品/文创'],
   ['general public|history','公众与历史']
  ],
  ref:'Nowadays, visiting museums has become a popular weekend leisure choice among young people in China. Museums across the country have introduced free-admission policies and adopted digital technologies such as virtual reality to bring ancient cultural relics to life. Creative cultural souvenirs are also deeply loved by visitors, bridging the distance between the public and history.'},
 {id:'ct11', exam:'cet4', topic:'乡村振兴', title:'农村电商助农增收',
  zh:'随着互联网和物流网络覆盖到广大农村地区，农村电子商务迎来了蓬勃发展。许多农民通过手机直播向全国消费者直接销售新鲜水果和特色农产品。这不仅拓宽了销售渠道，还吸引了不少大学毕业生返乡创业。',
  vocab:[
   ['e-commerce','电子商务'],
   ['rural area|countryside','农村地区'],
   ['live streaming|livestreaming','直播'],
   ['agricultural product|farm produce','农产品'],
   ['start a business|entrepreneurship','创业']
  ],
  ref:'As internet access and logistics networks have expanded across vast rural areas, rural e-commerce has witnessed booming growth. Many farmers sell fresh fruits and local agricultural products directly to consumers nationwide via mobile livestreaming. This has not only broadened sales channels, but also attracted many college graduates to return home and start their own businesses.'},
 {id:'ct12', exam:'cet4', topic:'健康中国', title:'全民健身热潮',
  zh:'随着生活水平的显著提高，中国人越来越重视身体健康。各大城市修建了众多免费社区公园、跑步绿道和体育场馆，方便居民就近锻炼。从清晨的太极拳到夜晚的羽毛球和慢跑，体育运动正成为人们健康生活的重要组成部分。',
  vocab:[
   ['living standard','生活水平'],
   ['physical health|keep fit','身体健康'],
   ['stadium|sports venue|greenway','体育场馆/绿道'],
   ['Tai Chi|jogging','太极拳/慢跑'],
   ['healthy lifestyle','健康生活']
  ],
  ref:'With the remarkable improvement of living standards, Chinese people attach growing importance to physical health. Major cities have built numerous free community parks, jogging greenways, and sports venues so residents can exercise nearby. From morning Tai Chi to evening badminton and jogging, sports are becoming an essential part of a healthy lifestyle.'},
 {id:'ct13', exam:'cet4', topic:'传统建筑', title:'江南水乡古镇保护',
  zh:'中国江南地区分布着许多风景如画的水乡古镇，以石桥、流水和白墙黑瓦的传统民居闻名。为了在发展旅游业的同时保护古镇风貌，当地政府限制每日游客人数，并修缮历史建筑，使古老城镇焕发出新的生机。',
  vocab:[
   ['ancient town|water town','水乡古镇'],
   ['stone bridge','石桥'],
   ['develop tourism','发展旅游业'],
   ['historic building|historical architecture','历史建筑'],
   ['new vitality|new life','新的生机']
  ],
  ref:'Picturesque ancient water towns dot the Jiangnan region of China, renowned for their stone bridges, flowing streams, and traditional houses with white walls and black tiles. To preserve their original charm while developing tourism, local governments limit daily visitor numbers and renovate historical buildings, breathing new vitality into these ancient towns.'},
 {id:'ct14', exam:'cet4', topic:'绿色能源', title:'新能源汽车走入千家万户',
  zh:'中国已成为全球最大的新能源汽车生产国和消费市场。随着电池续航能力的突破以及充电桩在城乡的广泛安装，电动汽车出行变得更加便利。购买新能源汽车不仅能降低日常用车成本，也为减少碳排放作出了积极贡献。',
  vocab:[
   ['new energy vehicle|electric vehicle','新能源汽车/电动汽车'],
   ['charging pile|charging station','充电桩'],
   ['battery life|driving range','电池续航'],
   ['carbon emission','碳排放'],
   ['make a positive contribution|contribute to','作出积极贡献']
  ],
  ref:'China has become the world\'s largest producer and consumer market of new energy vehicles. With breakthroughs in battery driving range and the widespread installation of charging piles across urban and rural areas, traveling by electric vehicle has grown much more convenient. Buying new energy vehicles cuts daily driving costs and makes a positive contribution to reducing carbon emissions.'},
 {id:'ct15', exam:'cet4', topic:'教育学习', title:'数字图书馆与全民阅读',
  zh:'为建设学习型社会，中国各地大力推进公共图书馆与24小时城市书房建设。读者只需凭身份证或手机借阅码，便能免费借阅海量图书与电子资源。安静温馨的阅读空间让更多市民养成了每天阅读的好习惯。',
  vocab:[
   ['public library','公共图书馆'],
   ['learning society','学习型社会'],
   ['free of charge|for free','免费'],
   ['electronic resource|digital resource','电子资源'],
   ['develop a good habit|cultivate the habit','养成好习惯']
  ],
  ref:'To build a learning society, cities across China have vigorously promoted the construction of public libraries and 24-hour urban study rooms. With just an ID card or a mobile borrowing code, readers can access vast collections of books and digital resources free of charge. Quiet and welcoming reading spaces have helped more citizens cultivate the good habit of daily reading.'},

 // ======================== CET-6 (15 Passages: ct16..ct30) ========================
 {id:'ct16', exam:'cet6', topic:'非遗智慧', title:'二十四节气与农耕文明',
  zh:'“二十四节气”是中国古人通过观察太阳周年运动而形成的时间知识体系，被誉为“中国的第五大发明”，并已被列入联合国教科文组织人类非物质文化遗产名录。它不仅精准指导着传统农业生产，至今仍深刻影响着中国人的饮食习俗与养生观念。',
  vocab:[
   ['24 Solar Terms|Twenty-Four Solar Terms','二十四节气'],
   ['knowledge system','知识体系'],
   ['intangible cultural heritage','非物质文化遗产'],
   ['agricultural production','农业生产'],
   ['dietary custom|health preservation','饮食习俗/养生']
  ],
  ref:'The Twenty-Four Solar Terms, a knowledge system of time formed by ancient Chinese through observing the sun\'s annual motion, are hailed as "China\'s fifth great invention" and inscribed on UNESCO\'s Representative List of the Intangible Cultural Heritage of Humanity. Not only did they accurately guide traditional agricultural production, but they still profoundly shape Chinese dietary customs and health concepts today.'},
 {id:'ct17', exam:'cet6', topic:'大国工程', title:'三北防护林与荒漠化治理',
  zh:'过去数十年间，中国在治理荒漠化和植树造林方面取得了举世瞩目的成就。通过实施“三北”防护林工程与退耕还林政策，昔日黄沙漫天的荒漠边缘筑起了绵延数千公里的“绿色长城”，不仅遏制了水土流失，也为全球生态治理提供了宝贵的中国经验。',
  vocab:[
   ['desertification','荒漠化'],
   ['afforestation|tree planting','植树造林'],
   ['world-renowned|remarkable achievement','举世瞩目的成就'],
   ['soil erosion','水土流失'],
   ['ecological governance','生态治理']
  ],
  ref:'Over the past several decades, China has achieved world-renowned success in combating desertification and promoting afforestation. Through the Three-North Shelterbelt Program and policies returning farmland to forest, a "Green Great Wall" stretching thousands of kilometers has risen along formerly sand-swept desert margins, curbing soil erosion and offering valuable Chinese experience for global ecological governance.'},
 {id:'ct18', exam:'cet6', topic:'前沿科技', title:'中国航天与空间站国际合作',
  zh:'从“嫦娥”探月、“祝融”探火到“天宫”空间站全面建成运营，中国航天事业实现了历史性跨越。中国空间站不仅为科学家开展微重力与生命科学实验提供了前沿平台，还面向全球开放合作项目，生动诠释了和平利用外层空间的人类共同愿景。',
  vocab:[
   ['space station','空间站'],
   ['aerospace|space exploration','航天事业/太空探索'],
   ['historic leap','历史性跨越'],
   ['cutting-edge platform|frontier','前沿平台'],
   ['outer space','外层空间']
  ],
  ref:'From the Chang\'e lunar probes and Zhurong Mars rover to the full completion and operation of the Tiangong space station, China\'s aerospace industry has achieved a historic leap. The Chinese space station not only provides a cutting-edge platform for scientists conducting microgravity and life-science experiments, but also opens cooperative projects worldwide, vividly embodying humanity\'s shared vision of the peaceful use of outer space.'},
 {id:'ct19', exam:'cet6', topic:'历史文明', title:'敦煌莫高窟数字化保护',
  zh:'坐落于河西走廊西端的敦煌莫高窟，汇聚了绵延千年的精美壁画与彩塑，见证了古代丝绸之路上多元文明的交流互鉴。面对风沙侵蚀与游客增长带来的保护压力，科研人员运用高精度三维扫描技术建立了“数字敦煌”档案，让脆弱的艺术瑰宝得以永久留存。',
  vocab:[
   ['Mogao Caves|Dunhuang','莫高窟/敦煌'],
   ['mural|fresco','壁画'],
   ['Silk Road','丝绸之路'],
   ['mutual learning|cultural exchange','交流互鉴'],
   ['3D scanning|digital archive','三维扫描/数字档案']
  ],
  ref:'Located at the western end of the Hexi Corridor, the Mogao Caves in Dunhuang house exquisite murals and painted sculptures spanning a millennium, witnessing mutual learning among diverse civilizations along the ancient Silk Road. Facing conservation pressures from sand erosion and rising visitor numbers, researchers have used high-precision 3D scanning to build a "Digital Dunhuang" archive, preserving these fragile artistic treasures forever.'},
 {id:'ct20', exam:'cet6', topic:'工艺传承', title:'景德镇青花瓷与匠人精神',
  zh:'江西景德镇素有“千年瓷都”的美誉，其出产的青花瓷以胎质细腻、釉色晶莹剔透而享誉海内外。一件精品瓷器的诞生需历经揉泥、拉坯、彩绘与高温烧制等七十余道繁复工序，处处凝结着一代代制瓷匠人精益求精、追求卓越的工匠精神。',
  vocab:[
   ['porcelain capital|blue-and-white porcelain','瓷都/青花瓷'],
   ['renown|famous home and abroad','享誉海内外'],
   ['intricate process|complicated procedure','繁复工序'],
   ['craftsmanship|artisan spirit','工匠精神'],
   ['strive for excellence|perfection','精益求精/追求卓越']
  ],
  ref:'Jingdezhen in Jiangxi Province has long been celebrated as the "Millennium Porcelain Capital," and its blue-and-white porcelain enjoys worldwide renown for its fine texture and crystal-clear glaze. Crafting a single masterpiece involves over seventy intricate procedures—from kneading clay and shaping on the wheel to painting and high-temperature firing—embodying generations of artisans\' spirit of craftsmanship and pursuit of excellence.'},
 {id:'ct21', exam:'cet6', topic:'医药文化', title:'中医药现代化与全球传播',
  zh:'中医药凝聚着中华民族几千年来防病治病的深厚智慧，强调人与自然的和谐以及“治未病”的整体预防理念。随着屠呦呦因发现青蒿素荣获诺贝尔奖，中医药的科学价值日益受到国际医学界认可，并已传播到全球一百九十多个国家和地区。',
  vocab:[
   ['traditional Chinese medicine','中医药'],
   ['harmony between humanity and nature','人与自然的和谐'],
   ['preventive treatment|holistic','预防/整体理念'],
   ['Nobel Prize','诺贝尔奖'],
   ['scientific value|international medical community','科学价值/国际医学界']
  ],
  ref:'Traditional Chinese Medicinerystallizes millennia of Chinese wisdom in preventing and treating diseases, emphasizing harmony between humanity and nature as well as holistic preventive care. Since Tu Youyou won the Nobel Prize for discovering artemisinin, the scientific value of TCM has gained growing recognition from the international medical community, spreading to over 190 countries and regions worldwide.'},
 {id:'ct22', exam:'cet6', topic:'水脉文明', title:'京杭大运河申遗与生态复苏',
  zh:'全长近一千八百公里的京杭大运河是世界上里程最长、工程最为浩大的古代运河。历史上它贯通南北五大水系，支撑了沿线城市的商贸繁荣与文化交融。近年来，通过河道清淤、岸线绿化与历史街区改造，古老运河重新焕发出生态与人文并重的迷人魅力。',
  vocab:[
   ['Grand Canal','大运河'],
   ['water system|north and south','水系/贯通南北'],
   ['commercial prosperity','商贸繁荣'],
   ['cultural integration','文化交融'],
   ['ecological|humanistic charm','生态与人文魅力']
  ],
  ref:'Stretching nearly 1,800 kilometers, the Beijing-Hangzhou Grand Canal is the longest and grandest ancient canal in the world. Historically, it linked five major river basins from north to south, sustaining commercial prosperity and cultural integration across cities along its banks. In recent years, river dredging, shoreline greening, and historic district renewal have revived the canal\'s ecological and humanistic charm.'},
 {id:'ct23', exam:'cet6', topic:'经济转型', title:'跨境电商与“中国智造”出海',
  zh:'依托完备的制造业供应链与高效的国际物流体系，中国跨境电商近年来展现出强劲韧性。出口商品已从早期的服装鞋帽加速向智能家居、光伏设备及工业机器人等高附加值产品升级，折射出“中国制造”向“中国智造”迈进的坚实步伐。',
  vocab:[
   ['cross-border e-commerce','跨境电商'],
   ['supply chain','供应链'],
   ['resilience','韧性'],
   ['high value-added','高附加值'],
   ['intelligent manufacturing','中国智造/智能制造']
  ],
  ref:'Backed by a comprehensive manufacturing supply chain and an efficient international logistics system, China\'s cross-border e-commerce has demonstrated strong resilience in recent years. Exports have rapidly upgraded from apparel and footwear to high value-added products such as smart-home appliances, photovoltaic equipment, and industrial robots, reflecting solid strides from "Made in China" to "Intelligent Manufacturing in China."'},
 {id:'ct24', exam:'cet6', topic:'生态保护', title:'长江十年禁渔与生物多样性恢复',
  zh:'长江是中华民族的母亲河，也是全球水生生物最为丰富的河流之一。为扭转过度捕捞导致的生态退化，中国全面启动了长江流域重点水域“十年禁渔”计划。监测数据显示，短短数年间长江水质持续向好，珍稀物种长江江豚的出现频率显著回升。',
  vocab:[
   ['Yangtze River','长江'],
   ['aquatic biodiversity|aquatic organism','水生生物/生物多样性'],
   ['overfishing','过度捕捞'],
   ['ten-year fishing ban','十年禁渔'],
   ['finless porpoise|rare species','江豚/珍稀物种']
  ],
  ref:'The Yangtze River is the mother river of the Chinese nation and one of the world\'s richest rivers in aquatic biodiversity. To reverse ecological degradation caused by overfishing, China launched a comprehensive ten-year fishing ban across key waters of the Yangtze basin. Monitoring data show steadily improving water quality and a marked rebound in sightings of the endangered Yangtze finless porpoise.'},
 {id:'ct25', exam:'cet6', topic:'科技创新', title:'人工智能赋能智慧医疗',
  zh:'人工智能技术正深刻重塑中国医疗健康服务体系。借助深度学习算法，医学影像辅助诊断系统能够在数秒内精准识别早期病灶；远程会诊平台则让偏远山区的患者足不出县即可获得大城市三甲医院专家的诊疗方案，显著缓解了优质医疗资源分布不均的难题。',
  vocab:[
   ['artificial intelligence','人工智能'],
   ['deep learning algorithm','深度学习算法'],
   ['medical imaging|diagnosis','医学影像/诊断'],
   ['remote consultation|telemedicine','远程会诊'],
   ['uneven distribution|medical resources','分布不均/医疗资源']
  ],
  ref:'Artificial intelligence is profoundly reshaping China\'s healthcare system. Powered by deep-learning algorithms, AI-assisted medical imaging systems can pinpoint early lesions within seconds, while telemedicine platforms enable patients in remote mountainous counties to receive treatment plans from top urban specialists, easing the uneven distribution of quality medical resources.'},
 {id:'ct26', exam:'cet6', topic:'海洋探索', title:'“奋斗者”号与深海科考突破',
  zh:'深海蕴藏着丰富的矿产与生物基因资源，也是人类认识地球演化的前沿阵地。中国自主研发的“奋斗者”号载人潜水器成功在马里亚纳海沟坐底万米深渊，标志着中国在大深度耐压材料、水声通信与自动控制等核心技术领域跻身世界领先行列。',
  vocab:[
   ['manned submersible','载人潜水器'],
   ['deep-sea exploration','深海科考/深海探索'],
   ['independently developed','自主研发'],
   ['core technology','核心技术'],
   ['world-leading|among the best in the world','世界领先行列']
  ],
  ref:'The deep sea holds abundant mineral and genetic resources and stands as a frontier for understanding Earth\'s evolution. China\'s independently developed manned submersible Fendouzhe successfully touched down at over 10,000 meters in the Mariana Trench, marking China\'s entry into the world-leading ranks in core technologies such as ultra-high-pressure hull materials, acoustic communication, and automatic control.'},
 {id:'ct27', exam:'cet6', topic:'社会治理', title:'智慧社区与银发养老服务',
  zh:'面对人口老龄化趋势，中国各地积极探索“居家为基础、社区为依托”的智慧养老新模式。许多社区开设了老年助餐食堂和日间照料中心，并为高龄老人配备智能健康手环与紧急呼叫装置，让老年人在熟悉的邻里环境中安享便捷、有尊严的晚年生活。',
  vocab:[
   ['population aging|aging population','人口老龄化'],
   ['elderly care','养老服务'],
   ['daycare center|community canteen','日间照料中心/社区食堂'],
   ['emergency call','紧急呼叫'],
   ['with dignity','有尊严']
  ],
  ref:'Facing the trend of population aging, regions across China are actively exploring smart elderly-care models anchored at home and supported by communities. Many neighborhoods operate senior canteens and daycare centers while equipping older residents with smart health wristbands and emergency call devices, enabling seniors to enjoy convenient, dignified lives in familiar surroundings.'},
 {id:'ct28', exam:'cet6', topic:'戏剧国粹', title:'京剧艺术与脸谱文化',
  zh:'集唱、念、做、打于一体的京剧被视为中国的“国粹”，已有两百余年历史。京剧极具辨识度的色彩脸谱蕴含着鲜明的道德象征：红色代表忠勇正义，白色往往暗示奸诈多疑，黑色则象征刚正不阿。如今，京剧艺术家尝试与交响乐和短视频结合，赢得了大批年轻观众的喝彩。',
  vocab:[
   ['Peking Opera|Beijing Opera','京剧'],
   ['national quintessence|national treasure','国粹'],
   ['facial makeup','脸谱'],
   ['loyalty and righteousness|upright','忠勇正义/刚正不阿'],
   ['symphony|short video','交响乐/短视频']
  ],
  ref:'Integrating singing, recitation, acting, and acrobatics, Peking Opera is regarded as China\'s national quintessence with over two centuries of history. Its iconic colored facial makeup carries vivid moral symbolism: red stands for loyalty and bravery, white often hints at treachery, and black symbolizes upright integrity. Today, artists blend Peking Opera with symphonies and short videos, winning applause from young audiences.'},
 {id:'ct29', exam:'cet6', topic:'粮食安全', title:'智慧农业与粮食安全保障',
  zh:'中国用不足全球百分之九的耕地养活了世界近五分之一的人口，创造了粮食安全的奇迹。除了袁隆平团队研发的杂交水稻大幅提升了单产外，北斗导航无人农机、无人机精准植保与节水滴灌技术的广泛应用，正推动中国传统农业加速迈向现代化智慧农业。',
  vocab:[
   ['arable land|cultivated land','耕地'],
   ['food security','粮食安全'],
   ['hybrid rice','杂交水稻'],
   ['drip irrigation|drone','滴灌/无人机'],
   ['smart agriculture|modern agriculture','智慧农业/现代农业']
  ],
  ref:'With less than nine percent of the world\'s arable land, China feeds nearly one-fifth of the global population—a miracle in food security. Beyond hybrid rice developed by Yuan Longping\'s team boosting yields per hectare, widespread adoption of BeiDou-guided autonomous farm machinery, precision crop-protection drones, and water-saving drip irrigation is accelerating China\'s shift toward smart agriculture.'},
 {id:'ct30', exam:'cet6', topic:'文化传播', title:'四大发明之造纸与印刷术',
  zh:'造纸术与活字印刷术是中国古代对人类文明进程影响最为深远的两项伟大发明。蔡伦改进造纸工艺使书写材料变得轻便廉价，毕昇发明的活字印刷则极大提高了书籍复制效率。两项技术沿丝绸之路西传后，有力打破了知识垄断，加速了世界科学文化的普及。',
  vocab:[
   ['papermaking','造纸术'],
   ['movable-type printing','活字印刷术'],
   ['human civilization','人类文明'],
   ['far-reaching influence|profound impact','影响深远'],
   ['monopoly on knowledge|popularization','知识垄断/普及']
  ],
  ref:'Papermaking and movable-type printing are two great inventions of ancient China with the most far-reaching impact on human civilization. Cai Lun\'s improved papermaking made writing materials light and affordable, while Bi Sheng\'s movable-type printing vastly increased book reproduction efficiency. Carried westward along the Silk Road, both technologies broke monopolies on knowledge and accelerated the spread of science and culture.'}
]
// Fix minor typo in ct21 ref cleanly
CET_TRANS[20].ref = CET_TRANS[20].ref.replace('Medicinerystallizes', 'Medicine crystallizes')

const CET_ESSAYS = [
 // ======================== CET-4 Writing (10 Tasks: ce01..ce10) ========================
 {id:'ce01', exam:'cet4', kind:'议论文', min:120, max:180, title:'AI辅助工具在大学学习中的利与弊',
  prompt:'Directions: For this part, you are allowed 30 minutes to write a short essay on the use of AI tools in college learning. You should state both the benefits and potential risks, and give your own suggestion. Write at least 120 words but no more than 180 words.',
  plan:['首段：指出 AI 学习工具在大学校园迅速普及，引出“善用则益、滥用则损”的核心立场。','主体段：分析双重影响——既能高效检索资料、润色语言，又可能导致过度依赖与独立思考能力退化。','尾段：提出合理建议——把 AI 当作启发思维的助手而非替代品，坚守学术诚信。'],
  sample:'With the rapid advancement of artificial intelligence, AI-powered tools have become increasingly popular among college students. While these tools bring remarkable convenience, they also raise concerns about independent thinking.\n\nOn the one hand, AI assistants can explain complex concepts instantly and help students polish their English writing, greatly improving learning efficiency. On the other hand, overreliance on AI may weaken students\' critical thinking and problem-solving abilities. Worse still, copying AI-generated answers directly violates academic integrity.\n\nIn conclusion, college students should treat AI as an intelligent tutor rather than a substitute for personal effort. Only by combining technological tools with active thinking can we truly master knowledge in the digital era.'},
 {id:'ce02', exam:'cet4', kind:'应用书信', min:120, max:180, title:'绿色低碳校园倡议书',
  prompt:'Directions: Suppose your university student union is launching a "Green & Low-Carbon Campus" campaign. Write an open proposal letter to all students explaining why it matters and suggesting concrete daily actions (120–180 words).',
  plan:['称呼与首段：交代倡议背景与目的——号召全校同学共建绿色低碳校园。','主体段：列举三项具体可行的日常行动（随手关灯节水、减少一次性餐具、校内步行或骑行）。','结尾与落款：发出热情呼吁，聚沙成塔守护美丽校园。'],
  sample:'Dear Fellow Students,\n\nTo build a cleaner and more sustainable learning environment, the Student Union is launching a "Green and Low-Carbon Campus" campaign. Every small action we take today can make a meaningful difference tomorrow.\n\nFirst, please remember to turn off lights, air conditioners, and taps whenever leaving classrooms or dormitories. Second, we encourage everyone to bring reusable water bottles and cut down on disposable plastic takeaway containers. Finally, choosing walking or cycling across campus instead of ordering unnecessary vehicle rides helps reduce carbon emissions while keeping us fit.\n\nLet us join hands and start with these simple habits right now. Together, we can make our campus greener and more vibrant!\n\nThe Student Union'},
 {id:'ce03', exam:'cet4', kind:'谚语哲理', min:120, max:180, title:'名言评论：熟能生巧（Practice Makes Perfect）',
  prompt:'Directions: Write a short essay commenting on the famous saying "Practice makes perfect." You can cite examples from language learning or skill acquisition to illustrate your point (120–180 words).',
  plan:['首段：阐释谚语内涵——任何精湛技艺都源于持之以恒的反复练习。','主体段：以英语口语/词汇学习或乐器运动为例，说明唯有实践才能把书本知识转化为真实能力。','尾段：总结升华——将勤学苦练与科学方法结合，稳步迈向卓越。'],
  sample:'The timeless proverb "Practice makes perfect" reminds us that mastery in any field comes not from shortcuts, but from consistent and deliberate practice.\n\nLanguage learning offers a vivid illustration. Memorizing grammar rules alone never guarantees fluent communication; only by reading aloud, writing essays regularly, and conversing repeatedly can learners internalize vocabulary and express ideas naturally. Similarly, skilled musicians and athletes spend thousands of hours refining basic movements before shining on stage.\n\nTherefore, whenever we encounter setbacks in acquiring a new skill, we should remain patient and keep practicing with effective methods. Step by step, persistent effort turns clumsy attempts into effortless excellence.'},
 {id:'ce04', exam:'cet4', kind:'对比选择', min:120, max:180, title:'纸质阅读与电子阅读如何取舍',
  prompt:'Directions: Some students prefer reading printed books, while others favor e-books on tablets and phones. Compare both ways of reading and state your personal preference (120–180 words).',
  plan:['首段：点明数字时代下电子阅读与纸质阅读并存的现象。','主体段：对比各自优势——电子书便携、检索快；纸质书护眼、沉浸感强且不易被弹窗打断。','尾段：给出个人选择——碎片信息用电子屏，深度精读选纸质书，优势互补。'],
  sample:'In the digital age, students enjoy more choices in how they read than ever before. Both e-books and printed books have attracted loyal readers on campus.\n\nE-books stand out for their portability and convenience, allowing students to carry hundreds of volumes in a single tablet and look up unfamiliar words instantly. Printed books, by contrast, offer a distraction-free reading experience without pop-up notifications and cause far less eye strain during long study sessions.\n\nPersonally, I prefer combining both formats wisely: I use e-books to browse news and quick references, while turning to printed books for classic literature and deep academic study.'},
 {id:'ce05', exam:'cet4', kind:'现象分析', min:120, max:180, title:'大学生如何平衡专业学习与社团实践',
  prompt:'Directions: Write an essay on the importance of balancing academic study and extracurricular activities in university life, and offer practical tips on time management (120–180 words).',
  plan:['首段：指出大学生活既需要扎实的专业学业，也离不开社团实践锻炼。','主体段：阐述失衡弊端与平衡价值——只读书易脱离实践，重社团轻学业则本末倒置。','尾段：给出两条时间管理建议（明确优先级 + 精选1–2个真正热爱的社团）。'],
  sample:'University life offers both rigorous academic courses and colorful extracurricular clubs. Striking a healthy balance between the two is essential for every college student\'s all-round growth.\n\nAcademic study lays a solid professional foundation for our future careers, whereas club activities cultivate teamwork, leadership, and communication skills. Neglecting coursework for endless social events puts the cart before the horse, yet burying oneself solely in textbooks misses valuable opportunities to grow.\n\nTo balance both effectively, students should set clear weekly priorities and select one or two clubs that genuinely match their passions. Wise time management turns campus life into a rewarding journey.'},
 {id:'ce06', exam:'cet4', kind:'应用书信', min:120, max:180, title:'给学校图书馆的改进建议信',
  prompt:'Directions: Write a letter to the university library director expressing appreciation for the library service and offering two constructive suggestions for improvement (120–180 words).',
  plan:['首段：感谢图书馆提供安静丰富的学习环境，表明写信目的。','主体段：礼貌提出两条具体建议（考试周延长夜间开放时间 + 增加带插座的自习座位与静音键盘区）。','尾段：表达期盼回复与诚挚祝愿。'],
  sample:'Dear Library Director,\n\nAs a junior student who studies in the university library almost every day, I am writing to express my sincere gratitude for your team\'s dedicated service and to share two constructive suggestions.\n\nFirst, during midterm and final exam weeks, study seats are in high demand, so extending opening hours by one hour at night would greatly benefit students preparing for exams. Second, adding more power outlets in the reading halls and setting up a designated laptop typing zone would help minimize keyboard noise for quiet readers.\n\nThank you very much for considering my suggestions. Wish our library continued improvement!\n\nYours sincerely,\nLi Ming'},
 {id:'ce07', exam:'cet4', kind:'现象评论', min:120, max:180, title:'青年理性消费与拒绝盲目攀比',
  prompt:'Directions: Nowadays, rational consumption is gaining popularity among young people. Write an essay analyzing the reasons behind this trend and its positive impacts (120–180 words).',
  plan:['首段：描述当代年轻人从冲动消费转向“只买对的不买贵的”理性消费新趋势。','主体段：剖析原因与益处——消费观念成熟、注重品质性价比，既减轻经济负担又减少资源浪费。','尾段：肯定这一健康风尚，倡导量入为出、投资自我成长。'],
  sample:'In recent years, a growing number of young consumers have shifted from impulsive buying to rational consumption, choosing practical value over blind luxury comparisons.\n\nTwo main factors drive this welcome change. Firstly, young people are developing maturer financial awareness, realizing that true confidence comes from personal competence rather than expensive brand logos. Secondly, environmental consciousness encourages youth to buy durable goods and avoid waste. Rational spending relieves financial stress and channels savings toward meaningful self-improvement such as books, travel, and skills.\n\nIn short, living within our means is a wise lifestyle worthy of lifelong practice.'},
 {id:'ce08', exam:'cet4', kind:'谚语哲理', min:120, max:180, title:'名言评论：行动胜于空谈（Actions Speak Louder）',
  prompt:'Directions: Write an essay commenting on the saying "Actions speak louder than words" and explain how it guides college students in pursuing their goals (120–180 words).',
  plan:['首段：引述名言，点明再宏伟的计划若不付诸行动也只是空中楼阁。','主体段：结合备考四六级或健身计划对比“空立Flag”与“每日踏实执行”的天壤之别。','尾段：呼吁立即行动，把远大目标拆解为今天的每一步。'],
  sample:'As the saying goes, "Actions speak louder than words." Ambitious promises mean little unless they are backed by concrete daily action.\n\nOn campus, it is common to see students draw up grand study schedules at the start of a semester, only to abandon them within days. By contrast, those who quietly memorize thirty English words every morning and review mistakes consistently achieve remarkable progress in exams. Concrete execution bridges the gap between dreams and reality.\n\nTherefore, instead of boasting about future plans, we should break big goals into small daily tasks and take action right away.'},
 {id:'ce09', exam:'cet4', kind:'传统文化', min:120, max:180, title:'向外国友人介绍一项中国传统文化活动',
  prompt:'Directions: Suppose an international exchange group is visiting your university. Write a short speech introducing one traditional Chinese cultural activity (e.g. calligraphy, tea art, or dragon boat racing) and its cultural meaning (120–180 words).',
  plan:['首段：热情欢迎外国交换生代表团，引出要介绍的中国茶艺/书法体验活动。','主体段：生动介绍该活动的核心魅力与背后的东方文化内涵（和谐、静心与尊重）。','尾段：邀请大家亲自动手体验，祝愿交流愉快。'],
  sample:'Good morning, dear friends from abroad! Welcome to our campus. Today, I am delighted to introduce Chinese calligraphy, a timeless cultural treasure.\n\nMore than neat handwriting, calligraphy turns Chinese characters into expressive visual art using a soft brush, black ink, and rice paper. Every stroke requires steady breathing and inner calm, reflecting the traditional Chinese pursuit of harmony and self-discipline. Even without knowing every character, you can feel the rhythm and strength flowing across the paper.\n\nNow, brushes and ink are ready on your desks—please join us to write your first Chinese blessing for good fortune!'},
 {id:'ce10', exam:'cet4', kind:'健康心理', min:120, max:180, title:'科学应对学业与备考压力',
  prompt:'Directions: College students often face pressure from exams and future career choices. Write an essay discussing effective ways to cope with stress positively (120–180 words).',
  plan:['首段：承认适度压力在大学阶段普遍存在，关键在于积极疏导。','主体段：给出三条科学减压策略（规律运动释放压力、拆解任务增强掌控感、主动与师友倾诉）。','尾段：总结——学会与压力共处，将挑战转化为成长动力。'],
  sample:'Facing competitive exams and future career choices, college students inevitably experience stress from time to time. Learning to manage pressure constructively is a vital life skill.\n\nFirst, regular physical exercise such as jogging or playing basketball releases tension and refreshes the mind. Second, breaking overwhelming tasks into manageable daily steps restores our sense of control and prevents last-minute panic. Third, sharing worries with trusted friends, professors, or campus counselors often brings fresh perspectives and emotional support.\n\nIn brief, stress need not be our enemy. With a positive mindset and healthy habits, we can turn pressure into motivation for growth.'},

 // ======================== CET-6 Writing (10 Tasks: ce11..ce20) ========================
 {id:'ce11', exam:'cet6', kind:'哲理议论', min:150, max:200, title:'创新精神在时代变革中的核心价值',
  prompt:'Directions: For this part, you are allowed 30 minutes to write an essay on why innovation is crucial for both national competitiveness and individual career development in a rapidly changing world (150–200 words).',
  plan:['首段：立足科技变革浪潮，确立核心论点——创新是驱动国家进步与个人突围的不竭动力。','主体段：双层论证——宏观上核心技术创新决定产业竞争力（如新能源与数字科技）；微观上创新思维让青年免于被重复性工作替代。','尾段：提出培养路径——保持好奇心、敢于试错并深耕跨学科知识。'],
  sample:'In an era defined by rapid technological transformation, innovation has become the decisive engine driving both national competitiveness and personal career growth.\n\nAt the national level, breakthroughs in core technologies—ranging from renewable energy to aerospace and intelligent manufacturing—enable industries to move up the global value chain and solve pressing ecological challenges. At the individual level, routine tasks are increasingly automated, meaning that graduates equipped with creative problem-solving skills and adaptability stand out in the workplace. Conversely, clinging stubbornly to outdated routines leads inevitably to stagnation.\n\nTo cultivate an innovative mindset, we must nurture curiosity, embrace interdisciplinary learning, and view temporary failures as stepping stones toward breakthroughs. Only through continuous innovation can individuals and society thrive in an uncertain future.'},
 {id:'ce12', exam:'cet6', kind:'文化思辨', min:150, max:200, title:'传统文化保护与现代商业开发的双赢之道',
  prompt:'Directions: Some argue that commercializing traditional culture distorts its authenticity, while others believe creative commercialization keeps heritage alive. Discuss both views and state your stance (150–200 words).',
  plan:['首段：呈现关于“传统文化商业化开发是保护还是破坏”的双向争鸣，亮明“守正创新、适度开发”立场。','主体段：辩证剖析——粗制滥造确实损害文化本真，但故宫/敦煌式高水准文创能为非遗注入资金与青年关注。','尾段：归纳原则——以尊重文化内核为前提，借现代创意让传统历久弥新。'],
  sample:'Whether commercial development endangers or revitalizes traditional culture has sparked heated debate. While excessive commercialization can erode cultural authenticity, I contend that thoughtful creative development achieves a win-win outcome.\n\nAdmittedly, turning historic towns into uniform souvenir streets strips heritage of its spiritual depth. Yet isolating traditional crafts from modern markets often leaves artisans struggling financially and skills fading away. Successful examples such as museum cultural products and digital Dunhuang exhibitions prove that blending authentic craftsmanship with modern aesthetics attracts young consumers while generating sustainable funding for conservation.\n\nUltimately, preservation and innovation are complementary rather than contradictory. So long as we safeguard cultural integrity as our bottom line, creative commercialization breathes vibrant new life into ancient heritage.'},
 {id:'ce13', exam:'cet6', kind:'信息素养', min:150, max:200, title:'算法推荐时代如何打破“信息茧房”',
  prompt:'Directions: Algorithmic recommendations tailor content to our tastes, yet risk trapping users in "information cocoons." Write an essay analyzing this phenomenon and proposing how young people can maintain critical thinking (150–200 words).',
  plan:['首段：揭示短视频与资讯算法在提供精准便利的同时，容易形成“信息茧房”与认知偏狭。','主体段：深入分析危害——同质化推送强化刻板偏见、削弱深度思辨与包容心。','尾段：给出破局策略——主动跨领域深度阅读、核查多元信源、保持开放理性的批判思维。'],
  sample:'Algorithmic recommendation engines deliver personalized news and videos within seconds, yet this convenience comes with a hidden cost: trapping users inside narrow "information cocoons."\n\nWhen platforms feed us only opinions and entertainment matching our existing preferences, our cognitive horizons gradually shrink. Continuous exposure to homogeneous viewpoints reinforces prejudices, erodes empathy for diverse perspectives, and replaces deep reflection with fragmented amusement.\n\nBreaking free from algorithmic echo chambers requires conscious intellectual discipline. Young people should actively diversify their reading sources, engage with classic long-form books across unfamiliar disciplines, and verify claims carefully before jumping to conclusions. By maintaining curiosity and critical judgment, we remain masters—rather than prisoners—of digital technology.'},
 {id:'ce14', exam:'cet6', kind:'终身学习', min:150, max:200, title:'知识半衰期缩短下的终身学习能力',
  prompt:'Directions: As industries evolve faster than ever, a university degree is no longer the end of education. Write an essay on the necessity of lifelong learning and how to practice it effectively (150–200 words).',
  plan:['首段：指出知识更新加速，大学毕业并非学习的终点，而是自主终身学习的起点。','主体段：论证必要性——新兴职业不断涌现，唯有持续更新技能体系方能保持职业韧性与精神富足。','尾段：阐述践行路径——保持空杯心态、善用优质在线课程与阅读经典，知行合一。'],
  sample:'In a world where professional knowledge updates at unprecedented speed, earning a university diploma marks not the completion of education, but the starting line of lifelong learning.\n\nSkills mastered in college classrooms may become partially obsolete within a few years as emerging technologies reshape traditional industries. Professionals who stop learning risk falling behind, whereas lifelong learners continuously upgrade their expertise, adapt smoothly to career transitions, and enjoy richer intellectual lives.\n\nPracticing lifelong learning demands both humility and self-discipline. We can set aside dedicated time each week for systematic reading, leverage reputable online courses to acquire cross-disciplinary skills, and apply new insights directly to real-world work. Continuous learning keeps our minds forever young and competitive.'},
 {id:'ce15', exam:'cet6', kind:'科技伦理', min:150, max:200, title:'数字时代的个人隐私保护与便捷服务平衡',
  prompt:'Directions: Smart apps offer seamless convenience by collecting user data, yet trigger widespread privacy concerns. Discuss how society and individuals can balance digital convenience with privacy security (150–200 words).',
  plan:['首段：点明大数据时代“个性化便利”与“个人隐私安全”之间的张力。','主体段：多维剖析——数据滥用会带来诈骗与隐私泄露风险，但因噎废食拒绝数字化亦不可取。','尾段：提出三方共治——法规严惩违规采集、企业落实数据最小化原则、个人增强授权防范意识。'],
  sample:'Smart applications have made modern life remarkably effortless, from instant navigation to personalized healthcare. Nevertheless, frequent incidents of data leakage remind us that digital convenience must never come at the expense of personal privacy.\n\nUnchecked data collection exposes citizens to telecom fraud, intrusive marketing, and identity theft, undermining public trust in the digital economy. Yet rejecting digital services altogether is neither realistic nor desirable.\n\nAchieving a sound balance requires joint efforts across society. Regulators must enforce strict data-protection laws, tech companies should adhere strictly to the principle of minimal data collection, and individuals ought to review app permissions cautiously. Robust privacy safeguards form the true cornerstone of sustainable digital innovation.'},
 {id:'ce16', exam:'cet6', kind:'哲理思辨', min:150, max:200, title:'名言思辨：和而不同（Harmony in Diversity）',
  prompt:'Directions: Write an essay commenting on the classical Chinese wisdom "Harmony in diversity" (和而不同) and its relevance to teamwork and cross-cultural communication today (150–200 words).',
  plan:['首段：阐释“和而不同”哲学精髓——真正的和谐并非千篇一律，而是尊重差异、优势互补。','主体段：从团队协作与跨文化交流两个维度论证多元视角如何碰撞出更优方案并消除文明隔阂。','尾段：升华结语——以自信包容的心态倾听不同声音，共筑多元共赢的世界。'],
  sample:'The ancient Chinese maxim "Harmony in diversity" teaches a profound truth: genuine harmony thrives not on forced uniformity, but on mutual respect among diverse individuals and cultures.\n\nIn modern teamwork, groups composed of members with varied academic backgrounds and viewpoints consistently outperform homogeneous teams, because constructive debate exposes blind spots and sparks creative solutions. Likewise, in global cross-cultural exchange, appreciating different customs and values rather than imposing one single standard fosters trust and peaceful cooperation across nations.\n\nEmbracing diversity with an open and respectful mind enriches everyone involved. By seeking common ground while reserving differences, we turn variety from a source of friction into a wellspring of collective wisdom.'},
 {id:'ce17', exam:'cet6', kind:'学术品质', min:150, max:200, title:'科研与求学中的工匠精神与抵制浮躁',
  prompt:'Directions: In a fast-paced society chasing quick results, why is the spirit of craftsmanship and patience still indispensable in academic research and professional work? Write an essay of 150–200 words.',
  plan:['首段：对比当下“急功近利”浮躁风气与“十年磨一剑”工匠精神，鲜明提出专注深耕不可替代。','主体段：以基础科学突破（如青蒿素研发/大国工匠）论证任何硬核成果都需耐住寂寞、反复打磨细节。','尾段：寄语青年学子——戒骄戒躁，在专业领域脚踏实地久久为功。'],
  sample:'Amid a fast-paced culture obsessed with overnight fame and quick returns, the spirit of craftsmanship—characterized by patience, precision, and dedication—remains more indispensable than ever.\n\nTrue excellence in scientific research and engineering rarely emerges from haste. Breakthroughs such as artemisinin extraction or high-precision aerospace components required researchers to endure years of quiet experimentation and refine countless details without applause. Chasing superficial shortcuts, by contrast, breeds fragile products and academic misconduct.\n\nFor university students preparing to enter professional fields, cultivating craftsmanship means resisting impetuousness, mastering fundamental knowledge thoroughly, and holding ourselves to high standards in every assignment. Patience and perseverance ultimately outshine fleeting shortcuts.'},
 {id:'ce18', exam:'cet6', kind:'社会观察', min:150, max:200, title:'青年返乡创业与城乡协同发展',
  prompt:'Directions: More and more well-educated young people are choosing to return to smaller cities or rural hometowns to build careers. Analyze the driving forces and significance of this trend (150–200 words).',
  plan:['首段：勾勒越来越多高校毕业生返乡或在中小城市施展才华的新趋势。','主体段：分析双向动因与深远意义——政策基建完善+数字经济打破地域限制，既缓解大城市内卷又为乡村振兴注入技术活力。','尾段：总结——广阔天地大有作为，个人价值与家乡发展同频共振。'],
  sample:'While metropolises once monopolized the career ambitions of graduates, an encouraging trend has emerged: growing numbers of educated youth are returning to smaller cities and rural hometowns to build fulfilling careers.\n\nImproved high-speed transportation, digital infrastructure, and supportive entrepreneurship policies have enabled young talents to connect local industries with national markets via e-commerce and modern agriculture. For individuals, hometowns offer lower living costs and broader room to pioneer innovative projects; for society, this talent flow narrows regional disparities and injects fresh vitality into rural revitalization.\n\nSuccess is never confined to a single geographic coordinate. Wherever young people apply their knowledge to real community needs, they create lasting value.'},
 {id:'ce19', exam:'cet6', kind:'绿色发展', min:150, max:200, title:'经济发展与生态环境保护的协同共赢',
  prompt:'Directions: Write an essay refuting the outdated view that environmental protection inevitably slows economic growth, illustrating how green transformation creates sustainable prosperity (150–200 words).',
  plan:['首段：驳斥“先污染后治理”的过时观念，提出“绿水青山就是金山银山”绿色发展观。','主体段：从清洁能源新产业引擎与生态旅游长远收益两方面论证环保如何反向驱动高质量增长。','尾段：呼吁政策、企业与公众协同推进绿色转型，造福子孙后代。'],
  sample:'For decades, a short-sighted misconception held that environmental protection must be sacrificed for rapid economic growth. Practice worldwide has proven the exact opposite: ecological conservation and sustainable prosperity reinforce each other.\n\nReckless resource depletion yields only temporary gains followed by costly environmental restoration and public health crises. Conversely, investing in green transformation—such as solar energy, electric vehicles, and circular manufacturing—creates millions of high-skilled jobs and unlocks vast new markets. Meanwhile, clean rivers and lush mountains directly empower eco-tourism and modern organic agriculture.\n\nIn short, protecting nature means safeguarding productive forces. Embracing low-carbon development today secures resilient economic vitality for generations to come.'},
 {id:'ce20', exam:'cet6', kind:'沟通合作', min:150, max:200, title:'倾听的艺术在现代人际沟通中的重要性',
  prompt:'Directions: Many people focus on training eloquent speaking skills while overlooking the art of listening. Write an essay discussing why empathetic listening is vital in communication (150–200 words).',
  plan:['首段：指出人们往往热衷练习表达技巧，却忽视了“真诚倾听”才是高效沟通的基石。','主体段：剖析倾听的双重价值——准确理解对方真实诉求减少误解，同时传递尊重与共情、化解分歧。','尾段：给出实践建议——放下先入为主的打断欲，做一个善解人意的倾听者与沟通者。'],
  sample:'When striving to become effective communicators, people frequently focus on speaking persuasively while overlooking an equally vital skill: the art of attentive and empathetic listening.\n\nCommunication is inherently a two-way bridge. Without patient listening, even the most eloquent speaker may misunderstand others\' core concerns and talk past them, turning minor disagreements into unnecessary conflicts. Genuine listening, by contrast, conveys sincere respect, builds psychological trust, and uncovers shared interests beneath surface differences.\n\nTo become better communicators in study and future workplaces, we should resist the urge to interrupt prematurely, put ourselves in others\' shoes, and respond thoughtfully. Often, listening attentively speaks louder than words.'}
]

// ============================================================================
// CET-4 / CET-6 Studio UI & 15-Point Smart Graders!
// ============================================================================
let cetTab = 'cet4', activeTransIdx = 0, activeCetEssayIdx = 0

function defaultCetExamTier(){
 let k = typeof curExamKey === 'function' ? curExamKey() : 'cet4'
 return (k === 'cet6' || k === 'cet6plus') ? 'cet6' : 'cet4'
}

function cetTransDirectory(tier = null){
 if(tier) cetTab = tier
 else if(!['cet4','cet6'].includes(cetTab)) cetTab = defaultCetExamTier()
 let list = CET_TRANS.filter(x => x.exam === cetTab)
 let doneCount = list.filter(x => P.progress[x.id]).length
 page('directory',
  bar('四六级段落汉译英', 'training()', pill('已完成 ' + doneCount + '/' + list.length)) +
  '<div class="scroll">' +
   '<div class="tabs" style="margin-bottom:10px">' +
    btn('📘 四级汉译英 (15篇)', "cetTransDirectory('cet4')", 'small ' + (cetTab === 'cet4' ? 'active' : '')) +
    btn('📙 六级汉译英 (15篇)', "cetTransDirectory('cet6')", 'small ' + (cetTab === 'cet6' ? 'active' : '')) +
   '</div>' +
   '<div class="paper list">' +
    cap((cetTab === 'cet4' ? '大学英语四级 · 140–170 字中国文化与发展段落' : '大学英语六级 · 170–220 字深度人文科技段落') + ' · 15 分制智能核分') +
    list.map((item, i) => {
     let idx = CET_TRANS.indexOf(item), draftWords = P.drafts[item.id] ? wc(P.drafts[item.id]) : 0
     return btn(
      '<b class="disc d' + (i % 4) + '">' + (P.progress[item.id] ? ic('tick') : pad(i + 1)) + '</b>' +
      '<span><b>' + esc(item.title) + '</b> <small style="display:inline;color:#0d7490">[' + esc(item.topic) + ']</small>' +
      '<small>' + esc(item.zh.slice(0, 34)) + '…' + (draftWords ? ' · 已译 ' + draftWords + ' 词' : '') + '</small></span>' +
      ic('next', 16),
      'openCetTrans(' + idx + ')', 'entry task'
     )
    }).join('') +
   '</div>' +
  '</div>', training, 'dusk')
}

function openCetTrans(idx){
 let item = CET_TRANS[idx]; if(!item) return
 activeTransIdx = idx
 let is6 = item.exam === 'cet6', lenSec = 1800
 writer = {q: item, len: lenSec, min: is6 ? 52 : 42, running: false, remain: lenSec}
 page('essay',
  bar((is6 ? '六级' : '四级') + '汉译英', "cetTransDirectory('" + item.exam + "')", pill('15 分制')) +
  '<div class="scroll"><div class="paper writing">' +
   '<div class="row"><b id="count">0 词</b>' + btn(ic('clock', 16) + '<span id="essayClock">30:00 计时</span>', 'toggleTimer()', 'small') + '</div>' +
   '<h3 style="margin:8px 0 6px;color:#0f4871">' + esc(item.title) + '</h3>' +
   '<div class="data" style="font-size:14.5px;line-height:1.72;color:#183854">' + esc(item.zh) + '</div>' +
   '<textarea id="draft" placeholder="请在此输入你的英文段落翻译（建议 ' + (is6 ? '100–160' : '75–130') + ' 词，本机自动保存草稿）…" autocomplete="off" spellcheck="false"></textarea>' +
   '<div class="row"><small id="saved">草稿自动保存</small>' +
    btn('🎯 15分制译点智能核分', 'auditCetTrans()', 'small active') +
   '</div>' +
   '<div id="insights"></div>' +
   '<details><summary>💡 展开核心得分词块提示（共 ' + item.vocab.length + ' 处）</summary>' +
    '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">' +
     item.vocab.map(([enAlts, zhLbl]) => '<span class="pill" style="background:#e8f4fa;color:#0e4870;border-color:#b8d9ec;font-size:12px">' + esc(zhLbl) + '：<b>' + esc(enAlts.split('|')[0]) + '</b></span>').join('') +
    '</div>' +
   '</details>' +
   '<details><summary>📖 参考满分译文 · ' + wc(item.ref) + ' 词</summary>' +
    '<div class="row" style="margin-bottom:8px"><small>示范朗读</small>' + btn(ic('sound', 15) + ' <span id="sampleSay">朗读译文</span>', 'saySample(CET_TRANS[activeTransIdx].ref, 0.93)', 'small') + '</div>' +
    '<div class="sample">' + esc(item.ref) + '</div>' +
   '</details>' +
   btn('✓ 完成本篇翻译并领奖（+25金币 +35圣水）', 'finishCetTrans()', 'action shine', 'style="margin-top:12px"') +
  '</div></div>', () => cetTransDirectory(item.exam), 'night')

 let draft = $('#draft'); draft.value = P.drafts[item.id] || ''
 const recount = () => {
  $('#count').textContent = '已译 ' + wc(draft.value) + ' 词（建议 ≥' + writer.min + ' 词）'
  $('#saved').textContent = draft.value ? '草稿已自动保存' : '本机自动保存'
 }
 recount()
 draft.oninput = () => { P.drafts[item.id] = draft.value; save(); recount(); $('#insights').innerHTML = '' }
}

function gradeCetTranslationData(text, item){
 let low = text.toLowerCase(), nWords = wc(text), refN = wc(item.ref)
 let hits = [], misses = []
 for(let [alts, zhLbl] of item.vocab){
  let opts = alts.toLowerCase().split('|')
  let matched = opts.some(phrase => {
   let stem = phrase.trim().replace(/(ing|ed|s)$/, '')
   return stem.length >= 3 && low.includes(stem)
  })
  if(matched) hits.push([alts.split('|')[0], zhLbl])
  else misses.push([alts.split('|')[0], zhLbl])
 }
 // Grammar & syntactic variety checks
 let hasClause = /\b(which|that|who|where|whose|while|although|whereas)\b/i.test(text)
 let hasParticiple = /(?:,\s*[a-z]+ing\b|^\s*[a-z]+ed\b|\bnot only\b|\bas well as\b)/im.test(text)
 let hasPassive = /\b(is|are|was|were|been)\s+[a-z]+(ed|en|wn|lt)\b/i.test(text)
 let sents = text.split(/[.!?]+/).filter(s => wc(s) >= 4).length

 let lenRatio = clamp(nWords / Math.max(55, refN * 0.78), 0, 1.12)
 let chunkScore = (hits.length / Math.max(1, item.vocab.length)) * 7.2
 let lenScore = Math.min(4.0, lenRatio * 3.8)
 let synScore = (hasClause ? 1.5 : 0.4) + (hasParticiple ? 1.3 : 0.3) + (hasPassive ? 1.0 : 0.3)
 let raw15 = clamp(Math.round((chunkScore + lenScore + Math.min(3.8, synScore)) * 2) / 2, 1, 15)
 if(nWords < 25) raw15 = Math.min(raw15, 4.5)
 let std106 = Math.round((raw15 / 15) * 106.5)
 return {raw15, std106, nWords, sents, hits, misses, hasClause, hasParticiple, hasPassive}
}

function auditCetTrans(){
 let item = CET_TRANS[activeTransIdx], t = ($('#draft')?.value || '').trim()
 if(wc(t) < 8) return notice('请先输入至少一句话的英文译文再进行智能核分')
 let g = gradeCetTranslationData(t, item)
 let tierLbl = g.raw15 >= 13 ? '一档优等译文' : g.raw15 >= 10 ? '二档良好译文' : g.raw15 >= 7 ? '三档达标译文' : '待补充核心信息'
 $('#insights').innerHTML =
  '<div class="data" style="border:1.5px solid #0e7490;background:#f0fdfa;margin-top:8px">' +
   '<div class="row"><b>🎯 预估得分：' + g.raw15 + ' / 15 分（折算 ' + g.std106 + ' / 106.5 分）</b><span class="pill" style="min-height:22px;padding:1px 8px;font-size:11.5px;background:#0e7490">' + tierLbl + '</span></div>' +
   '<p style="margin:6px 0;font-size:13px">共 ' + g.nWords + ' 词 · ' + g.sents + ' 个完整句 · 命中核心译点 <b>' + g.hits.length + '/' + item.vocab.length + '</b> 处</p>' +
   (g.hits.length ? '<div style="margin:4px 0"><small style="color:#06763f;font-weight:bold">✓ 已精准译出：</small>' + g.hits.map(([en, zh]) => '<span class="examBadge b4">' + esc(zh) + ' (' + esc(en) + ')</span>').join(' ') + '</div>' : '') +
   (g.misses.length ? '<div style="margin:6px 0"><small style="color:#b45309;font-weight:bold">💡 可补充升级的高分表达：</small>' + g.misses.map(([en, zh]) => '<span class="examBadge bi">' + esc(zh) + ' → ' + esc(en) + '</span>').join(' ') + '</div>' : '') +
   '<small style="display:block;color:#355670;margin-top:6px">句法诊断：' +
    (g.hasClause ? '✓ 含复合从句 ' : '· 建议加入 which/that 定语或状语从句整合短句 ') +
    (g.hasParticiple ? '✓ 含分词/递进亮眼结构 ' : '· 可尝试 -ing 分词伴随或 not only...but also 句式 ') +
    (g.hasPassive ? '✓ 含地道被动语态' : '') +
   '</small>' +
  '</div>'
 $('#insights').scrollIntoView({block:'center', behavior:'smooth'})
}

function finishCetTrans(){
 let item = CET_TRANS[activeTransIdx], t = ($('#draft')?.value || '').trim()
 if(wc(t) < Math.floor(writer.min * 0.65)) return notice('请至少翻译 ' + Math.floor(writer.min * 0.65) + ' 个英文词再提交完成哦')
 auditCetTrans()
 if(!P.progress[item.id]){
  P.progress[item.id] = 1
  P.money += 25
  if(typeof ensureClash === 'function'){ let C = ensureClash(); C.elixir = Math.min(clashMaxElixir(), C.elixir + 35) }
  if(typeof grantGrowth === 'function') grantGrowth(35, 1); else P.xp += 35
  save(); fx('win')
  notice('🎉 首次完成汉译英！🪙 +25 金币 · 💜 +35 圣水 · 经验 +35')
 } else {
  save(); fx('good'); notice('译文与诊断已更新保存！')
 }
}

// ============================================================================
// CET-4 & CET-6 Writing Cabin (20 Prompts + 15-Point Rubric & VOCAB8 Detector!)
// ============================================================================
function cetEssayDirectory(tier = null){
 if(tier === 'ielts') return directory('e', 1)
 if(tier) cetTab = tier
 else if(!['cet4','cet6'].includes(cetTab)) cetTab = defaultCetExamTier()
 let list = CET_ESSAYS.filter(x => x.exam === cetTab)
 let doneCount = list.filter(x => P.progress[x.id]).length
 page('directory',
  bar('写作室 · 四六级与雅思', 'training()', pill('已完成 ' + doneCount + '/' + list.length)) +
  '<div class="scroll">' +
   '<div class="tabs" style="margin-bottom:10px">' +
    btn('📘 四级写作 (10套)', "cetEssayDirectory('cet4')", 'small ' + (cetTab === 'cet4' ? 'active' : '')) +
    btn('📙 六级写作 (10套)', "cetEssayDirectory('cet6')", 'small ' + (cetTab === 'cet6' ? 'active' : '')) +
    btn('🎓 雅思 Task 1&2', "directory('e',1)", 'small') +
   '</div>' +
   '<div class="paper list">' +
    cap((cetTab === 'cet4' ? '大学英语四级写作 · 120–180 词 · 30 分钟' : '大学英语六级写作 · 150–200 词 · 30 分钟') + ' · 15 分制智能批改') +
    list.map((item, i) => {
     let idx = CET_ESSAYS.indexOf(item), draftWords = P.drafts[item.id] ? wc(P.drafts[item.id]) : 0
     return btn(
      '<b class="disc d' + (i % 4) + '">' + (P.progress[item.id] ? ic('tick') : pad(i + 1)) + '</b>' +
      '<span><b>' + esc(item.title) + '</b> <small style="display:inline;color:#0d7490">[' + esc(item.kind) + ']</small>' +
      '<small>' + esc(item.prompt.slice(12, 68)) + '…' + (draftWords ? ' · 已写 ' + draftWords + ' 词' : '') + '</small></span>' +
      ic('next', 16),
      'openCetEssay(' + idx + ')', 'entry task'
     )
    }).join('') +
   '</div>' +
  '</div>', training, 'dusk')
}

function openCetEssay(idx){
 let item = CET_ESSAYS[idx]; if(!item) return
 activeCetEssayIdx = idx
 let is6 = item.exam === 'cet6', lenSec = 1800
 writer = {q: item, len: lenSec, min: item.min, running: false, remain: lenSec}
 page('essay',
  bar((is6 ? '六级' : '四级') + '写作', "cetEssayDirectory('" + item.exam + "')", pill('15 分制')) +
  '<div class="scroll"><div class="paper writing">' +
   '<div class="row"><b id="count"></b>' + btn(ic('clock', 16) + '<span id="essayClock">30:00 计时</span>', 'toggleTimer()', 'small') + '</div>' +
   '<h3 style="margin:8px 0 4px;color:#0f4871">' + esc(item.title) + '</h3>' +
   '<p class="english" style="margin-top:4px">' + esc(item.prompt) + '</p>' +
   '<textarea id="draft" placeholder="在此撰写英文作文（目标 ' + item.min + '–' + item.max + ' 词，草稿实时保存在本机）…" autocomplete="off" spellcheck="false"></textarea>' +
   '<div class="row"><small id="saved">已保存</small>' + btn('🎯 15分制四维批改', 'auditCetEssay()', 'small active') + '</div>' +
   '<div id="insights"></div>' +
   '<details><summary>🧭 三段式黄金提纲</summary><ol>' + item.plan.map(p => '<li>' + esc(p) + '</li>').join('') + '</ol></details>' +
   '<details><summary>🌟 高分参考范文 · ' + wc(item.sample) + ' 词</summary>' +
    '<div class="row" style="margin-bottom:8px"><small>范文跟读</small>' + btn(ic('sound', 15) + ' <span id="sampleSay">朗读范文</span>', 'saySample(CET_ESSAYS[activeCetEssayIdx].sample, 0.93)', 'small') + '</div>' +
    '<div class="sample">' + esc(item.sample) + '</div>' +
   '</details>' +
   btn('✓ 完成自评并领奖（+30金币 +40圣水）', 'finishCetEssay()', 'action shine', 'style="margin-top:12px"') +
  '</div></div>', () => cetEssayDirectory(item.exam), 'night')

 let draft = $('#draft'); draft.value = P.drafts[item.id] || ''
 const recount = () => {
  $('#count').textContent = wc(draft.value) + ' / ' + item.min + '–' + item.max + ' 词'
  $('#saved').textContent = draft.value ? '草稿已自动保存' : '本机自动保存'
 }
 recount()
 draft.oninput = () => { P.drafts[item.id] = draft.value; save(); recount(); $('#insights').innerHTML = '' }
}

let _vocab8WordMap = null
function getVocab8Lookup(){
 if(_vocab8WordMap) return _vocab8WordMap
 _vocab8WordMap = new Map()
 if(typeof VOCAB8 !== 'undefined'){
  for(let w of VOCAB8) _vocab8WordMap.set(w.en.toLowerCase(), w)
 }
 return _vocab8WordMap
}

function auditCetEssay(){
 let item = CET_ESSAYS[activeCetEssayIdx], t = ($('#draft')?.value || '').trim()
 let n = wc(t)
 if(!n) return notice('请先写一段英文再进行四维批改')
 let paras = t.split(/\n+/).filter(x => wc(x) >= 6).length
 let rawTokens = (t.toLowerCase().match(/[a-z]{4,}/g) || [])
 let uniq = [...new Set(rawTokens)]
 let vMap = getVocab8Lookup()
 let advWords = []
 for(let tok of uniq){
  let hit = vMap.get(tok) || vMap.get(tok.replace(/(ing|ed|es|s)$/, ''))
  if(hit && (hit.level >= 2 || (hit.mask & 2))){
   advWords.push(hit.en)
  }
 }
 let connectors = (t.match(/\b(however|therefore|moreover|furthermore|nevertheless|consequently|on the one hand|on the other hand|in conclusion|admittedly|conversely|for instance)\b/gi) || [])
 let clauses = (t.match(/\b(which|that|who|where|although|whereas|while|whether|not only)\b/gi) || [])

 let lenPts = n >= item.min ? 4.0 : (n / item.min) * 3.6
 let paraPts = (paras >= 3 && paras <= 5) ? 2.5 : (paras >= 2 ? 1.6 : 0.8)
 let lexPts = Math.min(4.5, 1.2 + advWords.length * 0.28)
 let cohPts = Math.min(4.0, 0.8 + new Set(connectors.map(x => x.toLowerCase())).size * 0.75 + Math.min(1.6, clauses.length * 0.35))
 let score15 = clamp(Math.round((lenPts + paraPts + lexPts + cohPts) * 2) / 2, 1.5, 15)
 if(n < 40) score15 = Math.min(score15, 5)
 let std106 = Math.round((score15 / 15) * 106.5)
 let bandName = score15 >= 13.5 ? '14分档（切题透彻·用词闪光）' : score15 >= 10.5 ? '11分档（条理清晰·表达得体）' : score15 >= 7.5 ? '8分档（基本切题·可升级词句）' : '5分档（建议扩充篇幅与衔接）'

 $('#insights').innerHTML =
  '<div class="data" style="border:1.5px solid #0e7490;background:#f0fdfa;margin-top:8px">' +
   '<div class="row"><b>🎯 四六级智能估分：' + score15 + ' / 15 分（折算 ' + std106 + ' / 106.5 分）</b></div>' +
   '<small style="color:#0d7490;font-weight:bold;display:block;margin:3px 0 6px">' + bandName + ' · 共 ' + paras + ' 段 ' + n + ' 词 · 衔接词 ' + connectors.length + ' 处 · 复合从句 ' + clauses.length + ' 处</small>' +
   (advWords.length ? '<div style="margin:4px 0"><small style="color:#06763f;font-weight:bold">🌟 检测到的大纲核心/进阶亮点词（' + advWords.length + ' 个）：</small>' + advWords.slice(0, 12).map(w => '<span class="examBadge b6">' + esc(w) + '</span>').join(' ') + '</div>' : '<small style="display:block;color:#b45309">💡 建议多运用四六级核心动词与学术形容词替代 good/many/very 等基础词。</small>') +
   (paras < 3 ? '<small style="display:block;color:#b45309;margin-top:4px">💡 段落建议：四六级作文推荐采用清晰的「首段引出观点 → 主体段展开论证 → 尾段总结建议」三段式结构。</small>' : '') +
  '</div>'
 $('#insights').scrollIntoView({block:'center', behavior:'smooth'})
}

function finishCetEssay(){
 let item = CET_ESSAYS[activeCetEssayIdx], t = ($('#draft')?.value || '').trim()
 let reqMin = Math.min(item.min, Math.max(90, wc(item.sample) - 15))
 if(wc(t) < reqMin) return notice('还差 ' + (reqMin - wc(t)) + ' 词达到建议字数下限（' + reqMin + ' 词）')
 auditCetEssay()
 if(!P.progress[item.id]){
  P.progress[item.id] = 1
  P.money += 30
  if(typeof ensureClash === 'function'){ let C = ensureClash(); C.elixir = Math.min(clashMaxElixir(), C.elixir + 40) }
  if(typeof grantGrowth === 'function') grantGrowth(40, 1); else P.xp += 40
  save(); fx('win')
  notice('🎉 完成四六级写作！🪙 +30 金币 · 💜 +40 圣水 · 经验 +40')
 } else {
  save(); fx('good'); notice('作文与批改结果已保存！')
 }
}
