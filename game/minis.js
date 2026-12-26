'use strict'
window.PROOFS=window.PROOFS||[]
window.TELE=window.TELE||[]
let mini=null,miniSelected='spell',miniLv=1,miniTopic=0,miniBase='expHub'
const getSpellLinkBank=()=>{
 if(typeof getExamWords!=='function')return GLOSS
 let k=curExamKey(),words=getExamWords(k,true)
 return k==='ielts'?[...words,...GLOSS]:words
}
const getMiniPosFilters=()=>{
 let base=[['all','全部词类'],['n','名词 n.'],['v','动词 v.'],['a','形容词 adj.'],['d','副词 adv.']]
 if(typeof curExamKey==='function'&&curExamKey()==='ielts')base.push(['col','雅思搭配'])
 return base
}
const miniSets={spell:GLOSS,sort:SENTENCES,link:GLOSS,proof:PROOFS,tele:TELE}
const miKey=(type,card)=>type+'_'+(card.id||SENTENCES.indexOf(card))
const miniErrors=()=>Object.entries(saga.drill).filter(([k,v])=>v.box!=null&&v.box<3)
const miniDues=()=>miniErrors().filter(([k,v])=>v.due<=Date.now())
function miniMenu(){
 miniSets.proof=PROOFS;miniSets.tele=TELE
 let spLen=getSpellLinkBank().length,ebName=typeof curExamBook==='function'?curExamBook().pill:'核心词'
 return menuEntry('card','拼写工坊',ebName+' '+spLen+' 词 · 首字母辅助与拼词提示',"pickMini('spell')",2)+
 menuEntry('pen','句子拼图',SENTENCES.length+' 句 · 意群提示还原学术句',"pickMini('sort')",1)+
 menuEntry('mag','词义连线',ebName+' · 6 组中英配对 · 错配可重试',"pickMini('link')",3)+
 (PROOFS.length?menuEntry('wrench','语法排雷坊',PROOFS.length+' 句 · 容错排除找病句',"pickMini('proof')",4):'')+
 (TELE.length?menuEntry('wave','电报听辨局',TELE.length+' 条 · 慢速听音破译词块',"pickMini('tele')",0):'')+
 (miniErrors().length?menuEntry('review','互动工坊错题',miniDues().length+' 题到期 · '+miniErrors().length+' 题待掌握','miniReview()',4):'')
}
function pickMini(type){
 miniSets.proof=PROOFS;miniSets.tele=TELE
 miniSelected=type;miniBase=current==='training'?'training':current==='arcadeHub'?'arcadeHub':'expHub'
 let isVocab=['spell','link'].includes(type),filters=getMiniPosFilters()
 if(miniTopic>=filters.length)miniTopic=0
 let bank=isVocab?getSpellLinkBank():miniSets[type],done=bank.filter(q=>saga.drill[miKey(type,q)]).length
 let ebHtml=(isVocab&&typeof curExamBook==='function')?'<div class="row" style="background:#eef7fc;padding:7px 10px;border-radius:12px;margin-bottom:6px"><small style="color:#114873;font-weight:bold">📚 当前词库：'+esc(curExamBook().title)+'</small>'+btn('换词书',"examModal('pickMini(\\''+miniSelected+'\\')')",'small','style="min-height:28px;padding:2px 9px;font-size:12px"')+'</div>':''
 modal('<div class="row"><h2>'+miniLabels[type]+'</h2>'+circ('close','closePop()','关闭')+'</div>'+ebHtml+'<p class="note">'+
 ({spell:'用字母拼出目标考试词汇，轻松模式自动填首字母，卡住可点「💡 填一格」。',
   sort:'按中文提示依次点选意群，可随时点「💡 提示一块」。',
   link:'先选英文，再配对中文词义。答错可重试，首次配对成功得分。',
   proof:'先点出含语病的一段（带免罚容错与「💡 排除一段」），再选正确改法。',
   tele:'播放空港英语电报，按顺序点选关键信息词块，支持文字骨架辅助。'})[type]+'</p>'+
 cap('已练 '+done+' / '+bank.length)+tabList(['进阶','挑战','精英'],miniLv-1,'miniSetLevel')+
 (isVocab?'<div class="topicList">'+filters.map(([,label],i)=>btn(label,'setTopic('+i+')','small '+(miniTopic===i?'active':''))).join('')+'</div>':'')+
 btn('开始挑战','freeMini()','action shine'))
}
function setTopic(n){miniTopic=n;pickMini(miniSelected)}
function miniSetLevel(i){miniLv=i+1;pickMini(miniSelected)}
function freeMini(){miniStart(miniSelected,miniLv,null,miniBase)}
function miniChoose(type,level,count,source){
 miniSets.proof=PROOFS;miniSets.tele=TELE
 let isVocab=['spell','link'].includes(type),filters=getMiniPosFilters()
 let bank=isVocab?getSpellLinkBank():(miniSets[type]||[]),rev=source==='review',now=Date.now()
 let posKey=(['training','expHub','arcadeHub'].includes(source)&&isVocab&&filters[miniTopic])?filters[miniTopic][0]:'all'
 let log=q=>saga.drill[miKey(type,q)]
 function weight(q){
  let l=log(q)
  if(!l)return 0
  if(l.box!=null&&l.box<3&&(rev||l.due<=now))return -5+l.due/1e12
  return l.n
 }
 let matchFilter=q=>posKey==='all'?true:posKey==='col'?q.idx==null:q.pos===posKey
 let all=bank.filter(q=>(!level||q.level===level)&&matchFilter(q))
 if(all.length<count)all=bank.filter(matchFilter)
 if(all.length<count)all=bank.slice()
 let sorted=shuffle(all).sort((q,r)=>weight(q)-weight(r))
 if(rev&&type!=='link')sorted=sorted.filter(q=>log(q)?.box!=null&&log(q).box<3)
 let used=new Set(),chosen=[]
 for(let q of sorted){
  let uniq=type==='link'?(q.zh+'|'+q.en.toLowerCase()):(q.id||q.zh||q.voice)
  if(type==='link'&&chosen.some(c=>c.zh===q.zh||c.en.toLowerCase()===q.en.toLowerCase()))continue
  if(used.has(uniq))continue
  used.add(uniq);chosen.push(q);if(chosen.length===count)break
 }
 return chosen
}
function miniMark(q,ok){
 let type=mini.type,key=miKey(type,q),l=saga.drill[key]||{n:0,good:0},now=Date.now()
 l.n++;l.good+=+ok
 if(!ok){l.box=0;l.due=now+600000}
 else if(l.box!=null&&l.box<3&&l.due<=now){l.box++;l.due=now+[0,86400000,259200000,0][l.box]}
 saga.drill[key]=l;P.days[day()]=(P.days[day()]||0)+1;addToday(type)
 if(typeof grantGrowth==='function')grantGrowth(ok?6:1,ok?.25:.05);else{P.xp+=ok?6:1;save()}
}
function findMiniObj(type,id){
 if(type==='sort')return SENTENCES[+id]
 if(type==='proof')return PROOFS.find(c=>c.id===id)
 if(type==='tele')return TELE.find(c=>c.id===id)
 return (typeof vocab8ById!=='undefined'&&vocab8ById[id])||GLOSS.find(c=>c.id===id)
}
function miniReview(){
 miniSets.proof=PROOFS;miniSets.tele=TELE
 let pending=miniErrors(),now=Date.now()
 if(!pending.length)return review()
 page('review',bar('挑战错题','review()',pill(ic('clock',16)+miniDues().length+' 到期'))+
 '<div class="scroll"><div class="paper">'+cap('到期答对三次即可掌握')+
 Object.keys(miniLabels).map(t=>{
  let errs=pending.filter(([k])=>k.startsWith(t+'_')),n=errs.filter(([k,l])=>l.due<=now).length
  if(!errs.length)return ''
  return menuEntry(tagIco[t]||'card',miniLabels[t],n+' 题到期 · '+errs.length+' 题待掌握',"miniStart('"+t+"',0,null,'review')",1)
 }).join('')+
 '<p class="note">点选上方项目优先复习错题。提前答对不推进复习，答错后 10 分钟再练。连线挑战会补足 6 组。</p>'+
 pending.sort((a,b)=>a[1].due-b[1].due).map(([k,l])=>{
  let [type,id]=k.split('_'),q=findMiniObj(type,id),date=new Date(l.due)
  return !q?'':'<div class="rev"><label>'+miniLabels[type]+' · '+l.box+'/3</label><small>'+(l.due<=now?'现在复习':(date.getMonth()+1)+'月'+date.getDate()+'日 '+pad(date.getHours())+':'+pad(date.getMinutes()))+'</small>'+noteFor(miniCard(q,type))+'</div>'
 }).join('')+'</div></div>',review,'m11')
}
function miniCard(q,type=''){
 if(q.parts)return {q:q.tag+' · '+q.zh,text:q.parts.join(' '),a:0,opts:[q.parts.map((p,i)=>i===q.err?q.fixes[0]:p).join(' ')],why:q.why}
 if(q.tokens)return {q:q.tag+' · 电报破译',text:q.voice+'\n'+q.clue,a:0,opts:[q.tokens.join(' · ')],why:q.why}
 let sort=Array.isArray(q.en)
 return {q:q.zh,text:sort?q.zh:q.cn,a:0,opts:[sort?q.en.join(' '):q.phrase],why:sort?q.why:q.en+' · '+q.zh}
}
function miniStart(type,level,exp=null,source='expHub'){
 if(['balloon','hopper','flip','sorter'].includes(type)&&typeof startArcadeGame==='function')return startArcadeGame(type,level,exp,source)
 job=quiz=null
 let list=miniChoose(type,level,exp?.num||(type==='link'?6:5),source)
 if(!list.length)return notice('本组暂无可用题目')
 let bgMap={link:'m11',sort:'m16',spell:'m10',proof:'m18',tele:'m21'}
 mini={type,level,exp,source,list,at:0,score:0,logs:[],bg:exp?mapArt[exp.m]:(bgMap[type]||'m10')}
 if(type==='link')linkStart()
 else if(type==='proof')proofPage()
 else if(type==='tele')telePage()
 else tilePage()
}
function miniHome(){
 silence()
 if(mini.exp)expRoad()
 else if(mini.source==='training')training()
 else if(mini.source==='arcadeHub')arcadeHub()
 else if(mini.source==='review')miniReview()
 else if(mini.source==='daily')dailyPage()
 else expHub()
}
function miniQuit(){
 silence()
 if(mini.exp)return expAbort()
 modal('<h2>结束挑战？</h2><p>已完成的题目会保存，整组结束后才会发放金币。</p>'+btn('继续','closePop()')+btn('结束本组','miniHome()','textbtn'))
}
function miniBar(){
 let m=mini
 return bar(miniLabels[m.type],'miniQuit()',pill(ic('tick',15)+'<span id="miniPoints">'+m.score+(m.exp?' / '+m.exp.need:'')+'</span>'))+
 '<div class="segments">'+m.list.map((_,k)=>'<b class="'+(k<m.at?'past':k===m.at?'current':'')+'"></b>').join('')+'</div>'
}

// 1 & 2: Spelling Workshop & Sentence Jigsaw (with Smart Assist!)
function tilePage(){
 let m=mini,q=m.q=m.list[m.at],spell=m.type==='spell',df=P.diff??0
 m.tiles=spell?q.en.split(''):q.en.slice()
 m.order=shuffle(m.tiles.map((a,i)=>i));m.selected=[];m.done=false;m.hints=df===0?2:1
 if(m.order.map(i=>m.tiles[i]).join('|')===m.tiles.join('|'))m.order.reverse()
 if(df===0||m.exp&&hasItem(4))m.selected=[0]
 let clue=spell?(q.idx!=null?('_____  '+(q.ph||'['+q.en.length+' 字母]')):q.phrase.replace(new RegExp('\\b'+q.en+'\\b'),'_____')):q.zh
 let spellDef=spell?(q.idx!=null?esc(q.cn||q.zh):(q.cn&&q.cn!==q.zh?esc(q.cn)+'（'+esc(q.zh)+'）':esc(q.zh))):''
 page('tilePage',miniBar()+'<div class="scroll"><div class="paper tiles '+(spell?'letters':'clauses')+'">'+
 '<div class="row"><label>'+(spell?q.topic+' · 拼写挑战':'按中文还原目标句')+'</label><small>'+pad(m.at+1)+' / '+pad(m.list.length)+'</small></div>'+
 '<h3>'+esc(clue)+'</h3>'+
 (spell?'<div class="row"><b>'+spellDef+'</b>'+btn(ic('sound',16)+' 听词',"readTile()",'small')+'</div>':'')+
 '<div id="assembled"></div><div class="row tileTools">'+
 btn(ic('bulb',15)+' '+(spell?'填一格':'提示一块'),'tileHint()','hintBtn')+
 btn('清空','tileUndo(-1)','textbtn')+btn(ic('retry',15)+' 撤回','tileUndo(-2)','textbtn')+'</div>'+
 '<div id="tileBox"></div><div id="tileWhy"></div><div id="tileFoot"></div></div></div>',miniQuit,m.bg)
 drawTiles()
}
function tileHint(){
 let m=mini;if(!m||m.done)return
 let pos=0
 while(pos<m.selected.length&&m.selected[pos]===pos)pos++
 m.selected=m.selected.slice(0,pos)
 if(pos<m.tiles.length){m.selected.push(pos);fx('tap');drawTiles()}
}
function readTile(){if(canHear())speakWords(mini.q.en,1,'spelling');else notice('需要在手机上安装离线英语语音')}
function drawTiles(){
 let m=mini,sel=m.selected,spell=m.type==='spell'
 $('#assembled').innerHTML=sel.map((i,k)=>btn(esc(m.tiles[i]),'tileUndo('+k+')','chip setTile')).join('')+
 (spell?'<u></u>'.repeat(m.tiles.length-sel.length):!sel.length?'<small>点选下方意群，依次放入这里</small>':'')
 $('#tileBox').innerHTML=m.order.map(i=>btn(esc(m.tiles[i]),'tileInsert('+i+')','chip',sel.includes(i)?'disabled':'')).join('')
 $('#tileFoot').innerHTML=btn(sel.length<m.tiles.length?'还差 '+(m.tiles.length-sel.length)+(spell?' 个字母':' 个意群'):'提交答案','tileCheck()','action',sel.length<m.tiles.length?'disabled':'')+btn('查看答案，记为错题','tileCheck(true)','textbtn')
}
function tileUndo(k){
 let m=mini;if(m.done)return
 if(k===-1)m.selected=[];else if(k===-2)m.selected.pop();else m.selected.splice(k,1)
 drawTiles()
}
function tileInsert(i){let m=mini;if(m.done||m.selected.includes(i))return;m.selected.push(i);drawTiles()}
function tileCheck(skip=false){
 let m=mini;if(m.done||!skip&&m.selected.length!==m.tiles.length)return
 m.done=true
 let glue=m.type==='spell'?'':' ',mine=m.selected.map(i=>m.tiles[i]).join(glue),ok=!skip&&mine===m.tiles.join(glue)
 let q=miniCard(m.q)
 m.logs.push({q,ok,choice:skip?'查看答案':mine})
 if(ok)m.score++
 miniMark(m.q,ok);fx(ok?'good':'bad')
 $('#miniPoints').textContent=m.score+(m.exp?' / '+m.exp.need:'')
 $('#assembled').className=ok?'yes':'no'
 $$('#assembled button').forEach(b=>b.disabled=true);$('.tileTools').hidden=true;$('#tileBox').innerHTML=''
 $('#tileWhy').innerHTML='<div class="result '+(ok?'correct':'incorrect')+'"><b>'+(ok?'正确':'对照参考答案')+'</b><p><strong>'+esc(q.opts[0])+'</strong></p>'+esc(q.why)+(ok?'':'<p>已加入互动工坊错题。</p>')+'</div>'
 $('#tileFoot').innerHTML=btn(m.at===m.list.length-1?'查看结果':'下一题','tileNext()')
 $('.tilePage .scroll').scrollTo({top:9999,behavior:'smooth'})
}
function tileNext(){if(!mini.done)return;if(++mini.at<mini.list.length)tilePage();else miniEnd()}

// 3: Meaning Match
function linkStart(){
 let m=mini
 m.left=-1;m.broken=[];m.matched=[];m.right=shuffle(m.list.map((_,i)=>i));m.block=false;m.chain=0
 page('linkPage',miniBar()+'<div class="scroll"><div class="paper matching"><div class="row"><b>先选英文，再点中文</b><label id="combo">连击 ×0</label></div>'+
 '<div class="pairBoard"><svg id="wires"></svg>'+m.list.map((q,k)=>btn(esc(q.en),'linkLeft('+k+')','node en','id="ln'+k+'"')+btn(esc(m.list[m.right[k]].zh),'linkRight('+m.right[k]+')','node zh','id="rn'+m.right[k]+'"')).join('')+'</div>'+
 '<div id="linkInfo">每个英文词首次配对成功得 1 分。'+(m.exp?'本关至少要得 '+m.exp.need+' 分。':'错配后可再试。')+'</div><div id="linkNext"></div></div></div>',miniQuit,m.bg)
}
function linkLeft(i){
 let m=mini;if(m.block||m.matched.includes(i))return
 $$('.en.pick').forEach(el=>el.classList.remove('pick'))
 m.left=i;$('#ln'+i).classList.add('pick')
 $('#linkInfo').innerHTML='<strong>'+esc(m.list[i].phrase)+'</strong><br>根据上方词条与音标/搭配，选择右侧对应的中文词义。'
}
function linkRight(i){
 let m=mini,k=m.left;if(m.block||m.matched.includes(i))return
 if(k<0)return notice('先选左边的英文')
 let a=$('#ln'+k),b=$('#rn'+i),q=m.list[k]
 if(k!==i){
  if((P.diff??0)>0)m.broken[k]=true
  m.chain=0;m.block=true;b.classList.add('glitch');a.classList.add('glitch')
  $('#linkInfo').textContent=((P.diff??0)===0?'轻松免扣分，再试一次 · ':'再试一次 · ')+q.phrase;$('#combo').textContent='连击 ×0';fx('bad')
  setTimeout(()=>{b.classList.remove('glitch');a.classList.remove('glitch');m.block=false},400)
  return
 }
 m.left=-1;m.matched.push(k);m.at++
 a.classList.remove('pick');a.classList.add('joined');b.classList.add('joined')
 let ok=!m.broken[k];if(ok){m.chain++;m.score++}
 a.disabled=b.disabled=true
 let y1=a.offsetTop+a.offsetHeight/2,y2=b.offsetTop+b.offsetHeight/2,x1=a.offsetLeft+a.offsetWidth,x2=b.offsetLeft
 $('#wires').innerHTML+='<path d="M'+(x1-3)+' '+y1+' C'+(x1+24)+' '+y1+','+(x2-24)+' '+y2+','+(x2+3)+' '+y2+'" stroke="'+(ok?'#0da088':'#ed9238')+'" stroke-width="3" fill="none"/>'
 m.logs.push({q:miniCard(q),ok,choice:ok?q.zh:'重试后成功'})
 miniMark(q,ok);fx('good')
 $('#combo').textContent='连击 ×'+m.chain;$('#miniPoints').textContent=m.score+(m.exp?' / '+m.exp.need:'')
 $$('.segments b').forEach((b,j)=>b.className=j<m.at?'past':'')
 $('#linkInfo').innerHTML='<strong>'+esc(q.phrase)+'</strong><br>'+esc(q.cn)
 if(m.at===m.list.length){$('#linkNext').innerHTML=btn('查看结果','miniEnd()');$('.linkPage .scroll').scrollTo({top:9999,behavior:'smooth'})}
}

// 4: Academic Proofreader (语法排雷坊 — now with Forgiving Retries & Smart Eliminate!)
function proofPage(){
 let m=mini,q=m.q=m.list[m.at],df=P.diff??0
 m.done=false;m.seg=-1;m.fixOrder=shuffle([0,1,2]);m.retries=[2,1,0][df];m.hinted=false
 let blind=m.exp&&hasItem(12)?shuffle([0,1,2,3].filter(i=>i!==q.err))[0]:-1
 page('proofPage',miniBar()+'<div class="scroll"><div class="paper question">'+
 '<div class="row qhead"><label>语法排雷 · '+esc(q.tag)+'</label><div class="row" style="gap:6px">'+btn(ic('bulb',15)+' 排除一段','proofHint()','hintBtn','id="pHintBtn"')+'<small>'+pad(m.at+1)+' / '+pad(m.list.length)+'</small></div></div>'+
 '<p class="note" style="margin:0 0 10px">'+esc(q.zh)+'</p>'+
 '<div class="ask">第一步：点出下列句子中含语法或搭配错误的一段'+(m.retries?'（可容错排除 '+m.retries+' 次）':'')+'</div>'+
 '<div class="proofSegs">'+q.parts.map((p,i)=>btn('<b>'+(i+1)+'</b><span>'+esc(p)+'</span>','proofPickSeg('+i+')','opt proofSeg'+(i===blind?' dismissOpt':''),'data-s="'+i+'"'+(i===blind?' disabled':''))).join('')+'</div>'+
 '<div id="proofFixes"></div><div id="proofWhy"></div><div id="proofFoot"></div></div></div>',miniQuit,m.bg)
}
function proofHint(){
 let m=mini,q=m.q;if(!m||m.done||m.hinted)return
 m.hinted=true;if($('#pHintBtn'))$('#pHintBtn').disabled=true
 let safe=$$('.proofSeg').filter(el=>!el.disabled&&Number(el.dataset.s)!==q.err)
 if(safe.length){let el=shuffle(safe)[0];el.disabled=true;el.classList.add('dismissOpt');fx('tap');notice('已为你排除一段无语病内容')}
}
function proofPickSeg(i){
 let m=mini,q=m.q;if(m.done||m.lockedSeg)return
 m.seg=i
 if(i!==q.err){
  if(m.retries>0){
   m.retries--;fx('tap')
   let el=$('.proofSeg[data-s="'+i+'"]');if(el){el.disabled=true;el.classList.add('dismissOpt')}
   notice('第 '+(i+1)+' 段语法正确，已为你排除！请再选其他段')
   return
  }
  proofFinish(false,'误判第 '+(i+1)+' 段：'+q.parts[i])
  return
 }
 m.lockedSeg=true;if($('#pHintBtn'))$('#pHintBtn').disabled=true
 $$('.proofSeg').forEach(el=>{el.disabled=true;el.classList.toggle('picked',Number(el.dataset.s)===i)})
 fx('tap')
 $('#proofFixes').innerHTML='<div class="ask" style="margin-top:14px">第二步：已找准病句段！选择最地道的修正写法</div><div class="answers">'+
  m.fixOrder.map((fk,idx)=>btn('<b>'+String.fromCharCode(65+idx)+'</b><span>'+esc(q.fixes[fk])+'</span>','proofPickFix('+fk+')','opt proofFix','data-f="'+fk+'"')).join('')+'</div>'
 $('.proofPage .scroll').scrollTo({top:9999,behavior:'smooth'})
}
function proofPickFix(fk){
 let m=mini,q=m.q;if(m.done)return
 proofFinish(fk===0,q.fixes[fk])
}
function proofFinish(ok,choiceTxt){
 let m=mini,q=m.q;m.done=true;if($('#pHintBtn'))$('#pHintBtn').disabled=true
 $$('.proofSeg').forEach(el=>{let s=Number(el.dataset.s);el.disabled=true;el.classList.remove('picked');if(s===q.err)el.classList.add(ok?'right':'wrong');else if(s===m.seg)el.classList.add('wrong')})
 $$('.proofFix').forEach(el=>{let f=Number(el.dataset.f);el.disabled=true;el.classList.add(f===0?'right':q.fixes[f]===choiceTxt?'wrong':'other')})
 if(ok)m.score++
 m.logs.push({q:miniCard(q,'proof'),ok,choice:choiceTxt})
 miniMark(q,ok);fx(ok?'good':'bad')
 $('#miniPoints').textContent=m.score+(m.exp?' / '+m.exp.need:'')
 let cleanSent=q.parts.map((p,idx)=>idx===q.err?q.fixes[0]:p).join(' ')
 $('#proofWhy').innerHTML='<div class="result '+(ok?'correct':'incorrect')+'"><b>'+ic(ok?'tick':'close',18)+' '+(ok?'排雷成功！':'解析参考')+'</b><p>原句病灶：<strong>'+esc(q.parts[q.err])+'</strong> → <strong>'+esc(q.fixes[0])+'</strong></p><p class="script">'+esc(cleanSent)+'</p>'+esc(q.why)+'</div>'
 $('#proofFoot').innerHTML=btn(m.at===m.list.length-1?'查看结果':'下一句 '+ic('next',17),'proofNext()')
 $('.proofPage .scroll').scrollTo({top:9999,behavior:'smooth'})
}
function proofNext(){if(!mini.done)return;if(++mini.at<mini.list.length)proofPage();else miniEnd()}

// 5: Sky Telegraph Dictation (电报听辨局 — with Easy skeleton & Hint!)
function telePage(){
 let m=mini,q=m.q=m.list[m.at],df=P.diff??0
 m.done=false;m.plays=0;m.selected=[];m.textMode=!canHear()||df===0
 m.pool=shuffle([...q.tokens,...q.distractors])
 if(m.exp&&hasItem(11))m.selected=[m.pool.indexOf(q.tokens[0])]
 page('telePage',miniBar()+'<div class="scroll"><div class="paper tiles clauses">'+
 '<div class="row qhead"><label>电报听辨 · '+esc(q.tag)+'</label><small>'+pad(m.at+1)+' / '+pad(m.list.length)+'</small></div>'+
 '<div class="listen" id="telePlayer">'+btn(ic('play',17)+' <span id="playLabel">收听空港电报</span>','playTele(1)','sound')+btn('0.78×','playTele(.78)','speed')+'</div>'+
 '<div id="teleClueBox">'+(m.textMode?teleClueHtml(q):'')+'</div>'+
 '<p class="ask" style="margin:10px 0 6px">'+esc(q.clue)+'</p>'+
 '<div id="assembled"></div>'+
 '<div class="row tileTools">'+btn(ic('bulb',15)+' 提示一项','teleHint()','hintBtn')+btn('清空','teleUndo(-1)','textbtn')+btn(ic('retry',15)+' 撤回','teleUndo(-2)','textbtn')+(!m.textMode?btn('显示文字线索','teleFallback()','textbtn'):'')+'</div>'+
 '<div id="tileBox"></div><div id="tileWhy"></div><div id="tileFoot"></div></div></div>',miniQuit,m.bg)
 drawTele()
}
function teleHint(){
 let m=mini;if(!m||m.done)return
 let q=m.q,pos=0
 while(pos<m.selected.length&&m.pool[m.selected[pos]]===q.tokens[pos])pos++
 m.selected=m.selected.slice(0,pos)
 if(pos<q.tokens.length){
  let idx=m.pool.indexOf(q.tokens[pos])
  if(idx>=0){m.selected.push(idx);m.textMode=true;fx('tap');drawTele()}
 }
}
function teleClueHtml(q){
 let masked=q.voice
 for(let tk of q.tokens){
  let w=tk.split(/\s+/)[0]
  if(w&&w.length>1)masked=masked.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'),'[···]')
 }
 return '<div class="notice">电报骨架线索：<p class="script" style="margin:5px 0 0">'+esc(masked)+'</p></div>'
}
function teleFallback(){
 if(!mini||mini.type!=='tele')return
 mini.textMode=true
 if($('#teleClueBox'))$('#teleClueBox').innerHTML=teleClueHtml(mini.q)
}
function playTele(speed){
 if(!mini||mini.type!=='tele')return
 if(speech==='tele'){silence();$('#playLabel').textContent='重新播放';return}
 mini.plays++;$('#playLabel').textContent='停止电报'
 speakWords(mini.q.voice,speed,'tele')
}
function drawTele(){
 let m=mini,q=m.q,sel=m.selected,need=q.tokens.length
 $('#assembled').innerHTML=sel.map((i,k)=>btn(esc(m.pool[i]),'teleUndo('+k+')','chip setTile')).join('')+
  (!sel.length?'<small>按电报顺序点选 '+need+' 个关键信息词块</small>':'')
 $('#tileBox').innerHTML=m.pool.map((txt,i)=>btn(esc(txt),'teleInsert('+i+')','chip',sel.includes(i)?'disabled':'')).join('')
 $('#tileFoot').innerHTML=btn(sel.length<need?'还需选 '+(need-sel.length)+' 项':'核验电报','teleCheck()','action',sel.length<need?'disabled':'')+btn('查看原文，记为错题','teleCheck(true)','textbtn')
}
function teleUndo(k){
 let m=mini;if(m.done)return
 if(k===-1)m.selected=[];else if(k===-2)m.selected.pop();else m.selected.splice(k,1)
 drawTele()
}
function teleInsert(i){
 let m=mini;if(m.done||m.selected.includes(i)||m.selected.length>=m.q.tokens.length)return
 m.selected.push(i);drawTele()
}
function teleCheck(skip=false){
 let m=mini,q=m.q;if(m.done)return
 if(!skip&&!m.textMode&&!m.plays)return notice('请先收听一遍电报，或点「显示文字线索」')
 if(!skip&&m.selected.length!==q.tokens.length)return
 silence();m.done=true
 let mine=m.selected.map(i=>m.pool[i]),ok=!skip&&mine.every((v,idx)=>v===q.tokens[idx])
 if(ok)m.score++
 m.logs.push({q:miniCard(q,'tele'),ok,choice:skip?'查看答案':mine.join(' · ')})
 miniMark(q,ok);fx(ok?'good':'bad')
 $('#miniPoints').textContent=m.score+(m.exp?' / '+m.exp.need:'')
 $('#assembled').className=ok?'yes':'no'
 $$('#assembled button').forEach(b=>b.disabled=true);$('.tileTools').hidden=true;$('#tileBox').innerHTML=''
 $('#tileWhy').innerHTML='<div class="result '+(ok?'correct':'incorrect')+'"><b>'+ic(ok?'tick':'close',18)+' '+(ok?'电报破译准确！':'电报破译参考')+'</b><p>电报关键项：<strong>'+esc(q.tokens.join(' · '))+'</strong></p><p class="script">'+esc(q.voice)+'</p>'+esc(q.why)+'</div>'
 $('#tileFoot').innerHTML=btn(m.at===m.list.length-1?'查看结果':'下一封电报 '+ic('next',17),'teleNext()')
 $('.telePage .scroll').scrollTo({top:9999,behavior:'smooth'})
}
function teleNext(){if(!mini.done)return;if(++mini.at<mini.list.length)telePage();else miniEnd()}

function miniEnd(){
 let m=mini;if(m.finished||m.at!==m.list.length)return
 m.finished=true;saga.drills++
 if(m.exp)return finishExp(m.exp,m.score,m.logs)
 let pay=Math.round((m.score*4+(m.score===m.list.length?12:0))*(typeof nurtureCoinMul==='function'?nurtureCoinMul():1))
 P.money+=pay;save();fx('win')
 page('debrief','<div class="scroll"><div class="paper report">'+cap(miniLabels[m.type])+
 '<h2>'+(m.type==='link'?'首次配对':'答对')+' '+m.score+' / '+m.list.length+'</h2><p>'+pill(ic('coin',18)+' +'+pay)+'</p>'+
 (m.source==='daily'?btn('回到每日委托','dailyPage()'):m.source==='review'?btn('返回错题','miniHome()'):btn('再来一组','freeMini()')+btn('返回','miniHome()','textbtn'))+
 cap('本组复盘')+m.logs.map(v=>'<div class="netNote '+(v.ok?'ok':'miss')+'">'+noteFor(v.q,v.choice)+'</div>').join('')+'</div></div>',miniHome,m.bg)
}
