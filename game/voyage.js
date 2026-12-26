'use strict';
const seas=[
 ['desert','流沙之都','金翼圣甲','驼铃信标 绿洲坐标 琉璃塔影 沙海逆风 甲虫王陵','风从沙丘背后吹来。接住信标发来的反义词。|绿洲的坐标藏在峡谷里，留意电台对数字的更正。|塔尖的光会晃眼，先读清词门要求。|越过最后一座沙丘，找回失踪的商队。|金翼圣甲守住王陵，击穿它的黄金铠甲！'],
 ['reef','珊瑚海域','刺球海王','深蓝来函 泡沫航道 珍珠白塔 鲸歌共鸣 暗礁之王','海水漫进了邮袋，送信前先补全残缺的短语。|气泡裹住了包裹，赶在它们浮出水面前追回来。|塔中藏着涨潮时间表，留神电台里的改口。|鲸群正在迁徙，跟着它们唱出的节拍飞。|尖刺封锁海面，击破泡泡护盾！'],
 ['garden','翡翠雨林','藤冠翼龙','青藤悬桥 萤火暗号 古树回响 绿羽风洞 龙栖秘境','青藤间出现了三种词门，只能靠顶部指令辨认。|萤火虫围成的箭头指向哪座树屋？|把植物考察队的手稿带回空港。|看清雷云的方向，横风会让它变道。|藤冠翼龙在林冠上空盘旋，准备迎战！'],
 ['forge','蒸汽天城','发条守卫','黄铜港口 空中列车 齿轮钟楼 蒸汽核心 铁翼要塞','维修队发来急件，让空中列车重新启动。|分清列车的原定时间和实际发车时间。|数清钟声，送走最后一班邮车。|蒸汽会遮住视线，小心飞行中的移动雷云。|发条守卫拦住了空港，逐层拆除它的装甲。'],
 ['lava','赤焰裂谷','熔岩巨灵','灰烬前哨 火山测站 玄武岩桥 余烬信号 熔火之心','用新的航道将测温仪送进火山。|读懂地质队的观测记录，找到安全路线。|岩桥快塌了，紧盯连续移动的雷云。|上升的气流让速度变快了，注意词门指令。|守住珍贵的样本，扑灭熔岩巨灵的烈焰！'],
 ['astral','星环尽头','曜金夜枭','银月之门 流星信使 天穹档案 零时航道 群星归航','最后一片天空，带着大家的信件出发。|找准词义，把穿梭星海的愿望带回人间。|档案上写着星星的名字。注意区分事实和推测。|穿过最后一条风廊，带回迷路的邮机。|曜金夜枭展开双翼。突破最后一层护盾，去探寻海的另一边！']
]
function gateStyle(c,pos){
 if(c<3)return 0
 if(c===3)return 1
 if(c===4)return 2
 return (pos+c)%3
}
const gateNames=['飞向近义词','飞向反义词','补全搭配','识别词义','选出英文']
const variantMeta={
 cruise:['云海巡航','三航道选词飞行，收集补给与金币'],
 breeze:['顺风金币雨','二选一宽阔航道 + 彩虹金币雨，轻松爽飞记词！'],
 rings:['追风加速环','穿过青金加速风环可获无敌冲刺与额外赏金！'],
 boss:['首领破盾战','穿对词门发射星芒光束，击碎首领护盾！']
}
function course(n){
 let chapter=Math.floor((n-1)/5),k=(n-1)%5,df=(typeof P!=='undefined'&&P.diff!=null)?P.diff:0
 let variant=k===4?'boss':k===1?'breeze':k===3?'rings':'cruise'
 let types=(chapter<3?(k===4?'drwvrdvw':['vrwv','rvwr','ddrv','wwrv'][k]+(chapter?'dw':'')):(k===4?'rvdwrwvd':['vwrvdr','rvwrdv','dvrddw','wwrrdv'][k])).split('')
 if(!canHear())types=types.map(t=>t==='d'?'r':t)
 if(chapter>=9){
  const extra=['vr','dw','rd','wr','rv','wd','rr','wv','rd','vw','dr','rw','vd','wr','rd']
  let tail=(extra[(chapter-9)%extra.length]||'vr').split('');if(!canHear())tail=tail.map(t=>t==='d'?'v':t)
  types.push(...tail)
 }
 const bossGates=[3,4,5,5,6,6,7,7,8,6,7,7,7,8,8,8,8,9,8,8,9,9,9,10]
 let gates=k===4?(chapter>=18?6:chapter>=5?5:4):chapter>=18?5:chapter>=3?4:3
 let rawGateNeed=k===4?(bossGates[chapter]||9):0
 let rawNeed=types.length===10?8:types.length===4?3:types.length===8?(chapter>=6?7:6):chapter>=5?5:4
 let need=df===0?Math.max(1,Math.ceil(types.length*.5)):df===1?Math.max(2,rawNeed-1):rawNeed
 let gateNeed=k===4?(df===0?Math.max(2,Math.round(rawGateNeed*.62)):df===1?Math.max(3,rawGateNeed-1):rawGateNeed):0
 return {n,chapter,boss:k===4,variant,lanes:variant==='breeze'?2:3,gateNeed,gates,need,each:types.length/2,types}
}
function flightDeck(c,n){
 let df=(typeof P!=='undefined'&&P.diff!=null)?P.diff:0
 let baseLv=c<3?c+1:(c<5||c>=9&&c<18?2:3),level=df===0?Math.max(1,baseLv-1):baseLv
 if(typeof pickExamGates==='function')return pickExamGates(curExamKey(),level,n)
 let pack=[]
 for(let i=0;i<n;i++){
  let key=gateStyle(c,i)
  let choices=LEX.filter(q=>(q.kind||0)===key)
  let q=shuffleDue(choices,level,1,pack)[0]||shuffleDue(choices,0,1,pack)[0]
  pack.push(q)
 }
 return pack
}
function realm(c){return c<3?'boss.png':'b'+c+'.png'}
function crosswind(c){return c>=5&&!([9,11,13,14,20].includes(c))}
function journal(){
 modal('<div class="row"><h2>云海邮册</h2>'+circ('close','closePop()','关闭')+'</div><p class="note">通关每章的首领关，收集 24 座空港邮票。点击邮票前往相应章节。</p><div class="album">'+mapArt.map((src,c)=>{
 let star=Array.from({length:5},(_,i)=>P.stars[c*5+i+1]||0).reduce((a,b)=>a+b)
 return btn('<div style="background-image:url('+src+'.webp)"><img class="'+(P.stars[c*5+5]?'':'ghost')+'" src="'+realm(c)+'"></div><b>'+chapters[c]+'</b><small>★ '+star+' / 15</small>','world('+c+')','stamp')
 }).join('')+'</div>'+btn('回到当前航线','world()'))
}
function gateAnswer(q){return q.kind===2?q.text.replace('___',q.opts[0]):q.word+(q.kind===1?' ↔ ':' = ')+q.opts[0]}
function gateClue(q){
 if(q.kind===3)return q.text||''
 if(q.kind===4&&q.opts?.[0])return '首字母 '+q.opts[0][0]+'…（共 '+q.opts[0].length+' 字母）'
 let g=typeof glossById!=='undefined'?glossById[q.id]:null
 if(g)return q.kind===2?g.cn:g.zh
 let m=q.why?.match(/（([^）]{1,12})）/)
 if(m)return m[1]
 let parts=(q.why||'').split('·')
 if(parts.length>1){
  let s=parts[parts.length-1].trim().split(/[，。；]/)[0]
  if(q.kind===1&&s.includes('和'))return s.split('和')[0]+' ↔ ?'
  if(s.length<=14)return s
 }
 return ''
}
