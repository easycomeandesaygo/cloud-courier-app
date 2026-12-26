'use strict';
// Cloud Courier 6.0: Sky Haven Nurturing System (云岛养成屋) & Co-op Partner Leveling (双人同心结伴升级)

let havenTab = 0 // 0: 灵宠养成, 1: 结伴升级, 2: 天赋与家园
const petSprites = [0,1,2,3,4].map(i => typeof picture === 'function' ? picture('pet'+i+'.png') : null)

const PET_FORMS = [
 {stage:0, minLv:1,  name:'幼羽云团', title:'见习云灵', img:'pet0.png', perk:'绒羽拾金', desc:'结算金币 +10%，单机伴飞每穿对 2 道词门额外吐出 +2 幸运金币'},
 {stage:1, minLv:5,  name:'晴空羽灵', title:'信风使者', img:'pet1.png', perk:'信风轻羽', desc:'结算金币 +15%，单机词门接近时间宽裕 6%，伴飞每 2 连击 +3 金币'},
 {stage:2, minLv:10, name:'琥珀星狐', title:'星灯领航', img:'pet2.png', perk:'星灯嗅宝', desc:'金币与经验 +18%，自带邻道微磁吸，过关额外掉落云莓果'},
 {stage:3, minLv:16, name:'苍穹云龙', title:'巡天幼龙', img:'pet3.png', perk:'龙鳞护航', desc:'金币与经验 +24%，单机伴飞每 5 连击自动张开龙鳞防雷护盾'},
 {stage:4, minLv:23, name:'曜金圣凰', title:'圣冕神鸟', img:'pet4.png', perk:'圣凰荣光', desc:'金币与经验 +32%，每 4 连击充能护盾，首领战额外削减 1 层护盾'}
]

const PET_QUOTES = [
 ['Practice makes progress — keep soaring!', '日拱一卒，功不唐捐！（口语地道鼓励）'],
 ['Reading broadens our horizons!', 'broaden horizons：拓宽视野（大作文高频搭配）'],
 ['Let us keep up the momentum!', 'keep up the momentum：保持良好势头'],
 ['Hard work reaps rich rewards!', 'reap rewards：收获回报（写作高分动词搭配）'],
 ['Every small step counts towards Band 8!', 'count towards：计入、有助于达成目标'],
 ['Consistency plays a pivotal role!', 'play a pivotal role：起关键作用（学术写作核心词）'],
 ['Together we rise to the challenge!', 'rise to the challenge：迎难而上（口语高分短语）'],
 ['A well-earned break fuels creativity!', 'fuel creativity：激发创造力（大作文地道表达）']
]

const PILOT_TALENTS = [
 ['shield', '护航装甲', '每级起飞附赠 +2 金币；Lv.3 起单机额外获得 1 次紧急修复 1 心保障'],
 ['coin',   '顺风财运', '所有模式结算金币 +8% / 级（满级 +40%），并提高云莓掉落率'],
 ['book',   '博学灵感', '所有模式个人经验与灵宠经验 +10% / 级（满级 +50%），翻翻乐透视 +1'],
 ['bolt',   '星芒火力', '首领战与游乐场结算额外 +6 金币 / 级；满级单机首领护盾需求 -1']
]

const SKY_HOMES = [
 ['sprout', '云莓果园', [0, 80, 180, 320, 520], '离线与游玩期间自动结出云莓果与金币（等级越高产量越丰厚）'],
 ['bulb',   '星语灯塔', [0, 90, 200, 350, 550], '照亮航线，所有练习与飞行获得的个人经验额外 +5% / 级'],
 ['team',   '同伴合宿屋', [0, 85, 190, 340, 540], '双人结伴升级的「共修经验」加成 +10% / 级，互赠礼盒更丰厚']
]

const BOND_TITLES = ['初遇信使', '同心学伴', '并肩领航', '比翼王牌', '双子星辉', '苍穹同心传奇']

function ensureNurture(){
 if(!P.nurture || typeof P.nurture !== 'object') P.nurture = {}
 let n = P.nurture
 if(!n.uid) n.uid = 'SC' + Math.random().toString(36).slice(2, 8).toUpperCase()
 if(!n.name) n.name = '云海喵信使'
 if(typeof n.berries !== 'number') n.berries = 10
 if(typeof n.dew !== 'number') n.dew = 3
 if(typeof n.petXp !== 'number') n.petXp = 0
 if(typeof n.petFly !== 'boolean') n.petFly = true
 if(typeof n.pats !== 'number') n.pats = 0
 if(typeof n.patDay !== 'string') n.patDay = ''
 if(typeof n.sunDay !== 'string') n.sunDay = ''
 if(typeof n.mood !== 'number') n.mood = 96
 if(typeof n.quoteIdx !== 'number') n.quoteIdx = 0
 if(!Array.isArray(n.talents) || n.talents.length < 4) n.talents = [0, 0, 0, 0]
 if(!Array.isArray(n.homes) || n.homes.length < 3) n.homes = [1, 1, 1]
 if(typeof n.harvestAt !== 'number') n.harvestAt = Date.now() - 2400000
 if(typeof n.mySyncedXp !== 'number') n.mySyncedXp = P.xp || 0
 if(typeof n.bondXp !== 'number') n.bondXp = 0
 if(!Array.isArray(n.bondClaimed)) n.bondClaimed = []
 if(typeof n.buddyMode !== 'boolean') n.buddyMode = false
 if(!('partner' in n)) n.partner = null
 if(!Array.isArray(n.usedTokens)) n.usedTokens = []
 return n
}

function petLevel(xp = ensureNurture().petXp){ return Math.min(30, Math.floor(xp / 60) + 1) }
function petForm(xp = ensureNurture().petXp){
 let lv = petLevel(xp), cur = PET_FORMS[0]
 for(let f of PET_FORMS) if(lv >= f.minLv) cur = f
 return cur
}
function bondLevel(xp = ensureNurture().bondXp){ return Math.min(50, Math.floor(xp / 120) + 1) }
function bondTitle(lv = bondLevel()){ return BOND_TITLES[Math.min(BOND_TITLES.length - 1, Math.floor(lv / 3))] }
function hasPartner(){ let N = ensureNurture(); return !!(N.partner || N.buddyMode) }
function partnerView(){
 let N = ensureNurture()
 if(N.partner) return N.partner
 if(N.buddyMode){
  let blv = Math.max(1, rank() + (bondLevel() % 2))
  let stg = Math.min(4, Math.floor(blv / 4))
  return {uid:'AI_BUDDY', name:'星柠学姐(学伴)', lv:blv, xp:blv*100, petLv:Math.max(2, petLevel()), petStage:stg, skin:4, isBuddy:true}
 }
 return null
}

function totalTalentPoints(){
 return Math.max(0, (rank() - 1) + Math.floor((bondLevel() - 1) / 2))
}
function spentTalentPoints(){
 return ensureNurture().talents.reduce((a, b) => a + b, 0)
}
function freeTalentPoints(){
 return Math.max(0, totalTalentPoints() - spentTalentPoints())
}

// Multipliers applied cleanly across the game
function nurtureXpMul(){
 let N = ensureNurture(), f = petForm()
 let petBonus = f.stage >= 4 ? .32 : f.stage === 3 ? .24 : f.stage === 2 ? .18 : 0
 let talBonus = (N.talents[2] || 0) * .10
 let lighthouse = ((N.homes[1] || 1) - 1) * .05
 let bondBonus = hasPartner() ? Math.min(.25, .08 + bondLevel() * .01) : 0
 return 1 + petBonus + talBonus + lighthouse + bondBonus
}
function nurtureCoinMul(){
 let N = ensureNurture(), f = petForm()
 let petBonus = [.10, .15, .18, .24, .32][f.stage] || .10
 let talBonus = (N.talents[1] || 0) * .08
 return 1 + petBonus + talBonus
}
function cabinBondMul(){
 let N = ensureNurture()
 return 1 + (N.homes[2] || 1) * .10
}

// Pending Orchard Harvest & Unclaimed Co-op Level Chests
function pendingOrchard(){
 let N = ensureNurture(), lv = N.homes[0] || 1
 let mins = Math.max(0, Math.min(720, (Date.now() - (N.harvestAt || Date.now())) / 60000))
 let berries = Math.floor(mins / 18 * (0.8 + lv * 0.35))
 let coins = Math.floor(mins * (0.4 + lv * 0.25))
 return {berries, coins, mins: Math.floor(mins)}
}
function unclaimedBondLevels(){
 let N = ensureNurture(), lv = bondLevel(), out = []
 for(let k = 2; k <= lv; k++) if(!N.bondClaimed.includes(k)) out.push(k)
 return out
}
function havenReadyDot(){
 let h = pendingOrchard()
 return h.berries >= 2 || unclaimedBondLevels().length > 0 || freeTalentPoints() > 0
}

// Universal growth hook called whenever player answers questions, clears flights, plays Arcade, or finishes LAN matches!
function grantGrowth(baseXp = 0, berryChance = 0.35, fromCoop = false){
 let N = ensureNurture()
 let oldRank = rank(), oldBond = bondLevel(), oldStage = petForm().stage
 let boostedXp = Math.max(1, Math.round(baseXp * nurtureXpMul()))
 P.xp += boostedXp
 // Pet also absorbs passive combat/study XP!
 N.petXp += Math.max(1, Math.round(boostedXp * 0.45))
 // Berry drop
 let dropMul = 1 + (N.talents[1] || 0) * 0.15 + (petForm().stage >= 2 ? 0.2 : 0)
 if(berryChance >= 1) N.berries += Math.round(berryChance)
 else if(Math.random() < berryChance * dropMul) N.berries++
 // Sync my XP contribution into Co-op Bond if paired (or with Study Buddy)!
 let myDelta = Math.max(0, P.xp - (N.mySyncedXp || 0))
 N.mySyncedXp = P.xp
 if(hasPartner() && myDelta > 0 && !fromCoop){
  let buddyMatch = N.buddyMode && !N.partner ? 1.45 : 1.0
  N.bondXp += Math.max(1, Math.round(myDelta * cabinBondMul() * buddyMatch))
 }
 save()
 if(typeof cloudSyncSave==='function'&&P.store?.token&&(Date.now()-(P.store.lastSyncAt||0)>25000||rank()>oldRank||bondLevel()>oldBond)){
  cloudSyncSave('sync',true)
 }
 let newStage = petForm().stage
 if(newStage > oldStage) notice('✨ 灵宠进化为【'+PET_FORMS[newStage].name+'】！')
 else if(bondLevel() > oldBond) notice('🤝 双人共修升至 Lv.'+bondLevel()+'！快去养成屋领宝箱')
 else if(rank() > oldRank) notice('🎉 信使升至 Lv.'+rank()+'！获得新天赋星点')
 return boostedXp
}

// Active Flight & Arcade helpers from Spirit Pet + Talents
function applyNurtureFlight(j){
 if(!j || j.net) return
 let N = ensureNurture(), f = petForm()
 j.gold += (N.talents[0] || 0) * 2
 if((N.talents[0] || 0) >= 3) j.revive = (j.revive || 0) + 1
 if(N.petFly !== false){
  if(f.stage >= 2) j.mag = true
  if(j.boss && (f.stage >= 4 || (N.talents[3] || 0) >= 5) && j.gateNeed > 2) j.gateNeed = Math.max(2, j.gateNeed - 1)
 }
}
function drawCompanionCanvas(c, x, y, t, scale = 42){
 let N = ensureNurture(); if(N.petFly === false) return
 let stg = petForm().stage, img = petSprites[stg]
 let px = x - scale * 1.15 + Math.cos(t * 2.6) * 5
 let py = y - scale * 0.45 + Math.sin(t * 4.2) * 6
 c.save()
 c.fillStyle = '#ffe99944'; c.strokeStyle = '#fff5b899'; c.lineWidth = 1.6
 c.beginPath(); c.arc(px, py, scale * 0.52, 0, 6.28); c.fill(); c.stroke()
 if(img && img.naturalWidth) c.drawImage(img, px - scale/2, py - scale/2, scale, scale)
 c.restore()
}

// ============================================================================
// SKY HAVEN UI (云岛同心养成屋 — 灵宠 / 结伴升级 / 天赋与家园)
// ============================================================================
function havenHub(tab = havenTab){
 ensureNurture(); havenTab = tab; job = quiz = null
 let N = P.nurture, chests = unclaimedBondLevels().length, fPts = freeTalentPoints()
 page('haven', bar('云岛养成屋', 'home()', funds()) +
  '<div class="scroll"><section class="paper flightpaper">' +
  '<div class="havenHero"><span>SKY HAVEN 6.0 · 灵宠进化与双人同心升级</span></div>' +
  '<div class="row"><div style="text-align:left"><b>'+esc(N.name)+' · Lv.'+rank()+'</b>' +
  '<small style="display:block;color:#526e86">共修 Lv.'+bondLevel()+'（'+bondTitle()+'） · 灵宠 Lv.'+petLevel()+'</small></div>' +
  btn('改昵称', 'renamePilotModal()', 'small', 'style="min-height:32px;padding:4px 10px;font-size:12.5px"') + '</div>' +
  '<div class="havenRes">' +
   '<span class="resChip berry">🍓 云莓 '+N.berries+'</span>' +
   '<span class="resChip dew">✨ 星露 '+N.dew+'</span>' +
   '<span class="resChip pts">🌟 天赋点 '+fPts+'</span>' +
  '</div>' +
  '<div class="tabs" style="margin-bottom:12px">' +
   btn('🐾 灵宠养成', 'havenHub(0)', 'small '+(tab===0?'active':'')) +
   btn('🤝 结伴升级'+(chests?' ('+chests+')':''), 'havenHub(1)', 'small '+(tab===1?'active':'')) +
   btn('🌟 天赋家园'+(fPts?' ('+fPts+')':''), 'havenHub(2)', 'small '+(tab===2?'active':'')) +
  '</div>' +
  (tab === 0 ? renderPetTab() : tab === 1 ? renderBondTab() : renderTalentHomeTab()) +
  '</section></div>', home, 'garden')
}

function renderPetTab(){
 let N = ensureNurture(), f = petForm(), lv = petLevel(), xpIn = N.petXp % 60
 let [enQ, zhQ] = PET_QUOTES[N.quoteIdx % PET_QUOTES.length]
 return '<div class="petStageCard">' +
  '<div class="petStageTop"><span>'+f.title+' · 心情 '+N.mood+'%</span>' +
   '<button class="pill" style="font-size:11.5px;min-height:26px;padding:3px 9px" onclick="togglePetFly()">'+(N.petFly!==false?'伴飞助战中 ✓':'伴飞已休息')+'</button></div>' +
  '<img class="petPortrait" src="'+f.img+'" onclick="patPet()" alt="'+esc(f.name)+'">' +
  '<h2 style="color:#fff6d1;font-size:23px">Lv.'+lv+' '+f.name+'</h2>' +
  '<small style="color:#c8f6ff">专属特技【'+f.perk+'】：'+f.desc+'</small>' +
  '<div class="petXpBar"><u style="width:'+Math.min(100, Math.round(xpIn/60*100))+'%"></u></div>' +
  '<small style="color:#ffeaa8">'+(lv>=30?'已达满阶传奇形态！':'成长值 '+xpIn+' / 60 · 下一阶进化：'+(PET_FORMS[f.stage+1]?'Lv.'+PET_FORMS[f.stage+1].minLv+' '+PET_FORMS[f.stage+1].name:'已至最高形态'))+'</small>' +
  '<div class="petBubble" onclick="sayPetQuote()">💬 <b>"'+esc(enQ)+'"</b> 🔊<br><small>'+esc(zhQ)+'</small></div>' +
  '<div class="petActs">' +
   btn('<span>🍓</span><b>喂食云莓</b><small>消耗 1 · +25成长</small>', 'feedPet()', 'petBtn') +
   btn('<span>✨</span><b>星露特训</b><small>消耗 1 · +65成长</small>', 'trainPet()', 'petBtn') +
   btn('<span>🤚</span><b>摸摸互动</b><small>'+(N.patDay===day()?'换句英语鼓励':'今日+2云莓')+'</small>', 'patPet()', 'petBtn') +
  '</div></div>' +
  cap('五阶进化图鉴') +
  '<div class="evoStrip">' + PET_FORMS.map(p => {
   let open = lv >= p.minLv, cur = f.stage === p.stage
   return '<div class="evoNode '+(cur?'cur':open?'':'lock')+'"><img src="'+p.img+'"><span>'+p.name+'</span><small>Lv.'+p.minLv+'</small></div>'
  }).join('') + '</div>' +
  '<p class="note" style="margin-top:10px">在任意飞行、答题、云海游乐场与双人联机中均可掉落「🍓 云莓」与灵宠经验；灵宠还会在飞行与街机画面中亲自伴飞助战！</p>'
}

function sayPetQuote(){
 let N = ensureNurture(), [enQ] = PET_QUOTES[N.quoteIdx % PET_QUOTES.length]
 if(typeof canHear === 'function' && canHear()) speakWords(enQ, 0.94, 'arc')
 else notice(enQ)
}
function togglePetFly(){
 let N = ensureNurture(); N.petFly = !(N.petFly !== false); save(); havenHub(0)
 notice(N.petFly ? '灵宠已开启伴飞助战！' : '灵宠已在云岛休息')
}
function feedPet(){
 let N = ensureNurture()
 if(N.berries <= 0) return notice('云莓不足，去果园收获或玩一局游乐场即可获得！')
 let oldStg = petForm().stage
 N.berries--; N.petXp += 25; N.mood = Math.min(100, N.mood + 4); N.quoteIdx++
 grantGrowth(12, 0) // Feeding pet also grants pilot & co-op bond XP!
 fx('good'); havenHub(0)
 if(petForm().stage > oldStg) evolveModal(PET_FORMS[petForm().stage])
 else sayPetQuote()
}
function trainPet(){
 let N = ensureNurture()
 if(N.dew <= 0){
  if(P.money >= 60) return modal('<h2>兑换星露特训？</h2><p>当前星露为 0，是否花费 60 金币兑换 1 滴星露并立即为灵宠特训（+65 灵宠成长 & +25 信使经验）？</p>'+btn('60 金币特训','buyDewTrain()','action shine')+btn('稍后再说','closePop()','textbtn'))
  return notice('星露不足（可通过共修升级宝箱或 60 金币兑换）')
 }
 let oldStg = petForm().stage
 N.dew--; N.petXp += 65; N.mood = 100; N.quoteIdx++
 grantGrowth(25, 0)
 fx('win'); havenHub(0)
 if(petForm().stage > oldStg) evolveModal(PET_FORMS[petForm().stage])
 else notice('✨ 星露特训完成！灵宠成长 +65，信使经验 +25')
}
function buyDewTrain(){
 if(P.money < 60) return notice('金币不足 60')
 P.money -= 60; ensureNurture().dew++; closePop(); trainPet()
}
function patPet(){
 let N = ensureNurture(); N.pats++; N.quoteIdx++; N.mood = Math.min(100, N.mood + 3)
 if(N.patDay !== day()){
  N.patDay = day(); N.berries += 2; grantGrowth(15, 0); fx('win')
  havenHub(0); sayPetQuote(); notice('🐾 今日首次抚摸灵宠：云莓 +2，经验 +15！')
 }else{
  save(); fx('tap'); havenHub(0); sayPetQuote()
 }
}
function evolveModal(form){
 fx('win')
 modal('<div class="reward centerNote">'+cap('灵宠华丽进化！')+'<h2>进化为【'+form.name+'】</h2>' +
  '<img src="'+form.img+'" style="width:140px;height:140px;object-fit:contain;margin:10px auto">' +
  '<h3>'+form.title+' · '+form.perk+'</h3><p class="note">'+form.desc+'</p>' +
  btn('太棒了！','closePop()','action shine')+'</div>')
}

// ============================================================================
// TAB 2: 🤝 结伴升级 (Co-op Leveling — LAN Real-Time + WeChat Sync Code + Study Buddy!)
// ============================================================================
function renderBondTab(){
 let N = ensureNurture(), mate = partnerView(), bLv = bondLevel(), bIn = N.bondXp % 120
 let myForm = petForm(), mateForm = PET_FORMS[clamp(mate?.petStage ?? 0, 0, 4)]
 let chests = unclaimedBondLevels()
 return '<div class="coopTreeBox">' +
  '<div class="petStageTop"><span>同心神树 · '+bondTitle(bLv)+'</span><span>共修经验 +'+Math.round((cabinBondMul()-1)*100)+'%</span></div>' +
  '<img class="treeImg" src="tree6.png" alt="同心神树">' +
  '<h2 style="color:#fff4c2;font-size:23px">双人共修 Lv.'+bLv+'</h2>' +
  '<div class="petXpBar"><u style="width:'+Math.min(100, Math.round(bIn/120*100))+'%"></u></div>' +
  '<small style="color:#dffaff">当前共修进度 '+bIn+' / 120 · 我与搭档获得的经验都会汇入同心树共同升级！</small>' +
  '<div class="duoPair">' +
   '<div class="mateCard"><img src="'+myForm.img+'"><b>'+esc(N.name)+'</b><small>Lv.'+rank()+' · '+myForm.name+'</small></div>' +
   '<div class="bondHeart"><span>🤝</span><b>同心</b></div>' +
   (mate ? '<div class="mateCard"><img src="'+mateForm.img+'"><b>'+esc(mate.name)+'</b><small>Lv.'+mate.lv+' · '+mateForm.name+'</small></div>'
         : '<div class="mateCard" onclick="toggleStudyBuddy()"><img src="cat.webp" style="opacity:.6"><b>点击结伴</b><small>联机 / 口令 / 学伴</small></div>') +
  '</div></div>' +
  (chests.length ? '<div class="chestBanner"><div><b>🎁 共修 Lv.'+chests[0]+' 升级补给箱已就绪！</b><small style="display:block">含金币、双方经验、云莓果'+(chests[0]%3===0?'与 1 枚限定星章！':'与星露！')+'</small></div>'+btn('拆开 ('+chests.length+')','claimBondChest()','small active')+'</div>' : '') +
  cap('四种方式 · 和别人一起升级') +
  btn(ic('cloud',20)+' 在线绑定好友 ID · 云端自动共修','onlineFriendModal()','action shine','style="font-size:18px;min-height:50px;margin:8px 0"') +
  btn(ic('team',19)+' 全网匹配 / 局域网实时联机共修','multiplayer()','soft active','style="margin:6px 0"') +
  '<div class="row pair" style="margin-top:6px">' +
   btn(ic('mail',17)+' 生成离线共修口令','exportBondModal()','soft','style="margin:0"') +
   btn(ic('gift',17)+' 导入搭档口令','importBondModal()','soft','style="margin:0"') +
  '</div>' +
  '<div class="line" style="margin-top:8px"><div style="text-align:left"><b>空港学伴陪练（星柠学姐）</b><small style="display:block">暂未连上好友时也能结伴攒共修经验，随时可无缝换绑真人好友</small></div>' +
   btn(N.partner?'已绑真人':N.buddyMode?'陪练中 ✓':'开启陪练','toggleStudyBuddy()','small '+(N.buddyMode&&!N.partner?'active':'')) +
  '</div>' +
  '<p class="note">每升 1 级共修等级可领双人补给箱；每升 2 级额外 +1 天赋星点；每升 3 级额外赠 <b>1 枚星章</b>（加速解锁 18 架限定邮机）！</p>'
}

function claimBondChest(){
 let N = ensureNurture(), list = unclaimedBondLevels()
 if(!list.length) return notice('当前没有待领取的共修宝箱')
 let lv = list[0]
 N.bondClaimed.push(lv)
 let gold = 50 + lv * 12, xp = 35 + lv * 5, berries = 3 + (lv % 2), gotSeal = lv % 3 === 0
 P.money += gold; P.xp += xp; N.mySyncedXp = P.xp; N.berries += berries; N.dew += 1
 if(gotSeal){ saga.bonusSeals = (saga.bonusSeals || 0) + 1; unlockCraft() }
 save(); fx('win'); havenHub(1)
 modal('<div class="reward centerNote">'+cap('双人共修 Lv.'+lv+' 达成！')+'<h2>同心升级大礼包</h2>' +
  '<img src="tree6.png" style="width:120px;height:120px;object-fit:contain;margin:8px auto">' +
  '<p>🪙 金币 +'+gold+'　·　📖 个人经验 +'+xp+'<br>🍓 云莓 +'+berries+'　·　✨ 星露 +1'+(gotSeal?'<br>⭐ <b>额外奖励：限定星章 +1！</b>':'')+'</p>' +
  btn('收下共修奖励','closePop()','action shine')+'</div>')
}

function toggleStudyBuddy(){
 let N = ensureNurture()
 if(N.partner){
  return modal('<h2>当前已绑定真人搭档</h2><p>你正与 <b>'+esc(N.partner.name)+'（Lv.'+N.partner.lv+'）</b> 缔结同心契约！若想更换或切回学伴陪练，可先解绑（已获得的共修等级与奖励全部永久保留）。</p>'+btn('保留当前搭档','closePop()')+btn('解绑并开启学伴陪练','unbindPartner(true)','textbtn'))
 }
 N.buddyMode = !N.buddyMode
 if(N.buddyMode && N.bondXp === 0) N.bondXp = 45
 save(); fx('good'); havenHub(1)
 notice(N.buddyMode ? '已开启「星柠学姐」陪练共修，一起答题升级吧！' : '已暂停学伴陪练')
}
function unbindPartner(enableBuddy = false){
 let N = ensureNurture(); N.partner = null; N.buddyMode = enableBuddy; save(); closePop(); havenHub(1)
 notice('已更新搭档状态，原有共修等级完整保留')
}

// Compact WeChat/Clipboard Remote Co-op Sync Code!
function makeBondPacket(giftBerries = 2){
 let N = ensureNurture(), f = petForm()
 return {
  v: 6,
  uid: N.uid,
  n: N.name.slice(0, 12),
  lv: rank(),
  xp: P.xp,
  pLv: petLevel(),
  pSt: f.stage,
  sk: P.skin,
  bXp: N.bondXp,
  g: giftBerries,
  t: Math.floor(Date.now() / 60000) // minute stamp nonce
 }
}
function encodeBondToken(pkt){
 let json = JSON.stringify(pkt)
 return 'SKY6-' + btoa(unescape(encodeURIComponent(json)))
}
function decodeBondToken(raw){
 let m = String(raw || '').match(/SKY6-[A-Za-z0-9+/=]+/)
 if(!m) return null
 let json = decodeURIComponent(escape(atob(m[0].slice(5))))
 let d = JSON.parse(json)
 if(!d || d.v !== 6 || typeof d.uid !== 'string' || typeof d.xp !== 'number') return null
 return d
}

function exportBondModal(){
 let N = ensureNurture(), pkt = makeBondPacket(2 + Math.floor((N.homes[2]||1)/2))
 let code = encodeBondToken(pkt)
 let shareText = '【云海信使·结伴升级】我是 '+N.name+'（Lv.'+pkt.lv+' · 灵宠'+petForm().name+'），邀你一起备战雅思共修升级，附赠 '+pkt.g+' 颗云莓礼盒！复制本条消息到游戏「养成屋→结伴升级→导入搭档口令」即可同步：'+code
 modal('<div class="row"><h2>生成异地共修口令</h2>'+circ('close','closePop()','关闭')+'</div>' +
  '<p class="note">不在同一 Wi-Fi 也能一起升级！复制下方口令发给微信/QQ 好友，对方导入后即可绑定搭档、合并双方最新学习经验并领取你的云莓礼盒：</p>' +
  '<textarea id="bondOutBox" style="height:105px;font-size:12px">'+esc(shareText)+'</textarea>' +
  btn('一键复制口令发给好友','copyBondToken()','action shine'))
}
function copyBondToken(){
 let box = $('#bondOutBox'); if(!box) return
 box.select()
 navigator.clipboard?.writeText(box.value).then(()=>notice('共修口令已复制，快发给搭档吧！')).catch(()=>{document.execCommand?.('copy');notice('已选中口令，长按即可复制')})
}
function importBondModal(){
 modal('<div class="row"><h2>导入搭档共修口令</h2>'+circ('close','closePop()','关闭')+'</div>' +
  '<p class="note">粘贴好友发来的整段消息或 <code>SKY6-...</code> 口令，系统会自动合并 TA 新增长的学习经验并收下云莓礼盒：</p>' +
  '<textarea id="bondInBox" placeholder="在此粘贴好友发来的共修口令…" style="height:100px;font-size:12px"></textarea>' +
  btn('立即同步并共同升级','applyImportedBond()','action shine'))
}
function applyPartnerSync(d, source = 'token'){
 let N = ensureNurture()
 if(!d || d.uid === N.uid) return {ok:false, msg:'这是你自己的共修口令哦，发给好友导入吧！'}
 let tokenKey = d.uid + '_' + (d.t || 0) + '_' + d.xp
 let oldBondLv = bondLevel()
 let isSame = N.partner && N.partner.uid === d.uid
 let prevPeerXp = isSame ? (N.partner.lastSyncXp ?? d.xp) : Math.max(0, d.xp - 60)
 let peerDelta = clamp(d.xp - prevPeerXp, 0, 5000)
 let addedBond = Math.round((peerDelta + (isSame ? 18 : 65)) * cabinBondMul())
 if(source === 'token' && N.usedTokens.includes(tokenKey)){
  addedBond = 0
 }else{
  if(source === 'token'){ N.usedTokens.push(tokenKey); if(N.usedTokens.length > 40) N.usedTokens.shift() }
  N.bondXp = Math.max(N.bondXp, Math.min((d.bXp || 0), N.bondXp + 600)) + addedBond
 }
 let gift = (source === 'token' && addedBond === 0) ? 0 : clamp(d.g || 2, 1, 6)
 N.berries += gift
 if(gift > 0){ P.xp += 15; N.mySyncedXp = P.xp; N.petXp += 15 }
 N.buddyMode = false
 N.partner = {
  uid: d.uid,
  name: String(d.n || '云海搭档').slice(0, 14),
  lv: clamp(d.lv || 1, 1, 999),
  xp: Math.max(0, d.xp || 0),
  petLv: clamp(d.pLv || 1, 1, 30),
  petStage: clamp(d.pSt || 0, 0, 4),
  skin: clamp(d.sk || 0, 0, 21),
  lastSyncXp: Math.max(0, d.xp || 0),
  syncedAt: Date.now()
 }
 save()
 return {ok:true, addedBond, gift, leveled: bondLevel() > oldBondLv, partner: N.partner}
}
function applyImportedBond(){
 let val = $('#bondInBox')?.value || ''
 let d = decodeBondToken(val)
 if(!d) return notice('未识别到有效的 SKY6 共修口令，请检查粘贴内容')
 let res = applyPartnerSync(d, 'token')
 if(!res.ok) return notice(res.msg)
 fx('win'); closePop(); havenHub(1)
 notice('🤝 已与【'+res.partner.name+'】同步！共修经验 +'+res.addedBond+(res.gift?'，收下云莓 +'+res.gift:''))
}

// ============================================================================
// TAB 3: 🌟 天赋与家园 (4-Branch Pilot Talent Tree & 3 Sky Island Facilities!)
// ============================================================================
function renderTalentHomeTab(){
 let N = ensureNurture(), fPts = freeTalentPoints(), harv = pendingOrchard()
 return '<div class="chestBanner" style="background:linear-gradient(90deg,#e6faf3,#c6f2e2);border-color:#4ec29f;color:#0c5742">' +
  '<div style="text-align:left"><b>🌱 云莓果园收成（已累积 '+harv.mins+' 分钟）</b><small style="display:block">可收获：🍓 云莓 +'+harv.berries+'　·　🪙 金币 +'+harv.coins+'</small></div>' +
  '<div class="row" style="gap:5px">' +
   (N.sunDay!==day()?btn('☀️ 催熟','sunRipen()','hintBtn'):'') +
   btn('收获','harvestOrchard()','small active','style="min-width:58px"'+(harv.berries<1&&harv.coins<3?' disabled':'')) +
  '</div></div>' +
  '<div class="row">'+cap('信使四大天赋树（可用 '+fPts+' 点）')+(spentTalentPoints()>0?btn('重置','resetTalents()','textbtn','style="width:auto;min-height:28px;margin:0;font-size:12.5px"'):'')+'</div>' +
  PILOT_TALENTS.map(([ico, name, desc], i) => {
   let lv = N.talents[i] || 0
   return '<div class="talentRow"><b class="disc d'+(i+1)+'">'+ic(ico,21)+'</b>' +
    '<div class="grow" style="text-align:left"><b>'+name+' <small>Lv.'+lv+'/5</small></b><small style="display:block;color:#526e86">'+desc+'</small>' +
    '<div class="talDots">'+[1,2,3,4,5].map(k=>'<i class="'+(lv>=k?'on':'')+'"></i>').join('')+'</div></div>' +
    btn(lv>=5?'已满级':'+1 升级','upgradeTalent('+i+')','small '+(lv<5&&fPts>0?'active':''),lv>=5||fPts<=0?'disabled':'') +
   '</div>'
  }).join('') +
  cap('云岛三大家园设施') +
  SKY_HOMES.map(([ico, name, costs, desc], i) => {
   let lv = N.homes[i] || 1, nextCost = costs[lv] || 0
   return '<div class="homeFac"><b class="disc d'+((i+2)%4+1)+'">'+ic(ico,21)+'</b>' +
    '<div class="grow" style="text-align:left"><b>'+name+' <small>Lv.'+lv+'/5</small></b><small style="display:block;color:#526e86">'+desc+'</small></div>' +
    btn(lv>=5?'已满级':ic('coin',15)+nextCost,'upgradeHome('+i+')','small '+(lv<5&&P.money>=nextCost?'active':''),lv>=5?'disabled':'') +
   '</div>'
  }).join('') +
  '<p class="note">信使每升 1 级或双人共修每升 2 级，均可自动获得 1 点免费天赋星点！</p>'
}

function harvestOrchard(){
 let N = ensureNurture(), h = pendingOrchard()
 if(h.berries < 1 && h.coins < 3) return notice('果园正在生长中，稍后再来或点「☀️ 催熟」立即收获')
 N.berries += h.berries; P.money += h.coins; N.harvestAt = Date.now()
 grantGrowth(10, 0); fx('coin'); havenHub(2)
 notice('🌱 果园丰收：🍓 云莓 +'+h.berries+'，🪙 金币 +'+h.coins+'！')
}
function sunRipen(){
 let N = ensureNurture()
 if(N.sunDay === day()) return notice('今日已使用过免费阳光催熟啦')
 N.sunDay = day(); N.berries += 4 + (N.homes[0]||1); N.dew += 1; P.money += 35
 grantGrowth(18, 0); fx('win'); havenHub(2)
 notice('☀️ 阳光催熟大丰收：云莓 +'+(4+(N.homes[0]||1))+'、星露 +1、金币 +35！')
}
function upgradeTalent(i){
 let N = ensureNurture()
 if(freeTalentPoints() <= 0) return notice('可用天赋点不足，去答题或与好友共修升级即可获得！')
 if((N.talents[i]||0) >= 5) return
 N.talents[i] = (N.talents[i]||0) + 1; save(); fx('good'); havenHub(2)
 notice('🌟 【'+PILOT_TALENTS[i][1]+'】已升至 Lv.'+N.talents[i]+'！')
}
function resetTalents(){
 let N = ensureNurture(); N.talents = [0,0,0,0]; save(); fx('tap'); havenHub(2)
 notice('已免费重置全部天赋点，可重新自由分配')
}
function upgradeHome(i){
 let N = ensureNurture(), lv = N.homes[i] || 1
 if(lv >= 5) return
 let cost = SKY_HOMES[i][2][lv]
 if(P.money < cost) return notice('还差 '+(cost - P.money)+' 金币升级【'+SKY_HOMES[i][1]+'】')
 P.money -= cost; N.homes[i] = lv + 1; grantGrowth(20, 0); fx('win'); havenHub(2)
 notice('🏠 【'+SKY_HOMES[i][1]+'】已升级至 Lv.'+(lv+1)+'！')
}

function renamePilotModal(){
 let N = ensureNurture()
 modal('<div class="row"><h2>设置信使昵称</h2>'+circ('close','closePop()','关闭')+'</div>' +
  '<p class="note">设置你的专属代号，在局域网联机共修与异地共修口令中都会展示给搭档：</p>' +
  '<input id="pilotNameIn" type="text" maxlength="12" value="'+esc(N.name)+'" placeholder="输入 1~12 字昵称" style="width:100%;padding:10px 12px;border-radius:12px;border:1.5px solid #b5d5e2;background:#fff;margin:8px 0">' +
  btn('保存昵称','savePilotName()','action shine'))
}
function savePilotName(){
 let v = ($('#pilotNameIn')?.value || '').trim()
 if(!v) return notice('请输入有效的信使昵称')
 ensureNurture().name = v.slice(0, 12); save(); fx('good'); closePop()
 if(current === 'haven') havenHub(havenTab); else if(current === 'home') home()
 notice('昵称已更新为：'+ensureNurture().name)
}
