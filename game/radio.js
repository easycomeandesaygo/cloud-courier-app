// Independent listening drills. Each gap accepts a single word or number.
(function () {
  'use strict'
  const bank = []
  function item(level,tag,text,q,opts,a,why,variants=[]) {
    const id = 'd' + String(bank.length+1).padStart(2,'0')
    const accept = [opts[a].toLowerCase(),...variants]
    bank.push({id,level,tag,text,q,opts,a,why,accept})
  }

  item(1,'数字辨听',
    "Welcome to the swimming club. We used to take sixteen beginners in each class. With a second instructor joining us, we can now take eighteen. Our advanced classes still have a limit of twelve.",
    "Each class now admits a maximum of ___ beginners.",
    ['16','18','12'],1,
    "used to 引出原上限 16，now 后的 18 才是初级班现有名额。12 对应高级班。",['eighteen'])

  item(1,'地点定位',
    "If you're collecting a parcel after six, please go to the pharmacy next door. The florist used to keep parcels for us, but like the bank, it now closes at five.",
    "After six, parcels can be collected from the ___.",
    ['pharmacy','florist','bank'],0,
    "after six 对应 pharmacy。花店过去代收，现在五点就关门。",['chemist','chemist’s',"chemist's"])

  item(1,'价格辨听',
    "A standard haircut is thirty pounds. Students normally pay twenty pounds, but there's a special offer this week. If you show a valid student card, it's just fifteen pounds until Saturday.",
    "This week, students with a valid card pay £___.",
    ['30','20','15'],2,
    "标准价 30，学生常规价 20。本周出示有效学生卡可享 15 英镑特价。",['fifteen','£15'])

  item(1,'时间改口',
    "I'm calling about your dental appointment on Tuesday. I've put you down for nine thirty. Sorry, that's the time the dentist arrives. Your appointment actually starts at nine forty in the morning.",
    "Tuesday’s appointment begins at ___ a.m.",
    ['9:40','9:30','9:14'],0,
    "Sorry 后纠正了时间。九点半是牙医到达时间，九点四十才开始看诊。",['09:40','9.40','09.40','940','0940','9:40am','9:40 am','nine forty'])

  item(1,'专名拼写',
    "My first name is Anna, and the surname for the account is Benton. Let me spell that for you. B, E, N, T, O, N. People sometimes put a D in the middle by mistake.",
    "The account holder is Anna ___.",
    ['Bendon','Benson','Benton'],2,
    "逐字拼读为 B E N T O N。说话人特意提醒第四个字母容易被误写成 D。")

  item(1,'日期辨听',
    "The new yoga course was due to start in March. Repairs to the studio have pushed the first session back to April. The course will still finish in June as originally planned.",
    "The first session has been moved to ___.",
    ['March','April','June'],1,
    "pushed ... back to 表示推迟到四月。三月是原计划，六月是结束月份。",['apr','apr.'])

  item(1,'物品辨听',
    "For your first tennis lesson you can borrow a racket, and we'll supply the balls. There's a water fountain beside the court, so all you need to bring is an empty bottle.",
    "Players should bring an empty ___.",
    ['bottle','basket','bag'],0,
    "球拍可借，球由场馆提供。all you need to bring 后面指出自己要带空水瓶。")

  item(1,'数字辨听',
    "The paperwork for your washing machine says flat fifty, but I think that's wrong. Could you correct it to flat fifteen, please? That's one followed by five. The building itself is number eighty.",
    "The correct delivery address is flat ___.",
    ['50','80','15'],2,
    "fifty 是误写的 50，one followed by five 确认是 15。80 是楼号。",['fifteen'])

  item(1,'地点定位',
    "The cash machine near the entrance has been removed. You'll find another one in the basement, opposite the lifts. There's also a change machine in the lobby, but that only gives coins.",
    "The remaining cash machine is in the ___.",
    ['lobby','basement','entrance'],1,
    "入口的取款机已移走，另一台在 basement。大厅的 change machine 是换硬币的机器。")

  item(1,'细节定位',
    "Our lunch menu usually includes tomato soup. We've run out of tomatoes today, so the soup is made with carrots instead. The mushrooms on the counter are for tomorrow's pies.",
    "Today’s soup is made with ___.",
    ['carrots','tomatoes','mushrooms'],0,
    "instead 对应今天临时换用的 carrots。tomato 是通常的口味，mushrooms 留给明天。",['carrot'])

  item(2,'价格计算',
    "The repair itself comes to sixty pounds, including the new part. There's also a ten pound charge for coming to your house. You paid twenty pounds in advance, so there'll be fifty pounds left to settle on the day.",
    "The amount still due on the day of the repair is £___.",
    ['60','70','50'],2,
    "left to settle 指尚需结清的金额。维修 60 加上门费 10，减去预付 20，还需支付 50。",['fifty','£50'])

  item(2,'专名拼写',
    "Please address your application to the recruitment officer, Helen Stewart. There are several ways of writing that surname. Hers goes S, T, E, W, A, R, T. Don't use the shorter version with a U.",
    "The recruitment officer’s full name is Helen ___.",
    ['Stuart','Stewart','Steward'],1,
    "拼读中有 E W，末尾是 T。Stuart 是录音中特意排除的另一种拼法。")

  item(2,'时间辨听',
    "Your train leaves at a quarter past eight this evening. Boarding closes ten minutes before departure, at five past eight. We'd suggest reaching the station by a quarter to eight to allow time for the lifts.",
    "Boarding closes at ___ p.m.",
    ['8:05','8:15','7:45'],0,
    "five past eight 即 8:05。8:15 是发车时刻，7:45 是建议到站时间。",['08:05','8.05','08.05','805','0805','20:05','20.05','2005','8:05pm','8:05 pm','five past eight'])

  item(2,'同义替换',
    "The drama society provides costumes and pays for transport to the theatre. Meals are a different matter. Cast members used to receive a small allowance for these, but this year they must cover the cost themselves.",
    "Actors now have to pay for their own ___.",
    ['costumes','meals','transport'],1,
    "actors 对应 cast members，pay for 对应 cover the cost。these 回指 meals，补贴已取消。",['food'])

  item(2,'数字辨听',
    "In our latest staff poll, fourteen per cent wanted longer lunch breaks. Nearly three times as many, forty per cent, preferred an earlier finish. The rest, forty-six per cent, wanted no change at all.",
    "An earlier end to the working day was preferred by ___% of staff.",
    ['14','46','40'],2,
    "earlier finish 对应提前下班。注意 fourteen 和 forty 的重音区别，46% 选择维持原状。",['forty','40%'])

  item(2,'改口纠正',
    "There are two entrances to the factory, one on Church Street and the other on Mill Street. New employees should use the gate on Mill Street. My mistake, that's for deliveries. Please use Church Street on your first day.",
    "On their first day, staff should enter from ___ Street.",
    ['Church','Mill','Gate'],0,
    "My mistake 提示改口。Mill Street 供送货使用，第一天报到请走 Church Street。")

  item(2,'流程辨听',
    "Before you send us the damaged jacket, let us know what went wrong. There's no need to enclose the receipt as we have your order number. The only document to put inside the package is the returns form.",
    "Customers should include the returns ___ inside the package.",
    ['receipt','label','form'],2,
    "the only document 限定了要装进包裹的文件。需要退货表格 form，无须附收据。")

  item(2,'期限辨听',
    "You can keep ordinary tools for a week. Power tools are different. In winter the loan period is five days, but from May to September we cut that to three days because so many people are waiting.",
    "The maximum loan for power tools in July is ___ days.",
    ['5','3','7'],1,
    "七月属于 May to September 这一时段。cut that to three 是缩短到三天。",['three'])

  item(2,'地点定位',
    "Once you've changed into your uniform, leave your shoes in the lockers. Small valuables should go in the safe inside the office. The cupboard beside the lockers is reserved for cleaning products, so keep personal items out of it.",
    "Small valuables should be placed in the office ___.",
    ['safe','cupboard','lockers'],0,
    "题干将 the safe inside the office 压缩为 the office safe。鞋子放储物柜，清洁用品放橱柜。")

  item(2,'条件辨听',
    "A passport is acceptable as proof of identity, but it won't confirm where you live. For that, please provide a recent electricity bill. A phone bill was acceptable last year, but we've had to tighten the rules.",
    "The required proof of address is a recent ___ bill.",
    ['phone','electricity','water'],1,
    "proof of address 对应 confirm where you live。护照用于确认身份，电话账单是去年的规定。",['electric'])

  item(3,'研究方法',
    "We considered using interviews to find out how nurses divided their time. The pilot revealed that brief interruptions rarely featured in their accounts. We therefore relied on direct observation for the main study, with a researcher shadowing each nurse throughout a shift.",
    "The main study used direct ___ to capture short interruptions.",
    ['observation','measurement','comparison'],0,
    "pilot 指预试。访谈容易漏掉短暂中断，therefore 引出正式研究采用的直接观察。")

  item(3,'数据辨听',
    "In absolute terms, the largest increase in enrolment occurred in engineering, with sixty additional students. Expressed as a proportion of the previous intake, however, the rise in languages was greater, at sixteen per cent, compared with just six per cent in engineering.",
    "Enrolment in languages increased by ___%.",
    ['60','6','16'],2,
    "语言专业的相对增幅是 sixteen per cent。sixty 是工程专业新增人数，6% 才是其增幅。",['sixteen','16%'])

  item(3,'同义替换',
    "The textile samples looked remarkably similar under ordinary lighting. It was only when we examined the fibres under a microscope that the distinction became apparent. The cheaper material contained traces of wool, despite being labelled as pure cotton.",
    "An unexpected fibre in the cheaper fabric was ___.",
    ['cotton','wool','silk'],1,
    "unexpected 指标签上没有标出的成分。pure cotton 是标签所称，实际检测到 traces of wool。")

  item(3,'因果辨听',
    "Several of the seedlings wilted despite regular watering. Our first suspicion was a shortage of nutrients, which the soil tests failed to confirm. The decisive factor turned out to be salinity, as salt had accumulated in the containers over successive trials.",
    "The main cause of wilting was high soil ___.",
    ['temperature','acidity','salinity'],2,
    "first suspicion 是初步猜测。the decisive factor turned out to be 引出最后确认的盐度问题。")

  item(3,'变量控制',
    "To isolate the effect of background colour on reading speed, we varied the hue of the screen while keeping its brightness constant. Participants were free to adjust the size of the letters before the trial began.",
    "The screen property held constant across colours was ___.",
    ['brightness','hue','size'],0,
    "held constant 对应 keeping ... constant。hue 是改变的色调，字号可以在试验前自行调整。")

  item(3,'证据定位',
    "Initially we dated the settlement by comparing ancient coins with finds from neighbouring valleys. Those estimates varied widely. The chronology we now use is based on the analysis of charcoal recovered from the lowest layer of a domestic hearth.",
    "The revised dating of the settlement is based on an analysis of ___.",
    ['coins','charcoal','timber'],1,
    "revised dating 对应 chronology we now use。最初的比对结果分歧较大，现采用炉底木炭分析结果。")

  item(3,'研究结论',
    "The drop in employee turnover was initially credited to a pay rise. An anonymous staff survey, however, pointed elsewhere. Staff who stayed repeatedly cited greater flexibility in arranging shifts, whereas the shorter commute mentioned in the press applied to very few employees.",
    "Retained staff particularly valued increased ___ in scheduling shifts.",
    ['pay','flexibility','certainty'],1,
    "retained staff 对应 staff who stayed。员工反复提及排班灵活性，涨薪是最初的归因。")

  item(3,'转折辨听',
    "We had anticipated that the glass panels would lose most heat through their centres. Thermal imaging showed that these areas were well insulated. The edges performed relatively well too. It was the narrow joints between adjacent panels that accounted for the bulk of the loss.",
    "Most heat escaped through the ___ between panels.",
    ['joints','edges','centres'],0,
    "the bulk of 等于 most。centres 是预期，edges 表现也好，强调句 It was ... that 突出接缝。")

  item(3,'数据辨听',
    "Although we recruited a hundred and twenty adults, eight withdrew before training began. A further twelve failed to complete the follow-up test. That left exactly a hundred participants with complete records, and only these were included in the final analysis.",
    "The final analysis included ___ adults.",
    ['120','112','100'],2,
    "recruited 是招募量。120 人中先退出 8 人，后有 12 人未完成复测，最终分析使用 100 人数据。",['one hundred','a hundred','hundred'])

  item(3,'局限辨听',
    "It might seem that the chief obstacle to restoring these manuscripts was the fragility of the paper. In practice, we stabilised the sheets fairly quickly. What delayed the project was the difficulty of removing the adhesive left by earlier repairs.",
    "The delay was caused by problems removing old ___.",
    ['paper','ink','adhesive'],2,
    "What delayed the project 后给出真正原因。难点是清除过去修补时留下的黏合剂，纸张问题很快解决。",['glue'])

  window.RADIO=bank
})()
