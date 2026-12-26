'use strict';
// Cloud Courier 7.0: App Store Compliance (Privacy Policy, CADPA 12+, Health Notice, Account Deletion),
// WeChat / QQ / Cloud Pass Login & Cloud Save Sync, and Cross-Network Online WebSocket Matchmaking!

let netTab = 0 // 0: 🌐 全网在线联机, 1: 📡 局域网免流直连
let cloudHttpSeq = 1, cloudHttpCallbacks = {}
let cloudWs = null, cloudConnected = false, wsOpening = false, wsOpenQueue = [], cloudOnlineCount = 0, cloudStatusInfo = null
let matchTimer = 0, matchWaitSec = 0, playStartTs = Date.now(), restReminded = false

const PUBLIC_CLOUD_URL = 'https://cloud-courier-server.onrender.com'
function defaultCloudUrl(){
 return PUBLIC_CLOUD_URL
}

function ensureStore(){
 if(!P.store || typeof P.store !== 'object') P.store = {}
 let s = P.store
 if(typeof s.consent !== 'boolean') s.consent = false
 if(typeof s.authShown !== 'boolean') s.authShown = false
 if(typeof s.serverUrl !== 'string' || !s.serverUrl || s.serverUrl === 'http://10.0.2.2:41680') s.serverUrl = defaultCloudUrl()
 if(typeof s.token !== 'string') s.token = ''
 if(typeof s.uid !== 'string') s.uid = ''
 if(typeof s.provider !== 'string') s.provider = 'guest'
 if(typeof s.nickname !== 'string') s.nickname = ''
 if(typeof s.rankRp !== 'number') s.rankRp = 1000
 if(typeof s.wins !== 'number') s.wins = 0
 if(typeof s.matches !== 'number') s.matches = 0
 if(typeof s.sbxKey !== 'string' || !s.sbxKey) s.sbxKey = 'D' + Math.random().toString(36).slice(2, 10).toUpperCase()
 if(typeof s.healthTip !== 'boolean') s.healthTip = true
 if(typeof s.lastSyncAt !== 'number') s.lastSyncAt = 0
 return s
}

function rankTierName(rp = ensureStore().rankRp){
 if(rp >= 2000) return '苍穹传奇'
 if(rp >= 1700) return '星耀宗师'
 if(rp >= 1450) return '铂金王牌'
 if(rp >= 1250) return '黄金领航'
 if(rp >= 1100) return '白银飞翼'
 return '青铜信使'
}
function providerLabel(p){
 return {wechat:'微信登录', qq:'QQ登录', pass:'云海通行证', guest:'游客模式', official:'皇家教官'}[p] || '游客模式'
}

// Gentle 60-minute healthy play reminder (CADPA compliance)
setInterval(() => {
 let s = ensureStore()
 if(!restReminded && s.healthTip && (Date.now() - playStartTs) >= 3600000){
  restReminded = true
  notice('🌿 健康游戏提醒：您已连续学习游玩满 60 分钟，建议远眺休息片刻哦！')
 }
}, 60000)

// ============================================================================
// 1. Native / Browser Unified Cloud HTTP & WebSocket Transport
// ============================================================================
window.cloudHttpDone = (reqId, status, rawJson) => {
 let cb = cloudHttpCallbacks[reqId]
 if(!cb) return
 delete cloudHttpCallbacks[reqId]
 let data = null
 try { data = JSON.parse(rawJson) } catch(e) { data = {ok:false, error:'响应解析失败'} }
 cb(status, data)
}

function cloudApi(method, path, body = null){
 let s = ensureStore()
 if(!s.consent) return Promise.resolve({ok:false, error:'请先同意隐私保护政策'})
 let url = s.serverUrl.replace(/\/+$/, '') + path
 let bodyStr = body ? JSON.stringify(body) : null
 if(window.Native?.cloudHttp){
  return new Promise(resolve => {
   let id = ++cloudHttpSeq
   cloudHttpCallbacks[id] = (_st, data) => resolve(data || {ok:false})
   window.Native.cloudHttp(id, method, url, s.token || '', bodyStr || '')
  })
 }
 // Browser / Playwright fallback
 return fetch(url, {
  method,
  headers: {
   'Accept': 'application/json',
   ...(bodyStr ? {'Content-Type': 'application/json'} : {}),
   ...(s.token ? {'Authorization': 'Bearer ' + s.token} : {})
  },
  body: bodyStr
 }).then(r => r.json()).catch(() => ({ok:false, offline:true, error:'暂未连接在线云服，请检查云服网关地址'}))
}

function cloudWsUrl(){
 let s = ensureStore()
 let base = s.serverUrl.replace(/\/+$/, '').replace(/^http:/i, 'ws:').replace(/^https:/i, 'wss:')
 return base + '/ws?token=' + encodeURIComponent(s.token || '')
}

function ensureCloudWs(onOpen){
 let s = ensureStore()
 if(!s.consent || !s.token) return
 if(cloudConnected){ if(onOpen) onOpen(); return }
 if(onOpen) wsOpenQueue.push(onOpen)
 if(wsOpening) return
 wsOpening = true
 let url = cloudWsUrl()
 if(window.Native?.cloudWsOpen){
  window.Native.cloudWsOpen(url)
  return
 }
 try {
  let ws = new WebSocket(url)
  cloudWs = ws
  ws.onopen = () => { if(cloudWs === ws) handleWsEnvelope({type:'open'}) }
  ws.onmessage = e => { if(cloudWs === ws) handleWsEnvelope({type:'message', data:e.data}) }
  ws.onclose = () => { if(cloudWs === ws) handleWsEnvelope({type:'close', reason:'在线连接已关闭'}) }
  ws.onerror = () => { if(cloudWs === ws) handleWsEnvelope({type:'error', reason:'无法连接在线联机服务器'}) }
 } catch(e) {
  wsOpening = false; wsOpenQueue = []
  notice('在线联机连接失败，请检查云服状态')
 }
}

function cloudSendOp(obj){
 let raw = JSON.stringify(obj)
 if(window.Native?.cloudWsSend){ window.Native.cloudWsSend(raw); return }
 if(cloudWs && cloudWs.readyState === 1) cloudWs.send(raw)
}

function cloudCloseWs(){
 cloudConnected = false; wsOpening = false; wsOpenQueue = []
 clearInterval(matchTimer)
 if(window.Native?.cloudWsClose) window.Native.cloudWsClose()
 let old = cloudWs; cloudWs = null
 if(old){ try{ old.close() }catch(e){} }
}

window.cloudWsEvent = ev => handleWsEnvelope(ev)

function handleWsEnvelope(ev){
 if(!ev || typeof ev !== 'object') return
 if(ev.type === 'open'){
  cloudConnected = true; wsOpening = false
  let q = wsOpenQueue.slice(); wsOpenQueue = []
  q.forEach(fn => { try{ fn() }catch(e){} })
  return
 }
 if(ev.type === 'close' || ev.type === 'error'){
  cloudConnected = false; wsOpening = false; wsOpenQueue = []
  clearInterval(matchTimer)
  if(room?.transport === 'cloud' && room.phase !== 'result'){
   window.roomEvent?.({type:'closed', reason: ev.reason || '在线房间已断开'})
  }
  return
 }
 if(ev.type === 'message'){
  let msg; try { msg = JSON.parse(ev.data) } catch(e) { return }
  handleCloudRealtime(msg)
 }
}

function handleCloudRealtime(msg){
 if(!msg || typeof msg !== 'object') return
 if(msg.type === 'welcome' || msg.type === 'pong'){
  cloudOnlineCount = msg.onlineCount ?? msg.online ?? cloudOnlineCount
  if($('#onlineCountLbl')) $('#onlineCountLbl').textContent = '在线 ' + Math.max(1, cloudOnlineCount) + ' 人'
  return
 }
 if(msg.type === 'queued'){
  cloudOnlineCount = msg.onlineCount || cloudOnlineCount
  return
 }
 if(msg.type === 'matched'){
  clearInterval(matchTimer); closePop()
  let isHost = msg.role === 'host'
  prepareOnlineRoom(isHost, msg.mode ?? 5)
  room.code = msg.code || 'ONLINE'
  room.ip = '云端匹配房'
  window.roomEvent?.({type:'connected'})
  notice('⚡ 全网匹配成功！已进入跨网房间 #' + room.code)
  return
 }
 if(msg.type === 'host'){
  if(room?.transport === 'cloud' && room.host){
   window.roomEvent?.({type:'host', ip:'云端跨网房', code:String(msg.code)})
  }
  return
 }
 if(msg.type === 'connected'){
  if(room?.transport === 'cloud'){
   room.code = msg.code || room.code
   room.ip = '云端跨网房'
   window.roomEvent?.({type:'connected'})
  }
  return
 }
 if(msg.type === 'data'){
  if(room?.transport === 'cloud') window.roomEvent?.({type:'data', data:msg.data})
  return
 }
 if(msg.type === 'closed' || msg.type === 'error'){
  clearInterval(matchTimer)
  if(room?.transport === 'cloud') window.roomEvent?.({type:msg.type, reason:msg.reason})
  else notice(msg.reason || '操作未成功')
  return
 }
 if(msg.type === 'rp_updated'){
  let s = ensureStore()
  s.rankRp = msg.rankRp; s.wins = msg.wins; s.matches = msg.matches; save()
  notice('🏆 天梯积分 +' + msg.delta + '！当前 ' + s.rankRp + ' RP（' + rankTierName(s.rankRp) + '）')
  return
 }
 if(msg.type === 'friend_bound'){
  let N = ensureNurture()
  N.bondXp = Math.max(N.bondXp, msg.bondXp || 0)
  N.buddyMode = false
  N.partner = {uid:msg.fromUid, name:msg.fromName, lv:rank(), xp:P.xp, petLv:petLevel(), petStage:petForm().stage, skin:0, lastSyncXp:P.xp, syncedAt:Date.now()}
  save(); fx('win')
  notice('🤝 在线好友【'+msg.fromName+'】已与你绑定云共修契约！')
  return
 }
 if(msg.type === 'online_gift'){
  let N = ensureNurture()
  N.berries += (msg.berries || 2); N.petXp += 25; N.bondXp += (msg.xp || 25); P.xp += 15; N.mySyncedXp = P.xp
  save(); fx('win')
  notice('🍓 收到在线好友【'+msg.fromName+'】云端投喂：云莓 +'+(msg.berries||2)+'，共修经验 +'+(msg.xp||25)+'！')
 }
  if(msg.type === 'clash_attacked'){
   fx('bad')
   notice('⚔️ 城防警报！【'+msg.attackerName+'】攻打了你的 3D 云城（摧毁 '+msg.pct+'%），可前往战报复仇！')
  }
}

function cloudRelaySend(rawJson){
 cloudSendOp({op:'relay', data:rawJson})
}
function cloudLeaveRoom(){
 cloudSendOp({op:'room_leave'})
}
function cloudReportMatch(won){
 if(ensureStore().token && cloudConnected) cloudSendOp({op:'match_report', won:!!won})
 cloudSyncSave('sync', true)
}

// ============================================================================
// 2. First-Launch App Store Privacy Gate, CADPA 12+ & WeChat / QQ Login Center
// ============================================================================
function initStoreBoot(){
 let s = ensureStore()
 if(s.consent){
  window.Native?.setConsent?.(true)
  if(!s.authShown){ s.authShown = true; save(); setTimeout(() => loginModal(true), 120) }
  else if(s.token) refreshCloudStatus(true)
 } else {
  window.Native?.setConsent?.(false)
  setTimeout(showPrivacyGate, 80)
 }
}

function showPrivacyGate(){
 modal('<h2>欢迎来到《云海信使》</h2>' +
  '<p style="font-size:13.5px;text-align:left;color:#35526b;margin:8px 0">在您开始备战四六级、雅思与云海冒险前，请阅读并了解我们的用户权益与隐私保护说明：</p>' +
  '<div class="legalScroll">' +
   '<h4>1. 数据最小化与本地优先原则</h4>' +
   '您的学习进度、错题记录与养成存档默认保存在您的手机本地存储中。未获您的明确同意前，本应用<b>绝不开启任何网络连接、不读取设备信息、不调用麦克风权限</b>。' +
   '<h4>2. 微信 / QQ 登录与在线联机服务</h4>' +
   '当您主动选择使用微信登录、QQ 登录、云海通行证、云存档同步或跨网在线联机时，我们会通过加密网络传输您的公开昵称、云海 ID、段位积分与存档进度，用于跨设备找回存档与好友共修匹配。' +
   '<h4>3. 麦克风口语练习权限</h4>' +
   '仅在您进入「口语录音室」主动点击录音时才会向系统申请麦克风权限（<code>RECORD_AUDIO</code>）。口语录音仅暂存于本机应用缓存供您自评回放，<b>绝不上传至任何服务器</b>。' +
   '<h4>4. 账号注销与未成年人保护</h4>' +
   '您可随时在「账号中心」一键导出存档、退出登录或<b>永久注销账号并清除全部云端数据</b>。本产品适用年龄为 12 周岁及以上（CADPA 12+）。' +
  '</div>' +
  '<p style="font-size:12px;color:#516d84;margin:6px 0">点击「同意并继续」即代表您已阅读并同意 <span class="linkTxt" onclick="legalDocModal(\'user\')">《用户服务协议》</span> 与 <span class="linkTxt" onclick="legalDocModal(\'privacy\')">《隐私保护政策》</span>。</p>' +
  btn('同意并继续', 'acceptPrivacyGate()', 'action shine', 'style="margin-top:8px"') +
  '<div class="row pair">' +
   btn('仅离线单机模式', 'basicOfflineGate()', 'soft', 'style="font-size:13px"') +
   btn('不同意并退出', 'native?.quit();closePop()', 'textbtn', 'style="font-size:13px"') +
  '</div>', showPrivacyGate)
}

function acceptPrivacyGate(){
 let s = ensureStore()
 s.consent = true; s.authShown = true; save()
 window.Native?.setConsent?.(true)
 fx('good'); closePop()
 home()
 setTimeout(() => loginModal(true), 140)
}
function basicOfflineGate(){
 let s = ensureStore()
 s.consent = false; s.authShown = true; save()
 window.Native?.setConsent?.(false)
 closePop(); home()
 notice('已进入纯离线基本功能模式（如需在线联机可在账号中心开启授权）')
}

function legalDocModal(kind, backFn = 'showPrivacyGate()'){
 let s = ensureStore(), backCall = s.consent ? 'accountCenter()' : backFn
 let isPriv = kind === 'privacy'
 modal('<div class="row"><h2>'+(isPriv?'隐私保护政策':'用户服务协议')+'</h2>'+circ('close', backCall, '返回')+'</div>' +
  '<div class="legalScroll" style="max-height:60vh">' +
  (isPriv ?
   '<h4>一、我们如何收集与使用个人信息</h4><p>1. <b>账号登录</b>：支持微信开放平台 OAuth2、QQ 互联 OAuth2、云海通行证及免登录游客模式。第三方授权仅获取开放平台标识（OpenID）与昵称，不读取您的通讯录、定位或相册。</p><p>2. <b>在线联机与云存档</b>：在线匹配仅交换房间状态、答题得分与共修经验；云存档功能仅在您登录后同步您的游戏进度 JSON。</p><p>3. <b>设备权限清单</b>：<br>· <code>INTERNET / ACCESS_WIFI_STATE</code>：用于在线联机、云存档及局域网搜房；<br>· <code>RECORD_AUDIO</code>（可选）：仅用于口语自评本地录音回放，随时可在系统设置关闭。</p><h4>二、账号注销与数据删除</h4><p>您可在「首页右上账号徽章 → 账号安全中心 → 永久注销账号」中随时删除云端账号与全部关联存档，注销后不可恢复。</p>' :
   '<h4>一、服务内容与学术声明</h4><p>《云海信使》为原创大学英语四六级（CET-4 / CET-6）与雅思（IELTS）全词库英语备考及休闲益智游戏，内含分级词汇、阅读、听力、写作训练及多人合作竞技玩法。</p><h4>二、文明联机与公平竞技守则</h4><p>用户应遵守法律法规，设置健康文明的信使昵称，不得利用联机功能传播违法违规信息或使用作弊工具干扰公平天梯匹配。</p><h4>三、健康游戏与适龄提示</h4><p>本游戏不含任何付费抽卡、开箱或充值诱导机制，全部飞机、灵宠与题库均通过学习闯关免费解锁。请合理安排学习与游戏时间。</p>'
  ) + '</div>' + btn('返回', backCall, 'soft active'), () => eval(backCall))
}

function cadpaModal(){
 modal('<div class="row"><h2>适龄提示（12+）</h2>'+circ('close','closePop()','关闭')+'</div>' +
  '<div class="legalScroll">' +
   '<h4>CADPA 游戏适龄提示：12+（十二周岁及以上）</h4>' +
   '<p>1. 本游戏是一款融合英语词汇、听力阅读训练与卡通飞行冒险的益智学习游戏，美术风格明亮温馨，无暴力、恐怖或不良导向内容。</p>' +
   '<p>2. 游戏内含局域网与在线双人答题/飞行合作玩法，仅传输游戏内分数与预设快捷互动（如投喂灵宠），不含自由陌生人私聊语音系统。</p>' +
   '<p>3. <b>零内购承诺</b>：本应用内无任何现金充值入口、无付费抽卡与随机概率付费道具。连续游玩满 60 分钟将自动触发护眼休息提醒。</p>' +
  '</div>' +
  '<div class="healthBox"><b>《健康游戏忠告》</b><br>抵制不良游戏，拒绝盗版游戏。注意自我保护，谨防受骗上当。<br>适度游戏益脑，沉迷游戏伤身。合理安排时间，享受健康生活。</div>' +
  btn('我知道了', 'closePop()', 'action shine'))
}

// ============================================================================
// 3. WeChat / QQ / Cloud Pass Login Modal & Native OAuth Callback
// ============================================================================
async function refreshCloudStatus(silent = false){
 let s = ensureStore()
 if(!s.consent) return null
 let res = await cloudApi('GET', '/api/status')
 if(res && res.ok){
  cloudStatusInfo = res
  cloudOnlineCount = res.onlineCount || 0
  if(s.token) cloudSyncSave('sync', true)
 } else {
  cloudStatusInfo = null
  if(!silent) notice(res?.error || '暂未连接到在线云服')
 }
 return cloudStatusInfo
}

function loginModal(isFirst = false){
 let s = ensureStore()
 if(!s.consent) return showPrivacyGate()
 modal('<div class="row"><h2>'+(isFirst?'选择登录方式':'登录 / 切换账号')+'</h2>'+circ('close','closePop()','关闭')+'</div>' +
  '<p class="note" style="margin:4px 0 8px">登录微信或 QQ 即可开启<b>全网在线匹配、跨网 6 位好友房、全服天梯榜</b>与<b>多端云存档</b>：</p>' +
  '<button class="wxBtn" onclick="startSocialLogin(\'wechat\')">'+ic('wechat',22)+'<span>微信一键登录</span></button>' +
  '<button class="qqBtn" onclick="startSocialLogin(\'qq\')">'+ic('qq',22)+'<span>QQ 一键登录</span></button>' +
  '<button class="passBtn" onclick="passLoginModal()">'+ic('cloud',20)+'<span>云海通行证登录 / 注册</span></button>' +
  '<label class="agreeLine"><input type="checkbox" id="loginAgreeChk" checked><span>我已阅读并同意 <u class="linkTxt" onclick="legalDocModal(\'user\',\'loginModal()\')">《用户服务协议》</u> 与 <u class="linkTxt" onclick="legalDocModal(\'privacy\',\'loginModal()\')">《隐私保护政策》</u></span></label>' +
  '<div class="row pair" style="margin-top:4px">' +
   btn('游客快速体验', 'guestEnter()', 'soft', 'style="font-size:13.5px;min-height:40px"') +
   btn('⚙️ 云服网关设置', 'serverConfigModal(\'loginModal()\')', 'soft', 'style="font-size:13.5px;min-height:40px"') +
  '</div>' +
  '<div class="healthBox">抵制不良游戏，拒绝盗版游戏。注意自我保护，谨防受骗上当。<br>适度游戏益脑，沉迷游戏伤身。合理安排时间，享受健康生活。</div>')
}

function checkLoginAgree(){
 let chk = $('#loginAgreeChk')
 if(chk && !chk.checked){ notice('请先勾选同意《用户服务协议》与《隐私保护政策》'); return false }
 return true
}

function guestEnter(){
 if(!checkLoginAgree()) return
 let s = ensureStore()
 if(!s.token){ s.provider = 'guest'; save() }
 closePop(); home()
 notice('当前为游客模式，随时可在右上角账号中心绑定微信或 QQ！')
}

async function startSocialLogin(provider){
 if(!checkLoginAgree()) return
 let s = ensureStore(), pName = provider === 'wechat' ? '微信' : 'QQ'
 let st = await refreshCloudStatus(true)
 // 1. Production Tencent OAuth2 when wx_appid / qq_appid is configured on server!
 if(st && ((provider === 'wechat' && st.wxConfigured) || (provider === 'qq' && st.qqConfigured))){
  let authUrl = s.serverUrl.replace(/\/+$/, '') + '/api/oauth/start/' + provider
  if(window.Native?.openAuthUrl && window.Native.openAuthUrl(authUrl)){
   notice('正在拉起' + pName + '安全授权…')
   return
  }
  window.open(authUrl, '_blank')
  return
 }
 // 2. Live Cloud Server connected in Sandbox OAuth Mode (out-of-the-box before AppID is filled!)
 if(st && st.ok){
  let hasApp = window.Native?.hasSocialApp?.(provider)
  let defNick = ensureNurture().name !== '云海喵信使' ? ensureNurture().name : (pName + '信使' + s.sbxKey.slice(-3))
  modal('<div class="row"><h2>'+ic(provider,22)+' '+pName+'授权登录</h2>'+circ('close','loginModal()','返回')+'</div>' +
   '<div class="perkBanner" style="text-align:left"><div><b>云服在线 · 开放平台联调已就绪</b><br><small>当前云服开启了免 AppID 沙盒联调模式（正式上线只需在云服 <code>config.json</code> 填入'+pName+'开放平台 AppID 即自动切为正式拉起授权'+(hasApp?'，已检测到本机已安装'+pName:'')+'）。</small></div></div>' +
   '<label>授权展示昵称</label>' +
   '<input id="oauthNickIn" type="text" maxlength="12" value="'+esc(defNick)+'" style="width:100%;padding:9px 11px;border-radius:12px;border:1.5px solid #b6d5e2;background:#fff;margin:6px 0 10px">' +
   '<label>设备授权标识（同一标识可在多端找回该'+pName+'云存档）</label>' +
   '<input id="oauthKeyIn" type="text" maxlength="24" value="'+esc(s.sbxKey)+'" style="width:100%;padding:8px 11px;border-radius:12px;border:1.5px solid #cbdbe3;background:#f7fbfd;margin:6px 0 10px;font-family:monospace">' +
   '<button class="'+(provider==='wechat'?'wxBtn':'qqBtn')+'" onclick="confirmSandboxOAuth(\''+provider+'\')">'+ic(provider,20)+'<span>确认授权并同步云存档</span></button>')
  return
 }
 // 3. Cloud server not reachable right now -> offer Server Gateway Config or Offline Profile Preset
 modal('<div class="row"><h2>连接在线云服</h2>'+circ('close','loginModal()','返回')+'</div>' +
  '<p class="note">当前尚未检测到运行中的《云海云服》（<code>'+esc(s.serverUrl)+'</code>）。启动交付目录中的 <b><code>outputs/云海云服/启动云服.bat</code></b>（或部署到云服务器后填写公网地址），即可启用真实跨网'+pName+'登录与全网匹配！</p>' +
  btn('⚙️ 配置云服地址并重连', "serverConfigModal('loginModal()')", 'action shine') +
  btn('先以游客离线畅玩', 'guestEnter()', 'soft'))
}

async function confirmSandboxOAuth(provider){
 let s = ensureStore()
 let nick = ($('#oauthNickIn')?.value || '').trim() || (provider === 'wechat' ? '微信信使' : 'QQ信使')
 let key = ($('#oauthKeyIn')?.value || '').trim() || s.sbxKey
 s.sbxKey = key
 let res = await cloudApi('POST', '/api/auth/' + provider, {
  sandboxKey: key,
  nickname: nick,
  bindToken: s.token || ''
 })
 if(!res || !res.ok) return notice(res?.error || '授权登录失败，请检查云服连接')
 finishCloudLogin(res.token, res.profile)
}

function passLoginModal(){
 if(!checkLoginAgree()) return
 modal('<div class="row"><h2>云海通行证登录 / 注册</h2>'+circ('close','loginModal()','返回')+'</div>' +
  '<p class="note">首次输入的通行证账号将自动注册并绑定当前本地游戏进度；已有账号直接输入即可跨设备登录找回存档：</p>' +
  '<label>通行证账号（3~16 位字母或数字）</label>' +
  '<input id="passUserIn" type="text" autocomplete="off" autocapitalize="off" maxlength="16" placeholder="例如 courier01" style="width:100%;padding:9px 11px;border-radius:12px;border:1.5px solid #b6d5e2;background:#fff;margin:5px 0 9px">' +
  '<label>登录密码（至少 6 位）</label>' +
  '<input id="passPwdIn" type="password" maxlength="24" placeholder="输入密码" style="width:100%;padding:9px 11px;border-radius:12px;border:1.5px solid #b6d5e2;background:#fff;margin:5px 0 10px">' +
  btn('登录 / 自动注册上云', 'submitPassLogin()', 'action shine'))
}

async function submitPassLogin(){
 let s = ensureStore()
 let username = ($('#passUserIn')?.value || '').trim()
 let password = $('#passPwdIn')?.value || ''
 let res = await cloudApi('POST', '/api/auth/pass', {
  username,
  password,
  nickname: ensureNurture().name,
  bindToken: s.token || ''
 })
 if(!res || !res.ok) return notice(res?.error || '登录失败，请检查云服连接或账号密码')
 finishCloudLogin(res.token, res.profile, res.isNew)
}

window.onNativeOAuth = async payload => {
 if(!payload) return
 if(payload.error || payload.errCode){
  notice('第三方授权取消或未完成 (' + (payload.error || payload.errCode) + ')')
  return
 }
 if(payload.token){
  let s = ensureStore(); s.token = payload.token; save()
  let me = await cloudApi('GET', '/api/me')
  if(me?.ok) finishCloudLogin(payload.token, me.profile)
  return
 }
 if(payload.code && payload.provider){
  let res = await cloudApi('POST', '/api/auth/' + payload.provider, {code:payload.code, bindToken:ensureStore().token})
  if(res?.ok) finishCloudLogin(res.token, res.profile)
  else notice(res?.error || '换取开放平台登录态失败')
 }
}

async function finishCloudLogin(token, prof, isNew = false){
 let s = ensureStore(), N = ensureNurture()
 s.token = token
 s.uid = prof.uid
 s.provider = prof.provider
 s.nickname = prof.nickname
 s.rankRp = prof.rankRp || 1000
 s.wins = prof.wins || 0
 s.matches = prof.matches || 0
 N.name = prof.nickname
 if(prof.partner){
  N.buddyMode = false
  N.partner = {uid:prof.partner.uid, name:prof.partner.name, lv:prof.partner.lv, xp:prof.partner.xp, petLv:prof.partner.petLv, petStage:prof.partner.petStage, skin:0, lastSyncXp:prof.partner.xp, syncedAt:Date.now()}
 }
 save(); fx('win'); closePop()
 await cloudSyncSave('sync', true)
 ensureCloudWs()
 if(current === 'home') home()
 else if(current === 'duo') multiplayer()
 else if(current === 'haven') havenHub(havenTab)
 notice('🎉 ' + providerLabel(s.provider) + '成功！欢迎回来，' + s.nickname + ' (#' + s.uid + ')')
}

async function cloudSyncSave(action = 'sync', silent = false){
 let s = ensureStore(), N = ensureNurture()
 if(!s.consent || !s.token) return
 if(action === 'download'){
  let res = await cloudApi('POST', '/api/save/sync', {action:'download'})
  if(!res?.ok) return !silent && notice(res?.error || '云存档下载失败')
  if(!res.save || typeof res.save.money !== 'number') return !silent && notice('云端暂无已上传的存档记录')
  let keepStore = {...s}
  P = {...init, ...res.save, store:keepStore}
  if(P.saga) Object.assign(saga, P.saga)
  if(P.school) Object.assign(academyState, P.school)
  ensureNurture(); if(typeof ensureClash==='function')ensureClash(); save(); fx('win')
  if(current === 'home') home(); else accountCenter()
  if(!silent) notice('☁️ 已从云端恢复最新存档（Lv.'+rank()+'）！')
  return
 }
 let cleanCopy = {...P, store:{...s, token:''}}
 let res = await cloudApi('POST', '/api/save/sync', {
  action,
  nickname: N.name,
  xp: P.xp,
  petLv: petLevel(),
  petStage: petForm().stage,
  bondXp: N.bondXp,
  save: cleanCopy
 })
 if(res?.ok){
  s.lastSyncAt = Date.now()
  if(res.profile){
   s.rankRp = res.profile.rankRp; s.wins = res.profile.wins; s.matches = res.profile.matches
   if(res.profile.bondXp > N.bondXp) N.bondXp = res.profile.bondXp
   if(res.profile.partner){
    N.buddyMode = false
    N.partner = {uid:res.profile.partner.uid, name:res.profile.partner.name, lv:res.profile.partner.lv, xp:res.profile.partner.xp, petLv:res.profile.partner.petLv, petStage:res.profile.partner.petStage, skin:0, lastSyncXp:res.profile.partner.xp, syncedAt:Date.now()}
   }
  }
  if(Array.isArray(res.gifts) && res.gifts.length){
   let bSum = 0, xSum = 0
   res.gifts.forEach(g => { bSum += (g.berries||2); xSum += (g.xp||25) })
   N.berries += bSum; N.petXp += xSum; P.xp += 15 * res.gifts.length; N.mySyncedXp = P.xp
   notice('🍓 收到在线好友投喂礼盒：云莓 +'+bSum+'，灵宠成长 +'+xSum+'！')
  } else if(res.partnerBondSynced > 0 && !silent){
   notice('🤝 已自动同步在线好友共修经验 +'+res.partnerBondSynced+'！')
  } else if(!silent){
   notice('☁️ 云端存档同步完成！')
  }
  // If logging into a fresh device where cloud has higher XP, offer one-tap restore!
  if(res.newerCloudSave && res.newerCloudSave.xp > P.xp + 20 && action === 'sync'){
   modal('<h2>发现更高进度的云存档</h2><p>检测到您账号在云端存有更高进度的档案（经验 '+res.newerCloudSave.xp+' vs 本机 '+P.xp+'），是否立即同步至本机？</p>' +
    btn('恢复云端高进度存档', "closePop();cloudSyncSave('download',false)", 'action shine') +
    btn('保留本机当前进度并覆盖上云', "closePop();cloudSyncSave('upload',false)", 'textbtn'))
  }
  save()
 } else if(!silent){
  notice(res?.error || '云存档同步未成功')
 }
}

// ============================================================================
// 4. Account Security Center, Server Gateway Config & Account Deletion
// ============================================================================
function accountCenter(){
 let s = ensureStore(), N = ensureNurture()
 if(!s.consent) return showPrivacyGate()
 let logged = !!s.token
 modal('<div class="row"><h2>账号与云安全中心</h2>'+circ('close','closePop()','关闭')+'</div>' +
  '<div class="onlineStatusCard" style="text-align:left">' +
   '<div class="row"><b>'+(logged?esc(N.name):'未登录（游客本地存档）')+'</b><span class="tierPill">🏆 '+rankTierName()+' · '+s.rankRp+' RP</span></div>' +
   '<small style="display:block;color:#c9f4ff;margin-top:4px">登录方式：'+providerLabel(logged?s.provider:'guest')+(logged?'　·　云海 ID：<b>#'+esc(s.uid)+'</b>':'')+'</small>' +
   (logged?'<small style="display:block;color:#9effdc;margin-top:2px">在线战绩：'+s.wins+' 胜 / '+s.matches+' 场'+(s.lastSyncAt?' · 云存档已保护':'')+'</small>':'<small style="display:block;color:#ffe6a3;margin-top:2px">绑定微信 / QQ 后可跨设备同步存档并参与全网匹配</small>') +
  '</div>' +
  (logged ?
   '<div class="row pair">' +
    btn('☁️ 上传云存档', "cloudSyncSave('upload',false)", 'soft active') +
    btn('📥 恢复云存档', "cloudSyncSave('download',false)", 'soft') +
   '</div>' +
   '<div class="row pair">' +
    btn('复制我的云海 ID', 'copyMyUid()', 'soft') +
    btn('切换微信/QQ账号', 'loginModal()', 'soft') +
   '</div>'
   :
   '<button class="wxBtn" onclick="startSocialLogin(\'wechat\')">'+ic('wechat',20)+'<span>绑定 / 微信一键登录</span></button>' +
   '<button class="qqBtn" onclick="startSocialLogin(\'qq\')">'+ic('qq',20)+'<span>绑定 / QQ 一键登录</span></button>' +
   btn('云海通行证登录 / 注册', 'passLoginModal()', 'soft active')
  ) +
  cap('合规公示与网关设置') +
  btn('⚙️ 在线云服网关与微信/QQ签名信息'+ic('next',15), "serverConfigModal('accountCenter()')", 'line') +
  btn('适龄提示（CADPA 12+）与健康忠告'+ic('next',15), 'cadpaModal()', 'line') +
  '<div class="row pair" style="margin-top:8px">' +
   btn('《用户服务协议》', "legalDocModal('user')", 'soft', 'style="font-size:12.5px;min-height:36px"') +
   btn('《隐私保护政策》', "legalDocModal('privacy')", 'soft', 'style="font-size:12.5px;min-height:36px"') +
  '</div>' +
  (logged ?
   '<div class="row pair" style="margin-top:8px">' +
    btn('退出当前登录', 'logoutCloud()', 'soft', 'style="font-size:13px;min-height:38px"') +
    btn('永久注销账号', 'confirmDeleteAccount()', 'textbtn', 'style="font-size:13px;min-height:38px;color:#c93b2b"') +
   '</div>' : ''))
}

function copyMyUid(){
 let uid = ensureStore().uid; if(!uid) return
 navigator.clipboard?.writeText(uid).then(()=>notice('已复制云海 ID：#'+uid+'，发给好友即可在线绑定共修！')).catch(()=>notice('你的云海 ID：#'+uid))
}

function logoutCloud(){
 let s = ensureStore()
 cloudCloseWs()
 s.token = ''; s.uid = ''; s.provider = 'guest'; save()
 closePop(); if(current === 'home') home(); else if(current === 'duo') multiplayer()
 notice('已退出在线账号，本机离线进度已保留')
}

function confirmDeleteAccount(){
 let s = ensureStore()
 modal('<h2 style="color:#c93b2b">确认永久注销账号？</h2>' +
  '<p style="font-size:13.5px;text-align:left">注销后，您在云端服务器上的<b>账号标识（#'+esc(s.uid)+'）、天梯战绩、好友绑定关系与云端存档将被立即彻底删除且不可恢复</b>。</p>' +
  '<p class="note" style="text-align:left">您也可以选择是否在注销云端账号的同时清空本机本地存档：</p>' +
  btn('确认注销云账号（保留本机离线进度）', 'executeDeleteAccount(false)', 'soft', 'style="color:#b83224;border-color:#efb8b2"') +
  btn('彻底注销云账号并清空本机全部数据', 'executeDeleteAccount(true)', 'soft', 'style="background:#ffe8e6;color:#9e1f14;border-color:#e89b93"') +
  btn('取消，保留账号', 'accountCenter()', 'action'))
}

async function executeDeleteAccount(wipeLocal){
 let res = await cloudApi('POST', '/api/account/delete', {})
 cloudCloseWs()
 if(wipeLocal){
  localStorage.removeItem('courier1')
  P = JSON.parse(JSON.stringify(init))
  ensureNurture(); ensureStore().consent = true; ensureStore().authShown = true; save()
 } else {
  let s = ensureStore(); s.token = ''; s.uid = ''; s.provider = 'guest'; save()
 }
 closePop(); home()
 notice(res?.ok ? '账号及云端数据已永久彻底注销' : '已清除本机登录绑定与数据')
}

function serverConfigModal(backCall = 'accountCenter()'){
 let s = ensureStore()
 let md5 = window.Native?.appSigMd5?.() || '0f6eea7aa721d95114abb09159c355c5'
 modal('<div class="row"><h2>云服网关与开放平台信息</h2>'+circ('close', backCall, '返回')+'</div>' +
  '<p class="note" style="text-align:left">填写您部署的《云海云服》公网域名（如 <code>https://sky.yourdomain.com</code>）或局域网测试服务器地址：</p>' +
  '<input id="srvUrlIn" type="text" value="'+esc(s.serverUrl)+'" placeholder="https://your-domain.com 或 http://IP:41680" style="width:100%;padding:9px 11px;border-radius:12px;border:1.5px solid #b6d5e2;background:#fff;margin:5px 0 8px;font-size:13.5px">' +
  '<div class="row pair" style="margin-bottom:10px">' +
   btn('保存并测试连接', "saveServerConfig('"+backCall+"')", 'soft active') +
   btn('恢复官方公网云服', "$('#srvUrlIn').value=PUBLIC_CLOUD_URL", 'soft') +
  '</div>' +
  '<div class="legalScroll" style="font-size:11.5px">' +
   '<b>微信开放平台 / QQ 互联上架登记参数：</b><br>' +
   '· Android 应用包名：<code>cn.cloudcourier.ielts</code><br>' +
   '· APK 签名 MD5（32位小写）：<code>'+esc(md5)+'</code><br>' +
   '· 微信回调 Activity：<code>cn.cloudcourier.ielts.wxapi.WXEntryActivity</code><br>' +
   '· OAuth 唤起协议：<code>cloudcourier://oauth</code>' +
  '</div>', () => eval(backCall))
}

async function saveServerConfig(backCall){
 let val = ($('#srvUrlIn')?.value || '').trim().replace(/\/+$/, '')
 if(!/^https?:\/\/.+/i.test(val)) return notice('请输入以 https:// 或 http:// 开头的有效地址')
 let s = ensureStore(); s.serverUrl = val; save(); cloudCloseWs()
 let st = await refreshCloudStatus(false)
 if(st?.ok){
  fx('good'); notice('🟢 云服连接成功！当前在线 ' + (st.onlineCount || 0) + ' 人')
  eval(backCall)
 }
}

// ============================================================================
// 5. Cross-Network Online Matchmaking, 6-Digit Room, Online Friend Bond & Leaderboard
// ============================================================================
function prepareOnlineRoom(host, mode = 5){
 detachNet()
 let ex=typeof defaultNetExamIdx==='function'?defaultNetExamIdx():0
 room = {host, transport:'cloud', online:false, phase:host?'opening':'looking', round:0, rev:0, mode, diff:0, span:0, exam:ex, map:0, ready:false, ip:'云端跨网房', code:'------', peerPkt:null, fedPeer:false, syncedBond:false}
}

async function requireOnlineLogin(){
 let s = ensureStore()
 if(!s.consent){ showPrivacyGate(); return false }
 if(!s.token){ loginModal(); notice('请先使用微信、QQ 或通行证登录在线云服'); return false }
 let st = await refreshCloudStatus(true)
 if(!st?.ok){
  serverConfigModal('multiplayer()')
  notice('未能连接在线云服，请确认云服已启动或检查网关地址')
  return false
 }
 return true
}

async function startQuickMatch(wantMode = -1){
 if(!(await requireOnlineLogin())) return
 ensureCloudWs(() => {
  matchWaitSec = 0
  cloudSendOp({op:'queue_join', mode:wantMode})
  renderQueueModal(wantMode)
  clearInterval(matchTimer)
  matchTimer = setInterval(() => {
   matchWaitSec++
   if($('#qWaitSec')) $('#qWaitSec').textContent = matchWaitSec
  }, 1000)
 })
}

function renderQueueModal(wantMode){
 let mLabel = wantMode < 0 ? '全模式闪电匹配' : netModes[wantMode]
 modal('<h2>⚡ 正在全网搜索对手/搭档</h2>' +
  '<div class="radarPulse">'+ic('radar',36)+'</div>' +
  '<p style="text-align:center">匹配模式：<b>'+mLabel+'</b><br><small>已搜索 <span id="qWaitSec">0</span> 秒 · 支持跨 Wi-Fi / 5G 全网互通</small></p>' +
  '<div class="row" style="justify-content:center;gap:6px;flex-wrap:wrap;margin:8px 0">' +
   [[-1,'任意'],[5,'灵宠共修'],[1,'首领合击'],[2,'答题对决'],[0,'飞行竞速']].map(([m,t])=>btn(t,'startQuickMatch('+m+')','small '+(wantMode===m?'active':'' ),'style="min-height:30px;padding:3px 9px;font-size:12px"')).join('') +
  '</div>' +
  btn('取消匹配', 'cancelQuickMatch()', 'soft'), cancelQuickMatch)
}

function cancelQuickMatch(){
 clearInterval(matchTimer)
 if(cloudConnected) cloudSendOp({op:'queue_cancel'})
 closePop()
}

async function createOnlineRoom(){
 if(!(await requireOnlineLogin())) return
 prepareOnlineRoom(true, 5)
 page('duo', bar('创建跨网房间','multiplayer()','')+'<div class="scroll"><div class="paper">正在向云服申请 6 位跨网房间码…</div></div>', ()=>multiplayer(), 'night')
 ensureCloudWs(() => cloudSendOp({op:'room_create', mode:5}))
}

async function joinOnlineRoomModal(){
 if(!(await requireOnlineLogin())) return
 modal('<div class="row"><h2>输入 6 位跨网房间码</h2>'+circ('close','closePop()','关闭')+'</div>' +
  '<p class="note">无需连同一 Wi-Fi！输入异地好友创建的 6 位数字云房间码即可实时联机与共修：</p>' +
  '<input id="onlineCodeIn" type="text" inputmode="numeric" maxlength="6" placeholder="输入 6 位数字房码" style="width:100%;padding:11px;font:bold 22px monospace;text-align:center;letter-spacing:5px;border-radius:14px;border:1.5px solid #9ecbe0;background:#fff;margin:8px 0">' +
  btn('立即跨网加入', 'submitJoinOnlineRoom()', 'action shine'))
}

function submitJoinOnlineRoom(){
 let code = ($('#onlineCodeIn')?.value || '').trim()
 if(!/^\d{6}$/.test(code)) return notice('请输入 6 位数字跨网房间码')
 closePop()
 prepareOnlineRoom(false, 5)
 room.code = code
 page('duo', bar('加入跨网房间','multiplayer()','')+'<div class="scroll"><div class="paper">正在连接云端房间 #'+esc(code)+'…</div></div>', ()=>multiplayer(), 'night')
 ensureCloudWs(() => cloudSendOp({op:'room_join', code}))
}

async function onlineFriendModal(){
 if(!(await requireOnlineLogin())) return
 let s = ensureStore(), N = ensureNurture()
 modal('<div class="row"><h2>🤝 在线好友云共修</h2>'+circ('close','closePop()','关闭')+'</div>' +
  '<div class="target" style="margin:6px 0 10px">我的专属云海 ID：<b>#'+esc(s.uid)+'</b> '+btn('复制','copyMyUid()','small','style="min-height:26px;padding:2px 8px;font-size:11.5px"')+'</div>' +
  (N.partner ? '<p class="note">当前云共修搭档：<b>'+esc(N.partner.name)+' (#'+esc(N.partner.uid)+')</b> · 双人共修 Lv.'+bondLevel()+'。即使两人不同时在线，任何一方学习闯关都会通过云服自动合并共修经验！</p>' +
   btn('🍓 向搭档云端投喂爱心云莓 (+25共修)', 'sendOnlineFriendGift()', 'action shine', 'style="font-size:17px;min-height:48px"') : '') +
  '<label style="display:block;margin-top:8px">'+(N.partner?'更换绑定好友云海 ID':'输入好友的 6 位云海 ID 缔结云共修')+'</label>' +
  '<div class="row" style="margin-top:6px"><input id="friendUidIn" type="text" maxlength="8" placeholder="例如 K8M29P" style="flex:1;padding:9px 11px;border-radius:12px;border:1.5px solid #b6d5e2;background:#fff;text-transform:uppercase">' +
   btn('绑定好友', 'submitBindOnlineFriend()', 'small active') + '</div>')
}

async function submitBindOnlineFriend(){
 let fUid = ($('#friendUidIn')?.value || '').trim().toUpperCase().replace(/^#/, '')
 if(fUid.length < 4) return notice('请输入好友正确的 6 位云海 ID')
 let res = await cloudApi('POST', '/api/friend/bind', {friendUid:fUid})
 if(!res?.ok) return notice(res?.error || '绑定未成功')
 let N = ensureNurture()
 N.bondXp = Math.max(N.bondXp, res.mergedBondXp || 0)
 if(res.profile?.partner){
  let p = res.profile.partner
  N.buddyMode = false
  N.partner = {uid:p.uid, name:p.name, lv:p.lv, xp:p.xp, petLv:p.petLv, petStage:p.petStage, skin:0, lastSyncXp:p.xp, syncedAt:Date.now()}
 }
 save(); fx('win'); closePop()
 if(current === 'duo') multiplayer(); else if(current === 'haven') havenHub(1)
 notice('🤝 云共修绑定成功！双方共修经验已实时打通！')
}

async function sendOnlineFriendGift(){
 let res = await cloudApi('POST', '/api/friend/gift', {})
 if(!res?.ok) return notice(res?.error || '投喂未成功')
 ensureNurture().bondXp = Math.max(ensureNurture().bondXp, res.profile?.bondXp || 0)
 save(); fx('win'); closePop()
 if(current === 'duo') multiplayer(); else if(current === 'haven') havenHub(1)
 notice('🍓 已通过云端向搭档投喂 2 颗云莓，双方共修经验 +25！')
}

async function leaderboardModal(kind = 'ladder'){
 let s = ensureStore()
 if(!s.consent) return showPrivacyGate()
 if(typeof syncMyClashBaseCloud === 'function') await syncMyClashBaseCloud(true)
 let res = await cloudApi('GET', '/api/leaderboard')
 if(!res?.ok) return notice(res?.error || '暂未连接在线云服，请先启动云服或检查网关设置')
 window._clashLbCache = res.clash || []
 let list = kind === 'clash' ? window._clashLbCache : kind === 'ladder' ? (res.ladder || []) : (res.bonds || [])
 modal('<div class="row"><h2>🏆 全服天梯与 3D 云城榜</h2>'+circ('close','closePop()','关闭')+'</div>' +
  '<div class="tabs" style="margin:8px 0">' +
   btn('天梯段位榜', "leaderboardModal('ladder')", 'small '+(kind==='ladder'?'active':'')) +
   btn('🏰 3D云城榜', "leaderboardModal('clash')", 'small '+(kind==='clash'?'active':'')) +
   btn('双人共修榜', "leaderboardModal('bonds')", 'small '+(kind==='bonds'?'active':'')) +
  '</div>' +
  '<div class="legalScroll" style="max-height:54vh;padding:6px 10px">' +
   list.map((r, i) => {
    let pImg = PET_FORMS[clamp(r.petStage||0, 0, 4)].img, isMe = s.uid && r.uid === s.uid
    let rightCol = kind === 'clash'
     ? ('<div style="text-align:right"><b style="color:#b45309;font-size:12.5px">🏆 '+r.trophies+'</b>' +
        (!isMe && r.buildings?.length ? '<div>'+btn('⚔️ 挑战','challengeClashLord('+i+')','small active','style="min-height:24px;padding:1px 8px;font-size:11px;margin-top:2px"')+'</div>' : '')) + '</div>'
     : '<b style="color:#0c6d8c;font-size:13px">'+(kind==='ladder'?r.rankRp+' RP':'共修 Lv.'+r.bondLv)+'</b>'
    let subLine = kind === 'clash' ? ('🏰 主堡 Lv.'+(r.hallLv||1)+' · '+(r.buildings?.length||12)+' 座3D建筑') : ('Lv.'+r.level+' · 共修 Lv.'+r.bondLv)
    return '<div class="lbRow" style="'+(isMe?'background:#fff6d9;border-radius:10px;padding-inline:6px':'')+'">' +
     '<span class="lbRank '+(i<3?'r'+(i+1):'')+'">'+(i+1)+'</span>' +
     '<img src="'+pImg+'" width="32" height="32" style="object-fit:contain">' +
     '<div class="grow"><b>'+esc(r.nickname)+(isMe?' (我)':'')+'</b> '+
      (r.provider?'<span class="provTag '+r.provider+'">'+({wechat:'微信',qq:'QQ',pass:'通行证',official:'皇家'}[r.provider]||'信使')+'</span>':'') +
      '<small style="display:block;color:#58738c">'+subLine+'</small></div>' +
     rightCol + '</div>'
   }).join('') +
  '</div>' +
  '<small class="muted">当前在线 '+Math.max(1, res.onlineCount||1)+' 人 · 可直接点击 3D 云城榜上的玩家发起攻城挑战！</small>')
}

function challengeClashLord(idx){
 let item = (window._clashLbCache || [])[idx]
 if(!item || typeof startCloudRivalScout !== 'function') return
 closePop()
 startCloudRivalScout(item, false, 0)
}

function renderOnlinePlaza(message = ''){
 let s = ensureStore(), N = ensureNurture(), logged = !!s.token, bLv = bondLevel(), mate = partnerView()
 return '<section class="paper lounge">' +
  '<div class="onlineHero"><span>ONLINE 7.0 · 全网跨网匹配 · 微信 / QQ 云同步</span></div>' +
  '<div class="tabs" style="margin-bottom:10px">' +
   btn('🌐 全网在线联机', 'netTab=0;multiplayer()', 'small '+(netTab===0?'active':'')) +
   btn('📡 局域网免流直连', 'netTab=1;multiplayer()', 'small '+(netTab===1?'active':'')) +
  '</div>' +
  (message ? '<div class="notice">'+esc(message)+'</div>' : '') +
  '<div class="onlineStatusCard">' +
   '<div class="row"><b style="font-size:15px">'+(logged?esc(N.name)+' (#'+esc(s.uid)+')':'游客未登录 · 点击登录跨网联机')+'</b>' +
    '<span class="tierPill">🏆 '+rankTierName()+' '+s.rankRp+'</span></div>' +
   '<div class="row" style="margin-top:6px;font-size:12px;color:#c9f4ff">' +
    '<span id="onlineCountLbl">'+(cloudStatusInfo?'🟢 云服在线 · 在线 '+Math.max(1,cloudOnlineCount)+' 人':'🟡 待连接云服 · '+esc(s.serverUrl.replace(/^https?:\/\//,'')))+'</span>' +
    btn(logged?'账号/云存档':'微信/QQ登录', logged?'accountCenter()':'loginModal()', 'small active', 'style="min-height:27px;padding:2px 9px;font-size:11.5px"') +
   '</div></div>' +
  btn('⚡ 全网快速随机匹配', 'startQuickMatch(-1)', 'action shine', 'style="margin:8px 0"') +
  '<div class="matchGrid">' +
   btn('<b>🏠 创建跨网房</b><small>生成 6 位云房间码，异地 4G/5G 好友秒进</small>', 'createOnlineRoom()', 'matchCard') +
   btn('<b>🔑 房码加入</b><small>输入好友 6 位云房码，跨城市实时联机共修</small>', 'joinOnlineRoomModal()', 'matchCard') +
   btn('<b>🤝 在线绑定共修</b><small>'+(mate?'当前搭档：'+esc(mate.name)+' (Lv.'+bLv+')':'输入好友云海 ID，云端自动同步共修等级')+'</small>', 'onlineFriendModal()', 'matchCard') +
   btn('<b>🏆 全服天梯排行榜</b><small>查看全服段位积分榜与双人同心神树榜</small>', 'leaderboardModal()', 'matchCard') +
  '</div>' +
  '<div class="row pair" style="margin-top:4px">' +
   btn('⚙️ 云服网关配置', "serverConfigModal('multiplayer()')", 'soft', 'style="font-size:12.5px;min-height:36px"') +
   btn('💌 离线共修口令', 'exportBondModal()', 'soft', 'style="font-size:12.5px;min-height:36px"') +
  '</div></section>'
}
