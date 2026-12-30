const titles=['Giới thiệu môn học','Tìm hiểu dữ liệu','Tiền xử lý và chuẩn bị dữ liệu','Phân lớp dữ liệu','Khoảng cách và độ tương tự','Phân cụm dữ liệu','Khai phá mẫu kết hợp','Hệ gợi ý']
const english=['Course Introduction','Data Understanding','Data Preprocessing and Preparation','Data Classification','Distance and Similarity','Data Clustering','Association Pattern Mining','Recommender Systems']
const quotas=[[1,1,0],[2,2,1],[2,2,1],[4,4,3],[1,1,0],[4,3,2],[2,2,2],[4,3,3]]
const sum=a=>a.reduce((x,y)=>x+y,0)
const counts=quotas.map(sum)
const topicIcon=['cap','db','sliders','tree','ruler','cluster','link','star']
const paths={
  sigma:'M19 7V4H5l8 8-8 8h14v-3',
  image:'M3 3h18v18H3zM3 17l5-5 4 4 5-6 4 5M8 8h.1',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  book:'M12 6Q8 3 2 5v15q5-2 10 1 5-3 10-1V5q-6-2-10 1v15',
  history:'M3 11a9 9 0 1 1 2 7M3 4v7h6M12 7v5l3 2',
  clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M12 6.5V12l4 2',
  moon:'M21 13A9 9 0 0 1 11 3a9.2 9.2 0 1 0 10 10Z',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  expand:'M3 9V4h5m8 0h5v5m0 6v5h-5M3 15v5h5',
  shrink:'M8 4v5H3m18 0h-5V4M3 15h5v5m8 0v-5h5',
  right:'M4 12h16m-7-7 7 7-7 7',left:'M20 12H4l7-7m-7 7 7 7',chev:'M9 5l7 7-7 7',
  cap:'M1 9l11-5 11 5-11 5zM5 11v6q7 5 14 0v-6M22 10v6',
  db:'M4 6a8 3.5 0 1 1 16 0 8 3.5 0 1 1-16 0M4 6v12a8 3.5 0 0 0 16 0V6M4 12a8 3.5 0 0 0 16 0',
  sliders:'M3 6h3m4 0h11M3 12h11m4 0h3M3 18h5m4 0h9M6 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0M14 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  tree:'M9 3h6v5H9zM2 16h6v5H2zM16 16h6v5h-6zM12 8v4m-7 4v-4h14v4',
  ruler:'M2 16 16 2l6 6L8 22zM6 12l3 3m0-6 2 2m1-5 3 3',
  cluster:'M12 8v4m-5 4 5-4 5 4M9 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0M2 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0M16 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  link:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 1 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 1 0 7 7l2-2',
  star:'M12 2l3 6.5 7 1-5 5 1 7-6-3.3-6 3.3 1-7-5-5 7-1z',
  paper:'M6 2h8l5 5v15H5V2h1m7 0v6h6M9 12h6m-6 4h4',
  list:'M9 5h12M9 12h12M9 19h12M2 5l1.5 1.5L6 3m-4 9 1.5 1.5L6 10m-4 9 1.5 1.5L6 17',
  layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  pie:'M10 3a9 9 0 1 0 11 11H10ZM14 2v8h8a9 9 0 0 0-8-8Z',
  flag:'M5 22V4q4-3 8-1t7 0v11q-4 2-8 0t-7 1',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  close:'M5 5l14 14M19 5 5 19',check:'M4 12l5 5L20 6',
  print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z'
}
const icon=(k,n=20)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const $=s=>document.querySelector(s)
const main=$('#app'),modal=$('dialog')
const code=i=>'L0'+(i+1)
const label=(k,s)=>`<button class="ico" title="${s}" aria-label="${s}" data-do="${k}">${icon(k)}</button>`
function read(key,fallback){
  try{return JSON.parse(localStorage.getItem('kpdl1.'+key))??fallback}catch{return fallback}
}
function save(key,value){
  try{localStorage.setItem('kpdl1.'+key,JSON.stringify(value))}catch{toast('Trình duyệt không cho lưu dữ liệu trên thiết bị.')}
}
let active=read('active',null),past=read('history',[]),dark=read('dark',false),review,idx,timeout
const nav=[['home','grid','Luyện thi'],['study','book','Kiến thức'],['study/formulas','sigma','Công thức'],['history','history','Lịch sử']]
function tools(){
  document.documentElement.classList.toggle('dark',dark)
  $('.tools').innerHTML=(document.fullscreenEnabled?label(document.fullscreenElement?'shrink':'expand','Toàn màn hình'):'')+label(dark?'sun':'moon',dark?'Chế độ sáng':'Chế độ tối')
}
tools()
document.addEventListener('fullscreenchange',tools)
function toast(msg){
  $('#toast').textContent=msg
  clearTimeout(timeout)
  timeout=setTimeout(()=>$('#toast').textContent='',3200)
}
function ask(title,body,ok,handler){
  modal.innerHTML=`<div class="row"><h2>${title}</h2>${label('close','Đóng')}</div>${body}<div class="row end"><button class="btn alt" data-do="close">Hủy</button><button class="btn" id="yes">${ok}</button></div>`
  $('#yes').onclick=()=>{modal.close();handler()}
  modal.showModal()
}
function go(hash){
  if(location.hash==='#'+hash)render()
  else location.hash=hash
}
const badge=i=>`<span class="badge b${i}">${icon(topicIcon[i],22)}</span>`
// Mỗi đề cố định dùng một dải ID riêng để luôn mở lại đúng câu đã lưu.
const extraExams=[
  {mode:'extra1',name:'Đề 01',first:120},
  {mode:'extra2',name:'Đề 02',first:170},
  {mode:'extra3',name:'Đề 03',first:220}
]
function formulaPracticeButton(){
  return `<button class="btn alt" data-start="formulas">${icon('sigma',17)}${active?.mode==='formulas'?'Tiếp tục luyện công thức':'Luyện '+formulaPractice.size+' câu công thức'}</button>`
}
// Giữ lượt cũ khi ngân hàng có thêm câu. Có thể tiếp tục lượt đó qua thẻ riêng.
function currentBankSession(){
  return active?.mode==='all'&&active.ids.length===bank.length
}
function home(){
  const continuingAll=currentBankSession()
  const continuing=active?.mode==='exam'
  main.innerHTML=`<section class="hero">
    <canvas width="1640" height="640" aria-hidden="true"></canvas>
    <div class="intro">
    <div class="eyebrow">${icon('cap',22)} ÔN THI CUỐI KỲ</div>
    <h1>Khai phá dữ liệu</h1>
    <div class="facts"><span>${icon('list')}50 câu hỏi</span><span>${icon('clock',19)}70 phút</span><span>${icon('layers')}8 chủ đề</span></div>
    <div class="actions"><button class="btn lime" data-start="exam">${continuing?'Tiếp tục thi thử':'Bắt đầu thi thử'} ${icon('right')}</button>
    <button class="btn glass" data-start="sample">${icon('paper',18)}${active?.mode==='sample'?'Tiếp tục đề mẫu':'Luyện đề mẫu'}</button></div>
    </div></section>
    ${active&&!continuingAll?`<div class="card resume row"><div><b>${active.title}</b><small>Đã làm ${done(active)}/${active.ids.length} câu ${active.end?'· Còn <span data-time></span>':''}</small></div><button class="btn" data-do="resume">Tiếp tục ${icon('right')}</button></div>`:''}
    <section class="card row practice" id="practice">
      <div><h2>Luyện tổng hợp · ${bank.length} câu</h2>
      <p class="muted">${continuingAll?`Đã làm ${done(active)}/${active.ids.length} câu`:'Không giới hạn thời gian'} · Kiểm tra từng câu khi bạn muốn</p></div>
      <div class="practiceActions">
        <button class="btn" data-start="all">${continuingAll?'Tiếp tục':'Luyện tất cả'} ${icon('right',18)}</button>
        ${formulaPracticeButton()}
      </div>
    </section>
    <div class="dashboard">
    <section class="card topics">
      <div class="row"><h2>Luyện theo chủ đề</h2><button class="text" data-do="matrix">Xem phân bố ${icon('chev',16)}</button></div>
      ${titles.map((t,i)=>`<button class="topic" data-start="${i}">${badge(i)}<span class="num">${code(i)}</span><b>${t}</b><span class="qty">${counts[i]} câu</span>${icon('chev',17)}</button>`).join('')}
    </section>
    <aside class="side">
    <section class="card distribution"><h2> Cấu trúc đề thi</h2>
    <div class="chart"><div class="ring"><div><strong>50</strong>câu hỏi</div></div>
    <div class="legend">${[20,18,12].map((n,i)=>`<div><i class="dot d${i}"></i>${i+1}-choice <b>${n} câu</b></div>`).join('')}</div></div>
    <div class="footnote">${icon('check',17)}Mỗi câu đúng được <b>0,2 điểm</b></div>
    </section>
    <section class="card extra" id="extra">
      <h2>Đề thi bổ sung</h2>
      <p class="muted">${extraExams.length} đề · 50 câu mỗi đề · 70 phút</p>
      <div class="row">${extraExams.map(({mode,name})=>`<button class="btn alt" data-start="${mode}">${name} ${icon('right',16)}</button>`).join('')}</div>
    </section>
    <a class="card promo" href="#study"><img src="./books.svg" alt=""><h2>Sổ tay kiến thức</h2><p>Tóm tắt lý thuyết, công thức<br>và ví dụ cho 8 chủ đề.</p><b class="text">Ôn tập ngay ${icon('right',18)}</b></a>
    </aside></div>`
  landscape($('canvas'))
}
function matrix(){
  modal.innerHTML=`<div class="row"><h2>Phân bố đề thi</h2>${label('close','Đóng')}</div><p>Mỗi đề thi thử bám theo bảng dưới đây. Đề thi thực tế có thể chênh lệch đôi chút.</p><table><thead><tr><th>Chủ đề</th><th>1-choice</th><th>2-choice</th><th>3-choice</th><th>Tổng</th></tr></thead>
  <tbody>${quotas.map((q,i)=>`<tr><th>${code(i)}</th>${q.map(x=>'<td>'+x+'</td>').join('')}<th>${counts[i]}</th></tr>`).join('')}</tbody>
  <tfoot><tr><th>Tổng</th><th>20</th><th>18</th><th>12</th><th>50</th></tr></tfoot></table><p>1-choice, 2-choice và 3-choice lần lượt yêu cầu chọn đúng 1, 2 và 3 phương án.</p>`
  modal.showModal()
}
function shuffle(arr){
  const a=arr.slice()
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
function draw(mode){
  if(mode==='formulas')return shuffle(Array.from(formulaPractice.values(),q=>q.id))
  if(mode==='all')return shuffle(bank.map(q=>q.id))
  const fixed=extraExams.find(e=>e.mode===mode)
  if(fixed)return bank.slice(fixed.first,fixed.first+sum(counts)).map(q=>q.id)
  if(mode==='sample')return bank.slice(0,20).map(q=>q.id)
  return quotas.flatMap((quota,i)=>mode==='exam'||Number(mode)===i?
    shuffle(quota.flatMap((n,j)=>shuffle(bank.filter(q=>q.topic===i&&q.answer.length===j+1)).slice(0,n).map(q=>q.id))):[])
}
function start(mode,retry){
  if(active?.mode===mode&&!retry&&(mode!=='all'||currentBankSession()))return go('test')
  const fixed=extraExams.find(e=>e.mode===mode)
  const exam=mode==='exam'||!!fixed,sample=mode==='sample'
  const ids=retry||draw(mode)
  let title,desc
  if(exam){
    title=fixed?'Thi thử bổ sung · '+fixed.name:'Thi thử cuối kỳ'
    desc='Đề gồm 50 câu trong 70 phút. Đồng hồ vẫn chạy khi bạn rời trang. Hết giờ, bài được tự động chấm.'
  }else if(sample){
    title='Luyện đề mẫu'
    desc='20 câu theo thứ tự trong PDF, không giới hạn thời gian. Câu 18 được làm rõ theo thứ tự support giảm dần.'
  }else if(mode==='formulas'){
    title='Luyện công thức'
    desc=`${ids.length} câu trộn ngẫu nhiên, mỗi mục công thức có một câu áp dụng. Không giới hạn thời gian.`
  }else if(mode==='all'){
    title='Luyện tổng hợp'
    desc=`Toàn bộ ${ids.length} câu từ 8 chương được trộn ngẫu nhiên, không giới hạn thời gian. Bạn có thể dừng và tiếp tục trên trình duyệt này.`
  }else{
    title=retry?'Luyện lại câu sai':code(+mode)+' · '+titles[mode]
    desc=ids.length+' câu luyện tập, không giới hạn thời gian.'
  }
  ask(title,`<p>${desc}</p><p>Chọn tất cả phương án đúng. Bấm lại để bỏ chọn. ${exam?'Mỗi câu đúng được 0,2 điểm.':'Bấm <b>Kiểm tra</b> để chốt câu trả lời và xem lời giải, hoặc chuyển sang câu tiếp theo để kiểm tra sau.'}</p>${active?'<p class="warn">Bắt đầu lượt mới sẽ thay thế bài đang làm.</p>':''}`,active?'Thay bài và bắt đầu':'Bắt đầu',()=>{
    active={mode,title,ids,pos:0,picks:{},marked:{},checked:{},start:Date.now(),end:exam?Date.now()+4200000:null}
    persist();go('test')
  })
}
function persist(){save('active',active)}
const chosen=(s,id)=>s.picks[id]||''
const correct=(s,id)=>chosen(s,id)===bank[id].answer
const done=s=>s.ids.filter(id=>chosen(s,id)).length
const hits=s=>s.ids.filter(id=>correct(s,id)).length
const score=s=>(10*hits(s)/s.ids.length).toFixed(1).replace('.',',')
const fmt=ms=>[Math.floor(ms/60000),Math.floor(ms/1000)%60].map(v=>String(v).padStart(2,'0')).join(':')
function tick(){
  if(!active?.end)return
  const left=active.end-Date.now()
  if(left<=0){finish(true);return}
  document.querySelectorAll('[data-time]').forEach(t=>{t.textContent=fmt(left+999);t.classList.toggle('warn',left<300000)})
}
setInterval(tick,500)
window.addEventListener('pageshow',tick)
function finish(expired=false){
  if(!active)return
  modal.close()
  const record={...active,finished:expired?active.end:Date.now(),expired}
  past=[record,...past].slice(0,60)
  save('history',past)
  active=null;persist();go('result/'+record.finished)
}
function submit(){
  const n=active.ids.length-done(active)
  ask('Nộp bài?',`<p>Đã trả lời ${done(active)}/${active.ids.length} câu. ${n?'Còn '+n+' câu bỏ trống. Các câu này sẽ không được tính điểm.':'Bạn có thể xem điểm và lời giải sau khi nộp.'}</p>`,'Nộp bài',()=>finish())
}
function answerPanel(q,picked,show,inLesson=false){
  return `${q.items.map((opt,j)=>{
    const a='ABCD'[j],yes=picked.includes(a),right=q.answer.includes(a)
    return `<button data-pick="${a}" class="option ${yes?'chosen':''} ${show?(right?'good':yes?'bad':''):''}" aria-pressed="${yes}" ${show?'disabled':''}><b>${a}</b><span>${opt}</span>${show&&right?icon('check'):show&&yes?icon('close'):''}</button>`
  }).join('')}
  ${show?`<div class="solution">
    <b>${picked===q.answer?'Chính xác':picked?'Chưa chính xác':'Bỏ trống'} · Đáp án ${q.answer.split('').join(', ')}</b>
    <small>Bạn chọn ${picked.split('').join(', ')||'—'}</small>
    ${q.tex&&!inLesson?`<div class="formulaItem"><strong>${inlineMath(q.name)}</strong>${displayFormula(q.tex)}</div>`:''}
    ${quizExplanation(q,solutions.get(q.id))}
    ${inLesson?'':`<a class="text" href="#study/${q.topic}">Ôn lại ${code(q.topic)} ${icon('right',16)}</a>`}
  </div>`:''}`
}
function test(){
  const s=review||active
  if(!s)return go('home')
  const p=review?idx:s.pos,id=s.ids[p],q=bank[id],picked=chosen(s,id)
  const stem=q.stem.replace(/, NHỮNG /g,', ').replace(/(?:NHỮNG|Những) (\p{L})/gu,(_,letter)=>letter.toUpperCase())
  const show=review||s.checked[id],flag=s.marked[id],last=p===s.ids.length-1
  const checked=!review&&!s.end?s.ids.filter(x=>s.checked[x]):[]
  const explanation=show?(solutions.get(id)?.text||q.why):''
  const terms=findTerms([q.stem,...q.items,explanation].join(' '))
  const expanded=!!$('.question[data-id="'+id+'"] .termBox[open]')
  main.innerHTML=`
  <div class="row pagehead"><a class="text" href="${review?'#result/'+s.finished:'#home'}">${icon('left')} ${review?'Kết quả':'Luyện thi'}</a><b>${s.title}</b>${review?'<b>'+score(s)+'/10</b>':s.end?'<div class="timer">'+icon('clock')+'<span data-time></span></div>':'<small>Không giới hạn thời gian</small>'}</div>
  <div class="workspace">
  <section class="card question" data-id="${id}">
  <div class="row"><span class="tag">${code(q.topic)} · ${titles[q.topic]}</span>${review?'':`<button class="text ${flag?'warn':''}" data-do="flag" aria-pressed="${!!flag}">${icon('flag',17)}${flag?'Đã đánh dấu':'Đánh dấu'}</button>`}</div>
  <div class="qcount">Câu ${p+1} / ${s.ids.length}</div>
  <h2>${stem}</h2>
  ${answerPanel(q,picked,show)}
  <div class="row controls"><button class="btn alt" data-at="${p-1}" ${!p?'disabled':''}>${icon('left',18)} Trước</button>
  ${!show&&!s.end?`<button class="text" data-do="check" ${!picked?'disabled':''}>Kiểm tra</button>`:''}
  ${last?`<button class="btn" data-do="${review?'result':'submit'}">${review?'Kết quả':'Nộp bài'}</button>`:`<button class="btn" data-at="${p+1}">Tiếp ${icon('right',18)}</button>`}</div>
  ${termBox(terms,expanded)}
  </section>
  <aside class="card navigator"><div class="row"><h3>${review?'Đúng':'Đã làm'}</h3><b>${review?hits(s):done(s)}/${s.ids.length}</b></div>
  <progress max="${s.ids.length}" value="${review?hits(s):done(s)}"></progress>
  ${checked.length?`<p class="checkStats">Đã kiểm tra ${checked.length} câu · Đúng ${checked.filter(x=>correct(s,x)).length} câu</p>`:''}
  <div class="nums">${s.ids.map((x,i)=>`<button data-at="${i}" class="${review||s.checked[x]?correct(s,x)?'good':'bad':chosen(s,x)?'chosen':''} ${p===i?'current':''} ${s.marked[x]?'flagged':''}" aria-label="Câu ${i+1}${s.marked[x]?', đã đánh dấu':''}">${i+1}</button>`).join('')}</div>
  ${review?'<button class="btn alt wide" data-do="result">Về kết quả</button>':'<small>Góc vàng là câu đã đánh dấu</small><button class="btn wide" data-do="submit">Nộp bài</button>'}
  </aside></div>`
  const nums=$('.nums'),current=$('.nums .current')
  if(s.ids.length>50)nums.scrollTop=current.offsetTop-(nums.clientHeight-current.offsetHeight)/2
  tick()
}
function toggleChoice(sel,a){
  return sel.includes(a)?sel.replace(a,''):(sel+a).split('').sort().join('')
}
function pick(a){
  if(review||!active)return
  if(active.end&&Date.now()>=active.end)return tick()
  const id=active.ids[active.pos],sel=chosen(active,id)
  if(active.checked[id])return
  active.picks[id]=toggleChoice(sel,a)
  persist();test()
  $('[data-pick="'+a+'"]')?.focus({preventScroll:true})
}
const date=s=>new Date(s.finished).toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'})
function historyPage(){
  main.innerHTML=`<div class="row pagehead"><h1>Lịch sử làm bài</h1>${past.length?'<button class="text" data-do="clear">Xóa lịch sử</button>':''}</div>
  <section class="card">${past.length?past.map(s=>`<a class="topic" href="#result/${s.finished}"><span class="badge b0">${icon('history')}</span><div class="grow"><b>${s.title}</b><small>${date(s)} · Đúng ${hits(s)}/${s.ids.length} câu</small></div><b>${score(s)}/10</b>${icon('chev')}</a>`).join(''):`<div class="empty">${icon('history',42)}<h2>Chưa có bài đã nộp</h2><p>Kết quả và lời giải sẽ được lưu tại đây.</p><a class="btn" href="#home">Luyện thi</a></div>`}</section><p class="muted">Tối đa 60 lượt gần nhất được lưu trên trình duyệt này.</p>`
}
function result(s){
  if(!s)return go('history')
  const wrong=s.ids.filter(id=>!correct(s,id))
  main.innerHTML=`<div class="row pagehead"><h1>Kết quả làm bài</h1><a class="text" href="#history">Lịch sử ${icon('chev',16)}</a></div>
  <div class="dashboard"><div class="card"><h2>${s.title}</h2><p>${date(s)}${['all','formulas'].includes(s.mode)?'':' · '+fmt(s.finished-s.start)} ${s.expired?'· Hết giờ, tự động nộp':''}</p>
  ${titles.map((t,i)=>{
    const group=s.ids.filter(id=>bank[id].topic===i)
    return group.length?`<a class="topic" href="#review/${s.finished}/${s.ids.indexOf(group[0])}">${badge(i)}<b>${t}</b><span>${group.filter(id=>correct(s,id)).length}/${group.length}</span>${icon('chev',16)}</a>`:''
  }).join('')}</div>
  <aside class="card"><h2>Điểm số</h2><div class="grade">${score(s)}<small> / 10</small></div><p>Đúng ${hits(s)}/${s.ids.length} câu · Bỏ trống ${s.ids.filter(id=>!chosen(s,id)).length} câu</p>
  <a class="btn wide" href="#review/${s.finished}/0">Xem lời giải</a>
  ${wrong.length?'<button class="btn alt wide" data-do="retry">Luyện lại '+wrong.length+' câu chưa đúng</button>':''}
  <a class="text wide" href="#home">Về trang luyện thi</a></aside></div>`
  if(wrong.length)$('[data-do="retry"]').onclick=()=>start('retry',wrong)
}
function clean(s){
  return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')
}
// Giữ hình cần đọc trục, cây hoặc các bước biến đổi. Thư viện vẫn hiển thị toàn bộ.
const inlineFigures=new Set([
  '1:60–75, 100','1:78–85, 98, 101–103','2:62–75','3:25–51','3:82–85','3:87–96','3:124–131','4:4–11',
  '5:38–51','5:53–66','5:73–85','5:104–112','5:114–132','6:50–66','7:67–81'
])
function contents(i){
  const links=notes[i].map(([pages,title],j)=>{
    const key=i+':'+pages
    const diagram=inlineFigures.has(key)?diagrams.all.get(key):null
    const badge=plots[key]||diagram?.steps.length?'Tương tác':diagram?'Có hình':''
    return `<button data-jump="${j}">${j+1}. ${title}${badge?'<small>'+badge+'</small>':''}</button>`
  })
  return `<details class="toc"><summary>Mục lục chương · ${links.length} mục</summary>${links.join('')}</details>`
}
// Bài ngay dưới công thức có lựa chọn riêng, không thay thế lượt luyện đang lưu.
function formulaExercise(tex){
  const q=formulaPractice.get(tex)
  if(!q)return ''
  return `<div class="drill" data-drill="${q.id}">
    <button class="text" data-do="openDrill" aria-expanded="false" aria-controls="drill-${q.id}">${icon('paper',16)} Câu hỏi áp dụng ${icon('chev',16)}</button>
    <div id="drill-${q.id}" hidden></div></div>`
}
function handleDrill(box,btn){
  const q=bank[+box.dataset.drill],panel=box.lastElementChild
  const {do:action,pick}=btn.dataset
  if(action==='openDrill'){
    panel.hidden=!panel.hidden
    btn.setAttribute('aria-expanded',String(!panel.hidden))
    if(panel.hidden||panel.hasChildNodes())return
  }
  if(pick){
    const selected=toggleChoice(box.dataset.picked||'',pick)
    box.dataset.picked=selected
    btn.classList.toggle('chosen',selected.includes(pick))
    btn.setAttribute('aria-pressed',String(selected.includes(pick)))
    panel.querySelector('[data-do="checkDrill"]').disabled=!selected
    return
  }
  const show=action==='checkDrill'
  if(!show)box.dataset.picked=''
  panel.innerHTML=`<h4>${q.stem}</h4>${answerPanel(q,box.dataset.picked,show,true)}
    ${show?'<button class="text" data-do="resetDrill">Làm lại</button>':'<button class="btn" data-do="checkDrill" disabled>Kiểm tra</button>'}`
  if(show)panel.querySelector('.solution').scrollIntoView({block:'start'})
  if(action==='resetDrill')box.scrollIntoView({block:'start'})
}
function formulaSummary(term){
  let count=0
  const groups=notes.map((chapter,j)=>{
    const heading=code(j)+' · '+titles[j]
    const matchChapter=clean(heading+' '+english[j]).includes(term)
    let hasFormula=false
    const lessons=chapter.map(([pages,title,,,formula],index)=>{
      if(!formula)return ''
      hasFormula=true
      const items=namedFormulas(j+':'+pages,formula).filter(([tex,name])=>
        matchChapter||clean([title,name,tex,symbolsByTex.get(tex)].join(' ')).includes(term))
      if(!items.length)return ''
      count+=items.length
      return `<section class="formulaLesson">
        <h3><a href="#study/${j}/${index}">${title} ${icon('right',16)}</a></h3>
        <small>Slide ${pages}</small>
        <dl>${items.map(([tex,name])=>`<div class="formulaItem"><dt>${inlineMath(name)}</dt><dd>${displayFormula(tex)}${formulaExercise(tex)}</dd></div>`).join('')}</dl>
      </section>`
    }).join('')
    if(!lessons&&(hasFormula||!matchChapter))return ''
    return `<section class="formulaChapter"><h2>${heading}</h2>${lessons||'<p class="muted">Chương này không có công thức riêng.</p>'}</section>`
  }).join('')
  return `<div class="formulaHead"><h1>Tổng hợp công thức</h1>${formulaPracticeButton()}</div><p class="muted" role="status">${groups?count+' mục công thức · Chọn tên bài để xem giải thích và ví dụ.':'Không tìm thấy công thức phù hợp.'}</p>${groups}`
}
function study(i,section){
  const dictionary=i==='glossary'
  const gallery=i==='figures'
  const summary=i==='formulas'
  const reading=!dictionary&&!gallery&&!summary
  if(reading&&!titles[i])i=0
  const placeholder=summary?'Tìm công thức hoặc chương':gallery?'Tìm hình trong 8 chủ đề':dictionary?'Tìm từ viết tắt hoặc nghĩa':'Tìm trong 8 chủ đề'
  main.innerHTML=`<div class="row pagehead"><h1>Sổ tay kiến thức</h1>${label('print','In hoặc lưu PDF')}</div>
  <div class="reading"><aside class="card chapters"><label class="search">${icon('search',18)}<input type="search" placeholder="${placeholder}" aria-label="${placeholder}"></label>
  <a class="glossLink ${summary?'selected':''}" href="#study/formulas">${icon('sigma',17)} <b>Tổng hợp công thức</b></a>
  <a class="glossLink ${gallery?'selected':''}" href="#study/figures">${icon('image',17)} <b>Hình minh họa</b><small>${diagrams.all.size}</small></a>
  <a class="glossLink ${dictionary?'selected':''}" href="#study/glossary">${icon('book',17)} <b>Bảng từ viết tắt</b></a>
  <div class="chapterLinks">${titles.map((t,j)=>`<a href="#study/${j}" class="${i===j?'selected':''}">${code(j)} <b>${t}</b></a>`).join('')}</div></aside>
  <section class="card content"></section></div>`
  function show(){
    const term=clean($('.search input').value.trim())
    if(summary){
      $('.content').innerHTML=formulaSummary(term)
      return
    }
    if(dictionary){
      const compact=s=>clean(s).replace(/[\s-]/g,'')
      const keys=termNames.filter(key=>clean(termText(key)).includes(term)||compact(key).includes(compact(term)))
        .sort((a,b)=>Number(compact(b)===compact(term))-Number(compact(a)===compact(term))||a.localeCompare(b,'en'))
      $('.content').innerHTML=`<h1>Bảng từ viết tắt</h1><p class="muted" role="status">${keys.length?'Hiển thị '+keys.length+' mục':'Không tìm thấy từ phù hợp.'}</p>${termList(keys)}`
      return
    }
    if(gallery){
      const query=term.replace(/[–-]/g,'')
      const results=notes.map((chapter,j)=>chapter.map(([pages,title],index)=>{
        const key=j+':'+pages, entry=diagrams.all.get(key)
        if(!entry||!clean([code(j),titles[j],english[j],title,entry.title,entry.description].join(' ')).replace(/[–-]/g,'').includes(query))return ''
        return `<div class="figureLink">${diagrams.figure(key)}<a href="#study/${j}/${index}">Đọc bài · ${title} ${icon('right',15)}</a></div>`
      }).filter(Boolean))
      const count=results.flat().length
      $('.content').innerHTML=`<h1>Hình minh họa</h1><p class="muted" role="status">${count?'Hiển thị '+count+' hình':'Không tìm thấy hình phù hợp.'}</p>`+
        results.map((items,j)=>items.length?`<section class="figGroup"><h2>${code(j)} · ${titles[j]}</h2>${items.join('')}</section>`:'').join('')
      return
    }
    const groups=notes.flatMap((chapter,j)=>!term&&i!==j?[]:chapter.map(part=>{
      const key=j+':'+part[0],exercises=examples.get(key)||[]
      const text=[formulaText(key),...exercises.map(x=>x.text)].join(' ')
      return {j,part,key,exercises,text,keys:articleTerms(j,part,text)}
    })).filter(({j,part,key,text,keys})=>{
      if(!term)return true
      const diagram=inlineFigures.has(key)?diagrams.all.get(key):null
      return clean([titles[j],english[j],...part,text,...keys.map(termText),diagram?.title,diagram?.description].join(' ')).includes(term)
    })
    $('.content').innerHTML=(term?`<h2>Tìm thấy ${groups.length} mục</h2>`:`<div class="row"><small>${code(i)} · ${english[i]}</small><button class="text" data-start="${i}">Luyện ${counts[i]} câu ${icon('right',16)}</button></div><h1>${titles[i]}</h1>${contents(i)}`)+groups.map(({j,part:[pages,title,tip,body,formula],key,keys,exercises})=>`
    <article><small><a href="#study/${j}">${code(j)}</a> · Slide ${pages}</small><h2>${title}</h2><mark>${tip}</mark>
    ${inlineFigures.has(key)?diagrams.figure(key):''}
    ${termBox(keys)}
    ${body.split('~').map(t=>'<p>'+t+'</p>').join('')}
    ${formula?formulaLesson(key,formula):''}
    ${exercises.map((x,k)=>workedExample(x,k,term&&clean(x.text).includes(term))).join('')}${lab(j,pages)}</article>`).join('')+
    (term?'':`<div class="row"><button class="btn" data-start="${i}">Luyện chủ đề</button><a class="text" href="#study/${(i+1)%8}">Sang ${code((i+1)%8)} ${icon('right',17)}</a></div>`)
  }
  $('.search input').oninput=show
  show()
  if(reading){
    $('.chapterLinks').scrollLeft=$('.chapterLinks .selected').offsetLeft-28
    return main.querySelectorAll('article')[+section]
  }
}
function render(){
  const [route,a,b]=location.hash.slice(1).split('/')
  const tab=route==='study'?(a==='formulas'?'study/formulas':'study'):
    ['history','review','result'].includes(route)?'history':'home'
  $('nav').innerHTML=nav.map(([key,k,t])=>`<a href="#${key}" ${tab===key?'aria-current="page"':''}>${icon(k,18)}${t}</a>`).join('')
  review=null
  document.title=(nav.find(n=>n[0]===tab)[2])+' · Khai phá dữ liệu'
  modal.close()
  const s=past.find(x=>x.finished===+a)
  let target
  if(route==='test')test()
  else if(route==='study')target=study(['glossary','figures','formulas'].includes(a)?a:+a,b)
  else if(route==='history')historyPage()
  else if(route==='result')result(s)
  else if(route==='review'&&s){
    review=s;idx=s.ids[+b]!=null?+b:0;test()
  }else home()
  if(target)target.scrollIntoView()
  else if(route==='extra'||route==='practice')$('#'+route).scrollIntoView({block:'center'})
  else window.scrollTo(0,0)
  tick()
}
document.addEventListener('click',async e=>{
  const drawing=e.target.closest('main .drawing')
  if(drawing)return diagrams.enlarge(drawing.closest('figure'))
  const btn=e.target.closest('button')
  if(!btn||btn.disabled)return
  const d=btn.dataset,act=d.do
  const drill=btn.closest('.drill')
  if(drill)return handleDrill(drill,btn)
  if(d.enlarge!=null)return diagrams.enlarge(btn.closest('figure'))
  if(d.view!=null)return diagrams.select(btn.closest('figure'),+d.view)
  if(d.jump!=null)return document.querySelectorAll('article')[+d.jump].scrollIntoView()
  if(d.start!=null)return start(d.start)
  if(d.pick)return pick(d.pick)
  if(d.at!=null){
    if(review)return go('review/'+review.finished+'/'+d.at)
    active.pos=+d.at;persist();test();window.scrollTo(0,0)
  }
  if(act==='matrix')matrix()
  if(act==='explain')setExampleExpanded(btn,btn.getAttribute('aria-expanded')!=='true')
  if(act==='close')modal.close()
  if(act==='print')window.print()
  if(act==='clear')ask('Xóa lịch sử?','<p>Xóa tất cả kết quả đã nộp trên trình duyệt này. Thao tác này không thể hoàn tác.</p>','Xóa',()=>{past=[];save('history',past);render()})
  if(act==='resume')go('test')
  if(act==='result')go('result/'+review.finished)
  if(act==='submit')submit()
  if(act==='flag'||act==='check'){
    const id=active.ids[active.pos]
    if(act==='flag')active.marked[id]=!active.marked[id]
    else active.checked[id]=true
    persist();test()
    if(act==='check')$('.solution')?.scrollIntoView({block:'start'})
  }
  if(act==='moon'||act==='sun'){dark=!dark;save('dark',dark);tools()}
  if(act==='expand'||act==='shrink'){
    try{await (document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}
    catch{toast('Trình duyệt không cho phép toàn màn hình.')}
  }
})
document.addEventListener('keydown',e=>{
  if(modal.open||e.ctrlKey||e.metaKey||e.altKey||!$('.question'))return
  if(/^[a-d]$/i.test(e.key))pick(e.key.toUpperCase())
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    const dest=(review?idx:active.pos)+(e.key==='ArrowRight'?1:-1)
    $('.nums [data-at="'+dest+'"]')?.click()
  }
})
window.addEventListener('hashchange',render)
window.addEventListener('storage',e=>{
  if(e.key==='kpdl1.active'||e.key==='kpdl1.history'){
    active=read('active',null);past=read('history',[])
    if(['#test','#history','','#home','#practice','#extra'].includes(location.hash))render()
  }
})
render()
