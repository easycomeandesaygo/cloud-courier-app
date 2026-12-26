'use strict';
// Cloud Courier 5.0 Sky Arcade (云海游乐场):
// 1. 热气球神射手 (Balloon Barrage — 2D Canvas Aim & Shoot Turret Game)
// 2. 猫咪跳跳岛 (Cloud Hopper — 2D Canvas Vertical Cloud-Platform Jumping Game)
// 3. 邮票翻翻乐 (Stamp Memory Flip — Vocal Card-Matching Puzzle with X-Ray Peek)
// 4. 空港分拣台 (Express Mail Sorter — Conveyor-Belt IELTS Task 1 Trend & Task 2 Topic Sorting)

let arcGame=null,arcFrame=0,arcTimer=0,catBadge=picture('cat.webp')

const TREND_PARCELS=[
 ['soar','急剧飙升',0,'Sales soared by 60% in July.'],
 ['surge','激增；猛涨',0,'Enquiries surged after the announcement.'],
 ['climb steadily','稳步攀升',0,'Rail traffic climbed steadily over a decade.'],
 ['rocket','迅速蹿升',0,'Exports rocketed during the final quarter.'],
 ['double','翻倍增长',0,'Solar capacity doubled between 2015 and 2020.'],
 ['leap','大幅跃升',0,'Online bookings leapt from 200 to 520.'],
 ['outstrip','超越；增长更快',0,'Wind power outstripped coal generation.'],
 ['recover','回升；复苏',0,'Demand began to recover in late spring.'],
 ['expand rapidly','快速扩张',0,'The harbour district expanded rapidly.'],
 ['reach a peak','达到峰值',0,'Visitor numbers reached a peak in August.'],
 ['plummet','暴跌；垂直下落',1,'Coal output plummeted to a record low.'],
 ['plunge','骤降',1,'Winter bookings plunged by 45%.'],
 ['dwindle','逐渐减少；萎缩',1,'Wild wetlands dwindled over the century.'],
 ['slump','大幅滑坡',1,'Ticket revenue slumped during repairs.'],
 ['shrink','缩减；收缩',1,'The rural workforce shrank by a fifth.'],
 ['decline sharply','急剧下降',1,'Waste sent to landfill declined sharply.'],
 ['dip slightly','小幅下探',1,'Attendance dipped slightly in November.'],
 ['halve','减半',1,'Commuting times halved after the bridge opened.'],
 ['drop by 30%','下降了三成',1,'Paper consumption dropped by 30%.'],
 ['fall back','回落',1,'Prices fell back to their initial level.'],
 ['remain constant','保持恒定',2,'Hills output remained constant at 15,000.'],
 ['stabilise','趋于平稳',2,'Inflation stabilised over the next two years.'],
 ['reach a plateau','进入平台期',2,'Enrolment reached a plateau at 800 students.'],
 ['level off','趋向平缓',2,'Growth levelled off towards 2020.'],
 ['fluctuate','上下波动',2,'Wholesale prices fluctuated between £40 and £55.'],
 ['oscillate','反复摆动',2,'Wind output oscillated across the week.'],
 ['hover around','在…上下徘徊',2,'Occupancy hovered around 75% all summer.'],
 ['stay unchanged','维持不变',2,'The proportion of gardens stayed unchanged.'],
 ['vary slightly','小幅起伏',2,'Rainfall varied slightly from month to month.'],
 ['stand at','维持在某水平',2,'The completion rate stood at 80%.']
]

function stopArcadeLoop(){
 if(arcFrame){cancelAnimationFrame(arcFrame);arcFrame=0}
 if(arcTimer){clearTimeout(arcTimer);arcTimer=0}
 arcGame=null
}
function pauseArcadeGame(){
 if(!arcGame||arcGame.paused||!['arcBalloon','arcHopper'].includes(current))return
 arcGame.paused=true;if(arcFrame){cancelAnimationFrame(arcFrame);arcFrame=0}
 if(arcGame.exp)return expAbort()
 modal('<h2>游戏暂停</h2><p>放轻松，按自己的节奏游玩即可！</p>'+btn('继续游戏','resumeArcadeGame()')+btn('返回游乐场','arcadeHub()','textbtn'),resumeArcadeGame)
}
function resumeArcadeGame(){
 closePop()
 if(!arcGame)return
 arcGame.paused=false;arcGame.last=performance.now()
 if(arcGame.loop)arcFrame=requestAnimationFrame(arcGame.loop)
}

function arcadeHub(){
 stopArcadeLoop();job=quiz=null
 let df=P.diff??0
 page('arcadeHub',bar('云海游乐场','home()',btn(diffNames[df]+'难度 ▾',"diffModal('arcadeHub()')",'pill diffPill dLv'+df))+
 '<div class="scroll">'+
 (typeof examBannerHtml==='function'?examBannerHtml('arcadeHub()'):'')+
 '<section class="paper flightpaper"><div class="arcadeHero"><span>SKY CARNIVAL · 四大轻松街机与休闲玩法</span></div>'+
 '<div class="row"><h2 style="font-size:21px">零压力 · 趣味闯关</h2>'+pill('已玩 '+(P.arcPlays||0)+' 局')+'</div>'+
 '<p class="note">告别枯燥背词！四款街机小游戏实时关联你所选的备考词书（四级 / 六级 / 雅思 / 全词库），轻松模式容错充足、带中文线索与真音朗读。</p>'+
 '<div class="arcGrid">'+
  btn('<i class="arcIcon c0">'+ic('balloon',28)+'</i><b>热气球神射手</b><small>操控礼花炮台瞄准射击目标词汇气球，3 连击触发彩虹散射！</small><span class="arcGo">立即开炮 '+ic('next',14)+'</span>',"startArcadeGame('balloon',0,null,'arcade')",'arcCard')+
  btn('<i class="arcIcon c1">'+ic('hop',28)+'</i><b>猫咪跳跳岛</b><small>点选正确词义/选词云朵踏板跃升登顶，踩空也有降落伞保护！</small><span class="arcGo">出发跳岛 '+ic('next',14)+'</span>',"startArcadeGame('hopper',0,null,'arcade')",'arcCard')+
  btn('<i class="arcIcon c2">'+ic('star',28)+'</i><b>邮票翻翻乐</b><small>开局透视预览 + 翻牌真音朗读，轻松配对当前词书中英邮票！</small><span class="arcGo">开始翻牌 '+ic('next',14)+'</span>',"startArcadeGame('flip',0,null,'arcade')",'arcCard')+
  btn('<i class="arcIcon c3">'+ic('box',28)+'</i><b>空港分拣台</b><small>传送带包裹分类，秒懂四六级/雅思词性辨析、涨跌词与话题搭配！</small><span class="arcGo">开启传送带 '+ic('next',14)+'</span>',"startArcadeGame('sorter',0,null,'arcade')",'arcCard')+
 '</div></section>'+
 '<div class="paper list">'+cap('更多趣味工坊')+miniMenu()+'</div></div>',home,'m20')
}

function arcadeExit(){
 silence()
 if(arcGame?.exp)return expAbort()
 let src=arcGame?.source||'arcade'
 modal('<h2>离开当前小游戏？</h2><p>完成整局才能领取本局金币赏金哦。</p>'+btn('继续玩','resumeArcadeGame()')+btn('离开',src==='daily'?'dailyPage()':src==='training'?'training()':'arcadeHub()','textbtn'),resumeArcadeGame)
}
function finishArcade(g){
 let exp=g.exp,src=g.source,score=g.score,total=g.total,logs=g.logs||[],gold=g.gold||0,type=g.type
 stopArcadeLoop()
 P.arcPlays=(P.arcPlays||0)+1;P.days[day()]=(P.days[day()]||0)+score;addToday(type)
 if(exp){save();return finishExp(exp,score,logs,gold)}
 let cMul=typeof nurtureCoinMul==='function'?nurtureCoinMul():1,talFlat=(P.nurture?.talents?.[3]||0)*4
 let pay=Math.round((score*5+gold+(score>=total?15:5))*cMul)+talFlat
 let bGain=score>=Math.ceil(total/2)?2:1
 P.money+=pay
 let xpGain=typeof grantGrowth==='function'?grantGrowth(score*4+10,bGain):(P.xp+=score*4+10,save(),score*4+10)
 fx('win')
 let backCall=src==='daily'?'dailyPage()':src==='training'?'training()':'arcadeHub()'
 page('debrief',sparkle()+'<div class="scroll"><div class="paper report">'+cap('云海游乐场 · '+arcadeLabels[type])+
 '<h2>达成 '+score+' / '+total+'！</h2>'+
 '<div class="row" style="justify-content:center;flex-wrap:wrap;margin:10px 0">'+pill(ic('coin',18)+' +'+pay)+pill('经验 +'+xpGain)+pill('🍓 云莓 +'+bGain)+'</div>'+
 '<p class="note">本局最高连击 ×'+(g.maxCombo||score)+'。学到的词汇搭配已自动计入熟练度！</p>'+
 btn('再玩一局',"startArcadeGame('"+type+"',0,null,'"+src+"')",'action shine')+
 btn(src==='daily'?'返回每日委托':'返回云海游乐场',backCall,'textbtn')+
 (logs.length?cap('本局词条回顾')+logs.map(v=>'<div class="netNote '+(v.ok?'ok':'miss')+'">'+noteFor(v.q,v.choice)+'</div>').join(''):'')+
 '</div></div>',()=>eval(backCall),'m20')
}

function startArcadeGame(type,lv=0,exp=null,source='arcade'){
 stopArcadeLoop();job=quiz=null
 let df=P.diff??0,useLv=lv||(df===0?1:df===1?2:0)
 if(type==='balloon')startBalloonGame(useLv,exp,source)
 else if(type==='hopper')startHopperGame(useLv,exp,source)
 else if(type==='flip')startFlipGame(useLv,exp,source)
 else startSorterGame(useLv,exp,source)
}

// ============================================================================
// GAME 1: 🎈 热气球神射手 (Balloon Barrage — 2D Canvas Aim & Shoot Turret!)
// ============================================================================
function startBalloonGame(lv,exp,source){
 let df=P.diff??0,total=exp?.num||6,choicesCount=df===0?3:4
 let useVocab8=typeof pickExamGlossItems==='function'
 let deck=useVocab8?pickExamGlossItems(curExamKey(),lv,total):shuffle(GLOSS.filter(q=>!lv||q.level===lv)).slice(0,total)
 if(deck.length<total)deck=shuffle(useVocab8?getExamWords(curExamKey(),true):GLOSS).slice(0,total)
 page('arcBalloon','<canvas id="arcCv"></canvas>'+
  '<div class="flybar">'+btn(ic('back',19),'arcadeExit()','circle','aria-label="离开"')+'<div id="health"></div><span id="loot"></span><span id="points"></span></div>'+
  '<div id="arcTarget" class="arcPrompt"></div>'+
  '<div id="arcToast" class="arcCall"></div>',arcadeExit,exp?mapArt[exp.m]:'m20')
 let cv=$('#arcCv'),c=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight
 cv.width=w*dpr;cv.height=h*dpr;c.scale(dpr,dpr)
 let g=arcGame={type:'balloon',exp,source,total,deck,at:0,score:0,gold:0,chain:0,maxCombo:0,ammo:df===0?99:(df===1?4:3),balloons:[],shots:[],sparks:[],clouds:[],angle:0,freeze:0,paused:false,waiting:false,logs:[],last:performance.now(),w,h}
 for(let i=0;i<7;i++)g.clouds.push({x:Math.random()*w,y:60+Math.random()*h*.6,s:.5+Math.random()*.7,v:12+Math.random()*18})
 const palette=[['#ff7eb3','#c93b76'],['#5ce1e6','#12829c'],['#ffd166','#c87d12'],['#a98bff','#5a3ec8'],['#7bf1a8','#198f51']]

 function setupWave(){
  if(g.at>=g.total){finishArcade(g);return}
  g.waiting=false;g.shots=[];g.ammo=df===0?99:(df===1?4:3)
  let target=g.q=g.deck[g.at]
  let poolOthers=(typeof pickDistractors==='function'&&target.idx!=null)?pickDistractors(target,choicesCount-1,g.at*7+11):shuffle(GLOSS.filter(x=>x.en!==target.en&&x.zh!==target.zh)).slice(0,choicesCount-1)
  let words=shuffle([target,...poolOthers])
  g.balloons=words.map((item,i)=>{
   let col=palette[i%palette.length],bx=w*(i+.5)/words.length
   return {item,ok:item.en===target.en,x:bx,baseX:bx,y:h*(.40+(i%2)*.13),r:clamp(w*.12,38,50),phase:Math.random()*6.28,col,alive:true}
  })
  // Bonus golden star balloon on wave 1, 3, 5
  if(g.at%2===1)g.balloons.push({bonus:true,x:w*.5,baseX:w*.5,y:h*.60,r:25,phase:1.2,col:['#fff07c','#d9820b'],alive:true})
  let clueHtml=target.idx!=null?
   '<i>['+esc(target.topic)+'] '+esc((typeof POS_NAMES!=='undefined'?POS_NAMES[target.pos]:'')||'')+(target.ph?' · '+esc(target.ph):'')+(target.cn&&target.cn!==target.zh?' · '+esc(target.cn):'')+'</i>':
   '<i>搭配：'+esc(target.phrase.replace(new RegExp('\\b'+target.en+'\\b','i'),'___'))+'（'+esc(target.cn)+'）</i>'
  $('#arcTarget').innerHTML='<small>第 '+(g.at+1)+' / '+g.total+' 波 · 瞄准点击发射礼花弹</small>'+
   '<strong>🎯 击落：「'+esc(target.zh)+'」</strong>'+
   clueHtml+
   '<div class="arcTools">'+btn(ic('sound',14)+' 听发音','balloonSay()','small')+(df>0?btn(ic('bulb',14)+' 排除气球','balloonHint()','hintBtn'):'')+'</div>'
  updateHud()
 }
 window.balloonSay=()=>{if(arcGame?.q&&canHear())speakWords(arcGame.q.en,0.92,'arc');else notice('首字母提示：'+arcGame?.q?.en[0]?.toUpperCase()+'…')}
 window.balloonHint=()=>{
  if(!arcGame||arcGame.waiting)return
  let wrong=arcGame.balloons.find(b=>b.alive&&!b.ok&&!b.bonus)
  if(wrong){wrong.alive=false;burst(wrong.x,wrong.y,'#cde8f5',16);fx('tap')}
 }
 function updateHud(){
  $('#health').innerHTML=df===0?'<span>🌿 无限礼花弹</span>':Array.from({length:g.ammo},()=>'<span style="color:#ffd86b">'+ic('star',17)+'</span>').join('')
  $('#loot').innerHTML=ic('coin',17)+' '+g.gold
  $('#points').textContent=g.score+' / '+g.total+(g.chain>1?' · ×'+g.chain:'')
 }
 function toast(txt,good){
  let el=$('#arcToast');if(!el)return
  el.textContent=txt;el.className='arcCall '+(good?'yes':'no')
  clearTimeout(arcTimer);arcTimer=setTimeout(()=>{if($('#arcToast'))$('#arcToast').className='arcCall'},1350)
 }
 function burst(x,y,color,n=22){
  for(let i=0;i<n;i++){let a=Math.random()*6.28,s=60+Math.random()*190;g.sparks.push({x,y,dx:Math.cos(a)*s,dy:Math.sin(a)*s,t:.55+Math.random()*.2,color})}
 }
 cv.onpointerdown=e=>{
  if(g.paused||g.waiting)return
  let rect=cv.getBoundingClientRect(),tx=e.clientX-rect.left,ty=e.clientY-rect.top
  let cx=w*.5,cy=h*.88,ang=Math.atan2(ty-cy,tx-cx)
  if(ang>-0.15)ang=-0.15;if(ang<-Math.PI+0.15)ang=-Math.PI+0.15
  g.angle=ang+Math.PI/2
  let spd=860,angles=g.chain>=3?[ang-.14,ang,ang+.14]:[ang]
  angles.forEach(a=>g.shots.push({x:cx+Math.cos(a)*34,y:cy+Math.sin(a)*34,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd}))
  fx('shoot')
 }

 function loop(now){
  if(arcGame!==g||g.paused)return
  let dt=clamp((now-g.last)/1000,0,.05);g.last=now;g.t=(g.t||0)+dt
  // Sky gradient
  let sky=c.createLinearGradient(0,0,0,h)
  sky.addColorStop(0,'#0f5e9c');sky.addColorStop(.58,'#47b5e8');sky.addColorStop(1,'#bceeff')
  c.fillStyle=sky;c.fillRect(0,0,w,h)
  // Soft clouds
  c.fillStyle='#ffffff66'
  for(let cl of g.clouds){
   cl.x+=cl.v*dt;if(cl.x>w+70)cl.x=-70
   c.beginPath();c.arc(cl.x,cl.y,26*cl.s,0,6.28);c.arc(cl.x+20*cl.s,cl.y+5,20*cl.s,0,6.28);c.arc(cl.x-20*cl.s,cl.y+6,18*cl.s,0,6.28);c.fill()
  }
  // Balloons
  for(let b of g.balloons){
   if(!b.alive)continue
   let sway=df===0?14:24
   b.x=clamp(b.baseX+Math.sin(g.t*1.6+b.phase)*sway,b.r+8,w-b.r-8)
   let by=b.y+Math.cos(g.t*2.1+b.phase)*10
   b.cy=by
   c.save();c.translate(b.x,by)
   // Strings & wicker basket
   if(!b.bonus){
    c.strokeStyle='#fff9';c.lineWidth=1.5
    c.beginPath();c.moveTo(-10,b.r*.85);c.lineTo(-7,b.r+14);c.moveTo(10,b.r*.85);c.lineTo(7,b.r+14);c.stroke()
    c.fillStyle='#b87333';c.strokeStyle='#ffe7ba';c.lineWidth=1.5
    c.fillRect(-10,b.r+13,20,13);c.strokeRect(-10,b.r+13,20,13)
   }
   // Balloon envelope
   let grd=c.createRadialGradient(-b.r*.3,-b.r*.3,4,0,0,b.r)
   grd.addColorStop(0,'#ffffff');grd.addColorStop(.28,b.col[0]);grd.addColorStop(1,b.col[1])
   c.fillStyle=grd;c.strokeStyle='#ffffffdd';c.lineWidth=2.5
   c.beginPath();c.arc(0,0,b.r,0,6.28);c.fill();c.stroke()
   // Text pill on balloon
   if(b.bonus){
    c.fillStyle='#7c3f00';c.font='bold 16px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('★ +5',0,1)
   }else{
    let word=b.item.en,fs=Math.min(16.5,b.r*2.1/Math.max(5,word.length)*1.55)
    c.fillStyle='#08243ecc';c.beginPath();c.roundRect?.(-b.r*.92,-14,b.r*1.84,28,10)||c.rect(-b.r*.92,-14,b.r*1.84,28);c.fill()
    c.fillStyle='#ffffff';c.font='bold '+Math.max(11.5,fs)+'px Arial';c.textAlign='center';c.textBaseline='middle'
    c.fillText(word,0,1,b.r*1.74)
   }
   c.restore()
  }
  // Shots & collisions
  for(let s of g.shots){
   if(s.hit)continue
   s.x+=s.vx*dt;s.y+=s.vy*dt
   c.save();c.fillStyle='#fff380';c.shadowColor='#ff9e22';c.shadowBlur=12
   c.beginPath();c.arc(s.x,s.y,7,0,6.28);c.fill();c.restore()
   for(let b of g.balloons){
    if(!b.alive)continue
    let dx=s.x-b.x,dy=s.y-(b.cy||b.y)
    if(dx*dx+dy*dy<(b.r+8)*(b.r+8)){
     s.hit=true;b.alive=false
     if(b.bonus){
      g.gold+=5;fx('coin');burst(b.x,b.cy,'#ffe46b',26);window.balloonHint();updateHud();toast('★ 礼花星奖励 +5 金币，已自动爆破 1 个干扰气球！',true)
     }else if(b.ok){
      g.waiting=true;g.score++;g.chain++;g.maxCombo=Math.max(g.maxCombo,g.chain);g.gold+=3+Math.min(5,g.chain)
      g.logs.push({q:miniCard(g.q),ok:true,choice:g.q.en})
      P.lexOk[g.q.id]=1;fx('win');burst(b.x,b.cy,'#7affd4',34);burst(b.x,b.cy,'#ffe066',24)
      if(canHear())speakWords(g.q.idx!=null?g.q.en:g.q.phrase,0.94,'arc')
      updateHud();toast('🎯 命中！'+g.q.en+'（'+g.q.zh+'）',true)
      setTimeout(()=>{if(arcGame===g){g.at++;setupWave()}},850)
     }else{
      g.chain=0;fx('bad');burst(b.x,b.cy,'#ff9b85',18)
      if(df===0){
       toast('噗～那是 '+b.item.en+'（'+b.item.zh+'），轻松模式继续瞄准！',false)
      }else{
       g.ammo--;updateHud()
       if(g.ammo<=0){
        g.waiting=true;g.logs.push({q:miniCard(g.q),ok:false,choice:b.item.en})
        toast('礼花弹用尽！正解：'+g.q.en+'（'+g.q.phrase+'）',false)
        setTimeout(()=>{if(arcGame===g){g.at++;setupWave()}},1150)
       }else toast('那是 '+b.item.en+'（'+b.item.zh+'），还剩 '+g.ammo+' 发礼花弹！',false)
      }
     }
     break
    }
   }
  }
  g.shots=g.shots.filter(s=>!s.hit&&s.x>-20&&s.x<w+20&&s.y>-20)
  // Sparks
  for(let p of g.sparks){p.t-=dt;p.dy+=240*dt;p.x+=p.dx*dt;p.y+=p.dy*dt;c.globalAlpha=clamp(p.t*2.5,0,1);c.fillStyle=p.color;c.beginPath();c.arc(p.x,p.y,4,0,6.28);c.fill()}
  g.sparks=g.sparks.filter(p=>p.t>0);c.globalAlpha=1
  // Airship deck & adorable Brass Star Cannon at bottom
  let cx=w*.5,cy=h*.89
  c.fillStyle='#163d64';c.fillRect(0,h*.91,w,h*.09)
  c.fillStyle='#e8b86d';c.fillRect(0,h*.905,w,5)
  c.save();c.translate(cx,cy);c.rotate(g.angle)
  c.fillStyle=g.chain>=3?'#ff6b9d':'#d98a2b';c.strokeStyle='#fff3c4';c.lineWidth=2.5
  c.beginPath();c.moveTo(-13,6);c.lineTo(-10,-36);c.lineTo(10,-36);c.lineTo(13,6);c.closePath();c.fill();c.stroke()
  c.fillStyle='#ffe885';c.fillRect(-12,-38,24,6)
  c.restore()
  c.beginPath();c.arc(cx,cy+4,24,0,6.28);c.fillStyle='#1e5785';c.fill();c.lineWidth=3;c.strokeStyle='#ffe39f';c.stroke()
  if(catBadge.naturalWidth){c.save();c.beginPath();c.arc(cx,cy+4,20,0,6.28);c.clip();c.drawImage(catBadge,cx-20,cy-16,40,40);c.restore()}
  if(typeof drawCompanionCanvas==='function')drawCompanionCanvas(c,cx-18,cy+6,g.t||0,42)
  arcFrame=requestAnimationFrame(loop)
 }
 g.loop=loop;setupWave();arcFrame=requestAnimationFrame(loop)
}

// ============================================================================
// GAME 2: 🐾 猫咪跳跳岛 (Cloud Hopper — 2D Canvas Vertical Platform Jumper!)
// ============================================================================
function startHopperGame(lv,exp,source){
 let df=P.diff??0,total=exp?.num||7,cols=df===0?2:3
 let deck=typeof pickExamGates==='function'?pickExamGates(curExamKey(),lv,total):shuffle(LEX.filter(q=>!lv||q.level===lv)).slice(0,total)
 if(deck.length<total)deck=shuffle(LEX).slice(0,total)
 page('arcHopper','<canvas id="arcCv"></canvas>'+
  '<div class="flybar">'+btn(ic('back',19),'arcadeExit()','circle','aria-label="离开"')+'<div id="health"></div><span id="loot"></span><span id="points"></span></div>'+
  '<div id="arcTarget" class="arcPrompt"></div>'+
  '<div id="arcToast" class="arcCall"></div>',arcadeExit,exp?mapArt[exp.m]:'map')
 let cv=$('#arcCv'),c=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight
 cv.width=w*dpr;cv.height=h*dpr;c.scale(dpr,dpr)
 let stepH=h*.27
 let g=arcGame={type:'hopper',exp,source,total,deck,cols,at:0,score:0,gold:0,chain:0,maxCombo:0,chutes:df===0?99:(df===1?3:2),camY:0,targetCamY:0,catX:w*.5,catY:h*.75,fromX:w*.5,fromY:h*.75,toX:w*.5,toY:h*.75,jumpT:-1,chuteAnim:0,tiers:[],sparks:[],logs:[],paused:false,last:performance.now(),w,h,stepH}

 // Build all floating cloud tiers from bottom up
 g.tiers.push({y:h*.75,pads:[{x:w*.5,w:w*.38,label:'启航云台',ok:true,landed:true}]})
 deck.forEach((q,idx)=>{
  let ty=h*.75-(idx+1)*stepH
  let opts=cols===2?[q.opts[0],q.opts[1]]:[q.opts[0],q.opts[1],q.opts[2]]
  let ord=shuffle(opts.map((_,i)=>i))
  let pw=w/cols-18
  let pads=ord.map((oi,ci)=>({x:w*(ci+.5)/cols,w:pw,label:opts[oi],ok:oi===0,gone:false}))
  g.tiers.push({y:ty,q,pads})
 })

 function refreshPrompt(){
  if(g.at>=g.total){finishArcade(g);return}
  let tier=g.tiers[g.at+1],q=tier.q,kd=q.kind||0,clue=gateClue(q)
  $('#arcTarget').innerHTML='<small>高度 '+(g.at+1)+' / '+g.total+' 层 · 点击上方正确云岛起跳</small>'+
   '<strong>🐾 '+gateNames[kd]+'：'+esc(q.word)+'</strong>'+
   (clue?'<i>词义线索：'+esc(clue)+'</i>':q.text&&q.text!==q.word?'<i>'+esc(q.text)+'</i>':'')
  $('#health').innerHTML=df===0?'<span>☂️ 无限降落伞</span>':Array.from({length:g.chutes},()=>'<span>☂️</span>').join('')
  $('#loot').innerHTML=ic('coin',17)+' '+g.gold
  $('#points').textContent=g.score+' / '+g.total+(g.chain>1?' · ×'+g.chain:'')
 }
 function toast(txt,good){
  let el=$('#arcToast');if(!el)return
  el.textContent=txt;el.className='arcCall '+(good?'yes':'no')
  clearTimeout(arcTimer);arcTimer=setTimeout(()=>{if($('#arcToast'))$('#arcToast').className='arcCall'},1350)
 }
 function burst(x,y,color,n=20){
  for(let i=0;i<n;i++){let a=Math.random()*6.28,s=50+Math.random()*160;g.sparks.push({x,y,dx:Math.cos(a)*s,dy:Math.sin(a)*s,t:.5+Math.random()*.2,color})}
 }

 cv.onpointerdown=e=>{
  if(g.paused||g.jumpT>=0||g.at>=g.total)return
  let rect=cv.getBoundingClientRect(),tx=e.clientX-rect.left
  let tier=g.tiers[g.at+1]
  let idx=clamp(Math.floor(tx/(w/g.cols)),0,tier.pads.length-1)
  let pad=tier.pads[idx]
  if(pad.gone)return
  g.chosenPad=pad;g.fromX=g.catX;g.fromY=g.catY;g.toX=pad.x;g.toY=tier.y;g.jumpT=0;g.chuteAnim=0
  fx('jump')
 }

 function drawCloudPad(x,y,W,label,state){
  c.save();c.translate(x,y)
  let fill=state==='landed'?'#d4faec':state==='jet'?'#fff1b8':'#ffffff'
  let border=state==='landed'?'#159e78':'#7bc8ea'
  c.fillStyle='#08325838';c.beginPath();c.roundRect?.(-W/2,4,W,46,22)||c.rect(-W/2,4,W,46);c.fill()
  c.fillStyle=fill;c.strokeStyle=border;c.lineWidth=2.6
  c.beginPath();c.roundRect?.(-W/2,0,W,44,22)||c.rect(-W/2,0,W,44);c.fill();c.stroke()
  c.fillStyle='#133b61';let fs=Math.min(17.5,W*1.35/Math.max(6,label.length))
  c.font='bold '+Math.max(12,fs)+'px Arial';c.textAlign='center';c.textBaseline='middle'
  c.fillText(label,0,22,W-14)
  c.restore()
 }

 function loop(now){
  if(arcGame!==g||g.paused)return
  let dt=clamp((now-g.last)/1000,0,.05);g.last=now;g.t=(g.t||0)+dt
  g.camY=mix(g.camY,g.targetCamY,1-Math.exp(-dt*8))
  // Dynamic sky color transitioning from daytime blue to sunset gold to starry cosmos as you climb!
  let ratio=clamp(g.at/Math.max(1,g.total),0,1)
  let sky=c.createLinearGradient(0,0,0,h)
  sky.addColorStop(0,ratio>.65?'#141e46':ratio>.33?'#2b4c8c':'#1170b8')
  sky.addColorStop(1,ratio>.65?'#493b8a':ratio>.33?'#f3a661':'#8ce3ff')
  c.fillStyle=sky;c.fillRect(0,0,w,h)

  // Jump physics
  if(g.jumpT>=0){
   g.jumpT+=dt*2.05
   let u=clamp(g.jumpT,0,1)
   g.catX=mix(g.fromX,g.toX,u)
   g.catY=mix(g.fromY,g.toY,u)-Math.sin(u*Math.PI)*78
   if(g.jumpT>=1){
    g.jumpT=-1
    let tier=g.tiers[g.at+1],q=tier.q,pad=g.chosenPad
    if(pad.ok){
     pad.landed=true;g.score++;g.chain++;g.maxCombo=Math.max(g.maxCombo,g.chain);g.gold+=3+Math.min(5,g.chain)
     grade(q,true);g.logs.push({q,ok:true,choice:pad.label})
     burst(g.catX,g.catY,'#7effdb',28);fx('good')
     toast((g.chain>=3?'🚀 喷气连跳 ×'+g.chain+'！':'✨ 踏云成功！')+gateAnswer(q),true)
     g.at++;g.targetCamY=-g.at*stepH
     if(g.at>=g.total)setTimeout(()=>{if(arcGame===g)finishArcade(g)},650)
     else refreshPrompt()
    }else{
     pad.gone=true;g.chain=0;g.chuteAnim=1.1;fx('bad')
     burst(pad.x,tier.y,'#ffd1c2',18)
     if(df===0){
      g.catX=g.fromX;g.catY=g.fromY
      toast('☂️ 降落伞保护！再选旁边那朵正确云岛吧～',false)
     }else{
      g.chutes--;grade(q,false)
      if(g.chutes<=0){
       let rightPad=tier.pads.find(p=>p.ok)
       g.catX=rightPad.x;g.catY=tier.y;g.logs.push({q,ok:false,choice:pad.label})
       toast('☂️ 备用伞带你飘上云台：'+gateAnswer(q),false)
       g.chutes=df===1?3:2;g.at++;g.targetCamY=-g.at*stepH
       if(g.at>=g.total)setTimeout(()=>{if(arcGame===g)finishArcade(g)},850)
       else refreshPrompt()
      }else{
       g.catX=g.fromX;g.catY=g.fromY;refreshPrompt()
       toast('☂️ 假云消散！降落伞回落（还剩 '+g.chutes+' 顶伞）',false)
      }
     }
    }
   }
  }
  if(g.chuteAnim>0)g.chuteAnim=Math.max(0,g.chuteAnim-dt)

  c.save();c.translate(0,-g.camY)
  for(let idx=Math.max(0,g.at-1);idx<Math.min(g.tiers.length,g.at+3);idx++){
   let tier=g.tiers[idx]
   if(tier.y-g.camY<h*.27)continue
   for(let p of tier.pads){if(!p.gone)drawCloudPad(p.x,tier.y,p.w,p.label,p.landed?'landed':g.chain>=3?'jet':'normal')}
  }
  for(let p of g.sparks){p.t-=dt;p.dy+=200*dt;p.x+=p.dx*dt;p.y+=p.dy*dt;c.globalAlpha=clamp(p.t*2.5,0,1);c.fillStyle=p.color;c.beginPath();c.arc(p.x,p.y,4,0,6.28);c.fill()}
  g.sparks=g.sparks.filter(p=>p.t>0);c.globalAlpha=1

  // Draw Cute Kitten Jumper + Parachute / Jetpack flame!
  let bounce=g.jumpT<0?Math.sin(g.t*6)*3:0,kx=g.catX,ky=g.catY-24+bounce
  if(g.chuteAnim>0){
   c.fillStyle='#ffcf56';c.strokeStyle='#fff';c.lineWidth=2
   c.beginPath();c.arc(kx,ky-28,28,Math.PI,0);c.closePath();c.fill();c.stroke()
   c.beginPath();c.moveTo(kx-24,ky-28);c.lineTo(kx-8,ky-6);c.moveTo(kx+24,ky-28);c.lineTo(kx+8,ky-6);c.stroke()
  }
  if(g.chain>=3&&g.jumpT>=0){
   c.fillStyle='#ff9a2e';c.beginPath();c.moveTo(kx-9,ky+18);c.lineTo(kx+9,ky+18);c.lineTo(kx,ky+44+Math.random()*12);c.fill()
  }
  c.beginPath();c.arc(kx,ky,24,0,6.28);c.fillStyle='#fff6db';c.fill();c.lineWidth=3;c.strokeStyle='#ffae34';c.stroke()
  if(catBadge.naturalWidth){c.save();c.beginPath();c.arc(kx,ky,21,0,6.28);c.clip();c.drawImage(catBadge,kx-21,ky-21,42,42);c.restore()}
  if(typeof drawCompanionCanvas==='function')drawCompanionCanvas(c,kx,ky+8,g.t||0,36)
  c.restore()

  arcFrame=requestAnimationFrame(loop)
 }
 g.loop=loop;refreshPrompt();arcFrame=requestAnimationFrame(loop)
}

// ============================================================================
// GAME 3: 🃏 邮票翻翻乐 (Stamp Memory Flip — Vocal Card-Matching Puzzle!)
// ============================================================================
function startFlipGame(lv,exp,source){
 let df=P.diff??0,pairs=exp?.num||(df===2?8:6)
 let chosen=miniChoose('link',lv,pairs,'arcade')
 if(chosen.length<pairs)chosen=shuffle(GLOSS).slice(0,pairs)
 let cards=[]
 chosen.forEach((item,idx)=>{
  cards.push({pair:idx,kind:'en',label:item.en,item,open:true,done:false})
  cards.push({pair:idx,kind:'zh',label:item.zh,item,open:true,done:false})
 })
 cards=shuffle(cards)
 let bonusPeek=typeof ensureNurture==='function'&&ensureNurture().talents[2]>=2?1:0
 let g=arcGame={type:'flip',exp,source,total:pairs,cards,openIdx:[],matched:0,score:0,gold:0,chain:0,maxCombo:0,moves:0,peeks:(df===0?2:df===1?1:0)+bonusPeek,lock:true,logs:[]}
 renderFlipBoard('👀 开局记忆预览（2.5 秒后自动盖上邮票）…')
 arcTimer=setTimeout(()=>{
  if(arcGame!==g)return
  g.cards.forEach(c=>c.open=false);g.lock=false
  renderFlipBoard('点击翻开两张邮票，配对英文与对应词义！')
 },df===0?2800:2200)
}
function renderFlipBoard(msg=''){
 let g=arcGame;if(!g||g.type!=='flip')return
 let cols=g.total>6?4:3
 page('arcFlip',bar('邮票翻翻乐','arcadeExit()',pill(ic('tick',15)+g.matched+' / '+g.total))+
  '<div class="scroll"><section class="paper"><div class="row"><small>连击 ×'+g.chain+'　·　翻牌 '+g.moves+' 次</small>'+
  (g.peeks>0?btn(ic('bulb',15)+' 透视 2 秒 ('+g.peeks+')','flipPeek()','hintBtn'):'')+'</div>'+
  '<div class="stampGrid cols'+cols+'">'+g.cards.map((c,i)=>
   '<button class="stampCard '+(c.done?'matched':c.open?'open '+c.kind:'back')+'" onclick="tapStamp('+i+')" '+(c.done?'disabled':'')+'>'+
   (c.open||c.done?'<small>'+(c.kind==='en'?'EN':'词义')+'</small><b>'+esc(c.label)+'</b>':'<span>✦</span><small>云海邮票</small>')+'</button>'
  ).join('')+'</div>'+
  '<div id="flipInfo" class="target" style="margin-top:10px">'+msg+'</div></section></div>',arcadeExit,g.exp?mapArt[g.exp.m]:'m18')
}
window.flipPeek=()=>{
 let g=arcGame;if(!g||g.lock||g.peeks<=0)return
 g.peeks--;g.lock=true;fx('tap')
 g.cards.forEach(c=>{if(!c.done)c.open=true})
 renderFlipBoard('👀 透视记忆中…')
 arcTimer=setTimeout(()=>{
  if(arcGame!==g)return
  g.cards.forEach((c,i)=>{if(!c.done&&!g.openIdx.includes(i))c.open=false})
  g.lock=false;renderFlipBoard('继续配对邮票吧！')
 },2000)
}
window.tapStamp=i=>{
 let g=arcGame;if(!g||g.lock)return
 let card=g.cards[i];if(!card||card.open||card.done)return
 card.open=true;g.openIdx.push(i);fx('tap')
 if(card.kind==='en'&&canHear())speakWords(card.item.en,0.95,'arc')
 if(g.openIdx.length<2){renderFlipBoard(card.kind==='en'?'已翻开 '+card.label+'，找出它的中文邮票！':'已翻开「'+card.label+'」，找出对应的英文邮票！');return}
 g.moves++;g.lock=true
 let [aIdx,bIdx]=g.openIdx,A=g.cards[aIdx],B=g.cards[bIdx]
 if(A.pair===B.pair){
  A.done=B.done=true;g.openIdx=[];g.matched++;g.score++;g.chain++;g.maxCombo=Math.max(g.maxCombo,g.chain);g.gold+=4+Math.min(4,g.chain);g.lock=false
  P.lexOk[A.item.id]=1;g.logs.push({q:miniCard(A.item),ok:true,choice:A.item.en+' = '+A.item.zh})
  fx('good')
  renderFlipBoard('✨ 配对成功：'+esc(A.item.phrase)+'（'+esc(A.item.cn)+'）')
  if(g.matched>=g.total)arcTimer=setTimeout(()=>{if(arcGame===g)finishArcade(g)},750)
 }else{
  g.chain=0;fx('bad')
  renderFlipBoard('记住位置：'+esc(A.label)+' 与 '+esc(B.label)+' 不是一对哦～')
  arcTimer=setTimeout(()=>{
   if(arcGame!==g)return
   A.open=B.open=false;g.openIdx=[];g.lock=false
   renderFlipBoard('再翻两张试试！')
  },780)
 }
}

// ============================================================================
// GAME 4: 📦 空港分拣台 (Express Mail Sorter — Conveyor IELTS Trend & Topic Game!)
// ============================================================================
let sorterTheme=0
function startSorterGame(lv,exp,source){
 let df=P.diff??0,total=exp?.num||8
 let bins,items,modeIdx=typeof getExamWords==='function'?sorterTheme%3:(sorterTheme%2)+1
 if(modeIdx===0){
  let eb=curExamBook(),pool=getExamWords(curExamKey(),true)
  bins=[['📘 名词 n.','#2969a8'],['📗 动词 v.','#0e8a6f'],['📙 形容词 adj.','#b86214']]
  let nPool=shuffle(pool.filter(w=>w.pos==='n'&&(!lv||w.level===lv)&&!/\b(v|vt|vi|adj|a)\./i.test(w.cn)))
  let vPool=shuffle(pool.filter(w=>w.pos==='v'&&(!lv||w.level===lv)&&!/\b(n|adj|a)\./i.test(w.cn)))
  let aPool=shuffle(pool.filter(w=>w.pos==='a'&&(!lv||w.level===lv)&&!/\b(n|v|vt|vi)\./i.test(w.cn)))
  if(nPool.length<4)nPool=shuffle(pool.filter(w=>w.pos==='n'))
  if(vPool.length<4)vPool=shuffle(pool.filter(w=>w.pos==='v'))
  if(aPool.length<4)aPool=shuffle(pool.filter(w=>w.pos==='a'))
  let each=Math.ceil(total/3)+1,raw=[]
  ;[[nPool,0],[vPool,1],[aPool,2]].forEach(([arr,bi])=>{
   arr.slice(0,each).forEach(w=>raw.push({en:w.en,zh:w.zh,bin:bi,ex:w.en+(w.ph?' '+w.ph:'')+' · '+w.cn,tag:eb.pill+'词性辨析',gloss:w}))
  })
  items=shuffle(raw).slice(0,total)
 }else if(modeIdx===1){
  bins=[['📈 上升趋势','#0e8a6f'],['📉 下降趋势','#c74a3a'],['⚖️ 平稳与波动','#2969a8']]
  items=shuffle(TREND_PARCELS).slice(0,total).map(([en,zh,b,ex])=>({en,zh,bin:b,ex,tag:'图表涨跌趋势词'}))
 }else{
  let topicPool=shuffle(['环境','教育','交通','科技','健康','经济']).slice(0,3)
  let icons={'环境':'🌿 ','教育':'🎓 ','交通':'🚇 ','科技':'🔬 ','健康':'🏥 ','经济':'💼 '}
  bins=topicPool.map((t,i)=>[icons[t]+t+'话题',['#0e8a6f','#2969a8','#b86214'][i]])
  let raw=[]
  topicPool.forEach((t,bi)=>{
   shuffle(GLOSS.filter(x=>x.topic===t)).slice(0,Math.ceil(total/3)+1).forEach(x=>raw.push({en:x.phrase,zh:x.cn,bin:bi,ex:x.en+' · '+x.zh,tag:'学术写作话题搭配',gloss:x}))
  })
  items=shuffle(raw).slice(0,total)
 }
 sorterTheme++
 arcGame={type:'sorter',exp,source,total:items.length,bins,items,at:0,score:0,gold:0,chain:0,maxCombo:0,bounced:false,hintShown:df===0,logs:[]}
 renderSorter()
}
function renderSorter(feedback=''){
 let g=arcGame;if(!g||g.type!=='sorter')return
 let cur=g.items[Math.min(g.at,g.items.length-1)],df=P.diff??0
 page('arcSorter',bar('空港分拣台','arcadeExit()',pill(ic('tick',15)+g.score+' / '+g.total))+
  '<div class="scroll"><section class="paper"><div class="row"><label>'+esc(cur.tag)+' · 包裹 '+pad(Math.min(g.at+1,g.total))+'/'+pad(g.total)+'</label>'+
  '<div class="row" style="gap:6px">'+btn('换主题','startSorterGame(0,arcGame.exp,arcGame.source)','small','style="min-height:30px;padding:3px 8px;font-size:12px"')+(g.hintShown?'':btn(ic('bulb',14)+' 偷看词义','sorterHint()','hintBtn'))+'</div></div>'+
  '<div class="conveyor"><div class="beltTrack"></div>'+
   '<div class="parcelCard '+(g.chain>=4?'fever':'')+'">'+
    '<small>'+(g.chain>=4?'🔥 狂热双倍赏金中！':'急件包裹 · 请投入下方对应邮筒')+'</small>'+
    '<h2>'+esc(cur.en)+'</h2>'+
    (g.hintShown?'<span class="parcelHint">💡 词义线索：'+esc(cur.zh)+'</span>':'')+
    '<button class="lexBtn circle" style="margin-top:6px" onclick="if(canHear())speakWords(\''+cur.en.replace(/'/g,"\\'")+'\',0.94,\'arc\')" aria-label="朗读">'+ic('sound',15)+'</button>'+
   '</div></div>'+
  '<div class="chuteRow">'+g.bins.map(([name,col],bi)=>
   '<button class="chuteBtn" style="--chute:'+col+'" onclick="sortParcel('+bi+')">'+
    '<i>'+ic('box',24)+'</i><b>'+esc(name)+'</b><small>点此投递</small></button>'
  ).join('')+'</div>'+
  '<div class="target" style="margin-top:12px">'+(feedback||'点选下方三个邮筒之一，将传送带上的英文词条归入正确类别！')+'</div>'+
  '</section></div>',arcadeExit,g.exp?mapArt[g.exp.m]:'forge')
}
window.sorterHint=()=>{if(!arcGame)return;arcGame.hintShown=true;fx('tap');renderSorter('💡 已显示包裹中文词义线索！')}
window.sortParcel=bi=>{
 let g=arcGame;if(!g||g.type!=='sorter'||g.busy)return
 let cur=g.items[g.at],df=P.diff??0
 if(bi===cur.bin){
  g.score++;g.chain++;g.maxCombo=Math.max(g.maxCombo,g.chain)
  let gain=(g.chain>=4?6:3);g.gold+=gain;fx('good')
  if(cur.gloss)P.lexOk[cur.gloss.id]=1
  g.logs.push({q:{q:cur.en,text:cur.ex,a:0,opts:[g.bins[cur.bin][0]+'（'+cur.zh+'）'],why:cur.ex},ok:true,choice:g.bins[bi][0]})
  let msg='✅ 分拣准确！'+cur.en+'（'+cur.zh+'）→ '+g.bins[bi][0]+'  +'+gain+' 金币'
  if(++g.at>=g.total){g.busy=true;renderSorter(msg);arcTimer=setTimeout(()=>{if(arcGame===g)finishArcade(g)},650);return}
  g.bounced=false;g.hintShown=df===0;renderSorter(msg)
 }else{
  fx('bad');g.chain=0
  if(df===0&&!g.bounced){
   g.bounced=true;g.hintShown=true
   renderSorter('📦 轻松模式包裹弹回重投：'+cur.en+' 意为「'+cur.zh+'」，再选一次正确邮筒吧！')
   return
  }
  g.logs.push({q:{q:cur.en,text:cur.ex,a:0,opts:[g.bins[cur.bin][0]+'（'+cur.zh+'）'],why:cur.ex},ok:false,choice:g.bins[bi][0]})
  let msg='📮 应投【'+g.bins[cur.bin][0]+'】：'+cur.en+' 意为「'+cur.zh+'」'
  if(++g.at>=g.total){g.busy=true;renderSorter(msg);arcTimer=setTimeout(()=>{if(arcGame===g)finishArcade(g)},950);return}
  g.bounced=false;g.hintShown=df===0;renderSorter(msg)
 }
}
