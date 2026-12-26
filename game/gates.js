'use strict';
(()=>{
// The first option on every row is the target. The three gates are shuffled in flight.
const build=(kind,lines)=>lines.trim().split('\n').forEach((row,i)=>{
 let [head,answer,a,b,note]=row.split('|'),id=(kind===1?'fa':'fc')+i
 const text=kind===1?'反义词 · '+head:head.replace('_','___')
 LEX.push({kind,id,word:kind===1?head:text,tag:kind===1?'反义词':'固定搭配',level:i<15?1:i<40?2:3,
 text,q:kind===1?'Which word is opposite in meaning to '+head+'?':'Which word completes this expression?',opts:[answer,a,b],a:0,why:kind===1?head+' ↔ '+answer+' · '+note:head.replace('_',answer)+' · '+note})
})
build(1,`
accept|reject|receive|allow|接受和拒绝
major|minor|vital|main|主要和次要
obvious|hidden|clear|plain|明显和隐藏
rise|fall|grow|climb|上升和下降
include|exclude|involve|contain|包括和排除
frequent|rare|regular|often|频繁和罕见
permanent|temporary|lasting|fixed|永久和暂时
profit|loss|gain|reward|利润和亏损
cheaper|costlier|lower|simpler|更便宜和更昂贵
damage|repair|break|harm|损坏和修复
public|private|open|general|公共和私人
increase|decrease|enhance|raise|增加和减少
unity|division|accord|harmony|团结和分裂
create|destroy|make|build|创造和毁灭
shallow|deep|flat|narrow|浅和深
compulsory|optional|required|binding|强制和自选
scarcity|abundance|deficit|shortage|匮乏和充足
widen|narrow|extend|expand|扩大和缩小差距
reveal|conceal|uncover|display|揭露和隐瞒
artificial|natural|synthetic|fake|人工和天然
conventional|novel|usual|standard|传统和新颖
reward|punish|praise|honour|奖励和惩罚
precise|vague|exact|detailed|准确和模糊
import|export|buy|bring|进口和出口
beneficial|harmful|useful|positive|有益和有害
stability|volatility|balance|order|稳定和波动
flexible|rigid|adaptable|elastic|灵活和僵硬
preserve|destroy|retain|protect|保存和毁掉
active|passive|dynamic|involved|主动和被动
concrete|abstract|solid|specific|具体和抽象
broad|narrow|wide|general|宽泛和狭窄
urban|rural|civic|city|城市和乡村
ancient|modern|historic|old|古代和现代
superior|inferior|better|higher|优越和低劣
encourage|discourage|support|promote|鼓励和劝阻
optimism|pessimism|faith|hope|乐观和悲观
advance|retreat|progress|proceed|前进和撤退
prior|subsequent|previous|earlier|在先和随后
central|peripheral|key|core|核心和边缘
maximum|minimum|peak|ceiling|最大和最小
explicit|implicit|clear|direct|明示和暗含
unanimous|divided|united|agreed|全体一致和意见分裂
mitigate|aggravate|ease|lessen|缓和和加剧
converge|diverge|meet|merge|趋同和分化
objective|subjective|factual|neutral|客观和主观
accelerate|decelerate|hasten|quicken|加速和减速
indigenous|introduced|native|local|物种原生和引入
universal|particular|global|general|普遍和特殊
prospective|retrospective|future|potential|研究按时间方向分前瞻和回顾
prohibit|permit|outlaw|forbid|禁止和许可
legitimate|unlawful|valid|legal|合法和违法
acquire|relinquish|secure|attain|取得和放弃
rational|irrational|logical|sensible|理性和非理性
ample|scant|plentiful|abundant|充足和稀少
transparent|opaque|clear|open|透明和不透明
expand|contract|extend|enlarge|扩张和收缩
endogenous|exogenous|internal|innate|内生和外生
consensus|dissent|accord|agreement|一致意见和异议
prosperity|hardship|wealth|affluence|繁荣和困苦
dormant|active|idle|asleep|休眠和活跃
intrinsic|extrinsic|inherent|innate|内在和外在
biased|impartial|partial|skewed|有偏见和公正
deplete|replenish|drain|exhaust|消耗和补充
tangible|intangible|physical|concrete|有形和无形
transient|lasting|brief|fleeting|短暂和持久
appreciate|depreciate|rise|increase|货币升值和贬值
dispersed|clustered|scattered|spread|分散和集中分布
conservative|radical|cautious|moderate|保守和激进
voluntary|mandatory|willing|optional|自愿和强制
coherent|disjointed|logical|unified|连贯和支离破碎
strict|lenient|severe|rigorous|严格和宽松
inhibit|stimulate|curb|restrain|抑制和刺激
`)
build(2,`
rely _|on|of|to|依赖
take _ in|part|work|place|参与
in _ of|spite|despite|though|尽管
similar _|to|on|as|与……相似
responsible _|for|of|as|对……负责
in _ words|other|another|others|换句话说
suffer _|from|of|about|遭受
deal _|with|by|on|处理
lead _|to|as|of|导致
_ progress|make|do|take|取得进展
focus _|on|at|over|专注于
take _ of|care|cared|caring|照顾
a lack _|of|with|from|缺少
_ a role|play|do|put|发挥作用
_ a result|as|by|in|因此
account _|for|of|at|解释或占比
result _ change|in|to|of|导致变化
prone _|to|at|from|易于
_ a threat|pose|do|hold|构成威胁
_ attention to|pay|cost|take|注意
_ a conclusion|draw|do|put|得出结论
_ research|conduct|make|put|进行研究
_ a target|meet|do|touch|达到目标
give _ to|rise|raise|rose|引起
_ awareness|raise|rise|arise|提高意识
cope _|with|on|in|应对
in _ to|response|respond|responding|回应
_ an impact|have|take|do|产生影响
adhere _|to|with|on|遵守
participate _|in|at|of|参加
contribute _|to|as|on|有助于
in _ with|line|lines|lining|与……一致
be exposed _|to|at|of|接触到
_ a decision|make|do|build|作决定
_ the gap|bridge|meet|pass|缩小差距
on _ of|behalf|behind|because|代表
in _ of cost|terms|term|turn|就成本而言
_ in mind|bear|pay|grow|记住
be likely _|to|at|of|很可能做某事
by _ of|means|mean|meaning|借助
_ emphasis on|place|do|mark|强调
at _ of|risk|risky|risks|有……风险
be subject _|to|of|for|受……影响
comply _|with|by|on|遵守
deprived _|of|to|with|被剥夺
_ a dilemma|face|do|sit|面临两难处境
_ doubt on|cast|throwing|lie|使人怀疑
_ a parallel|draw|pull|trace up|作类比
_ an obstacle|overcome|beat up|overtake|克服障碍
_ a distinction|draw|build|set up|区分
_ scratch|from|since|with|从头开始
take _ account|into|onto|in|考虑到
_ to blame|be|has|does|应负责任
_ a toll on|take|do|cost|造成损害
in _ with rules|accordance|according|accords|依据规则
_ likelihood|in all|of any|at every|很可能
_ the benefits|reap|do|harvested|收获好处
shed _ on|light|bright|lighter|揭示
in _ of data|light|despite|owing|鉴于数据
_ a precedent|set|pose|do|开创先例
_ a burden|shoulder|should|owe|承担负担
regardless _|of|to|with|无论
susceptible _|to|of|against|易受影响
_ the criteria|meet|catch|reply|符合标准
_ correlation|strong|heavy|deeply|高度相关
_ the cost|bear|meet up|hold on|承担费用
be attributed _|to|as|from|归因于
_ consensus|reach|arrive|agree|达成共识
_ a compromise|reach|raise|do|达成妥协
_ a hypothesis|test|try on|sit|检验假设
_ a trend|buck|bend|sink|逆势而行
_ a fine|impose|compose|expose|处以罚款
`)
})()
