// Cây trong lời giải. Mỗi nút có nhãn, dòng số liệu và danh sách con.
function stepTree(spec){
  const [id,caption]=spec.split('|')
  const node=(label,detail='',children=[],active=true)=>({label,detail,children,active})
  const split=(name,left,right)=>node(name,'4+ / 4−',[node(name+'₁',left),node(name+'₂',right)])
  const trees={
    root:node('8 mẫu','4+ / 4−'),
    a:split('A','3+ / 1−','1+ / 3−'),
    b:split('B','2+ / 0−','2+ / 4−'),
    ba:node('B','4+ / 4−',[
      node('B₁ · Lá +','2+ / 0−',[],false),
      node('B₂ · Tách A','2+ / 4−',[node('A₁ · Lá +','2+ / 1−'),node('A₂ · Lá −','0+ / 3−')])
    ],false),
    ten:node('10 mẫu','5+ / 5−',[node('Trái','4+ / 0−'),node('Phải','1+ / 5−')]),
    eight:node('8 mẫu','6+ / 2−',[node('Trái','4+ / 0−'),node('Phải','2+ / 2−')]),
    entropy:node('100 mẫu','H = 1',[node('30 mẫu','H = 0'),node('70 mẫu','H = 0,8')]),
    ratio:node('8 mẫu','',[node('4 mẫu','1/2'),node('2 mẫu','1/4'),node('2 mẫu','1/4')])
  }
  // Mỗi tiền tố chỉ có một nút. Đánh dấu đường đi của giao dịch cuối.
  function prefix(paths){
    const root=node('Gốc','',[],false)
    paths.forEach((entry,i)=>{
      const [path,weight=1]=entry.split(':')
      let parent=root
      for(const letter of path){
        let child=parent.children.find(c=>c.letter===letter)
        if(!child){
          child={...node(letter),letter,count:0}
          parent.children.push(child)
        }
        child.count+=Number(weight)
        child.label=letter+' · '+child.count
        child.active=i===paths.length-1
        parent=child
      }
    })
    return root
  }
  function diagram(width,height,body,description){
    return `<figure class="stepTree"><svg viewBox="0 0 ${width} ${height}" style="max-width:${width*1.25}px" role="img" aria-label="${description}">${body}</svg><figcaption>${caption}</figcaption></figure>`
  }
  if(id.startsWith('cut')){
    const h=Number(id.slice(3)),y=185-32*h
    const lines=[1,2,3,4].map(k=>`<text x="14" y="${190-32*k}">${k}</text><path class="grid" d="M30 ${185-32*k}H313"/>`).join('')
    const labels=[1,4,6,10].map((v,i)=>`<text x="${48+80*i}" y="205">${v}</text>`).join('')
    return diagram(326,214,lines+labels+
      `<path class="changed" d="M48 185V89H168V121H128V185M168 121H208V185M108 89V57H288V185"/>
      <path class="cut" d="M29 ${y}H315"/><text x="164" y="22">Cắt ở độ cao ${String(h).replace('.',',')}</text>`,caption)
  }
  const fp=id.startsWith('fp ')
  const root=fp?prefix(id.slice(3).split(' ')):trees[id]
  const dy=fp?59:86,box=fp?36:58
  let leaves=0,depth=0,edges='',boxes=''
  const paths=[]
  function place(n,d,path){
    depth=Math.max(depth,d)
    const y=5+box/2+d*dy
    const trail=[...path,n.label+' '+n.detail]
    const xs=n.children.map(child=>place(child,d+1,trail))
    if(!xs.length)paths.push(trail.join(' → '))
    const x=xs.length?(xs[0]+xs.at(-1))/2:60+120*leaves++
    const active=n.active?'changed':''
    xs.forEach((cx,i)=>{
      edges+=`<path class="${n.children[i].active?'changed':''}" d="M${x} ${y+box/2}L${cx} ${y+dy-box/2}"/>`
    })
    boxes+=`<g class="${active}" transform="translate(${x} ${y})"><rect x="-55" y="${-box/2}" width="110" height="${box}" rx="10"/>
      <text y="${n.detail?-5:5}">${n.label}</text>${n.detail?'<text class="counts" y="17">'+n.detail+'</text>':''}</g>`
    return x
  }
  place(root,0,[])
  return diagram(120*leaves,depth*dy+box+10,edges+boxes,paths.join('. '))
}
