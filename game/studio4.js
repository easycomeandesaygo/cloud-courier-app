'use strict';
// Cloud Courier 4.0: Mock Exam Simulator, 5-Axis Ability Radar, 900-Word Lexicon & Flashcards, and 4D Writing Analyzer

let mockSession=null,lexState={q:'',topic:0,lv:0,status:0,page:0},flash=null

// 1. 5-Axis Ability Radar SVG & 7-Day Activity Bar
function skillRate(k){
 let a=Object.entries(P.log).filter(([id])=>id[0]===k),n=a.reduce((s,[,v])=>s+v.n,0),ok=a.reduce((s,[,v])=>s+v.right,0)
 return n?Math.round(ok/n*100):null
}
function buildRadarSVG(){
 const axes=[['d','听力'],['r','阅读'],['v','词汇'],['w','写作'],['f','词门']]
 const rates=axes.map(([k])=>skillRate(k))
 const cx=110,cy=98,R=64
 const pt=(i,ratio)=>{
  let ang=-Math.PI/2+i*2*Math.PI/5
  return [+(cx+Math.cos(ang)*R*ratio).toFixed(1),+(cy+Math.sin(ang)*R*ratio).toFixed(1)]
 }
 let rings=[0.33,0.66,1].map(r=>'<polygon points="'+axes.map((_,i)=>pt(i,r).join(',')).join(' ')+'" fill="none" stroke="#b9d6e4" stroke-width="1"/>').join('')
 let spokes=axes.map((_,i)=>{let [x,y]=pt(i,1);return '<line x1="'+cx+'" y1="'+cy+'" x2="'+x+'" y2="'+y+'" stroke="#c8dfe9" stroke-width="1"/>'}).join('')
 let vals=rates.map(v=>v==null?0.22:Math.max(0.18,v/100))
 let area='<polygon points="'+vals.map((v,i)=>pt(i,v).join(',')).join(' ')+'" fill="#0e958740" stroke="#0b8378" stroke-width="2.2"/>'
 let dots=vals.map((v,i)=>{let [x,y]=pt(i,v);return '<circle cx="'+x+'" cy="'+y+'" r="3.5" fill="#0b8378"/>'}).join('')
 let lbls=axes.map(([,name],i)=>{
  let [x,y]=pt(i,1.26),val=rates[i]==null?'—':rates[i]+'%'
  return '<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="bold" fill="#1b4668">'+name+' '+val+'</text>'
 }).join('')
 // 7-day study bars
 let days7=Array.from({length:7},(_,i)=>{let d=new Date(Date.now()-(6-i)*86400000);return [d.getMonth()+1+'/'+d.getDate(),P.days[d.toDateString()]||0]})
 let mx=Math.max(10,...days7.map(x=>x[1]))
 let bars='<div class="weekBars">'+days7.map(([lbl,c])=>'<div><i><u style="height:'+Math.min(100,Math.round(c/mx*100))+'%"></u></i><small>'+lbl+'</small></div>').join('')+'</div>'
 return '<div class="radarBox"><svg viewBox="0 0 220 196" width="210" height="186">'+rings+spokes+area+dots+lbls+'</svg>'+bars+'</div>'
}

// 2. IELTS Academic Mock Exam Cabin (全真模考舱)
const mockConfigs=[
 {id:'vocab',name:'当前词书 25 词大纲摸底考',mins:10,desc:'25 题 · 专测当前所选考试词书（四级 / 六级 / 雅思）分级词汇掌握度'},
 {id:'std',name:'全科标准快测',mins:15,desc:'20 题 · 听力 5 + 同篇阅读 4 + 当前词书词汇 6 + 写作语法 5'},
 {id:'read',name:'学术阅读模考',mins:20,desc:'12 题 · 进阶 / 挑战 / 精英三篇完整学术阅读'},
 {id:'lang',name:'听力与语用模考',mins:15,desc:'18 题 · 听力 6 + 当前词书词汇 6 + 写作纠错 6'}
]
function ratioToBand(r){
 if(r>=.94)return '8.5–9.0'
 if(r>=.86)return '8.0'
 if(r>=.78)return '7.5'
 if(r>=.70)return '7.0'
 if(r>=.61)return '6.5'
 if(r>=.52)return '6.0'
 if(r>=.43)return '5.5'
 if(r>=.33)return '5.0'
 return '4.5'
}
function ratioToExamScore(r){
 let k=typeof curExamKey==='function'?curExamKey():'ielts'
 let band='Band '+ratioToBand(r)
 if(k==='cet4'||k==='cet6'||k==='cet6plus'){
  let cet=Math.round(290+r*395)
  return (k==='cet4'?'四级参考 ':'六级参考 ')+cet+' 分（'+band+'）'
 }
 return band
}
function mockHub(){
 clearInterval(timer);silence();mockSession=null
 let hist=P.mocks||[],bestBand=hist.length?hist.reduce((m,x)=>x.pct>(m?.pct??-1)?x:m,null):null
 let eb=typeof curExamBook==='function'?curExamBook():{pill:'全词库'}
 page('mockHub',bar('全真模考舱','training()',pill(ic('star',16)+sealCount(),'gold'))+
 '<div class="scroll">'+
 (typeof examBannerHtml==='function'?examBannerHtml('mockHub()'):'')+
 '<section class="paper flightpaper"><div class="mockHero"><span>EXAM SIMULATOR · '+esc(eb.pill)+'模考与诊断</span></div>'+
 '<div class="row"><h2>能力雷达与考场</h2>'+(bestBand?pill('最佳 '+bestBand.band,'gold'):'')+'</div>'+
 '<p class="note">还原机考倒计时、题号自由跳转与交卷复盘。词汇题实时抽取当前所选词书，正确率自动换算四六级 / 雅思参考分值，首次完成各套模考及达标均可获赠星章！</p>'+
 buildRadarSVG()+
 cap('选择模考卷')+
 mockConfigs.map((cfg,i)=>menuEntry(['card','radar','book','ear'][i]||'radar',cfg.name,cfg.mins+' 分钟 · '+cfg.desc,"mockStart('"+cfg.id+"')",[0,4,2,1][i])).join('')+
 (hist.length?cap('最近模考记录')+hist.slice(-5).reverse().map(h=>'<div class="line"><span><b>'+esc(h.name)+'</b><small style="display:block">'+esc(h.date)+' · 答对 '+h.score+'/'+h.total+'</small></span>'+pill(h.band)+'</div>').join(''):'')+
 '</section></div>',training,'m23')
}
function buildMockPaper(kind){
 let hear=canHear(),vPick=(lv,n,skip=[])=>(typeof pickExamVocabQuizzes==='function'?pickExamVocabQuizzes(curExamKey(),lv,n,skip):shuffleDue(WORD,lv,n,skip))
 if(kind==='vocab'){
  let p1=vPick(1,8),p2=vPick(2,9,p1),p3=vPick(3,8,[...p1,...p2])
  return [...p1,...p2,...p3]
 }
 let groups=new Map()
 for(let q of READ){if(!groups.has(q.text))groups.set(q.text,[]);groups.get(q.text).push(q)}
 let fourPass=[...groups.values()].filter(g=>g.length>=4)
 if(kind==='read'){
  let chosen=[1,2,3].flatMap(lv=>(shuffle(fourPass.filter(g=>g[0].level===lv))[0]||fourPass[0]).slice(0,4))
  return chosen
 }
 if(kind==='lang'){
  let lPart=hear?shuffleDue(RADIO,0,6):shuffleDue(READ,2,6)
  let v1=vPick(1,2),v2=vPick(2,2,v1),v3=vPick(3,2,[...v1,...v2])
  let wPart=[...shuffleDue(WRITE,1,2),...shuffleDue(WRITE,2,2),...shuffleDue(WRITE,3,2)]
  return [...lPart,...v1,...v2,...v3,...wPart]
 }
 // std 20 questions
 let l5=hear?shuffleDue(RADIO,0,5):vPick(2,5)
 let r4=(shuffle(fourPass.filter(g=>g[0].level>=2))[0]||fourPass[0]).slice(0,4)
 let v1=vPick(1,2,l5),v2=vPick(2,2,[...l5,...v1]),v3=vPick(3,2,[...l5,...v1,...v2])
 let w5=[...shuffleDue(WRITE,2,3),...shuffleDue(WRITE,3,2)]
 return [...l5,...r4,...v1,...v2,...v3,...w5]
}
function mockStart(kind){
 let cfg=mockConfigs.find(c=>c.id===kind)||mockConfigs[0]
 let list=buildMockPaper(cfg.id)
 let orders=list.map(q=>q.opts[0]==='True'?[0,1,2]:shuffle(q.opts.map((_,i)=>i)))
 mockSession={cfg,list,orders,picks:Array(list.length).fill(-1),flags:Array(list.length).fill(false),at:0,end:Date.now()+cfg.mins*60000,muted:{}}
 renderMockQ()
}
function mockQuit(){
 silence()
 modal('<h2>退出本次模考？</h2><p>中途退出不会生成模考成绩单。若想立即查看成绩，可选择提前交卷。</p>'+btn('继续答题','closePop()')+btn('提前交卷','closePop();submitMock()','soft')+btn('放弃模考','mockHub()','textbtn'))
}
function renderMockQ(){
 let m=mockSession;if(!m)return
 clearInterval(timer);silence()
 let q=m.list[m.at],kind=q.id[0],hear=kind==='d'&&!m.muted[m.at],ord=m.orders[m.at],picked=m.picks[m.at]
 let leftSec=Math.max(0,Math.ceil((m.end-Date.now())/1000))
 let palette='<div class="qPalette">'+m.list.map((_,i)=>'<button class="qDot '+(i===m.at?'now':'')+' '+(m.picks[i]>=0?'done':'')+' '+(m.flags[i]?'flag':'')+'" onclick="mockJump('+i+')">'+(i+1)+'</button>').join('')+'</div>'
 page('mockQuiz','<div class="quiztop">'+bar(m.cfg.name,'mockQuit()',pill(ic('clock',16)+'<span id="mockLeft">'+clockText(leftSec)+'</span>'))+palette+'</div>'+
 '<div id="qscroll" class="scroll"><section class="paper question"><div class="row qhead"><label>'+labels[kind]+' · '+esc(q.tag)+'</label><div class="row" style="gap:8px">'+
 btn((m.flags[m.at]?'⚑ 已存疑':'⚐ 存疑'),'mockFlag()','small '+(m.flags[m.at]?'active':''),'style="min-height:30px;padding:3px 9px;font-size:12px"')+
 '<small>'+pad(m.at+1)+' / '+pad(m.list.length)+'</small></div></div>'+
 (hear?'<div class="listen" id="player">'+btn(ic('play',17)+' <span id="playLabel">播放听力</span>','mockSay(1)','sound')+btn('0.8×','mockSay(.8)','speed')+btn('文字','mockMute()','speed')+'</div>':
 '<p class="excerpt">'+esc(q.text)+'</p>')+
 '<div class="ask">'+esc(q.q)+'</div>'+
 '<div class="answers">'+ord.map((k,i)=>btn('<b>'+String.fromCharCode(65+i)+'</b><span>'+esc(q.opts[k])+'</span>','mockPick('+k+')','opt '+(picked===k?'picked':''),'data-k="'+k+'"')).join('')+'</div>'+
 '</section></div>'+
 '<div id="foot" class="mockFoot"><div class="row" style="gap:8px">'+
 btn(ic('back',16)+' 上一题','mockJump('+Math.max(0,m.at-1)+')','soft','style="margin:0;flex:1"'+(m.at===0?' disabled':''))+
 (m.at<m.list.length-1?btn('下一题 '+ic('next',16),'mockJump('+(m.at+1)+')','soft active','style="margin:0;flex:1"'):'')+
 btn('交卷 ('+m.picks.filter(x=>x>=0).length+'/'+m.list.length+')','confirmSubmitMock()','soft '+(m.picks.every(x=>x>=0)?'active':''),'style="margin:0;flex:1.1"')+'</div></div>',mockQuit,'m23')
 timer=setInterval(()=>{
  if(!mockSession||current!=='mockQuiz'){clearInterval(timer);return}
  let s=Math.max(0,Math.ceil((mockSession.end-Date.now())/1000))
  if($('#mockLeft'))$('#mockLeft').textContent=clockText(s)
  if(s<=0){clearInterval(timer);notice('考试时间到，已自动交卷');submitMock()}
 },250)
}
function mockSay(spd){
 let m=mockSession;if(!m)return
 if(!canHear()){mockMute();return}
 if(speech==='mock'){silence();$('#playLabel').textContent='重新播放';return}
 $('#playLabel').textContent='停止播放';speakWords(m.list[m.at].text,spd,'mock')
}
function mockMute(){if(!mockSession)return;silence();mockSession.muted[mockSession.at]=true;renderMockQ()}
function mockFlag(){if(!mockSession)return;mockSession.flags[mockSession.at]=!mockSession.flags[mockSession.at];renderMockQ()}
function mockJump(i){if(!mockSession||i<0||i>=mockSession.list.length)return;mockSession.at=i;renderMockQ()}
function mockPick(k){
 let m=mockSession;if(!m)return
 m.picks[m.at]=k;fx('tap');renderMockQ()
}
function confirmSubmitMock(){
 let m=mockSession;if(!m)return
 let left=m.picks.filter(x=>x<0).length
 if(left>0)return modal('<h2>还有 '+left+' 题未作答</h2><p>未作答题目将按错题计入。确定现在交卷吗？</p>'+btn('返回检查','closePop()')+btn('确认交卷','closePop();submitMock()','soft active'))
 submitMock()
}
function submitMock(){
 clearInterval(timer);silence()
 let m=mockSession;if(!m)return
 mockSession=null
 let score=0,logs=[],byType={}
 m.list.forEach((q,i)=>{
  let pick=m.picks[i],ok=pick===q.a
  if(ok)score++
  let k=q.id[0];byType[k]=byType[k]||{ok:0,n:0};byType[k].n++;byType[k].ok+=+ok
  logs.push({q,ok,choice:pick>=0?q.opts[pick]:'未作答'})
  if(!m.muted[i])grade(q,ok)
 })
 let pct=Math.round(score/m.list.length*100),band=ratioToBand(score/m.list.length),scoreLbl=ratioToExamScore(score/m.list.length)
 let d=new Date(),stamp=(d.getMonth()+1)+'月'+d.getDate()+'日 '+pad(d.getHours())+':'+pad(d.getMinutes())
 let prevKinds=new Set((P.mocks||[]).map(x=>x.id)),prevHigh=(P.mocks||[]).some(x=>x.pct>=70)
 P.mocks.push({id:m.cfg.id,name:m.cfg.name,score,total:m.list.length,pct,band:scoreLbl,date:stamp})
 if(P.mocks.length>20)P.mocks=P.mocks.slice(-20)
 let sealGain=(!prevKinds.has(m.cfg.id)?1:0)+(!prevHigh&&pct>=70?1:0)
 if(sealGain){saga.bonusSeals=(saga.bonusSeals||0)+sealGain;unlockCraft()}
 let coinGain=score*4+20;P.money+=coinGain;P.xp+=35;save();fx('win')
 page('debrief',sparkle()+'<div class="scroll"><div class="paper report">'+cap(m.cfg.name+' · 成绩单')+
 '<h2>'+esc(scoreLbl)+'</h2>'+
 '<div class="target">答对 '+score+' / '+m.list.length+' 题（正确率 '+pct+'%）</div>'+
 '<div class="row" style="justify-content:center;margin:10px 0">'+pill(ic('coin',17)+' +'+coinGain)+pill('经验 +35')+(sealGain?pill(ic('star',16)+' 星章 +'+sealGain,'gold'):'')+'</div>'+
 Object.entries(byType).map(([k,v])=>'<div class="line"><b>'+labels[k]+'分项</b><span>'+v.ok+' / '+v.n+'（'+Math.round(v.ok/v.n*100)+'%）</span></div>').join('')+
 '<p class="note">注：客观分项按四六级/雅思常模换算参考区间，错题已同步收入错题本。</p>'+
 btn('返回全真模考舱','mockHub()','action shine')+
 corrections(logs)+'</div></div>',mockHub,'m23')
}

// 3. 900-Word Cloud Lexicon & 3D Flashcard Cabin (云海词典与闪卡舱)
function filteredLexicon(){
 let topics=getTopics(),q=lexState.q.trim().toLowerCase()
 return GLOSS.filter(item=>{
  if(lexState.topic&&item.topic!==topics[lexState.topic])return false
  if(lexState.lv&&item.level!==lexState.lv)return false
  let mastered=!!P.lexOk[item.id]
  if(lexState.status===1&&mastered)return false
  if(lexState.status===2&&!mastered)return false
  if(q&&!(item.en.toLowerCase().includes(q)||item.phrase.toLowerCase().includes(q)||item.zh.includes(q)||item.cn.includes(q)))return false
  return true
 })
}
function lexiconHub(){
 silence();flash=null
 let topics=getTopics(),list=filteredLexicon(),masteredCount=GLOSS.filter(x=>P.lexOk[x.id]).length
 let perPage=25,maxPage=Math.max(0,Math.ceil(list.length/perPage)-1)
 lexState.page=clamp(lexState.page,0,maxPage)
 let slice=list.slice(lexState.page*perPage,(lexState.page+1)*perPage)
 page('lexicon',bar('云海词典','training()',pill('已掌握 '+masteredCount+'/'+GLOSS.length))+
 '<div class="scroll"><section class="paper flightpaper"><div class="mockHero"><span>ACADEMIC LEXICON · '+GLOSS.length+' 核心搭配</span></div>'+
 '<div class="lexSearch"><input id="lexQ" type="text" placeholder="搜索英文单词、搭配或中文释义…" value="'+esc(lexState.q)+'">'+btn('搜索','applyLexSearch()','small active')+'</div>'+
 '<div class="filterRow">'+['全难度','进阶','挑战','精英'].map((t,i)=>btn(t,'setLexLv('+i+')','small '+(lexState.lv===i?'active':''))).join('')+
 ['全部','待巩固','已掌握'].map((t,i)=>btn(t,'setLexStatus('+i+')','small '+(lexState.status===i?'active':''))).join('')+'</div>'+
 '<div class="filterRow">'+topics.map((t,i)=>btn(t,'setLexTopic('+i+')','small '+(lexState.topic===i?'active':''))).join('')+'</div>'+
 btn(ic('card',20)+' 抽取当前筛选闪卡特训（'+Math.min(12,list.length)+' 张）','flashStart()','action shine',list.length?'':'disabled')+
 cap('匹配词条 '+list.length+' 项 · 第 '+(lexState.page+1)+' / '+(maxPage+1)+' 页')+
 (slice.length?slice.map(item=>{
  let ok=!!P.lexOk[item.id]
  return '<div class="lexRow"><div class="grow"><b>'+esc(item.en)+' <small class="lexTopic">'+esc(item.topic)+' · L'+item.level+'</small></b><span>'+esc(item.phrase)+' — '+esc(item.cn)+'</span></div>'+
   btn(ic('sound',15),"sayLex('"+item.id+"')",'circle lexBtn','aria-label="发音"')+
   btn(ok?ic('tick',15):'掌握',"toggleLexOk('"+item.id+"')",'small '+(ok?'checked':''),'style="min-height:34px;min-width:52px;padding:4px 8px;font-size:12px"')+'</div>'
 }).join(''):'<p class="note centerNote">没有找到匹配的搭配词条，请放宽筛选条件。</p>')+
 (maxPage>0?'<div class="row" style="margin-top:12px">'+btn('上一页','setLexPage('+(lexState.page-1)+')','small',lexState.page===0?'disabled':'')+'<small>'+(lexState.page+1)+' / '+(maxPage+1)+'</small>'+btn('下一页','setLexPage('+(lexState.page+1)+')','small',lexState.page>=maxPage?'disabled':'')+'</div>':'')+
 '</section></div>',training,'m20')
 let inp=$('#lexQ');if(inp)inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();applyLexSearch()}}
}
function applyLexSearch(){lexState.q=$('#lexQ')?.value||'';lexState.page=0;lexiconHub()}
function setLexLv(v){lexState.lv=v;lexState.page=0;lexiconHub()}
function setLexStatus(v){lexState.status=v;lexState.page=0;lexiconHub()}
function setLexTopic(v){lexState.topic=v;lexState.page=0;lexiconHub()}
function setLexPage(p){lexState.page=p;lexiconHub()}
function sayLex(id){
 let item=glossById[id]||GLOSS.find(x=>x.id===id);if(!item)return
 if(!canHear())return notice('需在手机设置中安装离线英语语音包')
 speakWords(item.en+'. '+item.phrase,0.92,'lex')
}
function toggleLexOk(id){
 if(P.lexOk[id])delete P.lexOk[id];else P.lexOk[id]=1
 save();lexiconHub()
}

function flashStart(){
 let poolList=filteredLexicon();if(!poolList.length)return notice('当前筛选下没有词卡')
 let cards=shuffle(poolList).slice(0,12)
 flash={cards,at:0,flipped:false,known:0}
 renderFlash()
}
function renderFlash(){
 let f=flash;if(!f)return
 let q=f.cards[f.at],gate=byId[q.id]
 page('flashPage',bar('记忆闪卡 '+(f.at+1)+'/'+f.cards.length,'lexiconHub()',pill(ic('tick',15)+f.known))+
 '<div class="scroll"><section class="paper"><div class="segments">'+f.cards.map((_,k)=>'<b class="'+(k<f.at?'past':k===f.at?'current':'')+'"></b>').join('')+'</div>'+
 '<div class="flashCard '+(f.flipped?'flipped':'')+'" onclick="flipFlash()">'+
 '<small class="lexTopic">'+esc(q.topic)+' · '+['进阶','挑战','精英'][q.level-1]+'</small>'+
 '<h2>'+esc(q.en)+'</h2>'+
 (!f.flipped?'<p class="flashHint">搭配线索：'+esc(q.phrase.replace(new RegExp('\\b'+q.en+'\\b','i'),'_____'))+'</p><small>轻触卡片翻转查看释义与考点</small>':
 '<div class="flashBack"><b>'+esc(q.phrase)+'</b><p>'+esc(q.cn)+'（词义：'+esc(q.zh)+'）</p>'+(gate?'<small>'+esc(gate.why)+'</small>':'')+'</div>')+
 '</div>'+
 '<div class="row" style="justify-content:center;margin:10px 0">'+btn(ic('sound',16)+' 朗读单词与搭配',"sayLex('"+q.id+"')",'small')+'</div>'+
 (f.flipped?'<div class="row pair">'+btn('还需巩固 · 加入复习','rateFlash(false)','soft')+btn(ic('tick',17)+' 已熟练掌握','rateFlash(true)','soft active')+'</div>':
 btn('翻转查看答案','flipFlash()','action shine'))+
 '</section></div>',lexiconHub,'m20')
}
function flipFlash(){if(!flash)return;flash.flipped=!flash.flipped;fx('tap');renderFlash()}
function rateFlash(ok){
 let f=flash;if(!f)return
 let q=f.cards[f.at]
 if(ok){P.lexOk[q.id]=1;f.known++;P.xp+=3}
 else{delete P.lexOk[q.id];let key='spell_'+q.id,l=saga.drill[key]||{n:0,good:0};l.n++;l.box=0;l.due=Date.now()+600000;saga.drill[key]=l;P.xp+=1}
 P.days[day()]=(P.days[day()]||0)+1;save();fx(ok?'good':'tap')
 if(++f.at<f.cards.length){f.flipped=false;renderFlash();return}
 let pay=f.known*2+8;P.money+=pay;save();fx('win')
 page('debrief','<div class="scroll"><div class="paper report">'+cap('记忆闪卡特训完成')+
 '<h2>掌握 '+f.known+' / '+f.cards.length+' 张词卡</h2><p>'+pill(ic('coin',18)+' +'+pay)+'</p>'+
 '<p class="note">标记「还需巩固」的词条已自动排入拼写工坊复习队列。</p>'+
 btn('再抽一组闪卡','flashStart()','action shine')+btn('返回云海词典','lexiconHub()','textbtn')+'</div></div>',lexiconHub,'m20')
}

// 4. 4-Dimension IELTS Academic Writing Heuristic Analyzer (四维草稿诊断)
function analyzeEssay4(text,q,min){
 let n=wc(text),paras=text.split(/\n+/).map(s=>s.trim()).filter(s=>wc(s)>0)
 let sents=text.split(/[.!?]+(?:\s|$)/).map(s=>s.trim()).filter(s=>wc(s)>0)
 let longSents=sents.filter(s=>wc(s)>35).length,shortSents=sents.filter(s=>wc(s)<6).length
 let lower=text.toLowerCase(),words=lower.match(/[a-z]+(?:'[a-z]+)?/g)||[]
 let uniqueRatio=words.length?Math.round(new Set(words).size/words.length*100):0

 // TR / TA checks
 let hasOverview=/\b(overall|in general|generally speaking|it is clear that|at first glance|as a whole)\b/i.test(text)
 let hasPosition=/\b(i believe|in my view|in my opinion|i agree|i disagree|outweigh|this essay argues|on balance)\b/i.test(text)
 let hasDataComp=/\b(compared with|in contrast|whereas|while|respectively|accounted for|proportion|percentage|doubled|exceeded|followed by|remained)\b/i.test(text)
 let trNotes=[]
 trNotes.push(n<min?'字数 '+n+'/'+min+' 词（尚缺 '+(min-n)+' 词，雅思字数不足会直接影响 Task Achievement）':'字数 '+n+' 词（已达标 '+min+'+ 词）')
 trNotes.push('共分 '+paras.length+' 段'+(paras.length<3?'（建议分成 4–5 段：引言、总览/立场、主体段、结论）':paras.length>6?'（段落偏碎，建议合并为 4–5 个核心段落）':'（分段结构合理）'))
 if(q.part===1){
  trNotes.push(hasOverview?'检测到总览信号词（如 Overall），符合 Task 1 核心评分要求':'未检测到明显总览标志（建议用 Overall, 独立写出核心趋势或极值概括）')
  if(!hasDataComp)trNotes.push('建议增加横向对比表达（如 whereas, respectively, compared with）')
 }else{
  trNotes.push(hasPosition?'立场表达清晰':'未检测到明确的个人立场标志（建议用 On balance, I believe... 明确回应题目）')
 }

 // CC checks
 const linkers=['however','therefore','moreover','furthermore','consequently','nevertheless','in contrast','by contrast','for instance','for example','although','whereas','meanwhile','in addition','as a result']
 let usedLinkers=linkers.filter(l=>new RegExp('\\b'+l+'\\b','i').test(text))
 let mech=/\b(firstly|secondly|thirdly|last but not least|in a nutshell)\b/i.test(text)
 let ccNotes=['检测到 '+usedLinkers.length+' 类逻辑衔接词'+(usedLinkers.length?'（'+usedLinkers.slice(0,5).join(', ')+'）':'（建议适当加入 however, by contrast, for instance 等自然衔接）')]
 if(mech)ccNotes.push('留意：包含 Firstly / Last but not least / In a nutshell 等模板化过渡词，可尝试改用代词指代（This shift / Such measures）实现更自然的衔接')

 // LR checks
 const informal=[["don't",'do not'],["can't",'cannot'],["won't",'will not'],["isn't",'is not'],["aren't",'are not'],["it's",'it is'],["that's",'that is'],['a lot of','a substantial number/amount of'],['lots of','numerous / considerable'],['kids','children / pupils'],['stuff','materials / items'],['get ','obtain / become / receive'],['gonna','going to'],['really','considerably / particularly']]
 let badRegister=informal.filter(([k])=>lower.includes(k)).slice(0,4)
 const acadWords=['significant','substantial','proportion','consequently','demonstrate','contribute','alternative','sustainable','infrastructure','phenomenon','maintain','decline','allocate','priority','requirement','evidence','perspective','inevitable','mitigate','feasible']
 let hitAcad=acadWords.filter(w=>lower.includes(w.slice(0,7)))
 let freq={};for(let w of lower.match(/[a-z]{5,}/g)||[])freq[w]=(freq[w]||0)+1
 let repeats=Object.keys(freq).filter(w=>freq[w]>=4).sort((a,b)=>freq[b]-freq[a]).slice(0,4)
 let lrNotes=['词汇丰富度（TTR）'+uniqueRatio+'% · 学术高频词命中 '+hitAcad.length+' 项']
 if(badRegister.length)lrNotes.push('口语化/缩写提醒：'+badRegister.map(([a,b])=>a.trim()+' → 建议改写为 '+b).join('；'))
 if(repeats.length)lrNotes.push('高频重复长词：'+repeats.map(w=>w+' ×'+freq[w]).join('，')+'（核心术语除外，其余建议同义替换）')

 // GRA checks
 let hasSub=/\b(which|that|who|where|although|even though|unless|provided that|whereas|while|if)\b/i.test(text)
 let hasPassive=/\b(is|are|was|were|be|been)\s+[a-z]+(ed|en|wn|lt|pt)\b/i.test(text)
 let graNotes=['共 '+sents.length+' 句（平均每句 '+(sents.length?Math.round(n/sents.length):0)+' 词）']
 graNotes.push((hasSub?'已使用从句复合结构':'建议增加定语从句/让步状语从句提升句式跨度')+' · '+(hasPassive?'包含被动语态结构':'流程/客观陈述可适当运用被动语态'))
 if(longSents)graNotes.push('有 '+longSents+' 个超长句（>35 词），请核查是否存在逗号拼接（comma splice）或从句套叠过深')
 if(shortSents>1)graNotes.push('有 '+shortSents+' 个超短句（<6 词），可考虑与邻句合并')

 const block=(badge,title,items)=>'<div class="auditCard"><b><span class="auditTag">'+badge+'</span> '+title+'</b><ul>'+items.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></div>'
 return '<div class="auditGrid">'+
  block('TR/TA','任务回应与结构',trNotes)+
  block('CC','连贯与衔接',ccNotes)+
  block('LR','词汇资源与语域',lrNotes)+
  block('GRA','语法多样性与句长',graNotes)+
  '<small class="note">本诊断基于雅思学术类四维特征离线分析，论点严密性与细微语法请结合上方参考范文进一步核对。</small></div>'
}
