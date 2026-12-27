// Minh họa trong sổ tay. Giá trị trên thanh trượt luôn là số nguyên.
const num=x=>x.toLocaleString('vi-VN',{maximumFractionDigits:3})
function bars(values){
  return values.map(([title,p])=>`<div class="bar"><span>${title}</span><div><i style="width:${100*p}%"></i></div><b>${num(p)}</b></div>`).join('')
}
const plots={
  '0:8–15':['Giai đoạn CRISP-DM',1,6,1,n=>{
    const phases=['Business Understanding','Data Understanding','Data Preparation','Modeling','Evaluation','Deployment']
    const steps=['Đặt mục tiêu giảm số khách rời mạng.','Vẽ biểu đồ phân bố số cuộc gọi và kiểm tra giá trị thiếu.','Tạo biến số cuộc gọi trung bình mỗi tuần.','Huấn luyện cây quyết định dự đoán khách rời mạng.','So chi phí giữ khách với doanh thu dự kiến giữ được.','Đưa mô hình vào hệ thống và theo dõi chất lượng theo tháng.']
    return '<b>'+phases[n-1]+'</b><p>'+steps[n-1]+'</p>'
  }],
  '1:50–58':['Số cuối trong dãy 2, 3, 3, 4, x',4,100,28,x=>{
    const mean=(12+x)/5
    return `<svg viewBox="0 0 320 75" role="img" aria-label="Vị trí trung vị và trung bình trên trục số">
      <path d="M12 38H308" stroke="currentColor" opacity=".4"/>
      <circle cx="45" cy="38" r="5" fill="#e59935"/>
      <circle cx="${12+11*mean}" cy="38" r="5" fill="currentColor"/>
      <text x="12" y="64">Median = 3</text>
      <text x="${Math.min(225,11*mean)}" y="21">Mean = ${num(mean)}</text></svg>
      <p>Khi x tăng, mean thay đổi theo (12 + x)/5. Vị trí giữa vẫn là 3.</p>`
  }],
  '2:52–59':['Giá trị x trong miền [20, 140]',20,140,50,x=>{
    const val=(x-20)/120,z=(x-80)/15
    return bars([['Min–max',val]])+'<p>Với trung bình 80 và độ lệch chuẩn 15, z = ('+x+' − 80)/15 = <b>'+num(z)+'</b>.</p>'
  }],
  '3:52–61':['Số mẫu dương trong 100 mẫu',0,100,90,x=>{
    const p=x/100
    return bars([['Entropy',p===0||p===1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p)],['Gini',2*p*(1-p)]])+'<p>Thử đặt 50 mẫu dương để thấy cả hai chỉ số đạt cực đại, rồi kéo về 0 để tạo nút thuần.</p>'
  }],
  '4:4–11':['Góc giữa hai vector đơn vị (°)',0,180,60,x=>{
    const t=x*Math.PI/180,a=160+103*Math.cos(t),b=128-103*Math.sin(t)
    return `<svg viewBox="0 0 320 150" role="img" aria-label="Hai vector tạo góc ${x} độ">
      <path d="M57 128A103 103 0 0 1 263 128M12 128H308M160 8V140" fill="none" stroke="currentColor" stroke-dasharray="4 3" opacity=".35"/>
      <path d="M160 128H263" stroke="#e59935" stroke-width="4"/><circle cx="263" cy="128" r="5" fill="#e59935"/>
      <path d="M160 128L${a} ${b}" stroke="currentColor" stroke-width="3"/><circle cx="${a}" cy="${b}" r="5" fill="currentColor"/>
      <text x="160" y="146" text-anchor="middle">${x}°</text></svg>
      Cosine = <b>${num(Math.cos(t))}</b> · Khoảng cách = <b>${num(1-Math.cos(t))}</b>`
  }],
  '5:104–112':['Bán kính ε, MinPts = 3',0,8,1,r=>{
    const pts=[0,1,2,8],ns=pts.map(a=>pts.filter(b=>Math.abs(a-b)<=r))
    const core=v=>ns[pts.indexOf(v)].length>=3
    const kinds=pts.map((x,i)=>core(x)?'Lõi':ns[i].some(core)?'Biên':'Nhiễu')
    return `<svg viewBox="0 0 320 92" role="img" aria-label="Phân loại từng điểm DBSCAN"><path d="M15 35H305" stroke="currentColor" opacity=".4"/>${pts.map((x,i)=>`<g transform="translate(${29+x*32} 35)"><circle r="8" fill="${kinds[i]==='Lõi'?'#149472':kinds[i]==='Biên'?'#f5ae38':'#8a93a6'}"/><text y="-16" text-anchor="middle">${x}</text><text y="28" text-anchor="middle">${kinds[i]}</text></g>`).join('')}</svg>Điểm 1 có ${ns[1].length} điểm trong lân cận, tính cả chính nó.`
  }],
  '6:68–85':['Số giỏ chứa cả A và B trên 1.000 giỏ',0,400,300,n=>{
    const lift=n/240
    return bars([['Support',n/1000],['Conf. A → B',n/400],['Conf. B → A',n/600]])+`<p>Có 400 giỏ chứa A và 600 giỏ chứa B. Lift = <b>${num(lift)}</b>. ${lift===1?'A và B độc lập.':'Hai mục cùng xuất hiện '+(lift>1?'nhiều':'ít')+' hơn mức kỳ vọng khi độc lập.'}</p>`
  }],
  '7:193–199':['Thứ hạng dự đoán của mục',1,16,4,v=>{
    const val=2**(-(v-1)/3)
    return bars([['Trọng số',val]])+'<p>Với rating 5, mốc 3 và α = 3, utility = <b>'+num(2*val)+'</b>. Kéo xuống thêm ba hạng để kiểm tra mức giảm.</p>'
  }]
}
function lab(chapter,pages){
  const id=chapter+':'+pages
  if(!plots[id])return ''
  const [title,min,max,x,draw]=plots[id]
  return `<div class="lab"><label>${title} <output>${x}</output><input type="range" data-plot="${id}" min="${min}" max="${max}" value="${x}"></label><div aria-live="polite">${draw(x)}</div></div>`
}
document.addEventListener('input',e=>{
  const id=e.target.dataset.plot
  if(!id)return
  const parent=e.target.closest('.lab')
  parent.querySelector('output').value=e.target.value
  parent.querySelector('div').innerHTML=plots[id][4](Number(e.target.value))
})
