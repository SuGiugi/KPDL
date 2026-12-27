// Deterministic illustration, drawn at twice the design resolution.
function landscape(canvas) {
  const c=canvas.getContext('2d')
  c.scale(2,2)
  let seed=28
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const fill=color=>{c.fillStyle=color;c.fill()}
  const poly=(points,color)=>{
    c.beginPath()
    for(const [x,y] of points)c.lineTo(x,y)
    fill(color)
  }
  function grad(x,y,x2,y2,...colors){
    const g=c.createLinearGradient(x,y,x2,y2)
    colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a))
    return g
  }
  function disc(x,y,r,col){
    c.beginPath()
    c.arc(x,y,r,0,Math.PI*2)
    fill(col)
  }
  c.fillStyle=grad(0,0,0,220,'#276b63','#7bb795','#ffdf99')
  c.fillRect(0,0,820,320)
  const halo=c.createRadialGradient(538,120,10,538,120,230)
  halo.addColorStop(0,'#ffde82bf')
  halo.addColorStop(1,'#ffedaa00')
  c.fillStyle=halo;c.fillRect(0,0,820,320)
  for(let i=0;i<95;i++)disc(rand()*820,rand()*113,rand()*1,'#fff9ccaa')
  disc(540,112,64,grad(0,44,0,177,'#fff7c3','#ffdc77'))
  for (let [x,y,w] of [[415,88,115],[455,91,61],[572,118,170],[330,114,86],[478,134,106],[670,57,85],[694,61,29]]){
    poly([[x,y],[x+w*.7,y-3],[x+w,y-1],[x+w*.7,y+1]],'#fff3bd80')
  }
  for(let [x,y,w] of [[389,66,7],[412,50,10],[434,63,6],[631,83,8],[650,76,5]]){
    c.fillStyle='#164d41'
    c.fill(new Path2D('M'+(x-w)+' '+(y-2)+'q '+w+' 0 '+w+' 3 q 2 -4 '+w+' -5 q -5 3 -'+w+' 8 Z'))
  }
  function tree(x,y,h,col){
    const w=h*(.12+.086*rand())
    poly([[x-w*.09,y],[x,y-h],[x+w*.09,y]],col)
    for(let k=0;k<8;k++){
      let a=y-h*(1-.1*k), b=w*(.29+.11*k)
      for(let side of [-1,1]){
        const pts=[[x,a]]
        for(let i=1;i<=7;i++)pts.push([x+side*b*i/7*(.68+rand()*.41),a+h*(i/36+rand()*.04)])
        pts.push([x,a+h*.175])
        poly(pts,col)
      }
    }
  }
  function ridge(data,color,forest=0,detail=1){
    const pts=[]
    function line(x,y,u,v){
      if(u-x<2){pts.push([x,y]);return}
      const m=(x+u)/2,n=(y+v)/2+(rand()-.5)*Math.pow(u-x,.65)*detail
      line(x,y,m,n);line(m,n,u,v)
    }
    data.slice(1).forEach(([u,v],i)=>line(...data[i],u,v))
    pts.push(data.at(-1))
    if(forest)for(let [x,y] of pts)if(rand()<.64)tree(x,y+3,(.21+rand())*forest,color)
    poly([...pts,[data.at(-1)[0],330],[data[0][0],330]],color)
  }
  ridge([[0,145],[293,94],[333,114],[373,100],[452,141],[500,115],[526,134],[572,111],[610,126],[701,72],[744,83],[820,52]],grad(0,90,0,186,'#70a487','#bbcb8b'),0,1.2)
  ridge([[0,173],[260,148],[377,126],[438,160],[501,149],[560,168],[612,137],[640,136],[739,88],[820,108]],grad(0,100,0,207,'#468c78','#9dbd82'),0,1.1)
  ridge([[0,90],[274,112],[322,142],[413,157],[490,187],[575,184],[663,143],[720,139],[820,92]],grad(0,110,0,212,'#256f61','#78a87b'),6)
  ridge([[0,146],[240,148],[365,185],[435,191],[553,204],[680,183],[729,158],[820,137]],'#43896e',8,.45)
  // River at sunset
  c.fillStyle=grad(0,198,0,320,'#fbe8a0','#c4d589','#619c77')
  c.fill(new Path2D('M482 200 Q660 204 526 218 T531 245 Q690 256 564 289 L445 330 H285 Q655 255 498 251 Q353 230 516 215 T482 200'))
  for(let i=0;i<48;i++) {
    const x=460+rand()*101,y=201+rand()*58
    c.fillStyle='#ffefae66';c.fillRect(x,y,rand()*33,1)
  }
  ridge([[0,101],[231,150],[289,181],[371,201],[431,209],[511,211],[443,218],[420,235],[459,248],[543,258],[451,279],[328,320]],'#1d6656',0,.35)
  ridge([[555,245],[600,231],[667,212],[717,180],[767,183],[820,154]],'#215f50',15,.5)
  ridge([[0,160],[253,160],[319,203],[416,230],[489,260],[372,309],[346,320]],'#124f44',19,.55)
  ridge([[460,320],[545,298],[629,251],[712,233],[786,205],[820,207]],'#0d4a40',34,.6)
  // Lookout with a pennant
  c.save()
  c.translate(708,229)
  c.strokeStyle='#103e35';c.lineWidth=3
  c.stroke(new Path2D('M-19 0L-12 -58H12L19 0M-17 -6L14 -31L-12 -54M17 -6L-14 -31L12 -54M-25 -58H25M-25 -61H25'))
  c.fillStyle='#103e35';c.fillRect(-15,-80,30,20)
  c.fillStyle='#ffdc79'
  for(let i=-12;i<12;i+=5)c.fillRect(i,-78,4,9)
  poly([[-22,-80],[0,-91],[22,-80]],'#103e35')
  c.lineWidth=1.7;c.stroke(new Path2D('M0 -90V-116'))
  poly([[0,-116],[9,-115],[20,-110],[9,-109],[0,-106]],'#ffcb54')
  c.restore()
  ridge([[0,192],[240,182],[287,222],[352,240],[442,280],[378,320]],'#093f36',36,.53)
  ridge([[510,325],[612,292],[698,269],[750,248],[820,237]],'#083c35',41,.55)
  for(let [x,y,h] of [[751,275,125],[790,267,187],[814,263,142],[616,306,66],[656,288,92],[678,281,62],[335,280,96],[375,295,74],[281,266,145],[306,268,89]]) tree(x,y,h,'#073b33')
  ridge([[0,160],[266,237],[341,272],[418,308],[430,320]],'#073b33',21,.6)
  const img=c.getImageData(0,0,1640,640)
  for(let i=0;i<img.data.length;i+=4){
    const d=(rand()-.5)*14
    for(let k=0;k<3;k++)img.data[i+k]+=d
  }
  c.putImageData(img,0,0)
  c.fillStyle=grad(0,0,385,0,'#0b4239','#0b4239f5','#0b42399a','#0b423900')
  c.fillRect(0,0,386,320)
}
