const diagrams=(()=>{

  // Keys use the chapter and slide references in notes.js. Geometry uses a 420-unit canvas.
  const all=new Map()
  function add(id,title,height,description,draw,steps=[]){
    all.set(id,{title,height,description,draw,steps})
  }
  const ink='var(--ink)', sub='var(--muted)', rule='var(--grid)', green='var(--accent)',
    orange='var(--amber)',blue='var(--blue)',bg='var(--card)'
  const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const text=(x,y,s,c=ink,size=15,weight=500,anchor='middle')=>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${c}">${s}</text>`
  const path=(d,c=sub,w=2,dash='',fill='none')=>
    `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash||'none'}"/>`
  const dot=(x,y,c=green,r=5,line='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${line}" stroke-width="${w}"/>`
  const rect=(x,y,w,h,c=rule,r=7,alpha=1,stroke='none')=>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" fill-opacity="${alpha}" stroke="${stroke}" stroke-width="1.6"/>`
  const box=(x,y,w,s,c=green,h=34)=>rect(x-w/2,y-h/2,w,h,c,8,.09,c)+text(x,y+5,s,c,15,600)
  function arrow(x,y,a,b,c=sub,w=2){
    const angle=Math.atan2(b-y,a-x)*180/Math.PI
    return path(`M${x} ${y}L${a} ${b}`,c,w)+`<g transform="translate(${a} ${b}) rotate(${angle})">${path('M-7 -4L0 0 -7 4',c,w)}</g>`
  }
  const edge=(a,b,c=sub,w=2,dash='')=>path('M'+a+'L'+b,c,w,dash)
  function grid(x,y,cols,rows,dx,dy){
    return each(cols+1,i=>path(`M${x+i*dx} ${y}v${rows*dy}`,rule,1))+
      each(rows+1,i=>path(`M${x} ${y+i*dy}h${cols*dx}`,rule,1))
  }
  const curve=(points,color,width=3)=>path('M'+points.join('L'),color,width)
  const dots=(points,c,r=5)=>points.map(([x,y])=>dot(x,y,c,r)).join('')
  const value=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:3})

  // 01 · Problem setting
  add('0:4–7, 16–21','Ba cách đọc cùng một tập dữ liệu',183,
    'Hồi quy dự đoán một giá trị số. Phân lớp học ranh giới giữa các nhãn đã biết. Phân cụm tìm nhóm từ vị trí các điểm.',()=>{
      const points=[[14,74],[23,86],[32,62],[42,72],[49,53],[69,32],[82,41],[86,20],[98,34],[105,15]]
      return each(3,i=>{
        const x=12+136*i
        const coords=points.map(([a,b])=>[x+a,16+b])
        let chart=rect(x,14,122,104,bg,10,1,rule)
        if(i===0)chart+=edge([x+9,107],[x+112,29],orange,3)+dots(coords,green)
        if(i===1)chart+=path(`M${x+22} 23l78 86`,sub,2,'4 5')+dots(coords.slice(0,5),green)+
          coords.slice(5).map(([a,b])=>rect(a-5,b-5,10,10,blue,2)).join('')
        if(i===2)chart+=dot(x+32,85,green,29,green)+dot(x+87,45,blue,27,blue)+dots(coords,ink,4)
        return `<g class="${i===2?'clusters':''}">${chart}</g>`+text(x+61,144,['Hồi quy','Phân lớp','Phân cụm'][i],ink,16,650)+
          text(x+61,166,['Số tiền','Rời đi / Ở lại','Nhóm hành vi'][i],sub,13)
      })
    })
  add('0:8–15','Chu trình CRISP-DM',214,
    'Đọc theo các mũi tên từ 1 đến 6. Khi kết quả đánh giá chưa đạt, nhóm có thể quay lại pha chuẩn bị dữ liệu để điều chỉnh.',()=>{
      const names=[['Hiểu','nghiệp vụ'],['Hiểu','dữ liệu'],['Chuẩn bị','dữ liệu'],['Lập','mô hình'],['Đánh giá','kết quả'],['Triển khai','thực tế']]
      return arrow(129,49,146,49)+arrow(272,49,289,49)+arrow(354,89,354,122)+arrow(290,164,273,164)+arrow(147,164,130,164)+
        arrow(246,124,302,88,orange)+each(6,i=>{
          const x=[67,210,353,353,210,67][i],y=i<3?49:164,c=i<3?green:blue
          return rect(x-59,y-35,118,71,c,11,.09,c)+text(x,y-12,`0${i+1}`,c,14,700)+text(x,y+7,names[i][0])+text(x,y+25,names[i][1])
        })
    })

  // 02 · Distributions and associations
  add('1:4–22','Chọn phép so sánh theo thang đo',204,
    'Mỗi bậc bổ sung một phép so sánh có ý nghĩa. Có thể so hiệu nhiệt độ theo °C, nhưng chỉ nên so tỷ số khi có gốc 0 tuyệt đối.',()=>{
      const levels=['Định danh','Thứ bậc','Khoảng','Tỷ lệ']
      return each(4,i=>text(155+i*69,22,['Khác','Hơn','Hiệu','Tỷ số'][i],sub,14)+
        text(12,55+41*i,levels[i],ink,15,600,'start')+each(4,j=>{
          const x=155+69*j,y=49+i*41
          return rect(x-31,y-16,62,33,i>=j?green:rule,7,i>=j ? .12 : .42)+
            (i>=j?path(`M${x-7} ${y}l5 5 10 -11`,green,3):text(x,y+4,'–',sub))
        }))
    })
  add('1:60–75, 100','Đọc biểu đồ hộp của 27 độ tuổi',188,
    'Hộp chứa khoảng giữa từ 20 đến 35 tuổi. Râu phải dừng ở 52, giá trị lớn nhất chưa vượt hàng rào 57,5. Điểm 70 nằm tách riêng.',()=>{
      const x=n=>23+(n-10)*6.15
      return path(`M${x(13)} 80H${x(52)}M${x(13)} 66v28M${x(52)} 66v28`,sub,2.5)+
        rect(x(20),54,x(35)-x(20),52,bg,2)+rect(x(20),54,x(35)-x(20),52,green,2,.16,green)+
        path(`M${x(25)} 54V106`,green,4)+path(`M${x(57.5)} 36V132`,orange,2,'4 5')+
        text(x(57.5),23,'57,5',orange,15,700)+dot(x(70),80,orange,6)+
        text(x(25),36,'Trung vị 25',green,15,600)+text(406,57,'Ngoại lệ',orange,14,600,'end')+
        [13,20,35,52,70].map(n=>text(x(n),128,n,ink,14)).join('')+
        path(`M${x(20)} 143v6H${x(35)}v-6`,green)+text(x(27.5),171,'IQR = 15',green,15,600)
    })
  add('1:78–85, 98, 101–103','Ba dạng quan hệ trên biểu đồ phân tán',176,
    'Đồ thị giữa có Pearson bằng 0 dù y phụ thuộc vào x theo hàm bậc hai. Đồ thị bên phải dùng đúng ba cặp (1,6), (2,4), (3,2) trong ví dụ.',()=>{
      return each(3,i=>{
        const x=12+137*i,c=[green,orange,blue][i]
        const points=[[100,55,10],[10,77.5,100,77.5,10],[10,55,100]][i].map((v,k)=>[x+14+k*(i===1?23:46),v+11])
        return grid(x,10,3,3,40,37)+(i===1?path(`M${x+14} 21q46 180 92 0`,c):curve(points,c,2))+
          dots(points,c,5.5)+text(x+60,144,['Tăng','Phi tuyến','Giảm'][i],ink,15,600)+text(x+60,166,['r = 1','r = 0','r = −1'][i],c,15,650)
      })
    })
  function rankChart(top,bottom,labels){
    return text(74,23,top,sub)+text(346,23,bottom,sub)+each(4,i=>{
      const j=[0,2,1,3][i],c=i===1?green:i===2?orange:blue
      return edge([104,52+39*i],[316,52+39*j],c,3)+box(74,52+39*i,55,labels[i],c,30)+box(346,52+39*j,55,labels[i],c,30)+text(24,57+39*i,i+1,sub,13)
    })
  }
  add('1:87–88','Hai hạng bị hoán đổi',199,
    'Theo dõi từng quan sát từ trái sang phải. Quan sát 2 và 3 lệch một hạng mỗi bên. Tổng bình phương độ lệch hạng bằng 2, cho Spearman bằng 0,8.',
    ()=>rankChart('Thứ tự X','Thứ tự Y',['1','2','3','4']))

  // 03 · Preprocessing
  add('2:4–25','Điền giá trị khi có ngoại lệ',166,
    'Giá trị 105 kéo trung bình lên 30, cách xa ba giá trị nhỏ. Trung vị 5,5 vẫn nằm giữa hai giá trị 5 và 6.',s=>{
      const c=s?blue:green
      return text(12,25,'Thu nhập đã ghi nhận',sub,15,550,'start')+
        each(5,i=>box(50+i*80,55,67,[4,5,6,105,'?'][i],i===4?orange:sub))+
        arrow(370,78,370,103,c)+text(12,98,s?'Điền bằng trung bình':'Điền bằng trung vị',c,15,600,'start')+
        each(5,i=>box(50+i*80,132,67,[4,5,6,105,s?'30':'5,5'][i],i===4?c:sub))
    },['Trung vị','Trung bình'])
  add('2:26–36','Ba cách làm trơn cùng một bin',188,
    'Khi dùng biên, mỗi số được thay bằng đầu mút gần hơn. Ví dụ 9 cách 4 là 5 đơn vị và cách 15 là 6 đơn vị nên được thay bằng 4.',()=>{
      const rows=[[4,8,9,15],[9,9,9,9],['8,5','8,5','8,5','8,5'],[4,4,4,15]]
      return each(4,i=>text(10,34+43*i,['Ban đầu','Trung bình','Trung vị','Theo biên'][i],ink,15,600,'start')+
        each(4,j=>box(146+76*j,29+43*i,64,rows[i][j],[sub,blue,green,orange][i])))
    })
  add('2:38–51, 60','Từ chuỗi số đến hai ký hiệu',182,
    'Lấy trung bình hai cửa sổ (1, 3) và (6, 8) được 2 và 7. So với ngưỡng 4,5, hai cửa sổ lần lượt nhận ký hiệu thấp và cao.',()=>{
      return rect(38,14,181,123,green,6,.06)+rect(222,14,181,123,blue,6,.06)+
        path('M38 136H404M220 14V136',rule)+path('M38 73H404',orange,2,'5 4')+text(20,78,'4,5',orange,14)+
        curve([[77,122],[179,94],[265,52],[361,24]],sub,2)+dots([[77,122],[179,94]],green)+dots([[265,52],[361,24]],blue)+
        path('M44 108H211',green,4)+path('M229 38H397',blue,4)+text(128,164,'2 → Thấp',green,16,600)+text(314,164,'7 → Cao',blue,16,600)
    })
  add('2:62–75','PCA và phần phương sai được giữ lại',200,
    'Với các trị riêng 6, 3, 1, trục thứ nhất giữ 60% phương sai. Thêm trục thứ hai đạt 90%, vượt mục tiêu 85%.',s=>{
      const v=[.6,.3,.1],colors=[green,blue,orange]
      return each(3,i=>text(18,34+i*40,`Trục ${i+1}`,ink,15,500,'start')+rect(86,17+i*40,256,23,rule)+
        rect(86,17+i*40,256*v[i],23,colors[i],6,i<=s?1:.2)+text(375,34+i*40,(v[i]*100)+'%',colors[i],15,600))+
        rect(16,145,388,39,rule)+rect(16,145,[.6,.9,1][s]*388,39,green,7,.17)+
        text(25,170,`Tích lũy ${[60,90,100][s]}%`,ink,16,600,'start')+
        path('M345.8 140v49',orange,2,'4 4')+text(346,134,'85%',orange,13,600)
    },['1 trục','2 trục','3 trục'])
  add('2:77–100','Lấy mẫu phân tầng và lấy mẫu cụm',182,
    'Cùng chọn 8 trong 16 người. Phân tầng lấy hai người từ mỗi hàng. Lấy mẫu cụm một giai đoạn chọn trọn hai hàng. Các chấm đặc biểu thị người được chọn.',()=>{
      return path('M210 10V172',rule)+each(2,i=>{
        const c=i?blue:green,x=17+210*i
        return text(x+88,24,i?'Theo cụm':'Phân tầng',c,16,650)+each(4,j=>
          rect(x,36+j*34,176,30,c,7,.07)+each(4,k=>{
            const selected=i?(j===0||j===2):[0,1].includes((j+k)%4)
            return dot(x+25+k*42,51+j*34,selected?c:bg,7,selected?c:sub,1.5)
          }))
      })
    })


  // 04 · Classification
  add('3:4–23','Từ xác suất tiên nghiệm đến dự đoán',179,
    'A có likelihood lớn hơn, nhưng B có điểm 0,28 cao hơn 0,24. Chia cả hai điểm cho 0,52 được xác suất hậu nghiệm của mỗi lớp.',()=>{
      return each(3,i=>text([84,225,349][i],24,['Prior × likelihood','Điểm','Hậu nghiệm'][i],sub,14,600))+
        each(2,i=>{
          const y=65+i*65,c=i?green:blue
          return box(83,y,145,['A   0,3 × 0,8','B   0,7 × 0,4'][i],c,42)+arrow(164,y,180,y)+
            box(225,y,72,i?'0,28':'0,24',c,42)+arrow(270,y,288,y)+box(350,y,102,i?'53,85%':'46,15%',c,42)
        })
    })
  add('3:25–51','Một lần tách nút trong cây quyết định',219,
    'Mười mẫu ở nút cha chia thành hai nhóm có 4 và 6 mẫu. Nhánh trái thuần dương. Entropy sau tách bằng 0,390 bit, giảm 0,610 bit.',()=>{
      function node(x,y,n,p,h){
        return rect(x-89,y,178,76,bg,10,1,rule)+each(n,i=>{
          const a=x+(i-(n-1)/2)*15
          return i<p?dot(a,y+15,green,5.5):rect(a-5,y+10,10,10,orange,2)
        })+text(x,y+42,`${p} dương · ${n-p} âm`,ink,14,600)+text(x,y+63,`H = ${h} bit`,sub,14)
      }
      return path('M210 85V106M99 106H321',sub)+arrow(99,106,99,128)+arrow(321,106,321,128)+
        node(210,9,10,5,1)+node(99,134,4,4,0)+node(321,134,6,1,'0,650')
    })
  add('3:82–85','Cùng ba láng giềng, hai cách bỏ phiếu',197,
    'Điểm cần phân lớp ở tâm. Hai điểm A cách 3 và 4 đơn vị, điểm B chỉ cách 1 đơn vị. Hãy đổi cách bỏ phiếu để xem lớp thắng thay đổi.',s=>{
      return each(4,i=>dot(102,97,'none',21*(i+1),rule,1.5))+
        path('M102 34V97H186M102 97L81 97',sub,1.5,'4 4')+
        dot(102,97,ink,6)+dot(102,34,green,7)+dot(186,97,green,7)+rect(74,90,14,14,orange,3)+
        text(123,36,'A',green,15,700)+text(186,80,'A',green,15,700)+text(59,102,'B',orange,15,700)+
        text(310,37,s?'Trọng số 1/d':'Mỗi điểm 1 phiếu',sub,15)+
        box(310,72,177,s?'A = 1/3 + 1/4':'A = 2',green)+box(310,114,177,'B = 1',orange)+
        text(310,165,`Chọn lớp ${s?'B':'A'}`,s?orange:green,18,700)
    },['Phiếu đều','Theo khoảng cách'])
  add('3:87–96','Đường sigmoid của hồi quy logistic',219,
    'Tại z = 0, xác suất là 0,5. Với z = 1 trong ví dụ, xác suất lớp dương xấp xỉ 0,7311 và vượt ngưỡng 0,5.',()=>{
      const x=z=>220+35*z,y=z=>180-148/(1+Math.exp(-z))
      return grid(45,32,10,4,35,37)+path('M45 180H395M220 32V180',sub,1.5)+
        text(24,37,'1',sub)+text(24,111,'0,5',sub)+text(24,184,0,sub)+text(28,17,'p',ink,15,600)+
        [-5,-3,0,1,3,5].map(n=>text(x(n),201,n,sub,14)).join('')+text(410,185,'z')+
        path(`M45 ${y(1)}H255V180`,orange,2,'4 4')+curve(Array.from({length:101},(_,i)=>[x(i/10-5),y(i/10-5)]),green,3.5)+
        dot(220,y(0),green,5)+dot(255,y(1),orange,6)+text(272,98,'p ≈ 0,7311',orange,15,650,'start')
    })
  add('3:107–123','Đọc hàng và cột của ma trận nhầm lẫn',213,
    'Xét lớp A là dương. Hàng A có 40 mẫu thực tế, còn cột A có 50 dự đoán. Hai ô tô màu tạo thành mẫu số. Đề chỉ cho hàng và cột A nên chưa xác định được TN.',s=>{
      const color=s?blue:green
      return text(181,25,'Dự đoán A',sub,14)+text(330,25,'Dự đoán khác',sub,14)+
        text(53,74,'Thật A',sub,14)+text(53,135,'Thật khác',sub,14)+
        each(4,i=>{
          const x=114+(i%2)*149,y=40+Math.floor(i/2)*61,active=s?i%2===0:i<2
          return rect(x,y,135,54,active?color:rule,8,active ? .13 : .3,active?color:rule)+
            text(x+67,y+33,['TP = 30','FN = 10','FP = 20','TN = ?'][i],active?color:sub,17,600)
        })+text(210,192,s?'Precision = 30 / (30 + 20) = 60%':'Recall = 30 / (30 + 10) = 75%',color,17,650)
    },['Recall','Precision'])
  add('3:124–131','Diện tích dưới đường ROC',232,
    'Điểm đánh dấu ứng với FPR = 40/400 và TPR = 80/100. Nếu nối thẳng ba điểm trên đồ thị, diện tích phần tô là 0,85.',()=>{
      return grid(58,28,5,5,36,36)+`<path d="M58 208L76 64L238 28V208Z" fill="${green}" opacity=".13"/>`+
        path('M58 208L238 28',sub,2,'4 5')+path('M58 28V208H238',sub)+
        path('M58 208L76 64 238 28',green,3.5)+path('M58 64H76V208',orange,2,'3 4')+dot(76,64,orange,6)+
        text(28,20,'TPR',ink,14,600)+text(270,213,'FPR',ink,14,600)+
        text(41,212,0,sub,13)+text(40,68,'0,8',orange,14)+text(76,225,'0,1',orange,14)+text(238,225,1,sub,13)+
        text(333,74,'AUC',sub,16,600)+text(333,107,'0,85',green,28,700)+
        path('M277 142H308',sub,2,'4 5')+text(340,166,'Ngẫu nhiên',sub,14)
    })
  add('3:132–140','Năm lượt kiểm định chéo',222,
    'Mỗi cột là một phần gồm 100 mẫu. Mỗi lượt dành đúng một phần để kiểm thử, bốn phần còn lại dùng để học. Mỗi mẫu được kiểm thử đúng một lần.',()=>{
      return dot(70,20,green)+text(124,25,'Học · 400',green,15,600)+dot(230,20,orange)+text(305,25,'Kiểm thử · 100',orange,15,600)+
        each(5,i=>text(48,65+i*34,`Lượt ${i+1}`,sub,14)+each(5,j=>{
          const c=i===j?orange:green
          return rect(90+j*63,44+i*34,57,29,c,5,i===j?.2:.08,i===j?c:'none')+text(119+j*63,64+i*34,i===j?'Thử':'Học',c,14,550)
        }))
    })

  // 05 · Distance measures
  add('4:4–11','Đi theo ô lưới hay đường thẳng?',220,
    'Từ (0, 0) tới (4, 3), đường gấp khúc có độ dài 4 + 3 = 7. Đoạn thẳng nối hai điểm dài √(4² + 3²) = 5.',()=>{
      return grid(35,28,4,3,49,49)+path('M35 175H231V28',orange,4)+path('M35 175L231 28',green,4)+
        dot(35,175,ink)+dot(231,28,ink)+text(35,198,'(0, 0)',sub,14)+text(231,17,'(4, 3)',sub,14)+
        text(133,198,4,orange,17,700)+text(248,108,3,orange,17,700)+text(121,94,5,green,17,700)+
        box(337,74,134,'L₁ = 7',orange)+text(337,47,'Manhattan',sub)+box(337,158,134,'L₂ = 5',green)+text(337,131,'Euclidean',sub)
    })
  add('4:13–16','So sánh hai phân phối xác suất',182,
    'P và Q cùng có hai thành phần. Thành phần thứ nhất giảm từ 1/2 xuống 1/4. Đổi hướng so sánh làm thay đổi trọng số trong KL.',()=>{
      return each(2,i=>{
        const n=i?85:170,y=22+i*62
        return text(27,y+28,i?'Q':'P',ink,18,600)+rect(54,y,n,44,green,5,.18,green)+rect(58+n,y,340-n,44,blue,5,.15,blue)+
          text(54+n/2,y+28,i?'1/4':'1/2',green,17,600)+text(58+n+(340-n)/2,y+28,i?'3/4':'1/2',blue,17,600)
      })+text(210,162,'KL(P ∥ Q) ≈ 0,208     •     KL(Q ∥ P) ≈ 0,189',ink,15)
    })
  add('4:26–30','Giao và hợp trong độ đo Jaccard',206,
    'Phần chung có b và c. Hợp có bốn phần tử a, b, c, d. Độ tương tự là 2/4, còn khoảng cách là 1 − 2/4.',()=>{
      return `<g fill-opacity=".12">${dot(157,101,green,87,green)}${dot(263,101,blue,87,blue)}</g>`+
        text(49,44,'A',green,18,700)+text(371,44,'B',blue,18,700)+
        text(123,108,'a',green,22,600)+text(210,89,'b',ink,22,600)+text(210,132,'c',ink,22,600)+text(297,108,'d',blue,22,600)
    })


  // 06 · Clustering
  add('5:4–19, 21–31','Mật độ và entropy trên cùng một lưới',214,
    'Cả hai lưới đều có 8 điểm. Khi các điểm chỉ nằm trong hai ô, entropy là 1 bit. Chia đều vào bốn ô làm entropy đạt cực đại 2 bit.',()=>{
      return each(2,i=>{
        const x=22+i*212,c=i?blue:green
        return text(x+82,24,i?'Phân bố đều':'Tập trung',c,16,600)+
          each(4,j=>{
            const a=x+(j%2)*83,b=39+Math.floor(j/2)*67,n=i?2:j<2?4:0
            return rect(a,b,80,64,n?c:rule,6,n ? .1 : .3,n?c:rule)+each(n,k=>dot(a+24+(k%2)*32,b+(n===2?32:19+Math.floor(k/2)*26),c,6))
          })+text(x+82,197,`H = ${i+1} bit`,ink,16,600)
      })
    })
  add('5:38–51','Cắt cây phân cấp ở các độ cao khác nhau',227,
    'Bốn điểm trên trục số là 1, 4, 6 và 10. Với single linkage, 4 và 6 nhập trước ở khoảng cách 2, sau đó nhập với 1 ở mức 3 và với 10 ở mức 4.',s=>{
      const y=[105,69,33][s]
      return text(80,19,'Khoảng cách',sub,14)+
        each(4,i=>text(30,164-36*i,i+1,sub,14)+path(`M49 ${159-36*i}H391`,rule,1))+
        path('M74 195V87H209V123H164V195M209 123H254V195M141.5 87V51H344V195',green,3)+
        path(`M46 ${y}H391`,orange,2.5,'7 5')+text(335,20,`${3-s} cụm`,orange,16,650)+
        each(4,i=>text(74+90*i,215,[1,4,6,10][i],ink,16,650))
    },['Cắt ở 2,5','Cắt ở 3,5','Cắt ở 4,5'])
  add('5:53–66','Một vòng lặp K-means',181,
    'Các chấm là bốn quan sát. Dấu thoi chỉ vị trí tâm. Từ hai tâm 1 và 8, gán điểm rồi tính trung bình mỗi cụm để có tâm mới 1,5 và 9,5.',s=>{
      const x=n=>10+n*34,centers=s===2?[1.5,9.5]:[1,8],mid=(centers[0]+centers[1])/2
      return path('M18 96H403',sub)+
        each(2,i=>{
          const c=i?blue:green,a=x(centers[i])
          return text(Math.max(63,a),24,`Tâm ${value(centers[i])}`,c,15,650)+
            path(`M${a} 36l8 8 -8 8 -8 -8Z`,c,1,'',c)+path(`M${a} 53V91`,c,1.5,'4 4')
        })+
        (s?path(`M${x(mid)} 36V122`,orange,2,'5 5'):'')+
        [1,2,8,11].map((n,i)=>dot(x(n),96,s?(i<2?green:blue):sub,7)+text(x(n),124,n)).join('')+
        text(210,163,['Chọn hai tâm ban đầu','Ranh giới giữa hai tâm ở 4,5','Tâm mới cho tổng SSQ bằng 5'][s],ink,15,600)
    },['Khởi tạo','Gán cụm','Cập nhật'])
  add('5:73–85','Hai thành phần Gaussian và mật độ tổng',218,
    'Hai đường đứt nét biểu diễn mật độ từng thành phần đã nhân trọng số. Đường liền là tổng của chúng. Ở vùng giao nhau, một điểm có thể thuộc cả hai nhóm với xác suất khác nhau.',()=>{
      const a=[],b=[],m=[]
      for(let x=21;x<=399;x+=2){
        const f=126*Math.exp(-.5*((x-143)/46)**2),g=84*Math.exp(-.5*((x-271)/46)**2)
        a.push([x,179-f]);b.push([x,179-g]);m.push([x,179-f-g])
      }
      return text(79,23,'Thành phần 1',green,14,650)+text(216,23,'Thành phần 2',blue,14,650)+text(348,23,'Hỗn hợp',ink,14,650)+
        path('M21 40V179H399',sub,1.5)+text(400,202,'x',ink,15)+
        [[a,green],[b,blue]].map(([data,c])=>`<path d="M21 179L${data.join('L')}L399 179Z" fill="${c}" opacity=".13"/>`+
          path('M'+data.join('L'),c,3,'5 5')).join('')+curve(m,ink,2)
    })
  add('5:104–112','Lõi, biên và nhiễu trong DBSCAN',172,
    'Với ε = 1 và MinPts = 3, vùng tô quanh điểm 1 chứa đủ ba điểm 0, 1, 2. Điểm 0 và 2 là biên, còn 8 nằm ngoài vùng của mọi lõi.',()=>{
      return dot(85,80,'none',44,green)+rect(41,65,88,30,green,13,.1)+
        path('M22 80H398',sub,1.5)+path('M85 27V21H129V27',green)+text(146,25,'ε',green,16)+
        [0,1,2,8].map(n=>dot(41+44*n,80,n===8?sub:n===1?green:orange,7)+text(41+44*n,108,n,ink,15,650)).join('')+
        each(3,i=>dot(66+128*i,147,[orange,green,sub][i])+text(102+128*i,152,['Biên','Lõi','Nhiễu'][i],ink,15))
    })
  add('5:114–132','Tìm điểm khuỷu trên đường SSQ',222,
    'Khi tăng từ 2 lên 3 cụm, SSQ giảm 140. Từ 3 lên 4 cụm, mức giảm chỉ còn 10. Điểm khuỷu gợi ý thử k = 3.',()=>{
      const data=[500,260,120,110,105],pts=data.map((v,i)=>[55+i*82,184-v*.29])
      return grid(55,39,4,5,82,29)+text(19,35,'SSQ',sub,14)+path('M55 31V184H396',sub,1.5)+
        path('M219 71V130M219 160V184',orange,2,'4 5')+curve(pts,green)+each(5,i=>{
          const [x,y]=pts[i]
          return dot(x,y,i===2?orange:green,6)+text(x+(i===1?9:0),y-16,data[i],ink,14,600)+text(x,204,i+1,i===2?orange:sub,15,600)
        })+text(404,204,'k',sub)+box(219,49,100,'k = 3',orange,30)
    })

  // 07 · Association rules
  add('6:3–23','Một giao dịch có thể chứa cả A và B',182,
    'Xét 1.000 giỏ hàng. Có 400 giỏ chứa A, trong đó 300 giỏ có cả B. Đổi chiều luật làm thay đổi mẫu số từ 400 thành 600.',s=>{
      const n=s?600:400,c=s?blue:green
      return text(11,23,'Toàn bộ 1.000 giỏ',sub,15,550,'start')+
        each(4,i=>{
          const x=[10,50,170,290][i],w=[40,120,120,120][i],fill=[green,c,blue,sub][i]
          return rect(x,36,w-2,48,fill,4,i===1?.28:.08)+text(x+w/2-1,65,[100,300,300,300][i],ink,15,650)+
            text(x+w/2,105,['Chỉ A','A và B','Chỉ B','Không A, không B'][i],sub,12)
        })+path(`M${s?50:10} 114v8h${n*.4}v-8`,c,2.5)+
        text(210,157,`Confidence = 300 / ${n} = ${s?50:75}%`,c,17,650)
    },['A → B','B → A'])
  add('6:25–41','Các tầng tập mục trong Apriori',215,
    'Mỗi nút ghi tập mục và số giỏ chứa nó. Cả ba cặp đều đạt ngưỡng 3 giỏ. ABC vẫn bị loại sau khi đếm vì chỉ xuất hiện trong 2 giỏ.',()=>{
      const xs=[68,210,352],links=[[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]]
      return links.map(([i,j])=>edge([xs[i],48],[xs[j],90],sub,1.5)).join('')+
        each(3,i=>edge([xs[i],121],[210,167],sub,1.5))+
        each(3,i=>box(xs[i],32,98,['A · 4','B · 4','C · 4'][i])+box(xs[i],106,98,['AB · 3','AC · 3','BC · 3'][i]))+
        box(210,182,117,'ABC · 2',orange)+text(330,187,'Loại',orange,15,650)
    })
  add('6:50–66','Dựng FP-Tree qua từng giao dịch',225,
    'BEA và BE dùng chung tiền tố BE nên bộ đếm của E tăng lên 2. Giỏ BA tạo thêm một nhánh A trực tiếp dưới B. Hai nút A có tổng số đếm bằng 2.',s=>{
      return path('M210 41V67M210 96L121 129M121 159V184',sub)+
        (s===2?edge([210,96],[299,129]):'')+
        box(210,25,77,'Gốc',sub,30)+box(210,81,85,'B · '+(s+1),green,30)+
        box(121,144,85,'E · '+Math.min(s+1,2),blue,30)+box(121,199,85,'A · 1',orange,30)+
        (s===2?box(299,144,85,'A · 1',orange,30):'')
    },['1. BEA','2. Thêm BE','3. Thêm BA'])


  // 08 · Recommender systems
  add('7:4–30','Từ điểm dự đoán đến danh sách gợi ý',192,
    'Sắp xếp từ điểm cao xuống thấp thì phim 3 đứng đầu, tiếp đến là phim 1. Danh sách top 2 bỏ phim 2 dù điểm dự đoán của phim này vẫn là 3,9.',()=>{
      const data=[4.2,3.9,4.7],order=[1,2,0]
      return text(122,23,'Điểm dự đoán',sub,15)+text(340,23,'Xếp hạng',sub,15)+
        each(3,i=>edge([213,60+48*i],[281,60+48*order[i]],[blue,sub,green][i],2))+
        each(3,i=>{
          const y=60+48*i,c=[blue,sub,green][i]
          return text(38,y+5,`Phim ${i+1}`,ink,14)+rect(77,y-8,88,16,rule)+rect(77,y-8,88*data[i]/5,16,c)+
            text(187,y+5,value(data[i]),c,15,600)+box(346,60+48*order[i],122,`${order[i]+1}. Phim ${i+1}`,c,34)
        })
    })
  add('7:32–41','Ô trống trong ma trận đánh giá',216,
    'Bảng nhỏ này có 8 điểm đã biết trên 20 ô. Mười hai ô trống cho độ thưa 60%. Dấu gạch ngang chỉ một tương tác chưa quan sát được.',()=>{
      const rows=[[5,4,0,0,0],[4,0,3,0,0],[2,5,0,0,1],[5,0,0,0,0]]
      return each(5,i=>text(121+64*i,25,`Mục ${i+1}`,sub,14))+
        each(4,i=>text(45,62+44*i,`User ${i+1}`,sub,14)+each(5,j=>{
          const r=rows[i][j]
          return rect(92+64*j,36+44*i,58,40,r?green:rule,6,r ? .045*r : .32)+text(121+64*j,62+44*i,r||'–',r?green:sub,17,r?700:400)
        }))
    })
  add('7:67–81','Kích thước sau khi rút gọn SVD',180,
    'Các kích thước trong khớp nhau khi nhân ma trận. Với d = 12, một hàng người dùng dài 200 nhân V có kích thước 200 × 12 sẽ cho 12 tọa độ.',()=>{
      const blocks=[[56,82,103,'R','500 × 200',sub],[158,33,103,'U','500 × 12',green],[247,40,40,'Σ','12 × 12',orange],[353,102,34,'Vᵀ','12 × 200',blue]]
      return blocks.map(([x,w,h,name,size,c])=>text(x,22,name,c,17,700)+
        rect(x-w/2,87-h/2,w,h,c,4,.12,c)+text(x,164,size,c,14,600)).join('')+
        text(119,93,'≈',ink,18)+text(202,93,'×',ink,18)+text(285,93,'×',ink,18)+
        path('M230 70l34 34',orange,4)
    })
  add('7:83–91','Xác suất chuyển từ một mục',184,
    'Cạnh từ A tới B có trọng số 3, cạnh từ A tới C có trọng số 1. Tổng trọng số đi ra từ A là 4. Chia từng trọng số cho 4 cho ta xác suất chuyển.',s=>{
      return arrow(94,78,314,40,green,4)+arrow(94,106,314,144,blue,2)+
        box(205,26,98,s?'75%':'3',green,30)+box(205,158,98,s?'25%':'1',blue,30)+
        [[60,92,'A',sub],[350,39,'B',green],[350,145,'C',blue]].map(([x,y,t,c])=>
          dot(x,y,bg,29,c)+text(x,y+6,t,c,18,700)).join('')
    },['Trọng số','Xác suất'])
  add('7:115–132','Tích vô hướng của hai vector ẩn',182,
    'Ghép các tọa độ cùng chiều của người dùng và mục. Cộng hai tích cho dự đoán 4. So với rating thật 5, sai số bằng 1.',()=>{
      return text(14,37,'Người dùng',sub,14,550,'start')+text(14,100,'Mục',sub,14,550,'start')+
        each(2,i=>{
          const x=157+i*94,c=i?blue:green
          return box(x,32,69,i?2:1,c)+text(x,70,'×',ink,17)+box(x,95,69,i?'0,5':3,c)+
            arrow(x,117,x,135,c)+text(x,161,i?1:3,c,19,700)
        })+text(204,161,'+',ink,20)+text(302,161,'=',ink,20)+box(359,154,72,'4',green)
    })
  add('7:189–192','Cặp đảo thứ tự khi xếp hạng',199,
    'Hai đường giao nhau của B và C đánh dấu cặp nghịch duy nhất. Năm cặp còn lại giữ nguyên thứ tự. Hệ số Kendall bằng (5 − 1)/6.',
    ()=>rankChart('Thứ tự thật','Dự đoán',['A','B','C','D']))

  function picture(key,step){
    const {title,height,description,draw,steps}=all.get(key)
    const state=steps.length?' · '+steps[step]:''
    return `<svg class="drawing" viewBox="0 0 420 ${height}" role="img" aria-label="${title}${state}"><desc>${description}</desc>${draw(step)}</svg>`
  }
  function figure(key,step=0,large=false){
    const item=all.get(key)
    if(!item)return ''
    const {title,description,steps}=item
    const controls=steps.length?`<div class="viewSteps" role="group" aria-label="${title}">${steps.map((name,i)=>
      `<button data-view="${i}" aria-pressed="${i===step}">${name}</button>`).join('')}</div>`:''
    return `<figure class="illustration" data-figure="${key}">
      <div class="figTitle"><b>${title}</b>${large?'<button class="ico zoomToggle" aria-label="Phóng to chi tiết" title="Phóng to chi tiết" aria-pressed="false">'+icon('expand',17)+'</button>'+label('close','Đóng'):`<button class="ico" data-enlarge aria-label="Phóng to hình ${title}" title="Phóng to hình">${icon('expand',17)}</button>`}</div>
      ${controls}<div class="plotArea">${picture(key,step)}</div>
      <figcaption>${description}</figcaption></figure>`
  }
  function select(fig,step){
    fig.querySelectorAll('[data-view]').forEach(btn=>btn.setAttribute('aria-pressed',String(+btn.dataset.view===step)))
    fig.querySelector('.plotArea').innerHTML=picture(fig.dataset.figure,step)
  }
  function enlarge(fig){
    const current=fig.querySelector('[aria-pressed=true]')
    modal.innerHTML=figure(fig.dataset.figure,Number(current?.dataset.view||0),true)
    modal.setAttribute('aria-label',all.get(fig.dataset.figure).title)
    modal.showModal()
    const area=modal.querySelector('.plotArea')
    const toggle=modal.querySelector('.zoomToggle')
    function zoom(focus){
      const active=area.classList.toggle('zoomed')
      toggle.setAttribute('aria-pressed',String(active))
      toggle.innerHTML=icon(active?'shrink':'expand',17)
      area.scrollLeft=area.scrollWidth*focus-area.clientWidth/2
      area.scrollTop=(area.scrollHeight-area.clientHeight)/2
    }
    toggle.onclick=()=>zoom(.5)
    area.onclick=event=>zoom((event.clientX-area.getBoundingClientRect().left+area.scrollLeft)/area.scrollWidth)
    modal.addEventListener('close',()=>{
      modal.removeAttribute('aria-label')
      const chosen=modal.querySelector('[data-view][aria-pressed=true]')
      if(chosen&&fig.isConnected)select(fig,+chosen.dataset.view)
    },{once:true})
  }
  return {all,figure,select,enlarge}

})()
