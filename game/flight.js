'use strict';
const picture=src=>{let a=new Image;a.src=src;return a}
const fleetArt=jetNames.map((_,i)=>picture(aircraft(i+4)))
const apexArt=apexBosses.map(([src])=>picture(src))
const jet=picture('plane.png'),storm=picture('boss.png'),landscapes=[],chiefs=mapArt.map((n,i)=>i<3?storm:picture(realm(i)))
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,x)=>a+(b-a)*x
const skyTones=['195,235,248','255,205,155','39,74,137','255,223,182','59,178,208','110,193,153','133,115,160','158,60,52','148,132,217','247,185,201','131,206,246','63,77,145','200,219,202','166,126,207','255,183,156','189,217,251','245,157,116','146,193,221','152,208,168','238,185,112','148,214,235','48,108,162','122,98,176','236,216,175']
const biomeTint=['#fff7d6','#ffd2a6','#a8e6ff','#ffe09e','#8ff5ff','#9effb8','#e2c9ff','#ff8a5c','#ffe999','#ffb7d5','#b8f2ff','#6affea','#d9f7be','#d7b8ff','#ffd0a6','#d8f3ff','#ff9e6d','#fff0a8','#b7f0b1','#ffd584','#ffc4ec','#7af2ff','#d9a6ff','#fff6b3']

function applyPlaneStart(j){
 let pk=j.net?0:activePerk(),df=j.net?2:(P.diff??0)
 j.maxHp=j.net?3:j.arcade?3:maxHearts()
 if(!j.net&&!j.arcade)j.hp=j.maxHp
 if(!j.net&&df===0)j.shield=true
 j.perk=pk;j.revive=pk===11?1:0
 if([1].includes(pk))j.gold+=4
 if([4].includes(pk))j.gold+=6
 if([12].includes(pk))j.gold+=8
 if([10,12,16,18,21].includes(pk))j.shield=true
 if([7,16,21].includes(pk)||j.variant==='breeze'&&df===0)j.mag=true
 if(j.boss&&[17,19].includes(pk)&&j.gateNeed>2)j.gateNeed--
 if(typeof applyNurtureFlight==='function')applyNurtureFlight(j)
}
function depart(n){
 let p=plan(n),df=P.diff??0
 job={...p,leg:0,score:0,good:0,gold:0,chain:0,maxCombo:0,shield:chosen===0,mag:chosen===1,hp:maxHearts(),maxHp:maxHearts(),flightWords:[],answered:[],quizList:[],hits:0}
 applyPlaneStart(job)
 let j=job
 j.flightWords=flightDeck(j.chapter,j.gates*2)
 let qLv=Math.max(1,(j.chapter<3?j.chapter+1:j.chapter===3||j.chapter===4&&j.quizList.length%2?2:3)-(df===0?1:0))
 for(let t of j.types){
  let next=(t==='v'&&typeof pickExamVocabQuizzes==='function')?pickExamVocabQuizzes(curExamKey(),qLv,1,j.quizList)[0]:shuffleDue(banks[t],qLv,1,j.quizList)[0]
  j.quizList.push(next)
 }
 fly()
}
function fly(){
 let j=job,level=j.exp?6+sector():j.n,endless=!!j.arcade,net=!!j.net,coop=net&&(room.mode===1||room.mode===4||room.mode===5),randomize=net?matchShuffle(room.seed):shuffle
 let L=net?3:(j.lanes||3),df=net?2:(P.diff??0)
 let pk=net?0:(j.perk??activePerk())
 let diffSlow=net?(room.mode===5?1.16:1):[1.30,1.12,1][df]
 let petSlow=!net&&typeof petForm==='function'&&P.nurture?.petFly!==false&&petForm().stage>=1?1.06:1
 let slowMul=(!net&&P.slow?1.28:1)*diffSlow*petSlow*(pk===5?1.08:pk===13?1.12:pk===19?1.10:1)
 if(!landscapes[j.chapter])landscapes[j.chapter]=picture(mapArt[j.chapter]+'.webp')
 page('flight','<canvas id="sky"></canvas><div class="flybar"><div id="health"></div><span id="loot"></span><span id="points"></span>'+(net?circ('close','netExit()','离开对局'):circ('pause','pauseFlight()','暂停'))+'</div><div id="flag"></div><div id="prompt"></div><div id="callout"></div><div id="tip"></div><div id="progress"><b></b></div>',net?netExit:pauseFlight,mapArt[j.chapter])
 let cv=$('#sky'),c=cv.getContext('2d',{alpha:false}),dpr=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight
 cv.width=w*dpr;cv.height=h*dpr;c.scale(dpr,dpr)
 let startLane=L===2?0:1
 let xof=k=>w*(k+.5)/L
 let f=flight={lane:startLane,x:xof(startLane),px:xof(startLane),y:h*.775,t:0,time:performance.now(),freeze:false,frame:0,items:[],sparks:[],pops:[],beams:[],weather:[],events:[],step:0,flash:0,shake:0,feedback:0,info:'',lock:0,chrono:0,boost:0,stars:[],w,h}
 let delta=j.exp?(3.55-.18*sector())*(hasItem(1)?1.25:1)*slowMul:net?[3.3,2.78,2.22][room.diff]:(endless?Math.max(1.68,3.08-.17*j.wave)*slowMul:Math.max(2.18,3.75-(level-1)*.044)*slowMul),duration=delta+2.25,gateStart=3.25
 const add=(t,kind,extra={})=>f.items.push({t,kind,...extra})
 const wave=(t,index)=>{
  if(L===2){
   let slots=randomize([0,1])
   if(index%2===0)add(t,'storm',{lane:slots[0]})
   else add(t,'ring',{lane:slots[0]})
   for(let k=0;k<4;k++)add(t+k*.25,k===2&&index%2===1?'power':'coin',{lane:slots[1]})
   return
  }
  let slots=randomize([0,1,2]);add(t,'storm',{lane:slots[0],from:!net&&df===0?slots[0]:crosswind(j.chapter)?slots[2]:slots[0]})
  if((j.variant==='rings'||net&&room.mode===5)&&index%2===0){
   add(t+.32,'ring',{lane:slots[1]})
  }else if((j.boss||level>=8||endless&&j.wave>=2||net&&room.mode===4)&&(net&&room.mode!==5||df>0||j.boss&&index%2===1)){
   add(t,'storm',{lane:slots[1]})
  }else if(level>=2){
   add(t+.5,'coin',{lane:slots[1]})
  }
  for(let k=0;k<3;k++){
   let special=!net&&k===1?(j.variant==='rings'&&index%2===1?'ring':(j.chapter>=4||j.exp||endless&&j.wave>=1)&&index%4===2?'chrono':(j.chapter>=2||j.exp)&&index%3===1?'power':'coin'):'coin'
   add(t+k*.29,special,{lane:slots[2]})
  }
 }
 for(let a=0;a<j.gates;a++){
  wave(2.65+a*duration,a)
  let q=j.flightWords[j.leg*j.gates+a],order=randomize(L===2?[0,1]:[0,1,2])
  add(gateStart+a*duration+delta,'gate',{q,order,num:a})
 }
 f.end=f.items[f.items.length-1].t+1.42
 for(let a=0;a<55;a++)f.stars.push({x:Math.random()*w,y:Math.random()*h,z:Math.random()+.2})
 let tint=biomeTint[j.chapter%biomeTint.length]
 for(let a=0;a<22;a++)f.weather.push({x:Math.random()*w,y:Math.random()*h,r:2+Math.random()*3.5,vx:(Math.random()-.5)*36,vy:55+Math.random()*85,p:Math.random()*6.28,color:tint})
 function setLane(e){
 let x=e.clientX-cv.getBoundingClientRect().left
 let k=clamp(Math.floor(x/(w/L)),0,L-1)
 if(k!==f.lane){if(net)netMove(k);buzz(0)}
 f.lane=k
 }
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);setLane(e)}
 cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId))setLane(e)}
 function rounded(x,y,W,H,r,fill,stroke,lw=1){
 c.beginPath();r=Math.min(r,W/2,H/2)
 c.moveTo(x+r,y);c.arcTo(x+W,y,x+W,y+H,r);c.arcTo(x+W,y+H,x,y+H,r);c.arcTo(x,y+H,x,y,r);c.arcTo(x,y,x+W,y,r)
 c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke()}
 }
 function burst(x,y,color,num){
 for(let a=0;a<num;a++){let ang=Math.random()*6.28,s=50+Math.random()*170;f.sparks.push({x,y,dx:Math.sin(ang)*s,dy:Math.cos(ang)*s,t:.5+Math.random()*.18,color})}
 }
 function popText(x,y,txt,color='#ffe97d'){
 f.pops.push({x,y,txt,color,t:.85})
 }
 function call(txt,good,sec=.9){
 $('#callout').textContent=txt;$('#callout').className=good?'yes':'no';f.feedback=f.t+sec
 }
 function hud(){
 if(net){netHUD(j);return}
 let capHp=j.maxHp||3
 $('#health').innerHTML=Array.from({length:capHp},(_,i)=>'<span style="color:'+(i<j.hp?'#ff625a':'#476182')+'">'+ic('heart',capHp>4?17:20)+'</span>').join('')+(j.shield?ic('shield',18):'')+(j.mag?ic('mag',17):'')+(f.chrono>0?ic('hourglass',16):'')
 $('#loot').innerHTML=ic('coin',18)+' '+j.gold
 if(endless)$('#points').textContent=j.score+' 分'
 if(j.exp)$('#points').textContent=j.good+' / '+j.gateNeed
 }
 function hurt(){
 if(f.boost>0){burst(f.x,f.y,'#7affea',20);return '追风冲刺免疫！'}
 f.flash=.32;f.shake=6;j.chain=0
 if(net){
  if((room.mode===4||room.mode===5)&&j.shield){j.shield=false;burst(f.x,f.y,'#62fffd',24);netHUD(j);return '同心护盾抵消！'}
  j.hits++;j.score=Math.max(0,j.score-25);if(room.mode===4){j.hp=Math.max(0,j.hp-1);if(!j.hp){f.end=f.t+1.2;f.lock=f.t}}
  netSync();return room.mode===4?(j.hp?'受损 −1':'护航迫降'):room.mode===5?'轻松免扣心':'偏航 −25'
 }
 if(j.shield){j.shield=false;burst(f.x,f.y,'#62fffd',24);hud();return '护盾抵消'}
 j.hp--;j.hits++;burst(f.x,f.y,'#ff5836',15)
 if(!j.hp&&j.revive){j.revive=0;j.hp=1;j.shield=true;hud();burst(f.x,f.y,'#ffcf5c',30);return '赤鸾涅槃 · 紧急修复！'}
 hud()
 if(!j.hp){f.end=f.t+1.48;f.lock=f.t}
 return j.hp?'受损 −1':'紧急迫降'
 }
 function commit(obj){
 obj.hit=1
 let a=clamp(Math.floor(f.x*L/w),0,L-1)
 if(obj.kind==='power'){
 if(obj.lane===a){obj.caught=1
 let already=j.shield
 if(already)j.gold+=10
 j.shield=true;hud();fx('good');burst(f.x,f.y,'#4dffdf',26);popText(f.x,f.y-24,already?'+10 金币':'护盾充能','#66fff0');call(already?'额外金币 +10':'护盾已充能',true,1)
 }
 }else if(obj.kind==='chrono'){
 if(obj.lane===a){obj.caught=1
 f.chrono=(pk===8?6.5:4.5);j.gold+=8;hud();fx('chrono');burst(f.x,f.y,'#ffe47a',26);popText(f.x,f.y-24,'时缓聚焦 +8','#ffe47a');call('时缓沙漏 · 航速减缓',true,1.1)
 }
 }else if(obj.kind==='ring'){
 if(obj.lane===a){obj.caught=1
 f.boost=2.4;j.gold+=10;if(endless)j.score+=25;hud();fx('jump');burst(f.x,f.y,'#74ffec',28);popText(f.x,f.y-26,'追风冲刺 +10!','#74ffec');call('穿过加速风环 · 短暂免疫雷云',true,1.1)
 }
 }else if(obj.kind==='coin'){
 if(obj.lane===a||j.mag&&Math.abs(a-obj.lane)===1){obj.caught=1;j.gold++;if(net){j.score+=5;netSync()}fx('coin');burst(xof(obj.lane),f.y,'#ffe168',9);hud()}
 }else if(obj.kind==='storm'){
 if(obj.lane===a){obj.caught=1;fx(f.boost>0?'good':'bad');call(hurt(),f.boost>0)}
 }else{
 let q=obj.q,good=obj.order[a]===0
 obj.correct=good;grade(q,good);j.answered.push({q,ok:good,choice:q.opts[obj.order[a]]})
 if(good){
  if(j.boss){
   let bx=w*.5+Math.sin(f.t*1.7)*w*.28,by=h*.28
   f.beams.push({x1:f.x,y1:f.y-20,x2:bx,y2:by,t:.38})
   burst(bx,by,"#fff6ab",30)
  }
  j.chain++
  if(endless){let mult=pk===20?1.15:1;j.score+=Math.round((10+Math.min(50,5*(j.chain-1)))*mult);if(j.chain%5===0){j.hp=Math.min(j.maxHp||3,j.hp+1);burst(f.x,f.y,'#99ffe0',28)}}
  if(!net&&(pk===6&&j.chain%5===0||(pk===15||pk===20)&&j.chain%4===0)){j.shield=true;popText(f.x,f.y-36,'连击护盾!','#70ffea')}
  let pStg=!net&&typeof petForm==='function'&&P.nurture?.petFly!==false?petForm().stage:-1
  if(pStg>=3&&(pStg>=4?j.chain%4===0:j.chain%5===0)){j.shield=true;popText(f.x-34,f.y-36,'灵宠护盾!','#78ffea')}
  if(net&&(room.mode===4&&j.chain%4===0||room.mode===5&&j.chain%3===0)){j.shield=true;if(room.mode===5)j.gold+=6;sendNet('pulse',{});popText(f.x,f.y-36,room.mode===5?'同心祝福 +6!':'支援护盾已发送!','#70ffea')}
  j.maxCombo=Math.max(j.maxCombo,j.chain);j.good++;if(net){j.score+=100+Math.min(50,(j.chain-1)*10);netSync()}
  let petGold=pStg>=0&&j.chain%2===0?(pStg>=1?3:2):0
  let extraGold=(!net?(pk===3?1:pk===14||pk===20?2:0):0)+(j.exp&&hasItem(10)?2:0)+petGold
  let gain=Math.min(6,2+j.chain)+extraGold;j.gold+=gain;hud();fx('good');burst(f.x,f.y,'#ffed79',24);popText(f.x,f.y-22,'×'+j.chain+'  +'+gain,'#ffef85')
  call(endless&&j.chain%5===0?'连续命中 '+j.chain+'  ·  修复机身':j.boss&&!net&&j.good===j.gateNeed?'首领护盾击破！':gateAnswer(q)+'  ×'+j.chain,true,1.3)
 }else{
  fx('bad')
  if(!net&&!endless&&df===0){
   j.chain=0;f.shake=3;popText(f.x,f.y-20,'轻松免扣心','#ffd59e');call('正解：'+gateAnswer(q)+'（轻松不扣心）',false,1.45)
  }else{
   hurt();call(gateAnswer(q),false,1.38)
  }
 }
 }
 }
 function drawItem(o,y,remain){
 let x=xof(o.lane)
 if(o.caught)return
 if(o.kind==='storm'){
 let r=w*.215
 if(o.from!=null&&o.from!==o.lane){
  let shift=clamp((1.72-remain)/.94,0,1)
  if(remain>0.65&&shift<0.85){
   let sx=xof(o.from),tx=xof(o.lane),ay=y+8
   c.save();c.strokeStyle='#ffd66b99';c.lineWidth=2.4;c.setLineDash([5,4])
   c.beginPath();c.moveTo(sx,ay);c.lineTo(tx,ay);c.stroke()
   c.setLineDash([]);c.fillStyle='#ffd66bcc';let dir=tx>sx?1:-1
   c.beginPath();c.moveTo(tx,ay);c.lineTo(tx-dir*9,ay-5);c.lineTo(tx-dir*9,ay+5);c.closePath();c.fill();c.restore()
  }
  x=mix(xof(o.from),x,shift)
 }
 c.drawImage(storm,x-r/2+Math.sin(f.t*6)*4,y-r/3,r,r*.6667)
 }else if(o.kind==='ring'){
 c.save();c.translate(x,y);c.rotate(f.t*2.4)
 c.strokeStyle='#63fff2';c.shadowColor='#44ffe8';c.shadowBlur=16;c.lineWidth=4
 c.beginPath();c.arc(0,0,24,0,Math.PI*2);c.stroke()
 c.strokeStyle='#ffe680';c.lineWidth=2;c.beginPath();c.arc(0,0,16,0,Math.PI*1.5);c.stroke()
 c.restore()
 }else if(o.kind==='power'){
 c.save();c.translate(x,y);c.scale(1+.08*Math.sin(f.t*7),1+.08*Math.sin(f.t*7))
 c.fillStyle='#04669f';c.shadowColor='#47ffe8';c.shadowBlur=14;c.strokeStyle='#fff';c.lineWidth=2.2
 c.beginPath();c.arc(0,0,22,0,Math.PI*2);c.fill();c.stroke()
 c.shadowBlur=0;c.fillStyle='#38ebd1'
 c.beginPath();c.moveTo(-12,-9);c.lineTo(0,-13);c.lineTo(12,-9);c.quadraticCurveTo(12,7,0,14);c.quadraticCurveTo(-12,7,-12,-9);c.fill();c.stroke()
 c.strokeStyle='#124979';c.beginPath();c.moveTo(-6,0);c.lineTo(-2,4);c.lineTo(6,-5);c.stroke();c.restore()
 }else if(o.kind==='chrono'){
 c.save();c.translate(x,y);c.scale(1+.09*Math.sin(f.t*6),1+.09*Math.sin(f.t*6))
 c.fillStyle='#7c4a08';c.shadowColor='#ffe173';c.shadowBlur=15;c.strokeStyle='#fff4b8';c.lineWidth=2.2
 c.beginPath();c.arc(0,0,21,0,Math.PI*2);c.fill();c.stroke()
 c.shadowBlur=0;c.fillStyle='#ffd559'
 c.beginPath();c.moveTo(-9,-10);c.lineTo(9,-10);c.lineTo(2,0);c.lineTo(9,10);c.lineTo(-9,10);c.lineTo(-2,0);c.closePath();c.fill();c.restore()
 }else if(o.kind==='coin'){
 c.save();c.translate(x,y);c.scale(.55+.45*Math.abs(Math.cos(f.t*4-o.t)),1)
 c.beginPath();c.arc(0,0,12,0,7);c.fillStyle='#ffa326';c.fill();c.strokeStyle='#fff7b0';c.lineWidth=2;c.stroke()
 c.fillStyle='#ffe66b';c.fillRect(-3,-8,6,16);c.restore()
 }else{
 let W=w/L-13,H=clamp(h*.076,46,65)
 for(let i=0;i<L;i++){
 let ix=xof(i),active=clamp(Math.floor(f.x*L/w),0,L-1)===i,clean=o.order[i]===0
 let fill=remain<=0?clean?'#078562':'#b74345':active?'#005387':'#143559'
 c.shadowColor='#062b52a8';c.shadowBlur=7;c.shadowOffsetY=4
 rounded(ix-W/2,y-H/2,W,H,14,fill,remain>0&&active?'#ffdf61':'#c8f9ff',active?3:1.8)
 c.shadowBlur=c.shadowOffsetY=0
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='white'
 let labelTxt=o.q.opts[o.order[i]],maxFs=L===2?20:17,fs=Math.min(maxFs,w*(L===2?.052:.045),labelTxt.length>11?(L===2?260:200)/labelTxt.length:maxFs)
 c.font='bold '+Math.max(12,fs)+'px Arial';c.fillText(labelTxt,ix,y,W-10)
 if(active&&remain>0){c.fillStyle='#ffe584';c.beginPath();c.moveTo(ix-7,y+H/2);c.lineTo(ix+7,y+H/2);c.lineTo(ix,y+H/2+8);c.fill()}
 }
 }
 }
 function loop(now){
 if(f!==flight||f.freeze)return
 let rawDt=clamp((now-f.time)/1000,0,net?.25:.05);f.time=now
 if(f.chrono>0){f.chrono=Math.max(0,f.chrono-rawDt);if(f.chrono===0)hud()}
 if(f.boost>0)f.boost=Math.max(0,f.boost-rawDt)
 let dt=rawDt*(f.chrono>0&&!net?.72:1)*(f.boost>0?1.15:1);f.t+=dt
 f.px=f.x;f.x=mix(f.x,xof(f.lane),1-Math.exp(-rawDt*18))
 f.shake*=.81;f.flash=Math.max(0,f.flash-rawDt)
 let bg=landscapes[j.chapter],scroll=(f.t*38)%(h*.80)
 c.fillStyle='#126999';c.fillRect(0,0,w,h)
 c.save()
 if(f.shake>.1)c.translate(Math.sin(f.t*90)*f.shake,Math.cos(f.t*60)*f.shake)
 if(bg.naturalWidth){
 for(let i=-1;i<=1;i++){let top=scroll+i*h*.80
 c.drawImage(bg,0,top,w,h+1)
 if(i>=0&&top<h){let veil=c.createLinearGradient(0,top-h*.115,0,top+h*.12)
 let tones=skyTones[j.chapter%skyTones.length]
 veil.addColorStop(0,'rgba('+tones+',0)');veil.addColorStop(.48,'rgba('+tones+',1)');veil.addColorStop(.54,'rgba('+tones+',1)');veil.addColorStop(1,'rgba('+tones+',0)');c.fillStyle=veil;c.fillRect(0,top-h*.115,w,h*.24)}
 }
 }
 c.fillStyle=f.chrono>0?'#052d4e55':'#00335536';c.fillRect(0,0,w,h)
 c.fillStyle='#d8fbffdf'
 for(let p of f.stars){p.y+=dt*(140+190*p.z);if(p.y>h)p.y-=h;c.globalAlpha=.36*p.z;c.fillRect(p.x,p.y,1,14*p.z*(f.boost>0?2:1))}
 for(let wp of f.weather){
  wp.y+=dt*wp.vy;wp.x+=(wp.vx+Math.sin(f.t*2+wp.p)*18)*dt
  if(wp.y>h+8){wp.y=-8;wp.x=Math.random()*w}
  if(wp.x<-8)wp.x=w+8;if(wp.x>w+8)wp.x=-8
  c.globalAlpha=.52;c.fillStyle=wp.color;c.beginPath();c.arc(wp.x,wp.y,wp.r,0,6.28);c.fill()
 }
 c.globalAlpha=1
 for(let i=1;i<L;i++){
 c.fillStyle='#eaffff53';for(let a=-50;a<h;a+=32)c.fillRect(i*w/L,a+(f.t*140)%32,1.4,14)
 }
 let glow=c.createLinearGradient(0,h*.55,0,h)
 glow.addColorStop(0,'#fff0');glow.addColorStop(.64,f.boost>0?'#6affea77':f.chrono>0?'#ffe78a66':'#91eeff61');glow.addColorStop(1,'#067dab30');c.fillStyle=glow;c.fillRect(w*f.lane/L,h*.55,w/L,h*.45)
 let dealt=j.good+(coop?room.peerGood:0)
 if(j.boss&&dealt<j.gateNeed){
 let bw=w*.30,x=w*.5+Math.sin(f.t*1.7)*w*.28
 let sy=h*.224+Math.sin(f.t*4)*4
 let bh=j.chapter<3&&j.apex==null?bw*.667:bw*.85
 let bossImg=j.apex!=null&&apexArt[j.apex]?.naturalWidth?apexArt[j.apex]:chiefs[j.chapter]
 if(bossImg?.naturalWidth)c.drawImage(bossImg,x-bw/2,sy,bw,bh)
 if(j.gateNeed>14){
  rounded(x-bw*.4,sy+bh+1,bw*.8,6,3,'#36507b','#ffecef')
  rounded(x-bw*.4,sy+bh+1,bw*.8*(1-dealt/j.gateNeed),6,3,'#ff87fa')
 }else for(let k=0;k<j.gateNeed;k++)rounded(x-bw*.4+k*bw*.8/j.gateNeed,sy+bh+1,bw*.8/j.gateNeed-1,5,2,k<j.gateNeed-dealt?'#e573eb':'#36507b','#ffecef')
 }
 // Boss star-bolt beams
 for(let bm of f.beams){
  bm.t-=rawDt;c.save();c.globalAlpha=clamp(bm.t*3,0,1);c.strokeStyle='#fff28c';c.shadowColor='#ffae38';c.shadowBlur=14;c.lineWidth=5
  c.beginPath();c.moveTo(bm.x1,bm.y1);c.lineTo(bm.x2,bm.y2);c.stroke();c.restore()
 }
 f.beams=f.beams.filter(bm=>bm.t>0)
 if(net)netPeer(c,f,rawDt)
 let prompt=''
 for(let o of f.items){
 let rem=o.t-f.t
 if(!f.lock&&rem<=0&&!o.hit)commit(o)
 if(f.lock&&!o.hit||rem<-.85)continue
 let y
 if(o.kind==='gate'){
 if(rem>delta)continue
 let ratio=1-rem/delta
 y=h*(.295+.39*ratio)+(rem<0?-rem*h*.6:0)
 if(rem>0){
  let kd=o.q.kind||0,kCls=['kSyn','kAnt','kCol','kSyn','kCol'][kd]||'kSyn'
  let sub=kd>=3?(o.q.text||''):kd===2?(glossById[o.q.id]?.cn||''):(o.q.id.startsWith('f3x')||o.q.id.startsWith('f4x')||kd===0?o.q.text:'')
  let clue=!net&&df===0?gateClue(o.q):''
  let hintLine=clue&&(!sub||!sub.includes(clue))?(sub&&sub!==o.q.word?sub+' · 提示：'+clue:'提示：'+clue):(sub&&sub!==o.q.word?sub:'')
  prompt='<small class="'+kCls+'">'+gateNames[kd]+(L===2?' · 二选一':'')+'　'+(o.num+1)+'/'+j.gates+'</small><strong style="font-size:'+clamp(320/Math.max(8,o.q.word.length),15.5,23)+'px">'+esc(o.q.word)+'</strong>'+(hintLine?'<i>'+esc(hintLine)+'</i>':'')
 }
 }else{
 let travel=(1.65+(!net&&P.slow?.55:0))*(!net&&df===0?1.18:1)
 if(rem>travel)continue
 y=f.y-rem*(f.y+40)/travel
 }
 drawItem(o,y,rem)
 }
 let R=w*.229,y=f.y+Math.sin(f.t*7)*2+(f.lock?(f.t-f.lock)*h*.25:0)
 if(!f.lock){
 c.fillStyle=f.boost>0?'#7bffefcc':f.chrono>0?'#fff2a6bb':'#e8fffa99'
 for(let a of [-1,1]){let x=f.x+a*R*.3;c.beginPath();c.moveTo(x-3,y);c.lineTo(x+3,y);c.lineTo(x,y+(f.boost>0?78:55)+Math.sin(f.t*26)*7);c.fill()}
 }
 c.save();c.translate(f.x,y);c.rotate((xof(f.lane)-f.x)*.0025+(f.lock?Math.sin(f.t*15)*.19:0))
 if(j.shield||f.boost>0){c.strokeStyle=f.boost>0?'#7affdc':'#98ffff';c.fillStyle=f.boost>0?'#48ffd540':'#50cdff30';c.lineWidth=2.5;c.beginPath();c.arc(0,0,R*.59+Math.sin(f.t*6)*2,0,7);c.fill();c.stroke()}
 if(net&&!room.host)c.filter='hue-rotate(202deg)';else if(!net&&P.skin<4&&P.skin)c.filter='hue-rotate('+skins[P.skin][1]+'deg)'
 let myJet=!net&&P.skin>=4&&fleetArt[P.skin-4]?.naturalWidth?fleetArt[P.skin-4]:jet
 c.drawImage(myJet,-R/2,-R/2,R,R);c.restore()
 if((!net||room.mode===5)&&typeof drawCompanionCanvas==='function')drawCompanionCanvas(c,f.x,y,f.t,R*.52)
 for(let k of f.sparks){k.t-=rawDt;k.dy+=rawDt*220;k.x+=k.dx*rawDt;k.y+=k.dy*rawDt;c.globalAlpha=clamp(k.t*3,0,1);c.fillStyle=k.color;c.fillRect(k.x,k.y,5,5)}
 f.sparks=f.sparks.filter(k=>k.t>0)
 c.textAlign='center';c.font='bold 15px Arial'
 for(let p of f.pops){p.t-=rawDt;p.y-=rawDt*42;c.globalAlpha=clamp(p.t*1.6,0,1);c.fillStyle='#08233f';c.fillText(p.txt,p.x+1,p.y+1);c.fillStyle=p.color;c.fillText(p.txt,p.x,p.y)}
 f.pops=f.pops.filter(p=>p.t>0);c.globalAlpha=1
 if(f.flash){c.fillStyle='rgba(255,40,15,'+f.flash+')';c.fillRect(0,0,w,h)}
 c.restore()
 if(f.info!==prompt){$('#prompt').innerHTML=prompt;f.info=prompt}
 if(net)netHint(j,f,prompt)
 else if(j.exp){
 $('#flag').textContent=prompt?'':f.t<1.4?tags[j.exp.type]:f.lock?'紧急迫降':'避开雷云　收集金币'
 $('#tip').textContent='目标穿对 '+j.gateNeed+' 道　·　已穿对 '+j.good+' 道'+(df===0?'（穿错门不扣心）':'')
 }
 else{
 let vm=variantMeta[j.variant]||variantMeta.cruise
 $('#flag').textContent=prompt?'':f.t<1.5?(endless?'第 '+(j.wave+1)+' 波  ·  '+chapters[j.chapter]:vm[0]+'  ·  '+stageNames[j.n-1]):f.lock?'紧急迫降':f.t>f.end-1.6?(endless?'即将穿越气流':'即将抵达电台'):L===2?'顺风宽航道　畅快收金币':'避开雷云　收集金币'
 $('#tip').textContent=endless?'第 '+(j.wave+1)+' 波　·　连击 ×'+j.chain:f.lock?'准备答题修复机身':f.boost>0?'追风冲刺中 · 免疫雷云碰撞！':f.chrono>0?'时缓聚焦生效中 · 从容选词':df===0&&prompt?'轻松护航：穿错词门不扣心，留意顶部提示':'左右滑动或点按航道选词'
 }
 if(f.t>=f.feedback&&$('#callout').className)$('#callout').className=''
 $('#progress b').style.width=clamp(f.t/f.end*100,0,100)+'%'
 if(f.t>=f.end){if(net)netFinishFlight();else if(endless)arcadeNext();else if(j.exp)finishExp(j.exp,j.good,j.answered,j.gold);else station();return}
 f.frame=requestAnimationFrame(loop)
 }
 hud();fx('wind');f.frame=requestAnimationFrame(loop)
 f.resume=()=>{f.freeze=false;f.time=performance.now();f.frame=requestAnimationFrame(loop)}
}
function pauseFlight(){
 if(!flight||flight.freeze)return
 flight.freeze=true;cancelAnimationFrame(flight.frame);if(job?.exp)return expAbort()
 modal('<h2>飞行暂停</h2><p>当前难度：<b>'+diffNames[P.diff??0]+'模式</b>。左右滑动选航道，接住护盾、加速风环与时缓沙漏。</p>'+btn('继续飞行','resumeFlight()')+btn('放弃本次航程','home()','textbtn'),resumeFlight)
}
function resumeFlight(){closePop();flight?.resume()}
function station(){
 let j=job
 quiz={list:j.quizList.slice(j.leg*j.each,(j.leg+1)*j.each),at:0,score:0,type:'route',answers:[]}
 showQuestion()
}
function refuel(){
 let j=job
 page('debrief',bar('途中补给','confirmQuit()',pill(ic('coin',17)+j.gold))+
 '<div class="scroll"><div class="showPlane"><img src="'+currentPlane()+'" style="filter:hue-rotate('+skins[P.skin][1]+'deg)"></div><section class="paper">'+
 cap('电台已接通')+'<h2>答对 '+j.score+' 题，还需 '+Math.max(0,j.need-j.score)+' 题</h2><p>'+(j.boss?'护盾还剩 '+Math.max(0,j.gateNeed-j.good)+' 层。':'')+'每答对一题修复一颗心。下半程再选一份补给。</p><div class="row pair">'+perk(0,'heart','全面维修','回满生命加护盾')+perk(1,'mag','金币补给','磁力环和 12 金币')+'</div>'+btn('飞向下一站','secondLeg()')+'</section></div>',confirmQuit,mapArt[j.chapter]);chosen=0
}
function secondLeg(){
 let j=job,capHp=j.maxHp||maxHearts();j.leg=1;j.hp=clamp(j.hp+quiz.score,1,capHp)
 if(!chosen){j.hp=capHp;j.shield=true}else{j.mag=true;j.gold+=12}
 fly()
}
function finishJob(){
 let j=job,n=j.n,df=P.diff??0,starRatio=df===0?.5:df===1?.6:.66
 let passed=j.score>=j.need&&j.good>=j.gateNeed,hit=j.good/(j.gates*2),starsWon=passed?1+Number(hit>=starRatio)+Number(j.score>=(df===0?j.types.length-1:j.types.length)):0
 if(passed)P.stars[n]=Math.max(P.stars[n]||0,starsWon)
 let pk=j.perk||0,nMul=typeof nurtureCoinMul==='function'?nurtureCoinMul():1
 let coinMul=(pk===21?1.3:pk===18?1.25:pk===9?1.15:1)*(df===2?1.35:df===1?1.1:1)*nMul
 let talGold=(P.nurture?.talents?.[3]||0)*(j.boss?8:4)
 let reward=Math.round((j.gold+j.score*3+(passed?18:4))*coinMul)+talGold
 let berriesWon=passed?2:1
 P.money+=reward
 if(typeof grantGrowth==='function')grantGrowth(passed?(df===2?28:20):5,berriesWon);else{P.xp+=passed?(df===2?28:20):3;save()}
 fx(passed?'win':'bad')
 page('debrief',sparkle()+'<div class="scroll"><div class="report paper">'+cap('航线 '+pad(n)+' · '+stageNames[n-1]+'（'+diffNames[df]+'）')+
 '<h2>'+(passed?n===lastStage?'苍穹二十四境全线通航！':'信件已送达':j.score<j.need?'还差 '+(j.need-j.score)+' 题送达':'还差 '+(j.gateNeed-j.good)+' 道词门')+'</h2>'+stars(starsWon)+
 '<div class="target">电台 '+j.score+' / '+j.types.length+'　 · 　词门 '+j.good+' / '+j.gates*2+'</div>'+
 '<p class="note">当前'+diffNames[df]+'模式：答对 '+j.need+' 题'+(j.boss?'、穿对 '+j.gateNeed+' 道门':'')+'即可过关。</p><div class="row" style="justify-content:center;flex-wrap:wrap">'+pill(ic('coin')+' +'+reward)+pill('🍓 云莓 +'+berriesWon)+pill('最高连击 ×'+j.maxCombo)+'</div>'+
 (!passed&&df>0?btn('切换轻松模式重飞',"P.diff=0;save();brief("+n+")",'soft'):'')+
 corrections(j.answered)+btn(passed&&n<lastStage?'下一条航线':passed?'回到空港':'重新挑战',passed&&n<lastStage?'brief('+(n+1)+')':passed?'home()':'brief('+n+')')+
 btn('回到航线图','world('+j.chapter+')','textbtn')+'</div></div>',home,mapArt[j.chapter])
}

function arcadeIntro(){
 modal('<div class="row"><h2>'+ic('trophy',24)+' 无尽飞行</h2>'+circ('close','closePop()','关闭')+'</div><div class="recordArt"><img src="'+currentPlane()+'" style="filter:hue-rotate('+skins[P.skin][1]+'deg)"></div>'+
 '<div class="target">最高分 '+(P.arcBest||0)+'　·　最远第 '+(P.waves||0)+' 波</div>'+
 '<p>三颗心，一面盾。按指令穿过词门，躲开雷云与横风，接住时缓沙漏。每五次连击修复一颗心，连击越高得分越多。</p>'+
 '<p class="note">想体验热气球射击、猫咪跳跳岛、翻翻乐或邮局分拣？可前往首页「游乐场」！</p>'+
 btn('开始挑战 '+ic('bolt',22),'arcadeStart()','action shine')+
 btn('前往云海游乐场','closePop();arcadeHub()','soft'))
}
function arcadeStart(){
 job={arcade:true,wave:-1,leg:0,n:1,score:0,good:0,gold:0,chain:0,maxCombo:0,shield:true,mag:false,hp:3,maxHp:3,gates:4,flightWords:[],answered:[],hits:0}
 applyPlaneStart(job)
 arcadeNext()
}
function arcadeNext(){
 let j=job
 if(j.hp>0){
 j.wave++;j.chapter=Math.floor(j.wave/2)%mapArt.length;j.n=1+j.chapter*5
 let wLv=Math.min(3,1+Math.floor(j.wave/2))
 j.flightWords=typeof pickExamGates==='function'?pickExamGates(curExamKey(),wLv,4,j.flightWords):shuffleDue(LEX,wLv,4,j.flightWords)
 fly();return
 }
 let record=j.score>(P.arcBest||0)
 P.arcBest=Math.max(P.arcBest||0,j.score);P.waves=Math.max(P.waves||0,j.wave+1)
 P.money+=j.gold;save();fx(record?'win':'bad')
 page('debrief',sparkle()+'<div class="scroll"><div class="paper report">'+cap('无尽飞行 · 第 '+(j.wave+1)+' 波')+
 '<h2>'+(record?'新纪录！':'本次得分 ')+j.score+'</h2><p class="note">个人最佳 '+P.arcBest+' 分</p>'+
 '<div class="target">穿对 '+j.good+' 道词门　·　最高连击 ×'+j.maxCombo+'</div><p>'+pill(ic('coin',18)+' +'+j.gold)+'</p>'+
 corrections(j.answered)+btn('再飞一次','arcadeStart()')+btn('回到空港','home()','textbtn')+'</div></div>',home,mapArt[j.chapter])
}
