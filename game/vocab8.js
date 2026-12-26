'use strict';
// Cloud Courier 8.0: Selectable Exam Vocabulary Engine
// Covers ALL official syllabus vocabulary across CET-4 (3,815), CET-6 (5,371 / 1,945 exclusive), and IELTS (4,974 + 900 collocations) = 7,539+ words!

const EXAM_ORDER = ['cet4', 'cet6', 'cet6plus', 'ielts', 'all']
const EXAM_BOOKS = {
 cet4:     {key:'cet4',     short:'四级',     pill:'四级词库',   badge:'CET-4',  title:'大学英语四级（CET-4 全大纲）', desc:'完整覆盖全国大学英语四级大纲全部词汇，按高频→核心→进阶科学分级', sub:'CET-4 · 大学四级全词库版', match: m => (m & 1) !== 0},
 cet6:     {key:'cet6',     short:'六级',     pill:'六级词库',   badge:'CET-6',  title:'大学英语六级（CET-6 全大纲）', desc:'完整覆盖全国大学英语六级大纲全部词汇（含四六级共有核心词与六级进阶词）', sub:'CET-6 · 大学六级全词库版', match: m => (m & 2) !== 0},
 cet6plus: {key:'cet6plus', short:'六级进阶', pill:'六级进阶词', badge:'CET-6+', title:'六级专属进阶（剔除四级词）', desc:'专为已过四级冲刺六级设计，精准剔除四级基础词，只练六级新增难点词！', sub:'CET-6+ · 六级进阶专攻版', match: m => (m & 2) !== 0 && (m & 1) === 0},
 ielts:    {key:'ielts',    short:'雅思',     pill:'雅思词库',   badge:'IELTS',  title:'雅思核心与学术搭配全词库', desc:'完整覆盖雅思听说读写大纲核心词汇与 900 条高分学术同义替换搭配', sub:'IELTS · 雅思全词库版', match: m => (m & 4) !== 0},
 all:      {key:'all',      short:'全满贯',   pill:'全满贯词库', badge:'全词库', title:'四六级 + 雅思大满贯全词库', desc:'囊括四级、六级与雅思全部 7,539 个不重复考试词汇，一站式彻底通关', sub:'四六级 · 雅思全词库版', match: m => m > 0}
}
const NET_EXAM_KEYS = ['all', 'cet4', 'cet6', 'ielts']
const NET_EXAM_NAMES = ['全词库', '四级词库', '六级词库', '雅思词库']
const POS_NAMES = {n:'名词 n.', v:'动词 v.', a:'形容词 adj.', d:'副词 adv.', o:'综合词类'}

// Parse 7,539 syllabus entries in <10ms
const VOCAB8 = []
const vocab8ById = {}
const vocab8ByPos = {n:[], v:[], a:[], d:[], o:[]}
const examCounts = {cet4:0, cet6:0, cet6plus:0, ielts:0, all:0}

;(function initVocab8(){
 let raw = window.RAW_VOCAB8 || ''
 if(!raw) return
 let lines = raw.split('\n')
 for(let i = 0; i < lines.length; i++){
  let line = lines[i]; if(!line) continue
  let [en, mStr, lvStr, pos, ph, zh, cn] = line.split('|')
  let mask = +mStr, level = +lvStr
  let tagList = []
  if(mask & 1){ tagList.push('四级'); examCounts.cet4++ }
  if(mask & 2){ tagList.push('六级'); examCounts.cet6++ }
  if((mask & 2) && !(mask & 1)) examCounts.cet6plus++
  if(mask & 4){ tagList.push('雅思'); examCounts.ielts++ }
  examCounts.all++
  let topic = tagList.join('/') || '核心'
  let id = 'vx' + i, gateId = 'fx' + i
  let playable = /^[a-zA-Z]{3,14}$/.test(en) && zh.length >= 1
  let item = {
   idx: i,
   id,
   gateId,
   en,
   mask,
   level,
   pos: pos || 'o',
   ph: ph || '',
   zh,
   cn: cn || zh,
   phrase: en + (ph ? '  ' + ph : ''),
   topic,
   playable
  }
  VOCAB8.push(item)
  vocab8ById[id] = item
  vocab8ById[gateId] = item
  if(playable) (vocab8ByPos[item.pos] || vocab8ByPos.o).push(item)
 }
})()

function curExamKey(){
 if(!P.exam || !EXAM_BOOKS[P.exam]) P.exam = 'all'
 return P.exam
}
function curExamBook(){
 return EXAM_BOOKS[curExamKey()]
}
function examBadgesHtml(mask){
 let out = ''
 if(mask & 1) out += '<span class="examBadge b4">四级</span>'
 if(mask & 2) out += '<span class="examBadge b6">六级</span>'
 if(mask & 4) out += '<span class="examBadge bi">雅思</span>'
 return out
}

function getExamWords(examKey = curExamKey(), onlyPlayable = true){
 let book = EXAM_BOOKS[examKey] || EXAM_BOOKS.all
 return VOCAB8.filter(w => (!onlyPlayable || w.playable) && book.match(w.mask))
}

function examMasteredCount(examKey = curExamKey()){
 let words = getExamWords(examKey, false), n = 0
 for(let w of words){
  if(P.lexOk[w.id] || P.lexOk[w.gateId] || (P.log[w.id]?.right > 0) || (P.log[w.gateId]?.right > 0)) n++
 }
 if(examKey === 'ielts'){
  for(let g of GLOSS) if(P.lexOk[g.id]) n++
 }
 return n
}

// Deterministic non-synonym same-POS & look-alike distractor picker!
function hasCjkOverlap(a, b){
 if(a === b) return true
 for(let i = 0; i < a.length; i++){
  let ch = a[i]
  if(ch >= '\u4e00' && ch <= '\u9fff' && ch !== '的' && ch !== '地' && ch !== '使' && b.includes(ch)) return true
 }
 return false
}

function pickDistractors(target, count = 2, seedOffset = 0){
 let pool = vocab8ByPos[target.pos]
 if(!pool || pool.length < 20) pool = VOCAB8.filter(w => w.playable)
 let p1 = target.en[0].toLowerCase(), p2 = target.en.slice(0, 2).toLowerCase()
 // Prefer look-alike words sharing 2-letter prefix & similar length (authentic CET-4/6 & IELTS exam distractors!)
 let near = []
 for(let k = Math.max(0, target.idx - 90); k < Math.min(VOCAB8.length, target.idx + 90); k++){
  let cand = VOCAB8[k]
  if(!cand || !cand.playable || cand.idx === target.idx || cand.pos !== target.pos) continue
  if(cand.en.toLowerCase().startsWith(p2) || (cand.en[0].toLowerCase() === p1 && Math.abs(cand.en.length - target.en.length) <= 2)){
   if(!hasCjkOverlap(target.zh, cand.zh)) near.push(cand)
  }
 }
 let rng = matchShuffle(((target.idx + 1) * 2654435761 + seedOffset * 40503) >>> 0)
 let out = []
 for(let c of rng(near)){
  if(out.every(x => !hasCjkOverlap(x.zh, c.zh) && x.en.toLowerCase() !== c.en.toLowerCase())){
   out.push(c)
   if(out.length >= count) return out
  }
 }
 // Fallback across full same-POS pool
 let step = 97 + (target.idx % 53), cur = (target.idx + step) % pool.length, guard = 0
 while(out.length < count && guard++ < 160){
  let c = pool[cur]
  cur = (cur + step) % pool.length
  if(c.idx !== target.idx && !hasCjkOverlap(target.zh, c.zh) && out.every(x => !hasCjkOverlap(x.zh, c.zh) && x.idx !== c.idx)){
   out.push(c)
  }
 }
 return out
}

// Build deterministic Flight Word-Gate ('fx<idx>' or 'fxe<idx>') & Objective Vocab Quiz ('vx<idx>')
function makeExamGate(idx, reverseEn = null){
 let w = VOCAB8[idx]; if(!w) return null
 let rev = reverseEn !== null ? reverseEn : (idx % 2 === 1)
 let id = (rev ? 'fxe' : 'fx') + idx
 if(byId[id]) return byId[id]
 let dist = pickDistractors(w, 2, rev ? 17 : 3)
 if(dist.length < 2) return null
 let qObj
 if(!rev){
  // kind 3: 看英文选精准词义
  qObj = {
   kind: 3,
   id,
   vIdx: idx,
   word: w.en,
   text: (w.ph ? w.ph + ' · ' : '') + '[' + w.topic + '] ' + (POS_NAMES[w.pos] || ''),
   tag: w.topic + '词义',
   level: w.level,
   q: '选出「' + w.en + '」的准确中文词义：',
   opts: [w.zh, dist[0].zh, dist[1].zh],
   a: 0,
   why: w.en + (w.ph ? ' ' + w.ph : '') + '（' + w.topic + '）：' + w.cn + '。干扰项：' + dist[0].en + '（' + dist[0].zh + '）、' + dist[1].en + '（' + dist[1].zh + '）。'
  }
 } else {
  // kind 4: 看中文释义选对应英文单词（专治形近词辨析！）
  qObj = {
   kind: 4,
   id,
   vIdx: idx,
   word: w.zh,
   text: '[' + w.topic + '] ' + (POS_NAMES[w.pos] || ''),
   tag: w.topic + '选词',
   level: w.level,
   q: '哪一个英文单词表示「' + w.zh + '」？',
   opts: [w.en, dist[0].en, dist[1].en],
   a: 0,
   why: '「' + w.zh + '」对应 ' + w.en + (w.ph ? ' ' + w.ph : '') + '（' + w.cn + '）。形近对比：' + dist[0].en + '（' + dist[0].zh + '）、' + dist[1].en + '（' + dist[1].zh + '）。'
  }
 }
 byId[id] = qObj
 return qObj
}

function makeExamVocabQuiz(idx){
 let w = VOCAB8[idx]; if(!w) return null
 let id = 'vx' + idx
 if(byId[id]) return byId[id]
 let dist = pickDistractors(w, 3, 29)
 if(dist.length < 3) return null
 let askEn = idx % 2 === 0
 let rawOpts = askEn ? [w.zh, dist[0].zh, dist[1].zh, dist[2].zh] : [w.en, dist[0].en, dist[1].en, dist[2].en]
 // Deterministic answer slot 0..3 so saved logs stay stable!
 let slot = idx % 4
 let opts = rawOpts.slice()
 ;[opts[0], opts[slot]] = [opts[slot], opts[0]]
 let qObj = {
  id,
  vIdx: idx,
  level: w.level,
  tag: w.topic + ' · ' + (POS_NAMES[w.pos] || '核心词'),
  text: askEn
   ? ('词汇词条：' + w.en + (w.ph ? '   ' + w.ph : '') + '\n大纲归属：' + w.topic + '（' + (POS_NAMES[w.pos] || '核心词') + '）')
   : ('目标释义：' + w.cn + '\n大纲归属：' + w.topic + '（请辨析下方四个形近或同词性词汇）'),
  q: askEn ? ('单词 ' + w.en + ' 最准确的释义是？') : ('哪一个大纲词汇最准确地对应上述中文释义？'),
  opts,
  a: slot,
  why: w.en + (w.ph ? ' ' + w.ph : '') + '：' + w.cn + '。其余选项：' + dist.map(d => d.en + '（' + d.zh + '）').join('；') + '。'
 }
 byId[id] = qObj
 return qObj
}

function examCardById(id){
 if(!id || typeof id !== 'string') return null
 if(byId[id]) return byId[id]
 if(id.startsWith('fxe')){
  let idx = +id.slice(3)
  return Number.isInteger(idx) ? makeExamGate(idx, true) : null
 }
 if(id.startsWith('fx')){
  let idx = +id.slice(2)
  return Number.isInteger(idx) ? makeExamGate(idx, false) : null
 }
 if(id.startsWith('vx')){
  let idx = +id.slice(2)
  return Number.isInteger(idx) ? makeExamVocabQuiz(idx) : null
 }
 return null
}

// Rehydrate any saved mistake-book / favorite IDs from P.log and P.favs on startup!
;(function rehydrateSavedExamLogs(){
 for(let id of [...Object.keys(P.log || {}), ...(P.favs || [])]){
  if(id.startsWith('fx') || id.startsWith('vx')) examCardById(id)
 }
})()

// Dynamic Pool Providers for Flight, Quizzes, Arcade, Spelling, Link, and Multiplayer!
function pickExamGates(examKey, level, count, skip = []){
 let used = new Set(skip.filter(Boolean).map(q => q.id))
 let words = getExamWords(examKey, true)
 let lvWords = level ? words.filter(w => w.level === level) : words
 if(lvWords.length < count * 2) lvWords = words
 // Prioritize due mistake words first!
 let dueIds = new Set(due())
 let out = []
 for(let id of dueIds){
  if((id.startsWith('fx') || id.startsWith('fxe')) && !used.has(id)){
   let card = examCardById(id)
   if(card && EXAM_BOOKS[examKey]?.match(VOCAB8[card.vIdx]?.mask || 7)){
    used.add(card.id); out.push(card)
    if(out.length >= count) return out
   }
  }
 }
 // Mix in curated IELTS gates when exam is 'ielts' (40% curated synonym/antonym/collocation + 60% full 4,974 IELTS syllabus!)
 if(examKey === 'ielts' && count >= 3){
  let curTake = Math.max(1, Math.floor(count * 0.4))
  let curCards = shuffleDue(LEX, level, curTake, skip)
  for(let c of curCards){ used.add(c.id); out.push(c) }
 }
 let shuffled = shuffle(lvWords)
 for(let i = 0; i < shuffled.length && out.length < count; i++){
  let w = shuffled[i], g = makeExamGate(w.idx, (out.length + w.idx) % 2 === 1)
  if(g && !used.has(g.id)){
   used.add(g.id)
   out.push(g)
  }
 }
 return out
}

function pickExamVocabQuizzes(examKey, level, count, skip = []){
 let used = new Set(skip.filter(Boolean).map(q => q.id))
 let words = getExamWords(examKey, true)
 let lvWords = level ? words.filter(w => w.level === level) : words
 if(lvWords.length < count * 2) lvWords = words
 let out = []
 if(examKey === 'ielts' && count >= 2){
  let curTake = Math.max(1, Math.floor(count * 0.4))
  for(let c of shuffleDue(WORD, level, curTake, skip)){ used.add(c.id); out.push(c) }
 }
 for(let w of shuffle(lvWords)){
  if(out.length >= count) break
  let q = makeExamVocabQuiz(w.idx)
  if(q && !used.has(q.id)){ used.add(q.id); out.push(q) }
 }
 return out
}

function pickExamGlossItems(examKey, level, count){
 let words = getExamWords(examKey, true)
 let lvWords = level ? words.filter(w => w.level === level) : words
 if(lvWords.length < count) lvWords = words
 return shuffle(lvWords).slice(0, count)
}

// ============================================================================
// User-Facing Exam Book Selector Modal (`examModal`)
// ============================================================================
function examModal(returnCall = ''){
 let cur = curExamKey()
 modal('<div class="row"><h2>📚 选择你的备考词书</h2>'+circ('close','closePop()','关闭')+'</div>' +
  '<p class="note" style="margin:4px 0 8px">自由切换后，<b>主线飞行词门、云海游乐场、词汇特训、拼写/连线工坊与有声词典闪卡</b>都会立即切换为你所选的考试大纲词汇：</p>' +
  EXAM_ORDER.map(k => {
   let b = EXAM_BOOKS[k], total = examCounts[k] + (k==='ielts'?GLOSS.length:0), done = examMasteredCount(k)
   return '<button class="examCard '+(cur===k?'sel':'')+'" onclick="selectExamBook(\''+k+'\',\''+returnCall+'\')">' +
    '<div class="grow"><b>'+b.title+' <span class="pill" style="font-size:11px;min-height:22px;padding:2px 8px;background:#104673">'+total+' 词</span></b>' +
    '<small>'+b.desc+'</small>' +
    '<small style="color:#0d7a64;font-weight:bold">已掌握 '+done+' / '+total+' 词</small></div>' +
    (cur===k ? ic('tick',22) : ic('next',17)) + '</button>'
  }).join(''))
}

function selectExamBook(k, returnCall = ''){
 if(!EXAM_BOOKS[k]) return
 P.exam = k; P.examChosen = true; save(); fx('win'); closePop()
 if(typeof lexState === 'object'){ lexState.page = 0; lexState.book = k }
 if(returnCall) eval(returnCall)
 else if(current === 'home') home()
 else if(current === 'training') training()
 else if(current === 'arcadeHub') arcadeHub()
 else if(current === 'lexicon') lexiconHub()
 notice('📚 已切换为【' + EXAM_BOOKS[k].title + '】！')
}

function examBannerHtml(returnCall){
 let k = curExamKey(), b = EXAM_BOOKS[k], total = examCounts[k] + (k==='ielts'?GLOSS.length:0), done = examMasteredCount(k)
 return '<div class="examBanner"><div><b>📚 当前词库：'+b.pill+'（'+total+' 词）</b>' +
  '<small>已掌握 '+done+' 词 · 涵盖飞行词门、游乐场、拼写与闪卡</small></div>' +
  btn('换词书 ▾', "examModal('"+returnCall+"')", 'small active', 'style="min-height:32px;padding:4px 10px;font-size:12.5px;flex-shrink:0"') + '</div>'
}

// ============================================================================
// Upgraded 7,539-Word Multi-Exam Cloud Lexicon & A-Z Audio Flashcards!
// ============================================================================
let azLetter = ''
let lexModeColloc = false // false = 7,539 Syllabus Headwords, true = 900 Academic Collocations

function filteredExamLexicon(){
 let q = (lexState.q || '').trim().toLowerCase()
 if(lexModeColloc){
  let topics = getTopics()
  return GLOSS.filter(item => {
   if(lexState.topic && item.topic !== topics[lexState.topic]) return false
   if(lexState.lv && item.level !== lexState.lv) return false
   let mastered = !!P.lexOk[item.id]
   if(lexState.status === 1 && mastered) return false
   if(lexState.status === 2 && !mastered) return false
   if(azLetter && item.en[0].toUpperCase() !== azLetter) return false
   if(q && !(item.en.toLowerCase().includes(q) || item.phrase.toLowerCase().includes(q) || item.zh.includes(q) || item.cn.includes(q))) return false
   return true
  })
 }
 let base = getExamWords(curExamKey(), false)
 return base.filter(w => {
  if(lexState.lv && w.level !== lexState.lv) return false
  let mastered = !!(P.lexOk[w.id] || P.lexOk[w.gateId])
  if(lexState.status === 1 && mastered) return false
  if(lexState.status === 2 && !mastered) return false
  if(azLetter && w.en[0].toUpperCase() !== azLetter) return false
  if(q && !(w.en.toLowerCase().includes(q) || w.zh.includes(q) || w.cn.includes(q))) return false
  return true
 })
}

window.lexiconHub = function(){
 silence(); flash = null
 let k = curExamKey(), b = EXAM_BOOKS[k]
 let list = filteredExamLexicon()
 let totalInBook = lexModeColloc ? GLOSS.length : getExamWords(k, false).length
 let masteredCount = lexModeColloc ? GLOSS.filter(x => P.lexOk[x.id]).length : examMasteredCount(k)
 let perPage = 30, maxPage = Math.max(0, Math.ceil(list.length / perPage) - 1)
 lexState.page = clamp(lexState.page || 0, 0, maxPage)
 let slice = list.slice(lexState.page * perPage, (lexState.page + 1) * perPage)
 const letters = ['', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')]

 page('lexicon', bar('全考纲词典', 'training()', pill('已掌握 '+masteredCount)) +
  '<div class="scroll"><section class="paper flightpaper"><div class="mockHero"><span>CET-4 · CET-6 · IELTS · 7,539 大纲全词库</span></div>' +
  '<div class="filterRow" style="margin-bottom:8px">' +
   EXAM_ORDER.map(ek => btn(EXAM_BOOKS[ek].short + ' ' + examCounts[ek], "lexModeColloc=false;selectExamBook('"+ek+"','lexiconHub()')", 'small '+(!lexModeColloc&&k===ek?'active':''))).join('') +
   btn('学术搭配 '+GLOSS.length, 'lexModeColloc=true;lexState.page=0;lexiconHub()', 'small '+(lexModeColloc?'active':'')) +
  '</div>' +
  '<div class="lexSearch"><input id="lexQ" type="text" placeholder="搜索四六级/雅思英文单词或中文释义…" value="'+esc(lexState.q||'')+'">'+btn('搜索','applyLexSearch()','small active')+'</div>' +
  '<div class="azBar">' + letters.map(L => '<button class="azBtn '+(azLetter===L?'active':'')+'" onclick="setAzLetter(\''+L+'\')">'+(L||'全部')+'</button>').join('') + '</div>' +
  '<div class="filterRow">' +
   ['全难度','高频 L1','核心 L2','进阶 L3'].map((t,i)=>btn(t,'setLexLv('+i+')','small '+(lexState.lv===i?'active':''))).join('') +
   ['全部','待掌握','已掌握'].map((t,i)=>btn(t,'setLexStatus('+i+')','small '+(lexState.status===i?'active':''))).join('') +
  '</div>' +
  btn(ic('card',20)+' 抽取当前词书有声闪卡（'+Math.min(15,list.length)+' 张）','flashStart8()','action shine',list.length?'':'disabled') +
  cap((lexModeColloc?'学术搭配':b.pill)+' · 匹配 '+list.length+' 词 · 第 '+(lexState.page+1)+' / '+(maxPage+1)+' 页') +
  (slice.length ? slice.map(item => {
   let ok = !!(P.lexOk[item.id] || (item.gateId && P.lexOk[item.gateId]))
   return '<div class="lexRow"><div class="grow"><b>'+esc(item.en)+(item.ph?'<span class="phonetic">'+esc(item.ph)+'</span>':'') +
    (item.mask ? examBadgesHtml(item.mask) : '<small class="lexTopic">'+esc(item.topic)+'</small>') +
    '</b><span>'+esc(lexModeColloc ? (item.phrase+' — '+item.cn) : item.cn)+'</span></div>' +
    btn(ic('sound',15),"sayWord8('"+item.id+"')",'circle lexBtn','aria-label="发音"') +
    btn(ok?ic('tick',15):'掌握',"toggleLexOk('"+item.id+"')",'small '+(ok?'checked':''),'style="min-height:34px;min-width:52px;padding:4px 8px;font-size:12px"') + '</div>'
  }).join('') : '<p class="note centerNote">当前筛选条件下暂无词条，试试点击「全部」字母或放宽条件。</p>') +
  (maxPage > 0 ? '<div class="row" style="margin-top:12px">'+btn('上一页','setLexPage('+(lexState.page-1)+')','small',lexState.page===0?'disabled':'')+'<small>'+(lexState.page+1)+' / '+(maxPage+1)+'</small>'+btn('下一页','setLexPage('+(lexState.page+1)+')','small',lexState.page>=maxPage?'disabled':'')+'</div>' : '') +
  '</section></div>', training, 'm20')
 let inp = $('#lexQ'); if(inp) inp.onkeydown = e => { if(e.key === 'Enter'){ e.preventDefault(); applyLexSearch() } }
}

window.setAzLetter = L => { azLetter = L; lexState.page = 0; lexiconHub() }
window.sayWord8 = id => {
 let item = vocab8ById[id] || (typeof glossById !== 'undefined' && glossById[id]) || GLOSS.find(x => x.id === id)
 if(!item) return
 if(!canHear()) return notice('需在手机系统设置中开启离线英语语音包')
 speakWords(lexModeColloc && item.phrase ? (item.en + '. ' + item.phrase) : item.en, 0.92, 'lex')
}

window.flashStart8 = function(){
 let poolList = filteredExamLexicon()
 if(!poolList.length) return notice('当前筛选下没有可抽取的词卡')
 let cards = shuffle(poolList).slice(0, 15)
 flash = {cards, at:0, flipped:false, known:0}
 renderFlash8()
}
window.renderFlash = renderFlash8
function renderFlash8(){
 let f = flash; if(!f) return
 let q = f.cards[f.at]
 page('flashPage', bar('记忆闪卡 '+(f.at+1)+'/'+f.cards.length, 'lexiconHub()', pill(ic('tick',15)+f.known)) +
  '<div class="scroll"><section class="paper"><div class="segments">'+f.cards.map((_,k)=>'<b class="'+(k<f.at?'past':k===f.at?'current':'')+'"></b>').join('')+'</div>' +
  '<div class="flashCard '+(f.flipped?'flipped':'')+'" onclick="flipFlash()">' +
   '<div>'+(q.mask ? examBadgesHtml(q.mask) : '<small class="lexTopic">'+esc(q.topic)+'</small>')+' <small class="lexTopic">'+['高频L1','核心L2','进阶L3'][(q.level||1)-1]+'</small></div>' +
   '<h2>'+esc(q.en)+'</h2>' +
   (q.ph ? '<div class="phonetic" style="font-size:16px">'+esc(q.ph)+'</div>' : '') +
   (!f.flipped
    ? '<p class="flashHint">'+(q.pos ? '词性：'+(POS_NAMES[q.pos]||'核心词') : '搭配线索：'+esc(q.phrase.replace(new RegExp('\\b'+q.en+'\\b','i'),'_____')))+'</p><small>轻触卡片翻转查看完整中文释义</small>'
    : '<div class="flashBack"><b>'+esc(q.zh)+'</b><p>'+esc(q.cn)+'</p></div>') +
  '</div>' +
  '<div class="row" style="justify-content:center;margin:10px 0">'+btn(ic('sound',16)+' 真音朗读',"sayWord8('"+q.id+"')",'small')+'</div>' +
  (f.flipped
   ? '<div class="row pair">'+btn('还需巩固 · 排入拼写复习','rateFlash8(false)','soft')+btn(ic('tick',17)+' 已熟练掌握','rateFlash8(true)','soft active')+'</div>'
   : btn('翻转查看释义','flipFlash()','action shine')) +
  '</section></div>', lexiconHub, 'm20')
}
window.rateFlash8 = function(ok){
 let f = flash; if(!f) return
 let q = f.cards[f.at]
 if(ok){
  P.lexOk[q.id] = 1
  f.known++
  if(typeof grantGrowth === 'function') grantGrowth(4, 0.2); else P.xp += 4
 } else {
  delete P.lexOk[q.id]
  if(q.playable !== false){
   let key = 'spell_' + q.id, l = saga.drill[key] || {n:0, good:0}
   l.n++; l.box = 0; l.due = Date.now() + 600000; saga.drill[key] = l
  }
  if(typeof grantGrowth === 'function') grantGrowth(1, 0.05); else P.xp += 1
 }
 P.days[day()] = (P.days[day()] || 0) + 1; save(); fx(ok ? 'good' : 'tap')
 if(++f.at < f.cards.length){ f.flipped = false; renderFlash8(); return }
 let pay = Math.round((f.known * 2 + 10) * (typeof nurtureCoinMul === 'function' ? nurtureCoinMul() : 1))
 P.money += pay; save(); fx('win')
 page('debrief', '<div class="scroll"><div class="paper report">'+cap('记忆闪卡特训完成 · '+curExamBook().pill) +
  '<h2>本组掌握 '+f.known+' / '+f.cards.length+' 词</h2><p>'+pill(ic('coin',18)+' +'+pay)+'</p>' +
  '<p class="note">点选「还需巩固」的生词已自动排入拼写工坊优先复习队列。</p>' +
  btn('再背一组（15 词）','flashStart8()','action shine') + btn('返回全考纲词典','lexiconHub()','textbtn') +
  '</div></div>', lexiconHub, 'm20')
}
