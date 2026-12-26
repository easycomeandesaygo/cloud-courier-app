'use strict';
let mode='v',level=1,drill='choice',revFilter='all',sayTimer,coachTimer
const menuEntry=(i,t,s,g,tone=0)=>btn('<b class="disc d'+tone+'">'+ic(i,23)+'</b><span>'+t+'<small>'+s+'</small></span>'+ic('next',17),g,'entry')
function training(){
 teaching=null;job=quiz=null
 let dCount=due().length+miniDues().length
 let eb=typeof curExamBook==='function'?curExamBook():{pill:'全词库'},eTotal=typeof examCounts!=='undefined'?(examCounts[curExamKey()]+(curExamKey()==='ielts'?GLOSS.length:0)):pool.length
 page('training',bar('训练营','home()',circ('stats','stats()','学习记录'))+
 '<div class="scroll">'+
 (typeof examBannerHtml==='function'?examBannerHtml('training()'):'')+
 '<div class="noteSky">'+avatar+'<div><b>今日已答 '+(P.days[day()]||0)+' 题 · '+diffNames[P.diff??0]+'难度</b><small>当前词库：'+eb.pill+'（'+eTotal+' 词） · 所有练习均支持 💡 智慧助攻。</small></div></div>'+
 '<div class="paper list">'+cap('3D 部落策略 · 趣味游乐场 · 错题本')+
 menuEntry('castle','3D 云城争霸（部落建城 & 塔防）','背单词升级 3D 城堡与防御塔 · 疾速识词派兵掠夺资源','clashHub()',0)+
 menuEntry('joy','云海游乐场','热气球射击 · 猫咪跳跳岛 · 翻翻乐 · 词性/趋势分拣','arcadeHub()',3)+
 menuEntry('review','错题与收藏本',(dCount?dCount+' 题到期复习 · ':'')+'按题型筛选与重点收藏','review()',4)+'</div>'+
 '<div class="paper list">'+cap('全考纲词典与模考')+
 menuEntry('dict','四六级·雅思全词典与闪卡','7,539 大纲全词汇 + 900 搭配 · 音标发音与 A–Z 闪卡','lexiconHub()',1)+
 menuEntry('radar','全真模考舱','限时模考 · 能力五维雷达与成绩诊断','mockHub()',4)+
 schoolEntry()+'</div>'+
 '<div class="paper list">'+cap('专项练习')+
 menuEntry('card','考试词汇特训',eb.pill+' · '+eTotal+' 词 · 词义与形近词辨析',"pick(\'v\')",0)+
 menuEntry('flag','飞行词门特训',eb.pill+' · 看英选义 / 看义选英双模强化',"pick(\'f\')",2)+
 menuEntry('ear','听力电台',RADIO.length+' 题 · 选择 / 听写填空',"pick(\'d\')",1)+
 menuEntry('book','阅读定位',new Set(READ.map(q=>q.text)).size+' 篇 · 判断 / 主旨 / 细节',"pick(\'r\')",2)+
 menuEntry('pen','写作纠错',WRITE.length+' 题 · 图表 / 论证 / 语法',"pick(\'w\')",3)+
 menuEntry('bolt','限时突围','综合 10 题 · 每题独立倒计时',"pick(\'x\')",4)+menuEntry('trophy','无尽飞行','穿梭 24 空域 · 连击修复挑战纪录','arcadeIntro()',3)+'</div>'+
 '<div class="paper list">'+cap('五款互动工坊')+miniMenu()+'</div>'+
 '<div class="paper list">'+cap('开口、翻译与写作')+
 (typeof cetTransDirectory==='function'?menuEntry('dict','四六级段落汉译英','四级 15 篇 + 六级 15 篇 · 15 分制核心译点智能核分','cetTransDirectory()',0):'')+
 menuEntry('mail','写作室（四六级 & 雅思）','四六级 20 套 + 雅思 '+ESSAY.length+' 套 · 15 分制与四维智能批改',(typeof cetEssayDirectory==='function'&&['cet4','cet6','cet6plus'].includes(curExamKey())?'cetEssayDirectory()':"directory(\'e\',1)"),2)+
 menuEntry('mic','口语录音室','Part 1–3 · '+SPEAK.length+' 道题附示范与朗读',"directory(\'s\',1)",1)+'</div></div>',home,'map')
}
function tabList(options,index,call){return '<div class="tabs">'+options.map((v,i)=>btn(v,call+'('+i+')','small '+(index===i?'active':''))).join('')+'</div>'}
function pick(t){
 mode=t;let listen=mode==='d'
 modal('<div class="row"><h2>'+(labels[t]||'限时突围')+'训练</h2>'+circ('close','closePop()','关闭')+'</div><p>选择题目难度</p>'+
 tabList(['进阶','挑战','精英'],level-1,'changeLv')+
 (listen?'<p>练习方式</p>'+tabList(['听音选择','听写填空'],Number(drill==='input'),'changeType')+
 '<p class="note">'+(canHear()?'使用设备的离线英文语音。先读题，再播放，可以调速和重听。':'未检测到英语语音，请在手机的文字转语音设置中安装离线英语语音包后重开游戏。现在可用文字模式。')+'</p>':'')+
 (t==='x'?'<p class="note">词汇和写作每题 30 秒，阅读每题 85 秒。作答时可免费使用「💡 助攻」。</p>':'')+
 btn('开始训练','practice()'))
}
function changeLv(x){level=x+1;pick(mode)}
function changeType(x){drill=x?'input':'choice';pick(mode)}
function practice(){
 let vSet=typeof pickExamVocabQuizzes==='function'?(n=>pickExamVocabQuizzes(curExamKey(),level,n)):(n=>shuffleDue(WORD,level,n))
 let fSet=typeof pickExamGates==='function'?(n=>pickExamGates(curExamKey(),level,n)):(n=>shuffleDue(LEX,level,n))
 let list=mode==='x'?shuffle([...shuffleDue(READ,level,3),...vSet(4),...shuffleDue(WRITE,level,3)]):mode==='v'?vSet(6):mode==='f'?fSet(6):shuffleDue(banks[mode],level,5)
 startStudy(list,mode)
}
function startStudy(list,type){
 if(!list.length)return notice('暂无符合条件的题目')
 job=null;quiz={list,at:0,type,answers:[],score:0};showQuestion()
}
function confirmQuit(){
 silence();if(quiz?.type==='lesson')return leaveLesson();if(quiz?.exp)return expAbort();if(quiz?.type==='daily')return quitDaily()
 modal('<h2>'+(job?'离开这条航线？':'结束本组练习？')+'</h2><p>已答的题目会计入记录，本局金币要在结算时领取。</p>'+btn('继续','closePop()')+btn('返回'+(job?'空港':quiz?.type==='rev'?'错题本':'训练营'),job?'home()':quiz?.type==='rev'?'review()':'training()','textbtn'))
}
function showQuestion(){
 let z=quiz,j=job,q=z.q=z.list[z.at],kind=q.id[0],hear=kind==='d',input=z.type==='d'&&drill==='input'
 z.done=false;z.plays=0;z.muted=false;z.hinted=false
 let th=kind==='r'&&q.opts[0]==='True',order=q.opts.map((s,i)=>i);z.order=th?order:shuffle(order)
 let badge=z.exp?ic('flag',16)+z.score+' / '+z.exp.need:j?ic('flag',16)+' '+j.score+' / '+j.need+' 题':z.type==='x'?ic('clock',17)+' <span id="left"></span>':ic('tick',16)+z.score
 let total=j?j.types.length:z.list.length,idx=z.at+(j?j.leg*j.each:0),fav=isFav(q.id)
 let body='<div class="quiztop">'+bar(z.type==='lesson'?'航校 '+pad(teaching.i+1):z.exp?'远征 '+(saga.cur.step+1)+' / 7':z.type==='daily'?'每日委托':j?'电台 '+pad(j.n):z.type==='rev'?'错题复习':z.type==='x'?'限时突围':labels[kind]+'专项','confirmQuit()',pill(badge))+
 '<div class="segments">'+Array.from({length:total},(_,k)=>'<b class="'+(k===idx?'current':k<idx?'past':'')+'"></b>').join('')+'</div></div>'+
 '<div id="qscroll" class="scroll"><section class="paper question"><div class="row qhead"><label>'+labels[kind]+' · '+q.tag+'</label><div class="row" style="gap:6px">'+
 btn(ic('bulb',15)+' 助攻','quizHint()','hintBtn','id="hintBtn"')+
 '<button id="favBtn" class="favBtn '+(fav?'favOn':'')+'" onclick="toggleFav(\''+q.id+'\')" aria-label="收藏题目">'+ic('mark',17,fav)+'</button><small>'+pad(idx+1)+' / '+pad(total)+'</small></div></div>'+
 (hear?'<div class="listen" id="player">'+btn(ic('play',17)+' <span id="playLabel">播放听力</span>',"sayQuestion(1)",'sound')+btn('0.8×','sayQuestion(.8)','speed')+'</div><div id="silent"></div>':'<p class="excerpt">'+esc(q.text)+'</p>')+
 '<div id="hintBox"></div>'+
 (th?'<small class="mute">判断下列陈述是否符合原文。</small>':'')+
 '<div class="ask">'+esc(q.q)+'</div>'+
 (input?'<p class="note">填入一个英文单词或一个数字。</p><form id="dict"><input id="answer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="输入答案" maxlength="48"><button class="small active">提交</button></form>':
 '<div class="answers">'+z.order.map((k,i)=>btn('<b>'+String.fromCharCode(65+i)+'</b><span>'+esc(q.opts[k])+'</span>','answerIt('+k+')','opt','data-k="'+k+'"')).join('')+'</div>')+
 '<div id="why"></div></section></div><div id="foot"></div>'
 page('quiz',body,confirmQuit,mapArt[z.exp?.m||j?.chapter||0])
 if(z.exp&&hasItem(5)){let el=shuffle($$('.opt').filter(e=>Number(e.dataset.k)!==q.a))[0];if(el){el.disabled=true;el.classList.add('dismissOpt')}}
 if(input)$('#dict').onsubmit=e=>{e.preventDefault();let v=$('#answer').value.trim();if(v){$('#answer').blur();answerIt(v)}}
 if(hear&&!canHear())missingVoice()
 if(z.type==='x'){
 let bonusSec=(P.diff??0)===0?15:(P.diff??0)===1?5:0
 let expire=Date.now()+1000*((kind==='r'?75:25)+bonusSec)
 function tick(){let n=Math.max(0,Math.ceil((expire-Date.now())/1000));$('#left').textContent=n+' 秒';if(!n){closePop();answerIt(-1)}}
 tick();timer=setInterval(tick,200)
 }
}
function quizHint(){
 let z=quiz;if(!z||z.done||z.hinted)return
 z.hinted=true;fx('tap')
 let hb=$('#hintBtn');if(hb)hb.disabled=true
 let q=z.q,ans=q.opts[q.a]
 // Cross out 1 wrong choice if multiple choice
 let wrongs=$$('.opt').filter(e=>!e.disabled&&Number(e.dataset.k)!==q.a)
 if(wrongs.length){let pick=shuffle(wrongs)[0];pick.disabled=true;pick.classList.add('dismissOpt')}
 // Build safe clue without leaking answer string
 let firstSent=''
 if(q.vIdx!=null&&typeof VOCAB8!=='undefined'&&VOCAB8[q.vIdx]){
  let w=VOCAB8[q.vIdx],pName=(typeof POS_NAMES!=='undefined'&&POS_NAMES[w.pos])||'核心词'
  firstSent=/^[a-zA-Z]/.test(ans)
   ?('目标词汇为【'+pName+'】，首字母 '+w.en[0].toUpperCase()+'…（共 '+w.en.length+' 个字母）'+(w.ph?'，音标 '+w.ph:''))
   :('该词属于【'+w.topic+' · '+pName+'】'+(w.ph?'，读音 '+w.ph:'')+'，请结合词根词缀辨析')
 }else{
  let clue=q.why||''
  for(let op of q.opts){if(op&&op.length>1)clue=clue.replace(new RegExp(op.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'),'【…】')}
  firstSent=clue.split(/[。！？]/)[0]||'留意题干关键词与同义替换'
  if(q.id[0]==='d'&&$('#answer'))firstSent+='（首字母提示：'+ans[0].toUpperCase()+'…，共 '+ans.length+' 字符）'
 }
 $('#hintBox').innerHTML='<div class="hintTip">'+ic('bulb',15)+' <b>破题线索：</b>'+esc(firstSent)+'。'+(wrongs.length?'（已排除 1 个干扰项）':'')+'</div>'
}
function missingVoice(){
 if(!$('#silent'))return
 quiz.muted=true
 $('#silent').innerHTML='<div class="notice">手机缺少离线英语语音或播放失败，本题改为阅读。可在系统文字转语音设置中添加英语语音。</div><p class="excerpt">'+esc(quiz.q.text)+'</p>'
 $('#player').style.display='none'
}
window.speechEvent=state=>{
 if(!speech)return
 let tag=speech
 if(['error','missing'].includes(state)){
  if(tag==='question')missingVoice()
  else if(tag==='tele'&&typeof teleFallback==='function')teleFallback()
  else if(!['clash','arc'].includes(tag))notice('无法朗读，请检查系统离线英语语音包')
 }
 if(state!=='start'){speech=null;if($('#playLabel'))$('#playLabel').textContent='重新播放';if($('#sampleSay'))$('#sampleSay').textContent='朗读示范'}
}
function speakWords(t,v,tag){
 silence();speech=tag
 if(native){native.say(t,v);return}
 if(window.speechSynthesis){
 let s=new SpeechSynthesisUtterance(t);s.lang='en-GB';s.rate=v
 s.onend=()=>speechEvent('end');s.onerror=()=>speechEvent('error');speechSynthesis.speak(s)
 }else speechEvent('missing')
}
function saySample(txt,speed=0.95){
 if(speech==='sample'){silence();if($('#sampleSay'))$('#sampleSay').textContent='朗读示范';return}
 if(!canHear())return notice('需在系统设置中安装离线英语语音包')
 if($('#sampleSay'))$('#sampleSay').textContent='停止朗读'
 speakWords(txt,speed,'sample')
}
function sayQuestion(speed){
 if(speech){silence();$('#playLabel').textContent='重新播放';return}
 quiz.plays++;$('#playLabel').textContent='停止播放';speakWords(quiz.q.text,speed,'question')
}
function answerIt(k){
 let z=quiz;if(!z||z.done||current!=='quiz')return
 if(z.q.id[0]==='d'&&!z.muted&&!z.plays)return notice('先听一遍，再交答案')
 z.done=true;clearInterval(timer);silence()
 if($('#playLabel'))$('#playLabel').textContent='重听原文'
 if($('#hintBtn'))$('#hintBtn').disabled=true
 let q=z.q,type=typeof k==='string',ok=type?q.accept.includes(k.toLowerCase().replace(/\s+/g,' ')):k===q.a
 if(type){$('#answer').disabled=true;$('#dict button').disabled=true}
 else $$('.opt').forEach(el=>{let key=Number(el.dataset.k);el.disabled=true;el.classList.add(key===q.a?'right':key===k?'wrong':'other')})
 if(ok){z.score++;if(job)job.score++}
 if(z.type!=='x')$('.quiztop .pill').innerHTML=z.exp?ic('flag',16)+z.score+' / '+z.exp.need:job?ic('flag',16)+' '+job.score+' / '+job.need+' 题':ic('tick',16)+z.score
 let rec={q,ok,choice:type?k:k<0?'超时':q.opts[k]}
 z.answers.push(rec);if(job)job.answered.push(rec)
 if(!z.muted)grade(q,ok)
 fx(ok?'good':'bad')
 $('#why').innerHTML='<div class="result '+(ok?'correct':'incorrect')+'"><b>'+ic(ok?'tick':'close',18)+' '+(ok?'回答正确':k===-1?'时间到':'再看一遍')+'</b><p>答案　<strong>'+esc(q.opts[q.a])+'</strong></p>'+esc(q.why)+
 (q.id[0]==='d'&&!z.muted?'<p class="script">'+esc(q.text)+'</p>':'')+
 (z.muted?'<p>文字模式不计入听力记录。</p>':!ok?'<small>已加入错题本</small>':'')+'</div>'
 let last=z.at+1===z.list.length
 $('#foot').innerHTML=btn(last?(job&&!job.leg?'领取补给':'查看结果'):'下一题 '+ic('next',17),'advance()')
 $('#qscroll').scrollTo({top:$('#qscroll').scrollHeight,behavior:'smooth'})
}
function advance(){
 let z=quiz;if(!z?.done)return
 if(++z.at<z.list.length)return showQuestion()
 if(z.type==='lesson')return endLesson()
 if(z.exp||z.type==='daily')return expStudyEnd()
 if(job){if(!job.leg)refuel();else finishJob();return}
 let gain=z.score*3;P.money+=gain
 if(z.type==='x')P.best=Math.max(P.best,z.score)
 save();fx('win')
 page('debrief','<div class="scroll"><div class="paper report">'+cap(z.type==='rev'?'错题复习':'本组结束')+
 '<h2>答对 '+z.score+' / '+z.list.length+' 题</h2><p>'+pill(ic('coin',18)+' +'+gain)+'</p>'+
 (z.type==='x'?'<p>限时突围纪录 '+P.best+' / 10</p>':'')+corrections(z.answers)+
 btn(z.type==='rev'?'回到错题本':'再练一组',z.type==='rev'?'review()':'practice()')+btn('返回训练营','training()','textbtn')+'</div></div>',training)
}
function corrections(arr){
 let errors=arr.filter(a=>!a.ok)
 return errors.length?'<div class="mistakes">'+cap('错题回顾')+errors.map(a=>noteFor(a.q,a.choice)).join('')+'</div>':'<p>本次作答全对！</p>'
}
function noteFor(q,choice=''){
 return '<details><summary>'+esc(q.word||q.q)+'</summary><div class="excerpt">'+esc(q.text)+'</div>'+
 (choice?'<p>作答　'+esc(choice)+'</p>':'')+'<p><strong>答案　'+esc(q.opts[q.a])+'</strong></p>'+esc(q.why)+'</details>'
}
function setRevFilter(f){revFilter=f;review()}
function review(){
 job=quiz=null
 let allIds=pending().sort((a,b)=>P.log[a].due-P.log[b].due),now=due()
 let favList=P.favs.filter(id=>cardOf(id))
 let shown=revFilter==='fav'?favList:revFilter==='all'?allIds:allIds.filter(id=>id[0]===revFilter)
 let filters=[['all','全部'],['d','听力'],['r','阅读'],['v','词汇'],['w','写作'],['f','词门'],['fav','★收藏('+favList.length+')']]
 page('review',bar('错题本','training()',circ('stats','stats()','学习记录'))+
 '<div class="scroll"><section class="paper">'+
 '<div class="row"><h2>'+(now.length+miniDues().length)+' 题到期</h2>'+pill('待掌握 '+(allIds.length+miniErrors().length))+'</div>'+
 '<p class="note">到期答对三次后移出。四级、六级与雅思各词书的错题与收藏均自动汇总于此。</p>'+
 '<div class="filterRow">'+filters.map(([k,t])=>btn(t,"setRevFilter('"+k+"')",'small '+(revFilter===k?'active':''))).join('')+'</div>'+
 (miniErrors().length?btn('互动工坊错题 · '+miniErrors().length+' 题','miniReview()','soft'):'')+
 (shown.length?btn(revFilter==='fav'?'练习收藏夹题目':now.length&&revFilter==='all'?'复习到期题':'练习当前筛选组','launchReviewSet()')+
 shown.slice(0,60).map(k=>{let l=P.log[k],t=l?.due?new Date(l.due):null,c=cardOf(k)
 return !c?'':'<div class="rev"><label>'+labels[k[0]]+(l?.box!=null?' · '+l.box+'/3':' · ★收藏')+'</label><small>'+(t?(l.due<=Date.now()?'现在复习':(t.getMonth()+1)+'月'+t.getDate()+'日 '+pad(t.getHours())+':'+pad(t.getMinutes())):'重点标记')+'</small>'+noteFor(c)+'</div>'}).join(''):
 '<div class="empty"><img src="cat.webp"><h3>'+(revFilter==='fav'?'暂无收藏的重点题':'该分类下暂无待复习题')+'</h3><p>'+(revFilter==='fav'?'做题时点击右上角书签即可加入收藏夹。':'闯关选错的词门和答错的考题会自动收在这里。')+'</p></div>'+(allIds.length?'':btn('去云海游乐场','arcadeHub()')))+'</section></div>',training,'dusk')
}
function launchReviewSet(){
 let allIds=pending().sort((a,b)=>P.log[a].due-P.log[b].due),now=due()
 let poolIds=revFilter==='fav'?P.favs.filter(id=>cardOf(id)):revFilter==='all'?allIds:allIds.filter(id=>id[0]===revFilter)
 if(!poolIds.length)return notice('当前分类暂无题目')
 let count=Math.min(8,revFilter==='all'&&now.length?now.length:poolIds.length)
 startStudy(poolIds.slice(0,count).map(id=>cardOf(id)).filter(Boolean),'rev')
}

function directory(k,part=1){
 let speak=k==='s',items=speak?SPEAK:ESSAY
 activePage=k
 let examTabs=(!speak&&typeof cetEssayDirectory==='function')
  ?'<div class="tabs" style="margin-bottom:8px">'+btn('📘 四级写作 (10套)',"cetEssayDirectory('cet4')",'small')+btn('📙 六级写作 (10套)',"cetEssayDirectory('cet6')",'small')+btn('🎓 雅思 Task 1&2',"directory('e',1)",'small active')+'</div>'
  :''
 page('directory',bar(speak?'口语录音室':'写作室 · 四六级与雅思','training()',circ('stats','stats()','学习记录'))+
 '<div class="scroll">'+examTabs+tabList((speak?[1,2,3]:[1,2]).map(i=>(speak?'Part ':'Task ')+i),part-1,'changePart')+
 '<div class="paper list">'+cap((speak?['日常问答','个人陈述','深入讨论']:['图表与流程 · 150 词','议论文 · 250 词'])[part-1])+
 items.filter(q=>q.part===part).map((q,i)=>btn('<b class="disc d'+(i%4)+'">'+(P.progress[q.id]?ic('tick'):pad(i+1))+'</b><span>'+esc(q.q.split('. ')[0])+(P.drafts[q.id]?'<small>已存 '+wc(P.drafts[q.id])+' 词</small>':'')+'</span>'+ic('next',16),(speak?'talk':'writeTask')+'('+items.indexOf(q)+')','entry task')).join('')+'</div></div>',training,'dusk')
}
function changePart(i){directory(activePage,i+1)}
const clockText=n=>pad(Math.floor(n/60))+':'+pad(n%60)
function checklist(items){
 return '<div class="checklist">'+items.map(s=>'<label><input type="checkbox"> '+s+'</label>').join('')+'</div>'
}
function mark(id){
 let el=$$('.checklist input')
 if(el.some(input=>!input.checked))return notice('请先逐项自查，再标记完成')
 let q=[...SPEAK,...ESSAY].find(q=>q.id===id)
 if(!P.progress[id]){P.progress[id]=1;P.xp+=30;P.money+=10;save();fx('win');notice('首次完成　经验 +30　金币 +10')}
 else notice('本次练习已完成')
 if(teaching){let got=saveLesson(1);school();if(got)notice('完成整课　金币 +100　经验 +60');return}
 directory(id[0],q.part)
}
function partPill(items,q){let a=items.filter(x=>x.part===q.part);return pill(pad(a.indexOf(q)+1)+'/'+pad(a.length))}
function talk(i){
 let q=SPEAK[i],limit=[0,40,120,75][q.part]
 activeTalk={q,state:'idle',limit,started:0,recorded:false,secs:0}
 page('speaking',bar('Part '+q.part+' · 口语',"returnDirectory(\'s\',"+q.part+")",partPill(SPEAK,q))+
 '<div class="scroll"><div class="paper writing">'+cap('SPEAKING')+
 '<h3 class="english">'+esc(q.q)+'</h3><ul>'+q.cues.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>'+
 '<div class="recordbox"><div id="voiceState"></div><strong id="talkClock">'+clockText(limit)+'</strong><div id="voiceActions"></div></div>'+
 '<p class="note">录音只供回听，重录会覆盖上一段。'+(q.part===2?'可先准备 1 分钟，再讲 1 至 2 分钟。':'练习时长为建议值。')+'</p>'+
 '<details><summary>展开示范与技巧</summary><div class="row" style="margin-bottom:8px"><small>英音朗读参考</small>'+btn(ic('sound',15)+' <span id="sampleSay">朗读示范</span>','saySample(activeTalk.q.sample,.94)','small')+'</div><p>'+q.tip+'</p><div class="sample">'+esc(q.sample)+'</div></details>'+
 '<h3>回听自查</h3>'+checklist(['能连贯表达，停顿主要用于组织想法','用具体的词和自然的搭配回答问题','尝试不同句型，并核对时态和主谓一致','重读和分句清楚，听者容易跟上'])+
 btn('完成自评',"mark(\'"+q.id+"\')")+'</div></div>',()=>returnDirectory('s',q.part),'dusk')
 voiceUI()
}
function voiceUI(){
 let a=activeTalk;if(!a||current!=='speaking')return
 let state=a.state,recording=state==='recording',prep=state==='prep',playing=state==='playing'
 $('#voiceState').textContent=({recording:'正在录音',prep:'准备时间',ready:'录音已就绪',playing:'正在回放',wait:'正在打开麦克风',manual:'自主练习中'})[state]||'建议作答时间'
 $('#talkClock').textContent=clockText(prep?60:a.recorded?a.secs:a.limit)
 $('#voiceActions').innerHTML=recording?btn('结束录音','native.finish()','small rec'):
 state==='manual'?btn('结束计时',"recordEvent(\'idle\')",'small active'):
 state==='wait'?'<small>请允许麦克风权限</small>':playing?btn('停止回放','native.stop()','small active'):
 (a.q.part===2&&!prep&&!a.recorded?btn('准备 1 分钟',"recordEvent(\'prep\')",'small'):'')+
 btn(ic('mic',18)+(a.recorded?'重录':'录音'),'beginRecord()','small rec')+
 (a.recorded?btn(ic('play',15)+'回放','native.play()','small active'):btn('仅计时',"recordEvent(\'manual\')",'small'))
}
function beginRecord(){
 clearInterval(coachTimer)
 if(!native){recordEvent('manual');return}
 activeTalk.state='wait';voiceUI();native.record()
}
window.recordEvent=state=>{
 let a=activeTalk;if(!a||current!=='speaking'){if(state==='recording')native?.finish();return}
 clearInterval(coachTimer);a.state=state
 if(state==='recording'||state==='prep'||state==='manual'){
  let len=state==='prep'?60:a.limit
  a.started=Date.now();a.recorded=false
  coachTimer=setInterval(()=>{
   let secs=Math.floor((Date.now()-a.started)/1000)
   $('#talkClock').textContent=clockText(Math.max(0,len-secs))
   if(secs>=len){clearInterval(coachTimer);if(state==='recording')native?.finish();else{recordEvent('idle');notice(state==='prep'?'准备结束，可以开始录音':'计时结束')}}
  },200)
 }else if(state==='ready'){a.recorded=true;a.secs=Math.max(1,Math.round((Date.now()-a.started)/1000))}
 else if(state==='ended')a.state=a.recorded?'ready':'idle'
 else if(state==='denied'||state==='error'){a.recorded=false;notice(state==='denied'?'没有麦克风权限，可以仅计时练习':'录音暂不可用，可重试或仅计时')}
 voiceUI()
}
function endTalk(){clearInterval(coachTimer);if(activeTalk?.state==='recording')native?.finish();native?.stop();activeTalk=null}
const wc=t=>(t.match(/\d+(?:[,.]\d+)+|[a-zA-Z0-9]+(?:[’'\-][a-zA-Z0-9]+)*/g)||[]).length
function table(text){
 if(!text.includes('|'))return '<div class="data">'+esc(text)+'</div>'
 return text.split('\n\n').map(s=>{let [title,...rows]=s.split('\n')
 return '<div class="data"><b>'+esc(title)+'</b><table>'+rows.map(r=>'<tr>'+r.split('|').map(v=>'<td>'+esc(v.trim())+'</td>').join('')+'</tr>').join('')+'</table></div>'}).join('')
}
let writer
function writeTask(i){
 let q=ESSAY[i],min=q.part===1?150:250,len=q.part===1?1200:2400
 writer={q,len,min,running:false,remain:len}
 page('essay',bar('Task '+q.part+' · 写作',"returnDirectory(\'e\',"+q.part+")",partPill(ESSAY,q))+
 '<div class="scroll"><div class="paper writing"><div class="row"><b id="count"></b>'+btn(ic('clock',16)+'<span id="essayClock">计时 '+clockText(len)+'</span>','toggleTimer()','small')+'</div><p class="english">'+esc(q.q)+'</p>'+
 (q.data?table(q.data):'')+
 '<textarea placeholder="在这里写英文，草稿会自动保存在手机上。" autocomplete="off" spellcheck="false" id="draft"></textarea><div class="row"><small id="saved">已保存</small>'+btn('四维草稿诊断','auditText()','small active')+'</div><div id="insights"></div>'+
 '<details><summary>写作提纲</summary><ol>'+q.plan.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></details>'+
 '<details><summary>参考范文 · '+wc(q.sample)+' 词</summary><div class="row" style="margin-bottom:8px"><small>范文语音跟读</small>'+btn(ic('sound',15)+' <span id="sampleSay">朗读示范</span>','saySample(writer.q.sample,.93)','small')+'</div><div class="sample">'+esc(q.sample)+'</div></details>'+
 '<h3>对照自查</h3>'+checklist([q.part===1?'有总体概述，比较了关键信息，未编造原因':'回答每一问，立场清楚，每段有理由和例证','每段围绕一个重点，衔接自然','检查了重复表达和搭配','检查了主谓一致、冠词与时态'])+
 btn('完成自评','finishEssay()')+'</div></div>',()=>returnDirectory('e',q.part),'night')
 let draft=$('#draft');draft.value=P.drafts[q.id]||''
 const recount=()=>{$('#count').textContent=wc(draft.value)+' / '+min+' 词';$('#saved').textContent=draft.value?'草稿已自动保存':'本机自动保存'}
 recount()
 draft.oninput=()=>{P.drafts[q.id]=draft.value;save();recount();$('#insights').innerHTML=''}
}
function finishEssay(){if(wc($('#draft').value)<writer.min)return notice('再写 '+(writer.min-wc($('#draft').value))+' 词达到目标');mark(writer.q.id)}
function toggleTimer(){
 let s=writer
 if(s.running){s.running=false;s.remain=Math.max(0,Math.ceil((s.end-Date.now())/1000));clearInterval(timer);$('#essayClock').textContent='继续 '+clockText(s.remain);return}
 s.running=true;s.end=Date.now()+(s.remain||s.len)*1000
 function tick(){
 let left=Math.max(0,Math.ceil((s.end-Date.now())/1000))
 $('#essayClock').textContent='暂停 '+clockText(left)
 if(!left){s.running=false;s.remain=s.len;clearInterval(timer);$('#essayClock').textContent='重新计时';notice('时间到，草稿已保留')}
 }
 tick();timer=setInterval(tick,250)
}
function auditText(){
 let t=$('#draft').value.trim();if(!wc(t))return notice('先写一段英文')
 if(typeof analyzeEssay4==='function'){
  $('#insights').innerHTML=analyzeEssay4(t,writer.q,writer.min)
  $('#insights').scrollIntoView({block:'center',behavior:'smooth'})
  return
 }
 let para=t.split(/\n+/).filter(x=>wc(x)).length,n=wc(t),long=t.split(/[.!?]+(?:\s|$)/).filter(s=>wc(s)>35).length
 $('#insights').innerHTML='<div class="data">共 '+para+' 段，'+n+' 词。'+(long?'有 '+long+' 句超过 35 词。':'')+'</div>'
}
