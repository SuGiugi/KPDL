// Hình dùng chung cho phần lý thuyết, bài mẫu và lời giải trắc nghiệm.
const coordinates=(()=>{
  const green='var(--accent)',blue='var(--plotBlue)',red='var(--bad)',gold='var(--warn)'
  const ink='var(--ink)',gray='var(--muted)',grid='var(--line)'
  const colors=[green,blue,gold,red]
  const plots=new Map()
  const fmt=n=>String(+n.toFixed(2)).replace('.',',')
  const text=(x,y,s,c=ink,size=14,anchor='middle')=>
    `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${anchor}">${s}</text>`
  const line=(x,y,u,v,c=gray,w=1.6,dash='')=>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`
  function dot(x,y,c,shape=0){
    const attr=`fill="${c}" stroke="var(--card)" stroke-width="1.6"`
    if(shape===1)return `<rect x="${x-6}" y="${y-6}" width="12" height="12" rx="2" ${attr}/>`
    if(shape===2)return `<path d="M${x} ${y-8}l8 8 -8 8 -8 -8Z" ${attr}/>`
    if(shape===3)return line(x-5,y-5,x+5,y+5,c,3)+line(x+5,y-5,x-5,y+5,c,3)
    return `<circle cx="${x}" cy="${y}" r="6.5" ${attr}/>`
  }
  function add(id,caption,h,body,desc){
    plots.set(id,`<figure class="coord"><svg role="img" aria-label="${desc}. ${caption}" viewBox="0 0 380 ${h}">${body}</svg><figcaption>${caption}</figcaption></figure>`)
  }
  // Dùng cùng tỷ lệ cho hai trục khi cần bảo toàn góc và khoảng cách.
  function plane(id,caption,bounds,points,paths=[],options={}){
    const [xmin,xmax,ymin,ymax,dx=1,dy=dx]=bounds
    const [xlabel,ylabel]=options.axes||['x','y']
    const scale=Math.min(282/(xmax-xmin),246/(ymax-ymin))
    const sx=options.fit?282/(xmax-xmin):scale, sy=options.fit?202/(ymax-ymin):scale
    const left=194-sx*(xmax-xmin)/2,right=388-left
    const X=x=>left+(x-xmin)*sx,Y=y=>45+(ymax-y)*sy
    const bottom=Y(ymin),x0=X(Math.max(xmin,Math.min(xmax,0))),y0=Y(Math.max(ymin,Math.min(ymax,0)))
    let body='',marks=''
    for(let i=0;xmin+i*dx<=xmax+1e-6;i++){
      const x=xmin+i*dx
      body+=line(X(x),45,X(x),bottom,grid,1)
      marks+=text(X(x),bottom+22,fmt(x),gray,13)
    }
    for(let i=0;ymin+i*dy<=ymax+1e-6;i++){
      const y=ymin+i*dy
      body+=line(left,Y(y),right,Y(y),grid,1)
      marks+=text(left-12,Y(y)+4,fmt(y),gray,13,'end')
    }
    body+=line(left,y0,right+14,y0)+line(x0,bottom,x0,30)
    body+=`<path fill="${gray}" d="M${right+17} ${y0}l-8 -4v8Z M${x0} 26l-4 8h8Z"/>`
    body+=marks+text(left+9,17,ylabel,ink,14,'start')+text(right+13,bottom+42,xlabel,ink,14,'end')
    for(const [coords,c=green,dash='',arrow=false] of paths){
      const pts=coords.map(([x,y])=>[X(x),Y(y)])
      body+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="2.6" stroke-dasharray="${dash}" stroke-linejoin="round"/>`
      if(arrow){
        const [u,v]=pts.at(-1),[x,y]=pts.at(-2)
        body+=`<path transform="translate(${u} ${v}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})" d="M0 0l-14 -6 3 6 -3 6Z" fill="${c}"/>`
      }
    }
    for(const [x,y,name,c=green,ox=12,oy=-10,shape=0] of points){
      if(shape!==-1)body+=dot(X(x),Y(y),c,shape)
      if(name)body+=text(X(x)+ox,Y(y)+oy,name,c,16,ox<0?'end':ox?'start':'middle')
    }
    add(id,caption,bottom+52,body,points.map(([x,y,n])=>(n||'Điểm')+' ('+fmt(x)+'; '+fmt(y)+')').join(', '))
  }
  function vectors(id,caption,bounds,entries){
    plane(id,caption,bounds,entries.map(([x,y,n,c,ox,oy])=>[x,y,n,c,ox,oy,-1]),
      entries.map(([x,y,,c])=>[[[0,0],[x,y]],c,'',true]))
  }
  function axis(id,caption,max,groups,centers=[],links=[],step=1){
    const X=x=>30+320*x/max
    let body=line(23,70,359,70)+`<path fill="${gray}" d="M364 70l-9 -4v8Z"/>`
    for(let n=0;n<=max;n+=step)body+=line(X(n),65,X(n),76)+text(X(n),94,fmt(n),gray,14)
    for(const [a,b,c=gold] of links){
      body+=line(X(a),60,X(a),40,c)+line(X(b),60,X(b),40,c)+line(X(a),40,X(b),40,c,2.5)+text((X(a)+X(b))/2,31,'d = '+fmt(Math.abs(a-b)),c)
    }
    groups.forEach((xs,i)=>xs.forEach(x=>body+=dot(X(x),70,colors[i],i)))
    centers.forEach((x,i)=>{
      const c=colors[i],h=centers.length>1&&Math.abs(centers[0]-centers[1])<max*.26&&i===1?49:24
      body+=line(X(x),h+5,X(x),60,c,1.6,'4 3')+dot(X(x),h+11,c,2)+text(Math.min(342,Math.max(38,X(x))),h-2,fmt(x),c,15)
    })
    add(id,caption,108,body,groups.map(xs=>xs.map(fmt).join(', ')).join(' / ')+(centers.length?' · Tâm '+centers.map(fmt).join(' và '):''))
  }
  const pairAxes={fit:true,axes:['Giờ học','Điểm']}
  plane('pearson','Mỗi chấm là một sinh viên. Điểm có xu hướng tăng theo số giờ học, dù người học 3 giờ có điểm thấp hơn người học 2 giờ.',[0,4,0,10,1,2],[[1,4],[2,6],[3,5],[4,9]],[],pairAxes)
  plane('negative','Cứ tăng x một đơn vị thì y giảm hai đơn vị. Ba điểm thẳng hàng nên r = −1.',[0,3,0,6,1,2],[[1,6],[2,4],[3,2]],[[[[1,6],[3,2]]]],{fit:true})
  plane('pca','Ba điểm nằm trên đường y = x. Tâm dữ liệu là B(2, 2).',[0,4,0,4],[[1,1,'A'],[2,2,'B',gold,12,-10,2],[3,3,'C']],[[[[0,0],[4,4]],green,'6 4']])
  plane('centered','Sau khi trừ tâm B, hai điểm ngoài cách gốc √2. Chiếu lên PC1 cho −√2, 0 và √2.',[-2,2,-2,2],[[-1,-1,'A′'],[0,0,'B′',gold,12,21,2],[1,1,'C′'],[2,2,'PC1',green,-12,-8,-1]],[[[[-2,-2],[2,2]],green,'',true],[[[-2,2],[2,-2]],gray,'4 4']])
  plane('knn','Q là điểm cần phân lớp. Ba láng giềng gần nhất là A (đỏ), B và C (xanh). D cách Q tới 5 đơn vị.',[0,6,0,5],[[1,1,'Q',gold,-10,20,2],[1,2,'A',red,12,4],[3,1,'B',blue,12,4,1],[1,4,'C',blue,12,-9,1],[5,4,'D',red]],[[[[1,4],[1,1],[3,1]],blue,'5 4'],[[[1,1],[5,4]],gray,'3 5']])
  plane('distance','Từ x đến y, đường gấp khúc đi ngang 2 rồi lên 4. Đoạn thẳng dài √20. Điểm z chỉ cách x một đơn vị.',[0,4,0,7],[[1,2,'x',green,-10,6],[3,6,'y',green],[2,2,'z',blue,0,23,1]],[[[[1,2],[3,2],[3,6]],gold,'6 4'],[[[0,0],[1,2],[3,6]],green]])
  vectors('cosine','y = 3x nên hai vectơ cùng hướng. Vectơ z gần đầu mút x hơn nhưng tạo với x một góc khác 0.',[0,4,0,7],[[3,6,'y',green],[1,2,'x',blue,-13,2],[2,2,'z',gold]])
  vectors('parallel','y dài gấp đôi x. Góc giữa hai vectơ bằng 0 nên cosine bằng 1.',[0,3,0,5],[[2,4,'y',green],[1,2,'x',blue,-13,1]])
  plane('rank','Sau chuẩn hóa, độ lệch ngang là 1 và độ lệch dọc là 0,5. Nét đứt là đường Manhattan, nét liền là đường Euclidean.',[0,1,0,1,.25],[[0,1,'x',green,12,18],[1,.5,'y',blue,-14,20]],[[[[0,1],[1,1],[1,.5]],gold,'5 4'],[[[0,1],[1,.5]],green]])
  plane('minkowski','Từ x sang y lệch 2 đơn vị theo chiều ngang và 3 theo chiều dọc.',[0,3,0,5],[[0,1,'x'],[2,4,'y',blue]],[[[[0,1],[2,1],[2,4]],gold,'6 4']])
  plane('median','Đường đứt chỉ hai trung vị x = 2 và y = 2. Giao điểm M(2, 2) là tâm K-medians. Medoid phải là một trong ba điểm A, B, C.',[0,10,0,8,2],[[0,0,'A'],[2,8,'B'],[10,2,'C'],[2,2,'M',gold,12,-10,2]],[[[[2,0],[2,8]],gold,'5 4'],[[[0,2],[10,2]],gold,'5 4']])
  plane('em','Điểm A có trọng số 1, gấp đôi B và C. Vì vậy tâm M(0,5; 0,5) nằm gần A hơn.',[0,2,0,2,.5],[[0,0,'A'],[2,0,'B',blue],[0,2,'C',blue,12,20],[.5,.5,'M',gold,12,-10,2]],[[[[0,0],[2,0],[0,2],[0,0]],gray,'5 4']])
  const ranks={axes:['Hạng X','Hạng Y']}
  plane('ties','Hai người cùng điểm X nằm trên đường thẳng đứng tại hạng 1,5.',[0,4,0,4],[[1.5,1],[1.5,3],[3,2],[4,4]],[[[[1.5,0],[1.5,3]],gold,'4 4']],ranks)
  plane('order','Hai cặp hạng (2, 3) và (3, 2) lệch khỏi đường chéo y = x.',[0,4,0,4],[[1,1],[2,3],[3,2],[4,4]],[[[[0,0],[4,4]],gray,'5 4']],ranks)
  plane('inverse','Đường y = 7 − 2x đi xuống 2 đơn vị khi x tăng 1. Các điểm minh họa đều nằm trên đường thẳng.',[0,4,-2,8,1,2],[[0,7],[1,5],[2,3],[3,1],[4,-1]],[[[[0,7],[4,-1]]]],{fit:true})
  plane('square','Cùng một giá trị y có thể ứng với hai giá trị x đối nhau. Quan hệ y = x² vẫn tồn tại khi Pearson bằng 0.',[-2,2,0,4],[[-2,4],[-1,1],[0,0],[1,1],[2,4]],[[Array.from({length:81},(_,i)=>[(i-40)/20,((i-40)/20)**2])]])
  const roc=(id,caption,pts)=>plane(id,caption,[0,1,0,1,.2],pts,[[[[0,0],[1,1]],gray,'4 5'],[pts]],{axes:['FPR','TPR']})
  roc('roc4','Mỗi lần hạ ngưỡng, thêm một mẫu dương thật thì đi lên, thêm một mẫu âm thật thì đi sang phải.',[[0,0],[0,.5],[.5,.5],[.5,1],[1,1]])
  roc('roc1','Nối hai đầu với điểm (0,1; 0,8). Diện tích dưới hai đoạn thẳng là 0,85.',[[0,0],[.1,.8,'P',gold],[1,1]])
  roc('roc2','Hai đoạn nối qua điểm (0,2; 0,8) nằm phía trên đường chéo ngẫu nhiên, trừ hai đầu mút.',[[0,0],[.2,.8,'P',gold],[1,1]])
  plane('rocPoint','Đi sang phải 0,1 theo FPR rồi đi lên 0,8 theo TPR để tìm điểm P.',[0,1,0,1,.2],[[.1,.8,'P']],[[[[.1,0],[.1,.8],[0,.8]],green,'4 4']],{axes:['FPR','TPR']})
  for(const r of [.8,1])plane('pr'+r,'Đọc recall trên trục ngang và precision trên trục dọc. Điểm tại ngưỡng đang xét là ('+fmt(r)+'; 2/3).',[0,1,0,1,.2],[[r,2/3,'P',gold,-10,-12]],[[[[r,0],[r,2/3],[0,2/3]],gold,'5 4']],{axes:['Recall','Precision']})
  const sigmoid=Array.from({length:121},(_,i)=>{const z=i/20-3;return [z,1/(1+Math.exp(-z))]})
  const logAxes={fit:true,axes:['Điểm z','Xác suất p']}
  plane('log1','Điểm tuyến tính tăng từ 0 lên 0,3. Xác suất mới khoảng 0,574 vẫn dưới đường ngưỡng 0,6.',[-3,3,0,1,1,.2],[[0,.5,'Cũ',blue,-12,6],[.3,1/(1+Math.exp(-.3)),'Mới',gold,15,14,2]],[[sigmoid],[[[-3,.6],[3,.6]],red,'5 4']],logAxes)
  plane('log2','Từ z = 1, dóng lên đường sigmoid rồi sang trái để đọc p ≈ 0,731.',[-3,3,0,1,1,.2],[[1,1/(1+Math.exp(-1)),'P',gold,8,20]],[[sigmoid],[[[1,0],[1,.731],[-3,.731]],gold,'5 4']],logAxes)
  vectors('adjusted','Hai cột đã hiệu chỉnh i(2; −1) và j(1; −2) cùng hướng xuống bên phải, tạo góc nhọn.',[0,3,-3,0],[[2,-1,'i',green],[1,-2,'j',blue]])
  vectors('factors','So vectơ người dùng (1; 2) với vectơ mục (3; 0,5). Tích vô hướng bằng 4.',[0,4,0,3],[[1,2,'p',green],[3,.5,'q',blue]])
  vectors('items','So hướng của người dùng p với ba mục A, B và C. B và C vuông góc nhưng có cùng tích vô hướng với p.',[0,3,0,3],[[1,2,'p',green],[1,1,'A',blue],[2,0,'B',gold],[0,1,'C',red,12,-10]])
  vectors('profile','p = (3, 4) gần hướng thẳng đứng hơn. Cosine với A là 0,6 và với B là 0,8.',[0,4,0,5],[[3,4,'p',green],[1,0,'A',blue],[0,1,'B',gold]])
  plane('update','Chấm tròn là vị trí cũ. Hình thoi là vị trí mới sau khi cập nhật đồng thời p và q.',[0,3.5,0,2.5,.5],[[1,2,'p',green,-12,4],[1.29,2.03,'p′',green,10,-8,2],[3,.5,'q',blue,-12,5],[3.07,.695,'q′',blue,10,-8,2]],[[[[1,2],[1.29,2.03]]],[[[3,.5],[3.07,.695]],blue]])
  function components(id,x,y,caption){
    const bounds=[0,x.length+1,Math.min(0,...x,...y),Math.max(...x,...y)]
    const points=x.flatMap((a,i)=>[[i+1,a,'',green],[i+1,y[i],'',blue,0,0,a===y[i]?2:1]])
    plane(id,caption,bounds,points,x.map((v,i)=>[[[i+1,v],[i+1,y[i]]],gray,'4 3']),{fit:true,axes:['Vị trí','Giá trị']})
  }
  components('four',[1,3,2,2],[3,1,2,4],'Chấm tròn là x, ô vuông là y. Hai vectơ trùng nhau ở vị trí 3 và lệch 2 đơn vị ở ba vị trí còn lại.')
  components('binary',[1,0,1,0,0],[1,1,0,0,0],'Chấm tròn là x, ô vuông là y. Hai vectơ nhị phân chỉ khác nhau ở vị trí 2 và 3.')
  components('opposite',[1,0,-1],[-2,0,2],'Cột thứ nhất là chấm tròn, cột thứ hai là ô vuông. Từng thành phần của cột thứ hai bằng −2 lần cột thứ nhất.')
  for(const [id,data,step] of [['elbow',[240,100,46,42],50],['elbow5',[500,260,120,110,105],100]]){
    const pts=data.map((v,i)=>[i+1,v,i===2?'Khuỷu':'',i===2?gold:green,12,-12])
    plane(id,'Từ k = 3, thêm cụm chỉ làm SSQ giảm ít. Đường nối bắt đầu gần nằm ngang.',[0,data.length,0,step*5,1,step],pts,[[pts]],{fit:true,axes:['Số cụm k','SSQ']})
  }
  axis('hopkins','Chấm tròn là điểm thật, ô vuông là điểm giả. Hai đoạn phía trên nối điểm giả với điểm thật gần nhất.',10,[[0,1,2,9,10],[4,6]],[],[[2,4],[6,9]])
  axis('single','Cặp gần nhất giữa hai cụm là 4 và 6. Khoảng cách bằng 2.',10,[[1,4],[6,10]],[],[[4,6]])
  axis('complete','Cặp xa nhất thuộc hai cụm khác nhau là 2 và 12.',12,[[2,6],[9,12]],[],[[2,12]])
  axis('abc','Cụm A gồm hai chấm tròn, B gồm hai ô vuông, C là hình thoi. Khoảng cách nhỏ nhất từ A tới B bằng 1.',9,[[0,4],[5,6],[9]],[],[[4,5]])
  axis('mean','Hình thoi chỉ trung bình 3, trùng với điểm ở giữa.',6,[[1,3,5]],[3])
  axis('init','Hai tâm ban đầu tại 0 và 2 được đánh dấu bằng hình thoi.',10,[[0,2,3,9,10]],[0,2])
  axis('km1','Lượt 1 · Chấm tròn thuộc cụm trái, ô vuông thuộc cụm phải. Tâm mới là 0 và 6.',10,[[0],[2,3,9,10]],[0,6])
  axis('km2','Lượt 2 · Điểm 2 chuyển sang trái. Điểm 3 hòa nên ở lại bên phải. Tâm mới là 1 và 22/3.',10,[[0,2],[3,9,10]],[1,22/3])
  axis('km3','Lượt 3 · Điểm 3 chuyển sang trái. Hai tâm ổn định tại 5/3 và 9,5.',10,[[0,2,3],[9,10]],[5/3,9.5])
  axis('centers','Từ tâm 1 và 8, hai nhóm nhận các điểm {1, 2} và {8, 11}.',11,[[1,2],[8,11]],[1,8])
  axis('centers2','Hai hình thoi dịch đến 1,5 và 9,5. Các điểm vẫn giữ nguyên nhóm.',11,[[1,2],[8,11]],[1.5,9.5])
  axis('weighted','Điểm 0 có trọng số gấp ba điểm 4 nên tâm ở 1, gần đầu bên trái.',4,[[0,4]],[1])
  axis('weighted3','Hai đầu có cùng trọng số. Tâm mới là 4.',8,[[0,4,8]],[4])
  axis('qmean','Trung bình của 1, 4, 10 nằm ở 5.',10,[[1,4,10]],[5])
  axis('qkm','Tâm cụm trái là 7/3, cụm phải là 10.',12,[[1,2,4],[8,12]],[7/3,10])
  axis('qsame','Cụm tròn và cụm vuông có chung tâm 5 dù không có điểm chung.',10,[[0,10],[4,6]],[5])
  axis('qout','Hình thoi chỉ trung bình 3. Hai điểm 1 và 2 cùng đạt chi phí medoid thấp nhất.',9,[[0,1,2,9]],[3])
  axis('qfar','Hai tâm ở 0 và 12. Điểm 5 có khoảng cách đến tâm gần nhất lớn nhất.',12,[[0,2,5,9,12]],[0,12])
  axis('qfour','Tâm tại 4. Điểm xa nhất là 10, cách tâm 6 đơn vị.',10,[[0,2,10]],[4])
  axis('qtwo','Hình thoi ở 1 và 7 là hai tâm mới.',8,[[0,2],[6,8]],[1,7])
  axis('db','Tròn là lõi, vuông là biên, dấu × là nhiễu. Hai nhóm tách nhau giữa 3 và 7.',15,[[1,2,8],[0,3,7,9],[],[15]])
  axis('dbsmall','Điểm lõi 1 nằm giữa hai điểm biên 0 và 2. Điểm 8 đứng riêng là nhiễu.',8,[[1],[0,2],[],[8]])
  axis('dbquiz','Lõi 1 nối hai điểm biên 0 và 2. Điểm 4 và 8 là nhiễu.',8,[[1],[0,2],[],[4,8]])
  axis('vote','Khoảng cách tới truy vấn · B ở vị trí 1, hai láng giềng A ở 3 và 4.',4,[[3,4],[1]])
  axis('voteq','Khoảng cách tới truy vấn · A cách 1 đơn vị, hai điểm B cách 2 và 4 đơn vị.',4,[[1],[2,4]])
  axis("outlierMain","Hai điểm 1 và 2 sát nhau ở đầu trái. Điểm 100 kéo trung bình lên 34,33 trong khi trung vị vẫn là 2.",100,[[1,2,100]],[103/3],[],20)
  const zoom= line(47,142,333,142)+dot(118,142,green)+dot(262,142,green)+text(118,166,'1')+text(262,166,'2')+text(190,123,'Phóng to đoạn gần 1 và 2')
  plots.set('outlier',plots.get('outlierMain').replace('380 108','380 180').replace('</svg>',zoom+'</svg>'))
  vectors('film','Vectơ phim (1, 0) nằm ngang. Hồ sơ (3, 4) có độ dài 5 và thành phần ngang bằng 3, nên cosine là 3/5.',[0,4,0,5],[[3,4,'p',green],[1,0,'Phim',blue]])
  vectors('sameDir','Hai vectơ (1, 2) và (3, 6) cùng hướng. Cosine bằng 1 dù hai đầu mút cách nhau √20.',[0,4,0,7],[[3,6,'y',green],[1,2,'x',blue,-13,2]])
  plane('cov','Ba cặp (1, 4), (2, 1), (3, 7). Đường nét đứt đi qua hai giá trị trung bình x = 2 và y = 4.',[0,4,0,8],[[1,4],[2,1],[3,7]],[[[[2,0],[2,8]],gray,'5 4'],[[[0,4],[4,4]],gray,'5 4']],{fit:true})
  plane('perfect','Ví dụ phân tách hoàn hảo. Đường ROC đi qua góc trên bên trái nên diện tích phía dưới bằng 1.',[0,1,0,1,.2],[[0,0],[0,1],[1,1]],[[[[0,0],[0,1],[1,1]]],[[[0,0],[1,1]],gray,'4 5']],{axes:['FPR','TPR']})
  for(const [id,ys,caption] of [
    ['fiveRanks',[2,3,1,5,4],'Mục C có hạng thật 3 nhưng lên hạng 1, lệch hai bậc so với đường chéo.'],
    ['fourRanks',[1,3,2,4],'A và D nằm trên đường chéo. B và C đổi chỗ cho nhau.'],
    ['twoSwaps',[2,1,4,3],'Hai cặp A–B và C–D đổi thứ tự. Mỗi điểm lệch một bậc so với đường chéo.']
  ])plane(id,caption,[0,ys.length,0,ys.length],ys.map((y,i)=>[i+1,y,'ABCDE'[i],green,12,-9]),[[[[0,0],[ys.length,ys.length]],gray,'5 4']],{axes:['Hạng thật','Hạng dự đoán']})
  const features={axes:['x₁','x₂']}
  const threshold=Math.log(.6/.4)
  plane('boundary','Với ngưỡng 0,6, đường biên cũ là nét đứt và đường biên mới là nét liền. Mẫu (2, 1) vẫn nằm dưới cả hai đường.',[0,4,0,3],[[2,1,'x',gold,0,22]],[[[[0,(threshold+1)/.5],[4,threshold/.5]],gray,'5 4'],[[[0,(threshold+.95)/.55],[(threshold+.95)/.35,0]],green]],features)
  plane('features','Đường thẳng là nơi z = 0, tương ứng xác suất 50%. Điểm (4, 1) nằm phía trên đường nên z dương.',[0,5,0,3],[[4,1,'x',gold]],[[[[0,2],[4,0]],green]],features)
  const lessons={'7:189–192':'fourRanks','4:4–11':'sameDir','7:143–159':'film','5:67–71':'outlier','5:32–36':'hopkins','5:86–102':'weighted','7:55–65':'adjusted','7:115–132':'factors'}
  return {get:id=>plots.get(id),lesson:key=>plots.get(lessons[key])||''}
})()
