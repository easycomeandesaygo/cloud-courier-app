'use strict'
const arcadeLabels={balloon:'热气球神射手',hopper:'猫咪跳跳岛',flip:'邮票翻翻乐',sorter:'空港分拣台'}
const miniLabels={spell:'拼写工坊',sort:'句子拼图',link:'词义连线',proof:'语法排雷坊',tele:'电报听辨局',...arcadeLabels}
const tags={...miniLabels,v:'学术词汇',w:'写作纠错',r:'阅读寻踪',d:'电台听辨',air:'急速穿云',boss:'首领突袭',mix:'综合试炼'}
const tagIco={spell:'card',sort:'pen',link:'mag',proof:'wrench',tele:'wave',balloon:'balloon',hopper:'hop',flip:'star',sorter:'box',v:'book',w:'pen',r:'book',d:'ear',air:'plane',boss:'bolt',mix:'learn'}
const saga=P.saga||(P.saga={cleared:0,cur:null,seals:0,bonusSeals:0,drill:{},marks:0,perfect:0,drills:0,career:0,ttl:0})
if(typeof saga.bonusSeals!=='number')saga.bonusSeals=0
const sectors=['晨光启航','穿云快递','逆风信标','月夜巡航','星河速递','苍穹极限']
const perSector=24, expeditions=144
const sector=()=>Math.floor(saga.cleared/perSector)%6
const expMap=()=>((saga.cleared*5+9+7*sector()+Math.floor(saga.cleared/expeditions)*11)%mapArt.length)
const expApex=()=>(saga.cleared%8===7?Math.floor(saga.cleared/8)%apexBosses.length:null)
const expLev=()=>{let raw=Math.min(3,1+Math.floor(sector()/2)+(saga.cleared>=expeditions?1:0));return (P.diff??0)===0?Math.max(1,raw-1):raw}
const expInitLife=()=>[5,4,3][P.diff??0]
const sealCount=()=>saga.seals+saga.cleared+(saga.bonusSeals||0)
const currentPlane=()=>aircraft(P.skin)
const scIcon=(name,text)=>'<span class="scIcon">'+ic(name,16)+text+'</span>'
function localN(){let d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
function daily(){
 let n=localN(),games=['balloon','hopper','flip','sorter','sort','link','spell',...(window.PROOFS?.length?['proof']:[]),...(window.TELE?.length?['tele']:[])]
 if(saga.today?.id!==n){
  saga.today={id:n,type:['w','v','r','f','r','w','v'][n%7],game:games[n%games.length],mini:0,topic:0,claimed:false}
 }
 return saga.today
}
function addToday(type){let d=daily();if(type===d.type)d.topic++;if(type===d.game)d.mini++}
function orders(){let d=daily(),needAns=(P.diff??0)===0?12:20,needTopic=(P.diff??0)===0?3:5,needMini=(P.diff??0)===0?3:4
 return [
 [ic('flag'),'累计作答','游乐场、主线、远征或专项均可',P.days[day()]||0,needAns,'arcadeHub()'],
 [ic(tagIco[d.type]||'card'),labels[d.type]+'训练','完成指定题型即可',d.topic,needTopic,"quickSet('"+d.type+"')"],
 [ic(tagIco[d.game]||'joy'),miniLabels[d.game]||miniLabels.balloon,'游玩并完成指定趣味挑战',d.mini,needMini,"miniStart('"+d.game+"',"+dailyLevel()+",false,'daily')"]
 ]
}
function dailyLevel(){return (P.diff??0)===0?1:Math.min(3,1+Math.floor(saga.seals/14))}
function dailyReady(){return orders().every(v=>v[3]>=v[4])}
function homeChallenges(){
 let d=daily(),pImg=typeof petForm==='function'?petForm().img:'pet0.png',hDot=typeof havenReadyDot==='function'&&havenReadyDot()
 return '<div class="goals goals5">'+
  btn(ic('castle',23)+'<b>3D云城</b>','clashHub()','goClash')+
  btn('<img src="'+aircraft(4+Math.min(jetNames.length-1,jetPrice.filter(n=>n<=sealCount()).length))+'"><b>大远征</b>','expHub()','goExp')+
  btn(ic('joy',23)+'<b>游乐场</b>','arcadeHub()','goArcade')+
  btn('<img src="'+pImg+'"><b>养成屋</b>'+(hDot?'<i></i>':''),'havenHub(0)','goHaven')+
  btn(ic(d.claimed?'tick':'mail',23)+'<b>每日</b>'+(!d.claimed&&dailyReady()?'<i></i>':''),'dailyPage()','goToday')+'</div>'
}
function dailyPage(){
 job=quiz=null;let d=daily(),ready=dailyReady(),date=new Date()
 page('daily',bar('每日邮袋','home()',pill(ic('star',16)+sealCount(),'gold'))+
 '<div class="scroll"><section class="paper flightpaper"><div class="miniHero"><b>'+(date.getMonth()+1)+' 月 '+date.getDate()+' 日 · '+diffNames[P.diff??0]+'难度</b></div>'+
 '<div class="row"><h2>今日委托</h2><label>已领 '+saga.seals+' 天</label></div>'+
 orders().map(([sign,name,detail,count,need,go])=>'<div class="orderRow"><div class="mark">'+sign+'</div><div class="grow"><b>'+name+'</b><small>'+detail+'</small><div class="loadline"><u style="width:'+Math.min(100,count/need*100)+'%"></u></div></div>'+btn(count>=need?ic('tick',16)+' 完成':count+' / '+need+' '+ic('next',14),go,'small '+(count>=need?'checked':''))+'</div>').join('')+
 btn(d.claimed?'今日已领取':ready?'收取邮袋 · +1 星章':'集齐三项可领邮袋','takeMail()','action '+(ready?'shine':''),d.claimed||!ready?'disabled':'')+
 '<p class="note centerNote">每天 1 枚星章、80 金币和 50 经验。<br>轻松模式下每日任务目标更轻量，碎片时间即可领奖。</p></section>'+planePreview()+'</div>',home,'m14')
}
function takeMail(){
 let d=daily();if(d.claimed||!dailyReady())return
 d.claimed=true;P.money+=Math.round(80*(typeof nurtureCoinMul==='function'?nurtureCoinMul():1))
 if(typeof grantGrowth==='function')grantGrowth(50,3);else P.xp+=50
 saga.seals++;unlockCraft();save();dailyPage();rewardWindow('今日委托完成','金币 +80　·　经验 +50　·　云莓 +3')
}
function quickSet(t){
 let lv=dailyLevel()
 let list=(t==='v'&&typeof pickExamVocabQuizzes==='function')?pickExamVocabQuizzes(curExamKey(),lv,5):(t==='f'&&typeof pickExamGates==='function')?pickExamGates(curExamKey(),lv,5):shuffleDue(banks[t],lv,5)
 startStudy(list,'daily')
}
function planePreview(){
 let s=sealCount(),k=jetPrice.findIndex(p=>s<p),done=k<0
 if(done)k=jetNames.length-1
 return btn('<img src="jet'+k+'.png"><span><small>'+(done?'18 架限定邮机全部集齐！':'下一架邮机 · 星章 '+s+' / '+jetPrice[k])+'</small><b>'+jetNames[k]+' · '+planePerks[k+4][0]+'</b><div class="loadline"><u style="width:'+Math.min(100,100*s/jetPrice[k])+'%"></u></div></span>'+ic('next'),'fleet()','fleetPreview')
}
function unlockCraft(){jetPrice.forEach((n,i)=>{if(sealCount()>=n&&!P.owned.includes(4+i))P.owned.push(4+i)})}
function rewardWindow(h,s){
 let k=jetPrice.indexOf(sealCount()),newJet=k>=0
 fx('win')
 modal('<div class="reward centerNote">'+cap('星章 +1　·　累计 '+sealCount())+'<h2>'+h+'</h2>'+
 (newJet?'<img src="jet'+k+'.png"><h3>获得 '+jetNames[k]+'</h3><p class="note">'+planePerks[k+4][0]+'：'+planePerks[k+4][1]+'</p>':'<div class="bigStar">'+ic('star',72)+'</div>')+
 '<p>'+s+'</p>'+ (newJet?btn('装备新邮机','mountJet('+(k+4)+')'):'')+
 btn(newJet?'稍后装备':'收下奖励','closePop()',newJet?'textbtn':'action')+'</div>')
}
function mountJet(k){if(!P.owned.includes(k))return;P.skin=k;save();closePop();notice('已装备 '+skins[k][0])}
function fleet(){
 unlockCraft()
 page('fleet',bar('远征机库','hangar()',pill(ic('star',16)+sealCount(),'gold'))+
 '<div class="scroll"><div class="paper"><h3>收集星章，解锁 18 架传奇邮机</h3><p class="note">每完成一程远征、领取每日邮袋、达成航校每 10 课或全真模考里程碑均可获得星章。点击已解锁邮机即可装备并启用专属单机特技。</p><div class="fleetGrid">'+
 jetNames.map((name,i)=>btn('<img src="jet'+i+'.png"><strong>'+name+'</strong><small class="perkTag">'+planePerks[i+4][0]+'</small><small>'+(P.skin===4+i?'已装备':P.owned.includes(i+4)?'点击装备':ic('lock',13)+' '+jetPrice[i]+' 星章')+'</small>','pickCraft('+(4+i)+')','craft '+(!P.owned.includes(i+4)?'dim':P.skin===i+4?'wear':''))).join('')+
 '</div>'+btn('前往大远征','expHub()','action shine')+btn('今日委托','dailyPage()','textbtn')+'</div></div>',hangar,'m11')
}
function pickCraft(k){if(!P.owned.includes(k))return notice('再集 '+(jetPrice[k-4]-sealCount())+' 枚星章即可解锁（'+planePerks[k][0]+'）');mountJet(k);fleet()}
const perks3=[
 ['shield','防雷斗篷','飞行时抵消第一次伤害'],
 ['clock','缓速仪','词门的选择时间增加 25%'],
 ['bolt','破甲弹','首领开局少一层护盾'],
 ['heart','应急药箱','立即恢复两点耐久，上限六点'],
 ['card','校对笔','拼写或组句自动填入第一块'],
 ['learn','排除镜','每道选择题排除一个干扰项'],
 ['coin','赏金信封','后续每站通关金币翻倍'],
 ['star','幸运星','非首领关的达标要求降低一题'],
 ['mag','引力场','隔壁航道上的金币也能收集'],
 ['retry','备用引擎','下一次失败不消耗耐久'],
 ['trophy','连击徽章','飞行穿对词门时每道额外 +2 金币'],
 ['wave','电报译码器','电报听辨局自动锁定首个信息块'],
 ['wrench','排雷透视镜','语法排雷坊自动排除一段无错句'],
 ['hourglass','沙漏增幅器','完美过站额外奖励 +15 金币与 +10 经验'],
 ['gift','空投信标','首领战胜利额外加发 45 金币'],
 ['radar','王牌星盘','首领战与急速穿云达标要求再降 1 道（最低 2 道）']
]
const hasItem=k=>!!saga.cur?.perks.includes(k)
function expHub(){
 job=quiz=null;let x=saga.cur,m=expMap(),loop=Math.floor(saga.cleared/expeditions)+1
 let progress=saga.cleared%expeditions
 page('expHub',bar('大远征','home()',btn(ic('star',16)+sealCount(),'fleet()','pill gold'))+
 '<div class="scroll">'+
 (typeof examBannerHtml==='function'?examBannerHtml('expHub()'):'')+
 '<section class="paper flightpaper">'+
 '<div class="expHero"><span>第 '+loop+' 周目　·　'+sectors[sector()]+'　·　'+diffNames[P.diff??0]+'</span></div>'+
 '<div class="row"><h2>'+chapters[m]+'</h2><label>航程 '+(progress+1)+' / '+expeditions+'</label></div>'+
 '<p class="note">'+(x?'已通过 '+x.step+' / 7 站　·　耐久 '+x.life+'　·　强化 '+x.perks.length:'融合游乐场射击、跳跳岛、翻翻乐、分拣台与飞行共 12 种站点玩法！')+'</p>'+
 '<div class="loadline"><u style="width:'+((progress%perSector+(x?.step||0)/7)/perSector*100)+'%"></u></div>'+
 btn(ic('plane',22)+(x?'继续远征':'出发探险')+ic('next',18),'expRoad()','action shine')+
 '<div class="twoSmall">'+btn(ic('map',18)+'远征图鉴','expAtlas()','textbtn')+btn(ic('joy',18)+'云海游乐场','arcadeHub()','textbtn')+'</div></section>'+
 planePreview()+
 '<div class="paper list">'+cap('互动工坊挑战')+miniMenu()+'</div></div>',home,mapArt[m])
}
function expHelp(){
 modal('<div class="row"><h2>远征手册 5.0</h2>'+circ('close','closePop()','关闭')+'</div><p>每周目 6 大航区共 144 程（1,008 站），路线融合热气球射击、猫咪跳跳岛、邮票翻翻乐、空港分拣台、5 款互动工坊及云海飞行。每过第 1、3、5 站任选 1 件强化遗物，第 3 站触发「云海营地奇遇」。</p><p>当前为<b>'+diffNames[P.diff??0]+'模式</b>（初始耐久 '+expInitLife()+' 点）。耗尽时退回最近营地满耐久重来，完成整程奖励 1 枚星章。</p>'+btn('知道了','closePop()'))
}
function expAtlas(){
 let n=saga.cleared%expeditions
 page('expHub',bar('远征图鉴','expHub()',pill(ic('flag',16)+saga.cleared))+'<div class="scroll"><div class="paper">'+cap('第 '+(Math.floor(saga.cleared/expeditions)+1)+' 周目 · 已完成 '+n+' / '+expeditions+' 程')+
 sectors.map((s,i)=>'<div class="atlasPart"><div class="row"><h3>'+s+'</h3><b>'+clamp(n-perSector*i,0,perSector)+' / '+perSector+'</b></div><div class="seals seals12">'+Array.from({length:perSector},(_,k)=>'<span class="'+(i*perSector+k<n?'win':i*perSector+k===n?'on':'')+'">'+(i*perSector+k<n?ic('tick',13):k+1)+'</span>').join('')+'</div></div>').join('')+
 '<p class="note">累计通过 '+saga.ttl+' 站 · 完美通关 '+saga.perfect+' 站</p>'+btn('继续远征','expRoad()')+'</div></div>',expHub,'m13')
}
function ensureExp(){
 if(!saga.cur)saga.cur={step:0,life:expInitLife(),perks:[],best:0,pending:null,attempt:0,history:[],eventDone:false}
 save();return saga.cur
}
function optionsAt(x){
 let idx=x.step,seed=saga.cleared*7793+idx*3871+997,random=matchShuffle(seed)
 if(idx===6)return ['boss']
 let plan=matchShuffle((saga.cleared+1)*17989)
 let pPool=['balloon','hopper','flip','sorter','spell','link','sort','air',...(PROOFS.length?['proof']:[])]
 let sPool=['v','w','r','mix',canHear()?'d':'v','air','balloon','hopper','sorter',...(TELE.length?['tele']:[])]
 let primary=plan(pPool),secondary=plan(sPool)
 let first=primary[idx%primary.length],other=secondary[idx%secondary.length]
 if(!saga.cleared&&idx===0)return ['balloon','hopper']
 if(first===other)other=idx%2?'flip':'v'
 return random([first,other])
}
function mission(type,x=saga.cur){
 let s=sector(),df=P.diff??0,boss=type==='boss',air=boss||type==='air',link=type==='link',flip=type==='flip',mini=!!miniLabels[type]
 let num=boss?6+Math.floor(s/2):air?4+Math.floor(s/2):link||flip?6:type==='balloon'||type==='hopper'?6:type==='sorter'?8:type==='sort'||type==='tele'?3+Math.floor(s/2):type==='r'?3+Math.floor(s/3):5+Math.floor(s/2)
 let rawNeed=boss?num-(s>=4?1:2)-(+hasItem(2))-(+hasItem(15)):num-(s<2&&num>4?2:1)-(+hasItem(7))-(air?+hasItem(15):0)
 let need=df===0?Math.max(1,Math.floor(rawNeed*.68)):df===1?Math.max(2,rawNeed-1):Math.max(2,rawNeed)
 return {type,level:expLev(),num,need,boss,air,link,flip,mini,m:expMap(),apex:boss?expApex():null}
}
function targetInfo(t){
 let d=mission(t)
 return d.flip?'配对消除 '+d.need+' / '+d.num+' 组邮票':d.link?'首次配对 '+d.need+' / '+d.num+' 组':t==='balloon'?'击中目标气球 '+d.need+' / '+d.num+' 波':t==='hopper'?'踏云跃升 '+d.need+' / '+d.num+' 层':t==='sorter'?'准确分拣 '+d.need+' / '+d.num+' 件包裹':d.air?'穿对 '+d.need+' / '+d.num+' 道门':'答对 '+d.need+' / '+d.num+' 题'
}
function expRoad(){
 job=quiz=null
 let x=ensureExp(),m=expMap(),boss=x.step===6,ap=expApex()
 if(x.pending)return chooseBoost()
 let bossName=ap!=null?'秘境首领 · '+apexBosses[ap][1]:(m<3?'雷云王':seas[m-3][2])
 let bossIcon=ap!=null?apexBosses[ap][0]:realm(m)
 page('expRoad',bar('第 '+(saga.cleared%expeditions+1)+' 程','expHub()',btn(ic('book',16)+' 规则','expHelp()','pill'))+
 '<div class="scroll">'+
 '<div class="pathTitle"><small>'+sectors[sector()]+'　·　'+diffNames[P.diff??0]+'模式</small><h2>'+chapters[m]+'</h2>'+
 '<div class="pill">'+ic('heart',16)+' 耐久 '+x.life+'　·　第 '+(x.step+1)+' / 7 站</div></div>'+
 '<div class="expSky"><svg viewBox="0 0 300 100" preserveAspectRatio="none"><path d="M20 73 Q65 15 107 55 T195 55 T280 33" stroke="#fff4ca" stroke-width="3" stroke-dasharray="5 5" fill="none"/></svg>'+
 [[7,73],[21,44],[36,55],[50,75],[65,55],[78,32],[93,33]].map(([l,t],i)=>'<span style="left:'+l+'%;top:'+t+'%" class="'+(i===x.step?'flyHere':i<x.step?'wonNode':'')+'">'+(i===x.step?'<img src="'+currentPlane()+'">':i<x.step?ic('tick',18):i===6?ic('bolt',15):i+1)+'</span>').join('')+
 '</div><div class="paper stages">'+cap(boss?'最后一站 · '+bossName:'二选一趣味路线 · 完成任一项过站')+
 (x.step===3&&!x.eventDone?btn(ic('gift',20)+' <b>营地奇遇：云海漂流信箱</b>'+ic('next',16),'campEvent()','soft active','style="margin-bottom:8px"'):'')+
 optionsAt(x).map((t,i)=>btn((boss?'<img src="'+bossIcon+'">':'<i class="disc d'+(i?3:1)+'">'+ic(tagIco[t]||'card',24)+'</i>')+'<span><b>'+tags[t]+'</b><small>'+targetInfo(t)+'</small></span>'+ic('next',20),"launchMission('"+t+"')",'roadPick '+(boss?'bossPick':''))).join('')+
 '<div class="gearList">'+(x.perks.length?x.perks.map(k=>btn(ic(perks3[k][0],15)+perks3[k][1],'showItem('+k+')','gearToken')).join(''):'第 1、3、5 站通关后可选强化')+'</div>'+supplyLink(x)+'</div>'+
 '<div class="checkpoint">'+ic('tick',16)+' 过站自动保存　·　下次可继续</div></div>',expHub,mapArt[m])
}
function campEvent(){
 let x=saga.cur;if(!x||x.step!==3||x.eventDone)return
 modal('<div class="row"><h2>'+ic('gift',22)+' 云海营地奇遇</h2>'+circ('close','closePop()','关闭')+'</div>'+
 '<p>中途营地的云层里飘来一只古老的黄铜信筒，你可以选择一种处置方式：</p>'+
 btn(ic('heart',20)+' 休整检修 · 恢复 1 点耐久与 25 金币','resolveCamp(0)','soft')+
 btn(ic('star',20)+' 拆封遗物 · 花 40 金币换取随机强化','resolveCamp(1)','soft active'))
}
function resolveCamp(choice){
 let x=saga.cur;if(!x||x.eventDone)return
 if(choice===1){
  if(P.money<40)return notice('金币不足 40，可选择免费休整检修')
  let rest=perks3.map((_,i)=>i).filter(i=>!hasItem(i)&&i!==3)
  if(!rest.length)return notice('已拥有全部强化，请选择休整检修')
  let pick=shuffle(rest)[0]
  P.money-=40;x.perks.push(pick);x.eventDone=true;save();closePop();fx('win');expRoad();notice('获得奇遇遗物：'+perks3[pick][1])
 }else{
  x.life=Math.min(6,x.life+1);P.money+=25;x.eventDone=true;save();closePop();fx('good');expRoad();notice('营地休整：耐久 +1，金币 +25')
 }
}
function showItem(k){notice(perks3[k][2])}
function chooseBoost(){
 let x=saga.cur
 page('expHub',bar('空投补给','expHub()',pill(ic('heart',16)+x.life))+
 '<div class="scroll"><div class="paper flightpaper"><div class="miniHero"></div>'+cap('选择一种强化 · 本程有效')+
 x.pending.map(i=>btn('<b class="disc d'+i%5+'">'+ic(perks3[i][0],21)+'</b><span>'+perks3[i][1]+'<small>'+perks3[i][2]+'</small></span>'+ic('next',18),'useBoost('+i+')','entry')).join('')+'</div></div>',expHub,mapArt[expMap()])
}
function useBoost(k){
 let x=saga.cur;if(!x?.pending?.includes(k))return
 x.perks.push(k);if(k===3)x.life=Math.min(6,x.life+2)
 x.pending=null;save();fx('good');expRoad()
}

function launchMission(type){
 let x=saga.cur
 if(!x||x.pending||!optionsAt(x).includes(type))return
 let a=mission(type)
 if(a.air){
  let cards=typeof pickExamGates==='function'?pickExamGates(curExamKey(),a.level,a.num):[]
  if(!cards.length){
   let kinds=[2,1,0]
   for(let k=0;k<a.num;k++){
    let kind=kinds[(k+saga.cleared)%3]
    cards.push(shuffleDue(LEX.filter(q=>(q.kind||0)===kind),a.level,1,cards)[0])
   }
  }
  let useBreeze=!a.boss&&(P.diff??0)===0&&x.step%2===1
  job={exp:a,n:a.m*5+1,chapter:a.m,variant:a.boss?'boss':useBreeze?'breeze':'rings',lanes:useBreeze?2:3,leg:0,score:0,good:0,gold:0,chain:0,maxCombo:0,shield:hasItem(0)||x.attempt>=2,mag:hasItem(8),hp:maxHearts(),maxHp:maxHearts(),gates:a.num,flightWords:cards,answered:[],hits:0,boss:a.boss,apex:a.apex,gateNeed:a.need}
  applyPlaneStart(job)
  fly();return
 }
 if(a.mini)return miniStart(type,a.level,a,'exp')
 let list=[]
 for(let k=0;k<a.num;k++){
  let part=type==='mix'?'vrwvdwr'[k%7]:type
  if(part==='d'&&!canHear())part='v'
  if(part==='v'&&typeof pickExamVocabQuizzes==='function')list.push(pickExamVocabQuizzes(curExamKey(),a.level,1,list)[0])
  else list.push(shuffleDue(banks[part],a.level,1,list)[0])
 }
 job=null;quiz={list,at:0,score:0,type:'exp',answers:[],exp:a};showQuestion()
}
function expAbort(){
 let action=job?.exp?'resumeFlight()':typeof resumeArcadeGame==='function'&&arcGame?'resumeArcadeGame()':'closePop()'
 modal('<h2>返回航线？</h2><p>已经过关的站点和强化都会保留，当前这一站需要重新挑战。</p>'+btn('继续挑战',action)+btn('返回航线','expRoad()','textbtn'),()=>{if(job?.exp)resumeFlight();else if(typeof resumeArcadeGame==='function'&&arcGame)resumeArcadeGame();else closePop()})
}
function finishExp(a,score,logs=[],loot=0){
 let x=saga.cur;if(!x||x.pending)return
 let ok=score>=a.need, final=ok&&a.boss, title=ok?'站点通过':'差 '+(a.need-score)+(a.air?' 道门':a.link||a.flip?' 组':' 题'),message='',money=0
 if(ok){
  x.step++;x.attempt=0
  if(x.step>x.best){
   let perfBonus=score>=a.num&&hasItem(13)?15:0,bossBonus=a.boss&&hasItem(14)?45:0
   let cMul=typeof nurtureCoinMul==='function'?nurtureCoinMul():1
   money=Math.round(((((a.boss?90:25)+loot)*(hasItem(6)?2:1))+perfBonus+bossBonus)*cMul)
   P.money+=money
   let baseExp=(a.boss?70:18)+(score>=a.num&&hasItem(13)?10:0)
   if(typeof grantGrowth==='function')grantGrowth(baseExp,a.boss?3:1);else P.xp+=baseExp
   x.best=x.step;saga.ttl++;if(score>=a.num)saga.perfect++
   if([1,3,5].includes(x.step)){
    let rest=perks3.map((_,i)=>i).filter(i=>!hasItem(i)&&!(i===3&&x.life>=6))
    x.pending=shuffle(rest).slice(0,3)
   }
  }
  if(final){
   saga.cleared++;saga.cur=null;unlockCraft()
   title=saga.cleared%expeditions===0?'整周目 144 程大满贯！':a.apex!=null?'秘境首领护盾击破！':'首领护盾击破'
   let item=jetPrice.indexOf(sealCount())
   message=item>=0?'星章 +1　·　解锁 '+jetNames[item]:'星章 +1　·　下一站 '+chapters[expMap()]
  }else message=x.pending?'空投抵达，选择一件强化':x.step===3?'已抵达中途营地，可触发营地奇遇':'进度已保存，可继续选路'
 }else{
  x.attempt++
  if(hasItem(9)){x.perks=x.perks.filter(k=>k!==9);message='备用引擎生效，耐久不变'}
  else{
   x.life--
   message='耐久 −1　·　还剩 '+x.life+' 点'
   if(!x.life){x.life=expInitLife();x.step=x.step>=3?3:0;message='已回营补满耐久，从第 '+(x.step+1)+' 站出发'}
  }
  if(x.attempt>=2&&a.air)message+='　·　下次附赠护盾'
 }
 save();fx(ok?'win':'bad')
 job=quiz=null
 let bossPic=a.apex!=null?apexBosses[a.apex][0]:realm(a.m)
 page('debrief',sparkle()+'<div class="scroll"><div class="paper report">'+cap(chapters[a.m]+' · '+tags[a.type])+
 (a.boss?'<img class="chiefPic" src="'+bossPic+'">':'')+
 '<h2>'+title+'</h2><p class="target">'+(a.link||a.flip?'配对成功':a.air?'穿对词门':'达成')+' '+score+' / '+a.num+'　·　目标 '+a.need+'</p>'+
 '<p>'+message+'</p>'+(money?pill(ic('coin',16)+' +'+money):'')+
 btn(final?'开启下一程':ok?x.pending?'选择强化':'前往下一站':'重新选路','expRoad()','action shine')+
 btn(final?'查看远征机库':'返回远征营地',final?'fleet()':'expHub()','textbtn')+corrections(logs)+'</div></div>',expHub,mapArt[a.m])
}
function expStudyEnd(){
 let z=quiz
 if(z.type==='exp')return finishExp(z.exp,z.score,z.answers)
 if(z.type==='daily'){
  P.money+=z.score*3;save()
  page('debrief','<div class="scroll"><div class="paper report">'+cap('今日委托')+'<h2>答对 '+z.score+' / '+z.list.length+' 题</h2>'+btn('查看今日委托','dailyPage()')+corrections(z.answers)+'</div></div>',dailyPage,'m9')
 }
}
function quitDaily(){modal('<h2>返回今日委托？</h2><p>已答的题目会计入今天的进度。</p>'+btn('继续作答','closePop()')+btn('返回委托','dailyPage()','textbtn'))}

function supplyLink(x){
 if(x.spent)return '<div class="shopDone">'+ic('tick',15)+' 本程已补给</div>'
 return btn(ic('hangar',18)+' 途中商店　'+ic('coin',15)+P.money+ic('next',16),'supplyShop()','shopDoor')
}
const stock=[[3,65],[0,110],[1,145],[2,175],[12,185],[5,210],[7,245],[15,270]]
function supplyShop(){
 let x=saga.cur;if(!x||x.spent)return
 modal('<div class="row"><h2>途中商店</h2>'+circ('close','closePop()','关闭')+'</div>'+
 '<p class="note">每程可选购一次。所有强化本程有效。</p>'+cap('持有金币 '+P.money)+
 stock.map(([k,c])=>btn('<b class="disc d'+(k%5)+'">'+ic(perks3[k][0],21)+'</b><span>'+perks3[k][1]+'<small>'+perks3[k][2]+'</small></span><b class="cost">'+(hasItem(k)?'已获得':ic('coin',16)+c)+'</b>','orderItem('+k+')','entry',hasItem(k)?'disabled':'')).join(''))
}
function orderItem(k){
 let x=saga.cur,p=stock.find(([n])=>n===k)
 if(!x||x.spent||!p||hasItem(k))return
 if(k===3&&x.life>=6)return notice('耐久已满')
 if(P.money<p[1])return notice('还差 '+(p[1]-P.money)+' 金币')
 modal('<h2>'+perks3[k][1]+'</h2><p>'+perks3[k][2]+'。花费 '+p[1]+' 金币并用掉本程的补给机会。</p>'+btn('购买并装备','buySupply('+k+')')+btn('返回商店','supplyShop()','textbtn'))
}
function buySupply(k){
 let x=saga.cur,p=stock.find(([n])=>n===k)
 if(!x||x.spent||!p||hasItem(k)||P.money<p[1])return
 P.money-=p[1];x.spent=true;x.perks.push(k);if(k===3)x.life=Math.min(6,x.life+2)
 save();expRoad();fx('good')
}
