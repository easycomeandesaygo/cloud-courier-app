'use strict'
const academyState=P.school||(P.school={lesson:0,log:{},sealsGiven:0})
if(typeof academyState.sealsGiven!=='number')academyState.sealsGiven=0
const schoolDecks=(()=>{
 let texts=new Map()
 for(let q of READ){if(!texts.has(q.text))texts.set(q.text,[]);texts.get(q.text).push(q)}
 let pieces=[...texts.values()].sort((a,b)=>b.length-a.length)
 let perLv=Math.min(40,...[1,2,3].map(n=>pieces.filter(p=>p[0].level===n).length))
 let total=perLv>=40&&ESSAY.length>=40&&SPEAK.length>=80&&WRITE.length>=240&&LEX.length>=1080&&RADIO.length>=120&&WORD.length>=120?120:90
 let per=total/3
 const exams=[1,2,3].flatMap(n=>pieces.filter(p=>p[0].level===n).slice(0,per))
 const graded=b=>[...b].sort((a,b)=>a.level-b.level)
 const active=b=>graded(b).filter((_,i,a)=>Math.floor((i+1)*total/a.length)>Math.floor(i*total/a.length))
 const listening=active(RADIO),words=active(WORD),writing=graded(WRITE),gates=graded(LEX)
 const essays=[1,2].map(n=>ESSAY.filter(q=>q.part===n))
 const speaking=[1,2,3].map(n=>SPEAK.filter(q=>q.part===n))
 return Array.from({length:total},(_,i)=>{
  let unit=Math.floor(i/3),isEssay=i%3===2,j=i-unit
  let out=isEssay?essays[unit%2][Math.floor(unit/2)]:speaking[j%3][Math.floor(j/3)]
  let base=[gates[i*9],words[i],listening[i],writing[i*2],gates[i*9+4],writing[i*2+1]]
  return {passage:exams[i],base,out,isEssay}
 })
})()
const totalLessons=schoolDecks.length
const schoolDone=()=>Object.values(academyState.log).filter(x=>x.completed).length
const schoolList=totalLessons===120?['校准航向','深入研读','冲刺备考','王牌登顶']:['校准航向','深入研读','冲刺备考']
let teaching=null
function schoolEntry(){
 return menuEntry('learn',totalLessons+' 课王牌航校',schoolDone()+' / '+totalLessons+' 课 · 听说读写系统进阶','school()',3)
}
function school(i=Math.min(totalLessons-1,academyState.lesson||0)){
 teaching=null;job=quiz=null;academyState.lesson=i
 let a=schoolDecks[i],s=academyState.log[i]||(academyState.log[i]={}),week=Math.floor(i/30),goal=a.out
 save()
 let nav=(k,t,desc,icon,ok,info)=>btn('<b class="disc d'+(ok?2:k+1)+'">'+ic(ok?'tick':icon,23)+'</b><span>'+t+'<small>'+esc(desc)+'</small></span>'+(ok?'<em>'+info+'</em>':ic('next',16)),'schoolPlay('+k+')','entry')
 page('school',bar(totalLessons+' 课王牌航校','training()',btn(ic('map',16)+' 选课','schoolIndex()','pill'))+
 '<div class="scroll">'+
 (typeof examBannerHtml==='function'?examBannerHtml('school('+i+')'):'')+
 '<section class="paper flightpaper"><div class="schoolTop" style="background-image:linear-gradient(transparent,#0e2a55cd),url('+mapArt[(9+Math.floor(i/5))%mapArt.length]+'.webp)"><small>'+schoolList[week]+'　·　已完成 '+schoolDone()+' / '+totalLessons+' 课</small>'+
 '<div class="row">'+(i?circ('back','school('+(i-1)+')','上一课'):'<u></u>')+'<h2>第 '+pad(i+1)+' 课</h2>'+(i<totalLessons-1?circ('next','school('+(i+1)+')','下一课'):'<u></u>')+'</div></div>'+
 cap(s.completed?'本课完成 · 可继续复习':'完成三项练习，收集航校徽记')+
 nav(0,'听力与语言运用','听辨、词汇搭配和写作纠错','ear',s.base!=null,s.base+' / 6')+
 nav(1,'精读一篇','同篇 '+a.passage.length+' 道题 · '+a.passage[0].text.split(/\s+/).length+' 词','book',s.read!=null,s.read+' / '+a.passage.length)+
 nav(2,(a.isEssay?'写作 Task ':'口语 Part ')+goal.part,goal.q.length>75?goal.q.substring(0,74)+'…':goal.q,a.isEssay?'pen':'mic',s.out,'已自评')+
 (s.completed?btn(schoolDone()===totalLessons?'查看全部徽记':'去下一节未完成的课',schoolDone()===totalLessons?'schoolIndex()':'nextLesson()','action shine'):'')+
 '<p class="note">每天一课可系统集训四个月，也可自由选课。整课首次完成奖励 100 金币，每累计完成 10 课额外获赠 1 枚星章！</p></section></div>',training,mapArt[(9+week)%mapArt.length])
}
function nextLesson(){for(let k=1;k<=totalLessons;k++){let i=(academyState.lesson+k)%totalLessons;if(!academyState.log[i]?.completed)return school(i)}schoolIndex()}
function schoolIndex(){
 page('school',bar('航校课表','school()',pill(ic('tick',16)+schoolDone()+' / '+totalLessons))+
 '<div class="scroll"><div class="paper">'+schoolList.map((s,j)=>cap(s+' · 第 '+(j*30+1)+'–'+((j+1)*30)+' 课')+'<div class="schoolGrid">'+Array.from({length:30},(_,k)=>{
  let i=30*j+k,l=academyState.log[i],state=l?.completed?'completed':l&&(l.base!=null||l.read!=null||l.out)?'partial':''
  return btn(pad(i+1),'school('+i+')','square '+state+(academyState.lesson===i?' selected':''))
 }).join('')+'</div>').join('')+'<p class="note">绿色已完成，浅金色练习中，蓝框为当前课程。每满 10 课自动授予 1 枚航校荣誉星章。</p></div></div>',()=>school(),'m16')
}
function schoolPlay(k){
 let i=academyState.lesson,a=schoolDecks[i]
 teaching={k,i}
 if(k===2)return a.isEssay?writeTask(ESSAY.indexOf(a.out)):talk(SPEAK.indexOf(a.out))
 let list=k===1?a.passage:a.base.slice()
 if(k===0&&typeof getExamWords==='function'){
  let lv=Math.min(3,1+Math.floor(i/40)),words=getExamWords(curExamKey(),true)
  let lvPool=words.filter(w=>w.level===lv);if(lvPool.length<10)lvPool=words
  if(lvPool.length>=3){
   let g1=makeExamGate(lvPool[(i*7)%lvPool.length].idx,false)
   let v1=makeExamVocabQuiz(lvPool[(i*7+3)%lvPool.length].idx)
   let g2=makeExamGate(lvPool[(i*7+5)%lvPool.length].idx,true)
   if(g1)list[0]=g1
   if(v1)list[1]=v1
   if(g2)list[4]=g2
  }
 }
 startStudy(list,'lesson')
}
function returnDirectory(t,p){if(teaching)return school();directory(t,p)}
function saveLesson(score){
 let {k,i}=teaching,s=academyState.log[i],key=['base','read','out'][k]
 s[key]=k===2?true:Math.max(score,s[key]||0)
 let first=s.base!=null&&s.read!=null&&s.out&&!s.completed
 if(first){
  s.completed=true;P.xp+=60;P.money+=100;fx('win')
  let milestones=Math.floor(schoolDone()/10)
  if(milestones>(academyState.sealsGiven||0)){
   let diff=milestones-(academyState.sealsGiven||0)
   academyState.sealsGiven=milestones;saga.bonusSeals=(saga.bonusSeals||0)+diff;unlockCraft()
  }
 }
 save();return first
}
function endLesson(){
 let z=quiz,first=saveLesson(z.score)
 page('debrief','<div class="scroll"><div class="paper report">'+cap('第 '+pad(teaching.i+1)+' 课 · '+(teaching.k?'精读':'语言运用'))+
 '<h2>答对 '+z.score+' / '+z.list.length+' 题</h2>'+(first?'<p class="target">本课完成　金币 +100　经验 +60'+(schoolDone()%10===0?'　·　航校星章 +1':'')+'</p>':'')+
 btn('回到本课','school()')+corrections(z.answers)+'</div></div>',()=>school(),'m12')
}
function leaveLesson(){modal('<h2>暂停这项练习？</h2><p>本课已完成的项目会保留。这一项下次从头开始。</p>'+btn('继续作答','closePop()')+btn('回到本课','school()','textbtn'))}
