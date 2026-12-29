// Đọc cùng định dạng cho bài trong sổ tay và lời giải trắc nghiệm.
function readWork(source){
  return source.trim().split(/\n\n+/).map(block=>{
    const [first,...lines]=block.split('\n')
    const [key,title]=first.slice(1).split('|')
    const problem=[],steps=[]
    let parts=problem,answer=''
    for(const line of lines){
      const type=line[0],value=line.slice(1).trim()
      if(type===':'){
        parts=[]
        steps.push({heading:value,parts})
      }else if(type==='!')answer=value
      else if(type==='@')parts.push({type,caption:value,rows:[]})
      else if(type==='|')parts[parts.length-1].rows.push(value.split('|'))
      else if(type==='-'){
        if(parts[parts.length-1]?.type!=='-')parts.push({type,items:[]})
        parts[parts.length-1].items.push(value)
      }else parts.push({type,value})
    }
    const text=block.replace(/^[=%].*$/gm,'').replace(/~[^~]+~/g,' ').replace(/[|\n]/g,' ')
    return {key,title,problem,steps,answer,text}
  })
}

function groupExamples(records){
  const chapters=new Map()
  for(const item of records){
    if(!chapters.has(item.key))chapters.set(item.key,[])
    chapters.get(item.key).push(item)
  }
  return chapters
}

function inlineMath(text){
  return text.split('~').map((part,i)=>i%2
    ? katex.renderToString(part,{throwOnError:false})
    : part.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  ).join('')
}

function workTable({caption,rows}){
  const [headers,...data]=rows
  return `<div class="tableScroll" tabindex="0" role="region" aria-label="Bảng số liệu">
    <table><caption>${inlineMath(caption)}</caption>
      <thead><tr>${headers.map(h=>`<th scope="col">${inlineMath(h)}</th>`).join('')}</tr></thead>
      <tbody>${data.map(([name,...cells])=>`<tr class="${name.startsWith('Tổng')?'total':''}">
        <th scope="row">${inlineMath(name)}</th>${cells.map(c=>`<td>${inlineMath(c)}</td>`).join('')}
      </tr>`).join('')}</tbody>
    </table>
  </div>`
}
function workParts(parts){
  return parts.map(part=>{
    if(part.type==='%')return coordinates.get(part.value)
    if(part.type==='^')return stepTree(part.value)
    if(part.type==='@')return workTable(part)
    if(part.type==='=')return '<div class="equation">'+katex.renderToString(part.value,{displayMode:true,throwOnError:false})+'</div>'
    if(part.type==='-')return `<ul>${part.items.map(s=>`<li>${inlineMath(s)}</li>`).join('')}</ul>`
    return `<p>${inlineMath(part.value)}</p>`
  }).join('')
}
function stepList(steps){
  return `<ol class="steps">${steps.map(({heading,parts},i)=>`<li>
    <h4>Bước ${i+1} · ${inlineMath(heading)}</h4>${workParts(parts)}
  </li>`).join('')}</ol>`
}
function workedExample({key,title,problem,steps,answer},index,matched){
  const id='example-'+key.replace(/\D+/g,'-')+'-'+index
  return `<section class="worked">
    <h3><button class="exampleToggle" aria-expanded="false" aria-controls="${id}" data-do="explain">
      <span class="exampleLabel">Bài mẫu ${index+1}</span>
      <span class="exampleTitle">${inlineMath(title)}${matched?'<small>Khớp từ khóa</small>':''}</span>
      ${icon('chev',18)}
    </button></h3>
    <div id="${id}" class="exampleBody" hidden>
      <div class="problem"><h4>Đề bài</h4>${workParts(problem)}</div>
      <button class="solveToggle" aria-expanded="false" aria-controls="${id}-answer" data-do="explain">Lời giải từng bước ${icon('chev',18)}</button>
      <div class="reasoning" id="${id}-answer" hidden>${stepList(steps)}
        <p class="conclusion"><strong>Kết luận</strong> ${inlineMath(answer)}</p>
      </div>
    </div>
  </section>`
}
function setExampleExpanded(button,expanded){
  const panel=document.getElementById(button.getAttribute('aria-controls'))
  panel.hidden=!expanded
  button.setAttribute('aria-expanded',String(expanded))
  if(!expanded){
    const answer=panel.querySelector('.solveToggle[aria-expanded="true"]')
    if(answer)setExampleExpanded(answer,false)
  }
}
function quizExplanation(q,work){
  const choices=q.answer.split('').map(c=>`<li><strong>${c}.</strong> ${inlineMath(q.items['ABCD'.indexOf(c)])}</li>`).join('')
  return `${work?stepList(work.steps):`<p>${inlineMath(q.why)}</p>`}
    <div class="conclusion"><strong>Kết luận</strong><ul>${choices}</ul></div>`
}
