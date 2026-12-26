'use strict';
(() => {
  function talk(n, part, q, cues, sample, tip) {
    window.SPEAK.push({ id: 's' + n, part, q, cues, sample, tip });
  }

  function essay(n, part, q, data, plan, sample) {
    window.ESSAY.push({ id: 'e' + n, part, q, data, plan, sample });
  }

  // Speaking Part 1 (s106..s120)
  talk(106, 1,
    'Do you usually carry an umbrella when rain is forecast?',
    ['Your usual habit', 'When it does not work well'],
    'Only if I’m wearing smart clothes. Most of the year I rely on a hooded waterproof jacket instead, mainly because the wind funnels across the bridge near my office and turns folding umbrellas inside out within seconds. Keeping both hands free on the stairs at the station is much easier too.',
    'Only if 先给出有条件的习惯，再用 wind funnels across 和 turn ... inside out 写出折伞在桥上被吹翻的具体画面。');

  talk(107, 1,
    'How often do you visit a public library?',
    ['How often you go', 'What you normally do there'],
    'Roughly once a fortnight. I reserve books online during the week and pop in on Saturday morning to pick them up from the hold shelf. While I’m there, I usually sit by the tall windows on the first floor for twenty minutes and flick through a couple of architecture magazines.',
    'once a fortnight 是地道的英式频率表达。pop in 和 flick through 分别自然描述顺路进去和随手翻阅杂志。');

  talk(108, 1,
    'When you visit a museum, do you use an audio guide or read the labels yourself?',
    ['Your usual preference', 'An occasion when you switch'],
    'I generally stick to the printed labels so I can move at my own pace. Audio guides sometimes linger on an object I’m ready to walk past. That said, I did hire one in an old historic house last spring, and it pointed out ceiling carvings I’d never have spotted alone.',
    'move at my own pace 说明自己读说明牌的理由，That said 自然引出古宅参观的例外，并用 did hire 强调那次实际经历。');

  talk(109, 1,
    'How do you use the windowsills or balcony in your home?',
    ['What you keep there', 'A small routine connected with it'],
    'My kitchen windowsill is lined with terracotta pots of mint, rosemary and chillies because it gets the morning sun. I snip a bit off most evenings while the pan’s heating up. The only nuisance is remembering to move the pots aside whenever I want to swing the casement window wide open.',
    'be lined with 适合描写窗台一字排开的花盆。结尾补上开窗时要先挪花盆的小麻烦，口语细节立刻真实起来。');

  talk(110, 1,
    'Is there a bridge near where you live that you cross regularly?',
    ['What kind of bridge it is', 'What you notice when crossing it'],
    'There’s a narrow steel footbridge over the railway tracks about five minutes from my flat. You can feel a slight hum through the handrails whenever a freight train rolls underneath. On clear winter evenings people often pause at the top for a moment because you get an unobstructed view west.',
    '借助触觉细节 a slight hum through the handrails 和冬日晚霞的视野，把一座普通天桥讲得立体可感。');

  talk(111, 1,
    'Do you like lending your favourite books to friends?',
    ['How willing you are', 'One precaution or habit'],
    'I’m happy to lend paperbacks, though I’ve started lightly pencilling my name inside the front cover after losing the same novel twice. The best part is getting a book back and finding out which chapter made a friend laugh, especially when it wasn’t the bit I remembered most.',
    '用 losing the same novel twice 幽默解释为什么铅笔署名，再用 the best part is 把借书变成朋友间的阅读交流。');

  talk(112, 1,
    'Have you ever mended an item of clothing yourself?',
    ['What you fixed', 'How well the repair held up'],
    'Nothing ambitious, just loose coat buttons and the odd split seam on a pocket. I keep a tiny tin of needles and heavy dark thread in my desk drawer. My stitching on the inside wouldn’t win any prizes, to be honest, but none of those buttons has come off again.',
    'Nothing ambitious 先谦虚界定范围，the odd 表示偶尔遇到的，wouldn’t win any prizes 带一点英式自嘲。');

  talk(113, 1,
    'When was the last time you sent a parcel or letter by post?',
    ['What you sent', 'Who it was for'],
    'About three weeks ago I posted a tin of loose-leaf tea and a woollen scarf to my cousin in Edinburgh. I wrapped the box in brown paper at the post office counter and watched the clerk weigh it almost to the gram so it slipped into the cheaper postage band.',
    '直接用三周前的寄件场景回答 when，slip into the cheaper postage band 把邮局称重卡进低一档邮费的细节说得很地道。');

  talk(114, 1,
    'Do you ever stop to watch street performers?',
    ['What makes you stop', 'When you walk straight past'],
    'If I’m not rushing for a train, I’ll happily pause for a song or two. There’s an older man who plays accordion tunes outside our station entrance on Thursdays, and he’s got wonderful timing. I tend to steer clear of acts that pull reluctant passers-by into the middle of a circle, though.',
    '对比乐意驻足和主动绕开的情形。steer clear of 表示避开，句尾 though 轻松补出自己不喜欢被拉上场的边界。');

  talk(115, 1,
    'Do you wear a wristwatch or check the time on your phone?',
    ['What you use most days', 'Why it suits you'],
    'I wear an old analogue watch with a leather strap almost every day. If I pull my phone out just to check the time, I inevitably end up reading three notifications I didn’t need to see. Glancing at my wrist in a meeting is also far less rude.',
    '对比看手机顺带刷通知的连锁反应，inevitably end up doing 自然点出戴指针表对专注度和礼貌的好处。');

  talk(116, 1,
    'Do you usually take the stairs or the lift in tall buildings?',
    ['Your rule of thumb', 'When you break that rule'],
    'My rule of thumb is stairs up to the fourth floor and the lift for anything higher. Walking up a few flights wakes my legs up after sitting at a computer all morning. That rule goes straight out of the window, of course, if I’m lugging two heavy bags of groceries.',
    'rule of thumb 指日常经验法则，go out of the window 形象地表示原则在拎重物时立刻作废，lug 比 carry 更显吃力。');

  talk(117, 1,
    'Is there a seasonal fruit you particularly look forward to each year?',
    ['Which fruit it is', 'How you usually eat it'],
    'Crisp autumn persimmons, without a doubt. They’re only really at their best for about three weeks in late October, so I buy a small paper bag of them from the greengrocer on my walk home. I slice one over plain yoghurt after dinner while the skin still has a slight crunch.',
    'at their best 表示口感最佳的时令期。交代在回家路上用纸袋买几个、切片配原味酸奶，短短几句就有生活质感。');

  talk(118, 1,
    'Do you keep instruction manuals for household appliances?',
    ['What you do with them', 'Whether they ever prove useful'],
    'I stuff them all into one fat plastic folder at the back of a kitchen cupboard. Ninety per cent of them never see the light of day again, until the washing machine flashes an obscure error code on a Sunday night and having the booklet saves half an hour of searching.',
    'never see the light of day 幽默形容说明书常年不见天日，紧接 until 引出周日晚洗衣机报错的救急时刻。');

  talk(119, 1,
    'Do you like chatting while you are having your hair cut?',
    ['How much you talk', 'Why you prefer that'],
    'We usually exchange a few friendly remarks about the week while the cape goes on, and then lapse into a comfortable silence once the scissors get going. I have to take my glasses off anyway, so I’m quite content to sit still and listen to the hum of the hairdryers.',
    'lapse into a comfortable silence 精准表达自然安静下来而不尴尬，摘掉眼镜这一真实限制让偏好显得顺理成章。');

  talk(120, 1,
    'Are there any small bakeries in your neighbourhood?',
    ['Where one is located', 'What draws people there'],
    'There’s a tiny corner bakery two streets away from my flat that pulls trays of walnut and cinnamon rolls out of the oven around five o’clock. You can smell them halfway down the street just as commuters come off the bus, so resisting them on a cold afternoon takes real willpower.',
    '把出炉时间定在下午五点通勤者下公交的时刻，用嗅觉细节 halfway down the street 和 takes real willpower 收尾。');

  // Speaking Part 2 (s121..s135)
  talk(121, 2,
    'Describe a map or diagram that helped you understand a complicated place or system.',
    ['Where you saw the map or diagram', 'What place or system it showed', 'Why the situation was confusing at first', 'How the diagram helped you use it'],
    'A couple of winters ago I met my elderly aunt at a huge underground railway interchange to help her catch an airport express with two heavy suitcases. Five lines crossed there at different depths, and the overhead signs kept pointing us towards escalators that stopped one level short of the concourse.\n\nAfter going round in circles for ten minutes, I spotted a cutaway three-dimensional diagram printed on a pillar beside the ticket gates. Instead of flattening everything onto a plain street grid, the designer had sliced the station open sideways like a doll’s house, with each level shaded a distinct colour.\n\nWithin thirty seconds I could see why we’d been getting stuck. The step-free lift didn’t run straight from top to bottom; you had to ride one short lift to a mezzanine corridor, walk fifty paces past a pharmacy and take a second lift down to the airport platform.\n\nOnce I had that mental picture of the layers stacked on top of each other, the whole journey felt effortless. We reached the platform with twelve minutes to spare. I even snapped a photo of the pillar diagram and sent it to my aunt for her return trip, because no navigation app on my phone had shown where those underground corridors actually connected.',
    '先写平面指示牌让人绕圈的困境，再用 sliced the station open sideways like a doll’s house 比喻剖面图如何一眼理清换乘电梯的错层结构。');

  talk(122, 2,
    'Describe a time you had to take shelter outdoors during sudden bad weather.',
    ['Where you were', 'How quickly the weather changed', 'Where you sheltered and who else was there', 'What made the wait memorable'],
    'Last April I went for an afternoon walk round a large reservoir on the edge of town. When I set off along the embankment path the sky was bright, if a little breezy, so I hadn’t bothered bringing anything heavier than a cotton shirt and a windbreaker.\n\nHalfway round, the temperature dropped noticeably and the water turned dark slate grey. Before I could reach the visitor car park, pea-sized hailstones started rattling off the gravel path. I sprinted for an old octagonal wooden bandstand on a low rise beside the meadow.\n\nTwo cyclists and a man walking a very soggy spaniel had had exactly the same idea a minute earlier. We all stood clustered near the centre post because the wind was blowing hail sideways under the eaves. The dog shook itself thoroughly, which broke the ice and got everyone laughing.\n\nOne of the cyclists pulled a thermos of ginger tea from his pannier and insisted on pouring small plastic cupfuls to warm our hands while the hail hammered on the timber roof. Within twenty minutes the cloud blew over and steam began rising off the grass. What could easily have been a miserable soaking turned into a remarkably cheerful half-hour with complete strangers.',
    '用气温骤降、水面变暗和冰雹敲击碎石铺垫天气突变；break the ice 巧妙双关小狗甩水打破陌生人之间的拘谨。');

  talk(123, 2,
    'Describe a quiet street or lane that you discovered by accident.',
    ['Where the street is', 'Why you turned down it', 'What you saw and heard there', 'Why you have returned since then'],
    'Earlier this year the main road between my dentist’s surgery and the tram stop was dug up for emergency water-pipe repairs. Rather than squeeze along temporary barriers next to pneumatic drills, I ducked through a narrow brick archway that looked as though it might lead in roughly the right direction.\n\nFifty metres in, the traffic roar dropped to an indistinct murmur. I found myself in a cobbled lane flanked by old two-storey stone workshops from the nineteenth century. One had been converted into a bookbinder’s studio, and through the tall sash window I could see brass presses and stacks of marbled endpapers.\n\nHalfway along, the lane widened around a tiny triangular courtyard with an ancient fig tree growing out of a raised stone bed and a pair of weathered green benches underneath. The only sounds were blackbirds fossicking in dry leaves and the occasional clink of cups from a resident’s upstairs kitchen.\n\nIt rejoined the avenue right beside my tram stop, cutting out two noisy junctions altogether. Now I deliberately walk that route whenever I’m in the district, often ten minutes early just to sit under the fig tree and read a few pages in peace.',
    '以主干道施工钻机声与穿过砖拱门后车流变成 indistinct murmur 作听觉反差，借助装订工坊和无花果树长椅勾勒僻静小巷。');

  talk(124, 2,
    'Describe a public talk or lecture that changed the way you thought about a subject.',
    ['What the talk was about', 'Where and why you attended it', 'How the speaker explained the topic', 'How it altered your perspective'],
    'Last autumn I went to a free evening lecture at our civic hall given by a senior editor who works on a major English dictionary. A friend in linguistics had booked two seats, and I went along largely to keep him company, assuming dictionary making was mostly about policing people’s grammar.\n\nWithin five minutes the speaker had completely overturned that idea. She projected photographs of handwritten citation slips from a century ago alongside modern corpus graphs tracking millions of everyday conversations, recipes and local newspapers.\n\nTo show how a new sense enters the dictionary, she took three ordinary words whose meanings had shifted quietly over twenty years and asked the audience to vote on whether each usage sounded natural or wrong. Almost everyone under forty voted one way and older listeners another, yet she demonstrated from nineteenth-century letters that people had complained in identical terms about words we now consider formal English.\n\nI left realising that a dictionary isn’t a rulebook handed down from above, but a careful record of how communities actually make themselves understood. Since that evening I’ve become far more curious—and much less judgemental—whenever I hear younger colleagues use a familiar word in an unfamiliar way.',
    '先立一个常见误解 policing people’s grammar，再讲主讲人如何用现场投票和百年信件推翻它，前后认知转变非常清晰。');

  talk(125, 2,
    'Describe a public facility in your town or city that works particularly well.',
    ['What the facility is and where it stands', 'How often you use it', 'Which design details make it effective', 'How it benefits the wider neighbourhood'],
    'Beneath the forecourt of our suburban railway station there’s a municipal bicycle hub that opened about two years ago, and it’s comfortably the best-thought-out piece of civic infrastructure I use. I park my commuter bike there four mornings a week before catching the train into town.\n\nBefore it was built, railings all around the square were jammed with rusty locked frames, blocking pushchairs and forcing latecomers to chain bikes to lampposts two streets away. Instead of putting up signs threatening fines, the council hollowed out a bright, glass-fronted undercroft with step-free ramps fitted with narrow wheel channels alongside the stairs.\n\nInside, two-tier racks have gas-assisted struts, so lifting a heavy Dutch-style bike onto an upper slot takes almost no upper-body strength. Just inside the swipe-card door there’s a sturdy public repair stand with tethered hex keys and a cast-iron foot pump whose pressure gauge actually works.\n\nBecause entry uses the same travel card as the train and costs nothing for the first sixteen hours, people genuinely use it. The station square upstairs feels twice as open for pedestrians, and twice already that foot pump has saved me from pushing a soft tyre home in the dark.',
    '对比改造前栏杆锁满自行车、堵住婴儿车的乱象与改造后斜坡轮槽、省力双层车架、自带打气筒的细节，说明好设施赢在贴合日常动作。');

  talk(126, 2,
    'Describe a book or long article that you read twice and appreciated differently the second time.',
    ['What the text was about', 'When you first read it and what you thought', 'Why you picked it up again later', 'What stood out on the second reading'],
    'A book that changed completely for me between two readings is a short novel about an ageing lighthouse keeper on a northern peninsula and his grown-up daughter who visits him for one week before the lamp is automated. I first had to read it for a school class when I was sixteen.\n\nAt the time I found it painfully slow. I kept waiting for a dramatic shipwreck or a fierce argument, and because neither arrived, I skimmed through their long conversations over mending nets and painting window frames just to pass the quiz.\n\nI picked the same paperback off my parents’ shelf eight years later while staying home over a quiet winter weekend, about two years after moving to another city for my first job. Almost from the first chapter it felt like a different book.\n\nWhat had looked like dull small talk at sixteen turned out to be full of unspoken affection. Whenever the father wanted to ask whether his daughter was lonely in the city, he talked instead about migrating geese or whether the kitchen stove drew properly in an east wind. Having experienced those slightly awkward Sunday phone calls with my own dad made every hesitation ring true.',
    '以十六岁嫌情节慢、盼暴风雨，对比二十四岁离家工作后重读读懂父女借修渔网和炉火话家常的含蓄牵挂，个人成长让二次阅读自然升华。');

  talk(127, 2,
    'Describe a historical building you visited that taught you how people used to live or work.',
    ['What building it was and where', 'What its original purpose had been', 'Which physical features caught your eye', 'What those details revealed about daily life'],
    'Last summer I visited a restored eighteenth-century water-powered flour mill set beside a weir in a steep rural valley. Unlike grand castles rope-barriered off with velvet cords, this three-storey stone building still had all its timber shafts, leather belts and millstones connected to an outside waterwheel.\n\nA volunteer miller opened the sluice gate for fifteen minutes so we could watch the gearing engage. What struck me immediately wasn’t just the low rumble vibrating through the floorboards, but how intelligently gravity had been used to spare human backs in an era before electricity.\n\nGrain sacks were hoisted right to the top attic by water power through hinged trapdoors that snapped shut automatically behind each sack. From there, grain trickled down wooden chutes to the grinding stones on the middle floor and emerged as warm flour into canvas sacks at ground level.\n\nNear the miller’s stool hung a tiny wooden paddle resting on the grain hopper; the moment the grain ran dangerously low, the paddle dropped and rang a brass cowbell above the noise of the wheel. Seeing worn thumb marks on the lever made Victorian engineering feel practical, noisy and intensely human rather than distant history.',
    '聚焦重力滑槽、自动拍合的活板门和粮斗见底自动敲响铜铃三个机械细节，把古建筑如何反映昔日劳动智慧讲得画面感十足。');

  talk(128, 2,
    'Describe a simple rule that improved a shared space you use.',
    ['Which shared space it was', 'What problem kept happening before', 'How the rule worked in practice', 'Why people accepted and followed it'],
    'In the shared kitchen on our office floor, forty people share one large refrigerator and a single stretch of counter beside the sink. By Thursday afternoon it used to be a war zone: half-empty milk cartons nobody dared throw out, unlabelled plastic tubs wedged three layers deep and passive-aggressive yellow sticky notes taped to the door.\n\nWhen a new facilities coordinator joined last spring, everyone expected a stern email threatening fines. Instead, she cleared one middle shelf, placed a bright green tray there labelled “Help yourself”, and introduced a single Friday four-o’clock rule.\n\nAnything you wanted kept over the weekend simply needed your initials and Friday’s date written on a roll of masking tape mounted magnet-style right on the fridge door. Unmarked items at four o’clock were either moved onto the green tray if unopened or composted before cleaners wiped the shelves.\n\nBecause the masking tape and marker pen hung literally at eye level, labelling lunch took three seconds rather than hunting for stationery. Better still, the green tray turned forgotten yoghurts and spare lemons into something colleagues shared before heading home. Within three weeks the angry notes vanished completely.',
    '揭示规则奏效的关键不是严厉警告，而是把胶带和记号笔吸在冰箱门平视高度降低执行阻力，并用绿色共享托盘化解剩食矛盾。');

  talk(129, 2,
    'Describe a time when you helped someone who was new to your school, workplace, or neighbourhood.',
    ['Who the newcomer was', 'What difficulties they were facing', 'What practical help you offered', 'How your relationship developed afterwards'],
    'Last October a retired couple moved into the ground-floor flat directly beneath mine after downsizing from a village house they’d lived in for thirty years. On their second evening I bumped into the husband in the entrance hall staring baffled at three differently coloured recycling bins and a laminated municipal chart covered in tiny icons.\n\nMoving from a country lane to an apartment block comes with dozens of unwritten quirks—from which Tuesday fortnight glass crates go out to where the water stopcock hides in the basement corridor. Over the next twenty minutes I walked him down to show him his numbered meter cupboard and jotted the bin days onto a postcard for their hallway hook.\n\nThe following Saturday morning I walked both of them two streets round the corner to introduce them to the locksmith who cuts reliable spare security keys at half the high-street price, and pointed out which bakery queue moves fastest before nine.\n\nNone of it took much effort, yet they told me later it stopped the city feeling anonymous during a daunting first week. Now they insist on taking in parcels for me whenever I’m at work, and every few weeks a warm slice of plum cake comes upstairs on a saucer.',
    '针对从乡村搬进城市公寓的老夫妻，选垃圾分类日、地下室水阀位置和配钥匙小店三件最接地气的小事，体现邻里互助的温度。');

  talk(130, 2,
    'Describe a handmade object that someone gave you.',
    ['Who made and gave it to you', 'What materials it was made from', 'What details show it was made by hand', 'How you use or look after it today'],
    'One possession I’m genuinely fond of is a waxed-canvas roll for watercolour brushes that a college friend stitched for me before I went on a sketching trip. He’d been helping his father replace a faded striped canvas awning above their family hardware shop and salvaged a clean offcut from the heavy fabric.\n\nInstead of buying thin synthetic cloth, he washed and waxed the canvas himself, folded the lower third up into twelve narrow pockets and sewed them on an old treadle machine. Because my favourite palette knife has an awkwardly wide wooden handle, he measured my actual kit on the sly and left one extra-wide slot on the right-hand edge.\n\nYou can tell straight away it wasn’t stamped out in a factory. Two of the brass rivets holding the leather tie strap sit slightly off-centre, and inside the hem there’s a neat zig-zag darn where the needle skipped on the thick double seam.\n\nFive years on, the green stripe has softened to the feel of worn suede and shrugs off drizzle whenever I paint outdoors. Every time I unroll it on a park bench, that custom-sized pocket reminds me how thoughtfully he paid attention.',
    '突出手工痕迹：旧遮阳篷布料、偷偷量好尺寸留出的宽刮刀插槽、略偏的黄铜铆钉，让物件承载朋友的用心而不流于空洞抒情。');

  talk(131, 2,
    'Describe a time when you cooked or prepared food for a group of people.',
    ['Who the people were and what the occasion was', 'What you decided to prepare', 'A challenge you ran into while preparing it', 'How everyone reacted to the meal'],
    'Two winters ago heavy snow closed the main rail line north on the Friday evening before a public holiday, stranding four colleagues and my flatmate in town after everyone had already run down their fridges in expectation of travelling home. Since my flat was ten minutes’ walk from the station, I invited everyone back for supper.\n\nFeeding six hungry people at short notice got trickier when I remembered one colleague didn’t eat dairy and another avoided gluten. Rummaging through the pantry, I found a sack of large baking potatoes, tins of chickpeas, garlic, olive oil and two punnets of chestnut mushrooms.\n\nI decided on a build-your-own baked potato spread down the middle of the table. My miscalculation was cramming six oversized potatoes onto two shelves of a small electric oven; after fifty minutes the ones on the top shelf were crisp while the bottom three were still stubbornly rock-hard in the middle.\n\nTo rescue dinner before everyone starved, I halved the undercooked ones, brushed the cut faces with rosemary oil and seared them face-down in a heavy cast-iron frying pan while someone else tossed garlicky chickpeas and mushrooms. Honestly, those smoky pan-crisped halves turned out nicer than the proper oven ones, and nobody minded eating at nine o’clock.',
    '以暴雪封路临时留宿六人且有忌口开篇，把小烤箱上下层受热不均的突发状况及切半用铸铁锅煎脆的补救写得活灵活现。');

  talk(132, 2,
    'Describe an exhibition, museum display, or archive item that surprised you.',
    ['Where you saw the display', 'What objects were shown', 'Why it differed from what you expected', 'What stayed in your mind afterwards'],
    'While waiting two hours for a coastal ferry last summer, I wandered into a tiny local maritime archive housed in an old customs building by the quay. Expecting dusty oil paintings of admirals and brass telescopes, I almost walked past a glass case near the back corner containing three pocket notebooks that had belonged to nineteenth-century harbour pilots.\n\nEach booklet was scarcely larger than a playing card, bound in oiled leather stained dark with salt water so it could survive inside a coat pocket on an open rowing boat. What astonished me was the delicacy of the pencil drawings inside.\n\nBecause treacherous sandbars shifted after winter gales and buoys were scarce, pilots sketched exact shoreline silhouettes from sea level—lining up a church spire directly behind a cleft cliff, for instance, to mark the safe deep-water channel. Beside each horizon profile were cramped, razor-sharp notes recording tidal currents and hidden rock ledges.\n\nI’d always pictured old seafarers as rough, instinctive characters, yet those pages looked like the work of patient botanical illustrators whose accuracy kept entire crews alive. Standing outside on the ferry deck an hour later, I couldn’t stop scanning the headlands to line landmarks up the way those notebooks did.',
    '用预设的海军油画对比巴掌大油皮领航员手绘本，通过教堂尖顶与悬崖对齐标示安全水道的细节，解释展品为何令人震撼。');

  talk(133, 2,
    'Describe a time when you worked or studied in an unusual location.',
    ['Where you chose to work or study', 'Why your usual place was unavailable', 'What the environment was like', 'How productive you managed to be'],
    'During final revision week for a thermodynamics exam a couple of years ago, workmen began drilling into the concrete stairwell right outside my flat at eight in the morning to replace heating pipes. The university library was packed shoulder to shoulder, and nearby cafés were playing loud pop music.\n\nRemembering that municipal botanical glasshouses stayed free on weekday mornings, I packed my lecture notes and calculator and walked fifteen minutes to the Victorian palm conservatory in the city park. Tucked behind a bank of giant ferns in the subtropical wing was a dry slatted timber bench nobody else was using.\n\nAt first it felt slightly surreal solving heat-transfer equations surrounded by banana leaves and the earthy smell of damp bark mulch. There was no Wi-Fi signal inside the iron-framed dome, which turned out to be an unexpected blessing because I couldn’t procrastinate online whenever a problem got thorny.\n\nEvery forty minutes, when an overhead misting nozzle hissed softly for ten seconds at the far end of the path, I looked up to rest my eyes on green foliage before tackling the next past paper. In three uninterrupted hours I cleared topics I’d been dreading all week.',
    '选植物园温室长椅备考这一独特地点，点出铁架穹顶无 Wi-Fi 反而断绝分心，配合定时喷雾抬头护眼的节奏，把学习效率讲得有理有据。');

  talk(134, 2,
    'Describe a plant, tree, or garden that you have watched change over the seasons.',
    ['Where it grows and how often you see it', 'How it looks at different times of year', 'How people or wildlife interact with it', 'Why watching those changes matters to you'],
    'Right outside the landing window on the third floor of my workplace grows a mature crab-apple tree anchored in a small paved courtyard. Because I climb past that window with my mug of tea every weekday morning, I’ve inadvertently watched it through four full cycles of the year.\n\nIn mid-April, almost overnight, bare crooked branches disappear under clouds of pink-tipped white blossom, brightening the whole brick well between the offices. By July the canopy thickens into dense green leaves that cast welcome shade across the staff bicycle racks and wooden lunch table underneath.\n\nMy favourite transformation arrives in October, when hundreds of miniature crimson apples hang like glass baubles while the foliage shifts to copper. Even after the first sharp November frost strips every leaf onto the paving slabs in a couple of windy afternoons, dozens of wrinkled little fruits cling on into January.\n\nOn bleak winter mornings flocks of thrushes and blackbirds descend to feast on those last fermented apples, hopping fearlessly two metres from the glass. Watching that single tree marks the passage of the year far more tangibly than flipping calendar pages on a computer screen, and reminds me to pause for ten seconds between meetings.',
    '按四月繁花、七月浓荫遮车架、十月红果挂枝到一月冬鸟啄果的时间轴推进，把一棵海棠树写成职场日常里感知岁月的锚点。');

  talk(135, 2,
    'Describe a time when a power cut, equipment failure, or service interruption disrupted your plans.',
    ['What you had planned to do', 'When and how the interruption happened', 'How you and others adapted at the time', 'What stood out about the experience'],
    'One humid evening last August I’d settled down at my desk to edit a long recorded interview that was due the next afternoon, with dinner simmering on the induction hob. At quarter to eight every screen, streetlamp and fan along our avenue clicked off simultaneously as an underground substation cable failed.\n\nFor the first ten minutes I sat in the dark refreshing the power company’s status page on shrinking phone battery, annoyed that neither my electric stove nor my router worked and my laptop had barely forty minutes of charge left. Then voices drifted up from the stairwell landing.\n\nBecause the lift had stopped between floors—fortunately empty—several neighbours had come out with torches to check on Mrs Gao on the fourth floor. Once we’d made sure she had battery lanterns and cool water, my next-door neighbour emerged carrying two tubs of pistachio ice cream from his freezer, pointing out philosophically that we could either eat it together on the courtyard steps or mop it up tomorrow.\n\nSeven of us ended up sitting outside in the breeze with bowls and spoons, swapping stories until the streetlights flickered back on around ten-thirty. I got up an hour early to finish my editing, having finally learnt the names of three neighbours I’d nodded to silently for years.',
    '从电磁炉和路由器断电的焦躁，过渡到楼道关照老人、邻居捧出快化的开心果冰淇淋在院子台阶分食，意外停电自然引出城市人情味。');

  // Speaking Part 3 (s136..s150)
  talk(136, 3,
    'What makes public signs and diagrams effective for first-time visitors in large buildings?',
    ['Deciding what detail to leave out', 'Helping people who do not read the local language'],
    'Restraint is half the battle. In a hospital or transport hub, an anxious visitor only needs the next decision point—not ten department names crammed onto one board. Stripping out minor offices lets essential routes stand out at a glance. Consistent colour coding paired with unmistakable pictograms also helps visitors who don’t read the local script. Say a clinic paints a continuous blue line along the corridor wall to radiology; anyone can follow that without stopping at every junction to translate unfamiliar medical terms.',
    'Restraint is half the battle 开门见山强调做减法的重要性，再用 Say 引出医院走廊彩色导视线的具象例子支撑跨语言可读性。');

  talk(137, 3,
    'How should cities design outdoor streets and squares so that residents can use them in different weather conditions?',
    ['Balancing shelter and sunlight', 'Maintenance over the long term'],
    'The trick is adapting across seasons rather than roofing everything over permanently. Deep shopfront colonnades or deciduous trees give pedestrians shelter from summer glare and passing showers while still letting low winter sunshine warm benches once the leaves drop. Planners do have to think ten years ahead about upkeep, though. Complex mechanical canopies often jam after two winters and end up permanently retracted, whereas well-drained paving, windbreaks placed at windy corners and durable timber seating under simple eaves keep working on modest council budgets.',
    '借落叶乔木和骑楼廊柱兼顾夏荫避雨与冬日采光，再对比易坏的机械顶棚与低维护防风檐廊，体现城市设计的时间维度。');

  talk(138, 3,
    'What happens when a quiet residential street suddenly becomes popular on social media?',
    ['Benefits and disruption for locals', 'Practical ways councils can respond'],
    'It can be a mixed blessing. A corner bakery or independent florist might suddenly see queues out of the door, which helps pay rising rents, yet residents next door may find strangers sitting on their front steps at dawn or blocking narrow pavements with tripods for hours. Blanket bans rarely work and tend to sour relations. Councils are usually better off channelling footfall—adding clear signs reminding visitors that homes are occupied, widening pinch points or directing tour groups to a nearby square with proper toilets and bins.',
    'a mixed blessing 引出商户增收与住户私密受扰的双向影响；better off channelling footfall 提出疏导而非一禁了之的治理思路。');

  talk(139, 3,
    'Why do people still attend public talks in person when similar lectures can be watched online?',
    ['The value of shared attention', 'What organisers can do during question time'],
    'Watching a recording at home makes it awfully tempting to pause every ten minutes or drift onto another browser tab. Sitting in a darkened hall alongside two hundred attentive listeners creates a quiet focus that helps complex arguments sink in, and conversations in the foyer afterwards often spark unexpected ideas. Question time can make or break a live event, though. Good chairs insist on genuine questions rather than five-minute speeches from the floor, or collect written cards so quieter audience members aren’t crowded out.',
    '先对比居家看录播易分心与现场共处带来的沉浸专注，再点出主持人控场防止观众“长篇发言式提问”这一真实痛点。');

  talk(140, 3,
    'Why do some well-funded public facilities end up underused while modest ones succeed?',
    ['Matching daily habits', 'Involving users after opening'],
    'Grand projects are sometimes designed around how impressive they look at an opening ceremony rather than whether they sit seamlessly along people’s everyday routes. A modest bench shelter or water fountain right beside a school crossing gets used hundreds of times a day, whereas an architectural pavilion ten minutes off the beaten track may stand empty. Facilities also thrive when management stays flexible after opening—adjusting hours, moving racks or tweaking rules once staff observe where queues actually form on a wet Tuesday.',
    '对比剪彩仪式好看与贴合日常动线的差异，off the beaten track 与 wet Tuesday 让“设施是否好用取决于开业后能否按实际观察微调”极具说服力。');

  talk(141, 3,
    'Should school literature courses focus mainly on classic works or include contemporary writing as well?',
    ['What older texts offer', 'Why newer voices matter to pupils'],
    'Treating it as an either-or choice misses how well the two reinforce each other. Older classics stretch pupils’ command of language and show that dilemmas around ambition, loyalty or grief aren’t modern inventions, even when customs have changed beyond recognition. Still, if every set text was written over a century ago, reluctant teenagers can easily assume literature belongs in a museum. Pairing an older play with a sharp contemporary story tackling a recognisable neighbourhood or family tension often gives pupils a bridge into both.',
    '用 misses how well the two reinforce each other 跳出非此即彼的二元陷阱，提出“经典文本+当代作品对照阅读”作为搭桥方案。');

  talk(142, 3,
    'Is it better to preserve historical buildings untouched or adapt them for modern everyday uses?',
    ['Keeping buildings maintained', 'When adaptation goes too far'],
    'For a handful of irreplaceable monuments, strict preservation clearly makes sense. For most old warehouses, mills or post offices, though, a living use is often what pays to keep the roof watertight; empty buildings deteriorate remarkably fast once damp sets in. The line is crossed when conversion strips out everything that gave the structure character, leaving nothing but a thin brick façade propped in front of a generic glass block. Sensible rules protect key features—like timber trusses or courtyards—while allowing discreet insulation and lifts.',
    '区分极少数国宝建筑与大量普通老工业建筑：keep the roof watertight 点破“活化利用才能养房防潮”，同时划清不得只留空壳立面的底线。');

  talk(143, 3,
    'Why do informal social norms sometimes work better than strict penalties in shared spaces?',
    ['How people react to fines', 'Conditions needed for self-policing'],
    'Oddly enough, putting a small fine on inconsiderate behaviour can backfire because some people start treating the penalty like a fee they’re entitled to pay, rather than a responsibility to neighbours. Shared norms tap into mutual respect instead, provided the physical setup makes doing the right thing effortless—like placing return trays right by an exit. Self-policing does break down once spaces grow huge and anonymous, though. In a twenty-person studio people feel accountable; in a busy transit concourse you still need clear enforcement.',
    '点出罚款有时会异化成“花钱买违规权”的心理机制（backfire），并限定非正式规范在熟人小空间有效、在超大匿名场所仍需监管的边界。');

  talk(144, 3,
    'What makes it easier or harder for newcomers to feel part of an established neighbourhood?',
    ['Built places where people cross paths', 'Why busy cities can feel closed off'],
    'Belonging rarely starts with formal welcome events; it grows out of repeated brief encounters in places where people linger naturally—school gates, allotment paths, repair cafés or local dog parks. After seeing the same face half a dozen times, striking up a conversation feels effortless. Dense cities can paradoxically feel closed off when high rents mean tenants move every twelve months and errands happen via doorstep deliveries. Where nobody expects to stay long, both newcomers and long-term residents invest less effort in learning names.',
    '强调归属感源于不刻意的日常高频偶遇（repeated brief encounters），并从高租房流动率与送货上门解释大城市邻里疏离的结构性原因。');

  talk(145, 3,
    'Why do handmade items often command high prices even when factory-made versions perform better?',
    ['Visible human effort', 'Limits of emotional value'],
    'Part of the price reflects sheer labour hours, of course, since an artisan shaping one walnut chair cannot spread costs across ten thousand identical units. Buyers are also paying for a traceable story—subtle tool marks, repairability and knowing who selected the timber in an age of disposable goods. Emotional appeal only stretches so far, though. People gladly treasure unevenness in a ceramic bowl or woollen throw, whereas for a bicycle brake cable or medical thermometer, precision and consistent factory tolerances win every time.',
    '先从工时摊销和可追溯的手工痕迹解释溢价，再用 Emotional appeal only stretches so far 转折，对比陶碗与刹车线点明工业精度的不可替代。');

  talk(146, 3,
    'How have busy working patterns changed the role of shared family or household meals?',
    ['What shared meals still provide', 'Realistic alternatives when schedules clash'],
    'Sitting down together at seven every weekday evening is simply unrealistic when one household member works hospital shifts and another commutes across town. Yet shared meals still matter enormously because people bring up minor worries over food that would feel too formal for a scheduled sit-down talk. Rather than feeling guilty about missing weeknight dinners, many households adapt by protecting two unhurried weekend breakfasts or Sunday lunches, where phones stay off the table and everyone has room to linger over a second pot of tea.',
    '贴合真实轮班与通勤现实拒绝完美主义内疚，指出餐桌闲聊能自然带出平时不便郑重开口的心事，并给出周末早餐的务实替代。');

  talk(147, 3,
    'Should museums display a small selection of objects in depth or show as much of their collection as possible?',
    ['Preventing visitor fatigue', 'Serving researchers and enthusiasts'],
    'For general galleries, less is almost always more. Facing three hundred nearly identical bronze coins in dim cases brings on museum fatigue within twenty minutes, whereas lighting four contrasting examples alongside clear stories about who minted and spent them holds people’s curiosity. At the same time, publicly owned collections shouldn’t vanish permanently into vaults. A smart compromise is pairing spacious main galleries with visible open-storage drawers or high-resolution online catalogues, plus regular rotations so specialists and returning locals can explore deeper holdings.',
    '区分普通观众易产生的 museum fatigue 与专业研究者对馆藏深度的需求，提出主展厅精展配合开放式藏品抽屉和定期轮换的折中策略。');

  talk(148, 3,
    'What are the consequences for cafés and libraries when many remote workers use them as offices?',
    ['Atmosphere and turnover for businesses', 'Fair rules for shared tables'],
    'For an independent café, remote workers can fill dead morning hours on a Tuesday, yet nursing one flat white for four hours across a four-seat table at lunchtime can quietly starve the shop of paying diners. Public libraries welcome studious energy, though loud video calls quickly ruin quiet reading rooms for pensioners and students without desk space at home. Clear zoning solves most friction: laptop-friendly communal benches with power sockets in designated areas, paired with laptop-free café tables during peak lunch hours and phone booths for calls.',
    'nurse one flat white for four hours 地道描绘点一杯咖啡占四人桌半天的窘境；结尾用分区（zoning）和午市免电脑桌给出双赢解法。');

  talk(149, 3,
    'How should municipal authorities balance tidy landscaping with leaving wilder green areas in cities?',
    ['Public perceptions of neglect', 'Benefits for urban biodiversity and drainage'],
    'Tall meadow grass supports pollinators, cools soil in heatwaves and absorbs heavy downpours far better than close-cropped lawns, while saving councils fuel on weekly mowing. The snag is that if an uncut verge simply looks abandoned, residents often assume budgets were slashed and litter starts accumulating. Small design cues bridge that gap remarkably well. Mowing a crisp one-metre border along footpaths, keeping sightlines clear at road junctions and putting up a modest sign explaining which wildflowers grow there signals deliberate care rather than neglect.',
    '指出原生态草甸兼具蓄水降温与生态价值，但若不修边幅易被市民误认为市政荒废；提出“沿步道修剪一米整齐边缘”这一精妙的设计线索。');

  talk(150, 3,
    'As daily life becomes completely cashless and digital, how resilient are cities when networks or power fail?',
    ['Who is most vulnerable during an outage', 'Practical backups worth keeping'],
    'Efficiency on ordinary days can hide real fragility when a storm or software fault knocks payment terminals offline for twenty-four hours. Tourists, older residents without mobile battery packs and casual workers paid day to day can suddenly find themselves unable to board a bus or buy basic groceries even with money in their accounts. Cities don’t need to abandon digital systems, but keeping modest physical backups—offline stored-value transit cards, neighbourhood cash machines with battery reserves and printed emergency contact points—acts like an insurance policy.',
    '点出平时高效的无现金系统在断网断电时的脆弱性（fragility），并用 acts like an insurance policy 论证保留离线公交卡和备用取款机的必要。');

  // Academic Writing Task 1 (e31..e38)
  essay(31, 1,
    'The table shows the volume of freight entering a port city by four modes of transport in four different years. Summarise the main features and make relevant comparisons. Write at least 150 words.',
    'Freight entering Portvey (million tonnes)\nMode | 2000 | 2008 | 2016 | 2024\nRoad | 24 | 27 | 25 | 21\nRail | 10 | 13 | 18 | 24\nCoastal shipping | 12 | 12 | 14 | 15\nInland barge | 4 | 5 | 6 | 5',
    [
      '概述总货运量从 5,000 万吨增至 6,500 万吨，铁路持续增长并在末年反超公路居首，内河驳船始终最少。',
      '重点对比公路和铁路：公路 2008 年达峰后回落，铁路每次观测均上升，2024 年恰好达到公路初期的 2,400 万吨。',
      '合并交代沿海航运的小幅上升与内河驳船的窄幅波动，核对各年四项加总与差值。'
    ],
    'The table compares the quantities of freight, measured in millions of tonnes, delivered to Portvey by road, rail, coastal shipping and inland barge at eight-year intervals from 2000 to 2024.\n\nOverall, the total volume of incoming goods rose across the 24-year period, while rail overtook road to become the leading mode of freight transport. Inland barges carried by far the smallest tonnage in every year recorded.\n\nIn 2000, road transport accounted for 24 million tonnes, nearly half of the 50-million-tonne total and more than double the figure for rail, at 10 million. Road freight peaked at 27 million tonnes in 2008 before declining to 25 million in 2016 and 21 million in 2024. By contrast, rail tonnage climbed at each observation, reaching 13 million tonnes in 2008—moving ahead of coastal shipping—and 24 million in 2024, three million above road.\n\nCoastal shipping remained unchanged at 12 million tonnes in 2000 and 2008, then grew modestly to 14 million in 2016 and 15 million in 2024. Freight moved by inland barge fluctuated within a narrow range, rising from 4 million tonnes to 6 million in 2016 before edging down to 5 million, as overall deliveries reached 65 million tonnes.');

  essay(32, 1,
    'The two tables give information about total agricultural land in three regions and the proportion of that land farmed organically in 2010 and 2022. Summarise the main features and make relevant comparisons. Write at least 150 words.',
    'Agricultural land (thousand hectares)\nRegion | 2010 | 2022\nWestmoor | 200 | 200\nMidvale | 400 | 350\nEastfen | 150 | 180\n\nShare farmed organically (%)\nRegion | 2010 | 2022\nWestmoor | 12% | 20%\nMidvale | 5% | 10%\nEastfen | 8% | 15%',
    [
      '点明两表分别给出农地总面积与有机耕作占比；总体上三地总农地增减不一，但有机占比与有机实际面积均上升。',
      '先写 Westmoor 总面积不变而有机占比最高，有机农地由 2.4 万公顷增至 4 万公顷。',
      '对比 Midvale 与 Eastfen：Midvale 有机占比最低且总农地减少，但因基数最大，有机实际面积始终高于 Eastfen。'
    ],
    'The tables compare the total area of farmland in Westmoor, Midvale and Eastfen in 2010 and 2022 and show the percentage of agricultural land managed organically in each region.\n\nOverall, total farmland moved in different directions across the three regions, whereas the share devoted to organic farming rose substantially everywhere. Westmoor recorded the highest organic proportion and the largest actual organic area in both years.\n\nWestmoor maintained 200,000 hectares of farmland on both occasions, while its organic share increased by eight percentage points from 12% to 20%. Consequently, the area farmed organically there expanded from 24,000 to 40,000 hectares.\n\nMidvale had by far the largest agricultural area, despite losing 50,000 hectares to end at 350,000 hectares in 2022. Its organic share doubled from 5% to 10%, remaining the lowest percentage among the regions. Even so, because of Midvale’s size, its organic land grew from 20,000 to 35,000 hectares. By comparison, Eastfen’s total farmland expanded by a fifth from 150,000 to 180,000 hectares, and its organic proportion nearly doubled from 8% to 15%, more than doubling its organic area from 12,000 to 27,000 hectares.');

  essay(33, 1,
    'The diagram illustrates how cork bark is harvested and processed into bottle stoppers and floor tiles. Summarise the process by selecting and reporting the main stages and showing how they are connected. Write at least 150 words.',
    'Cork oak trees (bark stripped by hand every 9 years; trees left unharmed)\n↓ Stack bark plates outdoors to season for 6 months\n↓ Boil in water for 1 hour to clean and soften → flatten into sheets\n↓ Sort sheets by thickness\n\nThick sheets\n→ punch out cylindrical bottle stoppers\n→ wash, dry and stamp → pack for dispatch\n\nThin sheets and leftover strips from punching\n→ grind into cork granules\n→ mix with natural resin and press in heated moulds\n→ cool and saw into floor tiles → pack for dispatch',
    [
      '概述从栓皮栎手工剥皮到产出瓶塞和地板砖两条产品线，突出按厚度分流及冲孔余料回收利用。',
      '按顺序交代每九年采剥且不伤树木、露天陈放六个月、煮沸一小时清洁软化并压平分拣。',
      '对照厚板冲制瓶塞与薄板连同余料粉碎、混入天然树脂热压锯成地砖的过程，全程保持一般现在时被动语态。'
    ],
    'The diagram shows the stages involved in harvesting bark from cork oak trees and manufacturing two products: bottle stoppers and cork floor tiles.\n\nOverall, all harvested bark undergoes outdoor seasoning and boiling before being divided by thickness into two production lines. Nothing is wasted from the stopper line, as the perforated remnants join the thinner sheets to be turned into floor tiles.\n\nThe cycle begins once every nine years, when workers strip plates of bark from cork oaks by hand without damaging the trees. These plates are stacked outdoors to season for six months and are subsequently boiled in water for an hour, which cleans and softens the bark so that it can be flattened into sheets and sorted according to thickness.\n\nSufficiently thick sheets have cylindrical bottle stoppers punched directly out of them; these stoppers are washed, dried, stamped and packed for dispatch. Meanwhile, thinner sheets—together with the leftover strips from punching—are ground into granules. After being mixed with natural resin, the granules are compressed inside heated moulds, allowed to cool and sawn into floor tiles ready for packing and dispatch.');

  essay(34, 1,
    'The plans show a coastal fishing harbour in 1995 and the same harbour today. Summarise the main features and make relevant comparisons. Write at least 150 words.',
    'Both plans show the same sheltered bay and harbour. North is at the top, where the bay opens to the sea.\n\n1995\nWest breakwater — lighthouse at northern tip; fuel tank at base\nWest quay — fish landing sheds and ice store\nSouth shore — boat repair yard (west), main road entrance (centre), gravel car park (east)\nEast quay — mooring berths for fishing boats only\n\nToday\nWest breakwater — lighthouse retained; fuel tank replaced by a viewing deck\nWest quay — former landing sheds converted into a seafood market and café; ice store demolished\nSouth shore — boat repair yard halved in size (west), cycle hire shop added beside main entrance (centre), paved car park with coach bays (east)\nEast quay — northern berths still used by fishing boats; new floating pontoons to the south for pleasure yachts',
    [
      '概述海港由单一商业渔港转型为兼顾渔业与休闲观光，防波堤轮廓、灯塔和主入口保留。',
      '描写西侧防波堤与西码头：储油罐改观景台，卸鱼棚改海鲜市场与咖啡馆，冰库拆除。',
      '描写南岸与东码头：修船厂缩半腾出租车店，碎石停车场硬化并增设大巴位，东码头南段新增游艇浮桥。'
    ],
    'The two plans compare the layout of a coastal fishing harbour in 1995 with its arrangement today.\n\nOverall, while the harbour has retained its protective breakwater, lighthouse and northern fishing berths, much of the waterfront has been adapted for visitors and leisure craft.\n\nAlong the western side, the lighthouse still stands at the northern tip of the breakwater, whereas the fuel tank once situated at its base has given way to a public viewing deck. Further south on the west quay, the former fish landing sheds have been converted into a seafood market and café, and the adjacent ice store has been demolished.\n\nSubstantial changes have also taken place along the southern shore and eastern quay. The main road entrance remains in the centre of the south shore, but the boat repair yard to its west has been reduced to half its 1995 size so that a cycle hire shop could be built beside the entrance. East of the entrance, a paved car park incorporating coach bays has replaced the old gravel parking area. Finally, although fishing boats still moor along the northern stretch of the east quay, floating pontoons for pleasure yachts have been added to the south.');

  essay(35, 1,
    'The table shows the primary heating systems used in four types of home in a European country according to a recent national census. Summarise the main features and make relevant comparisons. Write at least 150 words.',
    'Primary home heating system by dwelling type (%)\nDwelling type | Gas boiler | Heat pump | District heating | Electric heaters\nDetached house | 52 | 30 | 6 | 12\nSemi-detached house | 58 | 22 | 8 | 12\nTerraced house | 61 | 11 | 14 | 14\nFlat | 28 | 5 | 46 | 21',
    [
      '单次普查截面数据避免写时间涨跌；概述三种独立或连排住宅均以燃气锅炉为主，而公寓最依赖区域供暖。',
      '比较燃气锅炉与区域供暖：燃气锅炉在排屋达 61%，公寓仅 28%；区域供暖则从独栋的 6% 递增至公寓的 46%。',
      '比较热泵与电暖器：热泵在独栋占 30%（公寓的六倍），电暖器在独栋与半独栋同为 12%，在公寓升至 21%。'
    ],
    'The table gives a percentage breakdown of the main heating systems installed in detached, semi-detached and terraced houses as well as flats in a European country.\n\nOverall, gas boilers represent the dominant heating source in all three categories of house, whereas flats rely primarily on district heating. Across the dwelling types, the share of heat pumps declines sharply from detached houses to flats, mirroring an opposite pattern for district heating.\n\nMore than half of all houses use gas boilers, rising from 52% of detached properties to 58% of semi-detached homes and 61% of terraced houses. In flats, by contrast, gas boilers heat just 28% of dwellings. District heating accounts for 46% of flats—making it their single most common system—compared with 14% of terraced houses and only 6% and 8% of detached and semi-detached homes respectively.\n\nHeat pumps warm 30% of detached houses—six times the 5% share in flats—and 22% of semi-detached homes, which is double the 11% recorded for terraced properties. Electric heaters show less variation among houses, standing at 12% in both detached and semi-detached properties and 14% in terraced homes, but reach 21% in flats.');

  essay(36, 1,
    'The two tables show average annual domestic water consumption per resident and total population in three cities in 2005 and 2020. Summarise the main features and make relevant comparisons. Write at least 150 words.',
    'Annual domestic water use per resident (cubic metres)\nCity | 2005 | 2020\nKenton | 60 | 50\nLorne | 50 | 40\nMarlow | 40 | 45\n\nCity population (thousands)\nCity | 2005 | 2020\nKenton | 200 | 300\nLorne | 160 | 180\nMarlow | 100 | 100',
    [
      '概述两城人均用水下降而人口增加，Marlow 人口不变但人均上升；结合两表可推算城市生活用水总量变化。',
      '对比 Kenton 与 Lorne：两者人均都减少 10 立方米，但 Kenton 人口猛增一半使总用水从 1,200 万升至 1,500 万立方米，Lorne 总用水则下降。',
      '写清 Marlow 人口恒为 10 万，人均由 40 升至 45 立方米反超 Lorne，总用水由 400 万增至 450 万立方米。'
    ],
    'The tables compare annual household water use per person and resident populations in Kenton, Lorne and Marlow in 2005 and 2020.\n\nOverall, per-capita consumption fell in the two growing cities, Kenton and Lorne, whereas Marlow saw stable population numbers alongside higher individual water use. Combining both measures shows that total domestic water demand increased in Kenton and Marlow but declined in Lorne.\n\nKenton remained both the most populous city and the heaviest consumer per resident in both years. Although average use per person dropped by 10 cubic metres from 60 to 50, a 50% population increase from 200,000 to 300,000 raised Kenton’s overall domestic water consumption from 12 million to 15 million cubic metres. Lorne experienced an identical 10-cubic-metre reduction per resident, from 50 to 40 cubic metres—the lowest figure in 2020. Because its population grew more modestly, from 160,000 to 180,000, Lorne’s total household demand fell by 800,000 cubic metres from 8 million to 7.2 million.\n\nIn Marlow, the population stood at 100,000 throughout. Per-capita consumption rose from 40 to 45 cubic metres, overtaking Lorne and lifting total city use from 4 million to 4.5 million cubic metres.');

  essay(37, 1,
    'The diagram shows how a geothermal district heating system warms buildings using two closed water loops. Summarise the process by selecting the main stages and explaining how the parts of the system interact. Write at least 150 words.',
    'Deep underground rock layer (2.5 km depth, 75°C)\n↓ Production well pumps hot groundwater up to surface station\n↓ Filter removes sand and mineral grit\n↓ Heat exchanger (two separate closed pipes)\nGeothermal water transfers heat → cools to 30°C → reinjection well returns water to rock layer to reheat\nClean network water absorbs heat → rises to 68°C → insulated supply main delivers hot water to homes and schools\n↓ Radiators release heat indoors → cooled network water (35°C) flows back via return main to heat exchanger',
    [
      '概述系统由深层地热水回路和洁净供暖管网两个互不混合的闭合循环组成，通过地面换热器传递热量。',
      '先写地下回路：2.5 公里深处 75°C 热水经开采井抽出、滤除泥沙，在换热器放热降至 30°C 后由回灌井送回岩层重热。',
      '再写建筑供暖回路：洁净水吸热升至 68°C 经保温干管入户散热，降至 35°C 后沿回水管重返换热器循环。'
    ],
    'The diagram illustrates the operation of a geothermal district heating plant that supplies warmth to homes and schools.\n\nOverall, the system relies on two separate closed loops that meet inside a surface heat exchanger without mixing. Mineral-rich groundwater brings heat up from deep rock and returns underground, while clean water circulates continuously between the plant and local buildings.\n\nIn the underground loop, a production well pumps groundwater at 75°C up to a surface station from a rock layer 2.5 kilometres below ground. Before entering the heat exchanger, this water passes through a filter that removes sand and mineral grit. Inside the exchanger, the geothermal water gives up much of its heat, cooling to 30°C, and is then directed down a reinjection well back into the deep rock layer to be reheated naturally.\n\nSimultaneously, clean water in the district network absorbs that energy across the exchanger’s separate pipes, reaching 68°C. An insulated supply main carries the hot water to radiators in homes and schools. Having released heat indoors, the network water leaves the buildings at 35°C and travels along a return main to the heat exchanger to repeat the cycle.');

  essay(38, 1,
    'The table gives recorded figures for annual electricity generation by source in an island nation in 2005 and 2020, together with official projections for 2035. Summarise the main features and make relevant comparisons. Write at least 150 words.',
    'Annual electricity generation by source (TWh)\nSource | 2005 | 2020 | 2035 projection\nImported oil | 18 | 12 | 4\nNatural gas | 10 | 16 | 14\nWind | 2 | 11 | 22\nSolar | 0 | 5 | 14\nHydroelectric | 6 | 6 | 6\nTotal | 36 | 50 | 60',
    [
      '注意区分 2005、2020 实测值与 2035 预测语气；概述总发电量持续上升，结构由化石能源主导转向风能和太阳能领跑。',
      '对比两种化石能源：进口石油从占总量一半（18 TWh）大跌，预计降至 4 TWh；天然气 2020 年升至榜首后预计小幅回落至 14 TWh。',
      '对比三种可再生能源：水电恒为 6 TWh，风电预计翻倍至 22 TWh 居首，光伏预计达 14 TWh 与天然气持平，三者合计将占七成。'
    ],
    'The table compares electricity output across five energy sources in an island nation in 2005 and 2020, measured in terawatt-hours, alongside projections for 2035.\n\nOverall, total generation rose substantially over the fifteen-year period and is forecast to reach 60 TWh by 2035. Over the thirty-year span, power production shifts markedly away from imported oil towards renewable sources, led by wind.\n\nIn 2005, imported oil generated 18 TWh, half of the nation’s 36 TWh total, while natural gas contributed 10 TWh. By 2020, oil-fired output had fallen by a third to 12 TWh, whereas gas had climbed to 16 TWh to become the largest single source out of 50 TWh. By 2035, oil generation is projected to drop to just 4 TWh and gas to edge down to 14 TWh.\n\nAmong renewable sources, hydroelectric output stood at 6 TWh in both recorded years and is expected to remain at that level. Wind power expanded sharply from 2 to 11 TWh between 2005 and 2020 and is forecast to double to 22 TWh in 2035, overtaking gas. Solar power, absent in 2005, reached 5 TWh in 2020 and is projected to match gas at 14 TWh, giving renewables 70% of total supply.');

  // Academic Writing Task 2 (e39..e46)
  essay(39, 2,
    'Some people believe that governments should require manufacturers of household appliances to supply affordable spare parts for at least ten years after a model goes on sale. To what extent do you agree or disagree? Give reasons for your view and support them with relevant examples. Write at least 250 words.',
    '',
    [
      '首段明确立场：赞成对大型耐用家电实施十年平价备件义务，但认为低价小电器或因安全缺陷停产的部件应设合理豁免。',
      '分析核心机制：当前单个门封或控制板停产、定价过高，迫使消费者整机报废原本完好的洗衣机和冰箱。',
      '回应制造商关于仓储成本和阻碍技术迭代的顾虑，说明通用接口与按需制造能大幅压缩库存负担。',
      '划定政策边界：排除单价极低的便携小物件及存在安全隐患的旧组件，回扣“延长耐用家电寿命”的立法初衷。'
    ],
    'Modern washing machines and refrigerators are often discarded not because their motors have failed, but because a small plastic latch or electronic board can no longer be obtained at a sensible price. I strongly agree that manufacturers of major household appliances should be required to provide affordable spare parts for a decade after launch, although minor low-cost gadgets warrant lighter rules.\n\nWithout a legal obligation, manufacturers have an obvious commercial incentive to discontinue components early or price them close to the cost of a replacement machine. Consider a family whose five-year-old dishwasher develops a split door seal. If the manufacturer only sells that rubber seal bundled inside an expensive door assembly, calling a technician rapidly becomes uneconomical. An otherwise sound steel appliance ends up as scrap, imposing avoidable expense on households and adding bulky metal and chemical waste to municipal recycling streams. Guaranteeing reasonably priced parts for ten years would restore independent repair shops as a realistic option.\n\nCritics sometimes argue that storing thousands of parts for a decade would tie up warehouse space and inflate retail prices. In practice, that burden would encourage better engineering rather than inefficiency. Firms could standardise pumps, switches and brackets across several successive models instead of redesigning fittings slightly every year, reducing their own manufacturing costs while simplifying repairs.\n\nA ten-year rule does need sensible boundaries. Applying identical storage duties to an inexpensive electric kettle or toothbrush would rarely justify the administrative cost, and regulators should permit substitutes where an older electrical component is withdrawn on safety grounds.\n\nFocused on large domestic appliances, however, a ten-year spare-parts requirement is a fair and practical measure. It aligns manufacturers’ design choices with households’ reasonable expectation that expensive equipment can be maintained rather than prematurely replaced.');

  essay(40, 2,
    'Some educators argue that university degrees should be assessed mainly through coursework completed during the term, while others believe formal examinations at the end of the year remain fairer. Discuss both views and give your own opinion. Support your answer with reasons and relevant examples. Write at least 250 words.',
    '',
    [
      '开篇指出两种考核分别衡量长期研究能力与独立即时掌握，表明主张“以平时项目为主体、配合受监督考核验证独立性”的组合立场。',
      '论证平时作业的优势：贴近真实学术与职业流程，允许查阅文献、处理数据并根据阶段反馈修正方案。',
      '论证期末正式考试的公平价值：在统一限时环境下检验知识是否真正内化，尤其防范代写或外部工具冒充个人能力。',
      '提出按学科整合两者的结论，例如研究报告配简短现场答辩或闭卷核心测试，兼顾深度与公信力。'
    ],
    'Universities face a persistent dilemma when deciding how to judge students’ work: term-time coursework reflects how specialists actually solve problems, yet supervised examinations guarantee that every candidate works under identical conditions. In my view, neither method is sufficient alone, and degrees are fairest when substantial coursework is paired with a targeted supervised assessment.\n\nThose who favour coursework point out that very few professions require people to write from memory for three hours without consulting sources. In history or civil engineering, genuine competence lies in framing a question, comparing conflicting evidence, testing calculations and revising a draft after feedback. Spread across several weeks, projects also prevent an entire year’s result from resting on a single morning when an otherwise capable student happens to be unwell.\n\nSupporters of formal examinations have an equally serious concern about fairness, namely verifying whose work is being marked. Outside an examination hall, students enjoy very different levels of informal help—from relatives who edit essays to commercial tutoring and automated writing tools. A supervised paper strips away those advantages and tests whether core concepts have genuinely been understood rather than merely assembled from external sources. In fields such as clinical pharmacy or structural analysis, expecting graduates to recall critical principles promptly under pressure is entirely reasonable.\n\nRather than choosing one flaw over the other, departments can assign each format the task it performs best. Students could complete an extended design or research project during the term and then sit a shorter supervised exam—or a fifteen-minute oral defence—requiring them to explain their methods and apply them to an unseen problem.\n\nOverall, coursework captures depth of inquiry while formal examinations protect academic integrity. Combining the two gives universities a far more reliable measure of achievement than relying predominantly on either.');

  essay(41, 2,
    'In some countries, planners require developers of large new housing estates to include everyday shops and a primary health clinic within walking distance, rather than building homes alone. Do the advantages of this requirement outweigh the disadvantages? Give reasons for your opinion and include relevant examples. Write at least 250 words.',
    '',
    [
      '明确表态利大于弊，指出大型新建住区配建步行可达的日常商铺与基层诊所能避免“纯卧城”依赖汽车，同时需妥善处理入住初期空置问题。',
      '阐述交通与民生收益：减少短途驾车拥堵，保障老年人、推婴儿车家长及无车居民的基本买菜和问诊便利。',
      '正视开发商与商户面临的现实劣势：建筑成本上升，且首期住户较少时底商可能因客流不足而亏损空置。',
      '提出分期交付或初期租金减免作为配套条件，论证长期社区运行收益远超早期协调成本。'
    ],
    'Large housing estates built on the edges of towns frequently add thousands of bedrooms without a single bakery, pharmacy or doctor’s surgery nearby. Requiring developers of major schemes to incorporate basic shops and a primary clinic within walking distance carries early financial challenges, yet I believe its long-term advantages clearly outweigh the disadvantages.\n\nThe chief benefit is preventing car dependency from being built into daily routines from day one. When picking up milk or having a child’s ear infection checked requires a fifteen-minute drive onto an arterial road, every household generates extra short car journeys at peak times. Placing a small grocery store and clinic around a central footpath network allows older residents, teenagers and parents with pushchairs to manage everyday errands independently. Those regular foot journeys also turn an estate of strangers into a recognisable neighbourhood far more effectively than residential cul-de-sacs ever do.\n\nThere are genuine drawbacks if planning rules ignore commercial timing. Constructing ground-floor retail shells and clinical rooms compliant with medical standards raises upfront costs, which developers may try to pass on through slightly higher house prices. More importantly, an independent grocer cannot survive during the first year of phased occupation when only a fifth of the homes are inhabited, sometimes leaving rows of boarded-up windows that discourage prospective buyers.\n\nPlanners can largely overcome this timing mismatch without abandoning the requirement. Councils can allow temporary mobile services or rent-free periods for essential retailers until occupancy crosses an agreed threshold, while coordinating early with regional health authorities so clinic staffing matches population growth.\n\nWhere those transitional arrangements are handled sensibly, embedding everyday amenities into large new estates spares residents years of avoidable driving and isolation. Those lasting social and practical gains outweigh the initial complexity of mixed-use construction.');

  essay(42, 2,
    'In many countries, too few school leavers choose training in skilled practical trades such as plumbing, carpentry and electrical maintenance, despite steady demand for these workers. Why is this happening? What measures could schools and governments take to address the shortage? Support your answer with reasons and relevant examples. Write at least 250 words.',
    '',
    [
      '紧扣两问：原因从中学升学评价导向偏差与小微工匠企业带徒成本两方面剖析，对策分别落实到学校和政府两个指定主体。',
      '分析学校层面成因与对策：中学常以本科录取率衡量办学成绩，将技术学徒视作次选；应引入一线技师和工地实景参访更新职业认知。',
      '分析培训供给瓶颈与政府对策：水电木工多为几人小企业，首年带无经验学徒既慢且有保险与薪酬压力；政府可资助区域共享实训与首年津贴。',
      '收束全文：当学校消除观念偏见、政府分担小企业起步带教风险时，技术行业稳定可观的职业前景自然能吸引合适青年。'
    ],
    'Households and builders often wait weeks for a qualified electrician or plumber, yet vocational courses in practical trades still struggle to attract enough school leavers. This shortage stems partly from how secondary schools frame career success and partly from the financial difficulty small firms face when training beginners. Coordinated action by schools and governments can tackle both barriers.\n\nInside many secondary schools, academic university entry remains the headline measure by which parents and league tables judge performance. Capable sixteen-year-olds who enjoy spatial problem-solving are routinely steered towards general degrees, while apprenticeships are presented primarily to pupils whose exam marks are weak. Families also rarely see how modern trades have evolved to involve heat-pump diagnostics, solar wiring and building regulations—work that is well paid and difficult to automate. Schools could counter outdated stereotypes by inviting qualified tradespeople into mainstream careers lessons alongside university graduates and arranging practical taster days at technical colleges for all pupils.\n\nEven when teenagers want an apprenticeship, training places can be scarce because plumbing and carpentry are dominated by two- or three-person businesses. Taking on a first-year novice slows an experienced tradesperson down on paid jobs, raises insurance costs and carries the risk that the trainee leaves just after becoming productive. Governments could bridge this gap by funding three-month foundation workshops at local colleges so trainees learn safe tool handling before joining a firm, paired with modest first-year wage grants or shared apprenticeship hubs that let small contractors split supervision.\n\nAddressing skilled-trade shortages therefore requires action on both demand and supply. If schools present technical crafts as respected careers for able problem-solvers and governments lower the initial cost of training for small employers, far more young people are likely to enter these essential occupations.');

  essay(43, 2,
    'Some people argue that employers should be legally required to state a realistic salary range in every job advertisement. To what extent do you agree or disagree? Give reasons for your answer and include relevant examples. Write at least 250 words.',
    '',
    [
      '首段明确支持强制公示真实薪资区间，强调题目要求的是合理区间而非单一固定薪水，兼顾录用灵活性与信息透明。',
      '从招聘效率论证：隐瞒薪资导致求职者历经多轮面试才发现待遇低于基本开支，浪费劳资双方大量时间。',
      '从薪酬公平论证：秘密议薪往往偏袒善于压价谈判者，使资质相当但性格谨慎或跨行业求职者处于不利地位。',
      '回应小企业担心竞争对手窥探或老员工不满的顾虑：宽窄适度且注明经验分级标准的区间既保留弹性，又促使内部薪酬结构更合理。'
    ],
    'Job advertisements that promise a “competitive salary” without naming a single figure ask applicants to invest hours in applications and interviews before learning whether the role can pay their rent. I strongly agree that employers should be legally required to publish a realistic pay range in every vacancy notice.\n\nThe most immediate gain from transparency is avoiding wasted effort on both sides of the hiring table. Consider an experienced laboratory technician who takes half a day’s leave to attend two interviews, only to discover at the final offer stage that the maximum budget lies well below their current earnings. Had the bracket been stated upfront, the technician would not have applied and the employer could have interviewed candidates for whom the terms were genuinely workable. Requiring a range—rather than a single fixed figure—still leaves managers room to distinguish between a promising newcomer and a candidate bringing ten years of specialist skill.\n\nPublished ranges also curb arbitrary pay gaps among colleagues doing equivalent work. When salaries are negotiated entirely behind closed doors, an applicant who happens to know industry rates or feels comfortable bargaining aggressively may secure thousands more than an equally capable peer returning from parental leave or moving from another town. Anchoring negotiations within a declared band shifts discussions back towards demonstrable competence.\n\nSome smaller firms worry that competitors will poach staff once pay bands are visible, or that existing employees will question why a vacancy advertises more than they currently earn. Yet concealing underpayment rarely prevents resignations for long; instead, preparing clear, defensible bands encourages employers to tidy up unfair anomalies before advertising, while rules against implausibly wide brackets prevent token compliance.\n\nRequiring honest salary ranges in job adverts respects applicants’ time, narrows avoidable pay disparities and still preserves legitimate flexibility to reward experience.');

  essay(44, 2,
    'Some health planners favour concentrating specialist medical equipment and surgical teams in a few large regional hospitals. Others argue that smaller local hospitals should retain as wide a range of treatments as possible. Discuss both views and give your own opinion. Explain your reasoning with relevant examples. Write at least 250 words.',
    '',
    [
      '首段界定争论核心是医疗质量集中效应与就医可及性的权衡，表明支持“复杂手术集中到区域中心、常见诊疗与康复留在基层医院”的分工模式。',
      '分析区域集中化的专业优势：高难度手术依赖团队高频配合与昂贵全天候设备，分散在多院既稀释经验又难以排满值班。',
      '分析保留地方医院服务的现实必要：老年慢性病复查、基础急诊和产前产后随访若需跨城奔波，交通耗时与陪护负担会导致延误就医。',
      '提出轮辐式协作方案（专科中心手术+本地医院初筛与术后康复），明确按治疗复杂度而非一刀切分配资源。'
    ],
    'Deciding how to distribute medical services across a region involves weighing clinical specialisation against everyday accessibility. While concentrating complex procedures in major centres undeniably improves surgical outcomes, I believe smaller local hospitals must retain broad diagnostic, urgent and follow-up care rather than being hollowed out.\n\nThe case for centralisation is strongest where treatments depend on rare expertise and round-the-clock equipment. A surgical team performing complex vascular or cancer operations several times every week develops smoother coordination—and spots complications earlier—than three small hospital teams each performing the same procedure once a month. Expensive imaging scanners and intensive-care specialists are likewise easier to staff reliably on one regional site than to duplicate across four district towns facing recruitment shortages. For a life-threatening operation, travelling an extra hour is usually well worth a measurably higher survival rate.\n\nThose advantages vanish, however, when routine services are pulled away from local communities. Consider an eighty-year-old patient needing fortnightly blood checks, physiotherapy after a hip fracture or treatment for pneumonia. Turning a twenty-minute bus ride into a half-day journey across the region places heavy strain on frail patients and working relatives who must take unpaid leave to drive them. During winter storms or ambulance delays, losing a nearby urgent-treatment unit can also turn manageable emergencies critical.\n\nHealth systems work best when regional centres and local hospitals operate as a coordinated network rather than rivals. Major operations and rare specialist units belong in high-volume regional hubs, provided patients can complete initial scans, routine outpatient appointments and post-operative recovery at their nearest town hospital, supported by visiting consultants and shared digital records.\n\nIn short, concentration should apply to complex interventions where volume saves lives, while everyday treatment and rehabilitation remain firmly rooted in local hospitals.');

  essay(45, 2,
    'Several towns have started dimming or switching off non-essential street and commercial lighting after midnight to save energy and reduce light pollution. Do the advantages of this policy outweigh the disadvantages? Support your view with reasons and relevant examples. Write at least 250 words.',
    '',
    [
      '开篇锁定“午夜后”和“非必要照明”两个题干限定，明确判断：在保留交通节点与夜间通勤走廊照明的前提下，该政策利大于弊。',
      '分析财政节能与居住生态收益：空无一人的商业橱窗与过亮路灯整夜耗电、侵扰沿街居民睡眠并干扰夜行昆虫与鸟类。',
      '严肃讨论安全与出行顾虑：夜班医护、清洁工及行人对全黑路段的跌倒和治安担忧真实存在，一刀切熄灯会抑制夜间正常步行。',
      '给出精准分级控制方案（熄灭打烊商铺广告灯、住宅支路调暗或感应调亮、路口与公交站保持全亮），总结有差别的控光收益显著。'
    ],
    'Walking through many towns at two in the morning reveals empty shop windows blazing at full brightness beside rows of glaring streetlamps illuminating deserted pavements. Provided authorities protect key pedestrian routes and junctions, I believe dimming or switching off non-essential lighting after midnight brings advantages that outweigh its drawbacks.\n\nThe immediate benefits are financial and environmental. Municipal street lighting accounts for a substantial share of council electricity bills, and empty offices or car showrooms lit until dawn waste energy without serving a single customer. Cutting unnecessary illumination after midnight releases public funds for daytime maintenance while curbing light trespass into bedrooms along narrow urban streets, improving residents’ sleep. Darker skies above parks and river corridors also reduce disruption to nocturnal insects, bats and migrating birds whose feeding and navigation patterns are disoriented by harsh white glare.\n\nSafety concerns nevertheless deserve careful attention rather than dismissal. Hospital nurses, bakery workers and cleaners finishing or starting shifts at three or four o’clock often walk or cycle when traffic is sparse. Plunging residential footpaths or uneven kerbs into pitch darkness increases the risk of trips and collisions, and even where recorded crime does not rise, feeling unsafe can force shift workers to pay for taxis they can ill afford.\n\nModern LED networks make an all-or-nothing choice unnecessary. Councils can require closed shops and illuminated billboards to switch off completely after midnight, dim quiet residential lamps to a gentle level—or fit motion sensors that brighten as a pedestrian approaches—while keeping full lighting at road crossings, bus stops, station approaches and hospital walkways.\n\nImplemented selectively in this way, late-night lighting reductions curb waste and restore restful darkness without abandoning people who must travel before dawn. Under those sensible safeguards, the benefits clearly prevail.');

  essay(46, 2,
    'In many towns, banks and public service offices have closed their local branches as most customers now manage their accounts and applications online. Why is this trend accelerating, and what measures can be taken to ensure that residents who rely on in-person services are not left behind? Give reasons and relevant examples. Write at least 250 words.',
    '',
    [
      '首段回应两问：分支机构加速撤并源于柜面交易锐减后的固定成本失衡，兜底措施应依托多机构共用网点与有人协助的数字服务台。',
      '剖析加速关停的经济机制：日常转账与填表迁至手机后，高街房租、安保运钞和专职柜员成本分摊到极少数业务上，形成越关越快的循环。',
      '点明受冲击的具体人群（不仅是高龄老人，还包括需存零钱的集市小商户及处理复杂遗产、住房申诉的居民），提出在邮局或图书馆设共享服务站。',
      '补充有人指导的辅助终端与流动服务日，既不强迫机构维持低效独栋网点，又确保线下刚需居民获得可靠人工协助。'
    ],
    'High streets that once hosted three competing bank branches and a municipal housing office now frequently have none within several kilometres. This retreat is accelerating because rising digital adoption has overturned the economics of single-purpose branches, yet practical sharing arrangements can still protect residents who depend on face-to-face assistance.\n\nBranch closures gather speed through a self-reinforcing cost cycle. Maintaining a dedicated town-centre premise entails fixed leases, cash-transit security and full-time counter staff regardless of how many visitors walk in. Once eighty or ninety per cent of routine balance checks, bill payments and permit renewals move onto smartphones, the cost of handling each remaining counter enquiry rises steeply. Institutions respond by merging nearby branches, which lengthens travel for remaining counter users and nudges anyone who can manage an app to stop visiting altogether, making the next closure appear even easier to justify.\n\nLeaving the market to run its course, however, strands groups whose needs apps handle poorly: older residents with impaired vision, small market traders who must deposit daily cash takings safely, and families resolving complicated bereavement or welfare queries where one misunderstood form causes weeks of hardship. Forcing every bank and agency to keep half-empty buildings open all week would be wasteful, so authorities should instead mandate shared banking and civic hubs inside existing libraries or post offices.\n\nUnder such an arrangement, several banks can split rent on a secure cash counter while municipal advisers and bank specialists hold scheduled in-person desks on fixed days of the week. Alongside them, trained floor staff can help hesitant residents scan documents or verify identity on public terminals without surrendering privacy.\n\nPooling premises and staff allows institutions to retire redundant branches while guaranteeing every town dependable human help for complex transactions and cash access.');
})();
