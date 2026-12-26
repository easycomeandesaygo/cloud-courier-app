'use strict';
// Cloud Courier 9.0: 3D Sky Bastion Clash (3D 云城争霸)
// Integrates Clash-of-Clans 3D Base Building (Memorize Words to Construct & Upgrade),
// 3D Raid Siege (Rapid Word Recognition to Deploy 3D Troops, Cast Spells & Loot Gold/Elixir),
// and 3D Wave Tower Defense — fully powered by the user's chosen CET-4 / CET-6 / IELTS Exam Book!

const CLASH_GRID = 10
const CLASH_CELL = 1.24
const CLASH_HALF = (CLASH_GRID - 1) * CLASH_CELL * 0.5

const CLASH_BLD = {
 hall:     {name:'云海主堡', icon:'🏰', kind:'core',    maxLv:10, baseHp:1600, gold:0,   elx:0,   words:3, unlockTh:1, cap:[1,1,1,1,1,1,1,1,1,1], desc:'云城核心枢纽！提升主堡等级可解锁更多防御塔、高级兵种与资源上限。'},
 mine:     {name:'星币金矿', icon:'🪙', kind:'econ',    maxLv:10, baseHp:560,  gold:60,  elx:40,  words:2, unlockTh:1, cap:[1,2,2,3,3,3,4,4,4,4], rate:28, desc:'随时间自动开采云海金币，升级后大幅提升每小时金币产量与储量。'},
 elixir:   {name:'圣水采集器', icon:'💜', kind:'econ',  maxLv:10, baseHp:560,  gold:60,  elx:40,  words:2, unlockTh:1, cap:[1,2,2,3,3,3,4,4,4,4], rate:32, desc:'汲取浮岛星露提炼紫晶圣水，用于训练攻城部队与释放词咒。'},
 vault:    {name:'皇家金库', icon:'🏦', kind:'econ',    maxLv:10, baseHp:950,  gold:100, elx:80,  words:2, unlockTh:1, cap:[1,1,2,2,2,2,2,3,3,3], desc:'加固宝库并提升圣水与金币容量上限，在防守战中保护 25% 资源免遭掠夺。'},
 barracks: {name:'云翼兵营', icon:'⚔️', kind:'army',    maxLv:10, baseHp:780,  gold:90,  elx:90,  words:3, unlockTh:1, cap:[1,1,1,2,2,2,2,2,2,2], desc:'升级兵营可解锁疾风弩手、雷霆爆破兵与苍穹圣龙，并全面强化出战兵种属性！'},
 lab:      {name:'星辉实验室', icon:'🔬', kind:'army',  maxLv:10, baseHp:760,  gold:110, elx:110, words:3, unlockTh:1, cap:[1,1,1,1,1,1,1,1,1,1], desc:'兵种与词咒科技中心！通过背单词将四大 3D 兵团与陨星词咒研发升星至 ★5 传奇阶！'},
 cannon:   {name:'重装加农炮', icon:'🗼', kind:'def',   maxLv:10, baseHp:720,  gold:100, elx:40,  words:2, unlockTh:1, cap:[1,2,2,3,3,4,4,4,5,5], range:4.4, atk:56, cd:1.05, air:false, desc:'360°旋转双管黄铜火炮，对地面攻城部队造成高额单体穿甲伤害。'},
 archer:   {name:'疾风箭塔', icon:'🏹', kind:'def',     maxLv:10, baseHp:640,  gold:90,  elx:60,  words:2, unlockTh:1, cap:[1,2,2,3,3,4,4,4,5,5], range:5.5, atk:42, cd:0.78, air:true,  desc:'高耸入云的警戒哨塔，超远射程快速连射，可同时对地与对空迎击飞龙！'},
 tesla:    {name:'雷暴电磁塔', icon:'⚡', kind:'def',   maxLv:10, baseHp:680,  gold:140, elx:110, words:3, unlockTh:2, cap:[0,1,2,2,3,3,3,4,4,4], range:4.7, atk:64, cd:1.15, air:true,  chain:2, desc:'悬浮紫晶棱镜释放连锁闪电，每次攻击可弹射电击 2 个地面或空中目标！'},
 mortar:   {name:'烈焰迫击炮', icon:'🔥', kind:'def',   maxLv:10, baseHp:820,  gold:160, elx:120, words:3, unlockTh:2, cap:[0,1,1,2,2,2,3,3,3,3], range:6.2, atk:85, cd:2.05, air:false, splash:1.65, desc:'抛射高空3D弧线熔岩炮弹，落地炸开大范围烈焰冲击波，成群敌军克星！'},
 wall:     {name:'辉石城墙', icon:'🧱', kind:'wall',    maxLv:10, baseHp:1350, gold:30,  elx:20,  words:1, unlockTh:1, cap:[4,6,8,10,12,14,16,16,18,20], desc:'坚固的浮空辉石壁垒，阻挡地面敌军推进，为后排防御塔争取充足输出时间。'}
}

const CLASH_TROOPS = [
 {key:'knight', name:'铁甲猫卫', icon:'🛡️', unlockLv:1, hp:390, atk:54, range:0.95, spd:1.75, cd:0.85, fly:false, pref:'any', desc:'高血量重甲前排，吸引防御塔火力'},
 {key:'ranger', name:'疾风弩手', icon:'🏹', unlockLv:1, hp:210, atk:62, range:3.35, spd:2.0,  cd:0.75, fly:false, pref:'any', desc:'远程高频输出，隔墙射击敌方建筑'},
 {key:'bomber', name:'爆破奇兵', icon:'💣', unlockLv:2, hp:250, atk:96, range:1.35, spd:2.15, cd:1.10, fly:false, pref:'def', wallMul:3.2, desc:'优先突袭防御塔，对城墙造成3.2倍爆破伤害'},
 {key:'dragon', name:'苍穹圣龙', icon:'🐉', unlockLv:3, hp:540, atk:88, range:2.65, spd:2.25, cd:0.95, fly:true,  pref:'def', splash:1.1, desc:'无视城墙飞越地形，喷吐星焰范围灼烧'}
]

const RIVAL_NAMES = [
 ['青铜前哨 · 风车哨站', 1, 210],
 ['白银飞翼 · 翡翠云堡', 2, 420],
 ['黄金领航 · 齿轮要塞', 3, 680],
 ['铂金王牌 · 雷霆星城', 4, 960],
 ['星耀宗师 · 赤焰帝都', 5, 1280],
 ['苍穹传奇 · 曜金圣殿', 6, 1650]
]

function ensureClash(){
 const def = {
  elixir: 480,
  trophies: 200,
  raidsWon: 0,
  defWon: 0,
  wordsUpgraded: 0,
  nextId: 14,
  lastMine: Date.now() - 1800000,
  tech: {knight:1, ranger:1, bomber:1, dragon:1, spell:1},
  localAtkLogs: [],
  localDefLogs: [
   {id:901, attackerName:'暗影飞艇团·雷恩', stars:1, pct:54, gold:0, elx:0, revenged:false, attackerBuildings:[['hall',2,4,4],['vault',2,4,3],['mine',2,2,4],['elixir',2,6,4],['cannon',2,3,5],['archer',2,5,3],['tesla',1,5,5],['wall',2,3,3],['wall',2,6,3],['wall',2,3,6]]},
   {id:902, attackerName:'赤焰掠夺者·凯撒', stars:2, pct:72, gold:0, elx:0, revenged:false, attackerBuildings:[['hall',3,4,4],['vault',3,4,2],['mine',3,2,4],['elixir',3,6,4],['cannon',3,3,5],['archer',3,5,3],['tesla',2,5,5],['mortar',2,3,4],['wall',3,3,3],['wall',3,5,2],['wall',3,2,5]]}
  ],
  buildings: [
   {id:1,  type:'hall',     lv:1, gx:4, gz:4},
   {id:2,  type:'mine',     lv:1, gx:2, gz:4},
   {id:3,  type:'elixir',   lv:1, gx:6, gz:4},
   {id:4,  type:'vault',    lv:1, gx:4, gz:2},
   {id:5,  type:'barracks', lv:1, gx:4, gz:6},
   {id:13, type:'lab',      lv:1, gx:2, gz:6},
   {id:6,  type:'cannon',   lv:1, gx:3, gz:5},
   {id:7,  type:'archer',   lv:1, gx:5, gz:3},
   {id:8,  type:'tesla',    lv:1, gx:5, gz:5},
   {id:9,  type:'wall',     lv:1, gx:3, gz:3},
   {id:10, type:'wall',     lv:1, gx:6, gz:3},
   {id:11, type:'wall',     lv:1, gx:3, gz:6},
   {id:12, type:'wall',     lv:1, gx:6, gz:6}
  ]
 }
 if(!P.clash || typeof P.clash !== 'object' || !Array.isArray(P.clash.buildings)) P.clash = JSON.parse(JSON.stringify(def))
 else {
  for(let k of Object.keys(def)) if(P.clash[k] === undefined) P.clash[k] = JSON.parse(JSON.stringify(def[k]))
 }
 return P.clash
}
function clashLabLv(){
 let arr = ensureClash().buildings.filter(b => b.type === 'lab')
 return arr.length ? Math.max(...arr.map(b => b.lv)) : 0
}
function clashTechStar(key){
 let t = ensureClash().tech || {}
 return clamp(t[key] || 1, 1, 5)
}

function clashHallLv(blds = ensureClash().buildings){
 let h = blds.find(b => b.type === 'hall')
 return h ? h.lv : 1
}
function clashBarracksLv(){
 let arr = ensureClash().buildings.filter(b => b.type === 'barracks')
 return arr.length ? Math.max(...arr.map(b => b.lv)) : 1
}
function clashMaxElixir(){
 let C = ensureClash(), th = clashHallLv(C.buildings)
 let vSum = C.buildings.filter(b => b.type === 'vault' || b.type === 'elixir').reduce((s, b) => s + b.lv * 260, 0)
 return 800 + th * 450 + vSum
}
function bldMaxHp(type, lv){
 let meta = CLASH_BLD[type] || CLASH_BLD.wall
 return Math.round(meta.baseHp * (1 + (lv - 1) * 0.28))
}
function bldAtk(type, lv){
 let meta = CLASH_BLD[type]
 return meta?.atk ? Math.round(meta.atk * (1 + (lv - 1) * 0.24)) : 0
}
function bldUpgradeCost(type, nextLv){
 let meta = CLASH_BLD[type]
 if(type === 'hall') return {gold: 160 * nextLv, elx: 120 * nextLv, words: Math.min(5, 2 + Math.ceil(nextLv / 2))}
 return {
  gold: Math.round((meta.gold || 60) * (0.8 + nextLv * 0.55)),
  elx:  Math.round((meta.elx  || 40) * (0.8 + nextLv * 0.55)),
  words: Math.min(5, (meta.words || 2) + (nextLv >= 4 ? 1 : 0))
 }
}
function pendingMineYield(){
 let C = ensureClash(), hrs = clamp((Date.now() - (C.lastMine || Date.now())) / 3600000, 0, 8)
 let gRate = C.buildings.filter(b => b.type === 'mine').reduce((s, b) => s + 90 + b.lv * 45, 40)
 let eRate = C.buildings.filter(b => b.type === 'elixir').reduce((s, b) => s + 110 + b.lv * 50, 50)
 return {gold: Math.floor(gRate * hrs), elx: Math.floor(eRate * hrs)}
}

function gridToWorld(gx, gz){
 return {x: gx * CLASH_CELL - CLASH_HALF, z: gz * CLASH_CELL - CLASH_HALF}
}
function worldToGrid(wx, wz){
 return {
  gx: clamp(Math.round((wx + CLASH_HALF) / CLASH_CELL), 0, CLASH_GRID - 1),
  gz: clamp(Math.round((wz + CLASH_HALF) / CLASH_CELL), 0, CLASH_GRID - 1)
 }
}

// ============================================================================
// Persistent Single-Context 3D WebGL Renderer + Automatic 2.5D Fallback
// ============================================================================
let clash3D = {
 renderer: null,
 webglOk: false,
 cv: null,
 scene: null,
 camera: null,
 raycaster: null,
 animId: 0,
 mode: 'village', // 'village' | 'scout' | 'raid' | 'defend'
 editLayout: false,
 placingType: null,
 selectedId: 1,
 camYaw: 0.76,
 camPitch: 0.74,
 camDist: 14.8,
 lastTime: 0,
 t: 0,
 bldMeshes: new Map(),
 unitMeshes: new Map(),
 fxMeshes: [],
 popups: [],
 petMesh: null,
 petCd: 1.2,
 tileHighlight: null,
 dropFlagMesh: null,
 clouds: [],
 battle: null,
 trial: null
}

function stopClashLoop(){
 if(clash3D.animId){ cancelAnimationFrame(clash3D.animId); clash3D.animId = 0 }
}

// Hook into page navigation so leaving 'clash' always pauses the 3D loop cleanly
;(function hookClashPageLifecycle(){
 const origPage = window.page
 if(typeof origPage === 'function' && !window._clashHooked){
  window._clashHooked = true
  window.page = function(name, html, back, bg){
   if(name !== 'clash') stopClashLoop()
   return origPage.call(this, name, html, back, bg)
  }
 }
})()

function ensureClashRenderer(stageEl){
 let w = Math.max(300, stageEl.clientWidth || 360), h = Math.max(460, stageEl.clientHeight || 740)
 if(!clash3D.cv){
  clash3D.cv = document.createElement('canvas')
  clash3D.cv.id = 'clashCv'
  if(window.THREE){
   try{
    let r = new THREE.WebGLRenderer({canvas: clash3D.cv, antialias: true, alpha: true, powerPreference: 'high-performance'})
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
    r.shadowMap.enabled = true
    if(THREE.PCFSoftShadowMap) r.shadowMap.type = THREE.PCFSoftShadowMap
    clash3D.renderer = r
    clash3D.raycaster = new THREE.Raycaster()
    clash3D.webglOk = true
   }catch(e){
    // Recreate clean 2D canvas if WebGL context failed
    clash3D.cv = document.createElement('canvas')
    clash3D.cv.id = 'clashCv'
    clash3D.webglOk = false
   }
  }
 }
 if(clash3D.cv.parentNode !== stageEl) stageEl.prepend(clash3D.cv)
 if(clash3D.webglOk){
  clash3D.renderer.setSize(w, h, false)
  if(!clash3D.camera) clash3D.camera = new THREE.PerspectiveCamera(42, w / h, 0.5, 90)
  clash3D.camera.aspect = w / h
  clash3D.camera.updateProjectionMatrix()
 } else {
  let dpr = Math.min(2, window.devicePixelRatio || 1)
  clash3D.cv.width = w * dpr; clash3D.cv.height = h * dpr
 }
 bindClashPointer(clash3D.cv)
}

function updateClashCamera(){
 if(!clash3D.webglOk || !clash3D.camera) return
 let d = clash3D.camDist, p = clash3D.camPitch, y = clash3D.camYaw
 clash3D.camera.position.set(
  Math.cos(p) * Math.sin(y) * d,
  Math.sin(p) * d,
  Math.cos(p) * Math.cos(y) * d
 )
 clash3D.camera.lookAt(0, 0.35, 0.4)
}

// ============================================================================
// Procedural 3D Sky Island, 10 Multi-Level 3D Buildings & 3D Troops
// ============================================================================
function mat3(color, rough = 0.55, metal = 0.12, extra = {}){
 return new THREE.MeshStandardMaterial({color, roughness: rough, metalness: metal, flatShading: true, ...extra})
}

function buildClashScene(buildingsList){
 if(!clash3D.webglOk) return
 let scene = new THREE.Scene()
 clash3D.scene = scene
 clash3D.bldMeshes.clear()
 clash3D.unitMeshes.clear()
 clash3D.fxMeshes = []
 clash3D.clouds = []

 // Warm Clash sunlight + sky hemisphere light
 let hemi = new THREE.HemisphereLight(0xdff4ff, 0x3b6e4c, 0.78)
 scene.add(hemi)
 let sun = new THREE.DirectionalLight(0xfff4d2, 1.05)
 sun.position.set(9, 15, 8)
 sun.castShadow = true
 sun.shadow.mapSize.width = 1024; sun.shadow.mapSize.height = 1024
 sun.shadow.camera.left = -10; sun.shadow.camera.right = 10
 sun.shadow.camera.top = 10; sun.shadow.camera.bottom = -10
 scene.add(sun)

 // 1. 3D Floating Sky Island Platform + Checkerboard Meadow + Rocky Cliff Underside
 let boardW = CLASH_GRID * CLASH_CELL + 0.7
 let rim = new THREE.Mesh(new THREE.BoxGeometry(boardW + 0.5, 0.55, boardW + 0.5), mat3(0xd8b47c, 0.7))
 rim.position.y = -0.32; rim.receiveShadow = true; scene.add(rim)

 // Tapered low-poly floating rock underside
 let rock1 = new THREE.Mesh(new THREE.CylinderGeometry((boardW + 0.3) * 0.68, 2.2, 3.4, 9), mat3(0x6e5a4f, 0.85))
 rock1.position.y = -2.2; scene.add(rock1)
 let rock2 = new THREE.Mesh(new THREE.ConeGeometry(2.3, 2.4, 7), mat3(0x52423a, 0.9))
 rock2.rotation.x = Math.PI; rock2.position.y = -4.6; scene.add(rock2)

 // Waterfall ribbon on front-right cliff edge
 let wf = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.8, 0.18), mat3(0x67e8f9, 0.2, 0.1, {transparent:true, opacity:0.78}))
 wf.position.set(boardW * 0.32, -2.0, boardW * 0.5 + 0.22); scene.add(wf)

 // 10x10 Checkerboard 3D Grass Tiles
 let tileGeo = new THREE.BoxGeometry(CLASH_CELL - 0.04, 0.14, CLASH_CELL - 0.04)
 let mGrassA = mat3(0x62cb5c, 0.75), mGrassB = mat3(0x52b94e, 0.75)
 let tileGroup = new THREE.Group()
 for(let gx = 0; gx < CLASH_GRID; gx++){
  for(let gz = 0; gz < CLASH_GRID; gz++){
   let tMesh = new THREE.Mesh(tileGeo, (gx + gz) % 2 === 0 ? mGrassA : mGrassB)
   let wp = gridToWorld(gx, gz)
   tMesh.position.set(wp.x, -0.02, wp.z)
   tMesh.receiveShadow = true
   tMesh.userData = {isTile: true, gx, gz}
   tileGroup.add(tMesh)
  }
 }
 scene.add(tileGroup)
 clash3D.tileGroup = tileGroup

 // Glowing 3D Selection Ring
 let ringGeo = new THREE.RingGeometry(0.46, 0.60, 28)
 let ringMat = new THREE.MeshBasicMaterial({color: 0xffe047, side: THREE.DoubleSide})
 let hl = new THREE.Mesh(ringGeo, ringMat)
 hl.rotation.x = -Math.PI / 2; hl.position.y = 0.08; hl.visible = false
 scene.add(hl); clash3D.tileHighlight = hl

 // 3D Red/Gold Raid Drop Beacon Flag
 let flagGrp = new THREE.Group()
 let pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.35, 8), mat3(0xfef08a, 0.3, 0.5))
 pole.position.y = 0.68; flagGrp.add(pole)
 let pennant = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.55, 3), mat3(0xef4444, 0.4))
 pennant.rotation.z = -Math.PI / 2; pennant.position.set(0.22, 1.15, 0); flagGrp.add(pennant)
 let beaconRing = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.52, 24), new THREE.MeshBasicMaterial({color:0xf97316, side:THREE.DoubleSide}))
 beaconRing.rotation.x = -Math.PI / 2; beaconRing.position.y = 0.07; flagGrp.add(beaconRing)
 flagGrp.visible = false; scene.add(flagGrp); clash3D.dropFlagMesh = flagGrp

 // Drifting 3D Low-Poly Clouds around the Sky Island
 let cloudMat = mat3(0xffffff, 0.9, 0, {transparent:true, opacity:0.86})
 for(let i = 0; i < 6; i++){
  let cg = new THREE.Group()
  let p1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65), cloudMat)
  let p2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.48), cloudMat); p2.position.set(0.55, -0.1, 0.1)
  let p3 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45), cloudMat); p3.position.set(-0.5, -0.12, -0.1)
  cg.add(p1, p2, p3)
  let ang = (i / 6) * Math.PI * 2, rad = 8.6 + (i % 2) * 1.4
  cg.userData = {ang, rad, y: -0.6 + (i % 3) * 0.55, spd: 0.07 + (i % 3) * 0.02}
  scene.add(cg); clash3D.clouds.push(cg)
 }

 // Populate all 3D Buildings & 3D Spirit Pet Guardian!
 clash3D.popups = []
 for(let b of buildingsList) addOrRefreshBuildingMesh(b)
 clash3D.petMesh = create3DSpiritPetModel()
 if(clash3D.petMesh) scene.add(clash3D.petMesh)
 refreshSelectionRing()
}

function create3DSpiritPetModel(){
 if(!window.THREE) return null
 let stg = typeof petForm === 'function' ? petForm().stage : 0
 let cols = [0xf8fafc, 0x38bdf8, 0xf59e0b, 0x0ea5e9, 0xfacc15]
 let col = cols[clamp(stg, 0, 4)]
 let g = new THREE.Group()
 let core = new THREE.Mesh(new THREE.SphereGeometry(0.22 + stg * 0.02, 12, 10), mat3(col, 0.25, 0.2, {emissive: col, emissiveIntensity: 0.28}))
 g.add(core)
 let crown = new THREE.Mesh(new THREE.OctahedronGeometry(0.11), mat3(0xfef08a, 0.15, 0.4))
 crown.position.y = 0.28; g.add(crown)
 let wMat = mat3(stg >= 4 ? 0xfde047 : 0xe0f2fe, 0.25, 0.1, {side: THREE.DoubleSide})
 let wL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.035, 0.2), wMat); wL.position.set(-0.24, 0.05, 0); g.add(wL)
 let wR = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.035, 0.2), wMat); wR.position.set(0.24, 0.05, 0); g.add(wR)
 g.userData = {wingL: wL, wingR: wR, stage: stg}
 g.position.set(0.7, 2.05, 0.7)
 return g
}

function spawnClashPopup(wx, wy, wz, txt, cls = 'dmg'){
 clash3D.popups.push({wx, wy, wz, txt, cls, life: 0.9, maxLife: 0.9})
 if(clash3D.popups.length > 18) clash3D.popups.shift()
}

function projectToOverlay(wx, wy, wz, w, h){
 if(clash3D.webglOk && clash3D.camera && window.THREE){
  let v = new THREE.Vector3(wx, wy, wz).project(clash3D.camera)
  if(v.z > 1) return null
  return [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h]
 }
 return null
}

function updateClashOverlay(dt){
 let ov = $('#clashOverlay'), cv = clash3D.cv
 if(!ov || !cv) return
 let w = cv.clientWidth || 360, h = cv.clientHeight || 800
 let html = ''

 if(clash3D.mode === 'village'){
  let C = ensureClash(), yInfo = pendingMineYield()
  let readyG = yInfo.gold >= 10, readyE = yInfo.elx >= 10
  for(let b of C.buildings){
   let showSel = b.id === clash3D.selectedId, isHall = b.type === 'hall'
   let isReadyMine = (b.type === 'mine' && readyG) || (b.type === 'elixir' && readyE)
   if(!showSel && !isHall && !isReadyMine) continue
   let wp = gridToWorld(b.gx, b.gz), pt = projectToOverlay(wp.x, isHall ? 1.45 : 1.05, wp.z, w, h)
   if(!pt) continue
   html += '<div class="cBldTag" style="left:' + pt[0].toFixed(1) + 'px;top:' + pt[1].toFixed(1) + 'px">' +
    (isReadyMine ? '<span class="harvestBub" onclick="collectClashMines()">' + (b.type === 'mine' ? '🪙 收金' : '💜 收圣水') + '</span>' : '') +
    ((showSel || isHall) ? '<span>' + CLASH_BLD[b.type].icon + ' ' + CLASH_BLD[b.type].name + ' Lv.' + b.lv + '</span>' : '') +
   '</div>'
  }
 } else if(clash3D.battle){
  let b = clash3D.battle
  for(let tb of b.buildings){
   if(tb.dead) continue
   let isHall = tb.type === 'hall', hurt = tb.hp < tb.maxHp
   if(!isHall && !hurt) continue
   let wp = gridToWorld(tb.gx, tb.gz), pt = projectToOverlay(wp.x, isHall ? 1.5 : 1.05, wp.z, w, h)
   if(!pt) continue
   let pct = clamp(Math.round((tb.hp / tb.maxHp) * 100), 0, 100)
   let barCls = pct < 30 ? 'low' : pct < 65 ? 'mid' : ''
   html += '<div class="cBldTag" style="left:' + pt[0].toFixed(1) + 'px;top:' + pt[1].toFixed(1) + 'px">' +
    (isHall ? '<span>🏰 主堡 Lv.' + tb.lv + '</span>' : '') +
    '<div class="cHpTrack"><u class="' + barCls + '" style="width:' + pct + '%"></u></div></div>'
  }
  for(let u of b.units){
   if(u.dead || (!u.boss && !u.elite && u.hp >= u.maxHp)) continue
   let pt = projectToOverlay(u.wx, u.fly ? 2.15 : 1.05, u.wz, w, h)
   if(!pt) continue
   let pct = clamp(Math.round((u.hp / u.maxHp) * 100), 0, 100)
   html += '<div class="cBldTag" style="left:' + pt[0].toFixed(1) + 'px;top:' + pt[1].toFixed(1) + 'px">' +
    (u.boss ? '<span>👹 首领战舰</span>' : '') +
    '<div class="cHpTrack" style="width:32px"><u class="' + (pct < 35 ? 'low' : '') + '" style="width:' + pct + '%"></u></div></div>'
  }
 }

 for(let i = clash3D.popups.length - 1; i >= 0; i--){
  let p = clash3D.popups[i]
  p.life -= dt; p.wy += dt * 0.95
  if(p.life <= 0){ clash3D.popups.splice(i, 1); continue }
  let pt = projectToOverlay(p.wx, p.wy, p.wz, w, h)
  if(!pt) continue
  let op = clamp(p.life / 0.35, 0, 1).toFixed(2)
  html += '<div class="cFloatNum ' + p.cls + '" style="left:' + pt[0].toFixed(1) + 'px;top:' + pt[1].toFixed(1) + 'px;opacity:' + op + '">' + esc(p.txt) + '</div>'
 }
 ov.innerHTML = html
}

function create3DBuildingModel(b){
 let g = new THREE.Group()
 let lv = b.lv || 1, sc = 1 + Math.min(0.38, (lv - 1) * 0.045)
 let goldTrim = lv >= 3 ? 0xfacc15 : 0xd97706
 let stoneMat = mat3(lv >= 5 ? 0xe2e8f0 : 0xcbd5e1, 0.65)
 let woodMat = mat3(0x92400e, 0.75)
 let goldMat = mat3(goldTrim, 0.3, 0.55)

 // Base plinth
 if(b.type !== 'wall'){
  let base = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.14, 1.04), mat3(0x94a3b8, 0.7))
  base.position.y = 0.07; base.castShadow = true; base.receiveShadow = true; g.add(base)
 }

 if(b.type === 'hall'){
  let keep = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.72 * sc, 0.92), stoneMat)
  keep.position.y = 0.14 + 0.36 * sc; keep.castShadow = true; g.add(keep)
  let roof = new THREE.Mesh(new THREE.ConeGeometry(0.76, 0.62, 4), mat3(0x1d4ed8, 0.45))
  roof.rotation.y = Math.PI / 4; roof.position.y = 0.14 + 0.72 * sc + 0.31; roof.castShadow = true; g.add(roof)
  for(let [dx, dz] of [[-0.4, -0.4],[0.4, -0.4],[-0.4, 0.4],[0.4, 0.4]]){
   let tw = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.86 * sc, 8), stoneMat)
   tw.position.set(dx, 0.14 + 0.43 * sc, dz); tw.castShadow = true; g.add(tw)
   let cap = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.26, 8), goldMat)
   cap.position.set(dx, 0.14 + 0.86 * sc + 0.13, dz); g.add(cap)
  }
  if(lv >= 2){
   let gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.16), mat3(0xfef08a, 0.15, 0.4, {emissive:0xf59e0b, emissiveIntensity:0.45}))
   gem.position.y = 0.14 + 0.72 * sc + 0.74; g.add(gem); g.userData.spinPart = gem
  }
 } else if(b.type === 'mine'){
  let hut = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.48 * sc, 0.72), woodMat)
  hut.position.y = 0.14 + 0.24 * sc; hut.castShadow = true; g.add(hut)
  let wheel = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.055, 6, 12), goldMat)
  wheel.position.set(0, 0.48 * sc + 0.2, 0.4); g.add(wheel); g.userData.wheelPart = wheel
  for(let [ox, oz] of [[-0.22, 0.25],[0.2, 0.28],[0, 0.32]]){
   let ore = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12), goldMat)
   ore.position.set(ox, 0.22, oz); g.add(ore)
  }
 } else if(b.type === 'elixir'){
  let ringB = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.45, 0.14, 14), goldMat)
  ringB.position.y = 0.21; g.add(ringB)
  let glass = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.72 * sc, 14), mat3(0xf5d0fe, 0.15, 0.1, {transparent:true, opacity:0.48}))
  glass.position.y = 0.26 + 0.36 * sc; g.add(glass)
  let core = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), mat3(0xd946ef, 0.2, 0.2, {emissive:0xc026d3, emissiveIntensity:0.55}))
  core.position.y = 0.26 + 0.32 * sc; g.add(core); g.userData.bobPart = core; g.userData.bobBase = core.position.y
  let topCap = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.25, 14), goldMat)
  topCap.position.y = 0.26 + 0.72 * sc + 0.12; g.add(topCap)
 } else if(b.type === 'vault'){
  let box = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.56 * sc, 0.86), mat3(0x334155, 0.4, 0.6))
  box.position.y = 0.14 + 0.28 * sc; box.castShadow = true; g.add(box)
  let dome = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), goldMat)
  dome.position.y = 0.14 + 0.56 * sc; g.add(dome)
 } else if(b.type === 'barracks'){
  let hall = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.54 * sc, 0.82), stoneMat)
  hall.position.y = 0.14 + 0.27 * sc; hall.castShadow = true; g.add(hall)
  let roof = new THREE.Mesh(new THREE.ConeGeometry(0.68, 0.46, 4), mat3(0xdc2626, 0.5))
  roof.rotation.y = Math.PI / 4; roof.position.y = 0.14 + 0.54 * sc + 0.23; g.add(roof)
  let sword = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.52, 0.04), goldMat)
  sword.position.set(0, 0.14 + 0.54 * sc + 0.52, 0); g.add(sword)
 } else if(b.type === 'lab'){
  let cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.48 * sc, 14), mat3(0x312e81, 0.4, 0.35))
  cyl.position.y = 0.14 + 0.24 * sc; cyl.castShadow = true; g.add(cyl)
  let dome = new THREE.Mesh(new THREE.SphereGeometry(0.40, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat3(0xc4b5fd, 0.2, 0.2, {transparent:true, opacity:0.72}))
  dome.position.y = 0.14 + 0.48 * sc; g.add(dome)
  let arm = new THREE.Group(); arm.position.y = 0.14 + 0.48 * sc + 0.48
  let r1 = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.028, 6, 18), goldMat); r1.rotation.x = 0.7; arm.add(r1)
  let r2 = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.024, 6, 18), mat3(0x38bdf8, 0.2, 0.4)); r2.rotation.y = 0.9; arm.add(r2)
  let orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.11), mat3(0xf0abfc, 0.1, 0.2, {emissive:0xd946ef, emissiveIntensity:0.8})); arm.add(orb)
  g.add(arm); g.userData.spinPart = arm
 } else if(b.type === 'cannon'){
  let ped = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.34 * sc, 10), stoneMat)
  ped.position.y = 0.14 + 0.17 * sc; ped.castShadow = true; g.add(ped)
  let turret = new THREE.Group()
  turret.position.y = 0.14 + 0.34 * sc + 0.14
  let carriage = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.26, 0.46), woodMat)
  turret.add(carriage)
  let darkIron = mat3(0x1e293b, 0.35, 0.7)
  if(lv >= 3){
   for(let ox of [-0.12, 0.12]){
    let brl = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.64, 10), darkIron)
    brl.rotation.x = Math.PI / 2; brl.position.set(ox, 0.06, 0.28); turret.add(brl)
   }
  } else {
   let brl = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.62, 10), darkIron)
   brl.rotation.x = Math.PI / 2; brl.position.set(0, 0.06, 0.26); turret.add(brl)
  }
  let band = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.03, 6, 12), goldMat)
  band.position.set(0, 0.06, 0.52); turret.add(band)
  g.add(turret); g.userData.turret = turret
 } else if(b.type === 'archer'){
  let legs = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.92 * sc, 6), woodMat)
  legs.position.y = 0.14 + 0.46 * sc; legs.castShadow = true; g.add(legs)
  let deck = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.2, 0.76), stoneMat)
  deck.position.y = 0.14 + 0.92 * sc + 0.1; deck.castShadow = true; g.add(deck)
  let canopy = new THREE.Mesh(new THREE.ConeGeometry(0.54, 0.42, 4), mat3(0x059669, 0.5))
  canopy.rotation.y = Math.PI / 4; canopy.position.y = 0.14 + 0.92 * sc + 0.42; g.add(canopy)
 } else if(b.type === 'tesla'){
  let spire = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.36, 0.88 * sc, 6), mat3(0x1e1b4b, 0.4, 0.5))
  spire.position.y = 0.14 + 0.44 * sc; spire.castShadow = true; g.add(spire)
  let coil = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.04, 6, 16), goldMat)
  coil.rotation.x = Math.PI / 2; coil.position.y = 0.14 + 0.7 * sc; g.add(coil)
  let cry = new THREE.Mesh(new THREE.OctahedronGeometry(0.23), mat3(0x22d3ee, 0.1, 0.2, {emissive:0x06b6d4, emissiveIntensity:0.75}))
  cry.position.y = 0.14 + 0.88 * sc + 0.28; g.add(cry)
  g.userData.spinPart = cry; g.userData.bobPart = cry; g.userData.bobBase = cry.position.y
 } else if(b.type === 'mortar'){
  let fort = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.5, 0.32, 12), stoneMat)
  fort.position.y = 0.3; fort.castShadow = true; g.add(fort)
  let turret = new THREE.Group(); turret.position.y = 0.42
  let pot = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.52, 12), mat3(0x292524, 0.4, 0.65))
  pot.rotation.x = 0.48; pot.position.y = 0.16; turret.add(pot)
  let lava = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), mat3(0xf97316, 0.2, 0, {emissive:0xea580c, emissiveIntensity:0.8}))
  lava.position.set(0, 0.32, 0.12); turret.add(lava)
  g.add(turret); g.userData.turret = turret
 } else {
  // Bastion Wall
  let h = 0.46 + Math.min(0.32, (lv - 1) * 0.04)
  let wall = new THREE.Mesh(new THREE.BoxGeometry(1.14, h, 1.14), lv >= 4 ? goldMat : stoneMat)
  wall.position.y = h / 2; wall.castShadow = true; wall.receiveShadow = true; g.add(wall)
  let merlon = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.14, 0.7), lv >= 2 ? goldMat : mat3(0x94a3b8, 0.6))
  merlon.position.y = h + 0.07; g.add(merlon)
 }

 // Level Crown Ring for Lv.2+ non-wall buildings
 if(lv >= 2 && b.type !== 'wall'){
  let lvRing = new THREE.Mesh(new THREE.TorusGeometry(0.50, 0.028, 6, 20), goldMat)
  lvRing.rotation.x = Math.PI / 2; lvRing.position.y = 0.15; g.add(lvRing)
 }
 g.traverse(obj => { if(obj.isMesh) obj.userData.bldId = b.id })
 return g
}

function addOrRefreshBuildingMesh(b){
 if(!clash3D.webglOk || !clash3D.scene) return
 let old = clash3D.bldMeshes.get(b.id)
 if(old) clash3D.scene.remove(old)
 if(b.dead) { clash3D.bldMeshes.delete(b.id); return }
 let mesh = create3DBuildingModel(b)
 let wp = gridToWorld(b.gx, b.gz)
 mesh.position.set(wp.x, 0, wp.z)
 clash3D.scene.add(mesh)
 clash3D.bldMeshes.set(b.id, mesh)
}

function create3DUnitModel(u){
 let g = new THREE.Group()
 let sc = u.elite ? 1.26 : (u.boss ? 1.55 : 1.0)
 if(u.enemy){
  // Raider enemy models
  let bodyCol = u.key === 'golem' ? 0x475569 : u.key === 'airship' ? 0x991b1b : u.boss ? 0x7f1d1d : 0xbe123c
  if(u.fly){
   let hull = new THREE.Mesh(new THREE.SphereGeometry(0.32 * sc, 10, 8), mat3(bodyCol, 0.45))
   hull.scale.set(0.85, 0.75, 1.45); hull.position.y = 1.65; hull.castShadow = true; g.add(hull)
   let gondola = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.32), mat3(0x78350f, 0.7))
   gondola.position.y = 1.28; g.add(gondola)
  } else {
   let torso = new THREE.Mesh(new THREE.BoxGeometry(0.36 * sc, 0.44 * sc, 0.28 * sc), mat3(bodyCol, 0.5))
   torso.position.y = 0.28 * sc; torso.castShadow = true; g.add(torso)
   let head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2 * sc), mat3(u.boss ? 0xfacc15 : 0xfca5a5, 0.5))
   head.position.y = 0.62 * sc; g.add(head)
  }
 } else if(u.key === 'dragon'){
  let body = new THREE.Mesh(new THREE.ConeGeometry(0.26 * sc, 0.78 * sc, 7), mat3(u.elite ? 0xf59e0b : 0x0284c7, 0.35, 0.25))
  body.rotation.x = Math.PI / 2; body.position.y = 1.68; body.castShadow = true; g.add(body)
  let head = new THREE.Mesh(new THREE.OctahedronGeometry(0.2 * sc), mat3(0xfef08a, 0.3))
  head.position.set(0, 1.76, 0.38 * sc); g.add(head)
  let wMat = mat3(u.elite ? 0xfde047 : 0x38bdf8, 0.3, 0.1, {side:THREE.DoubleSide})
  let wL = new THREE.Mesh(new THREE.BoxGeometry(0.62 * sc, 0.04, 0.32 * sc), wMat)
  wL.position.set(-0.34 * sc, 1.72, 0); g.add(wL)
  let wR = new THREE.Mesh(new THREE.BoxGeometry(0.62 * sc, 0.04, 0.32 * sc), wMat)
  wR.position.set(0.34 * sc, 1.72, 0); g.add(wR)
  g.userData.wingL = wL; g.userData.wingR = wR
 } else {
  // Cute 3D Cat Knight / Ranger / Bomber!
  let armorCol = u.key === 'knight' ? 0x2563eb : u.key === 'ranger' ? 0x059669 : 0xea580c
  let body = new THREE.Mesh(new THREE.CylinderGeometry(0.17 * sc, 0.21 * sc, 0.38 * sc, 8), mat3(armorCol, 0.4, 0.35))
  body.position.y = 0.22 * sc; body.castShadow = true; g.add(body)
  let head = new THREE.Mesh(new THREE.SphereGeometry(0.18 * sc, 10, 8), mat3(0xfde68a, 0.6))
  head.position.y = 0.52 * sc; g.add(head)
  // Cat ears!
  for(let ex of [-0.1, 0.1]){
   let ear = new THREE.Mesh(new THREE.ConeGeometry(0.065 * sc, 0.13 * sc, 4), mat3(0xf59e0b, 0.6))
   ear.position.set(ex * sc, 0.68 * sc, 0); g.add(ear)
  }
  if(u.key === 'knight'){
   let sh = new THREE.Mesh(new THREE.BoxGeometry(0.24 * sc, 0.28 * sc, 0.06), mat3(0xfacc15, 0.3, 0.6))
   sh.position.set(0.16 * sc, 0.28 * sc, 0.16 * sc); g.add(sh)
  } else if(u.key === 'bomber'){
   let bomb = new THREE.Mesh(new THREE.SphereGeometry(0.13 * sc, 8, 8), mat3(0x1e293b, 0.3, 0.6, {emissive:0xf97316, emissiveIntensity:0.4}))
   bomb.position.set(0, 0.34 * sc, 0.22 * sc); g.add(bomb)
  }
  if(u.elite){
   let halo = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.33, 16), new THREE.MeshBasicMaterial({color:0xfde047, side:THREE.DoubleSide}))
   halo.rotation.x = -Math.PI / 2; halo.position.y = 0.05; g.add(halo)
  }
 }
 return g
}

function spawn3DFx(kind, x, y, z, color = 0xfacc15, tx = x, ty = y, tz = z){
 if(!clash3D.webglOk || !clash3D.scene) return
 if(kind === 'beam'){
  let pts = [new THREE.Vector3(x, y, z), new THREE.Vector3((x+tx)/2 + (Math.random()-.5)*0.35, (y+ty)/2 + 0.3, (z+tz)/2), new THREE.Vector3(tx, ty, tz)]
  let geo = new THREE.BufferGeometry().setFromPoints(pts)
  let line = new THREE.Line(geo, new THREE.LineBasicMaterial({color}))
  clash3D.scene.add(line)
  clash3D.fxMeshes.push({mesh: line, life: 0.22, maxLife: 0.22, kind: 'fade'})
 } else if(kind === 'ring'){
  let ring = new THREE.Mesh(new THREE.RingGeometry(0.15, 0.42, 20), new THREE.MeshBasicMaterial({color, side:THREE.DoubleSide, transparent:true, opacity:0.9}))
  ring.rotation.x = -Math.PI / 2; ring.position.set(x, 0.12, z)
  clash3D.scene.add(ring)
  clash3D.fxMeshes.push({mesh: ring, life: 0.45, maxLife: 0.45, kind: 'expand'})
 } else if(kind === 'pillar'){
  let cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 3.6, 14, 1, true), new THREE.MeshBasicMaterial({color, side:THREE.DoubleSide, transparent:true, opacity:0.75}))
  cyl.position.set(x, 1.8, z)
  clash3D.scene.add(cyl)
  clash3D.fxMeshes.push({mesh: cyl, life: 0.75, maxLife: 0.75, kind: 'pillar'})
 } else if(kind === 'burst'){
  for(let i = 0; i < 7; i++){
   let p = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), new THREE.MeshBasicMaterial({color}))
   p.position.set(x, y, z)
   let ang = Math.random() * 6.28, spd = 1.6 + Math.random() * 2.4
   clash3D.scene.add(p)
   clash3D.fxMeshes.push({mesh: p, life: 0.5, maxLife: 0.5, kind: 'part', vx: Math.cos(ang)*spd, vy: 2.2 + Math.random()*2, vz: Math.sin(ang)*spd})
  }
 }
}

// ============================================================================
// Touch / Pointer Orbit Camera & 3D Raycast Building / Tile Picking
// ============================================================================
function bindClashPointer(cv){
 if(cv._clashBound) return
 cv._clashBound = true
 let drag = null
 cv.addEventListener('pointerdown', e => {
  drag = {x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false}
 })
 cv.addEventListener('pointermove', e => {
  if(!drag) return
  let dx = e.clientX - drag.x, dy = e.clientY - drag.y
  if(Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 7) drag.moved = true
  if(drag.moved){
   clash3D.camYaw -= dx * 0.009
   clash3D.camPitch = clamp(clash3D.camPitch + dy * 0.006, 0.38, 1.18)
   drag.x = e.clientX; drag.y = e.clientY
  }
 })
 const endDrag = e => {
  if(!drag) return
  let wasTap = !drag.moved
  let cx = e.clientX, cy = e.clientY
  drag = null
  if(wasTap) onClashCanvasTap(cx, cy)
 }
 cv.addEventListener('pointerup', endDrag)
 cv.addEventListener('pointercancel', () => { drag = null })
 cv.addEventListener('wheel', e => {
  e.preventDefault()
  clash3D.camDist = clamp(clash3D.camDist + (e.deltaY > 0 ? 1.1 : -1.1), 8.5, 22)
 }, {passive: false})
}

function onClashCanvasTap(clientX, clientY){
 let cv = clash3D.cv; if(!cv) return
 let rect = cv.getBoundingClientRect()
 if(!clash3D.webglOk || !clash3D.raycaster || !clash3D.scene) return
 let ndc = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1)
 clash3D.raycaster.setFromCamera(ndc, clash3D.camera)

 if(clash3D.mode === 'village'){
  let C = ensureClash()
  // First check building hits (unless placing a new building on an empty tile)
  if(!clash3D.placingType){
   let bMeshes = [...clash3D.bldMeshes.values()]
   let hits = clash3D.raycaster.intersectObjects(bMeshes, true)
   if(hits.length){
    let bid = hits[0].object?.userData?.bldId
    if(bid && !(clash3D.editLayout && clash3D.selectedId && clash3D.selectedId !== bid)){
     clash3D.selectedId = bid; fx('tap')
     refreshSelectionRing(); renderVillageDock()
     return
    }
   }
  }
  // Check 3D ground tile hits for placing or relocating!
  if(clash3D.tileGroup){
   let tHits = clash3D.raycaster.intersectObjects(clash3D.tileGroup.children, false)
   if(tHits.length){
    let {gx, gz} = tHits[0].object.userData
    let occ = C.buildings.find(x => x.gx === gx && x.gz === gz)
    if(clash3D.placingType){
     if(occ) return notice('该地块已有建筑，请点击空白草地放置！')
     startBuildWordTrial(clash3D.placingType, gx, gz)
     return
    }
    if(clash3D.editLayout && clash3D.selectedId){
     let curB = C.buildings.find(x => x.id === clash3D.selectedId)
     if(curB){
      if(occ && occ.id !== curB.id){
       // Swap positions cleanly!
       let tx = curB.gx, tz = curB.gz
       curB.gx = occ.gx; curB.gz = occ.gz; occ.gx = tx; occ.gz = tz
       addOrRefreshBuildingMesh(curB); addOrRefreshBuildingMesh(occ)
       clashCallout('📐 已互换两座建筑布阵位置！')
      } else if(!occ){
       curB.gx = gx; curB.gz = gz
       addOrRefreshBuildingMesh(curB)
       clashCallout('📐 建筑已移至 ('+(gx+1)+', '+(gz+1)+')')
      }
      save(); fx('tap'); refreshSelectionRing()
     }
    }
   }
  }
 } else if(clash3D.mode === 'scout' || clash3D.mode === 'raid'){
  // Tapping ground in Scout / Raid sets the 3D Attack Drop Beacon along the island perimeter!
  if(clash3D.tileGroup && clash3D.battle){
   let tHits = clash3D.raycaster.intersectObjects(clash3D.tileGroup.children, false)
   if(tHits.length){
    let {gx, gz} = tHits[0].object.userData
    // Snap to closest perimeter edge so troops deploy authentically outside enemy walls!
    let dists = [[gx, 0, gz], [9 - gx, 9, gz], [gz, gx, 0], [9 - gz, gx, 9]].sort((a, b) => a[0] - b[0])
    let [, ex, ez] = dists[0]
    setRaidDropZone(ex, ez)
   }
  }
 }
}

function refreshSelectionRing(){
 if(!clash3D.webglOk || !clash3D.tileHighlight) return
 if(clash3D.mode !== 'village'){ clash3D.tileHighlight.visible = false; return }
 let b = ensureClash().buildings.find(x => x.id === clash3D.selectedId)
 if(!b){ clash3D.tileHighlight.visible = false; return }
 let wp = gridToWorld(b.gx, b.gz)
 clash3D.tileHighlight.position.set(wp.x, 0.09, wp.z)
 clash3D.tileHighlight.visible = true
}

function clashZoom(delta){
 clash3D.camDist = clamp(clash3D.camDist + delta, 8.5, 22)
 fx('tap')
}
function clashResetCam(){
 clash3D.camYaw = (clash3D.camYaw + Math.PI / 2) % (Math.PI * 2)
 clash3D.camPitch = clash3D.camPitch > 0.95 ? 0.68 : (clash3D.camPitch < 0.72 ? 1.05 : 0.74)
 fx('tap')
}
let callTimer = 0
function clashCallout(msg){
 let el = $('#clashCall'); if(!el) return
 el.textContent = msg; el.className = 'clashCall on'
 clearTimeout(callTimer); callTimer = setTimeout(() => { if($('#clashCall')) $('#clashCall').className = 'clashCall' }, 1650)
}

// ============================================================================
// Canvas 2.5D Isometric Fallback (Only used if a device has WebGL disabled)
// ============================================================================
function renderClashFallback2D(){
 let cv = clash3D.cv; if(!cv) return
 let c = cv.getContext('2d'); if(!c) return
 let w = cv.width, h = cv.height
 c.fillStyle = '#0c3b6c'; c.fillRect(0, 0, w, h)
 let list = clash3D.battle ? clash3D.battle.buildings : ensureClash().buildings
 let cx = w * 0.5, cy = h * 0.45, scale = Math.min(w, h) * 0.048 * (14.8 / clash3D.camDist)
 let cosY = Math.cos(clash3D.camYaw), sinY = Math.sin(clash3D.camYaw), sinP = Math.sin(clash3D.camPitch)
 const proj = (wx, wy, wz) => {
  let rx = wx * cosY - wz * sinY, rz = wx * sinY + wz * cosY
  return [cx + rx * scale, cy + (rz * sinP - wy) * scale]
 }
 for(let b of list){
  if(b.dead) continue
  let wp = gridToWorld(b.gx, b.gz), [sx, sy] = proj(wp.x, 0.4, wp.z)
  c.fillStyle = b.type === 'hall' ? '#2563eb' : b.type === 'wall' ? '#94a3b8' : '#f59e0b'
  c.beginPath(); c.arc(sx, sy, scale * 0.48, 0, 6.28); c.fill()
  c.fillStyle = '#fff'; c.font = 'bold ' + Math.round(scale * 0.45) + 'px system-ui'; c.textAlign = 'center'
  c.fillText((CLASH_BLD[b.type]?.icon || '🏰') + b.lv, sx, sy + 5)
 }
}

// ============================================================================
// Main 60 FPS 3D Animation & Real-Time Combat Simulation Loop
// ============================================================================
function startClashLoop(){
 stopClashLoop()
 clash3D.lastTime = performance.now()
 const tick = now => {
  if(current !== 'clash'){ stopClashLoop(); return }
  let dt = clamp((now - clash3D.lastTime) / 1000, 0.001, 0.06)
  clash3D.lastTime = now
  clash3D.t += dt

  if(clash3D.battle && (clash3D.mode === 'raid' || clash3D.mode === 'defend')){
   stepClashBattle(dt)
  }

  if(clash3D.webglOk && clash3D.scene && clash3D.renderer){
   // Animate 3D buildings (rotating crystals, mine wheels, bobbing elixir cores)
   for(let [, grp] of clash3D.bldMeshes){
    if(grp.userData.spinPart) grp.userData.spinPart.rotation.y += dt * 1.9
    if(grp.userData.wheelPart) grp.userData.wheelPart.rotation.z -= dt * 1.6
    if(grp.userData.bobPart) grp.userData.bobPart.position.y = grp.userData.bobBase + Math.sin(clash3D.t * 2.8) * 0.07
   }
   // Pulse highlight ring & drop flag
   if(clash3D.tileHighlight?.visible){
    let s = 1 + Math.sin(clash3D.t * 5) * 0.08
    clash3D.tileHighlight.scale.set(s, s, 1)
   }
   if(clash3D.dropFlagMesh?.visible){
    clash3D.dropFlagMesh.rotation.y += dt * 1.5
   }
   // Drift 3D low-poly clouds
   for(let cg of clash3D.clouds){
    cg.userData.ang += cg.userData.spd * dt
    cg.position.set(Math.cos(cg.userData.ang) * cg.userData.rad, cg.userData.y, Math.sin(cg.userData.ang) * cg.userData.rad)
    cg.lookAt(0, cg.userData.y, 0)
   }
   // Animate 3D FX particles, beams, rings & mortar shells
   for(let i = clash3D.fxMeshes.length - 1; i >= 0; i--){
    let f = clash3D.fxMeshes[i]
    f.life -= dt
    let u = 1 - clamp(f.life / f.maxLife, 0, 1)
    if(f.kind === 'expand'){
     let sc = 1 + u * 3.4
     f.mesh.scale.set(sc, sc, 1)
     f.mesh.material.opacity = (1 - u) * 0.9
    } else if(f.kind === 'pillar'){
     f.mesh.scale.set(1 + u * 0.5, 1, 1 + u * 0.5)
     f.mesh.material.opacity = (1 - u) * 0.75
    } else if(f.kind === 'part'){
     f.vy -= 7.5 * dt
     f.mesh.position.x += f.vx * dt; f.mesh.position.y = Math.max(0.05, f.mesh.position.y + f.vy * dt); f.mesh.position.z += f.vz * dt
     f.mesh.rotation.x += dt * 5; f.mesh.rotation.y += dt * 4
    }
    if(f.life <= 0){
     clash3D.scene.remove(f.mesh)
     clash3D.fxMeshes.splice(i, 1)
    }
   }
   // Animate 3D Spirit Pet Hero companion!
   if(clash3D.petMesh){
    let pm = clash3D.petMesh, flap = Math.sin(clash3D.t * 11) * 0.38
    pm.userData.wingL.rotation.z = flap; pm.userData.wingR.rotation.z = -flap
    if(clash3D.mode === 'raid' && clash3D.battle){
     let lead = clash3D.battle.units[0]
     let tx = lead ? lead.wx - 0.45 : gridToWorld(clash3D.battle.dropGx, clash3D.battle.dropGz).x
     let tz = lead ? lead.wz - 0.45 : gridToWorld(clash3D.battle.dropGx, clash3D.battle.dropGz).z
     pm.position.x = mix(pm.position.x, tx, dt * 3.5)
     pm.position.z = mix(pm.position.z, tz, dt * 3.5)
     pm.position.y = 2.05 + Math.sin(clash3D.t * 3.5) * 0.14
    } else {
     let ang = clash3D.t * 0.85
     pm.position.set(Math.cos(ang) * 1.35, 2.05 + Math.sin(clash3D.t * 3.4) * 0.12, Math.sin(ang) * 1.35)
     pm.rotation.y = -ang
    }
   }
   updateClashCamera()
   clash3D.renderer.render(clash3D.scene, clash3D.camera)
  } else {
   renderClashFallback2D()
  }
  updateClashOverlay(dt)
  clash3D.animId = requestAnimationFrame(tick)
 }
 clash3D.animId = requestAnimationFrame(tick)
}

// ============================================================================
// 1. 3D Village Hub: Build, Upgrade by Memorizing Words, Collect Mines & Edit Layout
// ============================================================================
function clashBack(){
 if(clash3D.mode === 'raid' || clash3D.mode === 'defend'){
  modal('<h2>撤回 3D 云城？</h2><p>现在撤军将立即结算目前已掠夺的金币与圣水。</p>' +
   btn('继续战斗', 'closePop()') +
   btn('结算并回城', 'closePop();finishClashBattle(false)', 'soft active'))
  return
 }
 if(clash3D.mode === 'scout') return clashHub()
 home()
}

function clashHub(){
 job = quiz = null
 let C = ensureClash()
 clash3D.mode = 'village'
 clash3D.battle = null
 clash3D.placingType = null
 if(!C.buildings.some(b => b.id === clash3D.selectedId)) clash3D.selectedId = C.buildings[0].id

 page('clash',
  '<div id="clashStage">' +
   '<div id="clashOverlay"></div>' +
   '<div class="clashTop"><div class="clashTopRow">' +
    circ('back', 'clashBack()', '返回') +
    '<div class="clashResBar" id="clashResBar"></div>' +
    '<span id="clashExamSlot">' + btn('📚 ' + esc(curExamBook().short) + ' ▾', "examModal('clashHub()')", 'pill examPill', 'style="min-height:30px;padding:3px 9px;font-size:12px"') + '</span>' +
   '</div><div id="clashModeBanner" class="clashBanner"></div></div>' +
   '<div class="cCamTools">' +
    '<button class="cCamBtn" onclick="clashZoom(-2.0)" aria-label="放大">＋</button>' +
    '<button class="cCamBtn" onclick="clashZoom(2.0)" aria-label="缩小">－</button>' +
    '<button class="cCamBtn" onclick="clashResetCam()" aria-label="切换3D视角">🎥</button>' +
    '<button class="cCamBtn" onclick="openClashLabModal()" aria-label="星辉兵种科技">🔬</button>' +
    '<button class="cCamBtn" onclick="openClashBattleLogs()" aria-label="攻防战报与复仇">📜</button>' +
    '<button class="cCamBtn" onclick="clashBlueprintModal()" aria-label="阵型分享码">🔗</button>' +
   '</div>' +
   '<div id="clashCall" class="clashCall"></div>' +
   '<div id="clashDock" class="clashDock"></div>' +
  '</div>', clashBack, 'night')

 let stage = $('#clashStage')
 ensureClashRenderer(stage)
 buildClashScene(C.buildings)
 refreshClashResHud()
 renderVillageDock()
 startClashLoop()
}

function refreshClashResHud(){
 let C = ensureClash(), el = $('#clashResBar'); if(!el) return
 let maxE = clashMaxElixir()
 C.elixir = clamp(Math.round(C.elixir), 0, maxE)
 el.innerHTML =
  '<span class="cRes">🏰 Lv.' + clashHallLv(C.buildings) + '</span>' +
  '<span class="cRes gold">🪙 ' + P.money + '</span>' +
  '<span class="cRes elx">💜 ' + C.elixir + '/' + maxE + '</span>' +
  '<span class="cRes cup">🏆 ' + C.trophies + '</span>'
}

function renderVillageDock(){
 let C = ensureClash(), banner = $('#clashModeBanner'), dock = $('#clashDock')
 if(!banner || !dock || clash3D.mode !== 'village') return
 let exSlot = $('#clashExamSlot')
 if(exSlot) exSlot.innerHTML = btn('📚 ' + esc(curExamBook().short) + ' ▾', "examModal('clashHub()')", 'pill examPill', 'style="min-height:30px;padding:3px 9px;font-size:12px"')
 let yieldInfo = pendingMineYield()
 let hasYield = yieldInfo.gold >= 8 || yieldInfo.elx >= 8

 if(clash3D.placingType){
  let m = CLASH_BLD[clash3D.placingType]
  banner.innerHTML = '🔨 <b>建造【' + m.icon + ' ' + m.name + '】</b>：请点击 3D 浮岛上的任意空白草地放置！ ' +
   btn('取消', 'clash3D.placingType=null;renderVillageDock()', 'small', 'style="min-height:24px;padding:1px 8px;font-size:11px;margin-left:6px"')
 } else if(clash3D.editLayout){
  banner.innerHTML = '📐 <b>3D 布阵编辑中</b>：先点建筑、再点任意地块即可移位或互换！ ' +
   btn('对称护堡阵', "applyPresetLayout(0)", 'small', 'style="min-height:24px;padding:1px 7px;font-size:11px;margin-left:4px"') +
   btn('铁桶火力阵', "applyPresetLayout(1)", 'small', 'style="min-height:24px;padding:1px 7px;font-size:11px;margin-left:4px"')
 } else {
  banner.innerHTML = '👆 单指拖动 360° 旋转 3D 云城 · 点选建筑<b>背单词升级</b>' +
   (hasYield ? ' · <u style="color:#ffe27a;cursor:pointer" onclick="collectClashMines()">📥 收矿(+' + yieldInfo.gold + '金/+' + yieldInfo.elx + '圣水)</u>' : ' · <u style="color:#9beeff;cursor:pointer" onclick="openWordMineBoost()">⚡ 背词秒产资源</u>')
 }

 let sel = C.buildings.find(x => x.id === clash3D.selectedId) || C.buildings[0]
 let meta = CLASH_BLD[sel.type], thLv = clashHallLv(C.buildings)
 let maxAllowedLv = sel.type === 'hall' ? meta.maxLv : Math.min(meta.maxLv, thLv + 1)
 let atCap = sel.lv >= meta.maxLv, needTh = !atCap && sel.lv >= maxAllowedLv
 let cost = bldUpgradeCost(sel.type, sel.lv + 1)
 let statsHtml = '<span>❤️ 耐久 ' + bldMaxHp(sel.type, sel.lv) + (!atCap ? ' → ' + bldMaxHp(sel.type, sel.lv + 1) : '') + '</span>'
 if(meta.atk) statsHtml += '<span>⚔️ 伤害 ' + bldAtk(sel.type, sel.lv) + (!atCap ? ' → ' + bldAtk(sel.type, sel.lv + 1) : '') + '</span>'
 if(meta.range) statsHtml += '<span>🎯 射程 ' + meta.range + (meta.air ? ' 对空/地' : ' 对地') + '</span>'
 if(meta.rate) statsHtml += '<span>⛏️ 产能 +' + (90 + sel.lv * 45) + '/时</span>'
 if(sel.type === 'barracks') statsHtml += '<span>🐉 已解锁 ' + CLASH_TROOPS.filter(t => t.unlockLv <= sel.lv).map(t => t.icon).join('') + '</span>'
 if(sel.type === 'lab') statsHtml += '<span style="background:#f3e8ff;color:#6b21a8;cursor:pointer" onclick="openClashLabModal()">🔬 点击进入兵种升星研发 ▸</span>'

 let upgBtn = atCap
  ? btn('🌟 已达满级 Lv.' + sel.lv, '', 'small', 'disabled style="min-height:36px;font-size:12px"')
  : needTh
   ? btn('🏰 需先升主堡至 Lv.' + (sel.lv), 'selectTownHall()', 'small active', 'style="min-height:36px;font-size:12px"')
   : btn('📚 背 ' + cost.words + ' 词升级 (' + (cost.gold ? '🪙' + cost.gold + ' ' : '') + (cost.elx ? '💜' + cost.elx : '') + ')', 'startUpgradeWordTrial(' + sel.id + ')', 'small active', 'style="min-height:38px;padding:5px 11px;font-size:12.5px;background:linear-gradient(180deg,#f59e0b,#d97706);border-color:#fef08a"')

 dock.innerHTML =
  '<div class="clashInspect">' +
   '<div class="row"><div class="grow"><h3>' + meta.icon + ' ' + meta.name + ' <span class="pill" style="min-height:20px;padding:1px 7px;font-size:11px;background:#0e4f7c">Lv.' + sel.lv + '</span></h3>' +
   '<small>' + meta.desc + '</small></div>' + upgBtn + '</div>' +
   '<div class="cStatPills">' + statsHtml + '</div>' +
  '</div>' +
  '<div class="clashNavRow">' +
   '<button class="cActBtn build" onclick="openClashBuildShop()"><i>🔨</i><span>背词建造</span></button>' +
   '<button class="cActBtn edit ' + (clash3D.editLayout ? 'on' : '') + '" onclick="toggleClashEdit()"><i>📐</i><span>' + (clash3D.editLayout ? '完成布阵' : '移动布阵') + '</span></button>' +
   '<button class="cActBtn defend" onclick="startTowerDefense()"><i>🛡️</i><span>3D塔防</span></button>' +
   '<button class="cActBtn raid" onclick="startRaidMatchmaking()"><i>⚔️</i><span>掠夺进攻</span></button>' +
  '</div>'
}

function selectTownHall(){
 let h = ensureClash().buildings.find(b => b.type === 'hall')
 if(h){ clash3D.selectedId = h.id; refreshSelectionRing(); renderVillageDock() }
}
function toggleClashEdit(){
 clash3D.placingType = null
 clash3D.editLayout = !clash3D.editLayout
 fx('tap'); renderVillageDock()
}
function collectClashMines(){
 let C = ensureClash(), y = pendingMineYield()
 C.lastMine = Date.now()
 let gAdd = Math.max(15, y.gold), eAdd = Math.max(20, y.elx)
 P.money += gAdd
 C.elixir = Math.min(clashMaxElixir(), C.elixir + eAdd)
 save(); fx('coin'); refreshClashResHud(); renderVillageDock()
 for(let b of C.buildings.filter(x => x.type === 'mine' || x.type === 'elixir')){
  let wp = gridToWorld(b.gx, b.gz)
  spawn3DFx('burst', wp.x, 0.8, wp.z, b.type === 'mine' ? 0xfacc15 : 0xe879f9)
 }
 notice('📥 已收取领地资源：🪙 +' + gAdd + ' 金币，💜 +' + eAdd + ' 圣水！')
}

function applyPresetLayout(kind){
 let C = ensureClash()
 let hall = C.buildings.find(b => b.type === 'hall')
 if(hall){ hall.gx = 4; hall.gz = 4 }
 let walls = C.buildings.filter(b => b.type === 'wall')
 let defs = C.buildings.filter(b => CLASH_BLD[b.type].kind === 'def')
 let others = C.buildings.filter(b => b.type !== 'hall' && b.type !== 'wall' && CLASH_BLD[b.type].kind !== 'def')
 let used = new Set(['4,4'])
 const placeList = (arr, coords) => {
  let ci = 0
  for(let b of arr){
   while(ci < coords.length && used.has(coords[ci][0] + ',' + coords[ci][1])) ci++
   if(ci < coords.length){ b.gx = coords[ci][0]; b.gz = coords[ci][1]; used.add(b.gx + ',' + b.gz); ci++ }
  }
 }
 if(kind === 0){
  placeList(defs, [[3,4],[5,4],[4,3],[4,5],[3,3],[5,5],[3,5],[5,3],[2,4],[6,4]])
  placeList(walls, [[2,3],[2,5],[3,2],[5,2],[6,3],[6,5],[3,6],[5,6],[2,2],[6,2],[2,6],[6,6],[4,1],[4,7],[1,4],[7,4]])
 } else {
  placeList(walls, [[3,3],[4,3],[5,3],[3,4],[5,4],[3,5],[4,5],[5,5],[2,2],[6,2],[2,6],[6,6],[4,2],[4,6],[2,4],[6,4]])
  placeList(defs, [[2,3],[6,3],[3,2],[5,6],[2,5],[6,5],[3,6],[5,2],[1,4],[7,4]])
 }
 let ringCoords = []
 for(let r = 1; r <= 4; r++) for(let x = 4 - r; x <= 4 + r; x++) for(let z = 4 - r; z <= 4 + r; z++){
  if(x >= 1 && x <= 8 && z >= 1 && z <= 8) ringCoords.push([x, z])
 }
 placeList([...defs.filter(b => !used.has(b.gx+','+b.gz)), ...others, ...walls.filter(b => !used.has(b.gx+','+b.gz))], ringCoords)
 save(); fx('win'); buildClashScene(C.buildings); renderVillageDock()
 clashCallout(kind === 0 ? '🛡️ 已套用「对称护堡阵」' : '🔥 已套用「铁桶火力阵」')
}

function openClashBuildShop(){
 let C = ensureClash(), th = clashHallLv(C.buildings)
 let itemsHtml = Object.entries(CLASH_BLD).filter(([k]) => k !== 'hall').map(([k, m]) => {
  let have = C.buildings.filter(b => b.type === k).length
  let cap = m.cap[Math.min(m.cap.length - 1, th - 1)] || 0
  let cost = bldUpgradeCost(k, 1)
  let canBuild = have < cap
  return '<div class="bShopCard">' +
   '<div class="row"><b>' + m.icon + ' ' + m.name + '</b><small>已建 ' + have + '/' + cap + '</small></div>' +
   '<small>' + m.desc + '</small>' +
   (canBuild
    ? btn('📚 背 ' + cost.words + ' 词建造 (🪙' + cost.gold + ' 💜' + cost.elx + ')', "pickBuildPlacement('" + k + "')", 'small active', 'style="min-height:32px;font-size:11.5px;margin-top:auto"')
    : '<small style="color:#b45309;font-weight:bold;margin-top:auto">' + (cap === 0 ? '主堡 Lv.' + m.unlockTh + ' 解锁' : '升主堡解锁更多数量') + '</small>') +
  '</div>'
 }).join('')
 modal('<div class="row"><h2>🔨 建造 3D 云城设施</h2>' + circ('close', 'closePop()', '关闭') + '</div>' +
  '<p class="note">当前主堡 <b>Lv.' + th + '</b> · 词库：<b>' + esc(curExamBook().pill) + '</b>。选择建筑后点击 3D 浮岛空地并完成背词试炼即可落成！</p>' +
  '<div class="buildGrid">' + itemsHtml + '</div>')
}

function pickBuildPlacement(type){
 closePop()
 clash3D.editLayout = false
 clash3D.placingType = type
 renderVillageDock()
 clashCallout('👆 请点击 3D 草地空白格放置【' + CLASH_BLD[type].name + '】')
}

function findOpenTile(){
 let used = new Set(ensureClash().buildings.map(b => b.gx + ',' + b.gz))
 for(let r = 1; r <= 5; r++){
  for(let gx = Math.max(0, 4 - r); gx <= Math.min(9, 5 + r); gx++){
   for(let gz = Math.max(0, 4 - r); gz <= Math.min(9, 5 + r); gz++){
    if(!used.has(gx + ',' + gz)) return {gx, gz}
   }
  }
 }
 return null
}

// ============================================================================
// Word Mastery Trial for Constructing, Upgrading Buildings & Resource Boost!
// ============================================================================
function startBuildWordTrial(type, gx, gz){
 let C = ensureClash(), th = clashHallLv(C.buildings), m = CLASH_BLD[type]
 let have = C.buildings.filter(b => b.type === type).length
 let cap = m.cap[Math.min(m.cap.length - 1, th - 1)] || 0
 if(have >= cap) return notice('该建筑数量已达当前主堡上限')
 let cost = bldUpgradeCost(type, 1)
 launchClashWordTrial({
  kind: 'build',
  type, gx, gz,
  title: '🔨 背词建造 · ' + m.icon + m.name,
  goldCost: cost.gold,
  elxCost: cost.elx,
  need: cost.words
 })
}

function startUpgradeWordTrial(bldId){
 let C = ensureClash(), b = C.buildings.find(x => x.id === bldId); if(!b) return
 let m = CLASH_BLD[b.type], th = clashHallLv(C.buildings)
 if(b.lv >= m.maxLv) return notice('该建筑已满级')
 if(b.type !== 'hall' && b.lv >= th + 1) return notice('请先升级云海主堡！')
 let cost = bldUpgradeCost(b.type, b.lv + 1)
 launchClashWordTrial({
  kind: 'upgrade',
  bldId,
  title: '📚 背词升级 · ' + m.icon + m.name + ' → Lv.' + (b.lv + 1),
  goldCost: cost.gold,
  elxCost: cost.elx,
  need: cost.words
 })
}

function openWordMineBoost(){
 launchClashWordTrial({
  kind: 'boost',
  title: '⚡ 背词紧急采矿 · 补满金币与圣水',
  goldCost: 0,
  elxCost: 0,
  need: 3
 })
}

function launchClashWordTrial(cfg){
 let C = ensureClash()
 // If short on Gold/Elixir, allow memorizing +1 bonus word to waive missing resource cost!
 let shortGold = Math.max(0, cfg.goldCost - P.money), shortElx = Math.max(0, cfg.elxCost - C.elixir)
 let extraWords = (shortGold > 0 || shortElx > 0) ? 1 : 0
 let totalNeed = cfg.need + extraWords
 let pool = pickExamGates(curExamKey(), 0, Math.max(10, totalNeed * 3))
 clash3D.trial = {...cfg, shortGold, shortElx, extraWords, need: totalNeed, done: 0, idx: 0, pool, hinted: false}
 renderClashWordTrialModal()
}

function renderClashWordTrialModal(feedbackHtml = ''){
 let tr = clash3D.trial; if(!tr) return
 if(tr.idx >= tr.pool.length) tr.pool.push(...pickExamGates(curExamKey(), 0, 6, tr.pool))
 let q = tr.q = tr.pool[tr.idx]
 let wObj = q.vIdx != null ? VOCAB8[q.vIdx] : null
 let order = tr.curOrder || (tr.curOrder = shuffle([0, 1, 2]))
 let resNote = tr.kind === 'boost'
  ? '连续背对 <b>3 个单词</b> 立即获得 <b>🪙 +160 金币 & 💜 +220 圣水</b>！'
  : (tr.extraWords
     ? '资源差额已自动转为 <b>+1 词免资源突破</b>！背对 <b>' + tr.need + ' 词</b> 立即落成升级！'
     : '消耗 <b>🪙 ' + tr.goldCost + ' · 💜 ' + tr.elxCost + '</b>，背对 <b>' + tr.need + ' 词</b> 免等待立即升级！')

 modal('<div class="row"><h2>' + tr.title + '</h2>' + circ('close', 'clash3D.trial=null;closePop()', '关闭') + '</div>' +
  '<p class="note" style="margin:3px 0 6px">' + resNote + '</p>' +
  '<div class="segments">' + Array.from({length: tr.need}, (_, i) => '<b class="' + (i < tr.done ? 'past' : i === tr.done ? 'current' : '') + '"></b>').join('') + '</div>' +
  '<div class="trialWordHero">' +
   '<small>' + esc(curExamBook().pill) + ' · ' + gateNames[q.kind || 0] + ' (' + (tr.done + 1) + '/' + tr.need + ')</small>' +
   '<h3>' + esc(q.word) + '</h3>' +
   (wObj?.ph ? '<div class="ph">' + esc(wObj.ph) + ' · ' + (POS_NAMES[wObj.pos] || '') + '</div>' : '<div class="ph">' + esc(q.text || '') + '</div>') +
   '<div class="row" style="justify-content:center;gap:8px;margin-top:6px">' +
    (wObj || q.kind !== 4 ? btn(ic('sound', 14) + ' 朗读发音', 'clashSayTrialWord()', 'small', 'style="min-height:28px;padding:2px 10px;font-size:12px"') : '') +
    (!tr.hinted ? btn(ic('bulb', 14) + ' 排除干扰', 'clashHintTrialWord()', 'hintBtn') : '') +
   '</div>' +
  '</div>' +
  (feedbackHtml || '') +
  '<div class="answers">' + order.map((oi, bi) => {
   let dis = tr.dismissed === oi ? ' disabled class="opt dismissOpt"' : ' class="opt"'
   return '<button' + dis + ' onclick="answerClashTrial(' + oi + ')"><b>' + String.fromCharCode(65 + bi) + '</b><span>' + esc(q.opts[oi]) + '</span></button>'
  }).join('') + '</div>')
}

function clashSayTrialWord(){
 let tr = clash3D.trial; if(!tr?.q) return
 let w = tr.q.vIdx != null ? VOCAB8[tr.q.vIdx]?.en : (tr.q.kind === 4 ? tr.q.opts[0] : tr.q.word)
 if(w && canHear()) speakWords(w, 0.94, 'clash')
 else notice('首字母提示：' + (w ? w[0].toUpperCase() + '…' : ''))
}
function clashHintTrialWord(){
 let tr = clash3D.trial; if(!tr || tr.hinted) return
 tr.hinted = true
 tr.dismissed = shuffle([1, 2])[0]
 fx('tap'); renderClashWordTrialModal()
}

function answerClashTrial(oi){
 let tr = clash3D.trial; if(!tr) return
 let q = tr.q, ok = oi === q.a
 grade(q, ok)
 if(q.vIdx != null && ok) P.lexOk['vx' + q.vIdx] = 1
 tr.idx++; tr.curOrder = null; tr.hinted = false; tr.dismissed = -1
 if(ok){
  tr.done++; fx('good')
  let w = q.vIdx != null ? VOCAB8[q.vIdx] : null
  if(w && canHear()) speakWords(w.en, 0.96, 'clash')
  if(tr.done >= tr.need){
   completeClashWordTrial()
   return
  }
  renderClashWordTrialModal('<div class="result correct" style="padding:7px 10px;margin-bottom:6px"><b>✓ 识词准确！</b> ' + esc(gateAnswer(q)) + '</div>')
 } else {
  fx('bad')
  renderClashWordTrialModal('<div class="result incorrect" style="padding:7px 10px;margin-bottom:6px"><b>✗ 已记入错题本：</b>' + esc(gateAnswer(q)) + '<br><small>' + esc(q.why) + '</small></div>')
 }
}

function completeClashWordTrial(){
 let tr = clash3D.trial; clash3D.trial = null; closePop()
 let C = ensureClash()
 C.wordsUpgraded = (C.wordsUpgraded || 0) + tr.need
 if(tr.kind === 'boost'){
  P.money += 160
  C.elixir = Math.min(clashMaxElixir(), C.elixir + 220)
  save(); fx('win'); refreshClashResHud(); renderVillageDock()
  spawn3DFx('pillar', 0, 0, 0, 0xe879f9)
  notice('⚡ 背词采矿大丰收：🪙 +160 金币，💜 +220 圣水！')
  return
 }
 P.money = Math.max(0, P.money - Math.min(P.money, tr.goldCost))
 C.elixir = Math.max(0, C.elixir - Math.min(C.elixir, tr.elxCost))
 if(tr.kind === 'build'){
  let nb = {id: C.nextId++, type: tr.type, lv: 1, gx: tr.gx, gz: tr.gz}
  C.buildings.push(nb)
  clash3D.placingType = null
  clash3D.selectedId = nb.id
  addOrRefreshBuildingMesh(nb)
  let wp = gridToWorld(nb.gx, nb.gz)
  spawn3DFx('pillar', wp.x, 0, wp.z, 0xfacc15)
  spawn3DFx('burst', wp.x, 0.9, wp.z, 0xfde047)
  notice('🎉 背词建造完成！【' + CLASH_BLD[nb.type].name + '】已在 3D 云城落成！')
 } else if(tr.kind === 'tech'){
  C.tech = C.tech || {knight:1, ranger:1, bomber:1, dragon:1, spell:1}
  C.tech[tr.techKey] = Math.min(5, (C.tech[tr.techKey] || 1) + 1)
  save(); fx('win'); refreshClashResHud(); renderVillageDock()
  spawn3DFx('pillar', 0, 0, 0, 0xa855f7)
  notice('🔬 科技升星成功！【' + tr.techName + '】晋升至 ★' + C.tech[tr.techKey] + ' 阶！')
  syncMyClashBaseCloud(true)
  return
 } else if(tr.kind === 'upgrade'){
  let b = C.buildings.find(x => x.id === tr.bldId)
  if(b){
   b.lv++
   clash3D.selectedId = b.id
   addOrRefreshBuildingMesh(b)
   let wp = gridToWorld(b.gx, b.gz)
   spawn3DFx('pillar', wp.x, 0, wp.z, 0xfacc15)
   spawn3DFx('burst', wp.x, 1.1, wp.z, 0x38bdf8)
   notice('🌟 背词升级成功！【' + CLASH_BLD[b.type].name + '】升至 Lv.' + b.lv + '！')
  }
 }
 save(); fx('win'); refreshSelectionRing(); refreshClashResHud(); renderVillageDock()
 syncMyClashBaseCloud(true)
}

// ============================================================================
// Arcane Laboratory (🔬 星辉实验室: Troop & Spell ★1–★5 Word Research!)
// ============================================================================
function openClashLabModal(){
 let C = ensureClash(), labLv = clashLabLv()
 if(!labLv){
  return modal('<div class="row"><h2>🔬 星辉实验室（未建造）</h2>' + circ('close','closePop()','关闭') + '</div>' +
   '<p class="note">请先在「🔨 背词建造」中落成 <b>🔬 星辉实验室</b>，即可通过背单词将四大攻城兵团与陨星词咒研发升至 ★5 传奇阶！</p>' +
   btn('去建造星辉实验室', "closePop();pickBuildPlacement('lab')", 'action shine'))
 }
 let maxStar = Math.min(5, labLv + 1)
 let items = [
  ...CLASH_TROOPS.map(t => ({key:t.key, icon:t.icon, name:t.name, desc:t.desc + '（每升1星 生命与攻击 +20%）'})),
  {key:'spell', icon:'☄️', name:'陨星词咒', desc:'轰炸敌方核心防御塔并治愈友军（每升1星 轰炸伤害 +25%）'}
 ]
 modal('<div class="row"><h2>🔬 星辉实验室 · Lv.' + labLv + '</h2>' + circ('close','closePop()','关闭') + '</div>' +
  '<p class="note">当前实验室支持研发上限 <b>★' + maxStar + '</b>（升级实验室可解锁更高星级）。背对对应词数即可为部队永久升星：</p>' +
  items.map(it => {
   let st = clashTechStar(it.key), elxCost = st * 130, wNeed = Math.min(5, 2 + st)
   let canUp = st < maxStar, full = st >= 5
   return '<div class="line" style="align-items:center;gap:8px;padding:8px 4px">' +
    '<div class="grow"><b>' + it.icon + ' ' + it.name + ' <span style="color:#d97706">' + '★'.repeat(st) + '☆'.repeat(5 - st) + '</span></b>' +
    '<small style="display:block;color:#526e86">' + it.desc + '</small></div>' +
    (full ? '<span class="pill" style="min-height:24px;font-size:11px">满星★5</span>'
     : canUp ? btn('📚 背' + wNeed + '词升★' + (st + 1) + ' (💜' + elxCost + ')', "startTechWordTrial('" + it.key + "','" + it.icon + it.name + "'," + elxCost + "," + wNeed + ")", 'small active', 'style="min-height:32px;font-size:11.5px"')
     : '<small style="color:#b45309;font-weight:bold">需实验室Lv.' + st + '</small>') +
   '</div>'
  }).join(''))
}

function startTechWordTrial(techKey, techName, elxCost, need){
 launchClashWordTrial({
  kind: 'tech',
  techKey,
  techName,
  title: '🔬 科技升星 · ' + techName + ' → ★' + (clashTechStar(techKey) + 1),
  goldCost: 0,
  elxCost,
  need
 })
}

// ============================================================================
// Live Cloud 3D Base Sync, Online Player Matchmaking, Battle Logs & Revenge!
// ============================================================================
let recentCloudRivals = []

async function syncMyClashBaseCloud(silent = true){
 if(typeof cloudApi !== 'function' || !P.store?.consent || !P.store?.token) return null
 let C = ensureClash()
 let petStg = typeof petForm === 'function' ? petForm().stage : 0
 return await cloudApi('POST', '/api/clash/sync', {
  trophies: C.trophies,
  petStage: petStg,
  buildings: C.buildings.map(x => [x.type, x.lv, x.gx, x.gz])
 })
}

function buildFoeFromCloudData(rv, isRevenge = false, revengeLogId = 0){
 let mul = isRevenge ? 1.3 : 1.0
 let blds = (rv.buildings || []).slice(0, 48).map((item, idx) => {
  let [type, lv, gx, gz] = Array.isArray(item) ? item : [item.type, item.lv, item.gx, item.gz]
  if(!CLASH_BLD[type]) type = 'wall'
  lv = clamp(+lv || 1, 1, 10); gx = clamp(+gx || 0, 0, 9); gz = clamp(+gz || 0, 0, 9)
  let maxHp = bldMaxHp(type, lv)
  return {id: 300 + idx, type, lv, gx, gz, hp: maxHp, maxHp, cdLeft: Math.random() * 0.5}
 })
 let hlv = clashHallLv(blds)
 let pBadge = {wechat:'微信玩家', qq:'QQ玩家', pass:'通行证玩家', official:'皇家守卫'}[rv.provider] || '在线城主'
 return {
  isCloud: !!rv.uid,
  uid: rv.uid || '',
  rawName: rv.name || rv.nickname || '云海城主',
  name: (isRevenge ? '🔥复仇 · ' : '🌐' + pBadge + ' · ') + (rv.name || rv.nickname || '云海城主'),
  trophies: +rv.trophies || (200 + hlv * 120),
  lootGold: Math.round((rv.lootGold || (300 + hlv * 120)) * mul),
  lootElx:  Math.round((rv.lootElx  || (280 + hlv * 115)) * mul),
  winCups:  Math.round((rv.winCups  || (24 + hlv * 2)) * (isRevenge ? 1.25 : 1)),
  isRevenge,
  revengeLogId,
  buildings: blds
 }
}

function startCloudRivalScout(rv, isRevenge = false, revengeLogId = 0){
 let foe = buildFoeFromCloudData(rv, isRevenge, revengeLogId)
 if(!foe.buildings.length) return startRaidScout()
 startRaidScout(foe)
}

async function startRaidMatchmaking(){
 if(current !== 'clash') clashHub()
 let C = ensureClash()
 if(typeof cloudApi === 'function' && P.store?.consent){
  syncMyClashBaseCloud(true)
  let excl = recentCloudRivals.slice(-4).join(',')
  let res = await cloudApi('GET', '/api/clash/match?trophies=' + C.trophies + (excl ? '&exclude=' + encodeURIComponent(excl) : ''))
  if(res?.ok && res.rival?.buildings?.length){
   recentCloudRivals.push(res.rival.uid)
   startCloudRivalScout(res.rival, false, 0)
   clashCallout('🌐 已匹配到在线城池：【' + res.rival.name + '】！')
   return
  }
 }
 startRaidScout()
}

async function openClashBattleLogs(tab = 'def'){
 let C = ensureClash()
 let cloudDefs = [], cloudAtks = []
 if(typeof cloudApi === 'function' && P.store?.consent && P.store?.token){
  let res = await cloudApi('GET', '/api/clash/logs')
  if(res?.ok){ cloudDefs = res.defenses || []; cloudAtks = res.attacks || [] }
 }
 let allDefs = [
  ...cloudDefs.map(d => ({...d, isCloud:true})),
  ...(C.localDefLogs || []).map(d => ({...d, isCloud:false, canRevenge:!d.revenged && d.attackerBuildings?.length >= 3}))
 ]
 let allAtks = [...cloudAtks, ...(C.localAtkLogs || [])]
 window._revengeCache = allDefs

 let rowsHtml = tab === 'def'
  ? (allDefs.length ? allDefs.map((d, i) =>
     '<div class="line" style="align-items:center;gap:8px;padding:8px 4px">' +
      '<div class="grow"><b>' + (d.isCloud ? '🌐 ' : '🏴‍☠️ ') + esc(d.attackerName) + ' <span style="color:#d97706">' + '★'.repeat(d.stars || 0) + '</span> (' + d.pct + '%)</b>' +
      '<small style="display:block;color:#526e86">' + (d.gold ? '被掠夺 🪙' + d.gold + ' 💜' + d.elx : '🏦 皇家金库完美护产（零损失）') + (d.isRevenge ? ' · 对方复仇战' : '') + '</small></div>' +
      (d.canRevenge
       ? btn('🔥 复仇 (1.3×赏金)', 'launchRevengeRaid(' + i + ')', 'small active', 'style="min-height:32px;font-size:11.5px;background:linear-gradient(180deg,#f97316,#dc2626);border-color:#fde68a"')
       : '<small style="color:#64748b">' + (d.revenged ? '✓ 已复仇' : '已结算') + '</small>') +
     '</div>').join('') : '<p class="note centerNote">暂无城防受袭记录</p>')
  : (allAtks.length ? allAtks.slice(0, 15).map(a =>
     '<div class="line" style="padding:7px 4px"><div><b>⚔️ 攻打 ' + esc(a.defenderName) + ' · ' + '★'.repeat(a.stars || 0) + ' (' + a.pct + '%)</b>' +
     '<small style="display:block;color:#526e86">掠夺 🪙+' + a.gold + ' 💜+' + a.elx + '</small></div>' +
     '<b style="color:#0c6d8c">🏆 ' + (a.cupDelta >= 0 ? '+' + a.cupDelta : a.cupDelta) + '</b></div>').join('')
    : '<p class="note centerNote">暂无进攻战绩，快去搜索对手掠夺资源吧！</p>')

 modal('<div class="row"><h2>📜 3D 云城攻防战报</h2>' + circ('close','closePop()','关闭') + '</div>' +
  '<div class="tabs" style="margin:6px 0 8px">' +
   btn('🛡️ 防守与复仇 (' + allDefs.filter(x => x.canRevenge).length + ')', "openClashBattleLogs('def')", 'small ' + (tab === 'def' ? 'active' : '')) +
   btn('⚔️ 进攻战绩 (' + allAtks.length + ')', "openClashBattleLogs('atk')", 'small ' + (tab === 'atk' ? 'active' : '')) +
   (P.store?.consent ? btn('🏆 全服云城榜', "leaderboardModal('clash')", 'small') : '') +
  '</div>' +
  '<div class="legalScroll" style="max-height:52vh;padding:4px 8px">' + rowsHtml + '</div>')
}

function launchRevengeRaid(idx){
 let d = (window._revengeCache || [])[idx]
 if(!d || !d.attackerBuildings?.length) return notice('无法加载对方城防数据')
 closePop()
 startCloudRivalScout({
  uid: d.isCloud ? d.attackerUid : '',
  name: d.attackerName,
  provider: d.isCloud ? 'wechat' : 'official',
  buildings: d.attackerBuildings
 }, true, d.id)
 clashCallout('🔥 复仇之战开启！本战可掠夺 1.3 倍金币与圣水赏金！')
}

// ============================================================================
// Base Blueprint Share Code (Share 3D Fortress or Raid a Friend's Base Code!)
// ============================================================================
function encodeClashBlueprint(){
 let C = ensureClash()
 let payload = {
  n: (P.nurture?.name || '云海领主').slice(0, 10),
  cup: C.trophies,
  b: C.buildings.map(x => [x.type, x.lv, x.gx, x.gz])
 }
 return 'SKY3D-' + btoa(unescape(encodeURIComponent(JSON.stringify(payload))))
}

function clashBlueprintModal(){
 let code = encodeClashBlueprint()
 modal('<div class="row"><h2>🔗 3D 城防阵型码 · 好友切磋</h2>' + circ('close', 'closePop()', '关闭') + '</div>' +
  '<p class="note">复制你的 3D 城堡阵型码发给微信/QQ好友，对方粘贴后即可直接派兵攻打你的 3D 防御阵型！</p>' +
  '<textarea id="bpMyBox" readonly style="height:66px;font-size:11.5px">' + esc(code) + '</textarea>' +
  btn('复制我的 3D 城防码', "navigator.clipboard?.writeText($('#bpMyBox').value);notice('已复制 3D 城防阵型码！')", 'soft') +
  cap('攻打好友的 3D 城堡') +
  '<input id="bpFoeIn" type="text" placeholder="在此粘贴好友发来的 SKY3D-... 阵型码" style="width:100%;padding:8px 10px;border-radius:11px;border:1.5px solid #b6d5e2;margin-bottom:8px;font-size:12.5px">' +
  btn('⚔️ 侦察并攻打该 3D 阵型', 'raidFriendBlueprint()', 'action shine'))
}

function raidFriendBlueprint(){
 let raw = ($('#bpFoeIn')?.value || '').trim()
 if(!raw.startsWith('SKY3D-')) return notice('请输入以 SKY3D- 开头的有效 3D 城防阵型码')
 try{
  let data = JSON.parse(decodeURIComponent(escape(atob(raw.slice(6)))))
  if(!Array.isArray(data.b) || !data.b.length) throw Error('empty')
  let blds = data.b.slice(0, 42).map(([type, lv, gx, gz], idx) => {
   if(!CLASH_BLD[type]) type = 'wall'
   lv = clamp(+lv || 1, 1, 10); gx = clamp(+gx || 0, 0, 9); gz = clamp(+gz || 0, 0, 9)
   let maxHp = bldMaxHp(type, lv)
   return {id: 100 + idx, type, lv, gx, gz, hp: maxHp, maxHp, cdLeft: 0}
  })
  let th = clashHallLv(blds)
  closePop()
  startRaidScout({
   name: '好友切磋 · ' + String(data.n || '神秘城主'),
   trophies: +data.cup || 400,
   lootGold: 260 + th * 95,
   lootElx: 240 + th * 90,
   winCups: 26,
   buildings: blds
  })
 }catch(e){ notice('阵型码解析失败，请确认复制完整') }
}

// ============================================================================
// 2. Clash Raid Mode (侦察敌城 → 疾速识词派兵掠夺金币与圣水!)
// ============================================================================
function generateRivalBase(seedBump = 0){
 let C = ensureClash(), myTh = clashHallLv(C.buildings)
 let tierIdx = clamp(Math.floor((C.trophies + seedBump * 95) / 260), 0, RIVAL_NAMES.length - 1)
 let [baseTitle, minLv] = RIVAL_NAMES[tierIdx]
 let foeLv = clamp(Math.max(minLv, myTh + (seedBump % 2 === 1 ? 1 : 0)), 1, 8)
 let layout = [
  ['hall', 4, 4, foeLv],
  ['vault', 4, 3, foeLv],
  ['mine', 2, 4, foeLv],
  ['mine', 7, 4, Math.max(1, foeLv - 1)],
  ['elixir', 4, 6, foeLv],
  ['elixir', 4, 1, Math.max(1, foeLv - 1)],
  ['barracks', 6, 6, Math.max(1, foeLv - 1)],
  ['cannon', 3, 5, foeLv],
  ['cannon', 6, 4, foeLv],
  ['archer', 5, 3, foeLv],
  ['archer', 2, 3, Math.max(1, foeLv - 1)]
 ]
 if(foeLv >= 2){
  layout.push(['tesla', 5, 5, foeLv], ['mortar', 3, 4, Math.max(1, foeLv - 1)])
 }
 if(foeLv >= 4){
  layout.push(['tesla', 3, 3, foeLv - 1], ['cannon', 5, 6, foeLv - 1])
 }
 // Fortress perimeter walls
 let wallCoords = [[2,2],[3,2],[5,2],[6,2],[2,5],[2,6],[3,6],[6,3],[6,5],[5,7]]
 wallCoords.slice(0, 5 + foeLv).forEach(([wx, wz]) => layout.push(['wall', wx, wz, Math.max(1, foeLv - 1)]))

 // Rotate layout randomly by 0/90/180/270 deg for rich variety!
 let rot = Math.floor(Math.random() * 4)
 let used = new Set(), blds = []
 layout.forEach(([type, gx, gz, lv], idx) => {
  let rx = rot === 1 ? 9 - gz : rot === 2 ? 9 - gx : rot === 3 ? gz : gx
  let rz = rot === 1 ? gx : rot === 2 ? 9 - gz : rot === 3 ? 9 - gx : gz
  let key = rx + ',' + rz
  if(used.has(key)) return
  used.add(key)
  let maxHp = bldMaxHp(type, lv)
  blds.push({id: 200 + idx, type, lv, gx: rx, gz: rz, hp: maxHp, maxHp, cdLeft: Math.random() * 0.6})
 })
 return {
  name: baseTitle + ' #' + (100 + Math.floor(Math.random() * 899)),
  trophies: Math.max(80, C.trophies + Math.floor((Math.random() - 0.3) * 120)),
  lootGold: 280 + foeLv * 115,
  lootElx:  260 + foeLv * 110,
  winCups:  22 + Math.min(14, foeLv * 2),
  buildings: blds
 }
}

let scoutRoll = 0
function startRaidScout(customFoe = null){
 if(current !== 'clash') clashHub()
 let foe = customFoe || generateRivalBase(scoutRoll++)
 let nonWall = foe.buildings.filter(b => b.type !== 'wall').length
 clash3D.mode = 'scout'
 clash3D.editLayout = false
 clash3D.placingType = null
 clash3D.battle = {
  kind: 'raid',
  foe,
  buildings: foe.buildings,
  totalTargets: nonWall,
  destroyedTargets: 0,
  hallDown: false,
  pct: 0,
  stars: 0,
  stolenGold: 0,
  stolenElx: 0,
  timeLeft: 95,
  dropGx: 0,
  dropGz: 4,
  troopIdx: 0,
  spellCharge: 1, // starts with 1 ready-to-charge point (3 = Meteor Strike ready!)
  petCharge: 2,   // 4 = 3D Spirit Pet Hero Ultimate ready!
  combo: 0,
  maxCombo: 0,
  rageTimer: 0,
  freezeTimer: 0,
  units: [],
  uidSeq: 1,
  wordDeck: pickExamGates(curExamKey(), 0, 36),
  wordAt: 0,
  wordShownAt: performance.now(),
  logs: [],
  ended: false
 }
 buildClashScene(foe.buildings)
 setRaidDropZone(0, 4, true)
 renderScoutHud()
}

function setRaidDropZone(gx, gz, silent = false){
 let b = clash3D.battle; if(!b) return
 b.dropGx = gx; b.dropGz = gz
 if(clash3D.dropFlagMesh){
  let wp = gridToWorld(gx, gz)
  clash3D.dropFlagMesh.position.set(wp.x, 0, wp.z)
  clash3D.dropFlagMesh.visible = true
 }
 if(!silent){ fx('tap'); clashCallout('🚩 进攻登陆点已设在 (' + (gx + 1) + ', ' + (gz + 1) + ')') }
}

function renderScoutHud(){
 let b = clash3D.battle; if(!b) return
 $('#clashModeBanner').innerHTML =
  '🔭 <b>侦察敌城：' + esc(b.foe.name) + '</b>（🏆' + b.foe.trophies + '）<br>' +
  '可掠夺 <b>🪙 ' + b.foe.lootGold + ' 金币 · 💜 ' + b.foe.lootElx + ' 圣水</b> · 点击地图边缘可调整 🚩 登陆点'
 $('#clashDock').innerHTML =
  '<div class="clashInspect"><div class="row">' +
   '<div class="grow"><h3>⚔️ 准备攻城 · ' + esc(curExamBook().pill) + '</h3>' +
   '<small>进攻开始后，<b>快速识别单词即可源源不断召唤 3D 兵团与陨星轰炸</b>，2.6 秒内识词触发 ⚡极速精英暴击！</small></div>' +
  '</div>' +
  '<div class="row pair" style="margin-top:7px">' +
   btn('🎲 换一个对手 (-10金)', 'rerollRival()', 'soft', 'style="min-height:40px;font-size:13px"') +
   btn('⚔️ 发起掠夺进攻！', 'beginRaidBattle()', 'action shine', 'style="min-height:40px;font-size:13.5px;margin:0"') +
  '</div></div>'
}

function rerollRival(){
 if(P.money >= 10) P.money -= 10
 fx('tap'); refreshClashResHud(); startRaidMatchmaking()
}

function beginRaidBattle(){
 let b = clash3D.battle; if(!b) return
 clash3D.mode = 'raid'
 b.started = true
 // Immediately deploy 2 vanguard Cat Knights at the 🚩 Drop Flag so battle starts with instant action!
 spawnRaidTroop('knight', false)
 spawnRaidTroop(clashBarracksLv() >= 2 ? 'ranger' : 'knight', false)
 nextBattleWord()
 renderBattleDock()
 clashCallout('⚔️ 攻城开始！快速识词召唤大军与词咒轰炸！')
 fx('win')
}

// ============================================================================
// 3. 3D Home Base Tower Defense Mode (🛡️ 3D 塔防迎敌!)
// ============================================================================
function startTowerDefense(){
 if(current !== 'clash') clashHub()
 let C = ensureClash()
 let defBlds = C.buildings.map(x => {
  let maxHp = bldMaxHp(x.type, x.lv)
  return {...x, hp: maxHp, maxHp, cdLeft: Math.random() * 0.4}
 })
 let th = clashHallLv(defBlds)
 // Build 3 escalating raider waves
 let waveQueue = []
 let totalRaiders = 7 + Math.min(8, th * 2)
 for(let i = 0; i < totalRaiders; i++){
  let edge = i % 4
  let gx = edge === 0 ? 0 : edge === 1 ? 9 : (2 + (i * 3) % 6)
  let gz = edge === 2 ? 0 : edge === 3 ? 9 : (2 + (i * 5) % 6)
  let rType = i === totalRaiders - 1 ? 'boss' : (i % 4 === 3 ? 'airship' : i % 3 === 2 ? 'golem' : 'goblin')
  waveQueue.push({delay: 0.6 + i * 2.2, rType, gx, gz, scale: 1 + (th - 1) * 0.22})
 }
 clash3D.mode = 'defend'
 clash3D.editLayout = false
 clash3D.placingType = null
 clash3D.battle = {
  kind: 'defend',
  buildings: defBlds,
  waveQueue,
  totalRaiders,
  killedRaiders: 0,
  elapsed: 0,
  timeLeft: 90,
  hallDown: false,
  spellCharge: 1,
  petCharge: 2,
  combo: 0,
  maxCombo: 0,
  rageTimer: 0,
  freezeTimer: 0,
  units: [],
  uidSeq: 1,
  wordDeck: pickExamGates(curExamKey(), 0, 36),
  wordAt: 0,
  wordShownAt: performance.now(),
  logs: [],
  ended: false
 }
 buildClashScene(defBlds)
 if(clash3D.dropFlagMesh) clash3D.dropFlagMesh.visible = false
 nextBattleWord()
 renderBattleDock()
 clashCallout('🛡️ 敌军空艇来袭！快速识词触发全塔超载齐射与冰封新星！')
 fx('win')
}

// ============================================================================
// Rapid Word Recognition Command Deck & Real-Time 3D Battle Simulation!
// ============================================================================
function nextBattleWord(){
 let b = clash3D.battle; if(!b) return
 if(b.wordAt >= b.wordDeck.length) b.wordDeck.push(...pickExamGates(curExamKey(), 0, 20))
 b.curQ = b.wordDeck[b.wordAt++]
 b.curOrder = shuffle([0, 1, 2])
 b.wordShownAt = performance.now()
}

function selectRaidTroop(idx){
 let b = clash3D.battle; if(!b) return
 let tr = CLASH_TROOPS[idx]
 if(tr && clashBarracksLv() < tr.unlockLv) return notice('升级【云翼兵营】至 Lv.' + tr.unlockLv + ' 解锁 ' + tr.name + '！')
 b.troopIdx = idx; fx('tap'); renderBattleDock()
}

function castMeteorSpell(){
 let b = clash3D.battle; if(!b || b.ended) return
 if(b.spellCharge < 3) return notice('再识对 ' + (3 - b.spellCharge) + ' 个单词即可满蓄力释放【☄️ 陨星天降】！')
 b.spellCharge = 0; fx('win')
 let spMul = 1 + (clashTechStar('spell') - 1) * 0.25
 if(b.kind === 'raid'){
  // Strike up to 3 alive enemy defenses/buildings + heal allied troops!
  let targets = b.buildings.filter(x => !x.dead && x.type !== 'wall').sort((a, c) => (CLASH_BLD[c.type].atk || 0) - (CLASH_BLD[a.type].atk || 0)).slice(0, 3)
  let dmg = Math.round((260 + clashBarracksLv() * 55) * spMul)
  for(let t of targets){
   let wp = gridToWorld(t.gx, t.gz)
   spawn3DFx('pillar', wp.x, 0, wp.z, 0xf97316)
   spawn3DFx('ring', wp.x, 0.1, wp.z, 0xfacc15)
   damageClashBuilding(t, dmg)
  }
  for(let u of b.units) if(!u.enemy) u.hp = Math.min(u.maxHp, u.hp + u.maxHp * 0.35)
  clashCallout('☄️ 陨星词咒轰炸敌塔 + 全军恢复 35% 生命！')
 } else {
  // Tower Defense: smite all active raiders + freeze 3.5s + repair buildings!
  b.freezeTimer = 3.5
  let dmg = 220 + clashHallLv(b.buildings) * 50
  for(let u of b.units.slice()){
   if(u.enemy){
    spawn3DFx('pillar', u.wx, 0, u.wz, 0x38bdf8)
    damageClashUnit(u, dmg)
   }
  }
  for(let tb of b.buildings) if(!tb.dead) tb.hp = Math.min(tb.maxHp, tb.hp + tb.maxHp * 0.25)
  clashCallout('❄️ 苍穹雷罚！重创全场入侵者、冰封 3.5 秒并修复城防！')
 }
 renderBattleDock()
}

function castPetHeroSkill(){
 let b = clash3D.battle; if(!b || b.ended) return
 if((b.petCharge || 0) < 4) return notice('再识对 ' + (4 - (b.petCharge || 0)) + ' 个单词即可释放【🐾 灵宠觉醒星爆】！')
 b.petCharge = 0; b.rageTimer = Math.max(b.rageTimer, 5.0); fx('win')
 let stg = typeof petForm === 'function' ? petForm().stage : 0
 let pName = typeof petForm === 'function' ? petForm().name : '守护灵宠'
 let pp = clash3D.petMesh ? clash3D.petMesh.position : {x:0, z:0}
 spawn3DFx('ring', pp.x, 0.2, pp.z, 0xfde047)
 spawn3DFx('pillar', pp.x, 0, pp.z, 0xfacc15)
 if(b.kind === 'raid'){
  let dmg = 190 + stg * 65 + clashBarracksLv() * 30
  for(let tb of b.buildings.filter(x => !x.dead && x.type !== 'wall').slice(0, 4)){
   damageClashBuilding(tb, dmg)
  }
  for(let u of b.units) if(!u.enemy) u.hp = u.maxHp
  clashCallout('🐾 ' + pName + '觉醒星爆！全军满血狂暴 + 轰击敌阵！')
 } else {
  b.freezeTimer = Math.max(b.freezeTimer, 3.8)
  let dmg = 210 + stg * 70
  for(let u of b.units.slice()) if(u.enemy) damageClashUnit(u, dmg)
  clashCallout('🐾 ' + pName + '守护圣光！冰封全场敌军并轰击 ' + dmg + ' 伤害！')
 }
 renderBattleDock()
}
function answerBattleWord(oi, btnIdx){
 let b = clash3D.battle; if(!b || b.ended || !b.curQ) return
 let q = b.curQ, ok = oi === q.a
 let elapsedSec = (performance.now() - b.wordShownAt) / 1000
 let isCrit = ok && elapsedSec <= 2.8
 grade(q, ok)
 b.logs.push({q, ok, choice: q.opts[oi]})
 if(q.vIdx != null && ok) P.lexOk['vx' + q.vIdx] = 1

 if(ok){
  b.combo++; b.maxCombo = Math.max(b.maxCombo, b.combo)
  b.spellCharge = Math.min(3, b.spellCharge + 1)
  b.petCharge = Math.min(4, (b.petCharge || 0) + 1)
  if(b.combo >= 3) b.rageTimer = 4.5
  fx(isCrit ? 'win' : 'good')
  let w = q.vIdx != null ? VOCAB8[q.vIdx] : null
  if(w && canHear()) speakWords(w.en, 0.98, 'clash')

  if(b.kind === 'raid'){
   let tKey = CLASH_TROOPS[b.troopIdx]?.key || 'knight'
   spawnRaidTroop(tKey, isCrit)
   // Also fire an immediate 3D Sky Word-Bolt onto nearest enemy building!
   let aliveB = b.buildings.filter(x => !x.dead && x.type !== 'wall')
   if(aliveB.length){
    let dp = gridToWorld(b.dropGx, b.dropGz)
    aliveB.sort((a, c) => {
     let pa = gridToWorld(a.gx, a.gz), pc = gridToWorld(c.gx, c.gz)
     return Math.hypot(pa.x - dp.x, pa.z - dp.z) - Math.hypot(pc.x - dp.x, pc.z - dp.z)
    })
    let hitB = aliveB[0], hp = gridToWorld(hitB.gx, hitB.gz)
    let boltDmg = Math.round((95 + clashBarracksLv() * 24) * (isCrit ? 1.55 : 1))
    spawn3DFx('beam', dp.x, 3.8, dp.z, isCrit ? 0xfde047 : 0x38bdf8, hp.x, 0.8, hp.z)
    spawn3DFx('burst', hp.x, 0.8, hp.z, isCrit ? 0xfacc15 : 0x38bdf8)
    damageClashBuilding(hitB, boltDmg)
   }
   clashCallout((isCrit ? '⚡ 极速暴击！召唤精英' : '⚔️ 识词成功！出击') + CLASH_TROOPS[b.troopIdx].name + (b.combo >= 3 ? ' · 🔥狂暴 ×' + b.combo : ''))
  } else {
   // Tower Defense: All alive defense towers immediately fire an Overcharge Volley!
   if(isCrit) b.freezeTimer = Math.max(b.freezeTimer, 2.2)
   fireDefenseOvercharge(isCrit)
   for(let tb of b.buildings) if(!tb.dead) tb.hp = Math.min(tb.maxHp, tb.hp + tb.maxHp * (isCrit ? 0.12 : 0.06))
   clashCallout((isCrit ? '❄️ 极速冰封超载！' : '⚡ 全塔识词齐射！') + '城防修复 +' + (isCrit ? '12%' : '6%'))
  }
 } else {
  b.combo = 0; b.rageTimer = 0; fx('bad')
  clashCallout('✗ ' + gateAnswer(q) + '（已收入错题本）')
 }
 nextBattleWord()
 if(!b.ended) renderBattleDock()
}

function spawnRaidTroop(key, elite = false){
 let b = clash3D.battle; if(!b) return
 let meta = CLASH_TROOPS.find(t => t.key === key) || CLASH_TROOPS[0]
 let brLv = clashBarracksLv(), techStar = clashTechStar(meta.key)
 let petBonus = 1 + ((P.nurture?.petXp || 0) > 200 ? 0.12 : 0.04)
 let mul = (1 + (brLv - 1) * 0.16) * (1 + (techStar - 1) * 0.20) * (elite ? 1.45 : 1) * petBonus
 let wp = gridToWorld(b.dropGx, b.dropGz)
 let jitterX = (Math.random() - 0.5) * 0.55, jitterZ = (Math.random() - 0.5) * 0.55
 let u = {
  uid: b.uidSeq++,
  enemy: false,
  key: meta.key,
  name: meta.name,
  elite,
  fly: meta.fly,
  pref: meta.pref,
  wallMul: meta.wallMul || 1,
  splash: meta.splash || 0,
  hp: Math.round(meta.hp * mul),
  maxHp: Math.round(meta.hp * mul),
  atk: Math.round(meta.atk * mul),
  range: meta.range * CLASH_CELL * 0.82,
  spd: meta.spd * CLASH_CELL * 0.72,
  cd: meta.cd,
  cdLeft: 0.1,
  wx: wp.x + jitterX,
  wz: wp.z + jitterZ
 }
 b.units.push(u)
 if(clash3D.webglOk && clash3D.scene){
  let m = create3DUnitModel(u)
  m.position.set(u.wx, 0, u.wz)
  clash3D.scene.add(m)
  clash3D.unitMeshes.set(u.uid, m)
  spawn3DFx('ring', u.wx, 0.08, u.wz, elite ? 0xfacc15 : 0x38bdf8)
 }
}

function spawnEnemyRaider(spec){
 let b = clash3D.battle; if(!b) return
 let wp = gridToWorld(spec.gx, spec.gz), sc = spec.scale || 1
 let defs = {
  goblin:  {hp: 260, atk: 42, range: 0.95, spd: 1.75, cd: 0.95, fly: false, boss: false},
  golem:   {hp: 680, atk: 68, range: 1.05, spd: 1.15, cd: 1.25, fly: false, boss: false},
  airship: {hp: 390, atk: 58, range: 2.35, spd: 1.65, cd: 1.05, fly: true,  boss: false},
  boss:    {hp: 1350,atk: 95, range: 1.45, spd: 1.20, cd: 1.10, fly: false, boss: true}
 }[spec.rType]
 let dfMul = (P.diff ?? 0) === 0 ? 0.78 : (P.diff ?? 0) === 1 ? 1.0 : 1.22
 let u = {
  uid: b.uidSeq++,
  enemy: true,
  key: spec.rType,
  fly: defs.fly,
  boss: defs.boss,
  pref: 'any',
  wallMul: 1,
  splash: defs.boss ? 1.1 : 0,
  hp: Math.round(defs.hp * sc * dfMul),
  maxHp: Math.round(defs.hp * sc * dfMul),
  atk: Math.round(defs.atk * sc * dfMul),
  range: defs.range,
  spd: defs.spd,
  cd: defs.cd,
  cdLeft: 0.2,
  wx: wp.x,
  wz: wp.z
 }
 b.units.push(u)
 if(clash3D.webglOk && clash3D.scene){
  let m = create3DUnitModel(u)
  m.position.set(u.wx, 0, u.wz)
  clash3D.scene.add(m)
  clash3D.unitMeshes.set(u.uid, m)
  spawn3DFx('ring', u.wx, 0.08, u.wz, 0xef4444)
 }
}

function fireDefenseOvercharge(isCrit){
 let b = clash3D.battle; if(!b) return
 let enemies = b.units.filter(u => u.enemy && !u.dead)
 if(!enemies.length) return
 let towers = b.buildings.filter(t => !t.dead && CLASH_BLD[t.type].kind === 'def')
 for(let tw of towers){
  let meta = CLASH_BLD[tw.type], tp = gridToWorld(tw.gx, tw.gz)
  let valid = enemies.filter(e => meta.air || !e.fly)
  if(!valid.length) valid = enemies
  valid.sort((a, c) => Math.hypot(a.wx - tp.x, a.wz - tp.z) - Math.hypot(c.wx - tp.x, c.wz - tp.z))
  let target = valid[0]; if(!target) continue
  let dmg = Math.round(bldAtk(tw.type, tw.lv) * (isCrit ? 1.35 : 0.95))
  spawn3DFx('beam', tp.x, 0.95, tp.z, tw.type === 'tesla' ? 0x22d3ee : 0xfacc15, target.wx, target.fly ? 1.65 : 0.45, target.wz)
  damageClashUnit(target, dmg)
 }
}

function damageClashBuilding(bld, dmg){
 let b = clash3D.battle; if(!b || bld.dead) return
 let prevHp = bld.hp, wp = gridToWorld(bld.gx, bld.gz)
 bld.hp = Math.max(0, bld.hp - dmg)
 spawnClashPopup(wp.x + (Math.random()-.5)*0.3, 1.1, wp.z, '-' + dmg, 'dmg')
 // Raid resource looting proportional to HP dealt on resource/core buildings!
 if(b.kind === 'raid' && ['hall','mine','vault','elixir'].includes(bld.type)){
  let share = (prevHp - bld.hp) / bld.maxHp, gBefore = b.stolenGold, eBefore = b.stolenElx
  if(['hall','mine','vault'].includes(bld.type)) b.stolenGold = Math.min(b.foe.lootGold, b.stolenGold + Math.ceil(b.foe.lootGold * 0.24 * share))
  if(['hall','elixir','vault'].includes(bld.type)) b.stolenElx = Math.min(b.foe.lootElx, b.stolenElx + Math.ceil(b.foe.lootElx * 0.24 * share))
  if(b.stolenGold > gBefore) spawnClashPopup(wp.x - 0.2, 1.45, wp.z, '+' + (b.stolenGold - gBefore) + '🪙', 'gold')
  else if(b.stolenElx > eBefore) spawnClashPopup(wp.x + 0.2, 1.45, wp.z, '+' + (b.stolenElx - eBefore) + '💜', 'elx')
 }
 if(bld.hp <= 0){
  bld.dead = true
  let wp = gridToWorld(bld.gx, bld.gz)
  spawn3DFx('burst', wp.x, 0.6, wp.z, bld.type === 'hall' ? 0xfacc15 : 0xf97316)
  spawn3DFx('ring', wp.x, 0.1, wp.z, 0xfef08a)
  addOrRefreshBuildingMesh(bld)
  fx('coin')
  if(bld.type === 'hall') b.hallDown = true
  if(bld.type !== 'wall') b.destroyedTargets = (b.destroyedTargets || 0) + 1
  if(b.kind === 'raid'){
   b.pct = Math.min(100, Math.round((b.destroyedTargets / Math.max(1, b.totalTargets)) * 100))
   b.stars = (b.pct >= 50 ? 1 : 0) + (b.hallDown ? 1 : 0) + (b.pct >= 100 ? 1 : 0)
   if(b.pct >= 100){
    b.stolenGold = b.foe.lootGold; b.stolenElx = b.foe.lootElx
    finishClashBattle(true)
   }
  } else if(bld.type === 'hall'){
   finishClashBattle(false)
  }
 }
}

function damageClashUnit(u, dmg){
 let b = clash3D.battle; if(!b || u.dead) return
 u.hp -= dmg
 if(u.hp <= 0){
  u.dead = true
  spawn3DFx('burst', u.wx, u.fly ? 1.6 : 0.4, u.wz, u.enemy ? 0xf43f5e : 0x60a5fa)
  let m = clash3D.unitMeshes.get(u.uid)
  if(m && clash3D.scene){ clash3D.scene.remove(m); clash3D.unitMeshes.delete(u.uid) }
  b.units = b.units.filter(x => x.uid !== u.uid)
  if(b.kind === 'defend' && u.enemy){
   b.killedRaiders++
   if(b.killedRaiders >= b.totalRaiders && !b.waveQueue.length){
    finishClashBattle(true)
   }
  }
 }
}

function stepClashBattle(dt){
 let b = clash3D.battle; if(!b || b.ended) return
 b.timeLeft -= dt
 b.elapsed = (b.elapsed || 0) + dt
 if(b.rageTimer > 0) b.rageTimer = Math.max(0, b.rageTimer - dt)
 if(b.freezeTimer > 0) b.freezeTimer = Math.max(0, b.freezeTimer - dt)

 // Update speed crit gauge smoothly
 let critBar = $('#critBarFill')
 if(critBar){
  let leftRatio = clamp(1 - ((performance.now() - b.wordShownAt) / 2800), 0, 1)
  critBar.style.width = (leftRatio * 100).toFixed(1) + '%'
 }
 let hdr = $('#clashLiveStats')
 if(hdr){
  if(b.kind === 'raid'){
   let sHtml = [1, 2, 3].map(i => '<span class="' + (b.stars >= i ? 'lit' : '') + '">★</span>').join('')
   hdr.innerHTML = '⏱️ ' + Math.ceil(Math.max(0, b.timeLeft)) + 's · 摧毁 <b>' + b.pct + '%</b><span class="clashStars">' + sHtml + '</span> · 已掠夺 <b>🪙' + b.stolenGold + ' 💜' + b.stolenElx + '</b>'
  } else {
   hdr.innerHTML = '🛡️ 守城剩余 ⏱️ ' + Math.ceil(Math.max(0, b.timeLeft)) + 's · 已击退 <b>' + b.killedRaiders + ' / ' + b.totalRaiders + '</b> 波敌军'
  }
 }

 if(b.timeLeft <= 0){
  finishClashBattle(b.kind === 'raid' ? b.stars > 0 : !b.hallDown)
  return
 }

 // Spawn scheduled raiders in Tower Defense mode
 if(b.kind === 'defend' && b.waveQueue.length){
  while(b.waveQueue.length && b.waveQueue[0].delay <= b.elapsed){
   spawnEnemyRaider(b.waveQueue.shift())
  }
 }

 // 0. 3D Spirit Pet Companion auto-assist bolt every 2.1s!
 clash3D.petCd = (clash3D.petCd || 1.5) - dt
 if(clash3D.petCd <= 0 && clash3D.petMesh){
  clash3D.petCd = 2.1
  let stg = typeof petForm === 'function' ? petForm().stage : 0
  let pDmg = 34 + stg * 16, pp = clash3D.petMesh.position
  if(b.kind === 'raid'){
   let aliveB = b.buildings.filter(x => !x.dead && x.type !== 'wall')
   if(aliveB.length){
    let t = aliveB[0], tp = gridToWorld(t.gx, t.gz)
    spawn3DFx('beam', pp.x, pp.y, pp.z, 0xfde047, tp.x, 0.7, tp.z)
    damageClashBuilding(t, pDmg)
   }
  } else {
   let foes = b.units.filter(u => u.enemy && !u.dead)
   if(foes.length){
    let t = foes[0]
    spawn3DFx('beam', pp.x, pp.y, pp.z, 0xfde047, t.wx, t.fly ? 1.6 : 0.4, t.wz)
    damageClashUnit(t, pDmg)
   }
  }
 }

 // 1. Step Units (Allied Raid Troops in Raid mode, or Enemy Raiders in Defend mode)
 let rageMul = b.rageTimer > 0 ? 1.42 : 1.0
 for(let u of b.units.slice()){
  if(u.dead) continue
  let spdMul = u.enemy ? (b.freezeTimer > 0 ? 0.52 : 1) : rageMul
  u.cdLeft = Math.max(0, u.cdLeft - dt * spdMul)

  // Pick best target building
  let candidates = b.buildings.filter(x => !x.dead && (u.fly ? x.type !== 'wall' : true))
  let nonWalls = candidates.filter(x => x.type !== 'wall')
  let pool = nonWalls.length ? nonWalls : candidates
  if(u.pref === 'def'){
   let defs = pool.filter(x => CLASH_BLD[x.type].kind === 'def')
   if(defs.length) pool = defs
  }
  if(!pool.length) continue
  pool.sort((a, c) => {
   let pa = gridToWorld(a.gx, a.gz), pc = gridToWorld(c.gx, c.gz)
   return Math.hypot(pa.x - u.wx, pa.z - u.wz) - Math.hypot(pc.x - u.wx, pc.z - u.wz)
  })
  let target = pool[0], tp = gridToWorld(target.gx, target.gz)
  // If ground unit's path is blocked by an adjacent alive wall, engage the blocking wall!
  if(!u.fly){
   let walls = b.buildings.filter(x => !x.dead && x.type === 'wall')
   for(let wl of walls){
    let wp = gridToWorld(wl.gx, wl.gz)
    if(Math.hypot(wp.x - u.wx, wp.z - u.wz) < 0.92 && Math.hypot(wp.x - tp.x, wp.z - tp.z) < Math.hypot(u.wx - tp.x, u.wz - tp.z)){
     target = wl; tp = wp; break
    }
   }
  }

  let dx = tp.x - u.wx, dz = tp.z - u.wz, dist = Math.hypot(dx, dz)
  let mesh = clash3D.unitMeshes.get(u.uid)
  if(mesh){
   mesh.rotation.y = Math.atan2(dx, dz)
   if(mesh.userData.wingL){
    let flap = Math.sin(clash3D.t * 14 + u.uid) * 0.42
    mesh.userData.wingL.rotation.z = flap
    mesh.userData.wingR.rotation.z = -flap
   }
  }
  if(dist > u.range){
   let step = Math.min(dist - u.range * 0.85, u.spd * spdMul * dt)
   u.wx += (dx / dist) * step
   u.wz += (dz / dist) * step
   if(mesh) mesh.position.set(u.wx, !u.fly ? Math.abs(Math.sin(clash3D.t * 9 + u.uid)) * 0.08 : 0, u.wz)
  } else if(u.cdLeft <= 0){
   u.cdLeft = u.cd
   let hitDmg = Math.round(u.atk * (target.type === 'wall' ? (u.wallMul || 1) : 1))
   spawn3DFx('beam', u.wx, u.fly ? 1.65 : 0.45, u.wz, u.enemy ? 0xef4444 : (u.elite ? 0xfacc15 : 0x38bdf8), tp.x, 0.5, tp.z)
   damageClashBuilding(target, hitDmg)
   if(u.splash > 0){
    for(let nb of b.buildings){
     if(!nb.dead && nb.id !== target.id){
      let np = gridToWorld(nb.gx, nb.gz)
      if(Math.hypot(np.x - tp.x, np.z - tp.z) <= u.splash * CLASH_CELL) damageClashBuilding(nb, Math.round(hitDmg * 0.5))
     }
    }
   }
  }
 }

 // 2. Step 3D Defense Towers (Enemy towers shoot player troops in Raid; Player towers shoot raiders in Defend!)
 let wantEnemyTargets = b.kind === 'defend'
 let foeUnits = b.units.filter(u => !u.dead && u.enemy === wantEnemyTargets)
 if(!foeUnits.length) return
 let easyDefMul = (b.kind === 'raid' && (P.diff ?? 0) === 0) ? 0.68 : 1.0

 for(let tw of b.buildings){
  if(tw.dead) continue
  let meta = CLASH_BLD[tw.type]; if(meta.kind !== 'def') continue
  tw.cdLeft = Math.max(0, (tw.cdLeft || 0) - dt)
  let tp = gridToWorld(tw.gx, tw.gz), maxR = meta.range * CLASH_CELL * 0.78
  let inRange = foeUnits.filter(u => (meta.air || !u.fly) && Math.hypot(u.wx - tp.x, u.wz - tp.z) <= maxR)
  if(!inRange.length) continue
  inRange.sort((a, c) => Math.hypot(a.wx - tp.x, a.wz - tp.z) - Math.hypot(c.wx - tp.x, c.wz - tp.z))
  let target = inRange[0]
  // Swivel 3D cannon / mortar turret head to track target!
  let bMesh = clash3D.bldMeshes.get(tw.id)
  if(bMesh?.userData?.turret){
   bMesh.userData.turret.rotation.y = Math.atan2(target.wx - tp.x, target.wz - tp.z)
  }
  if(tw.cdLeft <= 0){
   tw.cdLeft = meta.cd
   let dmg = Math.round(bldAtk(tw.type, tw.lv) * easyDefMul)
   let col = tw.type === 'tesla' ? 0x22d3ee : tw.type === 'mortar' ? 0xf97316 : tw.type === 'archer' ? 0x34d399 : 0xfef08a
   spawn3DFx('beam', tp.x, 0.9, tp.z, col, target.wx, target.fly ? 1.65 : 0.4, target.wz)
   damageClashUnit(target, dmg)
   if(meta.chain && inRange[1]){
    spawn3DFx('beam', target.wx, 0.5, target.wz, 0x22d3ee, inRange[1].wx, inRange[1].fly ? 1.65 : 0.4, inRange[1].wz)
    damageClashUnit(inRange[1], Math.round(dmg * 0.65))
   }
   if(meta.splash){
    spawn3DFx('ring', target.wx, 0.1, target.wz, 0xf97316)
    for(let ou of inRange.slice(1)){
     if(Math.hypot(ou.wx - target.wx, ou.wz - target.wz) <= meta.splash) damageClashUnit(ou, Math.round(dmg * 0.6))
    }
   }
  }
 }
}

function settleClashEarly(){
 let b = clash3D.battle; if(!b) return
 finishClashBattle(b.kind === 'raid' ? b.stars > 0 : false)
}

function renderBattleDock(){
 let b = clash3D.battle, banner = $('#clashModeBanner'), dock = $('#clashDock')
 if(!b || !banner || !dock) return
 let exSlot = $('#clashExamSlot')
 if(exSlot) exSlot.innerHTML = '<span class="cRes">📚 ' + esc(curExamBook().short) + '</span>'
 banner.innerHTML = '<span id="clashLiveStats">准备战斗…</span> ' +
  btn(b.kind === 'raid' ? '结算撤军' : '结束守城', 'settleClashEarly()', 'small', 'style="min-height:24px;padding:2px 9px;font-size:11.5px;margin-left:6px"')

 let brLv = clashBarracksLv()
 let petReady = (b.petCharge || 0) >= 4
 let petBtnHtml = '<button class="troopCard spell ' + (petReady ? 'ready' : '') + '" style="flex-direction:row;min-height:26px;padding:2px 8px;gap:4px" onclick="castPetHeroSkill()"><b>🐾</b><span>' + (petReady ? '灵宠觉醒!' : '灵宠 ' + (b.petCharge||0) + '/4') + '</span></button>'
 let cardsHtml = b.kind === 'raid'
  ? '<div class="troopBar">' +
     CLASH_TROOPS.map((t, i) => {
      let locked = brLv < t.unlockLv, st = clashTechStar(t.key)
      return '<button class="troopCard ' + (b.troopIdx === i ? 'sel' : '') + '" onclick="selectRaidTroop(' + i + ')">' +
       '<b>' + t.icon + '</b><span>' + t.name + (st > 1 ? '★' + st : '') + '</span><em>' + (locked ? '兵营Lv.' + t.unlockLv : '识词召唤') + '</em></button>'
     }).join('') +
     '<button class="troopCard spell ' + (b.spellCharge >= 3 ? 'ready' : '') + '" onclick="castMeteorSpell()">' +
      '<b>☄️</b><span>陨星★' + clashTechStar('spell') + '</span><em>' + (b.spellCharge >= 3 ? '点击轰炸!' : b.spellCharge + '/3 蓄力') + '</em></button>' +
    '</div>'
  : '<div class="row" style="justify-content:space-between;margin-bottom:6px;gap:5px">' +
     '<small style="color:#a5f3fc;font-weight:bold">🛡️ 识词 = 全塔齐射 · 连击 ×' + b.combo + '</small>' +
     '<div class="row" style="gap:5px">' + petBtnHtml +
     '<button class="troopCard spell ' + (b.spellCharge >= 3 ? 'ready' : '') + '" style="flex-direction:row;min-height:26px;padding:2px 8px;gap:4px" onclick="castMeteorSpell()"><b>❄️</b><span>雷罚 ' + b.spellCharge + '/3</span></button></div>' +
    '</div>'

 let q = b.curQ, clue = gateClue(q)
 dock.innerHTML =
  '<div class="raidDeck">' +
   cardsHtml +
   '<div class="wordCmdBox">' +
    '<div class="critTrack"><u id="critBarFill" style="width:100%"></u></div>' +
    '<div class="wordPromptRow">' +
     '<strong>⚡ ' + gateNames[q.kind || 0] + '：' + esc(q.word) + '</strong>' +
     (b.kind === 'raid' ? petBtnHtml : '<small>' + (b.combo > 1 ? '🔥 连击 ×' + b.combo + ' · ' : '') + esc(clue ? clue.slice(0, 16) : curExamBook().short) + '</small>') +
    '</div>' +
    '<div class="wordChoices">' +
     b.curOrder.map((oi, bi) => '<button class="wAtkBtn" onclick="answerBattleWord(' + oi + ',' + bi + ')">' + esc(q.opts[oi]) + '</button>').join('') +
    '</div>' +
   '</div>' +
  '</div>'
}

function finishClashBattle(victory){
 let b = clash3D.battle; if(!b || b.ended) return
 b.ended = true
 stopClashLoop()
 let C = ensureClash()
 let goldGain = 0, elxGain = 0, cupDelta = 0, title = ''

 if(b.kind === 'raid'){
  let win = b.stars > 0 || victory
  // Even on partial raid, you keep every single Gold & Elixir coin your troops looted!
  goldGain = b.stolenGold + (win ? 50 * b.stars : 20)
  elxGain  = b.stolenElx  + (win ? 55 * b.stars : 20)
  cupDelta = win ? Math.round(b.foe.winCups * (0.4 + b.stars * 0.25)) : -Math.min(10, Math.floor(C.trophies * 0.04))
  if(win) C.raidsWon = (C.raidsWon || 0) + 1
  title = win ? ('攻城胜利 · ' + '★'.repeat(Math.max(1, b.stars)) + ' (' + b.pct + '%)') : ('攻城结束 · 摧毁 ' + b.pct + '%')
 } else {
  let win = !b.hallDown && (victory || b.killedRaiders >= Math.ceil(b.totalRaiders * 0.5))
  let th = clashHallLv(C.buildings)
  goldGain = win ? 180 + th * 45 : 65
  elxGain  = win ? 200 + th * 50 : 75
  cupDelta = win ? 18 : 0
  if(win) C.defWon = (C.defWon || 0) + 1
  title = win ? ('🛡️ 3D 守城大捷！击退 ' + b.killedRaiders + '/' + b.totalRaiders + ' 敌军') : '主堡失守 · 仍获防守补贴'
 }

 P.money += goldGain
 C.elixir = Math.min(clashMaxElixir(), C.elixir + elxGain)
 C.trophies = Math.max(0, C.trophies + cupDelta)
 if(P.store) P.store.rankRp = Math.max(P.store.rankRp || 1000, 900 + C.trophies)
 if(b.kind === 'raid'){
  // Mark local revenge completed or record local attack log, plus report to Cloud Server if logged in!
  if(b.foe.isRevenge && b.foe.revengeLogId){
   let loc = (C.localDefLogs || []).find(x => x.id === b.foe.revengeLogId)
   if(loc) loc.revenged = true
  }
  C.localAtkLogs = C.localAtkLogs || []
  if(!b.foe.isCloud || !P.store?.token){
   C.localAtkLogs.unshift({defenderName: b.foe.rawName || b.foe.name, stars: b.stars, pct: b.pct, gold: goldGain, elx: elxGain, cupDelta, isRevenge: !!b.foe.isRevenge, ts: Math.floor(Date.now()/1000)})
   if(C.localAtkLogs.length > 15) C.localAtkLogs.length = 15
  }
  if(typeof cloudApi === 'function' && P.store?.consent && P.store?.token){
   cloudApi('POST', '/api/clash/report', {
    defenderUid: b.foe.uid || '',
    defenderName: b.foe.rawName || b.foe.name,
    stars: b.stars,
    pct: b.pct,
    gold: goldGain,
    elx: elxGain,
    cupDelta,
    revengeLogId: b.foe.isCloud ? (b.foe.revengeLogId || 0) : 0,
    attackerTrophies: C.trophies,
    attackerBuildings: C.buildings.map(x => [x.type, x.lv, x.gx, x.gz])
   })
  }
 }
 let xpGain = typeof grantGrowth === 'function' ? grantGrowth(28 + b.maxCombo * 3, 2) : (P.xp += 30, save(), 30)
 save(); fx('win')

 page('debrief', sparkle() +
  '<div class="scroll"><div class="paper report">' +
   cap('3D 云城争霸 · ' + (b.kind === 'raid' ? (b.foe.isRevenge ? '🔥 复仇战报' : '掠夺战报') : '塔防战报')) +
   '<h2>' + esc(title) + '</h2>' +
   '<div class="row" style="justify-content:center;flex-wrap:wrap;gap:6px;margin:10px 0">' +
    pill('🪙 +' + goldGain + ' 金币') +
    pill('💜 +' + elxGain + ' 圣水') +
    pill('🏆 ' + (cupDelta >= 0 ? '+' + cupDelta : cupDelta) + ' 杯') +
    pill('经验 +' + xpGain) +
   '</div>' +
   '<p class="note">本局疾速识词最高连击 <b>×' + b.maxCombo + '</b>（共识词 ' + b.logs.length + ' 个）。掠夺的金币与圣水已存入云城宝库，可立即回城背词升级建筑或研发兵种科技！</p>' +
   '<div class="row pair">' +
    btn('🏰 返回 3D 云城升级', 'clashHub()', 'action shine') +
    btn(b.kind === 'raid' ? '⚔️ 继续匹配对手' : '🛡️ 再战 3D 塔防', b.kind === 'raid' ? 'startRaidMatchmaking()' : 'startTowerDefense()', 'soft active') +
   '</div>' +
   (b.logs.length ? cap('本战识词复盘') + b.logs.slice(0, 20).map(v => '<div class="netNote ' + (v.ok ? 'ok' : 'miss') + '">' + noteFor(v.q, v.choice) + '</div>').join('') : '') +
  '</div></div>', clashHub, 'night')
}
