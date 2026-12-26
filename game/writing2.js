// Original practice set. Load after write.js. All places and datasets in the tasks are illustrative.
(() => {
  'use strict'
  function item(n,level,tag,text,q,opts,a,why) {
    window.WRITE.push({id:'w'+n,level,tag,text,q,opts,a,why})
  }

  item(55,1,"年份表达",
    "The number of applicants increased from 900 to 1,350 ___ 2011 and 2016.",
    "补全时间范围。",
    ["during","from","between"],2,
    "两个年份用 and 连接，前面配 between。若写 from，后面的 and 也要换成 to。")
  item(56,1,"统计单位",
    "The vertical axis is labelled ‘Output in thousands of tonnes’. The bar for copper reaches 7.5.",
    "如何把图中的铜产量写进正文？",
    ["Copper output was 7,500 tonnes.","Copper output stood at 750 tonnes.","Output reached 7.5 million tonnes of copper."],0,
    "纵轴的一个单位代表一千吨。7.5 乘以 1,000 是 7,500，写出完整数值之后单位只保留 tonnes。")
  item(57,1,"年龄分组",
    "Adult museum visitors\n18–29 years — 28%\n30–44 years — 33%\n45–59 years — 21%\n60 years and over — 18%",
    "要准确报告人数最多的年龄组，应选哪句？",
    ["The majority of adults were 30 to 44 years old.","Adults aged 30 to 44 formed the largest single group.","Adults over 44 made up less than a quarter of visitors."],1,
    "33% 在各组中最高，但未过半，不能写 the majority。45 岁及以上两组合计为 39%。")
  item(58,1,"排名与并列",
    "Share of new tenancies by property type\nFlats 42% · Houses 24% · Rooms 24% · Other 10%",
    "哪句最准确地报告第二名？",
    ["Rooms ranked just above houses.","Houses were the second most common type, followed by rooms.","Houses and rooms were joint second, at 24% each."],2,
    "joint second 表示并列第二。each 指明两类各占 24%，避免让人误读成合计占比。")
  item(59,1,"介词搭配",
    "There was a considerable increase ___ the price of wheat, amounting to £35 per tonne.",
    "空格后接发生变化的指标，应选哪个介词？",
    ["in","of","to"],0,
    "an increase in the price 指价格这个指标上升。增量可另写成 an increase of £35 per tonne。")
  item(60,1,"分数与比例",
    "48 of the 64 seats on a coach were occupied.",
    "选择与原数据完全相符的分数表达。",
    ["Two thirds of the seats were taken.","Three quarters of the seats were taken.","One quarter of the seats were taken."],1,
    "48/64 约分得到 3/4。可以写 three quarters of the seats，也可以反过来写 one in four seats was empty。")
  item(61,1,"终点与起点",
    "By 2018, the price of a monthly pass had fallen by £12 to £48.",
    "把原句换成完整的起止值，哪句正确？",
    ["The price dropped from £60 to £48.","The price fell from £48 to £36.","The price went down from £48 to £12."],0,
    "终值是 48，降幅是 12，初值应为 60。读到 by 和 to 同时出现时，先找终点再反推起点。")
  item(62,1,"主动与被动",
    "The line graph ___ changes in the amount of electricity used by a small factory.",
    "以图表为主语介绍内容，应用哪种形式？",
    ["is shown","showing","shows"],2,
    "图表展示变化，用一般现在时 shows。被动写法需改变主语，如 Changes in electricity use are shown in the graph。")
  item(63,1,"有无变化",
    "The factory produced 1,400 tyres in each of the first four months of the year.",
    "哪句以 remain 准确转述？",
    ["Output remained on 1,400 tyres in total.","Monthly output remained constant at 1,400 tyres.","Output remained steadily by 1,400 tyres."],1,
    "remain 是系动词，后接形容词 constant，具体水平用 at。每月产量和四个月总产量不能混为一谈。")
  item(64,1,"过去与现在",
    "The map compares a village in 1980 with the village today. A cinema occupied the south-west corner in 1980. A clinic stands there now.",
    "哪句正确交代了从过去到现在的变化？",
    ["A cinema will be built on the site of the clinic.","The clinic in the south-west corner has been replaced by a cinema.","A clinic now stands on the former site of the cinema."],2,
    "former site 表示原址。现在是诊所，旧时是电影院。原图并未说明建筑是否直接改建，stands on the former site 较稳妥。")
  item(65,1,"工序指代",
    "Fresh apples are washed and crushed. The resulting pulp is pressed to extract juice.",
    "下列哪个表达准确指代 the resulting pulp？",
    ["The material produced by crushing the apples","The liquid collected after pressing","The water used to wash the fruit"],0,
    "在压榨之前先得到果泥，因此 pulp 是碾碎后的物料。用 the resulting 加名词可以承接上一道工序的产物。")
  item(66,1,"可数名词",
    "Firms are using ___ packaging and sending out ___ printed invoices.",
    "要分别表达包装材料和纸质发票减少，应如何填空？",
    ["fewer / less","less / fewer","a few / a little"],1,
    "packaging 指包装材料总量，搭配 less。invoices 是可数复数，搭配 fewer。写作时先看数据在量什么。")
  item(67,1,"限定词",
    "___ of the two schemes has a separate budget.",
    "要表达两项方案各有独立预算，哪一项正确？",
    ["Each","Both","All"],0,
    "Each of 后接复数名词短语，但作主语时谓语用单数 has。若以 Both 开头，动词需改为 have。")
  item(68,1,"表达目的",
    "The city installed drinking fountains ___ visitors could refill their bottles.",
    "选出可直接引导目的从句的表达。",
    ["in order to","so as to","so that"],2,
    "visitors could refill 是完整主谓结构，可用 so that 引导。in order to 和 so as to 后应接动词原形。")
  item(69,1,"词序",
    "The report examines ___.",
    "哪一项可作为完整的间接疑问从句？",
    ["why do graduates leave the region","why graduates leave the region","why leave graduates the region"],1,
    "嵌入 examines 后的从句用陈述语序。直接问句 Why do graduates leave ...? 放进正文时去掉助动词 do。")
  item(70,1,"句间边界",
    "The fare is low. The service runs only twice a day.",
    "把两句并成一句，哪项结构完整且标点正确？",
    ["The fare is low, the service runs only twice a day.","Although the fare is low, but the service runs only twice a day.","The fare is low, but the service runs only twice a day."],2,
    "两个独立分句可用逗号加 but 连接。若用 Although 引导让步从句，主句前不再加 but。")
  item(71,1,"因果句式",
    "Many residents now cycle to the station ___ the shortage of parking spaces.",
    "空格后是原因名词短语，应选哪项？",
    ["because of","because","as a result that"],0,
    "because of 后接名词短语。若想用 because，可写 because parking spaces are scarce。")
  item(72,1,"正式措辞",
    "A lot of people think the council ought to do something about the buses.",
    "已知问题是高峰期班次不足，哪一改写既具体又保留了提议的语气？",
    ["Everyone knows that the buses are a complete disaster.","Many residents believe the council should increase the frequency of peak-hour buses.","The council has already increased the number of bus routes."],1,
    "many 保留原范围，should 表示建议，frequency 精确说明要增加的是发车频率。线路增加和班次增加含义不同。")
  item(73,1,"审题对象",
    "Should employers pay for language courses for staff who deal with overseas clients?",
    "哪句直接回应题目里的付费责任？",
    ["Learning a foreign language takes considerable effort.","Overseas clients may appreciate receiving information in their own language.","Employers should cover tuition when language skills are required for a role."],2,
    "问题问谁应承担费用。cover tuition 点出具体责任，when 从句界定雇主付费的条件。")
  item(74,1,"程度限制",
    "Some residents find the new ticket machines difficult to use.",
    "改写时哪句没有扩大人群或加重问题？",
    ["Operating the new machines poses a challenge for some residents.","None of the residents can operate the new machines.","Most residents refuse to use the new ticket machines."],0,
    "pose a challenge 对应有困难。注意 some、none、most 的范围差异，使用困难也不能推成主动拒绝。")
  item(75,1,"提出对策",
    "A town has enough sports facilities, but many low-income families cannot afford the monthly membership charge.",
    "哪项建议最直接针对所述障碍？",
    ["Build a new stadium outside the town.","Offer reduced membership fees to families on low incomes.","Advertise the opening times of the sports halls."],1,
    "瓶颈在价格。减免目标人群的会费会直接降低支出，扩建或宣传没有触及收费问题。")
  item(76,1,"主题句选择",
    "A village pharmacy may close before commuters get home. The local post office may shut at lunchtime, when people finally have a break from work.",
    "哪句能同时概括两个例子？",
    ["Many rural services charge high prices.","Workers often move to cities in search of better pay.","Local opening hours can make essential services hard for workers to access."],2,
    "两例共同指向营业时间与工作安排冲突。主题句要覆盖整段，又不能把未出现的价格或迁居原因带进来。")
  item(77,1,"段内递进",
    "Home insulation reduces heat loss in winter. ___, it can help rooms stay cooler in summer.",
    "要补充第二项好处，哪个连接语最合适？",
    ["In addition","On the contrary","Instead"],0,
    "两句是并列优势，用 In addition。On the contrary 用来纠正相反的判断，Instead 表示替代。")
  item(78,1,"指代衔接",
    "Some landlords now ask for six months’ rent in advance. ___ can prevent new graduates from renting a flat.",
    "要清楚回指整项要求，同时符合句意，应选哪项？",
    ["These graduates","This upfront payment","These six landlords"],1,
    "This upfront payment 把预付半年房租概括为一笔预付款。用指示词加准确名词，读者无需猜测 this 指什么。")
  item(79,1,"立场强度",
    "The writer supports helmet rules for children but would let adults decide for themselves.",
    "哪句对应这一立场？",
    ["Helmet use should be compulsory for children and optional for adults.","All riders should be required to wear helmets.","No rider should have a legal obligation to wear a helmet."],0,
    "compulsory 与 optional 区分强制和自选。表达部分赞同时说清适用对象，避免用 all 或 no 抹去例外。")
  item(80,1,"逻辑主语",
    "By sharing a studio, young artists can reduce their rent.",
    "如何改写，既保留省钱的主体，也保留省钱的方式？",
    ["Charging artists rent makes studios affordable.","Young artists reduce their rent by letting studios stand empty.","Sharing a studio can lower rental costs for young artists."],2,
    "动名词短语 Sharing a studio 直接作主语，for young artists 保留受益对象，can 也保留了原句的可能性。")
  item(81,1,"动词搭配",
    "The scheme is designed to prevent useful equipment ___ in landfill.",
    "哪项能把“避免设备最终进入填埋场”补充完整？",
    ["to end up","from ending up","from end up"],1,
    "常用结构是 prevent A from doing B。from 是介词，随后用 ending，end up 表示最终处于某种状态。")
  item(82,1,"单复数回指",
    "A shortage of affordable flats is forcing workers to live further away. ___ also makes it harder for local firms to recruit.",
    "如果第二句继续谈供给短缺，哪项合适？",
    ["They","These flats","This shortage"],2,
    "第二句要承接的原因是 shortage，单数主语与 makes 一致。复数 flats 容易分散注意力。")
  item(83,1,"避免空泛",
    "The paragraph is about how shade at bus stops helps older passengers in summer.",
    "哪一句最能把笼统的 helpful 展开？",
    ["A roof gives older passengers a place to wait out of the direct sun on hot afternoons.","Many people have different opinions about bus shelters.","Shade has a significant impact on society in several ways."],0,
    "从“对谁、在何时、通过什么设施受益”补细节。direct sun 与 roof 直接说明遮阳设施怎样帮到乘客。")
  item(84,1,"条件范围",
    "Online classes are convenient for workers who have a reliable internet connection.",
    "哪一转述避免把有条件的优势说成普遍规律？",
    ["Every worker finds studying online convenient.","Workers with dependable internet access can benefit from the flexibility of online classes.","Online classes ensure that workers have reliable internet access."],1,
    "with dependable internet access 保留了网络条件。原句说在该条件下可能受益，未声称课程本身能提供网络。")

  item(85,2,"绝对与相对",
    "New business registrations\nNorth — 800 in 2012, 1,000 in 2022\nSouth — 300 in 2012, 450 in 2022",
    "哪一项同时写对了增量和增幅的排名？",
    ["The north recorded the larger numerical gain, but the south grew faster in percentage terms.","Registrations rose more in the south by both measures.","Both regions added 200 registrations, although the north grew more rapidly."],0,
    "北部增加 200，增幅 25%。南部增加 150，增幅 50%。numerical gain 和 in percentage terms 标明了两种尺度。")
  item(86,2,"区间比较",
    "The cheapest hotel rooms in Lakeport cost between £70 and £95 per night. In Birch Bay the equivalent range is £85 to £110.",
    "只凭区间，哪种表述一定正确？",
    ["Every Lakeport room costs less than every comparable room in Birch Bay.","The two ranges overlap between £85 and £95.","The average room in Birch Bay costs exactly £15 more."],1,
    "区间交集为 £85 至 £95。端点都相差 £15，不能据此确定两地平均价也相差 £15。")
  item(87,2,"频率转换",
    "During a 28-day period a collection service ran once every seven days in Mayfield and once every four days in Brook.",
    "两地按上述间隔规律运行，哪句正确？",
    ["Mayfield had seven collections and Brook had four.","Collections were twice as frequent in Brook as in Mayfield.","Brook had seven collections compared with four in Mayfield."],2,
    "运行间隔越短，次数越多。28 ÷ 4 = 7，28 ÷ 7 = 4，频次之比是 7 比 4，并未达到两倍。")
  item(88,2,"倍数与增量",
    "In 2015 a solar farm produced 24 GWh. This figure had trebled by 2020.",
    "若改用增量表达，应写哪句？",
    ["Output increased by 48 GWh in five years.","Output increased by 72 GWh in five years.","Output increased to 48 GWh in five years."],0,
    "treble 表示变为原值的三倍，终值为 72。增量应扣除起点 24，因此是 by 48 GWh。")
  item(89,2,"累计与单期",
    "Total number of trees planted since the project began\nEnd of Year 1 — 350\nEnd of Year 2 — 810\nEnd of Year 3 — 1,060",
    "哪句正确报告最后一年的新增数？",
    ["Planting accelerated, with 1,060 new trees in Year 3.","The project added 710 trees during Year 3.","A further 250 trees were planted in the third year."],2,
    "since the project began 表明这是累计数据。最后一年新增 1,060 减 810 共 250 棵，少于第二年的 460 棵。")
  item(90,2,"不同分母",
    "In 2019, 35% of female employees and 40% of male employees commuted by rail. No staff numbers are given.",
    "哪一比较得到数据的支持？",
    ["More men than women travelled by rail.","The rate of rail use was five percentage points higher among men.","Men made up 40% of all rail commuters."],1,
    "原图分别以全体女员工和全体男员工为分母。可比较组内比例，缺少两组总人数时不能换成乘车人数或乘客构成。")
  item(91,2,"概述筛选",
    "Households with fixed broadband\n2008 — City 76%, Rural 28%\n2014 — City 85%, Rural 59%\n2020 — City 93%, Rural 87%",
    "哪一概述兼顾走势与差距？",
    ["Access expanded in both areas, with rural households closing much of the gap.","Rural access surpassed urban access by the end of the period.","The gap remained broadly unchanged as both rates rose."],0,
    "城乡差距依次为 48、26 和 6 个百分点。closing much of the gap 表示明显缩小，仍保留最后 6 个百分点的差距。")
  item(92,2,"排名变化",
    "Share of total hours of volunteer work\n2010 — Sport 35%, Arts 25%, Care 40%\n2020 — Sport 30%, Arts 38%, Care 32%",
    "只依据两次排序，哪句成立？",
    ["Care fell from first to last.","Sport retained second place.","The arts moved from last place to first."],2,
    "Arts 从 25% 上升至 38%，由第三升至第一。Care 退至第二，Sport 退至第三。宜说 share of hours，不能直接推断志愿者人数。")
  item(93,2,"地图细节",
    "An east–west road runs through a park. An old tennis court north of the road has become a garden. A second court south of the road is still in use.",
    "哪一描述不遗漏原有设施的保留情况？",
    ["Both tennis courts have been converted into gardens.","The northern court has given way to a garden, while the southern one remains in use.","The southern court has been moved to the north side of the road."],1,
    "give way to 表示被其他用途取代。the southern one 用 one 回指 court，while 将改建和保留放在一起比较。")
  item(94,2,"循环流程",
    "A plant washes reusable crates, checks them for cracks and returns intact crates to growers. Damaged crates go to a separate recycling facility.",
    "哪句准确表示检查后的去向？",
    ["Following inspection, only undamaged crates are sent back to growers.","All inspected crates return to growers before being recycled.","Cracked crates are returned to growers for a second wash."],0,
    "检查是分流点，intact 对应 undamaged。流程图出现岔路时，说明什么条件决定下一步比简单罗列动词更清楚。")
  item(95,2,"被动语态",
    "The plans show that a new footpath will run along the canal once the old fence ___.",
    "要表达“旧围栏拆除后”，哪项最合适？",
    ["will remove","had removed","has been removed"],2,
    "围栏承受拆除动作，需要被动。once 引导表示将来的时间从句，可用现在完成时突出先完成拆除。")
  item(96,2,"多阶段描述",
    "Number of daily visitors\nMonday 480 · Tuesday 360 · Wednesday 390 · Thursday 460 · Friday 470",
    "哪句精确地描述了低谷之后的恢复程度？",
    ["Visitor numbers recovered fully on Thursday.","After hitting a low on Tuesday, attendance recovered to just below Monday’s level by Friday.","Attendance remained at its lowest point until Friday."],1,
    "周二最低为 360，此后连续回升，周五仍比周一低 10。just below 准确表达接近原水平但尚未完全恢复。")
  item(97,2,"比较句省略",
    "The cost of maintaining the old line exceeded ___ a replacement.",
    "如果比较“维护旧线的费用”和“建造新线的费用”，哪项能准确补全？",
    ["that of building","those of building","which building"],0,
    "that 指代单数 cost，of building a replacement 对应前面的 of maintaining the old line。复数 those 会与代替对象不匹配。")
  item(98,2,"倍数近似",
    "A station handled 390,000 passengers in July and 810,000 in August.",
    "从七月到八月，哪一表述最贴近数据？",
    ["Passenger numbers fell just short of doubling.","Passenger numbers increased by exactly 200%.","Passenger numbers slightly more than doubled."],2,
    "390,000 的两倍是 780,000，实际为 810,000，略多于两倍。increased by 200% 意味着终值会达到原值的三倍。")
  item(99,2,"收入与利润",
    "A theatre sold 4,000 tickets at £20 each in June and 5,000 at £18 each in July. No costs are reported.",
    "哪一句避免把销售额与利润混在一起？",
    ["Profit rose by £10,000 despite lower prices.","Ticket revenue grew by £10,000 despite a lower price per ticket.","The theatre lost £2 on every ticket sold in July."],1,
    "票款收入依次是 £80,000 和 £90,000。利润还需扣除成本，票价降低 £2 也不能直接写成每张票亏 £2。")
  item(100,2,"从句修饰",
    "Community gardens, which are open to all residents, provide space for growing vegetables.",
    "若只讨论“向全体居民开放的那部分花园”，哪种改写明确限定了范围？",
    ["Community gardens that are open to all residents provide space for growing vegetables.","Community gardens, which are open to all residents, provide space for growing vegetables.","Community gardens provide all residents with space for growing vegetables."],0,
    "限制性定语从句用来划分哪些花园符合条件。去掉逗号并用 that 引导，范围限定为对所有居民开放的那一类。")
  item(101,2,"表意重心",
    "Housing costs deter applicants from taking jobs in the capital. The writer wants the next sentence to explain this mechanism.",
    "哪一句推进了推理？",
    ["Large cities usually offer a variety of job opportunities.","Housing in the capital can indeed cost a great deal.","A higher salary may leave an applicant with less money each month once rent is deducted."],2,
    "房租可能吞掉涨薪，导致可支配金额下降，进一步解释了为什么求职者会放弃工作。重复“房价高”没有补上这一环。")
  item(102,2,"意见归属",
    "Some parents fear that group assessment rewards students who contribute very little. The writer has yet to evaluate that claim.",
    "哪项转述将担忧准确归于提出它的人？",
    ["Group assessment clearly rewards the least active students.","Some parents are concerned that students may receive credit for work done by others.","The evidence confirms that parents oppose every form of group work."],1,
    "are concerned that 和 may 保留了担忧的性质。原文没有把家长的看法确立为研究结论，也没有提及全部小组活动。")
  item(103,2,"举例与结论",
    "A graduate learnt to use new software through a free evening course at a local college.",
    "如果只把这个个案用作例证，哪一观点获得了最直接的支持？",
    ["Local colleges can offer an affordable route to new technical skills.","Evening classes consistently produce better results than daytime courses.","Most graduates need retraining immediately after university."],0,
    "一个成功案例可以说明某种机会存在。要比较白天和晚上哪种课更好，或推断大多数毕业生的需求，还需要其他数据。")
  item(104,2,"解释代价",
    "A council proposes to extend free swimming sessions for children without increasing the pool’s opening hours or capacity. All sessions are currently full.",
    "哪一项是与设定直接相关的资源取舍？",
    ["The pool may need to charge more for towels.","Children may learn to swim at different speeds.","Giving children more time in the pool may reduce the slots available to other users."],2,
    "开放时间固定且所有场次满员，增加一组的使用时间很可能挤占其他组。用 may 可以避免夸大未说明的排班细节。")
  item(105,2,"举例角度",
    "A proposed paragraph argues that reliable delivery dates matter more to small retailers than low shipping charges.",
    "哪一例子实际比较了这两个因素？",
    ["A shop owner uses two delivery companies in December.","A florist pays extra for a guaranteed morning delivery because flowers arriving after a wedding have little value.","A baker sells several sizes of loaf to local customers."],1,
    "婚礼鲜花逾期会失去用途，所以店主愿意多付运费保时效。例子同时包含价格、时间和取舍原因。")
  item(106,2,"反驳范围",
    "Claim — All lectures can be replaced by recorded videos without loss of learning opportunities.",
    "哪一句最直接质疑 without loss 这一前提？",
    ["A recording cannot change its explanation in response to a question from a confused student.","Some lecturers spend a long time preparing slides.","Students can replay difficult passages as often as they wish."],0,
    "原观点关键在于学习机会不会减少。指出即时追问和调整讲解的机会可能消失，就能针对这一强断言提出反例。")
  item(107,2,"原因与结果",
    "Large numbers of young adults leave rural districts to find work. What are the effects of this movement on the communities they leave behind?",
    "哪一主体段切中影响对象与因果方向？",
    ["A shortage of skilled jobs encourages young adults to move.","City rents can take up most of a newcomer’s earnings.","Village sports clubs may lose the volunteers who used to organise matches."],2,
    "题干问迁出对原社区的影响。岗位短缺属于动因，城市房租影响迁入者，志愿者流失才对应原社区承受的结果。")
  item(108,2,"部分赞同",
    "I support closing the road to cars during school arrival and departure times. Outside those hours, residents should retain access.",
    "哪一句将两层立场合并而不改变限制时段？",
    ["Residents should be denied access whenever the school is open.","I favour a restriction on cars limited to the times when pupils arrive and leave.","Cars should remain free to use the road even when pupils are arriving."],1,
    "limited to 只限定上下学时段。whenever the school is open 会把整个上课期间也算进去，扩大了限制范围。")
  item(109,2,"区分建议与结果",
    "The proposal is to give apprentices a travel allowance. Its intended effect is to make placements outside their home town affordable.",
    "哪句准确区分政策手段和预期目的？",
    ["A travel allowance could help apprentices afford placements further from home.","Because apprentices can already afford distant placements, subsidies are unnecessary.","The allowance has made every placement affordable."],0,
    "proposal 表明措施尚处于提议阶段。could help 交代预期效果，has made 则把尚未实施的方案写成既成结果。")
  item(110,2,"比较级修饰",
    "The new lease is ___ expensive than the previous one, with rent rising from £600 to £930 per month.",
    "选出语法正确且能反映明显差距的表达。",
    ["very more","slightly most","considerably more"],2,
    "比较级可用 considerably 修饰。租金上涨 55%，与明显增幅相符。very 一般不直接修饰 more expensive。")
  item(111,2,"条件倒装",
    "If the council were to withdraw the grant, the club would have to cut its opening hours.",
    "省略 if，哪句保留原假设而不改变时态含义？",
    ["Had the council withdrawn the grant, the club would have cut its opening hours.","Were the council to withdraw the grant, the club would have to cut its opening hours.","Were the council withdraw the grant, the club would have to cut its opening hours."],1,
    "If ... were to 可以改成 Were + 主语 + to do。Had ... withdrawn 引导对过去情况的假设，与当前的潜在调整不同。")
  item(112,2,"名词化还原",
    "The implementation of a reduction in the number of compulsory modules is under consideration by the faculty.",
    "哪一句简洁、主动，且没有把考虑中的方案写成决定？",
    ["The faculty is considering reducing the number of compulsory modules.","The faculty has removed all compulsory modules.","The faculty has agreed to reduce the number of compulsory modules."],0,
    "is considering 还原 under consideration，reducing 直接说明行动。has agreed 暗示已经作出决定，all 还改变了削减幅度。")
  item(113,2,"题目量词",
    "More people should be encouraged to share cars for short journeys.",
    "哪一改写同时保留了出行范围与政策强度？",
    ["All short journeys must be made in shared cars.","More people should be encouraged to avoid taking short trips.","Measures should encourage more travellers to share a car on short trips."],2,
    "encourage 表示鼓励，must 表示强制。政策目标是合乘，并未要求取消短途出行。")
  item(114,2,"衔接省略",
    "Some firms can afford to train all new recruits for six months. Smaller competitors often lack the resources to do ___.",
    "要避免重复整个动词短语，空格处应填什么？",
    ["them","so","such"],1,
    "do so 回指 train all new recruits for six months 整个动作。them 只会回指人或物，不能在这里代替培训行动。")

  item(115,3,"基期指数",
    "Prices are shown as an index with 2010 = 100. The index for vegetables was 125 in 2015 and 150 in 2020.",
    "若以 2015 年为比较基准，哪句正确？",
    ["Vegetable prices rose by 50% between 2015 and 2020.","Vegetable prices rose by a fifth over the five years to 2020.","Vegetable prices were 25% higher in 2020 than in 2015."],1,
    "五年间增加的是 25 个指数点。以 125 为基数，25 ÷ 125 = 20%。50% 描述的是相对 2010 年的增幅。")
  item(116,3,"双轴读图",
    "A chart has two scales. The left axis runs from 0 to 200,000 journeys. The right runs from £0 to £10 per journey. In 2022, the bar for journeys reaches three quarters of the chart height and the fare line reaches half.",
    "两个坐标轴均为等距刻度。怎样准确报告 2022 年？",
    ["The chart records 150,000 journeys and a fare of £5.","Fares reached £7.50 on 100,000 journeys.","The chart records 75,000 journeys at a fare of £5."],0,
    "先确定每个序列对应的轴。200,000 × 3/4 = 150,000，£10 × 1/2 = £5。双轴图的图形高度不能直接比较数值大小。")
  item(117,3,"不等时间段",
    "A town’s housing stock rose from 10,000 units in 2000 to 12,000 in 2010 and 13,500 in 2015.",
    "若按每年平均净增加的套数比较，哪句正确？",
    ["The rate was 500 homes per year higher in the first period.","Construction proceeded at exactly the same annual pace in both periods.","The average annual gain rose from 200 to 300 homes."],2,
    "前段 10 年增 2,000 套，后段 5 年增 1,500 套。年均净增由 200 到 300，且存量变化不能直接当作新建总量。")
  item(118,3,"组内与总体",
    "Exam pass rates\nYear 1 — 90 of 100 beginners, 8 of 10 advanced students\nYear 2 — 19 of 20 beginners, 85 of 100 advanced students",
    "哪句准确反映了合并后的结果？",
    ["The combined pass rate improved because both groups improved.","Both groups improved, yet the overall pass rate fell.","The overall rate was unchanged, despite a fall among beginners."],1,
    "两组及格率分别由 90% 到 95%、80% 到 85%。总及格率却从 98/110 约 89.1% 降至 104/120 约 86.7%，因为组别权重变了。")
  item(119,3,"缺失数据",
    "Reported water use, million litres\n2011 — 16 · 2012 — no data · 2013 — 12 · 2014 — 14",
    "哪句避免把未报告年份当成实测？",
    ["Use was lower in 2013 than in 2011, before rising by 2 million litres the following year.","Use fell by exactly 2 million litres in each of the first two years.","There was no consumption in 2012, followed by a sharp recovery."],0,
    "缺失记录不能当成零，也不能断定两段等幅变化。只比较有数据的年份，并用 the following year 指代 2014。")
  item(120,3,"复合增幅",
    "A company processed 50,000 orders in 2018. Annual orders rose by 20% in 2019 and by a further 10% in 2020.",
    "合并两年变化，哪一表述准确？",
    ["By 2020 annual orders had risen by 30% to 65,000.","The 2020 total was 60,000, a fifth above the 2018 figure.","By 2020 the annual total had reached 66,000, up 32% on 2018."],2,
    "第二年的 10% 按 60,000 计算。最终 50,000 × 1.2 × 1.1 = 66,000，净增 16,000，相对起点是 32%。")
  item(121,3,"方向不对称",
    "A day pass costs £15 at Pool A and £20 at Pool B.",
    "反向比较价格时哪句话正确？",
    ["Pool B is 25% more expensive than Pool A, which is a third cheaper than Pool B.","Pool A is 25% cheaper than Pool B, whereas Pool B costs a third more than Pool A.","The price difference is 25% regardless of the reference pool."],1,
    "A 比 B 便宜时基数为 20，5/20 = 25%。B 比 A 贵时基数为 15，5/15 = 1/3。比较方向改变，参照基数也变。")
  item(122,3,"精度界限",
    "A chart gives each region’s share of national spending to the nearest whole percentage point. Both Hill and Coast are shown at 17%.",
    "哪句既比较两地，又没有夸大测量精度？",
    ["The two regions had equal shares at the level of precision shown.","Both regions spent exactly the same amount to the nearest pound.","The two shares differed by precisely half a percentage point."],0,
    "整数显示相同不代表未取整的占比完全相同。at the level of precision shown 把比较限定在图表给出的精度。")
  item(123,3,"总量与强度",
    "A factory made 1,000 units using 5,000 kWh in April. In May it used 5,400 kWh to make 1,200 units.",
    "哪句正确区分总能耗和单位能耗？",
    ["Energy consumption fell by 10% overall.","Energy use per unit increased by 8% alongside total consumption.","Total energy use rose by 8%, while consumption per unit fell by 10%."],2,
    "总能耗增加 400/5,000 = 8%。每件从 5 降至 4.5 kWh，下降 10%。单位能耗和总能耗可能方向不同。")
  item(124,3,"分组边界",
    "Daily travel time\nUnder 30 minutes — 26%\n30 to under 60 minutes — 47%\n60 minutes or more — 27%",
    "哪一项完整保留了临界值的归属？",
    ["Exactly 73% travelled for an hour or less.","Just over a quarter travelled for at least an hour.","Exactly 74% travelled for more than half an hour."],1,
    "at least an hour 包含恰好 60 分钟。under 60 不包含 60，30 to under 60 则包含 30。读图区间时要检查边界。")
  item(125,3,"收支变化",
    "A transport agency spent £4.2m against income of £3.8m in 2018. In 2023, spending reached £5.1m and income stood at £5.4m.",
    "哪一句准确概括了收支差额的转变？",
    ["A deficit of £400,000 gave way to a surplus of £300,000.","The agency’s surplus grew by £700,000 from a positive starting point.","The deficit narrowed from £400,000 to £300,000."],0,
    "按收入减支出计算，前期为负 40 万，后期为正 30 万。收支状况改善 70 万，但不能把两期都称为盈余或赤字。")
  item(126,3,"流量与存量",
    "On 1 January, 280 trainees were registered. During the year, 120 joined and 85 left. There were no other changes.",
    "如何报告当年净增人数和年末在册人数？",
    ["Registrations rose by 120 to 400.","The net gain was 205, taking the year-end figure to 485.","A net gain of 35 brought the total to 315 by the end of the year."],2,
    "净增为加入人数减离开人数，120 减 85 是 35。bring the total to 后接期末存量 315。")
  item(127,3,"相关比较",
    "The share of household budgets devoted to food is lower in the high-income group than in the low-income group. The chart gives no budget totals.",
    "哪句话保留证据边界？",
    ["Higher-income households necessarily spend less money on food.","Food takes up a smaller fraction of the budgets of higher-income households.","Food must be cheaper in districts with higher incomes."],1,
    "图表比较的是支出结构。占比较小的家庭仍可能有更高的绝对食品支出，且收入组也不能自动改写为居住地区。")
  item(128,3,"地图与距离",
    "Two schematic plans, drawn at different scales, show a health centre on the same side of a river as a railway station in 1990 and on the opposite bank today. Neither includes a distance scale.",
    "哪句能由示意图直接支持？",
    ["The health centre and station are now on opposite banks, having previously been on the same side.","The distance between the two buildings has doubled.","The health centre has moved precisely 500 metres east."],0,
    "可辨认的是两者相对河岸的位置。图纸比例不同且不带标尺，无法计算距离变化倍数，也不能确定哪一个建筑迁移了多远。")
  item(129,3,"流程顺序",
    "In a filtration system, water passing the purity test is bottled. Water failing twice is discarded. After its first failure, water is filtered once more and retested.",
    "哪句准确概述了循环的次数上限？",
    ["Water is repeatedly filtered until it meets the required standard.","Every batch undergoes exactly two purity checks.","A batch can undergo one further filtration after an initial failure, with a second failure leading to disposal."],2,
    "首次未通过才有第二次过滤机会。once more 和 a second failure 同时限定了进入循环和退出循环的条件。")
  item(130,3,"论证举证",
    "A city claims that its new night bus has reduced the number of people who drive home after late shifts.",
    "哪项新增证据与这条具体主张最直接相关？",
    ["The bus is popular with people returning from concerts.","Travel diaries show that many late-shift workers switched from driving to the bus after its launch.","The service costs less to run than the daytime express."],1,
    "要支持从驾车转为公交的主张，最好追踪同一类劳动者在开通前后的选择。总体客流或运营成本没有回答替代了哪种出行。")
  item(131,3,"自选偏差",
    "A school judged its optional summer maths course a success because attendees outperformed students who had chosen not to enrol.",
    "哪条意见指出了由自愿报名引起的偏差？",
    ["Pupils who volunteered may already have been more motivated to study maths.","The course lasted three weeks rather than four.","Some teachers prefer written tests to oral examinations."],0,
    "自愿参加者的初始动机可能更强，动机本身也会影响成绩。比较两组时应考虑参加前已有的差异。")
  item(132,3,"反驳与回应",
    "Position — A district should retain a small village school.\nObjection — Teaching very small classes costs more per pupil.",
    "哪一回应承认了这一代价，并提出相关的反向成本？",
    ["The building has an attractive playground and a long history.","Small classes must always be cheaper to teach than large ones.","Teaching costs per child may be higher, but closure would require the district to pay for daily transport to another school."],2,
    "先承认每位学生的教学成本，再引入关校后学区要承担的交通成本。两项都关系同一预算，可以继续比较。")
  item(133,3,"提议与可行性",
    "The writer proposes extending a town’s library hours using volunteers. Existing staff must legally be present whenever the building is open.",
    "哪一补充最能回应方案的实施障碍？",
    ["Volunteers could recommend their favourite books to readers.","The plan would need funding for a qualified staff member on each extra shift, even if volunteers handled routine enquiries.","Opening the doors earlier would make the library more convenient for commuters."],1,
    "志愿者可以分担工作，却无法消除在岗要求。指出新增班次的正式员工排班和经费，正面回应可行性限制。")
  item(134,3,"条件与让步",
    "Even if all textbooks were available online, some students would still need a quiet place to study.",
    "哪项改写保留了假设性让步？",
    ["Making every textbook available online would still leave some students in need of a quiet study space.","Since all textbooks are already online, students have stopped using libraries.","Students would need a quiet space only if their books were unavailable online."],0,
    "even if 承认一种假设情形，主句所说的需求仍存在。since 会把假设改成事实，only if 则改变条件关系。")
  item(135,3,"否定范围",
    "The pilot did not show that shorter meetings improved productivity.",
    "哪一改写区分了“缺少支持证据”和“证明没有效果”？",
    ["The pilot proved that shorter meetings reduced productivity.","The pilot demonstrated that meeting length had no effect on productivity.","The pilot failed to establish a productivity gain from shorter meetings."],2,
    "did not show 和 failed to establish 都说明没有证实增益。结果也许不确定，不能写成已经证明毫无影响或产生损害。")
  item(136,3,"对比参照",
    "Children who travel independently may develop confidence more quickly than those taken to school by an adult.",
    "哪项改写保留了发展速度、比较群体和谨慎语气？",
    ["All children who walk to school are more confident than adults.","Travelling without adult supervision may help children gain confidence faster than classmates who are escorted to school.","Independent travel guarantees greater confidence by the time children leave school."],1,
    "may、faster 和 classmates who are escorted 分别对应可能性、速度和参照组。发展更快不能直接改写为最终水平一定更高。")
  item(137,3,"政策意外后果",
    "A town plans to restrict car traffic on one shopping street. The paragraph must explore a possible unintended consequence for nearby residents.",
    "哪项提供一条完整而谨慎的推理链？",
    ["Drivers may divert through residential streets, exposing people there to more traffic noise.","A quieter shopping street could make outdoor dining more pleasant.","A restriction would permanently remove every car from the town."],0,
    "绕行是连接政策和邻街噪声的中间机制，may 标明尚未发生。餐饮体验更好谈的是目标街道上的潜在收益。")
  item(138,3,"代词与逻辑",
    "Designers often underestimate the time technicians need to test their prototypes. The prototypes belong to the designers.",
    "哪项在明确原型归属的同时，保留了谁低估、谁测试？",
    ["Technicians underestimate how long designers need to test the technicians’ prototypes.","Designers underestimate how long they themselves need to test prototypes built by technicians.","Designers often underestimate how long technicians need to test the prototypes created by those designers."],2,
    "改写前先列出三个角色。设计师作估计，技术人员做测试，原型由设计师制作。重述名词有时能避免 their 的归属不清。")
  item(139,3,"相关性筛选",
    "Question — Should regional governments offer grants to keep independent bookshops open in remote communities?\nThe paragraph supports grants on the grounds of unequal access.",
    "哪句能正面解释为何偏远地区尤其需要扶持？",
    ["Independent shop owners usually arrange displays to reflect their own tastes.","In villages with poor delivery links and no library, the loss of a single shop can leave readers several hours from the nearest source of books.","Some city-centre chains attract readers by offering large seasonal discounts."],1,
    "偏远、配送困难、缺少可替代渠道共同解释了关店代价。论证公共补助时要把当地特有的限制写清楚。")
  item(140,3,"同类比较",
    "The writer wants to compare the risk of losing work faced by freelance translators with the corresponding risk faced by salaried translators.",
    "哪句把比较双方明确写成同一指标？",
    ["The risk of losing work may be greater for freelance translators than for salaried translators.","Freelance translators face greater risks than the salaries of in-house translators.","The income of translators is more uncertain than people employed full time."],0,
    "主语只有一个指标 the risk of losing work，后面用 for ... than for ... 平行引入两类人群，排除了风险与工资直接比较。")
  item(141,3,"必要条件",
    "A pilot can be expanded only if the organisers secure a second venue.",
    "哪种改写保留了 only if 施加的限制？",
    ["The organisers will certainly expand the pilot once a second venue is secured.","The organisers can secure a second venue only by expanding the pilot.","Securing a second venue is a prerequisite for expanding the pilot."],2,
    "A only if B 表示 B 是 A 的必要条件。prerequisite 正好表达必须先满足的条件，但不能保证一旦满足就会扩张。")
  item(142,3,"时间与因果",
    "A new training scheme coincided with a fall in staff turnover. Salaries also rose during the same period.",
    "哪句既保留时间上的联系，又指出了一种替代解释？",
    ["The training scheme directly caused both the pay rise and the decline in turnover.","Turnover fell as training began, although higher pay might also have encouraged staff to stay.","The pay rise rules out any possible contribution from staff training."],1,
    "as 保留时间关系，although 和 might also 引出另一种可能解释。工资与培训可能同时发挥作用，不能先验排除其中之一。")
  item(143,3,"条件比较",
    "Some schools are replacing one long lunch break with two shorter breaks. Do the benefits outweigh the drawbacks for pupils?",
    "哪条论点给出了学生视角下清晰的权衡依据？",
    ["For pupils who queue for hot meals, the risk of missing lunch outweighs any improvement in concentration from more frequent breaks.","Teachers would find the new timetable harder to organise, but parents might prefer it.","Short breaks can be helpful and long breaks can have advantages too."],0,
    "题目限定 for pupils。以排队用餐的学生为例，把错过午餐的代价和提高专注度的收益放在同一对象身上比较。")
  item(144,3,"论证一致性",
    "The essay favours a basic digital skills course for all secondary pupils. It opposes making advanced programming compulsory because pupils have different career plans.",
    "哪项结论同时保留了支持范围和反对范围？",
    ["Programming should replace every compulsory digital skills course.","All pupils should choose freely whether to learn even basic computer skills.","Schools should guarantee a common foundation in digital skills while leaving advanced coding to those who choose it."],2,
    "basic 对应 common foundation，advanced programming 对应 advanced coding。结论同时保留普及基础与进阶自选两个层次。")

  function talk(n,part,q,cues,sample,tip) {
    window.SPEAK.push({id:'s'+n,part,q,cues,sample,tip})
  }
  talk(31,1,"Is there a sound that immediately reminds you of home?",
    ["What it sounds like","When you used to hear it"],
    "The clatter of a metal gate does that for me. Our neighbour used to wheel his bike out at seven every morning. Even now, when I hear a similar gate, I almost expect to see him.",
    "可以用 the clatter of 具体描述金属碰撞声。先讲过去的情景，再说现在听到类似声音的反应。")
  talk(32,1,"Do you remember the names of people you meet easily?",
    ["When you struggle","A trick you use"],
    "I’m terrible with names if I meet a whole group at once. I try to use each person’s name when I say goodbye. For some reason, saying it out loud seems to make it stick.",
    "be terrible with names 是自然口语。make it stick 表示让信息留在脑子里，适合在说完记忆方法后使用。")
  talk(33,1,"What do you normally do with clothes you no longer wear?",
    ["How you decide","A particular item"],
    "I offer them to my younger brother first. We’re roughly the same size, although he’s got much bolder taste than I have. He’s the only person I know who could pull off my bright orange jacket.",
    "讲清去向后，补一件衣服和人物反差。pull off 在穿搭里表示能把某件难驾驭的衣服穿好看。")
  talk(34,1,"Did you collect anything when you were a child?",
    ["What you kept","What became of it"],
    "Yes, bus tickets. They came in different colours depending on the route, and I’d stick them in a notebook. My parents found it when they moved house and sent me a photo of the first page.",
    "童年反复做的动作可用 I’d stick，当作 I would stick 来读。最后用一次具体发现说明收藏后来去了哪。")
  talk(35,1,"When do you find it easiest to concentrate?",
    ["Part of the day","What helps"],
    "Oddly enough, just before lunch. By then I’ve dealt with most of my messages, and knowing I’ve only got an hour left makes me get on with whatever I’ve been putting off.",
    "get on with 是着手做，put off 是拖延。把这两个短语放在同一个真实习惯里，比单独背词更容易记住。")
  talk(36,1,"Do you like choosing presents for other people?",
    ["Who you enjoy buying for","A recent choice"],
    "For close friends, absolutely. One of them kept complaining that her tea went cold while she was drawing, so I got her an insulated cup. I’ve seen it on her desk every time I’ve visited since.",
    "省略式开头后，用朋友随口抱怨的一件事解释选择。最后的现在完成时表现从送礼后延续至今的观察。")
  talk(37,1,"How do you feel about having plants in your room?",
    ["What you like","Any difficulties"],
    "I like the look of them, but I have to pick ones that can survive a bit of neglect. I travel quite a lot for work, so anything that needs watering every day is out of the question.",
    "a bit of neglect 可以带一点自嘲。out of the question 表示完全不现实，前文用出差频繁解释这个判断。")
  talk(38,1,"Is there anything you prefer to write by hand?",
    ["What you write","Why handwriting helps"],
    "Shopping lists, strangely enough. I can cross things off with a pencil as I go, and I don’t have to keep unlocking my phone. I usually write them on the backs of old envelopes.",
    "cross things off 表示划掉已完成的事项。补一个写在哪里的细节，让原因之外还有一个具体画面。")
  talk(39,1,"Do you ever listen to programmes in another language?",
    ["What kind of programme","One reason you listen"],
    "Quite often. I follow an English gardening show even though I’ve only got a tiny balcony. The callers come from all over the country, so I get to hear accents I rarely come across at work.",
    "even though 引出意料之外的节目选择。come across 是偶然遇到，可顺势说明节目带来的语言接触。")
  talk(40,1,"What do you like about the area where you grew up?",
    ["A feature of the area","How you used it"],
    "The lanes behind the houses were all connected. As a kid I could get to almost any friend’s front door without crossing a main road. I didn’t realise how unusual that was until we moved away.",
    "地点题可从一项空间特征谈起，接着说自己怎样使用它。didn’t realise ... until 表达离开以后才产生的体会。")

  talk(41,2,"Describe a traditional celebration that you experienced in an unusual way.",
    ["What the occasion was","Where you were","What was unusual about it","How you felt about the experience"],
    "I spent one Mid-Autumn Festival on an overnight train. I’d been working away from home for a couple of weeks and I could only get a ticket for the evening of the festival itself. My family were all having dinner together by the time I found my seat.\n\nI’d bought a small box of mooncakes at the station. I opened it and offered one to the woman sitting opposite me. She laughed and pulled an almost identical box out of her bag. Hers had a filling I’d never tried, with little pieces of dried fruit in it, so we swapped a couple.\n\nA student across the aisle joined in with a bag of pears, and soon all three of us were leaning towards the window trying to spot the moon. For ages all we could see was the reflection of our own faces. Then the train went round a bend and there it was, hanging over a dark field.\n\nI’d been feeling quite sorry for myself earlier that evening. By the time I called my parents I had so much to tell them that I nearly missed my stop.",
    "把节日常规活动和火车上的场景放在一起。先描写看不见月亮，再写列车转弯，情绪变化就有了自然落点。")
  talk(42,2,"Describe an occasion when you entered a competition.",
    ["What you entered","How you prepared","What happened on the day","What you took away from it"],
    "My first experience of a competition as an adult was a short race in a pool near my office. It was open to anyone who used the pool, and one of the lifeguards talked me into entering the fifty-metre freestyle.\n\nFor about a month I went swimming before work three times a week. I spent most of that time trying to get faster over a single length. What I completely forgot was that the pool was only twenty-five metres long, so I’d have to turn round in the middle of the race.\n\nWhen the whistle went I got off to a surprisingly good start. Then I reached the wall, grabbed the edge with both hands and practically came to a standstill. By the time I’d pushed off again the swimmer next to me was several metres ahead.\n\nI came fifth out of six. I was a bit embarrassed until the lifeguard showed me a video. We watched the turn three or four times and ended up laughing about it. These days I practise the awkward bits of anything I’m learning, even when I’d much rather do the part I’m already good at.",
    "先埋下泳池长度这个细节，再具体讲转身失误。用 came to a standstill 表达几乎停住，结尾从一次失误推到现在的学习习惯。")
  talk(43,2,"Describe a time when you apologised to someone.",
    ["Who it was","What had happened","How you apologised","How the other person responded"],
    "I once owed a fairly serious apology to a colleague called Ravi. We were putting together a presentation for a client, and I’d asked him to update some figures in a shared file. About an hour before the meeting I opened the slides and the old figures were still there.\n\nI wrote a rather impatient message in our team chat asking why he hadn’t done it. Almost immediately he sent me a screenshot showing the new numbers. It turned out I’d opened a copy I’d downloaded the previous evening.\n\nMy instinct was to call him privately, but everyone on the team had seen my message. So I wrote in the same chat that I’d used the wrong file and that Ravi had actually finished the work well ahead of time. Then I went over to his desk and apologised for jumping to conclusions.\n\nHe was very decent about it. He said he was glad I’d cleared it up in front of the others because our manager was in that group too. We now put a link to the live file at the top of every project chat, which has saved us both a fair amount of confusion.",
    "道歉题要讲清为什么选择公开更正和私下致歉。jump to conclusions 表示仓促下结论，clear it up 表示把误会说清。")
  talk(44,2,"Describe a meal you learnt to make from another person.",
    ["Who taught you","What you made","What was difficult to get right","When you make it now"],
    "My aunt taught me how to make a bowl of noodles with spring onion oil. I’d eaten it at her place every summer since I was a child, and when I moved into my first flat I rang her to ask for the recipe.\n\nShe offered to show me over a video call. We propped our phones up against jars in our kitchens and started cooking at the same time. The ingredients were simple enough. The problem was working out when to take the onions off the heat. My aunt kept saying I should listen to the pan, which I thought was a very odd instruction.\n\nAt first there was a loud hiss. As the onions lost moisture, the noise gradually died down. I was so busy watching her screen that my first batch went a little too far and tasted bitter. On the second attempt I paid attention to the sound and got it right.\n\nI make those noodles whenever I get home late and the fridge is nearly empty. Every time the kitchen goes quiet, I can hear my aunt telling me to get that pan off the stove.",
    "用声音代替一长串菜谱步骤。the noise died down 表示声音逐渐变小，结尾再次提到厨房安静下来，形成呼应。")
  talk(45,2,"Describe an object that you borrowed and found particularly useful.",
    ["What you borrowed","Who lent it to you","How you used it","Why it was useful"],
    "When I moved into my current flat, a neighbour lent me a little laser measuring device. It was about the size of a bar of soap, with a tiny screen on one end and a bright red button in the middle.\n\nI was trying to work out whether a second-hand sofa would fit through the front door and round a very tight corner in the hall. I’d spent most of the morning wrestling with a metal tape measure. Every time I stretched it across the hall it bent in the middle or slipped off the door frame.\n\nWith the device, I just held it against one wall and aimed it at the other. Within ten minutes I had enough measurements to draw the whole entrance on a piece of paper. I cut out a little cardboard sofa to the same scale and tried moving it round the corner. It got stuck.\n\nThat saved me a fairly expensive delivery charge. I ended up buying a sofa that came in two sections, and when I returned the device my neighbour came over to help me put it together.",
    "借物题可以讲一次没有发生的损失。先对比普通卷尺和测距仪，再用按比例剪出的纸沙发说明测量结果如何影响购买决策。")
  talk(46,2,"Describe a piece of local news that made a difference to you.",
    ["What the news was","How you heard it","What you did as a result","Why it mattered to you"],
    "A few months ago I read that our local swimming pool was going to reopen after nearly a year of repairs. I saw the announcement in a neighbourhood group on my phone. Someone had taken a photo of a notice on the gate, and you had to zoom right in to read the date.\n\nWhat caught my eye was a line at the bottom about an early session for people who wanted to swim lengths before work. I’d always found the pool a bit chaotic in the evenings, with children jumping in and people stopping for a chat at the shallow end.\n\nI sent the photo to a friend who lives nearby and we made a deal to meet outside at half past six on the first Monday. I remember thinking I’d made a terrible mistake when the alarm went off, but the water was warm and we had a lane almost to ourselves.\n\nWe’ve kept it up twice a week since then. I’d been looking for a way to spend more time with this friend since we stopped working together, so the best part is probably the walk home afterwards.",
    "围绕一条新闻中的小细节展开，说明它如何引发具体行动。keep it up 表示坚持下来，最后点出出乎意料的社交收益。")
  talk(47,2,"Describe a time when a group you belonged to solved a problem together.",
    ["What the group was doing","What went wrong","What different people contributed","What the result was"],
    "I helped organise a book exchange in the entrance hall of our apartment building last spring. The idea was that people could bring down books they’d finished with and take home anything that looked interesting. We expected a couple of boxes. By ten in the morning we could barely get through the door.\n\nOne neighbour went to speak to the caretaker and came back with a key to an empty meeting room upstairs. Two teenagers offered to carry the boxes up, while I stayed by the entrance to redirect people.\n\nThe bigger problem was how anyone was going to find a book they wanted. A retired teacher in our group suggested laying the books out by subject, with a separate corner for children. She tore up an old calendar to make signs, and I drew a quick map for the door.\n\nBy the afternoon people were sitting on the floor reading to their children. We’d been worried about having to cancel, and we ended up asking the caretaker if we could use the room once a month. The teacher still brings a stack of homemade signs to every exchange.",
    "团队题要交代自己的作用，也给其他成员清晰的动作。用 while 并列搬箱子与引导访客，最后说明一次应急办法如何延续下来。")
  talk(48,2,"Describe a message or letter that you decided to keep.",
    ["Who sent it","When you received it","What it said","Why you kept it"],
    "I keep a postcard from a former flatmate tucked inside a cookbook. She sent it about a month after she moved to another country for work. There’s a rather ordinary picture of a railway station on the front, and she’s squeezed an extraordinary amount of writing onto the back.\n\nWe’d shared a tiny kitchen for three years and developed a habit of leaving each other notes on the fridge. They were usually about things we’d run out of or leftovers that needed eating.\n\nThe postcard started with a reminder to buy washing-up liquid. For a second I thought she’d sent it to the wrong person. Then I realised she was writing me one last fridge note. She went on to describe her new kitchen and the view from the window, which apparently included a very curious pair of goats.\n\nI kept it because I could hear her voice so clearly when I read it. I put it in the cookbook we used most often, and every now and then it falls out when I’m looking for a recipe. That usually prompts me to give her a call.",
    "从一件很普通的物品引出两个人特有的习惯。I could hear her voice 在此指文字让人联想到对方说话的语气。")
  talk(49,2,"Describe a natural event that you watched closely.",
    ["What you saw","Where and when you saw it","What you noticed as it happened","Why it held your attention"],
    "One evening last summer I watched a thunderstorm move across a valley from the window of a small hotel. We were staying halfway up a hill, and from our room you could see a river winding between several villages below.\n\nAt first the sun was still shining on the nearest houses. On the far side of the river, though, a grey curtain seemed to be sliding down from the clouds. I could actually follow the rain as it reached one field after another. A line of trees would disappear for a minute and then come back into view.\n\nI picked up my phone to take a video, but the camera kept focusing on a mark on the glass. By the time I’d put it down, the first drops were hitting our window and the whole valley had vanished.\n\nWhat fascinated me was the sense of distance. At home I usually notice a storm when it’s already overhead. That evening I had nearly twenty minutes to watch it approach, and I was surprised at how different the weather could be on opposite sides of the same river.",
    "用最近的房子、对岸的田野、眼前的窗户标出空间变化。come back into view 可描写物体重新进入视野。")
  talk(50,2,"Describe a decision you made after receiving conflicting advice.",
    ["What you had to decide","Who gave you advice","How the advice differed","How you reached your decision"],
    "I had to choose between two flats when I moved for work. One was a small studio just round the corner from the office. The other had a separate bedroom and a balcony, but it was at the far end of a bus route. The rent was almost identical.\n\nMy sister thought I’d be mad to turn down the extra space. A colleague who’d lived in that part of town warned me that the bus could take ages in the morning, especially when it rained.\n\nI decided to try the journey for myself. I got up early on a Tuesday and went out to the larger flat in time to catch the bus I’d need for work. The first one was so full it went straight past me. I eventually reached the office more than an hour later.\n\nI took the studio. For the first few weeks I did miss having somewhere to sit outside. Then I realised I could walk to a park, have breakfast there and still get to work earlier than I would have done from the bigger place. That settled it for me.",
    "把两条建议具体化为空间与通勤的取舍。I did miss 用 did 加强语气，承认选择有代价会让评价更真实。")

  talk(51,3,"How can a community keep a local festival meaningful as it attracts more tourists?",
    ["Who makes decisions","What visitors can contribute"],
    "I think local people need a say in what stays private. A village might be happy to invite visitors to a lantern parade but want to keep a family meal within the community. Visitors can also help pay for skills to be passed on. If a craft workshop charges a small fee, the money could go towards teaching local children to make the lanterns for next year’s parade.",
    "把决策权和经费分开讨论，用同一盏灯笼串起游客体验与本地传承。have a say in 表示对安排有发言权。")
  talk(52,3,"Should schools make competition a regular part of everyday lessons?",
    ["Who might benefit","A way to limit pressure"],
    "I’d use it sparingly. A quick contest can give a dull revision session a bit of energy, especially if everyone has a chance to contribute. The problem with ranking children every day is that the same few pupils may always come last. I’d sometimes ask a class to beat its own previous score as a group. That gives the stronger pupils a reason to help everyone else improve.",
    "先用 sparingly 表达控制频率，再讨论连续排名影响的是哪些人。提出小组挑战旧纪录，具体说明替代办法为何有效。")
  talk(53,3,"Why might it be harder for someone in a senior position to admit a mistake?",
    ["Possible consequences","What happens in a well-run team"],
    "They may feel that people expect them to have all the answers. If a manager has spent months persuading a team to adopt a new system, admitting that it doesn’t work can feel like giving up some authority. In a team where decisions are reviewed regularly, though, changing course is fairly routine. People can explain what they’ve learnt since the original decision without having to defend their whole career.",
    "从个人对权威的担忧讲到团队制度如何缓解它。changing course 在这里是调整方向，可用于许多抽象讨论。")
  talk(54,3,"What happens to a region’s food traditions when people move away?",
    ["One thing that can be lost","How a tradition may adapt"],
    "A lot depends on what ingredients are available where people settle. A family might have to leave out a particular herb, and after a generation nobody remembers quite how the original dish tasted. On the other hand, cooking can become a way of staying in touch. I know families who set aside a weekend each year to make dumplings together online, with grandparents watching closely to see how the younger ones fold them.",
    "用一种缺失的食材说明变化，再具体说迁居后如何保留做法。on the other hand 用在两个不同方向的影响之间。")
  talk(55,3,"Would a service that lends household tools work well in every neighbourhood?",
    ["Where demand might be high","How the service would operate"],
    "Probably not everywhere. In a district full of small flats, very few people have space to store a drill or a ladder they use twice a year. A lending service there could be really popular. In a spread-out suburb, though, collecting and returning a ladder might involve two long car journeys. I suspect the location of the collection point would matter almost as much as the range of tools on offer.",
    "对比两个居住环境，具体说明空间和出行成本怎样影响需求。结尾用 almost as much as 提炼共同判断标准。")
  talk(56,3,"Can neighbourhood messaging groups replace local news organisations?",
    ["What speed contributes","What takes more investigation"],
    "They can be brilliant for immediate information. If a tree falls across a road, somebody nearby can post a picture before a reporter has even heard about it. What’s harder is finding out why six trees have fallen in the same area or who was responsible for checking them. That might involve reading council records and interviewing several people. I’d still want somebody whose job it was to follow the story up.",
    "围绕同一件事区分第一时间通报与后续调查。follow the story up 表示持续追踪事件发展。")
  talk(57,3,"When is it better for a team to make a decision quickly than to consult everyone?",
    ["Urgency","Whether the decision can be reversed"],
    "I’d look at how easy it would be to put things right afterwards. If rain is coming and someone has to move a school picnic indoors, one organiser can probably decide for the whole group. Changing where the school holds every future event is a different matter. That affects transport, access and cost for a lot of families, so I’d give them time to point out problems the organisers might have missed.",
    "用同一种活动的临时决定和长期决定做对照。put things right 指补救，能自然引出决定是否容易撤销。")
  talk(58,3,"Do people attach different kinds of value to digital messages and handwritten letters?",
    ["Effort and personal details","A strength of digital records"],
    "Yes, in some ways. A handwritten letter carries little clues about the person who wrote it, even the places where they crossed something out and started again. A digital conversation has a different appeal. You can go back through years of messages and see a friendship developing in tiny daily exchanges. If I had to choose, I’d probably keep the voice messages, because I’d miss hearing the way my friends tell a story.",
    "通过涂改、日常对话、说话方式这些具体细节解释情感价值。结尾给个人选择时补上原因，避免重复前面两点。")
  talk(59,3,"Why do some people find it difficult to make plans using weather forecasts?",
    ["Understanding probabilities","Different costs of being wrong"],
    "One issue is that the same forecast can mean very different things to different people. A small chance of rain might be perfectly acceptable if you’re deciding whether to walk to a café. If you’re hiring equipment for an outdoor wedding, even that small risk might be worth paying to avoid. I think forecasts are easier to use when they also tell you roughly when the rain could arrive and how long it might last.",
    "同一概率放入两个损失不同的场景，说明为什么决策不同。a small chance of 表达可能性，how long it might last 补充持续时间。")
  talk(60,3,"How much weight should people give to advice from someone who faced a similar choice many years ago?",
    ["What can transfer","What may have changed"],
    "I’d listen quite carefully to how they reached the decision. Someone who changed careers twenty years ago might have useful things to say about testing an idea before giving up a secure job. I’d be more cautious about taking their advice on which qualification to pay for. Employers may have changed what they look for, so I’d check recent job adverts and speak to someone who’s just been hired.",
    "区分可复用的决策方法与时效性强的具体信息。give up a secure job 和 be cautious about 都适合讨论职业选择。")

  function essay(n,part,q,data,plan,sample) {
    window.ESSAY.push({id:'e'+n,part,q,data,plan,sample})
  }
  essay(11,1,
    "The table shows how a theatre company divided its annual budget among five areas in two years. Summarise the key features and make relevant comparisons. Write at least 150 words.",
    "Total annual budget — £2 million in 2010 and £3 million in 2020\nArea | 2010 | 2020\nStaff | 40% | 36%\nVenues | 25% | 18%\nSets and costumes | 15% | 14%\nPromotion | 12% | 12%\nEducation | 8% | 20%",
    ["先概述总预算扩大、人员支出一直居首，以及教育从末位升到第二。","把占比下降的三项放在一起写。活动场地比例降幅最大，但金额仍略升。","用两年预算分别乘比例，指出推广占比不变、教育经费显著增加。"],
    "The table compares the proportions of a theatre company’s budget allocated to five activities in 2010 and 2020. Its total annual budget grew from £2 million to £3 million over the decade.\n\nOverall, staff accounted for the largest share in both years, while education moved from last place to second. The amount of money available for each activity increased, even where its share of the budget fell.\n\nStaff costs made up 40% of the total in 2010 and 36% in 2020, equivalent to £800,000 and £1.08 million respectively. Venues saw the largest decline in percentage terms, from 25% to 18%, although the actual allocation rose by £40,000 to £540,000. The share devoted to sets and costumes slipped by one percentage point to 14%.\n\nPromotion received 12% of the budget in both years, taking its allocation from £240,000 to £360,000. By contrast, education attracted just 8% of the smaller budget but a fifth of the larger one. Its funding consequently rose from £160,000 to £600,000.")

  essay(12,1,
    "The table gives recorded figures for the percentage of residents aged 65 or over in three towns in 2000 and 2020, together with projections for 2040. Summarise the main trends and compare the towns where relevant. Write at least 150 words.",
    "Residents aged 65 or over (%)\nTown | 2000 | 2020 | 2040 forecast\nElm | 12 | 16 | 25\nMere | 18 | 21 | 23\nDale | 9 | 15 | 28",
    ["区分两次实测与一次预测。总览三地老年人口占比均上涨，预计排名反转。","Mere 初期最高，2020 年仍排第一，但预计下一阶段只上升 2 个百分点。","比较 Elm 和 Dale 的增速与预测值，不把比例直接写成老年人数。"],
    "The table compares the shares of the population aged at least 65 in Elm, Mere and Dale in 2000 and 2020, and provides estimates for 2040.\n\nOverall, older residents made up a growing proportion of the population in all three towns over the first twenty years. This trend is expected to continue, with Dale projected to move from the lowest to the highest position by 2040.\n\nMere had the oldest population by this measure in 2000, when 18% of its residents were aged 65 or above. This was double the figure for Dale. Mere retained its lead in 2020 at 21%, although its share is forecast to rise by just two percentage points over the following twenty years.\n\nIn Elm, the proportion grew from 12% to 16% between 2000 and 2020. A further increase to a quarter is anticipated by 2040. Dale recorded a six-point rise to 15% in 2020, leaving it only one point behind Elm. At 28%, its projected figure for 2040 exceeds those of Elm and Mere by three and five percentage points respectively.")

  essay(13,1,
    "The process chart describes how a farm prepares fresh berries and frozen berry purée for sale. Summarise the main stages, making clear how the two products are handled. Write at least 150 words.",
    "Picked berries\n↓ Wash and remove leaves\n↓ Inspect\nSpoilt berries → compost\nSound berries → sort by size\n\nLarge berries\n→ weigh into 250 g trays\n→ seal and chill at 4°C\n→ dispatch within 24 hours of packing\n\nSmaller berries\n→ crush and remove seeds\n→ heat for 2 minutes\n→ cool and fill 1 kg tubs\n→ freeze at −18°C\n→ store for up to 3 months before dispatch",
    ["概述两种产品共用前处理，先按质量检查，再按大小分流。","鲜果线保留果实原状，交代单盒重量、冷藏温度和发货时限。","果泥线按加工顺序写清去籽、加热和冷却，用温度与贮存期和鲜果线形成对照。"],
    "The chart illustrates the steps a farm takes to prepare two products from its berry harvest, namely trays of fresh fruit and tubs of frozen purée.\n\nOverall, the berries undergo a common cleaning and inspection process before the usable fruit is sorted by size. The larger berries are sold whole and dispatched soon after packing, whereas the smaller ones undergo further processing and can be stored for several months.\n\nOnce the berries have been picked, they are washed and any leaves are removed. The fruit is then inspected, with spoilt berries set aside for composting. The remaining berries are separated into two size groups.\n\nThe larger fruit is weighed into trays containing 250 grams each. These trays are sealed and chilled at 4°C before being sent out within 24 hours of packing. The smaller berries, in contrast, are crushed and the seeds are removed. The resulting mixture is heated for two minutes and allowed to cool before it is put into one-kilogram tubs. Finally, the purée is frozen at minus 18°C and kept in storage for up to three months prior to dispatch.")

  essay(14,1,
    "The plans compare the layout of a small island in 1998 with its layout today. Summarise the main changes and identify features that have remained in place. Write at least 150 words.",
    "The two plans show the same island, with north at the top.\n\n1998\nNorth shore — beach\nWest — woodland\nCentre — open grassland\nEast — four cottages\nSouth shore — short pier\nOne footpath from the pier directly north to the beach\n\nToday\nSame beach and woodland\nCentre — visitor centre on former grassland\nEast — original cottages plus six more\nSouth shore — pier extended further south\nOriginal north–south path retained\nNew path east from the visitor centre to the cottages\nNew path west from the visitor centre to the woodland",
    ["优先概述岛中部和东部开发、南侧码头延伸，北侧海滩与西侧林地保留。","按方位写建筑变化，明确总数由 4 栋到 10 栋。","对照原南北步道与两条新增支路。图中没有公路或客流数据，避免补写。"],
    "The plans show how the buildings, paths and natural features of a small island have changed since 1998.\n\nOverall, development has been concentrated in the centre and east of the island, and the pier on the southern shore has been extended. The beach to the north and the woodland in the west have both been retained.\n\nIn 1998, open grassland occupied the middle of the island, with a group of four cottages to the east. A visitor centre now stands on the former grassland. The original cottages remain and six additional ones have been built in the same area, bringing the total to ten.\n\nAccess around the island has also changed. In the earlier plan, a single footpath ran north from the short pier on the south coast to the beach on the opposite shore. This route is still in place, although the pier now projects further south. Two new paths lead away from the visitor centre. One runs east to the cottages and the other extends west to the woodland.")

  essay(15,1,
    "The tables show enrolment and course completion at an adult education centre, along with the average weekly study time for each course. Compare the main features of the figures. Write at least 150 words.",
    "Learners in one academic year\nCourse | Enrolled | Completed\nDesign | 120 | 96\nLanguages | 200 | 140\nComputing | 160 | 144\nAccounts | 80 | 60\n\nAverage study time per enrollee\nCourse | Hours per week\nDesign | 6\nLanguages | 4\nComputing | 8\nAccounts | 5",
    ["概述语言课报名人数最多，但计算机课的完成人数和完成率都最高。","区分完成人数与完成率。两门大课的完成率分别为 70% 和 90%。","补上设计与会计的数据，比较学习时间和完成率的排序，避免直接断言因果。"],
    "The two tables provide figures for enrolment, completion and average weekly study time on four courses at an adult education centre.\n\nOverall, languages attracted the most learners, but computing recorded both the greatest number of completions and the highest completion rate. The ranking of the courses by completion rate matched their order in terms of average study hours.\n\nOf the 200 people who enrolled on the languages course, 140 completed it, giving a rate of 70%. The average time spent studying languages was four hours a week, the lowest of the four figures. By comparison, computing students devoted twice as much time to their course. Although computing had 40 fewer enrolments than languages, 144 people finished the course, representing 90% of those who started.\n\nThe design course enrolled 120 people, of whom 96 completed their studies. This put its completion rate at 80%, five percentage points above the figure for accounts, where 60 of the 80 learners finished. Design students also spent an average of six hours studying each week, one hour more than those taking accounts.")

  essay(16,2,
    "Some people argue that every building over a hundred years old should be protected from demolition. To what extent do you agree or disagree? Give reasons for your view and support them with examples. Write at least 250 words.",
    "",
    ["直接反对仅凭建筑年龄实行永久保护，认可百年建筑需要认真评估。","说明按年龄筛查的价值，举例解释普通住宅也能保留地方历史。","比较大量重复建筑与社区服务需求，提出按历史意义、稀缺性和改造可能性取舍。","用先审查、再决定的立场收束，区分临时保护与永久禁拆。"],
    "Losing an old building can erase evidence of how a neighbourhood developed. I therefore support a requirement to assess buildings that have stood for a century before approving demolition. I disagree, however, with granting permanent protection to every property that reaches this age.\n\nAn age threshold has the advantage of bringing ordinary buildings to public attention. Councils are likely to recognise the value of a grand town hall, while a row of modest workers’ cottages may receive little consideration. Yet the arrangement of the kitchens, yards and shared washing facilities in those cottages could tell visitors a great deal about family life in an industrial town. A compulsory review would give local historians time to document such features and explain why they might be worth retaining.\n\nThe difficulty with automatic protection is that many buildings of the same age provide very similar evidence. Imagine a district with several streets of identical warehouses, most of which remain in good condition. If the two most badly damaged warehouses occupy the only site available for a school near the centre of the district, preserving them may have a considerable social cost. Children could face a long daily journey to a school on the outskirts even though dozens of examples of the same architectural design survive nearby.\n\nIn deciding such cases, a council should establish how rare the building is and whether it could serve a new purpose. Where the structure is sound, converting part of a warehouse into classrooms could preserve distinctive features while meeting local needs.\n\nA century is a reasonable point at which to require a careful review. Permanent protection should depend on what the community would lose if a particular structure disappeared and whether there is a practical way to retain it.")

  essay(17,2,
    "Some people think schools should teach personal finance as a separate subject. Others believe that financial skills should be taught through existing subjects. Discuss both views and give your own opinion. Use reasons and examples to develop your answer. Write at least 250 words.",
    "",
    ["点明双方都支持金融教育，分歧在于课程组织。","单独设课便于系统练习并明确教师责任，以比较租房合同为例。","融入现有课程能连接不同技能，以算总价及辨认广告条款为例。","选择融入式并说明如何通过统一清单和综合任务避免遗漏。"],
    "There is a practical question behind calls for better financial education in schools. Should pupils have a regular lesson devoted to money, or should they encounter financial decisions in several different classrooms? I favour the second approach, provided that someone takes responsibility for coordinating what pupils learn.\n\nA dedicated subject would allow teachers to build a sequence of lessons around decisions that young people will soon face. A class could begin by preparing a monthly budget and then use it to compare two rental contracts. Pupils would have to consider how much money they needed for a deposit and whether they could manage a rent increase later in the year. A single teacher could see which pupils struggled with the exercise and arrange further practice before moving on.\n\nThere are equally good reasons to use existing subjects. Choosing a mobile phone contract, for example, requires several different skills. In mathematics, pupils could calculate the full cost of two offers over a period of two years. In a language lesson, they could examine how the advertisements draw attention to a low initial price while placing important conditions in small print. Working on the same decision from these different angles would help pupils see why both calculation and careful reading matter outside school.\n\nThe main weakness of this arrangement is the risk that each teacher assumes a colleague has covered a particular topic. Schools could address this by giving one member of staff a checklist of essential skills and setting a joint project at the end of each year.\n\nWith that coordination in place, I believe existing subjects offer the better setting. Pupils would practise applying familiar academic skills to the financial choices they will have to make for themselves.")

  essay(18,2,
    "Some recently built public parks attract very few visitors, even in densely populated districts. Why might this happen? What can local authorities do to encourage more residents to use these parks? Develop your ideas with reasons and examples. Write at least 250 words.",
    "",
    ["从实际到达难度和设施与居民需求不匹配两方面解释，不要另写人口稀少。","先分析入口位置、绕路和道路阻隔，配对补充入口与安全过街措施。","再写设施偏向单一群体，提出调查未到访者和低成本试验。","用负担可控的调查与改造回应地方政府能做什么。"],
    "A new park can appear attractive on a plan and still play very little part in neighbourhood life. Even in a crowded district, the route to the entrance may be inconvenient and the facilities may offer residents few reasons to stay. Local authorities can address both problems by examining how people actually use the surrounding streets.\n\nOne obstacle is the distance people travel on foot. A block of flats might overlook a public garden but face a long fence with a single gate at the far end. If the route to that gate also involves crossing a busy road, a parent with a pushchair may decide that a short visit is hardly worth the effort. Council staff could walk the routes from nearby homes and schools, paying particular attention to the places where pedestrians already try to cross. A second entrance and a well-placed crossing could make a twenty-minute detour unnecessary.\n\nA further explanation is that the design reflects the interests of a narrow group of users. A park dominated by football pitches may be busy during an evening match and stand empty for the rest of the day. Older residents might welcome a level walking circuit with places to rest, while people working nearby might simply want a shaded table for lunch. To identify these needs, a council should speak to people at shops and bus stops as well as those already inside the park. It could then test inexpensive changes, such as movable seating, before paying for permanent structures.\n\nIn short, a convenient entrance can bring people into a park, and facilities suited to their daily routines can give them a reason to return. Both improvements depend on listening to residents who currently stay away.")

  essay(19,2,
    "Several cities have begun allowing residents to use public transport at a reduced fare outside peak hours. Do the advantages of offering this discount outweigh the disadvantages? Give reasons for your opinion and include relevant examples. Write at least 250 words.",
    "",
    ["题目讨论非高峰优惠，避免写成全面免票。","正面分析少量有弹性的出行如何给高峰腾出容量，举例说明另一类受益乘客。","反面考虑原有客流的收入损失及固定工时者不能直接享受优惠。","明确权衡标准是能否不减少班次而分散客流，并解释为何总体支持。"],
    "Lower fares outside the rush hour give passengers a financial reason to reconsider when they travel. I believe the benefits generally outweigh the drawbacks on busy urban routes where vehicles have plenty of spare seats during the middle of the day.\n\nThe strongest argument for a discount is that a relatively small shift in demand can improve the journey for many people. On a crowded morning bus, even five or six passengers waiting for a later departure might allow everyone at the last stop to board. People with flexible working hours could make this change regularly if the saving were large enough over a month. Workers who must arrive at a fixed time would benefit too, since they would be less likely to miss a connection because the first bus was full.\n\nCheaper travel can also widen access to services for people on limited incomes. A retired couple might choose to visit a market across town or attend a class at a community centre if the cost of two return tickets fell. On a bus already scheduled to run with empty seats, accommodating these passengers involves little additional expense.\n\nThere is a genuine financial risk for the operator. Some passengers who already travel at midday would pay less for exactly the same journeys, and extra ticket sales might fail to replace the lost income. If a city responded by cutting the frequency of its services, much of the benefit would disappear. I would therefore start with a modest discount on selected routes and monitor both ticket revenue and passenger numbers at peak times.\n\nWhere a city can maintain its timetable, the combination of easier boarding at busy times and cheaper journeys at quieter ones is worth a limited reduction in fare income.")

  essay(20,2,
    "In some workplaces, experienced employees spend part of their week teaching newer colleagues. Why might employers introduce this practice? What difficulties can it create for the employees who do the teaching? Support your answer with reasons and examples. Write at least 250 words.",
    "",
    ["第一问从雇主角度写减少重复错误、降低对个别员工的依赖。","用工厂质检异常说明经验如何传递，解释为什么书面记录可能不足。","第二问聚焦带教者的工作负荷和反馈压力，区别于新人的学习难点。","结尾概括动因与代价，若给建议须与已经分析的困难相连。"],
    "Employers often ask experienced staff to set aside time to teach colleagues who have recently joined the organisation. This can help a business avoid repeated mistakes and reduce its dependence on a handful of specialists. For the people giving the instruction, however, teaching can add considerably to the demands of their regular jobs.\n\nOne reason for introducing this arrangement is that experienced employees recognise problems which are difficult to describe in a manual. In a factory, for example, a technician might notice that a machine sounds slightly different just before it begins producing faulty parts. Working alongside a new recruit gives the technician an opportunity to draw attention to that sound and demonstrate which checks to perform. If several colleagues learn to recognise the warning, production can continue more reliably when the specialist is away. The employer also retains some of this knowledge when a long-serving employee retires.\n\nThe difficulty for the instructor is finding enough uninterrupted time to complete their own work. A manager may allocate two hours on a Friday for a training session while overlooking the preparation involved. Collecting examples, checking a learner’s work and answering questions during the rest of the week can take several more hours. Employees whose performance is measured by the number of tasks they complete may find themselves at a disadvantage.\n\nTeaching a colleague can also change a working relationship. An experienced employee may feel uncomfortable reporting that a friendly new team member is still making serious errors, especially if the report could affect that person’s employment.\n\nEmployers therefore have clear operational reasons to encourage colleagues to teach one another. They should recognise the extra workload and the strain of assessing a peer when deciding how much responsibility to give each instructor.")
})()
