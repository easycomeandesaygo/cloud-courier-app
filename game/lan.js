'use strict';
// Room state and only public game actions are transported. Recordings and drafts never leave this device.
let room=null,netTask=0,discoverJob=0,pauseTimer=0,rooms=[],joining=false
const netModes=['飞行竞速','首领合击','答题对决','排雷竞速','双人护航','灵宠共修'],netRanks=['进阶','挑战','精英']
const validInt=(x,lo,hi)=>Number.isInteger(x)&&x>=lo&&x<=hi
const validIP=ip=>typeof ip==='string'&&/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)&&ip.split('.').every(v=>Number(v)<=255)&&/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip)
const netCode=s=>typeof s==='string'&&/^\d{4,6}$/.test(s)
function matchShuffle(seed){
 return arr=>{let a=arr.slice();for(let i=a.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let k=Math.floor((seed/4294967296)*(i+1));[a[i],a[k]]=[a[k],a[i]]}return a}
}
function proofToQuiz(p){
 return {id:p.id,level:p.level,tag:p.tag,text:p.zh+'\n\n'+p.parts.map((s,i)=>'('+(i+1)+') '+s).join(' '),q:'找出上方句子中含语法或搭配错误的一段：',opts:p.parts.slice(),a:p.err,why:'病句修正：'+p.parts[p.err]+' → '+p.fixes[0]+'。'+p.why}
}
function netCardById(id){
 if(byId[id])return byId[id]
 if(typeof examCardById==='function'){let ec=examCardById(id);if(ec)return ec}
 let p=(window.PROOFS||[]).find(x=>x.id===id)
 return p?proofToQuiz(p):null
}
function defaultNetExamIdx(){
 if(typeof curExamKey!=='function')return 0
 let k=curExamKey()
 return k==='cet4'?1:(k==='cet6'||k==='cet6plus')?2:k==='ielts'?3:0
}
function sendNet(action,record={}){
 if(!room?.online)return
 let raw=JSON.stringify({action,round:room.round,...record})
 if(room.transport==='cloud'&&typeof cloudRelaySend==='function')cloudRelaySend(raw)
 else native?.sendRoom?.(raw)
}
function netLater(fn,ms){clearTimeout(netTask);let r=room;netTask=setTimeout(()=>{if(room===r&&r)fn()},ms)}
function detachNet(){
 let wasCloud=room?.transport==='cloud'
 clearTimeout(netTask);clearTimeout(discoverJob);clearTimeout(pauseTimer);joining=false;room=null
 if(wasCloud&&typeof cloudLeaveRoom==='function')cloudLeaveRoom()
 native?.leaveRoom?.()
}
function syncRoomMeta(){
 let nick=typeof ensureNurture==='function'?ensureNurture().name.slice(0,6):''
 if(room?.host)native?.roomMeta?.((nick?nick+' · ':'')+'Lv.'+rank()+' · '+netModes[room.mode])
}
function multiplayer(message=''){
 detachNet();job=null;quiz=null
 let s=P.multi||{total:0,won:0,raids:0}
 let bLv=typeof bondLevel==='function'?bondLevel():1,mate=typeof partnerView==='function'?partnerView():null
 let manualHtml='<div class="paper" style="margin-bottom:12px">'+
  menuEntry('castle','3D 云城争霸 · 掠夺战与阵型切磋','背单词升级 3D 防御塔 · 疾速识词派兵攻城 · 支持好友 3D 阵型码切磋','clashHub()',0)+
 '</div><div class="paper manual">'+cap('六种在线与局域网互通玩法')+
 '<b>灵宠共修（零压力双人升级）</b><p>双方携带进化灵宠并肩穿云！穿错门免扣血，每 3 连击向队友发送「同心祝福 (+6金币 & 护盾)」，通关享 1.5 倍双人共修经验、云莓果与星露大奖！</p>'+
 '<b>首领合击 / 双人护航</b><p>双人合作击碎 24 空域首领共享护盾，或在雷暴中 4 连击远程为同伴充能护盾。</p>'+
 '<b>飞行竞速 / 答题对决 / 排雷竞速</b><p>同赛道选词、综合考题限时抢答或学术语法排雷对决，在线匹配获胜可晋升全服天梯段位（RP）！</p>'+
 '<small>支持跨网在线匹配、6 位云房间码与同一 Wi-Fi 免流直连。仅交换对局指令与公开段位，绝不上传个人录音。</small></div>'
 if(typeof renderOnlinePlaza==='function'&&netTab===0){
  if(P.store?.consent&&!cloudStatusInfo)refreshCloudStatus(true)
  page('duo',bar('联机大厅','home()',pill(ic('cloud',16)+' 在线 8.0'))+
   '<div class="scroll">'+renderOnlinePlaza(message)+manualHtml+'</div>',home,'night')
  return
 }
 page('duo',bar('联机大厅','home()',pill(ic('team',16)+' 共修 Lv.'+bLv))+
 '<div class="scroll"><section class="paper lounge">'+
 '<div class="banner"></div>'+
 (typeof renderOnlinePlaza==='function'?'<div class="tabs" style="margin-bottom:10px">'+btn('🌐 全网在线联机','netTab=0;multiplayer()','small')+btn('📡 局域网免流直连','netTab=1;multiplayer()','small active')+'</div>':'')+
 '<div class="seat row"><b>局域网面对面直连</b><label>免流量 · 同 Wi-Fi / 热点</label></div>'+
 (message?'<div class="notice">'+esc(message)+'</div>':'')+
 '<p>两台手机连同一 Wi-Fi 或手机热点。一人创建房间，另一人自动搜房并输入四位房间码，无需外网即可在房内<b>互喂灵宠、同步共修经验</b>。</p>'+
 btn(ic('flag',22)+'创建局域网房间','hostNet()','action shine')+btn(ic('team',21)+'加入附近房间','joinPage()','soft join')+
 '<div class="lanStats">'+[[s.total,'完成对局'],[s.won,'竞技胜场'],[s.raids,'合作共修']].map(([n,t])=>'<div><strong>'+n+'</strong>'+t+'</div>').join('')+'</div></section>'+
 manualHtml+'</div>',home,'night')
}
function prepareNet(host){
 detachNet()
 room={host,online:false,phase:host?'opening':'looking',round:0,rev:0,mode:5,diff:0,span:0,exam:defaultNetExamIdx(),map:0,ready:false,ip:'',code:'',peerPkt:null,fedPeer:false,syncedBond:false}
 if(host)syncRoomMeta()
}
function hostNet(){
 if(!native?.hostRoom)return notice('请在安卓安装包中打开联机')
 prepareNet(true)
 page('duo',bar('创建房间','multiplayer()','')+'<div class="scroll"><div class="paper">正在开启本地房间…</div></div>',()=>multiplayer(),'night')
 native.hostRoom()
}
function joinPage(){
 if(!native?.joinRoom)return notice('请在安卓安装包中打开联机')
 prepareNet(false)
 page('duo',bar('加入房间','multiplayer()','')+'<div class="scroll"><div class="paper">'+
 '<div class="row"><h3>附近的房间</h3>'+btn(ic('retry',17)+' 刷新','discover()','small')+'</div><div id="rooms"></div>'+
 '<form id="joinForm"><label>房主 IP 地址</label><input type="text" autocomplete="off" autocapitalize="off" id="ip" placeholder="例如 192.168.1.12" maxlength="15"><label>四位房间码</label><input id="code" type="text" inputmode="numeric" autocomplete="off" placeholder="看房主屏幕" maxlength="4"><button class="action">加入房间</button></form>'+
 '<p class="note">已启用多播与广播双通道搜房。若校园网隔离广播，可直接填入房主屏幕上的 IP 地址与四位房间码。</p></div></div>',()=>multiplayer(),'night')
 $('#joinForm').onsubmit=e=>{
  e.preventDefault();if(joining)return
  let ip=$('#ip').value.trim(),code=$('#code').value.trim()
  if(!validIP(ip))return notice('请填写有效的局域网 IPv4 地址')
  if(!netCode(code))return notice('请输入四位数字房间码')
  document.activeElement?.blur();joining=true;room.ip=ip;room.code=code;room.phase='joining'
  let b=$('#joinForm button');b.disabled=true;b.textContent='正在连接…'
  native.joinRoom(ip,code)
 }
 discover()
}
function discover(){
 if(joining)return
 rooms=[];$('#rooms').innerHTML='<p class="note">正在扫描同一 Wi-Fi 下的房间…</p>'
 native?.findRooms?.();clearTimeout(discoverJob)
 discoverJob=setTimeout(()=>{if($('#rooms')&&!rooms.length)$('#rooms').innerHTML='<p class="note">未自动扫到房间，可直接手填房主地址加入。</p>'},3650)
}
function selectHost(i){if(!joining&&rooms[i]){$('#ip').value=rooms[i].ip;$('#code').focus()}}
function netExit(){
 if(!room)return home()
 if(!room.online)return multiplayer()
 modal('<h2>离开双人房间？</h2><p>离开后双方会断开连接。进行中的比赛不会暂停。</p>'+btn('留在房间','closePop()')+btn('断开连接','multiplayer()','textbtn'))
}
function netPause(){
 if(!room)return false
 if(['flying','quiz','start','wait','loading'].includes(room.phase)){
  clearTimeout(pauseTimer)
  pauseTimer=setTimeout(()=>{
   if(room&&document.hidden&&['flying','quiz','start','wait','loading'].includes(room.phase)){
    multiplayer('切至后台超过 8 秒，联机对局已结束。')
   }
  },8000)
 }
 return true
}
function netResume(){clearTimeout(pauseTimer)}
const isQuizMode=m=>m===2||m===3
const isCoopMode=m=>m===1||m===4||m===5
function netSpan(r){return (r.span||0)+1}
function netLength(r){return netSpan(r)*(isQuizMode(r.mode)?6:8)}
function netShield(r){return r.mode===5?netSpan(r)*[6,8,10][r.diff]:r.mode===4?netSpan(r)*[10,12,14][r.diff]:netSpan(r)*[9,11,13][r.diff]}
function setSpan(k){if(room.host&&room.span!==k){room.span=k;netConfigure()}}
function modeIntro(r){
 return [
 '同场穿过 '+netLength(r)+' 道词门，答对得 100 分，连击另加分。金币 +5 分，失误扣 25 分。',
 '每人 '+netLength(r)+' 道词门。双方共穿对 '+netShield(r)+' 道即可击破首领共享护盾。',
 '共 '+netLength(r)+' 道综合考题。答对得 100 分，按剩余时间再加 0–30 分，赛后展示全卷解析。',
 '共 '+netLength(r)+' 道学术语法排雷题。迅速定位病句片段，兼顾准确率与抢答速度分！',
 '双人雷暴护航 '+netLength(r)+' 道门。每人 3 点生命，每达成 4 连击自动给队友远程充能一面护盾，共同穿对 '+netShield(r)+' 道门即护航成功！',
 '双人灵宠伴飞共修 '+netLength(r)+' 道门！穿错门免扣血，每 3 连击向队友发送「同心祝福 (+6金币 & 护盾)」，合力穿对 '+netShield(r)+' 道门即获 1.5 倍双人共修经验、云莓与星露！'
 ][r.mode]
}
function renderLanBondWidget(r){
 if(typeof ensureNurture!=='function')return ''
 let N=ensureNurture(),myF=petForm(),p=r.peerPkt,pF=PET_FORMS[clamp(p?.pSt??0,0,4)]
 return '<div class="lanBondBox"><div class="row"><small style="color:#ffe699;font-weight:bold">🐾 双人同心养成席 · 共修 Lv.'+bondLevel()+'</small>'+(r.online&&p?'<small style="color:#9effdc">已连通搭档</small>':'<small style="color:#b8deff">等待搭档入房</small>')+'</div>'+
  '<div class="lanBondPeers">'+
   '<div class="lanPeerPill"><img src="'+myF.img+'"><div><b>'+esc(N.name)+' (我)</b><small>Lv.'+rank()+' · '+myF.name+'</small></div></div>'+
   (r.online&&p?'<div class="lanPeerPill"><img src="'+pF.img+'"><div><b>'+esc(p.n||'搭档')+'</b><small>Lv.'+(p.lv||1)+' · '+pF.name+'</small></div></div>':
    '<div class="lanPeerPill"><img src="cat.webp" style="opacity:.45;border-radius:50%"><div><b>等待队友加入</b><small>连接后可互喂灵宠</small></div></div>')+
  '</div>'+
  (r.online?'<div class="row pair" style="margin-top:6px">'+
   btn(r.syncedBond?'✓ 已同步共修':'🤝 结伴并同步经验','lanSyncBond()','small '+(r.syncedBond?'':'active'),'style="flex:1;min-height:32px;font-size:12px"'+(r.syncedBond?' disabled':''))+
   btn(r.fedPeer?'✓ 已投喂灵宠':'🍓 投喂队友灵宠','lanFeedPeer()','small','style="flex:1;min-height:32px;font-size:12px"'+(r.fedPeer?' disabled':''))+
  '</div>':'')+'</div>'
}
function lanSyncBond(){
 let r=room;if(!r?.online||typeof makeBondPacket!=='function')return
 r.syncedBond=true
 sendNet('bondSync',{pkt:makeBondPacket(3)})
 if(r.peerPkt){
  let res=applyPartnerSync(r.peerPkt,'lan')
  if(res.ok)notice('🤝 已与【'+res.partner.name+'】缔结共修搭档！共修经验 +'+res.addedBond+'，云莓 +'+res.gift)
 }else notice('已向队友发送共修契约同步请求！')
 fx('win');netLobby()
}
function lanFeedPeer(){
 let r=room;if(!r?.online||r.fedPeer||typeof ensureNurture!=='function')return
 r.fedPeer=true
 sendNet('feedPeer',{from:ensureNurture().name.slice(0,12)})
 grantGrowth(12,1,true);fx('good');netLobby()
 notice('🍓 已向队友灵宠投喂爱心云莓！你也获得了 +12 经验与 +1 云莓')
}
function netLobby(){
 let r=room;if(!r)return
 r.phase='lobby';job=null;syncRoomMeta()
 let exNames=typeof NET_EXAM_NAMES!=='undefined'?NET_EXAM_NAMES:['全词库','四级词库','六级词库','雅思词库']
 let modeTabs=r.host?'<div class="modeGrid">'+netModes.map((m,i)=>(i===3&&!window.PROOFS?.length)?'':btn(m,'setNetMode('+i+')','small '+(r.mode===i?'active':''))).join('')+'</div>':''
 let options=r.host?'<div class="modes">'+modeTabs+(r.mode!==3?tabList(exNames,r.exam||0,'setNetExam'):'')+tabList(netRanks,r.diff,'setNetRank')+tabList((isQuizMode(r.mode)?['6 题','12 题','18 题']:['8 道门','16 道门','24 道门']),r.span,'setSpan')+'</div>':
 '<div class="target">'+netModes[r.mode]+(r.mode!==3?' · '+exNames[r.exam||0]:'')+' · '+netRanks[r.diff]+' · '+(isQuizMode(r.mode)?netLength(r)+' 题':netLength(r)+' 道门')+'</div>'
 let preview=isQuizMode(r.mode)?'':('<div class="matchMap" style="background-image:url('+mapArt[r.map]+'.webp)">'+
 (r.host?circ('back','netMap(-1)','上一空域'):'')+'<span>'+(r.mode===1?'<img src="'+realm(r.map)+'">':r.mode===5?'<img src="tree6.png">':'')+chapters[r.map]+'</span>'+(r.host?circ('next','netMap(1)','下一空域'):'')+'</div>')
 let hint=r.host?(r.online?(r.ready?'队友已准备':'等待对方准备'):'等待对方加入'):r.ready?'已准备，等待房主开始':'准备好后由房主开局'
 let action=r.host?btn(r.ready?'开始共修 / 比赛':hint,'netStart()','action',!r.ready?'disabled':''):btn(r.ready?'取消准备':'准备就绪','netReady()','action')
 page('duo',bar(r.host?'房主 · 橙队':'队员 · 蓝队','netExit()',pill(ic('team',18)+(r.online?'2 / 2':'1 / 2')))+
 '<div class="scroll"><section class="paper lounge">'+
 '<div class="banner mini"></div><div class="seat row"><div><small>'+(r.transport==='cloud'?'6 位跨网房码':'局域网房间码')+'</small><strong>'+esc(r.code)+'</strong></div><div><small>'+(r.transport==='cloud'?'联机通道':'房主地址')+'</small><b>'+(r.transport==='cloud'?'🌐 云端全网互通':esc(r.ip))+'</b></div></div>'+
 '<div class="onlineLine '+(r.online?'paired':'')+'">'+(!r.online?(r.transport==='cloud'?'将 6 位跨网房码发给异地微信/QQ好友即可加入':'请同伴在「加入房间」中选择或输入上方信息'):hint)+'</div>'+
 renderLanBondWidget(r)+options+preview+
 '<p class="note rules">'+modeIntro(r)+'</p>'+action+
 '<small class="muted">支持短暂切出自动保活 · 对局结束双方共同结算升级经验</small></section></div>',netExit,mapArt[r.map])
}
function netConfigure(){
 let r=room;r.ready=false;r.rev++;syncRoomMeta()
 sendNet('cfg',{mode:r.mode,map:r.map,diff:r.diff,span:r.span,exam:r.exam||0,rev:r.rev})
 if(r.phase==='lobby'||r.phase==='opening')netLobby()
}
function setNetMode(k){if(room.host&&room.mode!==k){room.mode=k;netConfigure()}}
function setNetRank(k){if(room.host&&room.diff!==k){room.diff=k;netConfigure()}}
function setNetExam(k){if(room.host&&(room.exam||0)!==k){room.exam=k;netConfigure()}}
function netMap(n){if(room.host){room.map=(room.map+n+mapArt.length)%mapArt.length;netConfigure()}}
function netReady(){
 let r=room;if(r.host||!r.online||!r.rev)return
 r.ready=!r.ready;sendNet('ready',{value:r.ready,rev:r.rev});netLobby()
}
function buildMatch(){
 let r=room,lev=r.diff+1,ek=(typeof NET_EXAM_KEYS!=='undefined'&&NET_EXAM_KEYS[r.exam||0])||'all'
 if(r.mode===3){
  let bank=(window.PROOFS||[]).filter(p=>p.level===lev)
  if(bank.length<netLength(r))bank=window.PROOFS||[]
  return shuffle(bank).slice(0,netLength(r)).map(proofToQuiz)
 }
 if(r.mode===2){
  let selected=[]
  for(let loop=0;loop<netSpan(r);loop++){
   for(let b of ['v','w','f','v','w','r']){
    if(b==='v'&&typeof pickExamVocabQuizzes==='function')selected.push(pickExamVocabQuizzes(ek,lev,1,selected)[0])
    else if(b==='f'&&typeof pickExamGates==='function')selected.push(pickExamGates(ek,lev,1,selected)[0])
    else selected.push(shuffleDue(banks[b],lev,1,selected)[0])
   }
  }
  return selected
 }
 if(typeof pickExamGates==='function'){
  let gates=pickExamGates(ek,lev,netLength(r))
  if(gates.length===netLength(r))return gates
 }
 let selected=[]
 for(let k=0;k<netLength(r);k++){
  let type=(k+r.map)%3
  selected.push(shuffleDue(LEX.filter(q=>(q.kind||0)===type),lev,1,selected)[0])
 }
 return selected
}
function netStart(){
 let r=room;if(!r?.host||!r.ready||!r.online||r.phase!=='lobby')return
 r.round++;r.phase='loading';r.ready=false;r.seed=Math.floor(Math.random()*2147483647);r.cards=buildMatch()
 sendNet('start',{ids:r.cards.map(q=>q.id),rev:r.rev,seed:r.seed})
 netLoading()
}
function netLoading(){
 page('duo',bar('同步航线','netExit()','')+'<div class="scroll"><div class="paper target">正在同步两台设备…</div></div>',netExit,'night')
 netLater(()=>multiplayer('未收到开局确认，请重新联机。'),10000)
}
function netGo(){
 clearTimeout(netTask)
 let r=room
 Object.assign(r,{phase:'start',peerScore:0,peerGood:0,lane:1,sx:null,selfScore:0,selfGood:0,peerDone:false,done:false,ready:false,idx:0,logs:[],reply:null,mine:null})
 let dueTime=performance.now()+2450
 page('startLan',sparkle()+'<div class="startBanner"><small>'+netModes[r.mode]+'　·　'+netRanks[r.diff]+'</small><h1>3</h1><b>'+(isQuizMode(r.mode)?(r.mode===3?'揪出病句片段':'选出正确答案'):r.host?'你驾驶红色邮机':'你驾驶蓝色邮机')+'</b><p>'+(isQuizMode(r.mode)?'双方都选完后公布解析':r.mode===5?'灵宠伴飞共修！每 3 连击向队友发送同心祝福与金币！':r.mode===4?'每 4 连击可为队友远程充能护盾！':'看顶部提示，选近义词、反义词或补全搭配')+'</p></div>',netExit,mapArt[r.map])
 timer=setInterval(()=>{
  let remaining=dueTime-performance.now()
  if(remaining<=0){clearInterval(timer);if(isQuizMode(r.mode)){r.phase='quiz';duelQuestion()}else startPairFlight();return}
  $('.startBanner h1').textContent=Math.ceil(remaining/820)
 },50)
}
function startPairFlight(){
 let r=room;r.phase='flying'
 job={net:true,n:8,chapter:r.map,leg:0,score:0,good:0,gold:0,chain:0,maxCombo:0,shield:r.mode===4||r.mode===5,mag:r.mode===5,hp:r.mode===5?4:3,gates:r.cards.length,flightWords:r.cards,answered:[],hits:0,boss:r.mode===1,gateNeed:netShield(r)}
 fly()
}
function netMove(lane){sendNet('move',{lane})}
function netSync(){
 let r=room;r.selfScore=job.score;r.selfGood=job.good
 sendNet('sync',{score:job.score,good:job.good});netHUD(job)
}
function netHUD(j){
 if(!room||!$('#health'))return
 $('#health').innerHTML=((room.mode===4||room.mode===5)?(room.mode===4?ic('heart',16)+j.hp:'🐾')+(j.shield?' '+ic('shield',16):'')+' · ':'')+'我 '+j.score
 $('#loot').textContent=(isCoopMode(room.mode)?'队友 ':'对手 ')+room.peerScore
 $('#points').textContent='×'+j.chain
}
function netHint(j,f,prompt){
 let r=room,flag=prompt?'':f.t<1.4?netModes[r.mode]+' · '+chapters[r.map]:f.t>f.end-1.5?'即将到达终点':'避开雷云　收集金币'
 if(f.netFlag!==flag){$('#flag').textContent=flag;f.netFlag=flag}
 let left=Math.max(0,j.gateNeed-j.good-r.peerGood)
 let tip=r.mode===1?(left?'合力破盾　剩余 '+left+' 层':'已击破护盾！飞向终点'):r.mode===5?(left?'同心共修还需 '+left+' 道 · 3连击祝福队友':'同心神树充能完成！继续冲刺赚云莓'):r.mode===4?(left?'护航目标还需 '+left+' 道 · 4连击援护队友':'护航目标达成！继续冲刺'):'我穿对 '+j.good+' 道　·　对手 '+r.peerGood+' 道'
 if(f.netTip!==tip){$('#tip').textContent=tip;f.netTip=tip}
}
function netPeer(c,f,dt){
 let r=room;if(r.peerDone)return
 let w=f.w,h=f.h,s=w*.138,y=h*.612
 r.sx=mix(r.sx??w/2,(r.lane+.5)*w/3,1-Math.exp(-dt*16))
 c.save();c.globalAlpha=.79
 if(r.host)c.filter='hue-rotate(202deg)'
 c.drawImage(jet,r.sx-s*.5,y-s*.5,s,s)
 c.restore()
 if(r.mode===5&&typeof petSprites!=='undefined'){
  let pImg=petSprites[clamp(r.peerPkt?.pSt??1,0,4)]
  if(pImg?.naturalWidth)c.drawImage(pImg,r.sx+s*.35,y-s*.55+Math.sin(f.t*4)*5,s*.58,s*.58)
 }
}
function netFinishFlight(){
 let r=room;r.done=true;r.logs=job.answered;r.phase='wait'
 r.selfGood=job.good;r.selfScore=job.score
 sendNet('finish',{good:job.good,score:job.score})
 if(r.peerDone)return netResult()
 page('duo',bar('已抵达','netExit()','')+'<div class="scroll"><div class="paper"><h2>等待同伴抵达</h2><p>本次得分 '+r.selfScore+'</p></div></div>',netExit,mapArt[r.map])
 netLater(()=>multiplayer('同伴未抵达，请重新联机。'),16000)
}

function duelQuestion(){
 let r=room,q=r.cards[r.idx],isProof=r.mode===3
 r.revealed=false;r.mine=null;r.reply=null;r.myTime=r.theirTime=0
 r.seconds=isProof?24:({v:20,w:27,r:80,f:12})[q.id[0]]||25
 r.begin=performance.now()
 let keys=q.opts.map((v,k)=>k)
 if(!isProof&&q.opts[0]!=='True')keys=matchShuffle(r.seed+r.idx)(keys)
 let tagLabel=isProof?'语法排雷':(labels[q.id[0]]||'综合')
 page('duel',bar('第 '+(r.idx+1)+' / '+r.cards.length+' 题','netExit()',pill(ic('clock',16)+'<span id="seconds">'+r.seconds+'</span>'))+
 '<div class="duelTop'+(r.host?'':' blueSeat')+'"><b>我方　'+r.selfScore+'</b><b id="rival">对手　'+r.peerScore+'</b></div>'+
 '<div class="scroll" id="qscroll"><section class="paper question"><label>'+tagLabel+' · '+esc(q.tag)+'</label><p class="excerpt">'+esc(q.text)+'</p>'+
 '<div class="ask">'+esc(q.q)+'</div><div class="answers">'+keys.map((k,i)=>btn('<b>'+(isProof?k+1:String.fromCharCode(65+i))+'</b><span>'+esc(q.opts[k])+'</span>','duelPick('+k+')','opt','data-k="'+k+'"')).join('')+'</div><div id="why"></div></section></div>'+
 '<div class="duelTip">选定即锁定，双方答完后公布答案</div>',netExit,'night')
 timer=setInterval(()=>{
  let remain=r.seconds-(performance.now()-r.begin)/1000
  $('#seconds').textContent=Math.max(0,Math.ceil(remain))+' 秒'
  if(remain<=0&&r.mine===null)duelPick(-1)
  if(remain<-.8&&r.host&&!r.revealed){r.reply=-1;duelJudge()}
  if(remain< -12&&!r.host&&!r.revealed)multiplayer('等待房主结算超时，请重连。')
 },120)
}
function duelPick(k){
 let r=room;if(!r||r.phase!=='quiz'||r.revealed||r.mine!==null)return
 r.mine=k;r.myTime=performance.now()-r.begin
 $$('.opt').forEach(el=>{el.disabled=true;el.classList.toggle('picked',Number(el.dataset.k)===k)})
 $('.duelTip').textContent=k===-1?'时间到，等待结算':'已锁定，等待对方作答'
 if(r.host){sendNet('locked',{idx:r.idx});duelJudge()}
 else sendNet('pick',{idx:r.idx,key:k})
}
function duelJudge(){
 let r=room
 if(!r.host||r.revealed||r.mine===null||r.reply===null)return
 let q=r.cards[r.idx],points=(k,t)=>k===q.a?100+Math.round(30*clamp(1-t/(r.seconds*1000),0,1)):0
 let a=points(r.mine,r.myTime),b=points(r.reply,r.theirTime)
 sendNet('reveal',{idx:r.idx,host:r.mine,guest:r.reply,a,b})
 duelReveal(r.mine,r.reply,a,b)
}
function duelReveal(me,other,a,b){
 let r=room;if(r.revealed)return
 clearInterval(timer);r.revealed=true
 let q=r.cards[r.idx],ok=me===q.a
 r.selfScore+=a;r.peerScore+=b;r.selfGood+=+ok;r.peerGood+=+(other===q.a)
 r.logs.push({q,ok,choice:q.opts[me]||'超时'})
 if(byId[q.id])grade(q,ok)
 $$('.opt').forEach(el=>{let k=Number(el.dataset.k);el.disabled=true;el.classList.remove('picked');el.classList.add(k===q.a?'right':me===k?'wrong':'other')})
 $('.duelTop').innerHTML='<b>我方　'+r.selfScore+' (+'+a+')</b><b>对手　'+r.peerScore+' (+'+b+')</b>'
 $('#why').innerHTML='<div class="result '+(ok?'correct':'incorrect')+'"><b>'+(ok?'答对了':me===-1?'超时':'回答有误')+'　'+esc(q.opts[q.a])+'</b><p>'+esc(q.why)+'</p></div>'
 $('#qscroll').scrollTo({top:$('#qscroll').scrollHeight,behavior:'smooth'})
 $('.duelTip').textContent=r.idx===r.cards.length-1?'即将结算 · 赛后可查看全部解析':'即将进入下一题 · 赛后可复盘'
 fx(ok?'good':'bad')
 let until=performance.now()+4900
 timer=setInterval(()=>{$('#seconds').textContent=Math.max(0,Math.ceil((until-performance.now())/1000))+' 秒'},150)
 if(r.host)netLater(()=>{sendNet('advance',{idx:r.idx});duelNext()},4900)
 else netLater(()=>multiplayer('等待下一题超时，请重新加入。'),18000)
}
function duelNext(){
 clearTimeout(netTask);let r=room;r.idx++
 if(r.idx>=r.cards.length)netResult();else duelQuestion()
}

function netResult(){
 clearTimeout(netTask)
 let r=room;if(r.phase==='result')return
 r.phase='result';r.ready=false;r.fedPeer=false
 let joint=isCoopMode(r.mode),draw=r.peerScore===r.selfScore,hit=r.selfGood+r.peerGood
 let won=joint?hit>=netShield(r):r.selfScore>r.peerScore
 let title=r.mode===1?(won?'首领已击破':'护盾未击破'):r.mode===5?(won?'双人灵宠共修大圆满！':'共修特训完成'):r.mode===4?(won?'双人护航成功！':'护航未达标'):draw?'平分秋色':won?'你赢了！':'惜败，再来一局'
 let record=P.multi||(P.multi={total:0,won:0,raids:0})
 record.total++;if(won)record[joint?'raids':'won']++
 let cMul=typeof nurtureCoinMul==='function'?nurtureCoinMul():1
 let pay=Math.round((r.selfGood*4+(won?28:10)+(r.mode===5?12:0))*cMul);P.money+=pay
 // Co-op & Personal Leveling Rewards!
 let oldRank=rank(),oldBond=typeof bondLevel==='function'?bondLevel():1,oldPetLv=typeof petLevel==='function'?petLevel():1
 let berriesGain=r.mode===5?(won?3:2):(won?2:1),dewGain=r.mode===5&&won?1:0
 let myXpGain=0,bondGain=0
 if(typeof ensureNurture==='function'){
  let N=ensureNurture()
  if(dewGain)N.dew+=dewGain
  myXpGain=grantGrowth(r.selfGood*8+(won?35:18)+(r.mode===5?18:0),berriesGain,true)
  bondGain=Math.round((hit*12+(won?48:22))*(r.mode===5?1.5:1)*cabinBondMul())
  N.bondXp+=bondGain
  if(r.peerPkt){
   N.buddyMode=false
   N.partner={uid:r.peerPkt.uid,name:String(r.peerPkt.n||'联机搭档').slice(0,14),lv:clamp(r.peerPkt.lv||1,1,999),xp:r.peerPkt.xp||0,petLv:clamp(r.peerPkt.pLv||1,1,30),petStage:clamp(r.peerPkt.pSt||0,0,4),skin:0,lastSyncXp:r.peerPkt.xp||0,syncedAt:Date.now()}
  }
  save()
  if(room?.online)sendNet('hello',{pkt:makeBondPacket(2)})
  if(r.transport==='cloud'&&typeof cloudReportMatch==='function')cloudReportMatch(won)
 }else save()
 fx(won?'win':'tap')
 let lvUpMsg=[]
 if(rank()>oldRank)lvUpMsg.push('🎉 个人升至 Lv.'+rank())
 if(typeof petLevel==='function'&&petLevel()>oldPetLv)lvUpMsg.push('🐾 灵宠升至 Lv.'+petLevel())
 if(typeof bondLevel==='function'&&bondLevel()>oldBond)lvUpMsg.push('🤝 双人共修升至 Lv.'+bondLevel())
 page('duo',sparkle()+'<div class="scroll"><section class="paper lounge versus">'+
 '<div class="banner mini"></div>'+cap(netModes[r.mode])+'<h2>'+title+'</h2>'+
 '<div class="scoreboard'+(r.host?'':' blueSeat')+'"><div>我方<b>'+r.selfScore+'</b>答对 '+r.selfGood+' 题</div><strong>'+(joint?'+':'VS')+'</strong><div>'+(joint?'队友':'对手')+'<b>'+r.peerScore+'</b>答对 '+r.peerGood+' 题</div></div>'+
 (joint?'<div class="target">共同穿对 '+hit+' 道门 · 目标 '+netShield(r)+'</div>':'')+
 '<div class="lanBondBox" style="margin:10px 0"><b style="color:#ffe58f;font-size:14px">🌱 双人同心升级结算</b>'+
 (lvUpMsg.length?'<div style="color:#8effd8;font-weight:bold;font-size:13px;margin:4px 0">'+lvUpMsg.join(' · ')+'！</div>':'')+
 '<div style="font-size:12.5px;color:#dff7ff;margin-top:4px;line-height:1.6">📖 个人经验 +'+myXpGain+'（Lv.'+rank()+'）　·　🤝 双人共修 +'+bondGain+'（共修 Lv.'+(typeof bondLevel==='function'?bondLevel():1)+'）<br>🪙 金币 +'+pay+'　·　🍓 云莓 +'+berriesGain+(dewGain?'　·　✨ 星露 +1':'')+'</div></div>'+
 btn('回房继续共修','netLobby()','action shine')+btn('前往云岛养成屋','multiplayer();havenHub(1)','soft')+btn('离开房间','multiplayer()','textbtn')+
 '<div class="reviewNet">'+cap('本局复盘')+r.logs.map(log=>'<div class="netNote '+(log.ok?'ok':'miss')+'">'+noteFor(log.q,log.choice)+'</div>').join('')+'</div></section></div>',netExit,mapArt[r.map])
}
function receiveNet(d){
 let r=room;if(!r||!r.online||!d||typeof d!=='object')return
 let key=d.action
 if(key==='hello'&&d.pkt&&typeof d.pkt==='object'){
  r.peerPkt=d.pkt
  if(r.phase==='lobby')netLobby()
  return
 }
 if(key==='bondSync'&&d.pkt&&typeof applyPartnerSync==='function'){
  r.peerPkt=d.pkt;r.syncedBond=true
  let res=applyPartnerSync(d.pkt,'lan')
  if(r.phase==='lobby')netLobby()
  if(res.ok){fx('win');notice('🤝 队友【'+res.partner.name+'】与你同步了共修契约！共修经验 +'+res.addedBond)}
  return
 }
 if(key==='feedPeer'&&typeof ensureNurture==='function'){
  let N=ensureNurture(),sender=String(d.from||'队友').slice(0,12)
  N.berries+=1;N.petXp+=30;grantGrowth(20,0,true);fx('win')
  if(r.phase==='lobby')netLobby()
  notice('🍓 收到【'+sender+'】投喂的爱心云莓！灵宠成长 +30，经验 +20！')
  return
 }
 if(key==='cfg'&&!r.host&&['lobby','result'].includes(r.phase)){
  if(!validInt(d.span,0,2)||!validInt(d.mode,0,netModes.length-1)||!validInt(d.diff,0,2)||!validInt(d.map,0,mapArt.length-1)||!validInt(d.rev,1,100000))return
  let ex=validInt(d.exam,0,3)?d.exam:0
  Object.assign(r,{mode:d.mode,diff:d.diff,span:d.span,exam:ex,map:d.map,rev:d.rev,ready:false})
  if(r.phase==='lobby')netLobby();return
 }
 if(key==='ready'&&r.host&&['lobby','result'].includes(r.phase)&&d.rev===r.rev&&d.round===r.round&&typeof d.value==='boolean'){
  r.ready=d.value;if(r.phase==='lobby')netLobby();return
 }
 if(key==='start'&&!r.host&&r.phase==='lobby'&&d.rev===r.rev&&d.round===r.round+1){
  let validPrefix=r.mode===3?'p':r.mode===2?'rwfv':'f'
  if(!validInt(d.seed,0,2147483647)||!Array.isArray(d.ids)||d.ids.length!==netLength(r)||d.ids.some(id=>typeof id!=='string'||!netCardById(id)||!validPrefix.includes(id[0])))return multiplayer('题库版本不同，请两端都升级至 8.0 全词库版。')
  r.phase='loading';r.seed=d.seed;r.cards=d.ids.map(netCardById);r.round=d.round;netLoading();sendNet('ack');return
 }
 if(d.round!==r.round)return
 if(r.phase==='loading'){
  if(key==='ack'&&r.host){sendNet('go');netGo()}
  if(key==='go'&&!r.host)netGo()
  return
 }
 if(['flying','wait'].includes(r.phase)&&!r.peerDone){
  if(key==='move'&&validInt(d.lane,0,2))r.lane=d.lane
  if(key==='pulse'&&(r.mode===4||r.mode===5)&&job&&r.phase==='flying'){
   job.shield=true;if(r.mode===5)job.gold+=6;netHUD(job);fx('good');notice(r.mode===5?'💖 收到队友灵宠的同心祝福：护盾 & 金币 +6！':'收到队友远程支援护盾！')
  }
  if((key==='sync'||key==='finish')&&validInt(d.score,0,8000)&&validInt(d.good,0,netLength(r))){
   r.peerScore=d.score;r.peerGood=d.good;netHUD(job)
   if(key==='finish'){r.peerDone=true;if(r.done)netResult()}
  }
  return
 }
 if(r.phase!=='quiz'||d.idx!==r.idx)return
 let allowed=x=>validInt(x,-1,r.cards[r.idx].opts.length-1)
 if(r.host&&!r.revealed&&key==='pick'&&r.reply===null&&allowed(d.key)){
  r.reply=d.key;r.theirTime=performance.now()-r.begin;$('#rival').textContent='对手已锁定';duelJudge()
 }else if(!r.host){
  if(key==='locked'&&!r.revealed)$('#rival').textContent='对手已锁定'
  if(key==='reveal'&&allowed(d.host)&&allowed(d.guest)&&validInt(d.a,0,130)&&validInt(d.b,0,130))duelReveal(d.guest,d.host,d.b,d.a)
  if(key==='advance'&&r.revealed)duelNext()
 }
}

window.roomEvent=e=>{
 let r=room
 if(!r||!e||typeof e!=='object')return
 if(e.type==='found'&&r.phase==='looking'&&validIP(e.ip)&&!rooms.some(x=>x.ip===e.ip)&&rooms.length<8){
  rooms.push({ip:e.ip,info:typeof e.info==='string'?e.info:''})
  $('#rooms').innerHTML=rooms.map((s,i)=>btn('<span>'+ic('team',18)+' <b>'+esc(s.ip)+'</b>'+(s.info?' <small>· '+esc(s.info)+'</small>':'')+'</span>'+ic('next',16),'selectHost('+i+')','soft')).join('')
  if(rooms.length===1&&!$('#ip').value)$('#ip').value=e.ip
 }else if(e.type==='host'&&r.host&&netCode(e.code)){
  r.ip=String(e.ip);r.code=e.code;netLobby()
 }else if(e.type==='connected'&&!r.online){
  r.online=true;joining=false;r.phase='lobby'
  if(typeof makeBondPacket==='function')sendNet('hello',{pkt:makeBondPacket(2)})
  if(r.host)netConfigure();else netLobby()
  fx('good')
 }else if(e.type==='data'){
  let d;try{d=JSON.parse(e.data)}catch{return}receiveNet(d)
 }else if(e.type==='error'||e.type==='closed'){
  let message=e.reason||'连接已结束，可重新开房'
  if(r.phase==='joining'&&$('#joinForm')){joining=false;r.phase='looking';$('#joinForm button').disabled=false;$('#joinForm button').textContent='重新连接';notice(message)}
  else if(r.phase==='result'){
   detachNet();let b=$('.versus .action');if(b){b.textContent='同伴已离开 · 返回空港';b.onclick=()=>multiplayer()}
  }else multiplayer(message)
 }
}
