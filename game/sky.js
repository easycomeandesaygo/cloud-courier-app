'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)]
const native=window.Native, root=$('#screen'), popup=$('#modal'), art=$('#art')
const safeTop=native?.topInset?.()||0
document.documentElement.style.setProperty('--safe',safeTop+'px')
const mapArt=['map','dusk','night'], chapters=['晴风群岛','暮色云庭','极光之境']
const stageNames='风车邮局 灯塔来信 潮音海湾 浮桥速递 雷云初遇 枫林驿站 暮鼓回廊 飞鹤山道 天灯追逐 赤霞风暴 雪夜来客 星轨山巅 极光电台 月下观测站 终焉之眼'.split(' ')
const stories=['风把邮袋吹散了！把第一封信送回风车邮局吧。','守塔人等着一封回信。顺风二选一航道上飘满了金币！','潮声盖住了电台，仔细听清信里的数字。','浮桥开启追风加速环，穿过风环全速冲刺！','雷云王堵住航道！选对词门，击散它的护盾。','山间第一片红叶到了，给驿站捎去一封秋信。','顺着山谷暖风收集彩虹金币，留意近义词门。','跟着鹤群越过山脊，收集补给从容选词。','穿过万盏天灯间的加速风环，把愿望投进云上邮筒。','雷云王追来了！用星芒光束击破它的护盾。','暴雪封山，只有你的飞机能抵达雪镇。','雪夜顺风金币航道开放，轻松补给再出发。','穿过极光干扰，收听远方的无线电。','借助月下加速风环冲破云层，别把推断当成事实。','冲进风暴之眼，为三座空港打通最后的航线！']
for(let [map,name,boss,names,story] of seas){mapArt.push(map);chapters.push(name);stageNames.push(...names.split(' '));stories.push(...story.split('|'))}
const lastStage=stageNames.length
const banks={r:READ,v:WORD,w:WRITE,d:RADIO,f:LEX},labels={r:'阅读',v:'词汇',w:'写作',d:'听力',f:'词门'},pool=Object.values(banks).flat(),byId=Object.fromEntries(pool.map(q=>[q.id,q]))
const skins=[['赤焰号',0,0],['碧海号',165,80],['紫罗兰',265,180],['金翼号',38,320],...jetNames.map(n=>[n,0,0])]
const planePerks=[
 ['均衡巡航','标准飞行手感，零数值修正'],
 ['海风金币','单机起飞自带 4 枚海风金币'],
 ['紫电经验','单机答题经验额外 +20%'],
 ['金翼赏金','单机词门命中额外 +1 金币'],
 ['樱风祝福','单机起飞自带 6 枚金币'],
 ['顺流滑翔','单机词门接近时间宽裕 8%'],
 ['夜蝶充能','单机每 5 连击自动充能护盾'],
 ['青岚磁吸','单机常驻邻道金币磁力吸收'],
 ['时翼沙漏','单机时缓沙漏持续时间延长 50%'],
 ['锦鲤吉运','单机航线结算金币额外 +15%'],
 ['极冰护盾','单机起飞额外附赠防雷护盾'],
 ['赤鸾涅槃','单机首次耗尽生命时紧急修复 1 心'],
 ['曜星领航','单机起飞自带护盾与 8 枚金币'],
 ['茗风清心','单机词门接近时间宽裕 12%'],
 ['砂金猎手','单机词门命中额外 +2 金币'],
 ['花语复苏','单机每 4 连击自动充能护盾'],
 ['潜鲸深潜','单机起飞自带护盾与邻道磁力'],
 ['雷霆破甲','单机首领战开局削减 1 层护盾'],
 ['圣冕荣光','单机通关金币 +25% 且自带护盾'],
 ['司南校准','单机首领削盾 1 层且时间宽裕 10%'],
 ['极夜星芒','单机每 4 连击充能护盾且词门 +2 金币'],
 ['皇家特快','单机自带护盾、磁力与通关金币 +30%']
]
const diffNames=['轻松','标准','王牌']
const diffTitles=['轻松模式 · 5心护盾 · 穿错门不扣心 · 词义提示','标准模式 · 4心容错 · 适中航速 · 免费助攻','王牌模式 · 3心紧凑高速 · 结算金币经验 +35%']
const activePerk=()=>P.perkOn!==false?P.skin:0
const maxHearts=()=>[5,4,3][P.diff??0]
const init={money:0,xp:0,diff:0,exam:'all',stars:{},owned:[0],skin:0,log:{},progress:{},drafts:{},history:[],music:true,sfx:true,haptic:true,perkOn:true,slow:false,days:{},best:0,favs:[],mocks:[],lexOk:{},arcPlays:0}
let P=init
try{P={...init,...JSON.parse(localStorage.getItem('courier1')||'{}')}}catch(e){}
if(![0,1,2].includes(P.diff))P.diff=0
if(!Array.isArray(P.favs))P.favs=[]
if(!Array.isArray(P.mocks))P.mocks=[]
if(!P.lexOk||typeof P.lexOk!=='object')P.lexOk={}
const save=()=>{try{localStorage.setItem('courier1',JSON.stringify(P))}catch(e){notice('存储空间不足，进度未保存')}}
const pad=n=>String(n).padStart(2,'0'), day=()=>new Date().toDateString(), rank=()=>Math.floor(P.xp/100)+1
const starCount=()=>Object.values(P.stars).reduce((a,b)=>a+b,0)
const unlocked=()=>Math.min(lastStage,Object.keys(P.stars).length+1)
const shuffle=arr=>{let a=arr.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(label,go,cls='action',extra='')=>'<button class="'+cls+'" onclick="'+go+'" '+extra+'>'+label+'</button>'
const circ=(n,go,title)=>btn(ic(n),go,'circle','aria-label="'+title+'"')
const pill=(s,k='')=>'<span class="pill '+k+'">'+s+'</span>'
const funds=()=>pill(ic('coin',19)+P.money,'funds')
const bar=(title,back='home()',end=funds())=>'<header>'+circ('back',back,'返回')+'<h2>'+title+'</h2>'+end+'</header>'
const cap=s=>'<div class="cap">'+s+'</div>'
const stars=n=>'<div class="stars">'+[1,2,3].map(i=>'<span class="'+(n>=i?'lit':'')+'">'+ic('star',21)+'</span>').join('')+'</div>'
const avatar='<img class="avatar" src="cat.webp">'
const music=new Audio('theme.mp3');music.loop=true;music.volume=.36
let ctx,played=false,backAction=()=>{},modalAction=null,current='',timer,flight=null,job=null,quiz=null,chosen=0,section=1,speech=null,activePage='',activeTalk=null,which=0
function audioPower(){
 if(!played||!P.music||document.hidden||['speaking','essay','quiz','debrief','duel','mockQuiz'].includes(current))music.pause()
 else if(music.paused)music.play().catch(()=>{})
}
function buzz(kind=0){if(P.haptic!==false)native?.haptic?.(kind)}
function fx(kind='tap'){
 if(kind==='bad')buzz(2);else if(kind!=='wind')buzz(kind==='tap'?0:1)
 if(!P.sfx||!played)return
 try{
 ctx=ctx||new AudioContext();if(ctx.state==='suspended')ctx.resume()
 let f={good:[660,990],bad:[210,115],coin:[1220,1530],tap:[480],win:[525,660,780,1050],wind:[240,340,440],chrono:[580,860,1160],shoot:[880,1320],jump:[420,680,920]}[kind]||[440]
 f.forEach((hz,i)=>{let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*(kind==='coin'||kind==='shoot'?.044:.085)
 o.frequency.value=hz;o.type=kind==='bad'?'triangle':'sine';o.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.072,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+(kind==='tap'?.07:.22));o.start(t);o.stop(t+.25)})
 }catch(e){}
}
document.addEventListener('pointerdown',e=>{if(!played){played=true;audioPower()}if(e.target.closest('button'))fx()},{passive:true})

function silence(){
 if(speech){if($('#playLabel'))$('#playLabel').textContent="重新播放";speech=null;native?.hush();window.speechSynthesis?.cancel()}
}
function page(name,html,back=home,bg='map'){
 clearInterval(timer);silence();closePop()
 if(current==='speaking'&&name!=='speaking'){endTalk()}
 if(flight&&name!=='flight'){cancelAnimationFrame(flight.frame);flight=null}
 if(typeof stopArcadeLoop==='function'&&!['arcBalloon','arcHopper','arcFlip','arcSorter'].includes(name))stopArcadeLoop()
 if(typeof stopClashLoop==='function'&&name!=='clash')stopClashLoop()
 current=name;backAction=back;root.className=name;$('#scene').dataset.screen=name;art.className=bg
 art.style.backgroundImage='url('+bg+'.webp)';root.innerHTML=html;root.scrollTop=0
 native?.barColor(bg==='cover'?'#037fb3':bg==='night'?'#0e2552':bg==='dusk'?'#513451':'#095583')
 audioPower()
}
function modal(body,onDismiss=closePop){
 popup.innerHTML='<div class="shade" onclick="dismiss()"></div><section class="paper modal">'+body+'</section>';modalAction=onDismiss
}
function closePop(){popup.innerHTML='';modalAction=null}
function dismiss(){(modalAction||closePop)()}
let toastTime
function notice(s){let el=$('#toast');el.textContent=s;el.className='on';clearTimeout(toastTime);toastTime=setTimeout(()=>el.className='',2450)}
function gameBack(){if(modalAction)dismiss();else backAction()}
function gamePause(){
 music.pause();silence()
 if(typeof netPause==='function'&&netPause())return
 if(current==='flight'&&!modalAction)pauseFlight()
 if(typeof pauseArcadeGame==='function')pauseArcadeGame()
 if(current==='speaking'&&activeTalk?.state==='recording')native?.finish()
}
window.addEventListener('pageshow',audioPower)
document.addEventListener('visibilitychange',()=>{if(document.hidden)gamePause();else{if(typeof netResume==='function')netResume();audioPower()}})
window.addEventListener('keydown',e=>{if(e.key==='Escape')gameBack()})
function leave(){modal('<h2>结束今天的飞行？</h2><p>进度已保存在本机。</p>'+btn('留在空港','closePop()')+btn('退出游戏','native?.quit();closePop()','textbtn'))}
function sparkle(n=15){
 return '<div class="sparks">'+Array.from({length:n},(_,i)=>'<i style="left:'+Math.random()*98+'%;animation-duration:'+(4+Math.random()*5)+'s;animation-delay:-'+Math.random()*8+'s"></i>').join('')+'</div>'
}
const cardOf=id=>byId[id]||(typeof examCardById==='function'?examCardById(id):null)
const pending=()=>Object.keys(P.log).filter(id=>cardOf(id)&&P.log[id].box!=null&&P.log[id].box<3)
const due=()=>pending().filter(id=>P.log[id].due<=Date.now())
function home(){
 job=null;quiz=null
 const n=unlocked(),d=due().length+miniDues().length,df=P.diff??0
 let st=P.store||{},logged=!!st.token,pLbl={wechat:'微信',qq:'QQ',pass:'通行证'}[st.provider]||'在线'
 let eb=typeof curExamBook==='function'?curExamBook():{pill:'全词库',sub:'四六级 · 雅思全词库版'}
 page('home',sparkle()+
 '<div class="hud">'+btn(avatar+'<span>Lv.'+rank()+'<b><i style="width:'+P.xp%100+'%"></i></b></span>','stats()','rank')+'<div class="grow"></div>'+btn(ic('radar',20),'mockHub()','circle','aria-label="全真模考"')+btn(ic('trophy',21),'arcadeIntro()','circle trophy','aria-label="无尽飞行"')+funds()+circ('gear','settings()','设置')+'</div>'+
 '<button class="cadpaBadge" onclick="cadpaModal()">12+<small>适龄提示</small></button>'+
 '<button class="acctBadge" onclick="'+(logged?'accountCenter()':'loginModal()')+'"><i class="dot '+(logged?'':'off')+'"></i>'+(logged?pLbl+' · #'+esc(st.uid):'微信 / QQ 登录')+'</button>'+
 '<div class="logo"><small>✦ &nbsp; SKY COURIER 9.0 &nbsp; ✦</small><h1><span>云海</span><span>信使</span></h1><div><b></b> '+esc(eb.sub)+' <b></b></div></div>'+
 homeChallenges()+'<div class="launch">'+
 (!P.examChosen&&typeof examModal==='function'?btn('🎯 备战四级、六级还是雅思？点此选定专属词书 ▸','examModal()','firstExamTip'):'')+
 '<div class="row" style="gap:5px;flex-wrap:wrap;justify-content:center">'+pill(ic('flag',14)+'航线 '+pad(n))+btn('📚 '+esc(eb.pill)+' ▾','examModal()','pill examPill')+btn(ic('shield',14)+diffNames[df]+'难度','diffModal()','pill diffPill dLv'+df)+'</div>'+
 btn(ic('plane',26)+(P.stars[lastStage]?'再战终章':n===1?'开始飞行':'继续飞行')+ic('next',18),'brief('+n+')','action shine')+'</div>'+
 '<nav>'+[['map','航线','world()'],['learn','训练营','training()'],['team','联机','multiplayer()'],['review','错题本','review()'],['hangar','机库','hangar()']].map(([i,t,g])=>btn('<span>'+ic(i,26)+(i==='review'&&d?'<em>'+d+'</em>':'')+'</span>'+t,g,'nav')).join('')+'</nav>'+
 '<div class="healthFooter">抵制不良游戏，拒绝盗版游戏。注意自我保护，谨防受骗上当。适度游戏益脑，沉迷游戏伤身。合理安排时间，享受健康生活。</div>',leave,'cover')
}
function diffModal(returnFn='home()'){
 let df=P.diff??0
 modal('<div class="row"><h2>选择游玩难度</h2>'+circ('close','closePop()','关闭')+'</div>'+
 '<p class="note">随时可切换难度，不影响已有存档与收集进度：</p>'+
 [['轻松模式（推荐）','5 颗心 + 自带护盾 · 穿错词门不扣心 · 飞行显示中文微提示 · 答题达标线 50%','0'],
  ['标准模式','4 颗心容错 · 适中飞行航速 · 过关门槛降低 1 题 · 免费智慧助攻','1'],
  ['王牌模式','3 颗心高速挑战 · 原始硬核门槛 · 通关金币与经验奖励 +35%','2']].map(([t,desc,k])=>
  btn('<div class="grow" style="text-align:left"><b>'+t+'</b><small style="display:block;color:#526e86;font-weight:normal;margin-top:2px">'+desc+'</small></div>'+(df===+k?ic('tick',20):''),"setDiffMode("+k+",'"+returnFn+"')",'entry '+(df===+k?'diffSel':''))).join(''))
}
function setDiffMode(k,returnFn='home()'){
 P.diff=k;save();fx('good');closePop()
 if(returnFn==='settings')settings()
 else if(returnFn.startsWith('brief'))eval(returnFn)
 else if(current==='home')home()
 notice('已切换为「'+diffNames[k]+'模式」')
}
function settings(){
 modal('<div class="row"><h2>飞行与词书设置</h2>'+circ('close','closePop()','关闭')+'</div>'+
 btn('账号与云存档　<b>'+(P.store?.token?({wechat:'微信',qq:'QQ',pass:'通行证'}[P.store.provider]||'')+' #'+esc(P.store.uid):'微信 / QQ 登录')+'</b>'+ic('next',16),'accountCenter()','line')+
 btn('备考词书选择　<b>'+(typeof curExamBook==='function'?curExamBook().pill:'全词库')+'</b>'+ic('next',16),"examModal('settings()')",'line')+
 btn('游玩难度　<b>'+diffNames[P.diff??0]+'模式</b>'+ic('next',16),"diffModal('settings')",'line')+
 [['music','背景音乐'],['sfx','动作音效'],['haptic','触觉震动反馈'],['perkOn','邮机领航特技（仅单机生效）'],['slow','额外慢速 · 航速再降 25%']].map(([k,t])=>btn(t+'<span class="toggle '+(P[k]!==false&&P[k]?'on':'')+'"></span>',"option('"+k+"')",'line')).join('')+
 '<p class="note">涵盖大学英语四级（3,815词）、六级（5,371词）与雅思（4,974+词）共 7,539 个考试大纲词汇，随时可自由切换。</p>'+
 '<div class="row pair">'+btn('玩法说明','guide()','soft')+btn('本地备份码','backupModal()','soft')+'</div>'+
 '<div class="row pair">'+btn('隐私政策',"legalDocModal('privacy')",'soft','style="font-size:12.5px;min-height:36px"')+btn('适龄提示 12+','cadpaModal()','soft','style="font-size:12.5px;min-height:36px"')+'</div>'+
 '<small class="muted">云海信使 9.1.0 · 3D云城争霸精修版 · 四六级·雅思全词库</small>')
}
function option(k){P[k]=!(P[k]!==false&&P[k]);save();audioPower();settings()}
function backupModal(){
 let raw=btoa(unescape(encodeURIComponent(JSON.stringify(P))))
 modal('<div class="row"><h2>存档备份与恢复</h2>'+circ('close','settings()','返回')+'</div>'+
 '<p class="note">复制下方备份码可跨设备迁移进度；粘贴旧备份码可恢复存档。</p>'+
 '<textarea id="saveBox" style="height:120px;font-size:12px">'+esc(raw)+'</textarea>'+
 '<div class="row pair">'+btn('复制备份码','copySave()','soft')+btn('导入并恢复','importSave()','soft active')+'</div>',settings)
}
function copySave(){
 let box=$('#saveBox');if(!box)return
 box.select();navigator.clipboard?.writeText(box.value).then(()=>notice('备份码已复制')).catch(()=>{document.execCommand?.('copy');notice('已选中备份码，可长按复制')})
}
function importSave(){
 let val=$('#saveBox')?.value.trim();if(!val)return notice('请先粘贴备份码')
 try{
  let parsed=JSON.parse(decodeURIComponent(escape(atob(val))))
  if(!parsed||typeof parsed!=='object'||typeof parsed.money!=='number'||!parsed.stars)throw Error('bad')
  P={...init,...parsed};if(P.saga)Object.assign(saga,P.saga);if(P.school)Object.assign(academyState,P.school);if(typeof ensureNurture==='function')ensureNurture();if(typeof ensureClash==='function')ensureClash()
  save();fx('win');closePop();home();notice('存档已成功恢复！')
 }catch(e){notice('备份码格式无效，未改动当前存档')}
}
function guide(){modal('<h2>3D云城争霸与全词库手册 9.0</h2><p><b>🏰 3D 云城争霸（部落建城 + 掠夺 + 塔防）</b>：单指 360° 旋转你的 3D 浮空城堡！点击建筑即可<b>通过背单词建造与升级主堡、金矿、圣水采集器、加农炮、电磁塔与迫击炮</b>，支持自由移动布阵与分享 3D 阵型码；进入<b>掠夺进攻</b>或<b>3D 塔防</b>后，快速识别单词即可源源不断召唤 3D 猫卫、弩手、爆破兵、苍穹圣龙与陨星词咒掠夺金币圣水！</p><p><b>📚 四六级与雅思 7,539 词自选</b>：随时一键切换四级、六级、六级进阶、雅思或全满贯词书，飞行、3D 云城、游乐场与闪卡同步切换。</p><p><b>🐾 灵宠养成与跨网联机</b>：培育五阶进化灵宠伴飞助战，支持微信/QQ云存档、4G/5G 全网快速匹配与 6 位好友房！</p>'+btn('知道了','closePop()'))}
function world(c=Math.floor((unlocked()-1)/5)){
 which=c
 let p=[[25,87],[62,69],[40,50],[67,32],[37,12]]
 let route='<svg class="route" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M25 87 C25 79 62 80 62 69 S40 61 40 50 S67 43 67 32 S37 23 37 12" fill="none" stroke="#fff8d8" stroke-width="1" stroke-dasharray="1 2.3" stroke-linecap="round"/></svg>'
 page('world',bar('航线图','home()',btn(ic('star',17)+starCount()+'/'+(lastStage*3),'journal()','pill gold'))+
 '<div class="chapter">'+(c?circ('back','world('+(c-1)+')','上一章'):'<u></u>')+'<button class="chaplink" onclick="journal()"><small>CHAPTER '+pad(c+1)+' / '+mapArt.length+'</small><h2>'+chapters[c]+' '+ic('map',16)+'</h2></button>'+(c<mapArt.length-1?circ('next','world('+(c+1)+')','下一章'):'<u></u>')+'</div><div class="trail">'+route+p.map(([x,y],i)=>{
 let n=c*5+i+1,open=n<=unlocked(),vTag=i===1?' · 顺风':i===3?' · 风环':''
 return '<button style="left:'+x+'%;top:'+y+'%" class="port '+(open?n===unlocked()?'now':'done':'locked')+'" onclick="brief('+n+')"><b>'+(i===4?'<img src="'+realm(c)+'">':open?pad(n):ic('lock'))+'</b><span>'+stageNames[n-1]+vTag+'</span>'+(P.stars[n]?stars(P.stars[n]):'')+'</button>'}).join('')+'</div>',home,mapArt[c])
}
const canHear=()=>native?native.canSpeak():!!window.speechSynthesis
const plan=course
function brief(n){
 if(n>unlocked())return notice('先完成上一条航线')
 let j=plan(n),pk=planePerks[activePerk()]||planePerks[0],vm=variantMeta[j.variant]||variantMeta.cruise,df=P.diff??0;chosen=0
 let ebShort=typeof curExamBook==='function'?curExamBook().short:'全词库'
 modal('<div class="row"><label>航线 '+pad(n)+' · '+chapters[j.chapter]+'</label><div class="row" style="gap:5px">'+btn('📚 '+ebShort+' ▾',"examModal('brief("+n+")')",'small','style="min-height:30px;padding:3px 8px;font-size:12px"')+btn(diffNames[df]+' ▾',"diffModal('brief("+n+")')",'small','style="min-height:30px;padding:3px 8px;font-size:12px"')+circ('close','closePop()','关闭')+'</div></div>'+
 '<div class="briefrow"><img src="'+(j.boss?realm(j.chapter):'cat.webp')+'"><div><h2>'+stageNames[n-1]+'</h2><p>'+stories[n-1]+'</p></div></div>'+
 '<div class="target">'+ic('flag',18)+' '+vm[0]+'　·　答对 '+j.need+'/'+j.types.length+' 题'+(j.boss?'　·　破盾 '+j.gateNeed+'/'+(j.gates*2):'　·　'+j.gates*2+' 道门')+'</div>'+
 '<div class="perkBanner">'+ic(j.variant==='breeze'?'star':j.variant==='rings'?'bolt':'plane',16)+' <b>'+vm[0]+'</b>：'+vm[1]+(activePerk()?'（'+skins[P.skin][0]+'：'+pk[0]+'）':'')+'</div>'+
 cap('选择一件起飞装备')+'<div class="row pair">'+perk(0,'shield','防雷盾',df===0?'双层护盾保障':'抵消首次伤害')+perk(1,'mag','磁力环','吸取邻道金币')+'</div>'+
 btn('立即起飞 '+ic('plane',22),'depart('+n+')','action shine'))
}
function perk(i,name,t,s){return btn(ic(name,27)+'<b>'+t+'</b><small>'+s+'</small>','choose('+i+')','perk '+(!i?'sel':''))}
function choose(i){chosen=i;$$('.perk').forEach((el,k)=>el.classList.toggle('sel',i===k))}
function stats(){
 let titles=['见习信使','云端邮差','空港领航员','王牌信使','苍穹传奇']
 let radarHtml=typeof buildRadarSVG==='function'?buildRadarSVG():''
 let pf=typeof petForm==='function'?petForm():null,bLv=typeof bondLevel==='function'?bondLevel():1,nick=P.nurture?.name||titles[Math.min(4,Math.floor(rank()/5))]
 let eb=typeof curExamBook==='function'?curExamBook():null,ek=typeof curExamKey==='function'?curExamKey():'all'
 let eTotal=eb?(examCounts[ek]+(ek==='ielts'?GLOSS.length:0)):0,eDone=eb&&typeof examMasteredCount==='function'?examMasteredCount(ek):0
 let cl=typeof ensureClash==='function'?ensureClash():null
 modal('<div class="row"><h2>飞行与养成日志</h2>'+circ('close','closePop()','关闭')+'</div>'+
 '<div class="briefrow">'+(pf?'<img src="'+pf.img+'">':avatar)+'<div><h3>Lv.'+rank()+'　'+esc(nick)+'</h3>再得 '+(100-P.xp%100)+' 经验升级'+(pf?' · 灵宠【'+pf.name+'】 · 共修 Lv.'+bLv:'')+'</div></div>'+
 '<div class="target">今日已答 '+(P.days[day()]||0)+' 题'+(eb?' · '+eb.pill+'掌握 '+eDone+'/'+eTotal:'')+(cl?' · 🏰主堡Lv.'+clashHallLv()+' (🏆'+cl.trophies+')':'')+'</div>'+
 radarHtml+
 Object.keys(banks).map(t=>{
  let a=Object.entries(P.log).filter(([id])=>id[0]===t),count=a.reduce((s,[,v])=>s+v.n,0),ok=a.reduce((s,[,v])=>s+v.right,0)
  let denom=(eb&&(t==='v'||t==='f'))?Math.max(a.length,eTotal):Math.max(a.length,banks[t].length)
  return '<div class="line">'+labels[t]+'<small>已练 '+a.length+' / '+denom+' '+(t==='v'||t==='f'?'词':'题')+'</small><b>'+(count?Math.round(ok/count*100)+'%':'—')+'</b></div>'
 }).join('')+
 '<div class="row pair">'+btn('🏰 3D云城争霸','closePop();clashHub()','soft active')+btn('🐾 云岛养成屋','closePop();havenHub(0)','soft')+'</div>')
}
function hangar(){
 let pk=planePerks[P.skin]||planePerks[0]
 page('hangar',bar('机库')+'<div class="scroll"><div class="showPlane"><img style="filter:hue-rotate('+skins[P.skin][1]+'deg)" src="'+currentPlane()+'"></div>'+
 '<div class="paper"><div class="row"><div><b>'+skins[P.skin][0]+' · '+pk[0]+'</b><small style="display:block;color:#56718a">'+pk[1]+'</small></div>'+
 btn(P.perkOn!==false?'特技开启':'纯外观','togglePerkMode()','small '+(P.perkOn!==false?'active':''))+'</div>'+
 btn(ic('star',18)+'星章限定邮机　'+(P.owned.filter(k=>k>3).length)+' / '+jetNames.length+'　'+ic('next',16),'fleet()','soft')+
 btn(ic('paw',18)+'灵宠伴飞与信使天赋树　'+ic('next',16),'havenHub(0)','soft active')+cap('经典邮机涂装')+
 skins.slice(0,4).map(([title,hue,price],i)=>'<div class="line"><img width="48" src="plane.png" style="filter:hue-rotate('+hue+'deg)"><div class="grow"><b>'+title+'</b><small style="display:block">'+planePerks[i][0]+' · '+planePerks[i][1]+'</small></div>'+btn(P.skin===i?'已装备':P.owned.includes(i)?'装备':ic('coin',17)+price,'equip('+i+')','small '+(P.skin===i?'active':''))+'</div>').join('')+
 '<p class="note">解锁不同邮机可启用专属单机领航特技；双人局域网对战自动保持公平纯外观模式。</p></div></div>',home,'night')
}
function togglePerkMode(){P.perkOn=!(P.perkOn!==false);save();hangar();notice(P.perkOn?'已启用邮机领航特技':'已切换为纯外观模式')}
function equip(i){if(i>=4)return pickCraft(i);let cost=skins[i][2];if(!P.owned.includes(i)){if(P.money<cost)return notice('还差 '+(cost-P.money)+' 金币');P.money-=cost;P.owned.push(i);fx('win')}P.skin=i;save();hangar()}
function shuffleDue(b,level,num,skip=[]){
 let tried=new Set(skip.filter(Boolean).map(q=>q.text)),dueSet=new Set(due()),a=[]
 let list=shuffle(b.filter(q=>!level||q.level===level)).sort((q,r)=>priority(q)-priority(r))
 function priority(q){return dueSet.has(q.id)?-1:(P.log[q.id]?.n||0)}
 for(let q of list){if(tried.has(q.text))continue;tried.add(q.text);a.push(q);if(a.length>=num)break}
 if(a.length<num){for(let q of shuffle(b)){if(tried.has(q.text))continue;tried.add(q.text);a.push(q);if(a.length>=num)break}}
 return a
}
function grade(q,ok){
 let t=Date.now(),l=P.log[q.id]||{n:0,right:0}
 l.n++;l.last=t;l.right+=Number(ok)
 if(!ok){l.box=0;l.due=t+600000}
 else if(l.box!=null&&l.box<3&&t>=l.due){l.box++;l.due=t+[0,86400000,259200000,0][l.box]}
 addToday(q.id[0]);P.log[q.id]=l
 let bonus=(activePerk()===2&&ok?1:0)+((P.diff===2)&&ok?2:0)
 P.days[day()]=(P.days[day()]||0)+1
 if(typeof grantGrowth==='function')grantGrowth((ok?5:1)+bonus,ok?.24:.05)
 else{P.xp+=(ok?5:1)+bonus;save()}
}
function isFav(id){return P.favs.includes(id)}
function toggleFav(id){
 let idx=P.favs.indexOf(id)
 if(idx>=0){P.favs.splice(idx,1);notice('已取消收藏')}
 else{P.favs.push(id);notice('已加入重点收藏 ★')}
 save()
 let el=$('#favBtn');if(el){el.classList.toggle('favOn',isFav(id));el.innerHTML=ic('mark',17,isFav(id))}
}
