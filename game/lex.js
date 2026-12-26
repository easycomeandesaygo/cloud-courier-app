// Radio beacons: one contextual synonym, two plausible distractors.
const terms=`alleviate|ease|worsen|ignore|缓解|alleviate poverty
retain|keep|release|react|保留|retain staff
decline|fall|pause|return|下降|a decline in sales
obtain|get|give|owe|获得|obtain consent
crucial|vital|minor|optional|至关重要|a crucial role
alter|change|accept|stay|改变|alter behaviour
annual|yearly|weekly|daily|每年的|annual rainfall
expand|grow|shrink|remain|扩大|expand access
accurate|correct|rapid|vague|准确的|accurate data
remote|distant|nearby|dense|遥远的|remote villages
issue|problem|solution|benefit|问题|a pressing issue
sufficient|enough|scarce|excess|足够的|sufficient funds
assist|help|prevent|hire|帮助|assist migrants
demand|need|supply|price|需求|demand for housing
initial|first|final|main|最初的|initial results
permit|allow|reject|promise|准许|permit access
purchase|buy|sell|lend|购买|purchase equipment
estimate|assess|confirm|exclude|估算|estimate the cost
visible|apparent|hidden|likely|看得见的|visible damage
limit|restrict|require|permit|限制|limit emissions
impact|effect|cause|process|影响|economic impact
rapid|swift|slow|steady|快速的|rapid growth
ban|prohibit|support|expect|禁止|ban smoking
constant|steady|rare|brief|恒定的|constant speed
former|previous|current|future|从前的|former residents
primary|main|latest|minor|主要的|primary concern
ordinary|normal|special|odd|普通的|ordinary citizens
obstacle|barrier|motive|target|障碍|an obstacle to trade
seek|look for|give up|pass on|寻找|seek advice
rural|country|urban|coastal|乡村的|rural life
undermine|weaken|justify|reveal|削弱|undermine trust
scarce|limited|massive|steady|稀缺的|scarce resources
substantial|large|trivial|visible|大量的|substantial savings
indicate|suggest|decide|hide|表明|indicate a trend
coherent|logical|lengthy|casual|连贯的|a coherent argument
offset|balance|worsen|predict|抵消|offset losses
impose|enforce|lift|oppose|施加|impose restrictions
compel|force|advise|attract|强迫|compel compliance
conserve|preserve|consume|extract|保护|conserve water
exclude|omit|include|select|排除|exclude outliers
allocate|assign|receive|reduce|分配|allocate funds
prominent|notable|minor|hidden|突出的|a prominent feature
reject|dismiss|accept|revise|驳回|reject a claim
persist|continue|end|change|持续|problems persist
trigger|cause|remove|delay|引发|trigger debate
hinder|impede|enable|justify|阻碍|hinder progress
valid|sound|vague|false|合理的|a valid argument
reliable|trusted|biased|novel|可靠的|a reliable source
inevitable|certain|unlikely|optional|不可避免的|inevitable change
modify|adjust|adopt|retain|修改|modify the design
emerge|appear|vanish|spread|出现|new patterns emerge
shortage|lack|surplus|supply|不足|a labour shortage
widespread|common|isolated|local|广泛的|widespread concern
domestic|internal|foreign|global|国内的|domestic demand
adverse|harmful|modest|helpful|不利的|adverse effects
approximate|rough|exact|unlikely|大概的|approximate cost
merit|advantage|fault|limit|优点|a key merit
observe|notice|ignore|present|观察到|observe changes
innovative|novel|complex|proven|创新的|innovative methods
objective|neutral|personal|unclear|客观的|objective analysis
exacerbate|worsen|ease|outline|加剧|exacerbate inequality
tentative|uncertain|definite|obvious|暂定的|a tentative conclusion
empirical|observed|imagined|abstract|实证的|empirical data
mitigate|reduce|neglect|increase|减轻|mitigate risk
fluctuate|vary|plunge|settle|波动|prices fluctuate
ubiquitous|pervasive|unique|limited|无处不在的|ubiquitous screens
ambiguous|unclear|precise|negative|模棱两可的|ambiguous wording
plausible|credible|proven|certain|貌似合理的|a plausible theory
detrimental|harmful|useful|brief|有害的|detrimental effects
scrutinise|examine|accept|glance|仔细审查|scrutinise evidence
negligible|tiny|lasting|critical|微不足道的|negligible impact
feasible|viable|certain|costly|可行的|a feasible option
disparity|gap|link|balance|差距|income disparity
inherent|intrinsic|external|learned|固有的|inherent limitations
constrain|restrict|drive|focus|限制|constrain growth
sustain|maintain|launch|interrupt|维持|sustain growth
arbitrary|random|logical|accurate|任意的|an arbitrary cut-off
surpass|exceed|match|predict|超过|surpass expectations
abundant|plentiful|marginal|rare|丰富的|abundant evidence
rigorous|strict|flexible|complex|严谨的|rigorous testing
advocate|support|dismiss|question|提倡|advocate reform
reluctant|unwilling|eager|unable|不情愿的|reluctant to pay
predominant|dominant|emerging|minor|占主导的|the predominant view
deduce|infer|invent|prove|推断|deduce the cause
eliminate|remove|locate|assess|消除|eliminate waste
prolong|extend|interrupt|shorten|延长|prolong exposure
controversial|disputed|accepted|invalid|有争议的|a controversial policy
obsolete|outdated|reliable|recent|过时的|obsolete technology
resilient|tough|fragile|static|有恢复力的|a resilient economy
diminish|decrease|persist|expand|减少|returns diminish`
window.LEX=terms.split('\n').map((row,i)=>{
let [word,a,b,c,zh,phrase]=row.split('|')
return {id:'f'+i,word,text:phrase,q:'语境中 '+word+' 的近义表达是？',tag:'近义词',opts:[a,b,c],a:0,why:word+' 在此处表示「'+zh+'」，与 '+a+' 意义相近。例 · '+phrase,level:1+Math.floor(i/30)}
})
