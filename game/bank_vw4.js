'use strict';
(()=>{
  const root = typeof window !== 'undefined' ? window : globalThis;
  const wordBank = typeof WORD !== 'undefined' ? WORD : root.WORD;
  const writeBank = typeof WRITE !== 'undefined' ? WRITE : root.WRITE;
  const lexBank = typeof LEX !== 'undefined' ? LEX : root.LEX;

  let vc = 0, wc = 0, lc = 0;
  const Q_GAP = 'Which option best completes the sentence?';
  const Q_PARA = 'Which option best preserves the original meaning?';

  function addV(level, tag, text, q, key, b, c, d, why) {
    const n = ++vc;
    const a = (n * 7 + Math.floor((n - 1) / 4)) % 4;
    const opts = [b, c, d];
    opts.splice(a, 0, key);
    wordBank.push({ id: 'v4x' + n, level, tag, text, q: q || Q_GAP, opts, a, why });
  }

  function addW(level, tag, text, q, key, b, c, why) {
    const n = ++wc;
    const a = (n * 5 + Math.floor((n - 1) / 3)) % 3;
    const opts = [b, c];
    opts.splice(a, 0, key);
    writeBank.push({ id: 'w4x' + n, level, tag, text, q, opts, a, why });
  }

  function addL(level, kind, word, text, q, key, b, c, why) {
    const n = ++lc;
    const tag = ['近义词', '反义词', '固定搭配'][kind];
    lexBank.push({ kind, id: 'fg4x' + n, word, text, tag, level, q, opts: [key, b, c], a: 0, why });
  }

  // =========================================================================
  // 1. IELTS ACADEMIC VOCABULARY (138 items: 46 L1 + 46 L2 + 46 L3)
  // =========================================================================

  // --- Level 1 (46 items: v4x1 .. v4x46) ---
  addV(1, '动词搭配',
    "All new laboratory technicians must ___ a two-day safety induction before operating the presses.",
    Q_GAP, 'undergo', 'overtake', 'outweigh', 'uphold',
    "undergo training / an induction 表示接受或经历系统培训。overtake 指超越，outweigh 指重于或利大于弊，uphold 常搭配原则或裁决。");
  addV(1, '动词搭配',
    "Volunteers helped the archive ___ a directory of local workshops operating before 1950.",
    Q_GAP, 'compile', 'compel', 'comply', 'compress',
    "compile a directory / list 指汇集资料编纂名录。compel 是强迫，comply 是遵守（需接 with），compress 是压缩体积。");
  addV(1, '动词搭配',
    "Candidates must ___ all entry requirements by the end of August to secure a place on the diploma course.",
    Q_GAP, 'fulfil', 'fill', 'furnish', 'fasten',
    "fulfil requirements 是地道学术搭配，意为满足规定条件。fill 常接空白或容器，不直接搭配 requirement。");
  addV(1, '动词搭配',
    "Public bus capacity failed to ___ pace with the rapid expansion of the western suburbs.",
    Q_GAP, 'keep', 'hold', 'make', 'catch',
    "keep pace with 表示跟上……的增长或变化速度。catch 常配 catch up with，不能与 pace 直接连用。");
  addV(1, '动词搭配',
    "Three neighbouring councils decided to ___ an initiative aimed at reducing food waste in school canteens.",
    Q_GAP, 'launch', 'erect', 'trigger', 'commit',
    "launch an initiative / campaign 指正式启动一项计划。erect 用于建造建筑物，trigger 多指触发连锁反应或争论。");
  addV(1, '动词搭配',
    "Independent inspectors ___ routine checks on the ferry engines at six-month intervals.",
    Q_GAP, 'conduct', 'compose', 'commit', 'conclude',
    "conduct checks / inspections 表示执行检查。commit 常搭配错误、罪行或资金投入，不与 checks 搭配。");

  addV(1, '形容词搭配',
    "Rural clinics are facing an ___ shortage of qualified dental nurses this winter.",
    Q_GAP, 'acute', 'accurate', 'agile', 'awkward',
    "an acute shortage 表示严重短缺。accurate 指数据准确，agile 指动作敏捷，awkward 指笨拙或尴尬。");
  addV(1, '形容词搭配',
    "Improved street lighting brought a ___ improvement in evening foot traffic near the harbour.",
    Q_GAP, 'marked', 'pointed', 'strict', 'rigid',
    "a marked improvement 指显著改善。strict 和 rigid 形容规则严格或死板，不能修饰改善幅度。");
  addV(1, '形容词搭配',
    "The island's ___ reliance on imported diesel leaves ferry fares sensitive to fuel price rises.",
    Q_GAP, 'heavy', 'thick', 'dense', 'crowded',
    "heavy reliance on 表示对某物的高度依赖。thick、dense 和 crowded 用于描述物质厚度、密度或人群拥挤，不修饰 reliance。");
  addV(1, '形容词搭配',
    "Repair work on the sea wall was halted for three days because of ___ weather conditions.",
    Q_GAP, 'adverse', 'averse', 'inverse', 'diverse',
    "adverse weather conditions 指恶劣或不利的天气。averse 指反感（常指人，接 to），inverse 指反向的，diverse 指多样的。");
  addV(1, '形容词搭配',
    "Non-members may use the reading room on payment of a ___ daily fee.",
    Q_GAP, 'modest', 'humble', 'shy', 'timid',
    "a modest fee / sum 在正式语境中指数额不高、适度的费用。humble、shy、timid 描述人的谦卑或羞怯，不修饰收费金额。");

  addV(1, '介词搭配',
    "Tenants living within two hundred metres of the station are eligible ___ a resident parking permit.",
    Q_GAP, 'for', 'to', 'with', 'of',
    "be eligible for sth 表示有资格获得某物；若接动词则用 eligible to do。");
  addV(1, '介词搭配',
    "Children under twelve are exempt ___ the museum admission charge when accompanied by an adult.",
    Q_GAP, 'from', 'of', 'against', 'off',
    "be exempt from a charge / rule 指免于承担某项费用或义务。exempt 不与 of 或 off 搭配表示豁免。");
  addV(1, '介词搭配',
    "The diary entries offer valuable insights ___ how dock workers organised shift rotas a century ago.",
    Q_GAP, 'into', 'onto', 'over', 'towards',
    "insights into sth 表示对某事物的深入洞见。into 强调深入内部机理，不用 onto 或 over。");
  addV(1, '介词搭配',
    "The new ticketing software was not compatible ___ the card readers installed on older trams.",
    Q_GAP, 'with', 'to', 'for', 'by',
    "compatible with 表示与某设备或体系兼容。to 常误受 similar to 干扰。");
  addV(1, '介词搭配',
    "All building contractors must demonstrate full compliance ___ municipal noise limits.",
    Q_GAP, 'with', 'to', 'on', 'under',
    "compliance with regulations / limits 是固定名词介词搭配，对应动词 comply with。");
  addV(1, '介词搭配',
    "Outlying farms remain heavily reliant ___ seasonal workers during the soft-fruit harvest.",
    Q_GAP, 'on', 'in', 'with', 'by',
    "reliant on（或 upon）意为依赖，与名词 reliance on、动词 rely on 保持同一介词搭配。");

  addV(1, '词形辨析',
    "Installing timer switches proved an ___ way to heat the workshop without replacing the boiler.",
    Q_GAP, 'economical', 'economic', 'economics', 'economically',
    "economical 指省钱的、节俭高效的；economic 指与经济制度或宏观经济相关的（如 economic growth）。");
  addV(1, '词形辨析',
    "Domestic energy ___ typically peaks between six and eight o'clock on winter evenings.",
    Q_GAP, 'consumption', 'consumer', 'consumable', 'consuming',
    "energy consumption 指能源消耗量。consumer 指消费者，consumable 指耗材。");
  addV(1, '词形辨析',
    "Regular ___ of drainage ditches prevented flooding along the lower railway embankment.",
    Q_GAP, 'maintenance', 'maintainable', 'maintaining', 'maintained',
    "形容词 Regular 后需接名词 maintenance（维护保养），后跟 of 引出维护对象。");
  addV(1, '词形辨析',
    "Commuters complained less about journey times than about the poor ___ of the Sunday service.",
    Q_GAP, 'reliability', 'reliable', 'reliably', 'reliant',
    "形容词 poor 后需接抽象名词 reliability（可靠性）。reliant 是形容词，意为依赖的。");
  addV(1, '词形辨析',
    "The archive relocated after a ___ rise in the number of visiting researchers.",
    Q_GAP, 'considerable', 'considerate', 'consideration', 'considerably',
    "considerable 指数量或程度相当可观的；considerate 指体贴他人的，不能修饰增幅 rise。");

  addV(1, '学术语气',
    "The committee appointed an engineer to ___ the cause of repeated cracks in the reservoir wall.",
    Q_GAP, 'investigate', 'look into on', 'check up', 'dig out of',
    "学术书面语宜用单动词 investigate 表达“调查原因”。其余短语要么口语化，要么介词冗余（如 look into on）。");
  addV(1, '学术语气',
    "Upgrading the filtration tanks helped ___ unpleasant odours near the treatment plant.",
    Q_GAP, 'eliminate', 'get rid', 'wipe off', 'throw out',
    "eliminate odours / waste 符合正式技术报告语体。get rid 缺少 of，throw out 多指丢弃实体杂物。");
  addV(1, '学术语气',
    "Printed safety leaflets were ___ to every household adjacent to the construction site.",
    Q_GAP, 'distributed', 'handed round about', 'passed away', 'given off',
    "distribute leaflets to households 是标准书面表达。given off 指散发气体或光热，passed away 指去世。");
  addV(1, '学术语气',
    "Few crops can ___ prolonged exposure to salt spray along an unprotected coastline.",
    Q_GAP, 'tolerate', 'put up', 'stand by', 'hold up with',
    "tolerate exposure to 是规范学术用词，表示耐受某种环境。put up 缺少 with，stand by 指袖手旁观或支持。");
  addV(1, '学术语气',
    "Wholesale vegetable prices ___ noticeably whenever unseasonal frost damages early harvests.",
    Q_GAP, 'fluctuate', 'go up and down around', 'swing about', 'jump back and forth',
    "fluctuate 简洁准确地表达价格或数值上下波动，避免口语化的累赘短语。");

  addV(1, '谨慎推论',
    "Because only thirty commuters returned the form, the results ___ reflect the views of all passengers.",
    Q_GAP, 'may not', 'certainly never', 'prove not to', 'must completely',
    "小样本带来不确定性而非绝对反证，用 may not 谨慎表达“未必能反映全体意见”最合乎证据边界。");
  addV(1, '谨慎推论',
    "In this single-school pilot, shorter homework tasks ___ encourage higher submission rates.",
    Q_GAP, 'appeared to', 'guaranteed to', 'proved universally to', 'were bound to',
    "单一学校的试点结果不宜推为绝对保证或普适定理，appeared to（似乎有助于）体现了恰当的学术克制。");
  addV(1, '谨慎推论',
    "Library borrowing ___ decline during examination weeks, when students mostly use their own notes.",
    Q_GAP, 'tends to', 'is forced to', 'never fails to', 'is forbidden to',
    "tends to 表示规律性的倾向，保留个体例外，比绝对化措辞 never fails to 更符合实证描述。");
  addV(1, '谨慎推论',
    "A one-month trial is ___ settle the debate over whether pedestrian zones harm delivery firms.",
    Q_GAP, 'unlikely to', 'impossible for', 'certain of', 'prohibited from',
    "be unlikely to do 谨慎评估短期试验的局限。impossible for 语法上需接宾语加 to do，且语义过满。");
  addV(1, '谨慎推论',
    "Early soil readings ___ a link between hedgerow density and moisture retention, pending summer data.",
    Q_GAP, 'point to', 'establish beyond doubt', 'rule out every', 'confirm permanently',
    "pending summer data 提示夏季数据尚未齐备，point to（指向某种关联）比绝对确证更稳妥。");

  addV(1, '因果表达',
    "Several cancellations ___ a shortage of qualified signallers on the regional rail line.",
    Q_GAP, 'stemmed from', 'resulted into', 'led from', 'brought from',
    "结果 stem from 原因，表示“源于……”。result 表导致时接 in，表源于时接 from，不存在 resulted into。");
  addV(1, '因果表达',
    "Poor ventilation in the basement archive ___ mould growth on nineteenth-century ledgers.",
    Q_GAP, 'gave rise to', 'took rise in', 'made cause of', 'put effect on',
    "give rise to 是地道学术因果搭配，意为引起、导致不良后果或新现象。");
  addV(1, '因果表达',
    "The sudden relocation of the market was ___ urgent structural repairs to the covered hall.",
    Q_GAP, 'prompted by', 'resulted to', 'caused from', 'triggered to',
    "be prompted by 表示“由……促使或引发”。cause 作被动时配 caused by，不用 caused from。");
  addV(1, '因果表达',
    "Ferry crossings were suspended for six hours ___ dense fog across the harbour mouth.",
    Q_GAP, 'owing to', 'because', 'since of', 'consequently',
    "空格后是名词短语 dense fog，owing to（由于）可直接引导原因短语；because 后须接从句。");
  addV(1, '因果表达',
    "Containerisation ___ a profound transformation in how coastal ports handled bulk cargo.",
    Q_GAP, 'brought about', 'brought up', 'came about', 'carried away',
    "bring about + 宾语 表示带来、促成变化。come about 是不及物短语（变化发生），不能直接带宾语；bring up 指抚养或提出话题。");

  addV(1, '让步转折',
    "___ the community orchard is small, it supplies three primary schools with fresh apples.",
    Q_GAP, 'Even though', 'Despite', 'In spite', 'However',
    "空格后为完整主谓分句，需用连词 Even though。Despite 后接名词短语，However 作副词不能直接连接两个无分号分句。");
  addV(1, '让步转折',
    "___ repeated reminders by post, nearly a fifth of policyholders missed the renewal deadline.",
    Q_GAP, 'Despite', 'Although', 'Whereas', 'Even if',
    "空格后是名词短语 repeated reminders，只能用介词 Despite。Although、Whereas、Even if 都必须接从句。");
  addV(1, '让步转折',
    "Northern reservoirs reached full capacity in March, ___ southern basins remained below average.",
    Q_GAP, 'whereas', 'despite', 'moreover', 'hence',
    "whereas 连接两个结构对称的分句，突出南北水库蓄水情况的反差。moreover 表递进，hence 表因果。");
  addV(1, '让步转折',
    "Electric vans cost more to purchase initially; ___, their routine servicing expenses are lower.",
    Q_GAP, 'on the other hand', 'as a consequence', 'in addition to', 'for instance',
    "分号后转入日常维护成本较低的另一面，用 on the other hand 构成平衡对比。in addition to 后须接宾语。");

  addV(1, '同义改写',
    "Shuttles depart from the hospital entrance at twenty-minute intervals between 7 a.m. and 9 p.m.",
    Q_PARA,
    "A shuttle leaves the hospital every twenty minutes from seven in the morning until nine at night.",
    "Each shuttle journey from the hospital lasts twenty minutes.",
    "Only twenty shuttles run each day between 7 a.m. and 9 p.m.",
    "Shuttles wait at the hospital for twenty minutes before passengers may board.",
    "at twenty-minute intervals 指发车间隔为每二十分钟一班，并非单程耗时二十分钟或全天仅二十班。");
  addV(1, '同义改写',
    "All but two of the sixteen coastal watchtowers were built of local limestone.",
    Q_PARA,
    "Fourteen of the sixteen coastal watchtowers were constructed using local limestone.",
    "Only two of the sixteen watchtowers used local limestone.",
    "None of the sixteen watchtowers contained any material other than limestone.",
    "Two new limestone watchtowers were added to the original sixteen.",
    "all but two 意为“除两座以外的全部”，16 减 2 即 14 座由当地石灰岩建成。");
  addV(1, '同义改写',
    "Use of the audio lockers is free of charge to enrolled students, though external visitors pay £3.",
    Q_PARA,
    "Enrolled students pay nothing to use the lockers, whereas outside visitors are charged £3.",
    "Both enrolled students and visitors must pay £3 before unlocking an audio booth.",
    "External visitors are barred from using the audio lockers at any price.",
    "Enrolled students receive a £3 refund only if they share a locker with a visitor.",
    "free of charge 对应 pay nothing，though 引出针对校外访客的 £3 收费对比。");
  addV(1, '同义改写',
    "At most a third of the trainees had operated a lathe prior to joining the workshop.",
    Q_PARA,
    "No more than one in three trainees had used a lathe before entering the workshop.",
    "At least a third of the trainees operated a lathe every day before the course.",
    "Roughly two thirds of the trainees had extensive experience with lathes.",
    "Exactly one third of the trainees passed the lathe test at the end of the workshop.",
    "at most a third 指上限不超过三分之一，对应 no more than one in three；prior to 对应 before。");
  addV(1, '同义改写',
    "Evening attendance at the lecture hall seldom exceeds forty people outside term time.",
    Q_PARA,
    "During vacations, evening audiences in the hall rarely rise above forty.",
    "At least forty people attend evening lectures every night during vacations.",
    "Evening lectures are cancelled whenever fewer than forty people arrive.",
    "Term-time audiences never exceed forty people in the evening.",
    "seldom exceeds 对应 rarely rise above（很少超过），outside term time 即假期（during vacations）。");

  // --- Level 2 (46 items: v4x47 .. v4x92) ---
  addV(2, '动词搭配',
    "Urban planners must ___ a careful balance between heritage preservation and housing density.",
    Q_GAP, 'strike', 'hit', 'beat', 'knock',
    "strike a balance between A and B 是固定学术搭配，意为在两者间找到平衡点。hit、beat、knock 均不与 balance 搭配。");
  addV(2, '动词搭配',
    "Rising insurance premiums continue to ___ considerable financial pressure on small coastal operators.",
    Q_GAP, 'exert', 'execute', 'exhaust', 'exhibit',
    "exert pressure / influence on 表示施加压力或影响。execute 指执行计划，exhaust 指耗尽，exhibit 指展示。");
  addV(2, '动词搭配',
    "Staggered delivery hours were introduced to ___ congestion around the wholesale fruit market.",
    Q_GAP, 'alleviate', 'elevate', 'aggravate', 'allocate',
    "alleviate congestion 指缓解拥堵。elevate 是抬高，aggravate 是恶化（方向相反），allocate 是分配。");
  addV(2, '动词搭配',
    "Faced with falling ticket receipts, the regional orchestra moved to ___ non-essential expenditure.",
    Q_GAP, 'curb', 'curve', 'carve', 'crave',
    "curb expenditure / inflation 意为控制或削减开支。curve 指弯曲，carve 指雕刻，crave 指渴望。");
  addV(2, '动词搭配',
    "Joint laboratory facilities can ___ closer collaboration between engineering and medical faculties.",
    Q_GAP, 'foster', 'fasten', 'fabricate', 'flatter',
    "foster collaboration / innovation 表示培养、促进合作。fabricate 指伪造或制造构件，flatter 指奉承。");
  addV(2, '动词搭配',
    "Repeated delays in publishing audit reports threaten to ___ public confidence in the scheme.",
    Q_GAP, 'undermine', 'underlie', 'undertake', 'underwrite',
    "undermine confidence / trust 意为逐渐削弱信任。underlie 指构成……的基础，undertake 指承担任务，underwrite 指承保资助。");

  addV(2, '形容词搭配',
    "Laboratories handling live pathogens are subject to ___ safety regulations.",
    Q_GAP, 'stringent', 'strident', 'stagnant', 'submissive',
    "stringent regulations / standards 指严格周密的规定。strident 形容声音刺耳强硬，stagnant 指停滞不前。");
  addV(2, '形容词搭配',
    "For newly established cooperatives, the ___ cost of cold-storage machinery remains a major barrier.",
    Q_GAP, 'prohibitive', 'prohibited', 'preventive', 'permissive',
    "prohibitive cost / price 指高昂得令人望而却步的成本；prohibited 指被明令禁止的。");
  addV(2, '形容词搭配',
    "After two years of mentoring, participating colleges reported ___ benefits in first-year retention.",
    Q_GAP, 'tangible', 'touchable', 'tactile', 'palatable',
    "tangible benefits / results 指切实可见、明确的成效。tactile 指触觉的，palatable 指可口的或勉强可接受的。");
  addV(2, '形容词搭配',
    "The proposals won ___ agreement among committee members, with not a single abstention recorded.",
    Q_GAP, 'unanimous', 'anonymous', 'autonomous', 'ambiguous',
    "unanimous agreement 指全体一致同意（呼应零弃权）。anonymous 是匿名的，autonomous 是自治的。");
  addV(2, '形容词搭配',
    "Deep-sea mining carries ___ environmental risks that cannot be eliminated simply by upgrading drills.",
    Q_GAP, 'inherent', 'inherited', 'inhibited', 'inhabited',
    "inherent risks 指某活动本身固有的风险。inherited 指遗传或继承来的，inhibited 指受抑制的。");

  addV(2, '介词搭配',
    "Quiet, well-lit courtyard spaces are far more conducive ___ sustained reading than open corridors.",
    Q_GAP, 'to', 'for', 'with', 'of',
    "be conducive to sth / doing sth 表示有助于、有利于，其中 to 是介词而非不定式符号。");
  addV(2, '介词搭配',
    "A sudden drop in lichen diversity is often indicative ___ elevated sulphur dioxide levels.",
    Q_GAP, 'of', 'to', 'for', 'with',
    "be indicative of 表示是……的迹象或表明。注意动词 indicate 直接接宾语，而形容词 indicative 搭配 of。");
  addV(2, '介词搭配',
    "Prolonged shift work without regular rest days proved detrimental ___ staff alertness.",
    Q_GAP, 'to', 'on', 'against', 'for',
    "be detrimental to 表示对……有害（同 harmful to）。on 常误受 have a bad effect on 干扰。");
  addV(2, '介词搭配',
    "The circulation of nutrients through a forest canopy is in some respects analogous ___ an urban supply grid.",
    Q_GAP, 'to', 'with', 'as', 'from',
    "be analogous to 表示与……类似、可作类比，介词固定用 to。");
  addV(2, '介词搭配',
    "Community land trusts proved instrumental ___ keeping rural cottages affordable for local workers.",
    Q_GAP, 'in', 'to', 'on', 'at',
    "be instrumental in doing sth 意为在促成某事中起关键作用，后接 in 加名词或动名词。");

  addV(2, '词形辨析',
    "Work on the tunnel was slowed by ___ interruptions whenever freight trains passed overhead.",
    Q_GAP, 'continual', 'continuous', 'continuously', 'continuation',
    "continual 指频繁重复、时断时续的（搭配 interruptions 最贴切）；continuous 指不间断、持续不断的。");
  addV(2, '词形辨析',
    "Researchers consulted ___ tax rolls from the seventeenth century to reconstruct parish boundaries.",
    Q_GAP, 'historical', 'historic', 'historically', 'historian',
    "historical 指历史学的、属于过去史料的（historical documents / tax rolls）；historic 指具有重大历史意义的。");
  addV(2, '词形辨析',
    "Each pottery workshop stamped a ___ emblem beneath the rim so buyers could identify its maker.",
    Q_GAP, 'distinctive', 'distinct', 'distinction', 'distinctly',
    "distinctive 指有鲜明特色的、易于辨识的；distinct 侧重截然分开的或清楚明显的（如 two distinct phases）。");
  addV(2, '词形辨析',
    "Strict ___ of quarantine rules prevented the fungal blight from reaching mainland orchards.",
    Q_GAP, 'observance', 'observation', 'observatory', 'observant',
    "observance of rules / laws 指遵守规则；observation 指观察或监测记录，二者同根但语义不同。");
  addV(2, '词形辨析',
    "After three ___ dry winters, groundwater reserves in the chalk aquifer reached a forty-year low.",
    Q_GAP, 'successive', 'successful', 'succession', 'succeeding to',
    "three successive winters 指连续三个冬季；successful 指成功的，与干旱语境不符。");
  addV(2, '词形辨析',
    "The commission published an ___ review covering every fatal mining incident recorded since 1980.",
    Q_GAP, 'exhaustive', 'exhausting', 'exhausted', 'exhaustion',
    "exhaustive 指详尽无遗、彻底全面的；exhausting 指令人疲惫不堪的。");

  addV(2, '学术语气',
    "Independent archival records are required to ___ claims made in nineteenth-century company memoirs.",
    Q_GAP, 'substantiate', 'back up on', 'cheer on', 'make true',
    "substantiate claims 是规范学术表达，意为用证据证实说法。back up on 介词多余且偏口语。");
  addV(2, '学术语气',
    "Auditors identified a wide ___ between the fuel quantities billed and those logged at the depot.",
    Q_GAP, 'discrepancy', 'mix-up', 'quarrel', 'fallout',
    "discrepancy between A and B 指账目、数据或陈述之间的不一致或差额，比口语 mix-up 精确正式。");
  addV(2, '学术语气',
    "Track quality ___ markedly during the decade in which routine ballast renewal was deferred.",
    Q_GAP, 'deteriorated', 'went downhill', 'got way worse', 'fell apart at',
    "deteriorate markedly 是标准的学术趋势措辞，表示状况明显恶化，避免俚语 went downhill 或 got way worse。");
  addV(2, '学术语气',
    "Capital ___ on flood defences rose by a fifth, whereas routine administrative costs fell.",
    Q_GAP, 'expenditure', 'shopping', 'pay-out', 'money-spending',
    "capital expenditure on sth 是经济学与公共政策标准术语，指资本性支出。");
  addV(2, '学术语气',
    "Survey participation declined ___ among shift workers whose rotas changed from week to week.",
    Q_GAP, 'markedly', 'loads', 'a great heap', 'plenty',
    "markedly（显著地）是规范学术程度副词，可修饰 declined；loads 与 plenty 属口语表达。");

  addV(2, '谨慎推论',
    "These preliminary trials offer ___ support for the dietary hypothesis, though larger cohorts are needed.",
    Q_GAP, 'tentative', 'irrefutable', 'definitive', 'exhaustive',
    "preliminary 与 though larger cohorts are needed 表明证据尚属初步，tentative support（初步、暂定的支持）分寸得当。");
  addV(2, '谨慎推论',
    "Evaporative cooling provides a ___ mechanism for the lower leaf temperatures, even if unconfirmed.",
    Q_GAP, 'plausible', 'proven', 'compulsory', 'unquestionable',
    "even if unconfirmed 排除已证实（proven / unquestionable），plausible mechanism 指合乎情理的可能机制。");
  addV(2, '谨慎推论',
    "Findings drawn solely from elite conservatoires ___ be generalised to municipal music schools.",
    Q_GAP, 'cannot readily', 'must inevitably', 'will invariably', 'are certain to',
    "精英音乐学院样本特殊，cannot readily be generalised to（难以直接推广至）准确表达外推局限。");
  addV(2, '谨慎推论',
    "The unexpected dip in third-year retention ___ closer scrutiny before entry criteria are altered.",
    Q_GAP, 'warrants', 'proves', 'enforces', 'guarantees',
    "warrant closer scrutiny 意为值得进一步细致核查，既不轻率下定论也不忽视异常信号。");
  addV(2, '谨慎推论',
    "Across the five estuaries, sediment accumulation rates were ___ comparable despite local tidal shifts.",
    Q_GAP, 'broadly', 'identically', 'infinitely', 'unanimously',
    "broadly comparable（大体可比、总体相近）是经典学术限定语，避免用 identically 抹杀局部潮汐差异。");

  addV(2, '因果表达',
    "The rebound in regional rail patronage was ___ in part to simplified off-peak ticketing.",
    Q_GAP, 'attributable', 'attributed for', 'contributing', 'accountable',
    "be attributable in part to 表示部分可归因于……。accountable 常指人对行为负有责任（accountable for）。");
  addV(2, '因果表达',
    "The closure of the cannery was ___ by a sudden collapse in offshore herring stocks.",
    Q_GAP, 'precipitated', 'preceded into', 'prescribed', 'prolonged',
    "precipitate a crisis / closure 指加速引发、促成（尤指突发的负面事件）。prolonged 指延长，语义相反。");
  addV(2, '因果表达',
    "Years of deferred roof repairs ___ in the six-month closure of the municipal reading room.",
    Q_GAP, 'culminated', 'accumulated', 'originated', 'terminated by',
    "culminate in 表示长期积累最终导致（高潮或严重后果）。originate 搭配 in/from 表起源，方向相反。");
  addV(2, '因果表达',
    "Current disputes over water extraction rights ___ nineteenth-century mining charters.",
    Q_GAP, 'have their roots in', 'make their roots of', 'take consequence from', 'give origin to',
    "have their roots in 意为根源在于、可追溯至，常用于解释制度或矛盾的历史成因。");

  addV(2, '让步转折',
    "___ its modest sample size, the longitudinal study tracked every participant for twelve full years.",
    Q_GAP, 'Notwithstanding', 'Although', 'Whereas', 'Even though',
    "空格后是名词短语 its modest sample size；Notwithstanding 可作正式介词表“尽管”，其余三项均为连词。");
  addV(2, '让步转折',
    "Solar desalination proved technically reliable, ___ too costly for widespread agricultural irrigation.",
    Q_GAP, 'albeit', 'despite', 'whereas', 'nevertheless',
    "albeit（尽管）可直接引导形容词短语 too costly 作让步补充；despite 后不能直接接形容词，whereas 需接从句。");
  addV(2, '让步转折',
    "Automated sorting reduced packing errors by half. ___, fragile fruit still required manual inspection.",
    Q_GAP, 'Even so', 'Accordingly', 'Hence', 'Likewise',
    "前句肯定自动化减错成效，后句指出娇嫩水果仍需人工检查。Even so（即便如此）引出让步后的保留事实。");
  addV(2, '让步转折',
    "Highland stations recorded heavy snow surpluses; ___, lowland catchments experienced a winter deficit.",
    Q_GAP, 'conversely', 'consequently', 'furthermore', 'similarly',
    "高地积雪盈余与低地冬季缺水呈方向相反的对称对比，用 conversely（相反地）最贴切。");

  addV(2, '同义改写',
    "Internet uptake across the archipelago has been far from uniform.",
    Q_PARA,
    "Adoption of the internet has varied considerably from one part of the archipelago to another.",
    "Virtually no islands in the archipelago have gained internet access so far.",
    "Every island in the archipelago adopted internet services at the same steady rate.",
    "Uniform pricing across the archipelago has slowed down internet adoption.",
    "far from uniform 意为“远非均衡一致”，即群岛各处的普及程度差异显著，并非完全没有普及。");
  addV(2, '同义改写',
    "Barley ranked second only to wheat among crops exported through the eastern terminal.",
    Q_PARA,
    "Wheat was the only exported crop at the eastern terminal with a larger volume than barley.",
    "Barley and wheat were the only two crops exported through the eastern terminal.",
    "Wheat exports fell to second place behind barley at the eastern terminal.",
    "Only two shipments of barley left the eastern terminal after the wheat harvest.",
    "second only to wheat 指仅次于小麦居第二位，即唯有小麦出口量高于大麦。");
  addV(2, '同义改写',
    "Disbursement of the second grant instalment was withheld pending independent verification of receipts.",
    Q_PARA,
    "The second payment was held back until receipts had been independently checked.",
    "Auditors cancelled the entire grant after discovering forged receipts.",
    "The second instalment was paid early so that auditors could inspect the receipts.",
    "Independent verification took place only after the final instalment had been spent.",
    "withheld 对应 held back（暂扣），pending verification 意为“在核实完成之前 / 等待核实期间”。");
  addV(2, '同义改写',
    "Fuel savings from lighter carriage frames were more than outweighed by higher track access charges.",
    Q_PARA,
    "Increases in track access charges exceeded the money saved on fuel through lighter frames.",
    "Lighter carriage frames saved enough fuel to cover the rise in track access charges.",
    "Track access charges fell after operators invested in lighter, fuel-efficient carriages.",
    "Fuel savings and higher track charges cancelled each other out exactly.",
    "A was more than outweighed by B 说明 B（更高的轨道使用费）超过了 A（省下的油费），并非刚好相抵。");
  addV(2, '同义改写',
    "Poor insulation and high heating tariffs proved mutually reinforcing hardships for older tenants.",
    Q_PARA,
    "Inadequate insulation and expensive heating tariffs worsened each other's impact on older tenants.",
    "High tariffs encouraged older tenants to install effective insulation immediately.",
    "Either poor insulation or high tariffs affected tenants, never the two together.",
    "Older tenants received subsidies that offset both poor insulation and heating tariffs.",
    "mutually reinforcing 指两个因素相互作用、彼此加剧对老年租户的负担。");
  addV(2, '同义改写',
    "With few exceptions, water mills along the upper tributary ceased commercial grinding before 1930.",
    Q_PARA,
    "Almost all water mills on the upper tributary had stopped grinding commercially prior to 1930.",
    "No water mills on the upper tributary survived past the end of 1930.",
    "Most water mills along the upper tributary expanded commercial output after 1930.",
    "Only a few water mills on the upper tributary ever operated commercially.",
    "with few exceptions（除极少数例外）对应 almost all，保留了“个别水磨仍在运转”的严密范围。");

  // --- Level 3 (46 items: v4x93 .. v4x138) ---
  addV(3, '动词搭配',
    "Port authorities struggled to ___ competing demands from inshore fishermen and offshore wind developers.",
    Q_GAP, 'reconcile', 'recollect', 'reciprocate', 'recuperate',
    "reconcile competing demands / interests 指调和相互冲突的诉求。reciprocate 指回报互惠，recuperate 指康复或挽回。");
  addV(3, '动词搭配',
    "Contamination from modern surface water ___ a definitive radiocarbon date for the timber piles.",
    Q_GAP, 'precluded', 'presumed', 'prevailed', 'prescribed',
    "preclude sth 意为在客观上使某事变得不可能、排除某种结果。presume 是假定，prevail 是盛行（不及物）。");
  addV(3, '动词搭配',
    "Suppliers that miss statutory delivery windows ___ substantial financial penalties under the revised charter.",
    Q_GAP, 'incur', 'induce', 'inflict', 'invoke',
    "incur penalties / costs / losses 指招致、蒙受（罚款或损失）。inflict 是把痛苦/惩罚施加于他人（inflict A on B）。");
  addV(3, '动词搭配',
    "Few delegates were willing to ___ the sensitive topic of cross-border water quotas during the opening session.",
    Q_GAP, 'broach', 'breach', 'bridge', 'broaden',
    "broach a sensitive topic / subject 指开口提出、触及棘手话题。breach 指违反协议或攻破防线。");
  addV(3, '动词搭配',
    "The consortium lacked the hydrological data needed to ___ a convincing challenge to the planning refusal.",
    Q_GAP, 'mount', 'erect', 'ascend', 'elevate',
    "mount a challenge / defence / campaign 是高阶学术搭配，意为发起有组织的质疑、辩护或行动。");
  addV(3, '动词搭配',
    "Because digital customs manifests proved reliable, officials agreed to ___ with duplicate paper forms.",
    Q_GAP, 'dispense', 'disperse', 'displace', 'dispose',
    "dispense with sth 意为省去、免除不再必要的程序或物品。disperse 是驱散，dispose 表处理掉时搭配 of。");

  addV(3, '形容词搭配',
    "Even a ___ examination of the ledger reveals that summer wage payments were entered twice.",
    Q_GAP, 'cursory', 'curious', 'circuitous', 'cumulative',
    "Even a cursory examination / glance 指哪怕粗略一看也能发现。circuitous 指绕弯的，cumulative 指累积的。");
  addV(3, '形容词搭配',
    "The model rests on the ___ assumption that commuters switch modes instantaneously whenever fares shift.",
    Q_GAP, 'untenable', 'untold', 'unruly', 'unwitting',
    "an untenable assumption / position 指站不住脚、经不起推敲的假设。unwitting 指不知情的，unruly 指难管束的。");
  addV(3, '形容词搭配',
    "Early mining leases showed ___ regard for downstream siltation or spawning habitats.",
    Q_GAP, 'scant', 'scarce', 'sparse', 'slender',
    "show / pay scant regard for 是地道学术固定搭配，意为对……极少顾及、漠视。scarce 和 sparse 不修饰 regard。");
  addV(3, '形容词搭配',
    "Analysts warned against mistaking a ___ correlation between ice-cream sales and coastal rescues for causation.",
    Q_GAP, 'spurious', 'sporadic', 'strenuous', 'stringent',
    "spurious correlation 是统计学与论证核心搭配，指由混杂变量（如夏季高温）造成的虚假相关。sporadic 指零星的。");
  addV(3, '形容词搭配',
    "Perhaps the most ___ feature of the demographic shift was the abrupt hollowing-out of market towns.",
    Q_GAP, 'salient', 'solvent', 'sedentary', 'subservient',
    "salient feature / point 指最突出的、最值得注意的特征。solvent 指有偿付能力的，subservient 指从属顺从的。");

  addV(3, '介词搭配',
    "Under the tribunal's ruling, compensation must be commensurate ___ the documented loss of livelihood.",
    Q_GAP, 'with', 'to', 'for', 'on',
    "commensurate with 表示与……相称、成比例（常搭配薪资、赔偿或风险），介词固定用 with。");
  addV(3, '介词搭配',
    "Withholding raw calibration logs was judged tantamount ___ obstructing the independent inquiry.",
    Q_GAP, 'to', 'with', 'as', 'of',
    "tantamount to doing sth 意为无异于、等同于（多指负面性质相当），后接介词 to 加名词或动名词。");
  addV(3, '介词搭配',
    "Chronic boundary disputes are rarely amenable ___ purely technical fixes that ignore local custom.",
    Q_GAP, 'to', 'for', 'with', 'by',
    "amenable to 表示可用某种方法解决或愿意接受（如 amenable to negotiation / analysis），介词用 to。");
  addV(3, '介词搭配',
    "Glazed engineering bricks proved virtually impervious ___ frost damage along the viaduct parapet.",
    Q_GAP, 'to', 'from', 'against', 'of',
    "impervious to moisture / frost / criticism 意为不受……渗透或影响，固定接介词 to。");
  addV(3, '介词搭配',
    "Satellite estimates of forest cover were sharply at variance ___ figures reported by district offices.",
    Q_GAP, 'with', 'to', 'from', 'against',
    "at variance with（与……不一致、相冲突）同 in conflict with，不能受 different from 影响而误用 from。");
  addV(3, '介词搭配',
    "The entire tariff reform is predicated ___ a steady expansion in cross-strait freight volume.",
    Q_GAP, 'on', 'in', 'with', 'to',
    "be predicated on（或 upon）意为建立在……前提假设之上，同 rest on the premise。");

  addV(3, '词形辨析',
    "Inspectors found the contractor ___ in failing to shore up the trench before heavy rain arrived.",
    Q_GAP, 'negligent', 'negligible', 'negligence', 'negligibly',
    "negligent 指失职疏忽的（negligent in doing）；negligible 指数量微不足道、可忽略不计的（如 negligible error）。");
  addV(3, '词形辨析',
    "Rail and coastal shipping served ___ rather than rival functions in moving timber from inland valleys.",
    Q_GAP, 'complementary', 'complimentary', 'complement', 'compliment',
    "complementary（带 e）指互补的、相辅相成的；complimentary（带 i）指赞美的或免费赠送的。");
  addV(3, '词形辨析',
    "Rather than laying down ___ rules, the handbook documents how experienced translators actually resolve ambiguity.",
    Q_GAP, 'prescriptive', 'descriptive', 'inscribed', 'proscribed',
    "prescriptive 指规定性的（规定应该怎么做），与后半句“记录译者实际做法”（descriptive，描述性的）形成对比。");
  addV(3, '词形辨析',
    "To ensure a ___ hearing, panel members with shares in either bidder were asked to step aside.",
    Q_GAP, 'disinterested', 'uninterested', 'disinteresting', 'uninteresting',
    "严谨学术英语中 disinterested 指无利益牵涉、公正客观的（呼应回避持股）；uninterested 仅指不感兴趣的。");
  addV(3, '词形辨析',
    "An ___ funding formula may allocate extra per-pupil support to remote rural schools rather than identical sums.",
    Q_GAP, 'equitable', 'equal', 'equable', 'equidistant',
    "equitable 指公平合理的（考虑处境差异按需倾斜），与后文 identical sums（绝对均等 equal）相对；equable 指气候温和的。");

  addV(3, '学术语气',
    "The archival study attaches an important ___: surviving probate inventories over-represent wealthier households.",
    Q_GAP, 'caveat', 'gripe', 'hitch', 'grudge',
    "attach a caveat 是高阶学术表达，指附上重要的审慎提醒或限定说明。gripe 和 grudge 指抱怨或怨恨，hitch 指小故障。");
  addV(3, '学术语气',
    "A severe ___ of pre-1900 tide-gauge records complicates long-term sea-level reconstructions in the southern basin.",
    Q_GAP, 'paucity', 'scantiness', 'let-down', 'skimpiness',
    "a paucity of records / data / evidence 是规范学术名词搭配，表示史料或数据匮乏。");
  addV(3, '学术语气',
    "Targeted insulation grants helped ___ winter fuel hardship without distorting retail energy tariffs.",
    Q_GAP, 'ameliorate', 'patch up', 'smooth away', 'iron off',
    "ameliorate hardship / conditions 意为改善、缓解恶劣状况，语体庄重准确。");
  addV(3, '学术语气',
    "Without dated stratigraphy, claims about the ritual purpose of the enclosure remain little more than ___.",
    Q_GAP, 'conjecture', 'wild shots', 'hunches', 'hearsayings',
    "remain little more than conjecture 指仍不过是缺乏实证的推测，是考古与史学评论的标准用语。");
  addV(3, '学术语气',
    "Despite the ___ of handheld screens, printed workshop manuals remained standard on the assembly floor.",
    Q_GAP, 'ubiquity', 'everywhereness', 'commonness', 'all-roundness',
    "the ubiquity of sth 表示某事物的无处不在、高度普及，简洁凝练。");

  addV(3, '谨慎推论',
    "While longitudinal correlations are robust, the observational design ___ demonstrating direct causality.",
    Q_GAP, 'stops short of', 'goes beyond', 'leaves no room for doubt in', 'dispenses with any ambiguity in',
    "观察性研究即便相关性稳健也难以直接确证因果，stops short of doing（尚未达到证明……的地步）界限极准。");
  addV(3, '谨慎推论',
    "Comparisons between the two wards were ___ by baseline disparities in patient age and referral severity.",
    Q_GAP, 'confounded', 'corroborated', 'consolidated', 'certified',
    "be confounded by（受混杂因素干扰）是研究方法论核心术语，指出基线年龄与病情差异使疗效对比难以归因。");
  addV(3, '谨慎推论',
    "Patent counts offer ___ an imperfect proxy for commercial innovation, since many filings are never licensed.",
    Q_GAP, 'at best', 'at least', 'beyond question', 'by definition',
    "许多专利从未投入应用，因此专利数量充其量（at best）只是衡量商业创新的不完美替代指标（proxy）。");
  addV(3, '谨慎推论',
    "Cross-sectional snapshots ___ the direction of causation between neighbourhood greenery and resident health.",
    Q_GAP, 'leave unresolved', 'settle conclusively', 'eliminate altogether', 'render irreversible',
    "横断面快照同时采集变量，无法分辨是绿化改善健康还是健康富裕人群迁入绿化区，故 leave unresolved。");
  addV(3, '谨慎推论',
    "Any generalisation from these guild ledgers is ___ by the systematic omission of casual day-labourers.",
    Q_GAP, 'circumscribed', 'amplified', 'vindicated', 'mandated',
    "be circumscribed by 意为受到……的严格限制或框定。行会账本遗漏临时日工，外推范围因此受限。");

  addV(3, '因果表达',
    "Estuarine marshes buffer storm surges ___ their dense root mats and shallow gradient.",
    Q_GAP, 'by virtue of', 'in defiance of', 'at the mercy of', 'in lieu of',
    "by virtue of 意为凭借、由于（某种内在属性或优势）。in lieu of 指代替，in defiance of 指无视违抗。");
  addV(3, '因果表达',
    "Stricter audit rules were enacted ___ three high-profile procurement failures in the regional water board.",
    Q_GAP, 'in the wake of', 'on behalf of', 'in advance of', 'for the sake of',
    "in the wake of 表示紧随（某重大事件或危机）之后并受其触动而发生。");
  addV(3, '因果表达',
    "Suburban sprawl carries far-reaching ___ for aquifer recharge as permeable pasture gives way to asphalt.",
    Q_GAP, 'ramifications', 'prerequisites', 'antecedents', 'concessions',
    "have / carry ramifications for 指带来深远而复杂的连锁影响或后果。antecedents 指前因，prerequisites 指前提。");
  addV(3, '因果表达',
    "The spike in defaults was ___ upon an abrupt tightening of short-term agricultural credit.",
    Q_GAP, 'consequent', 'subsequent', 'contingent', 'concurrent',
    "be consequent upon 意为由……直接引发、作为……的后果（兼具先后与因果）；subsequent 接 to 仅表时间先后，concurrent 接 with 表同时。");

  addV(3, '让步转折',
    "The simulation relies on stylised assumptions; ___, it exposes a genuine bottleneck in peak-hour signalling.",
    Q_GAP, 'be that as it may', 'by the same token', 'in that case', 'to that end',
    "be that as it may（即便如此）用于承认前述局限后，转折肯定模型的实质价值。by the same token 表同理递推。");
  addV(3, '让步转折',
    "___ its mathematical elegance, the pricing model failed to anticipate how households hoard off-peak power.",
    Q_GAP, 'For all', 'Inasmuch as', 'Owing to', 'By means of',
    "For all + 名词短语 是高阶书面让步结构，意为“尽管拥有……（数学上的优美简洁）”，主句随即指出其现实失灵。");
  addV(3, '让步转折',
    "Per-capita water demand continued to climb, ___ at a diminishing rate after tiered tariffs took effect.",
    Q_GAP, 'albeit', 'notwithstanding', 'whereas', 'nonetheless',
    "albeit 可紧接介词短语 at a diminishing rate 作句内精密降调补充，表示“尽管增速在放缓”。");
  addV(3, '让步转折',
    "Emergency triage protocols apply uniformly, ___ whether a patient arrives by ambulance or on foot.",
    Q_GAP, 'irrespective of', 'inasmuch as', 'by dint of', 'with a view to',
    "irrespective of whether... 意为不论、不考虑（接条件分句或名词），呼应 uniformly（统一适用）。");

  addV(3, '同义改写',
    "Reopening the branch line proved straightforward, not least because the original stone viaducts had been maintained.",
    Q_PARA,
    "The survival of well-maintained stone viaducts was an especially important factor easing the line's reopening.",
    "Maintaining the stone viaducts was the least important reason for reopening the branch line.",
    "The branch line reopened easily even though the stone viaducts had fallen into disrepair.",
    "No stone viaducts needed maintenance once the branch line had reopened.",
    "not least because 是高频高阶强调表达，意为“尤其因为”（双否定表显著重要），绝非“最不重要的原因”。");
  addV(3, '同义改写',
    "Save for a brief interval during the dock strike of 1926, the tide gauge operated continuously for eighty years.",
    Q_PARA,
    "Apart from a short interruption in 1926, the tide gauge ran without a break across an eighty-year span.",
    "The tide gauge was installed in 1926 to save harbour vessels during an eighty-day strike.",
    "Only records from the brief dock strike of 1926 were saved from the eighty-year archive.",
    "The tide gauge broke down repeatedly throughout the eighty years following 1926.",
    "save for 在正式语体中作介词短语，等同于 except for / apart from（除……之外）。");
  addV(3, '同义改写',
    "Analysts argued that high staff turnover was more a symptom of erratic scheduling than an independent cause of delays.",
    Q_PARA,
    "Erratic scheduling largely underlay the high turnover, rather than turnover independently driving the delays.",
    "High staff turnover caused erratic scheduling, which eventually eliminated operational delays.",
    "Erratic scheduling had no connection with either staff turnover or service delays.",
    "Reducing service delays was the sole method capable of curing erratic scheduling.",
    "more a symptom of X than an independent cause of Y 指出人员流失主要是排班混乱的表现（果），而非延误的独立根源。");
  addV(3, '同义改写',
    "Across the sampled districts, household car ownership was roughly inversely proportional to tram frequency.",
    Q_PARA,
    "Districts with more frequent trams generally recorded lower rates of household car ownership.",
    "Household car ownership rose at roughly the same pace as tram frequency across all districts.",
    "Tram frequency had no measurable relationship with household car ownership.",
    "Cars outnumbered trams by an identical margin in every sampled district.",
    "inversely proportional to 指成反比关系：有轨电车班次越密集的片区，家庭拥车率总体越低。");
  addV(3, '同义改写',
    "The pamphlet's sweeping indictment of municipal apprenticeships was devoid of empirical backing.",
    Q_PARA,
    "The pamphlet harshly criticised municipal apprenticeships without providing observational or factual evidence.",
    "Extensive empirical data confirmed every criticism raised in the pamphlet on apprenticeships.",
    "The pamphlet avoided criticising municipal apprenticeships until empirical trials concluded.",
    "Municipal apprentices supplied the empirical data cited throughout the pamphlet.",
    "sweeping indictment 指全面严厉的指责，devoid of empirical backing 指毫无实证数据支撑。");
  addV(3, '同义改写',
    "Lasting reductions in estuary nitrogen loads are contingent on reciprocal compliance by upstream farms.",
    Q_PARA,
    "Enduring cuts in estuary nitrogen depend on upstream farms also adhering to the agreed rules.",
    "Estuary nitrogen loads will fall permanently even if upstream farms ignore the restrictions.",
    "Upstream farms have already complied, guaranteeing an immediate end to nitrogen runoff.",
    "Compliance rules apply solely to coastal factories rather than upstream agricultural land.",
    "contingent on 指取决于（必要前提），reciprocal compliance 指各方对等共同遵守约定。");

  // =========================================================================
  // 2. IELTS ACADEMIC WRITING & DATA/ARGUMENT (150 items: 50 L1 + 50 L2 + 50 L3)
  // =========================================================================

  // --- Level 1 (50 items: w4x1 .. w4x50) ---
  addW(1, '图表概述',
    "Annual museum visits (thousands)\nGroup               2012   2017   2022\nLocal residents       18     24     31\nDomestic tourists     25     22     19\nOverseas tourists     12     15     21",
    "哪一句最适合作为该表的概述（Overview）？",
    "Visits by local residents and overseas tourists rose, whereas domestic tourist visits fell, leaving locals as the largest group by 2022.",
    "Local resident visits stood at 18,000 in 2012, 24,000 in 2017 and 31,000 in 2022, while overseas numbers also changed.",
    "Domestic tourists lost interest in the museum because admission fees increased after 2012.",
    "好的概述应提炼各序列升降方向及首末位次反超，不堆砌全部具体读数，也不能编造图表中不存在的票价原因。");

  addW(1, '图表概述',
    "Share of municipal water use\nSector        2005   2020\nIrrigation     52%    38%\nHouseholds     28%    41%\nIndustry       20%    21%",
    "哪项准确概括了两期用水结构的核心变化？",
    "Household consumption overtook irrigation to account for the largest share of water use, while industry's share remained stable at roughly a fifth.",
    "All three sectors used considerably less water in 2020 than in 2005.",
    "Industrial water use grew fastest, overtaking both households and irrigation by 2020.",
    "饼图给出的是占比：居民用水由 28% 升至 41%，反超灌溉（52% 降至 38%）跃居第一；工业稳定在约五分之一。无总量数据时不能断言绝对用水量减少。");

  addW(1, '图表概述',
    "Library loans per resident in 2023\nTown     Print books   E-books   Audiobooks\nClare         9.4        4.1        1.8\nDover         7.8        3.9        1.5\nElgin         8.6        4.5        2.0",
    "由于图表仅统计 2023 单一年份，哪句概述在时态和逻辑上最恰当？",
    "Across all three towns, print books accounted for the highest loan rate per resident and audiobooks the lowest.",
    "Print book borrowing rose steadily across the three towns before falling to audiobooks.",
    "Audiobook loans will overtake e-books in Elgin if current growth continues.",
    "横截面单年数据没有时间先后，严禁用 rose / fell 描述趋势或擅自预测未来，应比较同年内各类别的高低格局。");

  addW(1, '图表概述',
    "Share of island electricity generation (2012–2022)\n2012: Diesel 85%, Wind 15%\n2017: Diesel 54%, Wind 46%\n2022: Diesel 36%, Wind 64%",
    "哪一句既抓住了主导能源更替，又未超出图表证据？",
    "Over the decade, wind power replaced diesel as the island's principal source of electricity.",
    "Government subsidies enabled wind turbines to eliminate diesel generation completely by 2022.",
    "Electricity prices on the island fell by 49% as wind output expanded.",
    "风电占比由 15% 升至 64%，取代柴油（85% 降至 36%）成为主要电力来源；柴油并未清零，且图表未涉及补贴或电价。");

  addW(1, '数据归属',
    "Cargo handled at North, Central and South piers stood at 42,000, 29,000 and 19,000 tonnes respectively.",
    "根据 respectively 的对应顺序，哪项表述正确？",
    "Central and South piers together handled 48,000 tonnes, exceeding the volume at North Pier.",
    "South Pier handled 29,000 tonnes, whereas Central Pier handled 19,000 tonnes.",
    "North Pier handled more cargo than Central and South piers combined.",
    "按顺序配对：North 为 42,000，Central 为 29,000，South 为 19,000。后两者合计 48,000 吨，高于北码头的 42,000 吨。");

  addW(1, '数据归属',
    "The vertical axis is labelled 'New apprenticeships (in hundreds)'. The bar for engineering reaches 14.5.",
    "正文中应如何准确报告工程类学徒人数？",
    "There were 1,450 new engineering apprenticeships.",
    "Engineering recorded 145 new apprenticeships.",
    "New apprenticeships in engineering reached 14,500.",
    "纵轴单位为百（hundreds），14.5 × 100 = 1,450。写明完整整数后不再保留 hundreds。");

  addW(1, '数据归属',
    "In a survey of 400 regular cyclists in Mercer, 35% reported riding to work every weekday.",
    "哪一句准确限定了该比例的分母人群？",
    "Thirty-five per cent of the surveyed cyclists commuted by bike every weekday.",
    "Thirty-five per cent of all Mercer residents cycled to work five days a week.",
    "Exactly 35 cyclists in Mercer rode to work on weekdays.",
    "35% 的分母是受访的 400 名常骑车者（对应 140 人），不能偷换为全镇居民，更不能把百分比直接当人数。");

  addW(1, '数据归属',
    "Proportion of trains arriving on time\nMorning peak: 88% · Midday: 91% · Evening peak: 72%",
    "若改从“晚点列车占比”角度转述晚高峰，哪句正确？",
    "During the evening peak, 28% of trains arrived late.",
    "Seventy-two per cent of evening peak trains were delayed.",
    "Only 12% of evening peak trains failed to arrive on time.",
    "表格给出的是准点率（72%），互补的晚点率应为 100% − 72% = 28%；12% 是早高峰的晚点占比。");

  addW(1, '变化幅度',
    "Annual cinema admissions in Brookside stood at 84,000 in 2018 and 61,000 in 2021.",
    "哪一句准确使用介词报告了下降幅度？",
    "Annual admissions fell by 23,000 between 2018 and 2021.",
    "Annual admissions fell to 23,000 between 2018 and 2021.",
    "Annual admissions fell by 61,000 over the three-year period.",
    "fall by 后接净减量（84,000 − 61,000 = 23,000），fall to 后接期末终值（61,000）。");

  addW(1, '变化幅度',
    "After a ___ dip in April, ferry bookings recovered ___ over the next three months.",
    "选择词性搭配完全正确的一组。",
    "brief / steadily",
    "briefly / steady",
    "brief / steady",
    "名词 dip 前需形容词 brief；动词 recovered 需副词 steadily 修饰。");

  addW(1, '变化幅度',
    "Over the course of 2022, sports club membership rose by 180 to reach 720 in December.",
    "若改写为完整的起止数值，哪句计算无误？",
    "Membership climbed from 540 to 720 during 2022.",
    "Membership climbed from 720 to 900 during 2022.",
    "Membership climbed from 180 to 720 during 2022.",
    "期末终值为 720，全年净增 180，因此期初人数为 720 − 180 = 540。");

  addW(1, '变化幅度',
    "Quarterly warehouse occupancy: Q1 65% · Q2 66% · Q3 65% · Q4 65%",
    "哪一句最贴切地概括全年出租率走势？",
    "Warehouse occupancy remained virtually unchanged at around 65% throughout the year.",
    "Warehouse occupancy fluctuated dramatically between 65% and 66%.",
    "Warehouse occupancy rose steadily in every quarter of the year.",
    "四个季度仅在 65% 与 66% 之间相差 1 个百分点，用 remained virtually unchanged at around 65% 最得体，dramatically 严重夸大。");

  addW(1, '倍数与比例',
    "A peak-hour express ticket cost £36, compared with £12 for an off-peak standard ticket.",
    "哪项倍数比较语法地道且数值准确？",
    "The express ticket was three times as expensive as the off-peak standard ticket.",
    "The express ticket was three times more cheaper than the off-peak ticket.",
    "The off-peak ticket cost three times lower than the express ticket.",
    "£36 是 £12 的三倍，标准句式为 three times as + 形容词原级 + as。英语中一般不说 three times lower。");

  addW(1, '倍数与比例',
    "Out of 600 employees surveyed at a logistics firm, 150 worked remotely at least twice a week.",
    "哪一句把该人数准确换算为分数表达？",
    "One quarter of the surveyed employees worked remotely at least twice a week.",
    "One third of the surveyed employees worked remotely at least twice a week.",
    "Two fifths of the surveyed employees worked remotely at least twice a week.",
    "150 ÷ 600 = 1/4，对应 one quarter（或 a quarter）。1/3 对应 200 人，2/5 对应 240 人。");

  addW(1, '倍数与比例',
    "Apple harvests from the cooperative rose from 18 tonnes in 2016 to 36 tonnes in 2021.",
    "哪一句对翻倍关系的表述完全正确？",
    "The cooperative's apple harvest doubled to 36 tonnes over the five-year period.",
    "The cooperative's apple harvest increased by 200% to 36 tonnes.",
    "The cooperative harvested twice more apples in 2016 than in 2021.",
    "由 18 吨增至 36 吨即变为原来的 2 倍（doubled，增幅 +100%）；若写 increased by 200%，终值会变成 54 吨。");

  addW(1, '倍数与比例',
    "The fleet comprised 320 diesel vans and 80 electric vans at the end of 2022.",
    "用比例结构对比两类货车数量，哪句正确？",
    "Diesel vans outnumbered electric ones by four to one.",
    "Electric vans accounted for a quarter of the fleet, at four to one.",
    "Diesel vans made up four fifths of the 320 vehicles in total.",
    "320 : 80 约分为 4 : 1，outnumber B by four to one 准确地道；全车队总数为 400 辆（电车占 1/5 即 20%，非 1/4）。");

  addW(1, '预测表达',
    "Recorded district population in 2020: 64,000. Official projection for 2035: 80,000.",
    "哪一句清楚区分了已发生实测值与未来预测值？",
    "The population stood at 64,000 in 2020 and is forecast to reach 80,000 by 2035.",
    "The district gained 16,000 residents between 2020 and 2035.",
    "The population is projected to stand at 64,000 in 2020 and 80,000 in 2035.",
    "2020 年是过去实测值，用一般过去时 stood at；2035 年是预测值，用 is forecast to reach。过去时 gained 会把预测误作既成事实。");

  addW(1, '预测表达',
    "Passenger demand on the airport shuttle is expected to reach 12 million journeys a year ___ 2035.",
    "表示“到 2035 年之前（或最迟在该时间点）达到某水平”，应填哪个介词？",
    "by",
    "until",
    "during of",
    "reach 是瞬时达标动词，配 by + 年份 表示截至该年份达到；until 搭配持续性状态（如 remain open until 2035）。");

  addW(1, '预测表达',
    "According to the energy agency's dotted-line forecast, offshore wind ___ 45% of regional power in 2040.",
    "选择能体现预测性质而非绝对既定事实的谓语。",
    "is projected to supply",
    "has already supplied",
    "supplied",
    "2040 年属于远期图表预测，用 is projected to supply（预计将供应）最契合虚线预测语境。");

  addW(1, '地图方位',
    "On the revised park plan, a new timber pavilion stands inside the park near its northern boundary fence.",
    "哪一介词结构准确表达亭子位于“公园内部北侧”？",
    "A timber pavilion has been built in the northern part of the park.",
    "A timber pavilion has been built to the north of the park.",
    "A timber pavilion now surrounds the northern boundary of the park.",
    "in the northern part of 表示在区域范围内部的北侧；to the north of 则表示位于公园外部的北面。");

  addW(1, '地图方位',
    "2000 map: gravel car park beside the river; clinic on High Street.\n2024 map: wetland garden on the former car park site; clinic still on High Street.",
    "哪句同时交代了改建部分与保留设施？",
    "A wetland garden has replaced the riverside car park, while the clinic on High Street has been retained.",
    "The clinic was relocated to the riverside car park to make room for a wetland garden.",
    "Both the car park and the clinic beside the river were converted into gardens.",
    "replace 点明湿地花园取代河畔停车场，while ... has been retained 完整交代高街诊所原址保留。");

  addW(1, '地图方位',
    "A canal runs from north to south. Four workshops stand in a row immediately along its eastern side.",
    "哪一句空间描写自然且方位无误？",
    "A row of four workshops lines the eastern bank of the canal.",
    "Four workshops cross the canal from east to west.",
    "The canal runs eastwards through the middle of four workshops.",
    "运河为南北走向，作坊沿东岸排成一列，用 lines the eastern bank of the canal 简洁生动。");

  addW(1, '流程被动',
    "The diagram shows chocolate production. After harvesting, cocoa beans ___ on raised wooden trays in the sun.",
    "按常规工序图语体补全句子。",
    "are dried",
    "dry them",
    "have drying",
    "流程图描述客观常规生产步骤，可可豆承受晾晒动作，用一般现在时被动语态 are dried。");

  addW(1, '流程被动',
    "Once the clay bricks have been shaped in steel moulds, they ___ in a kiln for twenty-four hours.",
    "选出时态与语态均与前文衔接的形式。",
    "are fired",
    "were firing",
    "fired",
    "主句主语 they 指代砖坯，承受窑烧（fire bricks），延续流程图一般现在时被动语态 are fired。");

  addW(1, '流程被动',
    "In the first mixing drum, crushed limestone ___ with wet clay to form a smooth slurry.",
    "注意不可数材料作主语时的被动形式。",
    "is combined",
    "are combined",
    "combines them",
    "crushed limestone（碎石灰岩）为不可数物质名词，单数被动用 is combined with。");

  addW(1, '比较对象',
    "Draft: Average rainfall in November was almost double June.",
    "如何修正原句“降水量与月份直接相比”的逻辑错误？",
    "Average rainfall in November was almost double that recorded in June.",
    "Average rainfall in November was almost double than June.",
    "November had almost double average rainfall as June's month.",
    "用代词 that 指代不可数名词 average rainfall，确保“十一月降水量”与“六月记录的降水量”平行比较。");

  addW(1, '比较对象',
    "Annual tuition fees at private conservatoires were substantially higher than ___ at public universities.",
    "填入与复数主语中心词匹配的替代词。",
    "those",
    "that",
    "it",
    "被替代的中心词是复数名词 fees，跨介词短语比较时需用复数指示代词 those。");

  addW(1, '比较对象',
    "Municipal spending on rail maintenance grew much faster than ___.",
    "哪一项能与主语形成严谨平行的比较？",
    "spending on road repairs",
    "road repairs did",
    "repairing of the roads",
    "主语是 spending on rail maintenance（铁轨维护支出），比较端须同为支出（spending on road repairs 或 that on road repairs），不能与“道路维修动作”直接相比。");

  addW(1, '主谓一致',
    "The number of registered female apprentices ___ risen by 18% over the past three academic years.",
    "根据主语中心词选择正确的助动词。",
    "has",
    "have",
    "were",
    "The number of + 复数名词 意为“……的数量”，中心词是单数 number，现在完成时助动词用 has（区分 a number of + 复数动词）。");

  addW(1, '主谓一致',
    "The main reading room, along with two smaller archive vaults, ___ fitted with humidity sensors last May.",
    "判断附加短语与谓语单复数及过去时间的关系。",
    "was",
    "were",
    "has been",
    "along with 引出伴随成分，不改变主语单复数；主语 The main reading room 为单数，且 last May 明确要求一般过去时 was。");

  addW(1, '主谓一致',
    "Regional grants should target small bakeries that ___ struggling to afford energy-efficient ovens.",
    "定语从句中的谓语应与哪个先行词保持一致？",
    "are",
    "is",
    "was",
    "关系代词 that 指代复数先行词 small bakeries，描述当前普遍处境用复数一般现在时 are。");

  addW(1, '分词结构',
    "Exports of processed timber climbed steadily throughout the decade, ___ 48,000 tonnes in 2020.",
    "用分词短语自然补充期末达到的数值。",
    "reaching",
    "reached",
    "to reaching",
    "逗号后用现在分词 reaching 引出顺承结果，逻辑主语与主句主语 Exports 一致。若填 reached 则造成无连词双谓语（逗号拼接错句）。");

  addW(1, '分词结构',
    "Walking eastwards from the ferry pier towards the square, ___.",
    "哪一主句能避免悬垂分词（dangling participle）？",
    "visitors pass a restored nineteenth-century customs house",
    "a restored nineteenth-century customs house comes into view",
    "there is a restored customs house on the left-hand side",
    "句首分词 Walking 的逻辑主语必须是“步行的人”（visitors）。若主句用建筑或 there 作主语，会变成“海关大楼在走路”。");

  addW(1, '分词结构',
    "Grain ___ by river barge accounted for nearly a quarter of the mill's annual intake.",
    "选择作后置定语的正确非谓语形式。",
    "delivered",
    "delivering",
    "was delivered",
    "句中已有谓语动词 accounted for，空格处需过去分词 delivered 作后置定语修饰被动承受运输的 Grain（= Grain that was delivered）。");

  addW(1, '让步衔接',
    "Draft: Although season-ticket prices were frozen for three years, but commuter numbers still declined.",
    "哪一项消除了连词冗余且语法规范？",
    "Although season-ticket prices were frozen for three years, commuter numbers still declined.",
    "Despite season-ticket prices were frozen for three years, commuter numbers still declined.",
    "Season-ticket prices were frozen for three years, commuter numbers still declined.",
    "英语中 Although 与 but 不能同时连接同一对主从句；删去多余的 but 即可。Despite 后不能直接跟完整从句。");

  addW(1, '让步衔接',
    "___ a sharp drop in wholesale wool prices, highland farms maintained the size of their flocks.",
    "空格后是名词短语而非从句，应选哪项？",
    "Despite",
    "Even though",
    "Whereas",
    "a sharp drop in wholesale wool prices 的核心词是名词 drop，没有谓语动词，需用介词 Despite。");

  addW(1, '让步衔接',
    "___ household coal use dropped by half over the period, demand for natural gas rose slightly.",
    "在图表对比句首引导两项指标的反向走势，哪项正确？",
    "While",
    "Despite",
    "However",
    "While 置于句首引导完整从句表示对比（“尽管/当煤炭减半的同时，天然气略升”）。However 是副词，不能引导从句与主句直接相连。");

  addW(1, '指代清晰',
    "Most rural bus routes stop running before eight in the evening. ___ limits job choices for hospital shift workers.",
    "哪项主语能毫不含糊地回指前句整件事？",
    "This early cut-off",
    "They",
    "These shift workers",
    "用 This + 概括性名词（This early cut-off，过早停运）精准回指前句现象，且与单数谓语 limits 严丝合缝。");

  addW(1, '指代清晰',
    "The college launched welding and carpentry evening classes; ___ enrolled 64 adults and the latter 41.",
    "要指代先提到的“焊接课（welding）”，应填哪项？",
    "the former",
    "the first one of they",
    "that earlier",
    "the former ... and the latter ... 是成对学术指代结构，分别对应前文并列提及的第一项（welding）与第二项（carpentry）。");

  addW(1, '指代清晰',
    "When a regional museum removes its admission charge, ___ often attracts more repeat visits from local families.",
    "选出与先行名词单复数一致的代词。",
    "it",
    "they",
    "those",
    "从句主语是单数可数名词短语 a regional museum，主句回指该博物馆应使用单数代词 it。");

  addW(1, '名词化改写',
    "Spoken draft: Because more and more people are moving to live in cities, old drainage pipes are overloaded.",
    "哪一改写运用名词化使主语更凝练、符合学术书面语体？",
    "Rapid urbanisation has placed severe strain on ageing drainage infrastructure.",
    "More and more city-moving people are making old pipes very full.",
    "The fact of people going to live inside cities overloads pipes a lot.",
    "用名词短语 Rapid urbanisation 浓缩从句，搭配 place severe strain on ageing infrastructure，信息密度高且语体正式。");

  addW(1, '名词化改写',
    "Spoken draft: The table compares how satisfied passengers were with four ferry operators.",
    "将间接疑问句压缩为简洁学术名词短语，哪句最佳？",
    "The table compares passenger satisfaction across four ferry operators.",
    "The table compares passengers' being satisfied of four ferry operators.",
    "The table makes a comparison about how much satisfaction had passengers.",
    "how satisfied passengers were 直接名词化为 passenger satisfaction，简洁地道。");

  addW(1, '名词化改写',
    "Spoken draft: After the college got rid of upfront laboratory fees, more mature students signed up.",
    "哪一句在不改变因果和时间顺序的前提下完成了正式名词化？",
    "The abolition of upfront laboratory fees widened enrolment among mature students.",
    "Abolishing mature students' enrolment reduced upfront laboratory fees.",
    "Upfront laboratory fees were increased by the enrolment of mature students.",
    "The abolition of...（废除……）准确概括动作并作主语，widened enrolment 完整保留“扩大成年学生报读”的结果。");

  addW(1, '立场表达',
    "Prompt: Private cars should be banned from all city centres. To what extent do you agree or disagree?",
    "引言段哪句中心论点（Thesis）最清晰地回应了 To what extent？",
    "While private commuter cars should be excluded from historic cores, essential delivery vans and disabled-access vehicles must retain entry.",
    "In this essay I will discuss both sides of banning cars from city centres before reaching a conclusion.",
    "Cars have been a popular mode of urban transport for more than a hundred years.",
    "高分立场句直接界定赞同边界（限制私家通勤车）与保留例外（货运及无障碍车辆），避免空洞套话“本文将讨论……”。");

  addW(1, '立场表达',
    "Prompt: Some schools are replacing the long summer holiday with shorter breaks spread across the year. Do the advantages outweigh the disadvantages?",
    "哪一句明确作出了利弊轻重（outweigh）的比较判断？",
    "Shorter, more evenly spaced breaks curb summer learning loss to an extent that outweighs the cost of adjusting school maintenance schedules.",
    "Shorter holidays have several advantages for teachers, and long summer holidays also have some drawbacks.",
    "Every school system organises its academic calendar in a slightly different way.",
    "outweigh 题型必须把核心收益（减少暑期学业遗忘）与核心代价（维护排期调整成本）放在天平上明确判定孰轻孰重。");

  addW(1, '立场表达',
    "Prompt: Fewer young people choose careers in agriculture today. Why is this happening? Is it a positive or negative development?",
    "哪一句导言同时回应了题目的两个设问？",
    "Mechanisation and volatile farm incomes explain why youth leave farming, a shift that threatens food security unless skilled successors are trained.",
    "Young people move to cities for many reasons, including entertainment, universities and modern offices.",
    "Agriculture remains an ancient and important industry in almost every region of the world.",
    "双问题型必须双线作答：前半句点出原因（机械化与收入波动），后半句给出定性评价（若无技术接班人则危及粮食安全）。");

  addW(1, '因果逻辑',
    "A line graph shows bookshop numbers in a city falling from 48 in 2012 to 29 in 2022. No data on online retail are shown.",
    "在 Task 1 报告中，哪句恪守了图表证据边界？",
    "The number of bookshops in the city fell by nearly 40% over the decade, from 48 to 29.",
    "Nearly twenty bookshops closed because residents switched to cheaper online booksellers.",
    "Rising commercial rents forced 19 independent bookshops out of business by 2022.",
    "Task 1 严禁脱离图表臆造外部原因（网购或房租）；报告减幅（减少 19 家，约 39.6%，nearly 40%）既准确又客观。");

  addW(1, '因果逻辑',
    "Claim: Public grants for home loft insulation can reduce pressure on winter hospital wards.\nWriter's goal: Supply the missing causal step.",
    "哪一句补全了“阁楼保温补贴 → 缓解冬季病房压力”的中间机制？",
    "Better-insulated homes stay warmer and drier, cutting winter respiratory flare-ups among elderly residents.",
    "Loft insulation is usually manufactured from recycled glass fibre or mineral wool.",
    "Hospitals employ nurses, doctors and administrative staff throughout the winter months.",
    "有效论证需把政策手段与最终结果用具体机制扣合：保温改善室内温湿度 → 减少老年人冬季呼吸道急性发作 → 减少住院。");

  addW(1, '因果逻辑',
    "Prolonged autumn drought ___ a 30% reduction in hydroelectric output across the basin.",
    "前因后果顺序明确时，应选哪项动词搭配？",
    "resulted in",
    "resulted from",
    "stemmed from",
    "主语 drought 是原因，宾语 reduction 是结果，故用原因 resulted in 结果（resulted from 和 stemmed from 均需结果作主语）。");

  addW(1, '因果逻辑',
    "Evidence: Removing fares on a summer tourist ferry boosted island café sales by 25%.",
    "若在 Task 2 中引用该例，哪一推论最为审慎合理？",
    "Fare-free ferries can stimulate visitor spending on leisure islands, though commuter routes may not respond in the same way.",
    "Eliminating public transport fares everywhere guarantees a 25% surge in retail profits.",
    "Cafés on the mainland cannot survive unless ferry fares are abolished immediately.",
    "单一暑期观光航线的成功受旅游消费弹性影响，加限定条件并区分通勤线路，可避免以偏概全的滑坡谬误。");

  // --- Level 2 (50 items: w4x51 .. w4x100) ---
  addW(2, '图表概述',
    "Municipal waste volume and treatment\n2010: Total 500,000 tonnes (Landfill 80%, Recycled 20%)\n2020: Total 400,000 tonnes (Landfill 45%, Recycled 55%)",
    "哪句概述同时抓住了“总量变化”与“处理结构反转”？",
    "Overall waste volume declined by a fifth, while recycling overtook landfill as the primary method of disposal.",
    "Both total waste volume and the tonnage recycled declined steadily between 2010 and 2020.",
    "Landfill tonnage remained higher than recycled tonnage in 2020 despite a drop in total waste.",
    "总量由 50 万吨降至 40 万吨（减五分之一），同时回收占比由 20%（10 万吨）升至 55%（22 万吨），在占比与绝对吨数上均反超填埋。");

  addW(2, '图表概述',
    "Research spending as % of GDP\nCountry   2010   2020\nAlpha     1.8%   2.9%\nBeta      1.4%   2.5%\nGamma     2.6%   2.4%\nDelta     3.1%   3.1%",
    "哪一概述兼顾了领跑者与追赶组的态势？",
    "Delta retained the highest ratio at 3.1%, while sharp rises in Alpha and Beta narrowed its lead and pushed both ahead of Gamma.",
    "Research spending as a share of GDP increased in every country shown, led throughout by Gamma.",
    "Alpha and Beta spent more money in absolute dollar terms than Delta by 2020.",
    "Delta 保持 3.1% 居首，Alpha 与 Beta 各升 1.1 个百分点反超微跌的 Gamma（2.6%→2.4%）；占比无法推算各国 GDP 绝对金额。");

  addW(2, '图表概述',
    "Adults using mobile banking in 2023, by age group\n18–29: 91% · 30–49: 88% · 50–64: 72% · 65+: 44%",
    "哪一句避免了把“同年年龄段横截面差异”误写成“个体随时间推移的变化”？",
    "In 2023, mobile banking adoption was highest among adults under 50 and markedly lower among those aged 65 and over.",
    "As respondents aged over the decades, half of them abandoned mobile banking after turning 65.",
    "Mobile banking usage plunged from 91% to 44% over the course of 2023.",
    "单年按年龄分组的数据比较的是不同年龄群体的当下普及率，并非追踪同一批人变老后放弃使用，也不是年内随月份暴跌。");

  addW(2, '图表概述',
    "Process diagram: Roof rainwater → leaf mesh filter → underground storage tank → Branch A: garden tap (untreated) / Branch B: UV steriliser → indoor toilet cisterns.",
    "哪句流程图概述准确提炼了“前期共用、后期按用途分流处理”的结构？",
    "Rainwater undergoes initial filtration and underground storage as a single stream before splitting into untreated garden supply and UV-treated water for indoor toilets.",
    "All harvested rainwater passes through a UV steriliser prior to entering the underground storage tank.",
    "Separate roofs collect water for garden taps and indoor toilets so the two streams never mix.",
    "水在滤网和地下蓄水池阶段是合流的，出池后才按户外浇灌（不杀菌）与室内冲厕（经紫外杀菌）分流。");

  addW(2, '数据归属',
    "Of 500 surveyed commuters, 40% cycled at least once a month. Among those cyclists, 25% continued riding through winter.",
    "若换算为占全体 500 名受访者的比例或人数，哪句正确？",
    "Winter cyclists numbered 50, representing 10% of the entire commuter sample.",
    "A quarter of all 500 surveyed commuters cycled throughout the winter months.",
    "Two hundred commuters rode through winter, accounting for 40% of the full sample.",
    "嵌套分母需连乘：500 × 40% = 200 名骑行者，其中 25% 冬季骑行，即 200 × 25% = 50 人，占总样本 50 ÷ 500 = 10%。");

  addW(2, '数据归属',
    "District A: 40,000 households, 30% renting privately.\nDistrict B: 15,000 households, 60% renting privately.",
    "同时考察比例与户数，哪句完全准确？",
    "Private renting accounted for twice as high a share in District B, yet District A had 3,000 more privately rented homes.",
    "District B had twice as many privately rented households as District A.",
    "Both the share and the number of privately rented homes were higher in District B.",
    "A 区租房户数为 40,000 × 30% = 12,000 户；B 区为 15,000 × 60% = 9,000 户。B 区占比是 A 区两倍，但绝对户数比 A 区少 3,000 户。");

  addW(2, '数据归属',
    "Outpatient clinic attendance stood at 4.2 visits per 1,000 residents in a borough of 50,000 people.",
    "据此推算该区门诊总人次，哪句正确？",
    "The borough recorded 210 outpatient visits in total.",
    "Exactly 4,200 residents attended the outpatient clinic.",
    "Outpatient visits averaged 4.2 per resident across the borough.",
    "每千人 4.2 人次，50,000 人包含 50 个千人单位，4.2 × 50 = 210 人次（且人次 visits 不等同于不重复的居民人数）。");

  addW(2, '数据归属',
    "Grants to arts, sport and heritage went from £2m, £5m and £3m in 2015 to £4m, £6m and £3m in 2020 respectively.",
    "哪项准确匹配了三个领域的变动？",
    "Arts funding doubled to £4 million, sport gained £1 million, and heritage funding remained unchanged at £3 million.",
    "Sport funding doubled from £3 million to £6 million, while heritage rose by £1 million.",
    "All three categories recorded equal percentage increases between 2015 and 2020.",
    "依次核对：Arts £2m→£4m（翻倍），Sport £5m→£6m（增 £1m，+20%），Heritage £3m→£3m（持平）。");

  addW(2, '变化幅度',
    "Office vacancy rates in the central district fell from 16% in 2020 to 12% in 2023.",
    "哪一句把百分点降幅和相对百分比降幅都写对了？",
    "The vacancy rate dropped by four percentage points, a relative reduction of 25%.",
    "The vacancy rate dropped by 25 percentage points, or 4% in relative terms.",
    "The vacancy rate fell by 4%, leaving three quarters of all offices empty.",
    "16% 降至 12%，绝对差值为 4 个百分点（percentage points）；相对原值的降幅为 4 ÷ 16 = 25%。");

  addW(2, '变化幅度',
    "Monthly freight tonnage (thousands): Jan 40 · Mar 65 · Jul 52 · Oct 38 · Dec 49",
    "哪句精确描述了年内从最高峰到最低谷的落差？",
    "From its March peak of 65,000 tonnes, monthly freight dropped by 27,000 tonnes to an October low of 38,000.",
    "Monthly freight fell uninterruptedly from January to October, losing 27,000 tonnes overall.",
    "After peaking at 65,000 tonnes in March, freight fell to 27,000 tonnes in October.",
    "三月峰值 65,000 吨，十月谷值 38,000 吨，峰谷落差为 65,000 − 38,000 = 27,000 吨（用 dropped by 27,000 to 38,000）。");

  addW(2, '变化幅度',
    "Annual wool export value: 2018 £12m · 2020 £21m · 2022 £13m",
    "哪一句既交代了中期冲高，又准确报告了首尾净变化？",
    "Despite surging to £21 million in 2020, export value ended the period just £1 million above its 2018 level.",
    "Export value grew steadily across the four years, adding £9 million by 2022.",
    "After peaking in 2020, exports fell by £13 million over the final two years.",
    "2020 年冲高至 2,100 万英镑后回落了 800 万（非 1,300 万），2022 年终值 1,300 万仅比 2018 年起点高出 100 万英镑。");

  addW(2, '变化幅度',
    "New woodland planted each year: Year 1: +800 ha · Year 2: +500 ha · Year 3: +200 ha (no trees felled).",
    "已知无砍伐，哪句准确区分了“每年新增面积放缓”与“林地总面积持续增加”？",
    "Total woodland area expanded by 1,500 hectares over the three years, although the annual pace of planting slowed markedly.",
    "Total woodland area shrank from 800 hectares in Year 1 to 200 hectares in Year 3.",
    "Woodland planting remained constant at 500 hectares per year throughout the project.",
    "每年新增值均为正数（800 + 500 + 200 = 累计扩增 1,500 公顷），下降的只是每年新种速度（annual pace），绝非林地总面积萎缩。");

  addW(2, '倍数与比例',
    "East Harbour handled 90,000 containers in 2022, whereas West Harbour handled 60,000.",
    "哪一句使用地道倍数结构准确表达了 1.5 倍关系？",
    "East Harbour handled half as many containers again as West Harbour.",
    "East Harbour handled one and a half times more containers than West Harbour, or 150,000.",
    "West Harbour handled half the containers of East Harbour.",
    "half as many (...) again as B 表示“比 B 多一半，即 B 的 1.5 倍”（60,000 × 1.5 = 90,000）。若说 West 是 East 的一半则为 45,000，不符。");

  addW(2, '倍数与比例',
    "In a poll of 500 market stallholders, 312 favoured extending Saturday trading hours.",
    "选择方向与精度皆匹配的分数近似表达。",
    "Just over three fifths of the stallholders polled supported longer Saturday hours.",
    "Slightly under three fifths of the stallholders polled supported longer Saturday hours.",
    "Nearly three quarters of the stallholders polled supported longer Saturday hours.",
    "500 的五分之三（60%）是 300 人；312 人为 62.4%，用 just over three fifths（略超五分之三）最精准。");

  addW(2, '倍数与比例',
    "Grid battery capacity rose from 15 MW in 2019 to 60 MW in 2023.",
    "哪一句的倍数与净增量完全自洽？",
    "Battery capacity increased fourfold, adding 45 MW over the four-year span.",
    "Battery capacity quadrupled, rising by 60 MW between 2019 and 2023.",
    "Battery capacity increased by 400% to reach 60 MW in 2023.",
    "15 MW 增至 60 MW 是原来的 4 倍（increased fourfold / quadrupled），净增量为 60 − 15 = 45 MW（相对增幅为 +300%，非 +400%）。");

  addW(2, '倍数与比例',
    "Among 250 new trainees, the ratio of technical apprentices to administrative interns was 3 to 2.",
    "据此换算技术学徒的占比与人数，哪句正确？",
    "Technical apprentices made up three fifths of the intake, numbering 150.",
    "Technical apprentices accounted for two thirds of the intake, or 150 trainees.",
    "There were three times as many technical apprentices as administrative interns.",
    "比例 3 : 2 意味着总份数为 5 份，技术学徒占 3/5（60%），即 250 × 3/5 = 150 人（两类之比是 1.5 倍而非 3 倍）。");

  addW(2, '预测表达',
    "Chart published in 2025: Heat-pump share rose from 18% (2015) to 29% (2025), and is projected to reach 52% in 2040.",
    "哪句运用分词结构在一句话内自然衔接历史实绩与远期预测？",
    "Having climbed from 18% to 29% between 2015 and 2025, the share of heat pumps is projected to reach 52% by 2040.",
    "Climbing from 18% to 52% between 2015 and 2040, heat pumps already supply over half of all homes.",
    "Heat pumps are forecast to have risen from 18% in 2015 to 29% in 2025.",
    "Having climbed... 完成分词交代截至 2025 已完成的增长，主句用 is projected to reach 转向 2040 预测，过去与未来界限分明。");

  addW(2, '预测表达',
    "2024 actual shares: Gas 39%, Solar 28%.\n2035 projected shares: Gas 30%, Solar 43%.",
    "哪一句准确预测了两者排名的反转？",
    "Solar power is set to overtake gas as the larger contributor before 2035.",
    "Solar power overtook gas in 2024 and will widen its lead to 43% by 2035.",
    "Gas generation is forecast to remain ahead of solar power through 2035.",
    "2024 年太阳能仍低于燃气（28% 对 39%），2035 预测值反超（43% 对 30%），is set to overtake 精确传达“预计将实现反超”。");

  addW(2, '预测表达',
    "2040 electricity demand scenarios: Low-growth forecast = 80 GWh; High-growth forecast = 95 GWh.",
    "报告多情景预测表时，哪句表述最严谨？",
    "Under the high-growth scenario, 2040 demand is forecast to reach 95 GWh, 15 GWh above the low-growth projection.",
    "Electricity demand will fluctuate between 80 GWh and 95 GWh every year until 2040.",
    "Demand rose from 80 GWh in the low-growth period to 95 GWh in the high-growth period.",
    "两种预测情景（scenarios）是同一未来年份（2040）在不同假设下的平行估计差值，并非逐年上下波动或前后两个历史时期。");

  addW(2, '地图方位',
    "2005 plan: Station Approach ends as a cul-de-sac beside the library.\n2025 plan: Station Approach continues eastwards past the library to meet Harbour Road.",
    "哪句准确描述了道路连通性的改变？",
    "Formerly a cul-de-sac terminating at the library, Station Approach has been extended eastwards to join Harbour Road.",
    "Harbour Road has been closed off to turn Station Approach into a quiet cul-de-sac.",
    "The library was demolished so that Harbour Road could be moved westwards.",
    "Formerly a cul-de-sac 同位语浓缩昔日断头路形态，extended eastwards to join 清楚交代向东打通并接入海港路。");

  addW(2, '地图方位',
    "1995 map: Small first-aid post in the north-west corner; Town Hall in the centre.\nCurrent map: Empty lawn in the north-west corner; larger health clinic immediately south of Town Hall.",
    "哪句准确概括了医疗设施的位置与规模变化？",
    "The first-aid post in the north-west corner was replaced by lawn, and medical provision moved to a larger clinic just south of the Town Hall.",
    "The Town Hall was relocated to the north-west corner to make room for an expanded health clinic.",
    "Two separate clinics now operate simultaneously in the north-west corner and south of the Town Hall.",
    "西北角原急救站变为草坪，而市政厅正南侧新建了更大的诊所，说明医疗设施向南迁移并扩容。");

  addW(2, '地图方位',
    "A circular lake occupies the centre of the park, with a boathouse on its west bank and an orchard on its east bank. A new footpath runs all the way round the shoreline.",
    "哪句空间描写既紧凑又准确？",
    "A new perimeter footpath encircles the central lake, connecting the western boathouse with the orchard opposite.",
    "A straight footbridge now bisects the central lake between the boathouse and the orchard.",
    "The orchard on the west bank is separated from the eastern boathouse by a perimeter fence.",
    "encircles（环绕）对应 runs all the way round the shoreline，connecting... opposite 准确连接西岸船屋与对岸（东岸）果园。");

  addW(2, '流程被动',
    "Harvested kelp is rinsed in freshwater vats prior to ___ into narrow strips for drying.",
    "介词短语 prior to 后表示“被切碎”，应填哪项？",
    "being shredded",
    "be shredded",
    "shredding them",
    "prior to 中的 to 是介词，后接动名词；主语 kelp 承受切碎动作，须用动名词被动式 being shredded。");

  addW(2, '流程被动',
    "Mechanical pressing separates the crushed olives into two outputs: crude oil (piped to settling tanks) and solid pomace (dried for fuel pellets).",
    "哪一句用定语从句优雅地整合了双产物分流工序？",
    "Pressing separates the paste into crude oil, which is piped to settling tanks, and solid pomace, which is dried for fuel pellets.",
    "Crude oil is dried for fuel pellets after pressing pipes the solid pomace into settling tanks.",
    "Once settled in tanks, crude oil is pressed again to extract solid pomace for fuel.",
    "两个并列的非限制性定语从句 which is piped... 与 which is dried... 各司其职，清晰交代两种产物的后续被动工序，毫不串位。");

  addW(2, '流程被动',
    "Once the molten bronze ___ into the sand moulds, cold water circulates through outer jackets to speed up cooling.",
    "选择能体现“浇注动作先完成、且铜液承受浇注”的从句谓语。",
    "has been poured",
    "has poured",
    "will pour",
    "once 引导的工序时间从句中，现在完成时被动语态 has been poured 既标明铜液被注入模具，又突出浇注完成后才启动水冷。");

  addW(2, '比较对象',
    "Draft: The literacy rate among rural women in Province X was lower than women in Province Y.",
    "如何修正比较对象不对称的问题？",
    "The literacy rate among rural women in Province X was lower than that among rural women in Province Y.",
    "The literacy rate among rural women in Province X was lower than those in Province Y.",
    "Rural women's literacy rate in Province X was lower than Province Y.",
    "主语核心词是单数名词 rate，需用单数指示代词 that 指代 the literacy rate，避免拿“识字率”与“女性”或“省份”直接比较。");

  addW(2, '比较对象',
    "Rail freight accounted for 28% of inland tonnage, compared with ___.",
    "哪项补全与前半句的数据口径严格平行？",
    "64% for road haulage",
    "road lorries carried 64%",
    "64% of road lorries",
    "28% 的分母是内陆货运总吨数（inland tonnage）；64% for road haulage 保持同一分母，而 64% of road lorries 会把分母错改成卡车数量。");

  addW(2, '比较对象',
    "Operating costs per passenger on the night ferry were ___ higher than on daytime crossings.",
    "选出可规范修饰比较级 higher 的程度副词。",
    "substantially",
    "very",
    "quite most",
    "英语比较级可用 substantially / considerably / far / slightly 修饰；very 不能直接修饰比较级 higher。");

  addW(2, '主谓一致',
    "The proportion of suburban households that own two or more vehicles ___ slipped from 26% to 21%.",
    "主句谓语助动词应与哪个词保持单复数一致？",
    "has",
    "have",
    "are",
    "that own... 定语从句修饰复数 households，故 own 用复数；但主句真正主语是单数 The proportion，因此主句助动词必须用单数 has。");

  addW(2, '主谓一致',
    "Nearly a third of the museum's floor space ___ reserved for temporary loans, while three quarters of its permanent exhibits ___ stored offsite.",
    "分数或比例短语作主语时，谓语单复数如何确定？",
    "is / are",
    "are / is",
    "is / is",
    "分数 + of + 名词作主语时，谓语取决于 of 后的名词：floor space 不可数配单数 is；exhibits 为可数复数配 are。");

  addW(2, '主谓一致',
    "What deters many mid-career technicians from entering full-time retraining ___ the sudden loss of regular monthly income.",
    "主语从句由 What 引导且表语为单数名词短语时，系动词选哪项？",
    "is",
    "are",
    "were being",
    "What deters... 整句作单数抽象主语，表语中心词也是单数 the sudden loss，客观普遍陈述用单数系动词 is。");

  addW(2, '分词结构',
    "Regional coal output contracted sharply, with three older collieries ___ between 2017 and 2019.",
    "在 with + 宾语 + 非谓语的伴随结构中，哪项语法规范？",
    "closing",
    "were closed",
    "closed down were",
    "with 是介词，其复合结构（with + 名词 + 分词）中绝不能出现谓语动词 were closed；collieries closing 用现在分词补充说明减产伴随的关井细节。");

  addW(2, '分词结构',
    "Built originally in 1890 to store imported grain, ___.",
    "选择能与句首过去分词短语共享同一逻辑主语的主句。",
    "the dockside warehouse now houses a public maritime archive",
    "curators have converted the dockside warehouse into a public archive",
    "local residents now visit a maritime archive inside the warehouse",
    "句首 Built... 的受事主语必须是那座建于 1890 年的建筑（the dockside warehouse），不能是馆长（curators）或当地居民。");

  addW(2, '分词结构',
    "Heavy winter siltation narrowed the estuary channel, ___ longer waiting times for deep-draught cargo vessels.",
    "用分词短语引出前句造成的直接后果，应选哪项？",
    "resulting in",
    "resulted in",
    "resulting from",
    "逗号后无连词，需用现在分词 resulting in 引出河道变窄导致的结果。resulting from 意为“由……造成”，因果方向颠倒。");

  addW(2, '让步衔接',
    "Paragraph plan: Acknowledge that congestion charges raise delivery costs for small florists, then argue that faster journey times save drivers paid hours.",
    "哪一组衔接词最自然地实现“先让步承认、再转折立论”？",
    "Admittedly, congestion charges add an upfront fee; nevertheless, clearer roads cut the hours drivers spend stuck in traffic.",
    "For example, congestion charges add an upfront fee; therefore, clearer roads also increase traffic delays.",
    "In addition, congestion charges add an upfront fee; similarly, drivers spend fewer hours in traffic.",
    "Admittedly（诚然）标志退一步承认反方顾虑，分号后用 nevertheless（然而）有力折回己方关于省时降本的核心论据。");

  addW(2, '让步衔接',
    "___ digital textbooks lower printing expenses, prolonged screen reading can cause eye strain during evening study.",
    "空格后是完整的主谓宾分句，哪项可引导该让步从句？",
    "While",
    "Despite",
    "Regardless of",
    "While 引导让步从句接完整主谓结构；Despite 与 Regardless of 都是介词（短语），后面不能直接跟句子。");

  addW(2, '让步衔接',
    "Context: The council has no plans to cut rural taxi fares.\nSentence: ___ taxi fares were halved tomorrow, unlit single-track lanes would still deter many older passengers at night.",
    "要表达与现实相反的假设性让步，应选哪项？",
    "Even if",
    "Even though",
    "Because",
    "后文 were halved 与 would still deter 是虚拟语气；Even if（即便假定……）引出假设性让步，而 Even though 只用于承认真实既成事实。");

  addW(2, '指代清晰',
    "Ambiguous draft: When municipal hospitals rely heavily on agency nurses, they often face higher hourly wage bills.\nIntended meaning: The hospitals pay higher bills.",
    "哪一改写彻底消除了代词 they 的指代歧义？",
    "When relying heavily on agency nurses, municipal hospitals often face higher hourly wage bills.",
    "Agency nurses often rely on municipal hospitals when they face higher hourly wage bills.",
    "Reliance between hospitals and agency nurses often causes them to face higher bills.",
    "将从句压缩为分词短语 When relying... 并把 municipal hospitals 置于主句主语位置，从语法上锁定“承担高账单”的唯一主体是医院。");

  addW(2, '指代清晰',
    "Exporters are encouraged to audit tier-two supplier emissions, yet smaller firms rarely have the technical staff needed to ___.",
    "为避免重复整个动词短语 audit tier-two supplier emissions，哪项代词结构最规范？",
    "do so",
    "do them",
    "make it",
    "do so 在正式书面语中专门回指前文完整的动作短语；do them 会误指“做排放物”，make it 语义不搭。");

  addW(2, '指代清晰',
    "Parking levies and low-emission zones can curb commuter traffic, though ___ often provoke opposition if bus frequency remains poor.",
    "用 such 回指前文两项政策措施时，哪项冠词与数完全正确？",
    "such measures",
    "such a measures",
    "these kind of measure",
    "回指两项措施需用复数名词 measures，such 直接修饰复数名词（such measures），绝不能加不定冠词 a。");

  addW(2, '名词化改写',
    "Over-nominalised draft: The occurrence of a deterioration in ferry punctuality led to the expression of dissatisfaction by islanders.",
    "哪一改写既消除了臃肿的“僵尸名词堆砌”，又保持地道学术语体？",
    "Deteriorating ferry punctuality prompted widespread complaints from islanders.",
    "Ferry punctuality got bad, and islanders said they were not happy at all.",
    "An expression of ferry deterioration occurred alongside islander dissatisfaction.",
    "好学术英语并非把每个动词都塞进 the occurrence of / the expression of；保留核心名词短语 Deteriorating ferry punctuality 配精准及物动词 prompted 最有力。");

  addW(2, '名词化改写',
    "Clause version: Because experienced signal engineers retired faster than trainees qualified, maintenance backlogs grew.",
    "改写为 stemmed from + 名词化宾语，哪句准确保留原意？",
    "Growing maintenance backlogs stemmed from an imbalance between engineer retirements and trainee completions.",
    "Growing maintenance backlogs stemmed from trainees retiring faster than experienced engineers.",
    "An imbalance in engineer retirements resulted from growing maintenance backlogs.",
    "stemmed from 引出根源，an imbalance between engineer retirements and trainee completions 凝练概括“退休快于出师”的供需缺口。");

  addW(2, '名词化改写',
    "Original: If safety logs are published late, the public may lose some trust in the regulator.",
    "名词化改写时，哪句没有夸大原句的语气强度？",
    "Delayed publication of safety logs risks a gradual erosion of public trust in the regulator.",
    "Late safety logs guarantee the total collapse of public trust in the regulator.",
    "The total absence of safety logs has destroyed all public trust in the regulator.",
    "risks a gradual erosion 精准保留了原句 may lose some trust 的或然性与程度；total collapse 和 guarantee 则严重夸大。");

  addW(2, '立场表达',
    "Prompt: Some believe old industrial buildings in cities should be preserved, while others think they should be knocked down for modern housing. Discuss both views and give your opinion.",
    "哪句中心论点给出了清晰的分类取舍标准，而非含糊折中？",
    "Structures of distinct architectural merit warrant adaptive reuse, whereas dilapidated warehouses of little heritage value should give way to denser housing.",
    "Both preserving old buildings and building modern flats have many strong arguments on each side.",
    "Old industrial buildings remind citizens of the past, so housing should only be built in the countryside.",
    "高分双边讨论通过确立评判准则（是否有真正建筑遗产价值 vs 破败无特色厂房）将两种诉求合理划界，立场鲜明可操作。");

  addW(2, '立场表达',
    "Essay body summary: Paragraph 2 shows road tolls fail without frequent buses; Paragraph 3 shows tolls cut traffic sharply once tram lines open.",
    "哪句结尾段能与主体段论证严密呼应、不自相矛盾？",
    "In short, congestion charging is an effective tool, provided that investment in reliable public transport precedes its introduction.",
    "In conclusion, congestion charging never works in any city and ought to be abandoned permanently.",
    "To sum up, road tolls should be imposed immediately in every town so that bus ticket revenue can fall.",
    "主体段论证的是“有公交前提则有效、无前提则失灵”，结尾用 provided that 锁定先后条件，全篇逻辑贯通。");

  addW(2, '立场表达',
    "Prompt: All primary schools should make learning a foreign language compulsory from age six. To what extent do you agree or disagree?",
    "哪一分论点真正紧扣题眼（小学六岁起强制必修）而非泛谈外语好处？",
    "Introducing mandatory language lessons at six capitalises on early phonetic flexibility before exam pressure mounts in secondary school.",
    "Adults who speak two languages often earn higher salaries when working for multinational banks.",
    "International tourists find it convenient to read airport signs written in several languages.",
    "审题须紧盯限定词 primary schools / compulsory / age six；六岁语音可塑性强且中学课业压力尚未显现，才直接论证“为何在小学低龄必修”。");

  addW(2, '因果逻辑',
    "Observation: Flat university towns with extensive cycle lanes record triple the cycling share of hilly industrial cities with few lanes.",
    "在评价“修自行车道能否提升骑行率”时，哪句指出了关键混杂变量（confounder）？",
    "Part of the higher cycling share may reflect flatter terrain and a large student population rather than cycle lanes alone.",
    "The figures prove that painting cycle lanes has zero influence on whether residents ride bicycles.",
    "Hilly industrial cities can flatten their streets simply by painting wider cycle lanes.",
    "地形平坦与大学生比例高本身就利于骑行；指出混杂变量能使归因更严谨，但也不能走向“车道毫无作用”的极端否定。");

  addW(2, '因果逻辑',
    "Proposal: Installing free Wi-Fi in a declining regional museum will double visitor numbers.",
    "哪句精准点出该方案混淆了“便利条件”与“核心吸引力”？",
    "Free Wi-Fi may enhance a visit, yet it rarely persuades residents to enter a museum whose exhibitions seldom change.",
    "Museums should ban mobile phones altogether so visitors cannot use wireless networks.",
    "Wireless routers consume electricity, which proves that museums should close on Mondays.",
    "无线网络只是到馆后的辅助便利，并非驱使人们专程逛博物馆的核心动因；区分配套服务与核心展陈才能击中论证漏洞。");

  addW(2, '因果逻辑',
    "Case: A nursery introduced a £5 fine for parents arriving more than ten minutes late. Late pick-ups actually increased the next month.",
    "哪一句合理阐释了“小额罚款反而加剧迟到”的行为机制？",
    "Some parents treated the modest fine as an affordable fee for extra childcare, weakening their earlier sense of social obligation to arrive on time.",
    "Raising the cost of arriving late always forces every parent to arrive thirty minutes early.",
    "Parents arrived later because £5 was more expensive than hiring a full-time private nanny.",
    "小额罚款把原本靠愧疚感约束的“守时义务”货币化为“花 5 英镑买延时托管”，揭示政策激励可能产生的反向后果。");

  addW(2, '因果逻辑',
    "Topic sentence: Full-time remote working can slow the professional development of newly recruited graduates.",
    "哪句展开句最直接支撑该段主题句的因果机制？",
    "Working from home removes spontaneous desk-side conversations in which senior colleagues spot misunderstandings and model how to handle difficult clients.",
    "Remote employees save an average of forty-five minutes a day by avoiding peak-hour commuter trains.",
    "Many city-centre sandwich shops reported lower lunchtime sales after offices adopted hybrid schedules.",
    "主题句聚焦“全职远程拖慢职场新人成长”，展开句必须解释“为什么远程阻碍新人学习技能”（缺少工位旁即时纠偏与示范），而非谈通勤省时或餐饮销量。");

  // --- Level 3 (50 items: w4x101 .. w4x150) ---
  addW(3, '图表概述',
    "Total inland freight: 2010 = 200m tonnes; 2022 = 350m tonnes.\nRail's share of inland freight: 2010 = 30%; 2022 = 24%.",
    "哪句高阶概述洞察了“相对份额下滑但绝对运量上升”的双重事实？",
    "Although rail's share of total inland freight slipped from 30% to 24%, the actual tonnage carried by rail rose substantially as overall haulage expanded.",
    "Rail freight declined in both market share and absolute tonnage carried between 2010 and 2022.",
    "Rail overtook road transport by 2022, increasing its volume by six percentage points.",
    "2010 年铁路运量为 200m × 30% = 60m 吨；2022 年为 350m × 24% = 84m 吨。总盘子大幅扩张使铁路绝对吨数增加 40%，尽管其占比下降 6 个百分点。");

  addW(3, '图表概述',
    "Regional wage index (National average = 100)\nYear   Capital   Northern provinces\n2000     130            85\n2010     135           110\n2020     160           115",
    "哪句概述准确捕捉了两段时期内地区差距“先收敛、后重扩”的轨迹？",
    "While indices rose in both areas, the wage gap between the capital and the north narrowed sharply by 2010 before widening back to its original 45-point margin in 2020.",
    "The wage gap between the capital and the northern provinces narrowed continuously throughout the twenty-year period.",
    "Wages in the northern provinces overtook those in the capital in 2010 before falling behind in 2020.",
    "两地指数差依次为 45 点（130−85）、25 点（135−110）、45 点（160−115）；分阶段概括收敛与再分化，远优于笼统说“持续上升”。");

  addW(3, '图表概述',
    "Chart A: Hospital beds per 1,000 residents fell from 4.8 (2008) to 3.2 (2022).\nChart B: Mean inpatient stay fell from 7.6 days to 3.9 days; annual admissions per 1,000 rose from 140 to 162.",
    "综合两幅图，哪句概述准确揭示了床位减少与收治人次增加为何能并存？",
    "Despite a one-third reduction in bed capacity per resident, hospitals treated more admissions per capita as average inpatient stays nearly halved.",
    "Cutting hospital beds by a third forced annual inpatient admissions per resident to fall at a similar rate.",
    "Longer hospital stays after 2008 required a sharp expansion in the number of beds per thousand residents.",
    "双图综合题的核心在于找出两图指标的联动关系：平均住院天数近乎减半（周转加快），解释了床位减少三分之一的同时年收治率为何反而上升。");

  addW(3, '图表概述',
    "1985 dockland plan: Heavy cargo cranes, fenced timber yards, freight rail spur, graving dry dock.\n2025 dockland plan: Waterfront flats and public promenade on former yards, freight spur converted into passenger tramway, dry dock retained as heritage boat basin.",
    "哪一概述精准提炼了港区的功能转型与工业遗存再利用？",
    "Closed freight yards have been redeveloped into an open residential waterfront served by a tramway on the old rail alignment, while the dry dock survives as a heritage basin.",
    "Every industrial structure from 1985, including the dry dock and rail corridor, was erased to build a gated industrial estate.",
    "Commercial cargo handling expanded across the waterfront after passenger trams replaced the dry dock.",
    "高分地图概述同时点明整体用地性质转换（封闭货运堆场变开放居住滨水区）与关键廊道/船坞的适应性保留改用。");

  addW(3, '数据归属',
    "Driving test pass rates\nCentre North: 100 candidates, 80% passed.\nCentre South: 400 candidates, 65% passed.",
    "合并两个考场全部考生后，总体通过率是多少？",
    "Across the two centres combined, 68% of the 500 candidates passed.",
    "The combined pass rate across both centres was 72.5%.",
    "Exactly 145 candidates passed when the two centres were combined.",
    "样本量悬殊时严禁简单平均两个百分比（72.5% 为典型错误）：通过总人数 = 100×80% + 400×65% = 80 + 260 = 340 人，340 ÷ 500 = 68%。");

  addW(3, '数据归属',
    "A stacked bar for 2023 renewable output shows: Hydro from 0 to 25 GWh; Wind stacked from 25 to 65 GWh; Solar stacked from 65 to 85 GWh.",
    "读取堆积柱状图（stacked bar）各分段数值，哪句正确？",
    "Wind generated 40 GWh in 2023, double the 20 GWh contributed by solar power.",
    "Solar was the largest renewable source at 85 GWh, ahead of wind at 65 GWh.",
    "Hydro, wind and solar together produced 175 GWh of electricity in 2023.",
    "堆积柱状图每层数值等于该层顶值减底值：水电 25 GWh，风电 65−25 = 40 GWh，太阳能 85−65 = 20 GWh，三项总计为柱顶 85 GWh。");

  addW(3, '数据归属',
    "Construction timber price index (Base year 2010 = 100)\n2015: 80 · 2020: 120",
    "若以 2015 年价格为基准计算 2015 至 2020 年的涨幅，哪句正确？",
    "Timber prices rose by 50% between 2015 and 2020, gaining 40 index points.",
    "Timber prices rose by 40% between 2015 and 2020, from 80% to 120%.",
    "Timber prices were 20% higher in 2020 than they had been in 2015.",
    "指数由 80 升至 120，绝对增幅为 40 个指数点（index points）；相对 2015 基数 80 的百分比涨幅为 (120 − 80) ÷ 80 = 50%（+20% 是相对 2010 基期 100 而言）。");

  addW(3, '数据归属',
    "In a survey of 400 residents, 70% visited the riverside park on weekends and 55% visited on weekdays. Respondents could select either, both or neither.",
    "仅凭上述数据，关于“工作日与周末都去公园”的居民人数哪项必然成立？",
    "At least a quarter of respondents—100 residents or more—visited on both weekdays and weekends.",
    "Exactly 25% of respondents visited the park on both weekdays and weekends.",
    "No more than 100 residents could have visited on both weekdays and weekends.",
    "由容斥原理，周末（70%）+ 工作日（55%）= 125%，超出总量 100% 的 25%（100 人）为最小重叠下限；若有居民从不去公园，重叠人数还会超过 100 人。");

  addW(3, '变化幅度',
    "A pottery workshop produced 200 vases a month in 2020. Output rose by 30% in 2021, then fell by 20% in 2022.",
    "合并这两年变动，2022 年月产量相对 2020 年净变化了多少？",
    "Monthly output in 2022 stood at 208 vases, a net increase of 4% on the 2020 level.",
    "Monthly output ended 10% higher in 2022, reaching 220 vases.",
    "The 20% fall cancelled out most of the rise, leaving output unchanged at 200 vases.",
    "2021 年产量 = 200 × 1.3 = 260 只；2022 年在此新基数上降 20%：260 × 0.8 = 208 只。相对原值 200 只净增 8 只，即 +4%，绝非 30% − 20% = 10%。");

  addW(3, '变化幅度',
    "Reservoir sediment depth increased by 60 cm between 1990 and 2010, and by a further 40 cm between 2010 and 2018.",
    "比较两个不等长时期的淤积总量与年均速度，哪句完全正确？",
    "Although the second period added less sediment overall, the average annual rate of accumulation rose from 3 cm to 5 cm per year.",
    "Siltation slowed considerably after 2010, falling from 60 cm per year to 40 cm per year.",
    "Sediment accumulated at a constant pace of 50 cm per decade across both intervals.",
    "前段跨 20 年淤积 60 cm（年均 3 cm）；后段仅 8 年就淤积 40 cm（年均 5 cm）。比较不等长时段时，必须区分区间累计量与年均速率。");

  addW(3, '变化幅度',
    "On 1 January an archive held 1,200 uncatalogued film reels. During the year archivists catalogued 450 reels while 180 newly donated reels arrived uncatalogued.",
    "哪句准确报告了全年未编目胶片存量的净变化与年末余额？",
    "The uncatalogued backlog shrank by a net 270 reels, standing at 930 by year-end.",
    "The archive reduced its uncatalogued backlog by 450 reels to end the year at 750.",
    "New donations pushed the uncatalogued total up by 180 reels to 1,380.",
    "期末存量 = 期初存量 − 流出（已编目 450）+ 流入（新捐未编目 180）= 1,200 − 270 = 930 盘，净削减 270 盘。");

  addW(3, '变化幅度',
    "District net migration shifted from −12,000 in 2016 (net outflow) to +9,000 in 2021 (net inflow).",
    "跨越零线由负转正时，两期净迁移指标相差多少？",
    "Net migration swung upwards by 21,000 over the five years, turning a net outflow of 12,000 into a net inflow of 9,000.",
    "Net migration changed by just 3,000 between 2016 and 2021.",
    "Net outflow narrowed by 9,000, leaving the district with a deficit of 3,000 residents in 2021.",
    "从 −12,000 到 +9,000 跨越零轴，总变动幅度为 9,000 − (−12,000) = 21,000；误将绝对值相减得 3,000 是正负号读图高频陷阱。");

  addW(3, '倍数与比例',
    "Mean waiting time was 40 minutes at Clinic A and 50 minutes at Clinic B.",
    "双向比较两家诊所候诊时长时，哪句基数换算完全精确？",
    "Waiting times were 20% shorter at Clinic A than at Clinic B, meaning patients at Clinic B waited 25% longer than those at Clinic A.",
    "Clinic A was 20% faster than Clinic B, and Clinic B was likewise 20% slower than Clinic A.",
    "Patients at Clinic B waited a fifth longer than those at Clinic A, who waited a quarter less.",
    "差值同为 10 分钟：A 比 B 短以 B（50）为分母，10÷50 = 20%；B 比 A 长以 A（40）为分母，10÷40 = 25%。比较基准互换时百分比并不对称。");

  addW(3, '倍数与比例',
    "City M: 600,000 residents, 30 public libraries.\nCity N: 150,000 residents, 15 public libraries.",
    "哪句准确对比了两城图书馆的总量与人均供给率？",
    "City M operated twice as many libraries overall as City N, yet provided only half as many libraries per resident.",
    "City M had twice as many libraries as City N both in total and on a per-capita basis.",
    "City N had four times as many libraries per resident as City M.",
    "总量 M : N = 30 : 15 = 2 : 1；按每十万人计，M 有 30 ÷ 6 = 5 座，N 有 15 ÷ 1.5 = 10 座，因此 M 的人均配置率仅为 N 的一半。");

  addW(3, '倍数与比例',
    "Upgraded barges carried 50% more grain per trip (rising from 100 to 150 tonnes) while burning 20% more fuel per trip (from 50 to 60 litres).",
    "据此推算“每运输一吨谷物的单位油耗”，哪句正确？",
    "Fuel consumption per tonne carried fell by 20%, dropping from 0.5 litres to 0.4 litres per tonne.",
    "Fuel consumption per tonne rose by 20% because each trip burned 10 extra litres.",
    "Higher cargo capacity reduced fuel burned per tonne by 30%.",
    "升级前单位油耗 = 50 L ÷ 100 t = 0.5 L/t；升级后 = 60 L ÷ 150 t = 0.4 L/t。(0.5 − 0.4) ÷ 0.5 = 下降 20%（也可由 1.2 ÷ 1.5 = 0.8 直接得出）。");

  addW(3, '倍数与比例',
    "Of a £120m rail upgrade budget, one third went to signalling, and three quarters of the remaining sum went to rolling stock. The rest funded station roofs.",
    "列车车辆（rolling stock）与车站顶棚各占总预算的多少？",
    "Rolling stock absorbed half the total budget (£60m), leaving one sixth (£20m) for station roofs.",
    "Rolling stock took three quarters of the entire budget (£90m), leaving £10m for station roofs.",
    "Signalling and rolling stock together left a quarter of the total budget (£30m) for station roofs.",
    "信号占 1/3（£40m），剩余 2/3（£80m）；车辆占剩余部分的 3/4，即 (2/3)×(3/4) = 1/2（£60m）；留给站顶的余额为 £120m − £40m − £60m = £20m（1/6）。");

  addW(3, '预测表达',
    "A 2014 transport plan forecast 90,000 daily tram boardings for 2022. Recorded boardings in 2022 averaged 74,000.",
    "回溯比较“昔日对 2022 的预测”与“2022 实际结果”时，哪句时态与措辞最准确？",
    "Actual daily boardings in 2022 averaged 74,000, falling 16,000 short of the figure projected in 2014.",
    "Daily boardings are projected to fall by 16,000 between 2014 and 2022.",
    "In 2022 daily tram ridership will reach 74,000, exceeding the 2014 forecast.",
    "2014 与 2022 均已过去：用一般过去时报告 2022 实绩 74,000，搭配 falling 16,000 short of the figure projected in 2014 精准表达“未达当年预测值”。");

  addW(3, '预测表达',
    "By the time the third desalination module comes online in 2038, potable water output is projected to ___ relative to 2023 levels.",
    "为凸显“截至未来某节点前已累积完成三倍增长”，应填哪项？",
    "have trebled",
    "trebled",
    "be trebled yesterday",
    "By the time + 一般现在时（指代将来节点 2038）作时间基准时，is projected to have trebled 用不定式完成式精确表达截至该未来时点已达成的累积增幅。");

  addW(3, '预测表达',
    "2045 population projection: Central estimate 4.2 million (90% confidence band: 3.6 million to 4.9 million).",
    "哪一句准确解读了预测区间（confidence band）的统计含义？",
    "Planners project a 2045 population of around 4.2 million, within a plausible uncertainty range spanning 3.6 to 4.9 million.",
    "The population will rise to 4.9 million in early 2045 before plunging to 3.6 million by December.",
    "Exactly 90% of residents will move between 3.6 million and 4.9 million homes by 2045.",
    "预测置信区间反映远期估计的不确定上下限（3.6m–4.9m 围绕中心值 4.2m），绝非同一年内人口忽涨忽跌。");

  addW(3, '地图方位',
    "Two schematic harbour diagrams (1960 and present), drawn without scale bars, show the lighthouse due north of the slipway in 1960, and a new breakwater extending south-west from the headland today.",
    "在无比例尺示意图（no scale bar）中，哪句恪守了可读信息边界？",
    "The lighthouse remains aligned north of the slipway, while a new breakwater projects south-westwards from the headland.",
    "The new breakwater extends for precisely 450 metres south-west of the headland.",
    "The distance between the lighthouse and the slipway has shrunk by 80 metres since 1960.",
    "无比例尺的示意图只能支持方位朝向与拓扑相对关系（正北对齐、向西南延伸），任何具体米数都是无据臆测。");

  addW(3, '地图方位',
    "2005 street plan: Two-way traffic runs straight through Market Street.\n2025 street plan: Market Street is marked 'Pedestrians only'; a new curved road south of Market Street carries vehicles around the precinct.",
    "哪一句紧凑而完整地描述了步行化改造与车流改道？",
    "Market Street has been pedestrianised, with through-traffic diverted onto a new southern bypass skirting the precinct.",
    "Vehicles now park along Market Street while pedestrians are restricted to a curved southern bypass.",
    "Both Market Street and the new southern bypass have been closed to all wheeled traffic.",
    "pedestrianised 凝练概括改为步行街，with through-traffic diverted onto a new southern bypass 准确交代过境车辆南移绕行。");

  addW(3, '地图方位',
    "1990 quay layout: Three small timber sheds scattered along the western, central and eastern berths.\n2025 quay layout: Western and central berths cleared as open loading aprons; one large refrigerated depot at the eastern berth.",
    "哪一句运用高阶词汇概括了“分散小仓拆除整合为东端单一冷库”？",
    "Three dispersed quayside sheds have been consolidated into a single refrigerated depot at the eastern berth, freeing the remaining berths as open aprons.",
    "Three refrigerated depots were scattered westward from a single timber shed at the eastern berth.",
    "The eastern berth was demolished, leaving three small timber sheds on the western apron.",
    "dispersed（分散的）与 consolidated into a single...（整合为单一……）精准概括空间集约化改造，同时交代腾出的开阔作业坪。");

  addW(3, '流程被动',
    "Reverse-osmosis diagram: Pressurised seawater → membrane → fresh permeate (to tank) + high-pressure waste brine → rotary pressure exchanger (transfers pressure back to incoming seawater) → sea outfall.",
    "哪一句准确呈现了浓盐水排放前的能量回收闭环？",
    "High-pressure brine rejected by the membrane passes through a rotary exchanger to pressurise incoming seawater before being discharged.",
    "Fresh permeate is discharged back to the sea after waste brine enters the drinking-water storage tank.",
    "Incoming seawater is rejected by the outfall pipe before passing into the rotary exchanger.",
    "分词修饰语 rejected by the membrane 锁定浓盐水来源，to pressurise incoming seawater before being discharged 清晰串联余压回收与最终排放。");

  addW(3, '流程被动',
    "Draft: First the grain mash is fermented. Then it is distilled under vacuum. Then volatile esters are drawn off.",
    "如何消除机械重复的 Then it is，使工序衔接兼具名词化与被动语态之美？",
    "Following fermentation, the mash undergoes vacuum distillation, during which volatile esters are drawn off.",
    "Fermenting vacuum distillation draws off the mash during volatile esters.",
    "After volatile esters ferment, they undergo grain mash in a vacuum.",
    "用 Following fermentation 名词化承上，undergoes vacuum distillation 变换谓语结构，再以 during which 引导被动定语从句交代馏出物，句式富有层次。");

  addW(3, '流程被动',
    "Inspection rule: Shafts deviating from target diameter by up to 0.2 mm are re-ground once and re-checked; shafts deviating by more than 0.2 mm go straight to the scrap furnace.",
    "哪一句准确区分了两档误差阈值的分流处置？",
    "Shafts within 0.2 mm of tolerance undergo a single re-grinding pass, whereas those exceeding that margin are scrapped directly for remelting.",
    "Every defective shaft is re-ground repeatedly until its deviation exceeds 0.2 mm.",
    "Shafts deviating by less than 0.2 mm are melted down immediately without re-inspection.",
    "within 0.2 mm of tolerance 与 exceeding that margin 精确划分临界点，a single re-grinding pass 守住“仅返磨一次”的约束。");

  addW(3, '比较对象',
    "Draft: The share of household income absorbed by rent in coastal resorts exceeded inland market towns.",
    "哪一改写补全了严密的跨地点同指标比较结构？",
    "The share of household income absorbed by rent in coastal resorts exceeded that in inland market towns.",
    "The share of household income absorbed by rent in coastal resorts exceeded those of inland market towns.",
    "Coastal resorts exceeded inland market towns in their household incomes.",
    "主语中心词为单数 The share，必须用单数代词 that（= the share of household income absorbed by rent）衔接 in inland market towns。");

  addW(3, '比较对象',
    "Faulty draft: Although five-year firm survival in Sector A was lower than in Sector B, Sector A's rate of improvement over the decade was steeper than Sector B's survival rate.",
    "后半句误把“改善速度”与“存活率水平”相比，应如何修正？",
    "Although five-year survival remained lower in Sector A than in Sector B, the rate of improvement over the decade was steeper in Sector A.",
    "Although Sector A survived less than Sector B, Sector A improved steeper than Sector B.",
    "Sector A's rate of improvement overtook Sector B's five-year survival rate by 2020.",
    "前半句比存活率高低（survival），后半句比十年间的进步斜率（rate of improvement was steeper in Sector A than in Sector B），两个维度的指标不可交叉混比。");

  addW(3, '比较对象',
    "Sentence: Automated speech transcription is no more immune to severe room echo than human note-taking is.",
    "该比较结构准确传达的语义是什么？",
    "Neither automated transcription nor human note-taking is immune to severe room echo.",
    "Automated transcription handles severe room echo far better than human note-taking does.",
    "Human note-taking is completely unaffected by severe room echo, unlike automated software.",
    "A is no more + 形容词 + than B is 是高阶同级否定比较，意为“A 与 B 一样都不具备该性质”（两者面对强回声均易出错）。");

  addW(3, '主谓一致',
    "Among the most persistent obstacles confronting island health boards ___ the retention of specialist midwifery staff.",
    "介词短语置于句首引起全部倒装时，谓语动词选哪项？",
    "is",
    "are",
    "have been",
    "句首 Among... health boards 是介词短语表方位范围，真正的主语是倒装在谓语后的单数名词短语 the retention of...，故系动词用单数 is。");

  addW(3, '主谓一致',
    "The Medway channel is one of the few tidal estuaries in the region that ___ dredged twice every calendar year.",
    "定语从句引导词 that 的先行词是谁？从句谓语应选哪项？",
    "are",
    "is",
    "has been",
    "在 one of the few + 复数名词 + that... 结构中（无 the only 修饰），that 指代复数名词 tidal estuaries（那少数几条每年疏浚两次的河口之一），故从句用复数被动 are dredged。");

  addW(3, '主谓一致',
    "Not only corroded signalling cables but also an acute shortage of qualified drivers ___ responsible for last winter's cancellations.",
    "Not only... but also... 连接两个主语时，按就近原则与时态应选哪项？",
    "was",
    "were",
    "are",
    "Not only A but also B 连接并列主语时谓语遵循就近原则，紧邻主语 an acute shortage 为单数，且 last winter 指定过去时，故选 was。");

  addW(3, '分词结构',
    "Domestic coal extraction contracted by half over the decade, ___ to meet nearly two thirds of metallurgical demand.",
    "要构成独立主格分词结构（避免无连词逗号拼接错句），空格处应选哪项？",
    "imports rising",
    "imports rose",
    "which imports rising",
    "主句之后仅以逗号相隔且无并列连词时，imports rising... 构成“逻辑主语 + 现在分词”的独立主格结构；若填谓语形式 imports rose 则构成语法硬伤 comma splice。");

  addW(3, '分词结构',
    "___ under separate nineteenth-century municipal charters, the three tram companies operated on incompatible track gauges.",
    "表示“早年曾被分别授予特许权”（先于主句且为被动），应选哪项句首分词？",
    "Having been licensed",
    "Having licensed",
    "Licensing",
    "电车公司是被市政宪章授权的一方（被动），且授权发生在运营轨距不兼容之前（先时性），故用完成被动分词 Having been licensed。");

  addW(3, '分词结构',
    "Dangling draft: By tying block grants solely to raw graduation counts, assessment standards may be quietly lowered.",
    "哪一改写补上了与句首 By tying... 逻辑一致的施事主语？",
    "By tying block grants solely to raw graduation counts, funding agencies risk encouraging colleges to lower assessment standards.",
    "By tying block grants solely to raw graduation counts, lower assessment standards may quietly emerge.",
    "By tying block grants solely to raw graduation counts, students may pass easier examinations.",
    "“将拨款与毕业人数挂钩”的动作执行者是拨款监管机构（funding agencies），必须由其充当主句主语，标准（standards）或学生自己无法设定拨款规则。");

  addW(3, '让步衔接',
    "Initial capital outlay for underground power cabling is high, yet it prevents winter storm blackouts across exposed moorland.",
    "若改写为形容词前置的部分倒装让步句，哪项语法完全规范？",
    "Costly though underground power cabling is initially, it prevents winter storm blackouts across exposed moorland.",
    "Though costly is underground power cabling initially, but it prevents winter storm blackouts.",
    "Despite costly underground power cabling is initially, it prevents winter storm blackouts.",
    "形容词表语前置倒装结构为：形容词（Costly）+ though / as + 主语 + 系动词（is），主句前绝不加 but。");

  addW(3, '让步衔接',
    "Writer's nuance: Does not deny that heritage tourism brings seasonal jobs, but argues it cannot replace year-round skilled manufacturing wages.",
    "哪一句分寸感极佳地表达了这一层递进式让步？",
    "While not denying that heritage tourism generates seasonal employment, economists note that it rarely matches the stability of year-round manufacturing pay.",
    "Because heritage tourism destroys every local job, manufacturing wages are completely unnecessary.",
    "Heritage tourism creates seasonal jobs, and therefore it is identical to year-round skilled manufacturing.",
    "While not denying that... 既避免树稻草人式地全盘抹杀旅游业就业贡献，又精准切入“季节性岗位难以替代全年技术制造业薪酬稳定性”的核心论辩。");

  addW(3, '让步衔接',
    "Statutory water-quality testing applies to every bottling plant, ___ the spring lies on public or private land.",
    "空格后是由 whether... or... 引导的选择条件从句，应选哪项？",
    "irrespective of whether",
    "despite whether",
    "although whether",
    "irrespective of（或 regardless of）后可规范接 whether 从句表“无论……还是……”；英语中 despite whether 与 although whether 均属语法错搭。");

  addW(3, '指代清晰',
    "Ambiguous draft: When commercial landlords pass rising insurance premiums on to shop tenants, their net yields remain protected even if their policies exclude stock damage.\nIntended: Landlords' yields; tenants' stock policies.",
    "哪一改写消除了两个 their 分别指向不同复数主体的混乱？",
    "Passing rising insurance premiums on to shop tenants protects commercial landlords' net yields, even when tenants' own policies exclude stock damage.",
    "When commercial landlords pass premiums to tenants, they protect their yields even if they exclude stock damage.",
    "Their net yields remain protected when landlords pass premiums to tenants whose policies are theirs.",
    "动名词短语 Passing... 作主语省去第一处代词，再分别点明 landlords' net yields 与 tenants' own policies，双主体权属一目了然。");

  addW(3, '指代清晰',
    "The container terminal introduced an electronic slot-booking system ___ hauliers reserve thirty-minute gate arrival windows.",
    "要引出“凭藉该制度/按此机制运作”的定语从句，哪个关系副词最精准？",
    "whereby",
    "which",
    "whom",
    "从句 hauliers reserve... windows 主谓宾完整，不能用裸关系代词 which；whereby（= by which，借此机制）是解释制度与流程运作的高阶衔接利器。");

  addW(3, '指代清晰',
    "Ambiguous draft: The clinic added Tuesday evening surgeries for factory shift workers, which reduced missed appointments by a third.",
    "由于关系词 which 紧跟 workers 易产生语法歧义，哪一用同位语概括的改写最清晰？",
    "The clinic added Tuesday evening surgeries for factory shift workers, a schedule adjustment that reduced missed appointments by a third.",
    "The clinic added Tuesday evening surgeries for factory shift workers, who were reduced by a third.",
    "Factory shift workers reduced the clinic by a third when evening surgeries added them.",
    "用概括性同位语名词短语 a schedule adjustment that... 总结前面整项排班改革，避免紧挨人的复数名词后用 which 引发语法指代摇摆。");

  addW(3, '名词化改写',
    "Original: The directive shifts the cost of recycling packaging away from local councils and onto manufacturers.\nFaulty nominalisation: The directive requires a shift in packaging recycling costs between local councils and manufacturers.",
    "为什么上述错误名词化损失了关键信息？哪项改写修复了这一缺陷？",
    "It obscures who pays whom; better: 'The directive mandates a transfer of packaging recycling costs from local councils to manufacturers.'",
    "It is too clear; better: 'An occurrence of cost movement regarding packaging happened.'",
    "It keeps the direction intact; better: 'Manufacturers shifted councils into recycling packaging.'",
    "between A and B 抹去了单向责任转移的方向性；用 a transfer of... costs from local councils to manufacturers 既完成高雅名词化，又保住成本转移方向。");

  addW(3, '名词化改写',
    "Wordy draft: Even though the amount of money that schools spent on computers for each pupil became twice as large, reading test scores stayed at the same level.",
    "哪一句将让步从句压缩为紧凑精准的学术介词名词短语？",
    "Despite a twofold increase in per-pupil computing expenditure, reading scores plateaued.",
    "Despite doubling pupils into computers, scores of reading stayed on a flat level.",
    "Although a twofold per-pupil computer spending, reading test scores were plateauing.",
    "Despite a twofold increase in per-pupil computing expenditure 用 8 个词精准浓缩原句 20 词从句，主句配不及物学术动词 plateaued，干脆利落。");

  addW(3, '名词化改写',
    "Original: The trial failed to detect a side effect during the six-week window.",
    "名词化时，哪项严密区分了“未能检出副作用”与“确认不存在副作用”？",
    "The non-detection of side effects within a six-week window does not establish long-term safety.",
    "The proven absence of any side effects guarantees permanent safety.",
    "The detection of failed side effects ended the six-week clinical trial.",
    "the non-detection of...（未检出）忠实反映监测窗口有限的认识论边界，而 proven absence（已证实不存在）则偷换了证据强度。");

  addW(3, '立场表达',
    "Prompt: Scientific research should be funded ONLY by governments and NEVER by private companies. To what extent do you agree or disagree?",
    "面对含极端限定词 ONLY / NEVER 的题目，哪句中心论点最具思辨深度？",
    "While public funding must anchor fundamental science insulated from commercial bias, excluding private capital altogether would starve applied research that mandatory disclosure rules can adequately safeguard.",
    "Governments fund universities and private companies also fund laboratories, so science is very important for human progress.",
    "I completely agree that private companies should never spend money on science, although corporate drug trials are essential and should expand.",
    "直击 ONLY/NEVER 的绝对化漏洞：确立政府在基础科研中的基石地位，同时论证在强制信息披露监管下引入企业应用研发资金的必要性，不和稀泥也不自我矛盾。");

  addW(3, '立场表达',
    "Topic: Automated algorithms in criminal sentencing or loan approvals.",
    "哪句论点清晰区分了“技术准确率（实然）”与“法律问责归属（应然）”两个层面？",
    "Even where scoring algorithms match human clerks in predictive accuracy, final accountability must rest with an identifiable official who can explain the decision.",
    "Algorithms use mathematical formulas stored on servers, whereas human clerks work in municipal offices.",
    "Because computers calculate faster than clerks, legal responsibility no longer exists in modern courts.",
    "高阶议论文善于剥离实证表现与规范伦理：退一步承认算法预测准确度（Even where...），进一步指出可解释性与法定问责主体不可让渡给黑箱程序。");

  addW(3, '立场表达',
    "Essay structure: Body 1 argues universal free childcare boosts maternal employment; Body 2 argues flat-rate subsidies disproportionately benefit affluent dual-earner households unless means-tested or prioritised.",
    "哪句结论能在不引入新话题的前提下将两段合成为有机整体？",
    "Subsidised childcare can widen workforce participation, yet progressive fee tiers are needed so scarce public funds prioritise lower-income families most excluded by market rates.",
    "Therefore, primary school class sizes should be capped at fifteen and university tuition abolished.",
    "In summary, childcare subsidies have nothing to do with employment and should be cancelled immediately.",
    "结论将第一段的“促进就业效益”与第二段的“普惠分配公平修正（阶梯收费倾斜低收入家庭）”熔铸为一个完整的政策主张，不跑题节外生枝。");

  addW(3, '因果逻辑',
    "Argument flaw: 'Three family-owned bookshops founded in 1920 are still thriving on High Street today; clearly, online retail poses no threat to independent bookshops.'",
    "哪一句一针见血地指出了上述推论中的幸存者偏差（survivorship bias）？",
    "Pointing only to surviving century-old shops ignores the many independent bookshops that closed over the past two decades under online price competition.",
    "Bookshops founded in 1920 sell books printed on paper, whereas online retailers use delivery vans.",
    "The survival of three bookshops proves that every bookshop opened since 1920 has doubled its profits.",
    "只拿极少数留存至今的老店当样本，却漏掉了在同一冲击下倒闭退出的大量独立书店，这正是典型的幸存者偏差。");

  addW(3, '因果逻辑',
    "Data puzzle: Average hourly pay among a company's direct employees rose by 12% in 2023, even though not a single employee received a pay rise.",
    "哪项劳动力构成变化可以合理解释这一统计现象？",
    "Outsourcing the firm's lowest-paid cleaning and catering roles removed lower earners from the payroll, mechanically lifting the average wage of remaining staff.",
    "Every direct employee worked fewer hours for a lower hourly wage during 2023.",
    "Inflation automatically increases nominal hourly pay figures even when payroll numbers stay unchanged.",
    "将低薪岗位外包移出在册分母后，留存员工虽然人人时薪未涨，但样本均值会因构成上移而机械性上升（构成效应 / composition effect）。");

  addW(3, '因果逻辑',
    "Policy claim: Fitting cars with engines that burn 20% less fuel per kilometre will cut total commuter fuel consumption by a full 20%.",
    "哪一句严谨解释了“反弹效应（rebound effect）”为何会削弱预期节油总量？",
    "Lower fuel costs per kilometre can make driving cheaper relative to rail, inducing longer or more frequent car trips that partially offset the efficiency gain.",
    "Engines burning 20% less fuel per kilometre necessarily consume 40% more fuel on motorways.",
    "Fuel efficiency applies only to lorries and has no connection with private commuter cars.",
    "单公里油耗成本下降会改变出行相对价格，诱发额外驾车里程（inducing extra trips），从而部分抵消单车技术节能率。");

  addW(3, '因果逻辑',
    "Historical paragraph: Explains why a nineteenth-century harbour silted up after an upstream railway embankment was built.",
    "哪一句清楚区分了“长期结构性诱因”与“短期直接触发事件”？",
    "Decades of upland deforestation had already increased river sediment loads, while the narrow culvert under the new embankment acted as the immediate trigger trapping silt in the harbour.",
    "The harbour silted up before any trees were felled or any railway embankment was proposed.",
    "Railway passengers preferred steamships, which caused upland forests to grow more densely.",
    "高阶因果分析把深层累积背景（长期上游砍伐增加泥沙负荷）与近因触发机制（新建路堤窄涵洞改变水动力截留泥沙）分层交代，论证立体严密。");

  // =========================================================================
  // 3. FLIGHT WORD-GATE LEXICON (120 items: 40 L1 + 40 L2 + 40 L3)
  //    40 kind:0 (近义词) + 40 kind:1 (反义词) + 40 kind:2 (固定搭配), all a: 0
  // =========================================================================

  // --- Level 1 (40 items: 14 kind:0, 13 kind:1, 13 kind:2) ---
  addL(1, 0, 'vacant', 'vacant seats', '语境中 vacant 的近义表达是？',
    'empty', 'booked', 'broken',
    "vacant seats 指空余未占用的座位，与 empty 近义；booked 指已预订的。");
  addL(1, 0, 'swift', 'a swift reply', '语境中 swift 的近义表达是？',
    'quick', 'late', 'harsh',
    "a swift reply 指迅速的答复，swift 与 quick 同义。");
  addL(1, 0, 'immense', 'immense pressure', '语境中 immense 的近义表达是？',
    'huge', 'tiny', 'rare',
    "immense pressure 意为巨大的压力，immense 与 huge 意义相近。");
  addL(1, 0, 'hazard', 'a fire hazard', '语境中 hazard 的近义表达是？',
    'danger', 'shelter', 'reward',
    "fire hazard 指火灾隐患、危险源，与 danger 语义贴近。");
  addL(1, 0, 'notify', 'notify residents', '语境中 notify 的近义表达是？',
    'inform', 'ignore', 'employ',
    "notify residents 指正式通知居民，对应 inform。");
  addL(1, 0, 'postpone', 'postpone a talk', '语境中 postpone 的近义表达是？',
    'put off', 'carry on', 'set up',
    "postpone a talk 意为推迟讲座，与短语动词 put off 等义。");
  addL(1, 0, 'leftover', 'leftover timber', '语境中 leftover 的近义表达是？',
    'remaining', 'missing', 'rotten',
    "leftover timber 指用剩的木材，对应 remaining（剩余的）。");
  addL(1, 0, 'sturdy', 'a sturdy bridge', '语境中 sturdy 的近义表达是？',
    'strong', 'narrow', 'ancient',
    "a sturdy bridge 指结实牢固的桥梁，与 strong 近义。");
  addL(1, 0, 'vanish', 'species vanish', '语境中 vanish 的近义表达是？',
    'disappear', 'multiply', 'migrate',
    "vanish 表示消失不见，与 disappear 意义一致。");
  addL(1, 0, 'enquire', 'enquire by post', '语境中 enquire 的近义表达是？',
    'ask', 'refuse', 'promise',
    "enquire 意为询问、打听（英式拼写），最接近 ask。");
  addL(1, 0, 'halt', 'halt construction', '语境中 halt 的近义表达是？',
    'stop', 'speed up', 'design',
    "halt construction 指叫停施工，halt 与 stop 同义。");
  addL(1, 0, 'keen', 'a keen reader', '语境中 keen 的近义表达是？',
    'eager', 'bored', 'slow',
    "keen 在此指热切的、喜爱钻研的，对应 eager。");
  addL(1, 0, 'damp', 'damp floorboards', '语境中 damp 的近义表达是？',
    'moist', 'frozen', 'hollow',
    "damp floorboards 指潮湿的地板，damp 与 moist 近义。");
  addL(1, 0, 'mend', 'mend a fence', '语境中 mend 的近义表达是？',
    'repair', 'remove', 'paint',
    "mend a fence 意为修补围栏，对应 repair。");

  addL(1, 1, 'plentiful', 'plentiful rainfall', '语境中 plentiful 的反义表达是？',
    'scarce', 'clean', 'warm',
    "plentiful（充沛的）与 scarce（匮乏的、稀少的）意思相反。");
  addL(1, 1, 'vacate', 'vacate a room', '语境中 vacate 的反义表达是？',
    'occupy', 'clean', 'lock',
    "vacate（腾出、搬离房间）与 occupy（占用、入住）方向相反。");
  addL(1, 1, 'arrive', 'ferries arrive', '语境中 arrive 的反义表达是？',
    'depart', 'pause', 'drift',
    "arrive（抵达）与 depart（出发、离港）构成反义词。");
  addL(1, 1, 'coastal', 'coastal villages', '语境中 coastal 的反义表达是？',
    'inland', 'northern', 'quiet',
    "coastal（沿海的）在地理分布上与 inland（内陆的）相对。");
  addL(1, 1, 'smooth', 'a smooth surface', '语境中 smooth 的反义表达是？',
    'rough', 'flat', 'pale',
    "smooth（光滑平整的）与 rough（粗糙不平的）意思相反。");
  addL(1, 1, 'wealth', 'local wealth', '语境中 wealth 的反义表达是？',
    'poverty', 'income', 'trade',
    "wealth（财富、富裕）与 poverty（贫困）相对。");
  addL(1, 1, 'guilty', 'found guilty', '语境中 guilty 的反义表达是？',
    'innocent', 'strict', 'honest',
    "guilty（有罪的、有过失的）与 innocent（无辜的、无罪的）相反。");
  addL(1, 1, 'outdoor', 'outdoor courts', '语境中 outdoor 的反义表达是？',
    'indoor', 'public', 'grassy',
    "outdoor（露天的、室外的）与 indoor（室内的）相对。");
  addL(1, 1, 'raw', 'raw vegetables', '语境中 raw 的反义表达是？',
    'cooked', 'fresh', 'sliced',
    "raw（生的、未烹调的）在饮食语境中与 cooked（煮熟的）相反。");
  addL(1, 1, 'blunt', 'a blunt blade', '语境中 blunt 的反义表达是？',
    'sharp', 'heavy', 'rusty',
    "blunt（钝的）与 sharp（锋利的）构成反义。");
  addL(1, 1, 'polite', 'a polite reply', '语境中 polite 的反义表达是？',
    'rude', 'brief', 'late',
    "polite（礼貌客气的）与 rude（粗鲁无礼的）相反。");
  addL(1, 1, 'tight', 'a tight budget', '语境中 tight 的反义表达是？',
    'generous', 'fixed', 'annual',
    "a tight budget 指预算吃紧；反义搭配为 a generous budget（宽裕的预算）。");
  addL(1, 1, 'sink', 'logs sink', '语境中 sink 的反义表达是？',
    'float', 'drift', 'spin',
    "sink（下沉）与 float（漂浮）在物理状态上相反。");

  addL(1, 2, '___ a survey', '___ a survey', '补全搭配，表达「开展调查」。',
    'conduct', 'compose', 'commit',
    "conduct a survey 是标准学术搭配，意为开展问卷或实地调查。");
  addL(1, 2, 'exempt ___ fees', 'exempt ___ fees', '补全搭配，表达「免交费用」。',
    'from', 'of', 'off',
    "exempt from fees 表示免除某项收费，固定搭配介词 from。");
  addL(1, 2, 'eligible ___ aid', 'eligible ___ aid', '补全搭配，表达「有资格获得资助」。',
    'for', 'to', 'with',
    "be eligible for aid 意为符合申领资助的资格条件，后接名词时配 for。");
  addL(1, 2, 'keep ___ with', 'keep ___ with', '补全搭配，表达「跟上……的速度」。',
    'pace', 'step', 'rate',
    "keep pace with 表示与……齐头并进或跟上变化节奏。");
  addL(1, 2, 'prior ___ opening', 'prior ___ opening', '补全搭配，表达「在开放之前」。',
    'to', 'than', 'of',
    "prior to 意为在……之前，其中 to 为介词，不能受 earlier than 影响误用 than。");
  addL(1, 2, '___ charge', '___ charge', '补全搭配，表达「免费」。',
    'free of', 'lack of', 'out from',
    "free of charge 是地道固定短语，表示免费提供。");
  addL(1, 2, 'at ___ intervals', 'at ___ intervals', '补全搭配，表达「每隔固定时间」。',
    'regular', 'common', 'normal',
    "at regular intervals 指按规律间隔（如每隔半小时或每隔十米）。");
  addL(1, 2, 'in ___ demand', 'in ___ demand', '补全搭配，表达「需求旺盛」。',
    'high', 'tall', 'loud',
    "be in high demand 表示某商品或技能广受市场需要。");
  addL(1, 2, '___ a mistake', '___ a mistake', '补全搭配，表达「犯错误」。',
    'make', 'do', 'take',
    "英语中表达犯错固定用 make a mistake，不用 do 或 take。");
  addL(1, 2, 'on ___ daily basis', 'on ___ daily basis', '补全搭配，表达「每天、按日」。',
    'a', 'the', 'one',
    "on a daily / weekly basis 是高频学术时间状语，冠词固定用 a。");
  addL(1, 2, 'by ___ large', 'by ___ large', '补全搭配，表达「大体上、总体而言」。',
    'and', 'or', 'the',
    "by and large 是固定习语，意为总体来说、大体上。");
  addL(1, 2, 'depend ___ weather', 'depend ___ weather', '补全搭配，表达「取决于天气」。',
    'on', 'at', 'with',
    "depend on（或 upon）表示取决于、依赖。");
  addL(1, 2, 'divide ___ groups', 'divide ___ groups', '补全搭配，表达「分成若干小组」。',
    'into', 'onto', 'among',
    "divide... into groups 指把整体划分为若干组；among 指在多者之间分配财物。");

  // --- Level 2 (40 items: 13 kind:0, 14 kind:1, 13 kind:2) ---
  addL(2, 0, 'candid', 'a candid review', '语境中 candid 的近义表达是？',
    'frank', 'secret', 'vague',
    "a candid review 指坦率直言的评审，candid 与 frank 同义。");
  addL(2, 0, 'lucid', 'lucid prose', '语境中 lucid 的近义表达是？',
    'clear', 'lengthy', 'formal',
    "lucid prose 指清晰易懂的行文，lucid 最接近 clear。");
  addL(2, 0, 'hamper', 'hamper recovery', '语境中 hamper 的近义表达是？',
    'hinder', 'assist', 'measure',
    "hamper recovery 意为妨碍复苏进程，与 hinder 同义。");
  addL(2, 0, 'endorse', 'endorse a plan', '语境中 endorse 的近义表达是？',
    'approve', 'cancel', 'revise',
    "endorse a plan 指公开赞同或批准某方案，对应 approve。");
  addL(2, 0, 'scrutiny', 'close scrutiny', '语境中 scrutiny 的近义表达是？',
    'inspection', 'neglect', 'praise',
    "close scrutiny 指细致严密的审查，与 inspection 意义相近。");
  addL(2, 0, 'dwindle', 'stocks dwindle', '语境中 dwindle 的近义表达是？',
    'shrink', 'double', 'settle',
    "dwindle 表示库存或数量逐渐减少缩小，对应 shrink。");
  addL(2, 0, 'adept', 'adept at coding', '语境中 adept 的近义表达是？',
    'skilful', 'clumsy', 'nervous',
    "adept at 意为擅长、熟练于，对应英式拼写 skilful。");
  addL(2, 0, 'erratic', 'erratic winds', '语境中 erratic 的近义表达是？',
    'irregular', 'gentle', 'seasonal',
    "erratic 指忽强忽弱、不规律的，与 irregular 近义。");
  addL(2, 0, 'augment', 'augment income', '语境中 augment 的近义表达是？',
    'increase', 'deduct', 'tax',
    "augment income 指扩充、增加收入，对应 increase。");
  addL(2, 0, 'stringent', 'stringent checks', '语境中 stringent 的近义表达是？',
    'strict', 'casual', 'brief',
    "stringent checks 指严格周密的核查，与 strict 近义。");
  addL(2, 0, 'rectify', 'rectify an error', '语境中 rectify 的近义表达是？',
    'correct', 'repeat', 'conceal',
    "rectify an error 是正式书面表达，意为纠正错误，对应 correct。");
  addL(2, 0, 'impending', 'impending storm', '语境中 impending 的近义表达是？',
    'imminent', 'distant', 'mild',
    "impending 指即将来临、迫在眉睫的，与 imminent 同义。");
  addL(2, 0, 'arduous', 'an arduous trek', '语境中 arduous 的近义表达是？',
    'difficult', 'rapid', 'pleasant',
    "arduous 指艰苦费力的，最接近 difficult。");

  addL(2, 1, 'affluence', 'growing affluence', '语境中 affluence 的反义表达是？',
    'poverty', 'luxury', 'savings',
    "affluence（富裕、富足）与 poverty（贫穷）意思相反。");
  addL(2, 1, 'obligatory', 'obligatory safety', '语境中 obligatory 的反义表达是？',
    'optional', 'urgent', 'sensible',
    "obligatory（强制必须的、有义务的）与 optional（可自由选择的）相反。");
  addL(2, 1, 'opaque', 'opaque glass', '语境中 opaque 的反义表达是？',
    'transparent', 'thick', 'curved',
    "opaque（不透明的、晦涩的）与 transparent（透明的）构成反义。");
  addL(2, 1, 'scant', 'scant evidence', '语境中 scant 的反义表达是？',
    'abundant', 'recent', 'written',
    "scant（少得可怜的、匮乏的）与 abundant（丰富的、充足的）相反。");
  addL(2, 1, 'rigidity', 'rule rigidity', '语境中 rigidity 的反义表达是？',
    'flexibility', 'severity', 'clarity',
    "rigidity（僵化死板）与 flexibility（灵活性、弹性）意思相反。");
  addL(2, 1, 'conceal', 'conceal defects', '语境中 conceal 的反义表达是？',
    'reveal', 'hide', 'ignore',
    "conceal（隐瞒、遮掩缺陷）与 reveal（揭露、显现）构成反义。");
  addL(2, 1, 'dissent', 'public dissent', '语境中 dissent 的反义表达是？',
    'agreement', 'protest', 'debate',
    "dissent（异议、反对意见）与 agreement（一致同意）相对。");
  addL(2, 1, 'harmony', 'social harmony', '语境中 harmony 的反义表达是？',
    'conflict', 'unity', 'peace',
    "harmony（和谐协调）与 conflict（冲突矛盾）意思相反。");
  addL(2, 1, 'novice', 'a keen novice', '语境中 novice 的反义表达是？',
    'expert', 'learner', 'guest',
    "novice（新手、初学者）与 expert（专家、老手）相对。");
  addL(2, 1, 'outdated', 'outdated charts', '语境中 outdated 的反义表达是？',
    'current', 'printed', 'folded',
    "outdated（过时的、陈旧的）与 current（现行的、最新的）相反。");
  addL(2, 1, 'fertility', 'soil fertility', '语境中 fertility 的反义表达是？',
    'barrenness', 'moisture', 'depth',
    "fertility（肥沃、丰产力）与 barrenness（贫瘠荒芜）构成反义。");
  addL(2, 1, 'deficiency', 'iron deficiency', '语境中 deficiency 的反义表达是？',
    'excess', 'shortage', 'intake',
    "deficiency（缺乏、不足）与 excess（过量、盈余）方向相反。");
  addL(2, 1, 'ascend', 'divers ascend', '语境中 ascend 的反义表达是？',
    'descend', 'float', 'hover',
    "ascend（上升、攀登）与 descend（下降、下潜）构成对称反义词。");
  addL(2, 1, 'lenient', 'lenient penalties', '语境中 lenient 的反义表达是？',
    'harsh', 'fair', 'rare',
    "lenient（宽大仁慈的、处罚轻的）与 harsh（严厉苛刻的）相反。");

  addL(2, 2, 'strike a ___', 'strike a ___', '补全搭配，表达「在两者间取得平衡」。',
    'balance', 'level', 'scale',
    "strike a balance（between A and B）意为兼顾各方、找到平衡点。");
  addL(2, 2, 'exert ___ on', 'exert ___ on', '补全搭配，表达「对……施加压力」。',
    'pressure', 'stressful', 'press',
    "exert pressure on 是高频学术搭配；stressful 是形容词，press 作名词常指媒体或印刷机。");
  addL(2, 2, 'stem ___ neglect', 'stem ___ neglect', '补全搭配，表达「源于疏忽」。',
    'from', 'off', 'out',
    "stem from 表示问题或现象起源于某原因，介词固定用 from。");
  addL(2, 2, 'conducive ___ study', 'conducive ___ study', '补全搭配，表达「有助于学习」。',
    'to', 'for', 'with',
    "be conducive to 表示营造有利于……的环境，固定搭配介词 to。");
  addL(2, 2, 'detrimental ___ fish', 'detrimental ___ fish', '补全搭配，表达「对鱼类有害」。',
    'to', 'on', 'at',
    "be detrimental to 意为对……造成损害，介词用 to 而非 on。");
  addL(2, 2, 'indicative ___ decay', 'indicative ___ decay', '补全搭配，表达「表明存在腐朽」。',
    'of', 'to', 'for',
    "be indicative of 表示是……的征兆或体现，搭配 of。");
  addL(2, 2, 'in the ___ run', 'in the ___ run', '补全搭配，表达「从长远来看」。',
    'long', 'far', 'wide',
    "in the long run 指从长期来看（对应短期 in the short run）。");
  addL(2, 2, 'fall ___ of goals', 'fall ___ of goals', '补全搭配，表达「未达到目标」。',
    'short', 'low', 'brief',
    "fall short of a goal / expectation 意为差一点没能达到预期标准。");
  addL(2, 2, 'give ___ to flats', 'give ___ to flats', '补全搭配，表达「被公寓取代、让位于公寓」。',
    'way', 'road', 'path',
    "give way to 在地图与历史变迁题中表示旧建筑让位于新用途。");
  addL(2, 2, 'embark ___ a trial', 'embark ___ a trial', '补全搭配，表达「着手开展试验」。',
    'on', 'in', 'to',
    "embark on（或 upon）a project / trial 指正式开启一项长期或重要工作。");
  addL(2, 2, 'abide ___ rules', 'abide ___ rules', '补全搭配，表达「遵守规定」。',
    'by', 'to', 'with',
    "abide by rules 意为严格遵守规则（注意对比 comply with、adhere to）。");
  addL(2, 2, 'on the ___ of', 'on the ___ of', '补全搭配，表达「濒临、即将发生」。',
    'verge', 'rim', 'lip',
    "on the verge of（collapse / extinction / discovery）指接近或濒临某种重大转变。");
  addL(2, 2, '___ no means', '___ no means', '补全搭配，表达「绝非、远不是」。',
    'by', 'in', 'at',
    "by no means 是强否定学术短语，相当于 not at all。");

  // --- Level 3 (40 items: 13 kind:0, 13 kind:1, 14 kind:2) ---
  addL(3, 0, 'paucity', 'a paucity of data', '语境中 paucity 的近义表达是？',
    'scarcity', 'surplus', 'clarity',
    "a paucity of data 指数据极度匮乏，与 scarcity 同义。");
  addL(3, 0, 'ameliorate', 'ameliorate hardship', '语境中 ameliorate 的近义表达是？',
    'alleviate', 'worsen', 'measure',
    "ameliorate hardship 指改善、缓解困苦处境，与 alleviate 近义。");
  addL(3, 0, 'pervasive', 'pervasive influence', '语境中 pervasive 的近义表达是？',
    'widespread', 'fleeting', 'minor',
    "pervasive 指渗透各处、普遍存在的，对应 widespread。");
  addL(3, 0, 'cursory', 'a cursory check', '语境中 cursory 的近义表达是？',
    'superficial', 'thorough', 'annual',
    "a cursory check 指粗略仓促的检查，与 superficial（肤浅粗略的）近义。");
  addL(3, 0, 'untenable', 'untenable claims', '语境中 untenable 的近义表达是？',
    'indefensible', 'convincing', 'modest',
    "untenable claims 指站不住脚、无法辩护的论断，对应 indefensible。");
  addL(3, 0, 'salient', 'salient points', '语境中 salient 的近义表达是？',
    'prominent', 'hidden', 'trivial',
    "salient points 指最显著突出的要点，与 prominent 意义一致。");
  addL(3, 0, 'spurious', 'spurious links', '语境中 spurious 的近义表达是？',
    'false', 'causal', 'proven',
    "spurious links 指似是而非的虚假关联，对应 false。");
  addL(3, 0, 'circumvent', 'circumvent rules', '语境中 circumvent 的近义表达是？',
    'bypass', 'enforce', 'draft',
    "circumvent rules 意为设法绕开规章限制，与 bypass 同义。");
  addL(3, 0, 'conjecture', 'mere conjecture', '语境中 conjecture 的近义表达是？',
    'speculation', 'proof', 'consensus',
    "mere conjecture 指纯粹的臆测推想，对应 speculation。");
  addL(3, 0, 'sporadic', 'sporadic tremors', '语境中 sporadic 的近义表达是？',
    'occasional', 'constant', 'predictable',
    "sporadic 指零星偶发的，与 occasional 近义。");
  addL(3, 0, 'reconcile', 'reconcile accounts', '语境中 reconcile 的近义表达是？',
    'harmonise', 'separate', 'discard',
    "reconcile accounts 指核对调和账目或矛盾说法，对应英式拼写 harmonise。");
  addL(3, 0, 'preclude', 'preclude errors', '语境中 preclude 的近义表达是？',
    'prevent', 'invite', 'record',
    "preclude 意为预先排除、杜绝某结果发生，最接近 prevent。");
  addL(3, 0, 'immutable', 'immutable laws', '语境中 immutable 的近义表达是？',
    'unchanging', 'flexible', 'temporary',
    "immutable 指恒久不变的、不可更改的，对应 unchanging。");

  addL(3, 1, 'ephemeral', 'ephemeral fads', '语境中 ephemeral 的反义表达是？',
    'enduring', 'brief', 'sudden',
    "ephemeral（转瞬即逝的、极短暂的）与 enduring（持久长存的）相反。");
  addL(3, 1, 'rudimentary', 'rudimentary tools', '语境中 rudimentary 的反义表达是？',
    'advanced', 'basic', 'wooden',
    "rudimentary（原始简陋的、初步的）与 advanced（先进精密的）相对。");
  addL(3, 1, 'clandestine', 'clandestine trade', '语境中 clandestine 的反义表达是？',
    'open', 'secret', 'illegal',
    "clandestine（秘密暗中进行的）与 open（公开透明的）意思相反。");
  addL(3, 1, 'homogeneous', 'homogeneous soil', '语境中 homogeneous 的反义表达是？',
    'diverse', 'uniform', 'fertile',
    "homogeneous（同质的、均一的）与 diverse（多元异质的）构成反义。");
  addL(3, 1, 'superfluous', 'superfluous words', '语境中 superfluous 的反义表达是？',
    'essential', 'extra', 'lengthy',
    "superfluous（多余累赘的）与 essential（必不可少的）意思相反。");
  addL(3, 1, 'adversary', 'a main adversary', '语境中 adversary 的反义表达是？',
    'ally', 'rival', 'critic',
    "adversary（对手、敌手）与 ally（盟友、支持者）相对。");
  addL(3, 1, 'complacent', 'complacent staff', '语境中 complacent 的反义表达是？',
    'vigilant', 'relaxed', 'idle',
    "complacent（自满麻痹大意的）与 vigilant（保持警觉的）相反。");
  addL(3, 1, 'succinct', 'a succinct note', '语境中 succinct 的反义表达是？',
    'verbose', 'brief', 'clear',
    "succinct（简明扼要的）与 verbose（冗长啰嗦的）构成经典反义对。");
  addL(3, 1, 'equitable', 'equitable access', '语境中 equitable 的反义表达是？',
    'unfair', 'equal', 'lawful',
    "equitable（公平合理的）与 unfair（不公正的）意思相反。");
  addL(3, 1, 'nascent', 'a nascent sector', '语境中 nascent 的反义表达是？',
    'mature', 'emerging', 'fragile',
    "nascent（萌芽初生的行业）与 mature（发育成熟的）在发展阶段上相对。");
  addL(3, 1, 'deleterious', 'deleterious fumes', '语境中 deleterious 的反义表达是？',
    'beneficial', 'harmful', 'invisible',
    "deleterious（有害毒害的）与 beneficial（有益的）意思相反。");
  addL(3, 1, 'dogmatic', 'a dogmatic stance', '语境中 dogmatic 的反义表达是？',
    'open-minded', 'rigid', 'vocal',
    "dogmatic（教条固执的）与 open-minded（虚心开明的）相对。");
  addL(3, 1, 'parsimonious', 'parsimonious aid', '语境中 parsimonious 的反义表达是？',
    'lavish', 'stingy', 'annual',
    "parsimonious（吝啬刻薄的）与 lavish（慷慨充裕的）构成反义。");

  addL(3, 2, 'hinge ___ trust', 'hinge ___ trust', '补全搭配，表达「成败取决于信任」。',
    'on', 'at', 'in',
    "hinge on（或 upon）意为关键取决于，尤如门扇系于合页（hinge）。");
  addL(3, 2, 'tantamount ___ fraud', 'tantamount ___ fraud', '补全搭配，表达「无异于欺诈」。',
    'to', 'with', 'of',
    "tantamount to 表示在性质或效果上等同于、无异于，固定接介词 to。");
  addL(3, 2, 'commensurate ___ pay', 'commensurate ___ pay', '补全搭配，表达「与薪酬相称」。',
    'with', 'to', 'for',
    "commensurate with 表示与……成比例、相匹配，介词固定为 with。");
  addL(3, 2, 'amenable ___ reform', 'amenable ___ reform', '补全搭配，表达「顺应或易接受改革」。',
    'to', 'for', 'by',
    "be amenable to reform / persuasion 意为愿意接受或可适用某种办法处理。");
  addL(3, 2, 'impervious ___ frost', 'impervious ___ frost', '补全搭配，表达「不受霜冻侵蚀」。',
    'to', 'from', 'off',
    "impervious to 意为不透水气的、不受外界因素影响的，搭配介词 to。");
  addL(3, 2, 'devoid ___ proof', 'devoid ___ proof', '补全搭配，表达「毫无证据」。',
    'of', 'from', 'with',
    "be devoid of sth 是正式书面搭配，意为完全缺乏、毫无。");
  addL(3, 2, 'at ___ with data', 'at ___ with data', '补全搭配，表达「与实测数据相悖」。',
    'odds', 'evens', 'ends',
    "be at odds with 意为与……相冲突、不一致。");
  addL(3, 2, 'dispense ___ paper', 'dispense ___ paper', '补全搭配，表达「省去纸质表格」。',
    'with', 'of', 'from',
    "dispense with sth 表示免除、省掉不再需要的步骤或材料。");
  addL(3, 2, 'in the ___ of crisis', 'in the ___ of crisis', '补全搭配，表达「紧随危机之后」。',
    'wake', 'path', 'back',
    "in the wake of 原指船只航迹，引申为紧随某事件之后并受其影响。");
  addL(3, 2, 'by ___ of merit', 'by ___ of merit', '补全搭配，表达「凭借自身优点」。',
    'virtue', 'value', 'grace',
    "by virtue of 意为凭借、由于（某种资质或属性）。");
  addL(3, 2, 'lend ___ to claims', 'lend ___ to claims', '补全搭配，表达「增加说法的可信度」。',
    'credence', 'credit', 'creed',
    "lend credence to a claim / hypothesis 指为某论断提供佐证、增添可信度。");
  addL(3, 2, 'call ___ question', 'call ___ question', '补全搭配，表达「对……提出质疑」。',
    'into', 'onto', 'unto',
    "call sth into question 是高阶学术搭配，意为使某假设或结论受到怀疑。");
  addL(3, 2, 'hold ___ constant', 'hold ___ constant', '补全搭配，表达「控制变量保持不变」。',
    'variables', 'variants', 'varieties',
    "hold variables constant 是实验与统计分析术语，指固定控制其他变量。");
  addL(3, 2, 'stop ___ of proof', 'stop ___ of proof', '补全搭配，表达「尚未达到确证程度」。',
    'short', 'brief', 'near',
    "stop short of doing / noun 意为仅差一步而未达到（如支持相关性但未确证因果）。");
})();
