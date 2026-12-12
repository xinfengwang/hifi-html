const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const paths={
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
 database:'M3 6a9 3.5 0 1 0 18 0A9 3.5 0 1 0 3 6M3 6v12a9 3.5 0 0 0 18 0V6M3 12a9 3.5 0 0 0 18 0',
 scan:'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0M12 12l4-4',
 pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13M9 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 help:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M9 9a3 3 0 1 1 5 2.2c-1 .9-2 1-2 2.6m0 3h.01',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 collapse:'M3 4h18v16H3zM9 4v16m8-11-3 3 3 3',
 search:'M3 10.5a7.5 7.5 0 1 0 15 0 7.5 7.5 0 1 0-15 0M16 16l5 5',
 arrow:'M5 12h14m-6-6 6 6-6 6', right:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6',
 ruler:'m2 15 13-13 7 7L9 22zM6 11l3 3m1-7 3 3m1-7 3 3',
 area:'M3 3h4v4H3zm14 0h4v4h-4zM3 17h4v4H3zm14 0h4v4h-4zM7 5h10M5 7v10m14-10v10M7 19h10M9 15l6-6m-2 6 2-2',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 aim:'M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0M12 2v4m0 12v4M2 12h4m12 0h4M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 close:'M5 5l14 14M19 5 5 19',eye:'M2 12S5 5 12 5s10 7 10 7-3 7-10 7S2 12 2 12M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 off:'M3 3l18 18M7 7c-3 2-5 5-5 5s4 7 10 7c2 0 3-.4 5-1.5M10 5.2C17 4 22 12 22 12l-2 3M10 10a3 3 0 0 0 4 4',
 museum:'M2 9l10-6 10 6zM4 18h16M2 21h20M6 9v9m4-9v9m4-9v9m4-9v9',
 rail:'M5 15V6q0-4 7-4t7 4v9q0 3-3 3H8q-3 0-3-3ZM5 11h14M6 6h12M8 14.5h.6m6.8 0h.6M9 18l-3 4m9-4 3 4',
 aid:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
 tree:'m12 2 6 8h-3l5 7H4l5-7H6zM12 17v5',
 water:'M2 7q3-3 6 0t6 0 6 0M2 12q3-3 6 0t6 0 6 0M2 17q3-3 6 0t6 0 6 0',
 road:'M8 3 3 21M16 3l5 18M12 3v3m0 4v3m0 4v4',
 region:'M3 6l7-3 5 4 6-1-1 12-6 3-4-4-7 1zM10 3v14m5-10-1 14',
 text:'M4 7V4h16v3M12 4v16m-4 0h8',
 park:'M8 19a5 5 0 1 1-2-9 6 6 0 0 1 12 0 5 5 0 1 1-2 9M12 22V12m-3 2 3 3 4-4',
 image:'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M14 8h1',
 undo:'M3 10h12a5 5 0 1 1 0 10h-3M8 5l-5 5 5 5'
}
function icon(name,size=18){
 return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>'
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
for(const el of $$('[data-icon]')){
 el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon,el.closest('footer')?14:el.closest('h2')?20:18))
 if(el.title)el.setAttribute('aria-label',el.title)
}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const layers=[
 ['公共文化','museum','#1971ef','文化场馆'],['交通枢纽','rail','#8255ea','交通枢纽'],['医疗卫生','aid','#f25858','医疗机构'],['公园景区','tree','#0ba675','公园景区'],
 ['城市路网','road','#cd871d'],['河流水系','water','#128acc'],['绿地植被','park','#23a765'],['行政区划','region','#7a5bcd'],['地名注记','text','#56708c'],['个人标记','pin','#e78517','个人标记']
]
const visible=layers.map((l,i)=>i!==7)
const groups=[['专题图层',[0,1,2,3]],['基础图层',[4,5,6,7,8]],['我的图层',[9]]]
const folded=new Set()
const sites=[
 ['江州市博物馆',0,482,373,'中山路 88 号'],['滨江大剧院',0,729,355,'江东大道 16 号'],['市民文化中心',0,249,516,'文昌路 62 号'],['江州市图书馆',0,917,633,'东湖路 18 号'],['北城美术馆',0,368,166,'北城路 28 号'],['江州科技馆',0,1119,265,'科技大道 123 号'],
 ['江州站',1,370,606,'站前路 1 号'],['江州东站',1,1004,350,'东站路 1 号'],['北城客运站',1,474,207,'北城大道 96 号'],['南港客运码头',1,555,696,'南港路 3 号'],['江北公交枢纽',1,65,326,'新桥街 15 号'],
 ['市第一人民医院',2,325,300,'人民路 201 号'],['江东中心医院',2,854,237,'江东路 59 号'],['南城妇幼保健院',2,568,569,'南城路 7 号'],['江南中医院',2,1089,546,'望江路 132 号'],['西城社区医院',2,115,689,'西宁路 23 号'],
 ['青岚湖公园',3,181,217,'青岚湖东岸'],['滨江公园',3,638,467,'滨江西路'],['云栖森林公园',3,1044,165,'云栖山南麓'],['东湖湿地公园',3,916,521,'东湖西岸'],['南山公园',3,340,744,'南山路 166 号'],['锦绣园',3,145,407,'锦绣路 78 号']
].map(([name,t,x,y,desc],i)=>({id:'p'+i,name,t,x,y,desc}))
const storageKey='yuntu-mock-v1'
let notes=[],memory=false
try{
 const data=JSON.parse(localStorage.getItem(storageKey)||'[]')
 if(Array.isArray(data))notes=data.filter(p=>p&&p.t===9&&/^u\d+$/.test(p.id)&&[p.x,p.y].every(Number.isFinite)&&typeof p.name==='string'&&typeof p.desc==='string')
}catch{memory=true}
const all=()=>sites.concat(notes)
const find=id=>all().find(o=>o.id===id)
const lon=x=>120+(x-600)*8/96000, lat=y=>30-(y-420)*8/111000
const coords=(x,y)=>lon(x).toFixed(5)+'° E　'+lat(y).toFixed(5)+'° N'
const map=$('#map'),canvas=$('#city'),ctx=canvas.getContext('2d'),pop=$('#pop')
let W,H,dpr,k=1,cx=600,cy=420,base=0,originScale=1,mode='',pts=[],radius=1500,focus=null,feature=null,queued=false,noticeTimer
const wx=x=>(x-W/2)/k+cx,wy=y=>(y-H/2)/k+cy,sx=x=>(x-cx)*k+W/2,sy=y=>(y-cy)*k+H/2
function notify(text){
 clearTimeout(noticeTimer);$('#toast').textContent=text
 noticeTimer=setTimeout(()=>$('#toast').textContent='',2600)
}
function save(){
 try{localStorage.setItem(storageKey,JSON.stringify(notes))}catch{memory=true}
 if(memory)notify('本地存储不可用，标记仅保留到页面关闭')
}
function symbol(i){return '<span class="sym" style="--c:'+layers[i][2]+'">'+icon(layers[i][1],17)+'</span>'}
function tree(){
 const q=$('#filter').value.trim()
 $('#tree').innerHTML=groups.map(([title,ids],g)=>{
  const list=ids.filter(i=>layers[i][0].includes(q)||title.includes(q))
  if(!list.length)return ''
  const open=!folded.has(g)
  return '<button class="group" data-group="'+g+'" aria-expanded="'+open+'">'+icon(open?'down':'right',15)+title+'<small>'+list.filter(i=>visible[i]).length+' / '+list.length+'</small></button>'+
    (open?list.map(i=>'<div class="row layer '+(visible[i]?'':'off')+'" data-layer="'+i+'">'+symbol(i)+'<span class="txt">'+layers[i][0]+'</span><button class="eye" aria-label="'+layers[i][0]+'" aria-pressed="'+visible[i]+'">'+icon(visible[i]?'eye':'off',17)+'</button></div>').join(''):'')
 }).join('')||'<div class="empty">没有匹配的图层<button data-act="clearFilter">清除搜索</button></div>'
 const shown=[0,1,2,3,9].filter(i=>visible[i]&&(i!==9||notes.length))
 $('#legend').hidden=!shown.length
 $('#legend').innerHTML='<b>图例</b><i class="sep"></i>'+shown.map(i=>'<span><i class="dot" style="--c:'+layers[i][2]+'"></i>'+layers[i][3]+'</span>').join('')
}
$('#filter').oninput=()=>{folded.clear();tree()}
const palettes=[
 ['#e9edf2','#dce2e8','#fff','#d2dbe3','#fffbf5','#edc485','#93caf5','#76b4ed','#bee3c5','#a7d8b5','#4e6071','#8796a6','#4b8e68','#367fae','#ffffff'],
 ['#ecf0f4','#eef2f6','#fff','#dee3eb','#fff','#ccd3dc','#bfd8ef','#b0cde6','#d7e8df','#cee2d7','#63768b','#9da8b7','#779c92','#6293ba','#ffffff'],
 ['#15243a','#1b3048','#31465f','#1f344f','#476286','#6083a9','#123961','#0d3157','#153c40','#174649','#c4d3ea','#8194b2','#78ac9e','#6da9e1','#17263c']
]
const river='M960 -600 C1140 -180 795 13 680 88 C525 186 524 337 662 388 C840 455 870 595 689 688 C471 800 386 844 382 1045 S289 1427 180 1540'
const branch='M780 494 C936 497 995 354 1119 390 S1350 411 1418 297 S1710 162 2050 271'
const lake='M43 118Q10 44 90 48Q148 55 152 97C176 136 241 135 202 170S162 177 148 212Q112 246 110 197Q108 170 78 185Q36 191 53 155Z'
const parks=[
 'M-400 -200L270 -200L293 70Q207 83 249 136L221 202L162 259L74 239L17 180L-32 255L-400 287Z',
 'M849 -340L1760 -300L1550 190L1213 101L1137 188L1022 182L963 120L888 110L940 54L826 42Z',
 'M-100 767L89 809L156 745L211 754L309 683L370 706L423 784L387 870L350 1068L-100 1090Z',
 'M877 493L970 462L1016 492L983 550L921 557L864 541Z',
 'M518 383L558 363L668 423L704 468L674 518L622 480L585 431Z',
 'M83 407L110 357L172 378L184 417L155 442L100 430Z',
 'M748 249L790 226L822 283L766 309Z','M293 473L319 424L367 442L351 492Z',
 'M1040 696L1153 648L1320 744L1380 1000L1050 957L1093 845Z','M423 95L462 47L500 66L464 122Z',
 'M-90 531L24 488L65 575L18 652L-80 607Z','M532 611L638 586L667 646L560 683Z'
]
const highways=[
 'M-500 562L112 524Q251 497 334 421T546 281L804 175Q869 148 930 158L1550 304',
 'M-470 178L179 289L466 334Q495 337 521 360L662 501Q688 524 725 522L993 490L1677 464',
 'M59 -400L309 252Q347 344 402 370L707 620Q741 649 782 645L1125 611L1550 517',
 'M670 -320L473 93Q428 191 440 282L488 631Q491 658 508 675L923 1075',
 'M-100 855L168 683L385 566L688 410L1009 274L1369 188',
 'M1046 -260L916 211Q889 316 918 392L1088 772L1280 1200',
 'M-127 385Q102 98 424 132C649 170 841 366 856 542C868 753 548 851 275 677Q56 552 130 359Q178 225 304 168',
 'M66 1042L302 698Q351 624 339 512L310 357Q299 283 254 235L211 188',
 'M796 1390L727 904Q702 845 743 813L1207 544L1660 680',
 'M1230 -270L1070 172Q1034 280 1112 325L1516 568'
]
const secondary=[
 'M-50 613L266 548L704 323L983 233L1350 268',
 'M-130 339L247 383L420 400L679 349L912 259L1216 192',
 'M-400 46L204 206L594 243L814 214L1158 259',
 'M225 -420L355 148L404 318L427 541L393 843L316 1210',
 'M626 -310L501 209L520 314L660 683L771 944',
 'M1153 -110L960 263L981 460L1260 929',
 'M-54 758L323 604L491 573L739 575L1037 642L1182 845',
 'M-22 365L181 407L340 479L591 557L825 713L1400 672',
 'M-47 202L230 268L389 180L575 161L753 295L893 372L1243 295',
 'M142 -30L193 176L260 354L287 457L243 696L213 866',
 'M778 -80L699 123L694 261L871 560L965 855',
 'M-100 944L563 703L893 618L1403 631',
 'M734 1070L844 752L968 551L1395 342'
]

// The base map is drawn from local paths. 1 map unit = 8 simulated metres.
let cache=null
function streets(g,c,X,Y,w,h,preview){
 let seed=842
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const fill=(path,color)=>{g.fillStyle=color;g.fill(new Path2D(path))}
 const line=(path,color,width)=>{g.strokeStyle=color;g.lineWidth=width;g.stroke(new Path2D(path))}
 const on=i=>preview||visible[i]
 g.lineCap='round';g.lineJoin='round'
 g.fillStyle=c[0];g.fillRect(X,Y,w,h)
 const zones=[
 ['M-3200 -2600H3200V2900H-3200Z',.18],
 ['M-500 680L257 480L590 320L840 640L503 1730H-470Z',-.44],
 ['M214 -340L610 -190L525 340L330 481L210 253Z',-.156],
 ['M680 74L1103 -240L1400 490L792 540L581 302Z',-.356],
 ['M745 528L1240 441L1770 960L796 1300L566 808Z',-.11]
 ]
 for(const [clip,angle] of zones){
  g.save();g.clip(new Path2D(clip));g.translate(600,400);g.rotate(angle)
  const grid=new Path2D(),lanes=new Path2D(),blocks=new Path2D(),mini=new Path2D()
  const dx=(X+w/2-600)*Math.cos(angle)+(Y+h/2-400)*Math.sin(angle)
  const dy=-(X+w/2-600)*Math.sin(angle)+(Y+h/2-400)*Math.cos(angle)
  const rx=(Math.abs(Math.cos(angle)*w)+Math.abs(Math.sin(angle)*h))/2+100
  const ry=(Math.abs(Math.cos(angle)*h)+Math.abs(Math.sin(angle)*w))/2+100
  const axis=(a,b,v)=>{
   const out=[]
   for(let i=Math.floor((a-60)/v);i<=Math.ceil((b+60)/v);i++)out.push(i*v+Math.sin(i*782)*v*.29+Math.cos(i*47)*3)
   return out
  }
  const xs=axis(dx-rx,dx+rx,44),ys=axis(dy-ry,dy+ry,34)
  xs.forEach((x,i)=>{
   grid.moveTo(x,ys[0]);grid.lineTo(x,ys.at(-1))
   if(!i)return
   ys.forEach((y,j)=>{
    if(!j)return
    seed=(Math.round(x*1000)^Math.round(y*1000003))>>>0
    let left=xs[i-1],top=ys[j-1],ww=x-left,hh=y-top
    const park=on(6)&&rand()<.067
    if(park)mini.rect(left+1,top+1,ww-2,hh-2)
    else if(!preview&&base!==1&&on(4)){
     for(let a=left+3;a<x-5;a+=6+rand()*6){
      for(let b=top+3;b<y-4;b+=6+rand()*6){
       if(rand()>.23)blocks.rect(a,b,Math.min(3+rand()*5,x-a-2),Math.min(2+rand()*4,y-b-2))
      }
     }
    }
    if(ww>45&&rand()>.32){lanes.moveTo(left+ww*.55,top);lanes.lineTo(left+ww*.55,y)}
    if(hh>36&&rand()>.38){lanes.moveTo(left,top+hh*.42);lanes.lineTo(x,top+hh*.42)}
   })
  })
  for(const y of ys){grid.moveTo(xs[0],y);grid.lineTo(xs.at(-1),y)}
  g.fillStyle=c[1];g.fill(blocks)
  g.fillStyle=c[8];g.globalAlpha=.64;g.fill(mini);g.globalAlpha=1
  if(on(4)){g.strokeStyle=c[2];g.lineWidth=2.1;g.stroke(grid);g.lineWidth=1.15;g.stroke(lanes)}
  g.restore()
 }
 if(on(4)){
  for(const path of secondary)line(path,c[3],5.8)
  for(const path of secondary)line(path,c[2],4.2)
 }
 if(on(6)){
  for(const path of parks){
   fill(path,c[8]);g.save();g.clip(new Path2D(path))
   g.fillStyle=c[9];seed=84;g.globalAlpha=.75
   for(let i=0;i<850;i++){
    const x=rand()*1400-100,y=rand()*1100-100,r=rand()*20+6
    if(x<X-30||y<Y-30||x>X+w+30||y>Y+h+30)continue
    g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()
   }
   g.restore()
  }
 }
 if(on(5)){
  line('M-200 596Q90 630 298 503T561 325',c[6],8)
  line('M95 -40L167 212Q200 271 154 335T176 565',c[6],6)
  line('M42 199C-60 249 52 512 146 547S172 874 67 1030',c[6],12)
  line('M485 0L367 147Q346 212 633 176',c[6],6)
  line('M864 470L927 669Q1020 812 1320 781',c[6],8)
  fill(lake,c[6]);fill('M921 500C959 467 1028 467 991 509S890 526 921 500',c[6])
  if(on(6)){line(river,c[8],99);line(branch,c[8],42)}
  line(river,c[7],83);line(branch,c[7],32)
  line(river,c[6],80);line(branch,c[6],29)
  fill('M739 605Q787 541 759 492Q809 536 739 605',on(6)?c[8]:c[0])
 }
 if(on(4)){
  for(const p of highways)line(p,c[3],9.3)
  for(const p of highways)line(p,c[2],7)
  for(const i of [0,2,5,6,8])line(highways[i],c[5],5.6)
  for(const i of [0,2,5,6,8])line(highways[i],c[4],3.6)
  for(const [x,y,rot] of [[346,418,-.62],[451,328,-.27],[911,292,-.22],[839,514,.28],[344,584,-.52],[1081,320,.5],[289,675,.53],[705,643,.1]]){
   g.save();g.translate(x,y);g.rotate(rot)
   const loop='M-47 1Q-9 3 -5 -14C5 -48 -54 -12 -11 -5Q2 -3 5 28M45 0Q8 -1 8 10C5 42 49 16 17 5Q3 0 -4 -33'
   line(loop,c[3],4);line(loop,c[4],2.6)
   g.restore()
  }
 }
}
function background(){
 const key=[k,base,...visible.slice(4,7)].join(':')
 if(!cache||cache.key!==key||wx(0)<cache.x||wy(0)<cache.y||wx(W)>cache.x+cache.w||wy(H)>cache.y+cache.h){
  const tile=document.createElement('canvas')
  const q=Math.min(dpr,1.65,3700/(W+480))
  tile.width=Math.ceil((W+480)*q);tile.height=Math.ceil((H+420)*q)
  const x=wx(-240),y=wy(-210),w=tile.width/q/k,h=tile.height/q/k
  const g=tile.getContext('2d')
  g.setTransform(q*k,0,0,q*k,-x*k*q,-y*k*q)
  streets(g,palettes[base],x,y,w,h,false)
  cache={key,tile,x,y,w,h}
 }
 ctx.drawImage(cache.tile,sx(cache.x),sy(cache.y),cache.w*k,cache.h*k)
}
const labels=[
 [416,412,'中 城 区',0],[821,316,'江 东 区',0],[521,642,'南 城 区',0],[112,491,'西 城 区',0],[510,100,'江 北 区',0],[1009,719,'南 湖 区',0],
 [204,307,'新桥街道'],[445,516,'长乐街道'],[695,237,'临江街道'],[1065,455,'松林街道'],[635,598,'百花街道'],[828,705,'新港街道'],[226,657,'锦绣街道'],[237,112,'湖西街道'],[1136,178,'高新园区'],[380,240,'文华街道'],[51,578,'双河街道'],[1004,57,'云栖街道'],[823,115,'科技园'],[742,819,'南湖新区'],
 [158,235,'青岚湖公园',2],[1044,182,'云栖森林公园',2],[349,760,'南山公园',2],[940,540,'东湖湿地公园',2],[637,484,'滨江公园',2],[148,424,'锦绣园',2],
 [615,174,'澜　江',3,-.86],[792,561,'澜　江',3,-1.15],[1100,398,'东 清 河',3,.2],[115,144,'青 岚 湖',3],
 [577,270,'中山大桥',4,-.39],[704,419,'临江大桥',4,-.41],[697,690,'南港大桥',4,-.28],
 [421,139,'北 环 路',4,.18],[484,590,'人 民 路',4,1.43],[308,342,'长 乐 路',4,1.28],[379,578,'站 前 路',4,-.47],[256,302,'文 昌 路',4,.16],[595,526,'南 城 路',4,-.48],[200,546,'锦 绣 大 道',4,-.32],[528,212,'学 府 路',4,.04],[400,327,'中 山 路',4,-.52],[871,494,'东 湖 路',4,-.1],[1035,621,'江 南 大 道',4,-.1],[959,544,'江 东 大 道',4,1.12],[119,399,'西 环 路',4,-1.33],[920,190,'云 栖 路',4,-1.28],[821,522,'东 环 路',4,1.26],[1104,309,'科 技 大 道',4,.64],[312,709,'南 环 路',4,.52],[752,205,'江 北 大 道',4,-.39],
 [624,289,'水岸新苑',1],[510,449,'新城广场',1],[252,399,'城市花园',1],[825,385,'东江新城',1],[965,595,'东湖雅苑',1],[539,699,'南城广场',1],[76,253,'西苑小区',1],[401,680,'华光社区',1],[775,141,'星河广场',1]
]
function label(x,y,name,size,color,stroke,angle=0,bold=500){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle)
 ctx.font=bold+' '+size+'px "Microsoft YaHei", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.strokeStyle=stroke;ctx.lineWidth=3.5;ctx.lineJoin='round';ctx.strokeText(name,0,0);ctx.fillStyle=color;ctx.fillText(name,0,0);ctx.restore()
}
function annotations(){
 const c=palettes[base]
 if(visible[7]){
  ctx.save();ctx.translate(sx(0),sy(0));ctx.scale(k,k);ctx.strokeStyle=base===2?'#c7b7ff':'#9166d1'
  ctx.setLineDash([7/k,6/k]);ctx.lineWidth=2/k
  ctx.stroke(new Path2D(river+' M-400 190L231 236L456 258L573 241M294 246L332 497L250 741L276 1610M332 497L505 485L604 456L738 450L1051 475L1791 461'))
  ctx.restore()
 }
 if(!visible[8])return
 const used=all().filter(p=>visible[p.t]).map(p=>[sx(p.x),sy(p.y)-17,16,18])
 for(const [x,y,title,t=1,a] of labels){
  if(t===2&&!visible[6]||t===3&&!visible[5]||t===4&&!visible[4]||t===4&&k<.65)continue
  const X=sx(x),Y=sy(y)
  if(X<0||Y<0||X>W||Y>H)continue
  if(Y>H-83&&X<410&&W>810&&!$("#legend").hidden)continue
  const size=[18,12,12,15,10][t]*clamp(Math.sqrt(k),.9,1.18)
  const rx=size*title.length*.48,ry=size*.6
  const rw=Math.abs(Math.cos(a||0))*rx+6,rh=Math.abs(Math.sin(a||0))*rx+ry
  if(used.some(([u,v,b,h])=>Math.abs(u-X)<b+rw&&Math.abs(v-Y)<h+rh))continue
  used.push([X,Y,rw,rh])
  label(X,Y,title,size,c[[10,11,12,13,11][t]],c[14]+(t===3?'77':'de'),a,t===0?650:500)
 }
}
function thumbnails(){
 $('#baseList').innerHTML=['标准地图','浅色地图','深色地图'].map((n,i)=>'<button data-base="'+i+'" aria-pressed="'+(i===base)+'"><canvas width="160" height="100"></canvas>'+n+'</button>').join('')
 $$('#baseList canvas').forEach((el,i)=>{
  const g=el.getContext('2d')
  g.scale(.34,.34);g.translate(-366,-170)
  streets(g,palettes[i],366,170,480,300,true)
 })
}

function marker(p){
 const col=layers[p.t][2]
 return '<button class="marker" data-id="'+p.id+'" aria-label="'+esc(p.name)+'"><svg width="33" height="40" viewBox="0 0 34 42"><path d="M17 40C14 35 2 26 2 17a15 15 0 1 1 30 0c0 9-12 18-15 23Z" stroke="white" stroke-width="2.3" fill="'+col+'"/><path transform="translate(8 7.5) scale(.75)" stroke-width="2.1" stroke="white" fill="none" stroke-linejoin="round" stroke-linecap="round" d="'+paths[layers[p.t][1]]+'"/></svg></button>'
}
function markers(){
 $('#marks').innerHTML=all().filter(p=>visible[p.t]).map(marker).join('')
 for(const b of $$('.marker')){
  const p=find(b.dataset.id)
  b.onmouseenter=b.onfocus=()=>{
   const tip=$('#tooltip')
   tip.textContent=p.name;tip.hidden=false
   const edge=tip.offsetWidth/2+6
   tip.style.left=clamp(sx(p.x),edge,W-edge)+'px'
   tip.style.top=(sy(p.y)-45)+'px'
  }
  b.onmouseleave=b.onblur=()=>$('#tooltip').hidden=true
 }
}
function distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y)*8}
function metric(){
 let v=0
 if(mode==='area'||mode==='areaDone'){
  pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];v+=p.x*q.y-q.x*p.y})
  v=Math.abs(v)*32
  return v>1e6?(v/1e6).toFixed(2)+' km²':v.toFixed(1)+' m²'
 }
 for(let i=1;i<pts.length;i++)v+=distance(pts[i-1],pts[i])
 return v>1000?(v/1000).toFixed(2)+' km':v.toFixed(1)+' m'
}
function dot(p,r=5){
 ctx.beginPath();ctx.arc(sx(p.x),sy(p.y),r,0,Math.PI*2)
 ctx.fillStyle='#1767ed';ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=2;ctx.stroke()
}
function draw(){
 queued=false
 ctx.setTransform(dpr,0,0,dpr,0,0)
 background();annotations()
 if(focus){
  ctx.beginPath();ctx.arc(sx(focus.x),sy(focus.y),radius*k/8,0,Math.PI*2)
  ctx.fillStyle='#196bf024';ctx.strokeStyle='#1767ed';ctx.lineWidth=2;ctx.fill();ctx.stroke();dot(focus,7)
 }
 if(feature)dot(feature,9)
 if(pts.length){
  ctx.beginPath();pts.forEach(p=>ctx.lineTo(sx(p.x),sy(p.y)))
  ctx.strokeStyle='#215ff6';ctx.lineWidth=3
  if(mode==='area'||mode==='areaDone'){ctx.closePath();ctx.fillStyle='#1269ff30';ctx.fill()}
  ctx.stroke()
  pts.forEach(p=>dot(p))
  if(pts.length>=2){const p=pts.at(-1);label(sx(p.x),sy(p.y)-21,metric(),14,'#104db3','white',0,700)}
 }
 for(const b of $$('.marker')){
  const p=find(b.dataset.id),x=sx(p.x),y=sy(p.y)
  b.style.left=x+'px';b.style.top=y+'px'
  b.hidden=x<-12||x>W+12||y<0||y>H+40
 }
 $('#coord').textContent=coords(cx,cy)
 $('#level').textContent='缩放 '+(14+Math.log2(k)).toFixed(1)
 const scale=[50,100,200,500,1000,2000,5000].filter(s=>s*k/8<=Math.min(W*.28,112)).at(-1)||50
 $('#scale').style.width=scale*k/8+'px';$('#scale').textContent=scale>=1000?scale/1000+' km':scale+' m'
 $('#scale').style.color=base===2?'white':'#203853'
 $('#scale').style.textShadow=base===2?'0 1px 2px #132444':'0 0 3px white,0 0 4px white'
 $('[data-act=plus]').disabled=k>=4
 $('[data-act=minus]').disabled=k<=.48
}
function redraw(){
 cx=clamp(cx,-80,1280);cy=clamp(cy,-70,910)
 $('#tooltip').hidden=true
 if(!queued){queued=true;requestAnimationFrame(draw)}
}
function home(){
 stop();k=originScale;cx=600;cy=420;redraw()
}
function resize(){
 if(W===canvas.clientWidth&&H===canvas.clientHeight&&dpr===Math.min(2,window.devicePixelRatio||1))return
 const first=!W,reset=first||k===originScale
 W=canvas.clientWidth;H=canvas.clientHeight;dpr=Math.min(2,window.devicePixelRatio||1)
 canvas.width=W*dpr;canvas.height=H*dpr
 originScale=clamp(Math.min(W/1160,H/796),W<700?.75:.65,1.7)
 if(reset)k=originScale
 draw()
}
function zoom(scale,x=W/2,y=H/2){
 const u=wx(x),v=wy(y)
 k=clamp(scale,.48,4)
 cx=u-(x-W/2)/k;cy=v-(y-H/2)/k;redraw()
}
function at(e){const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
const pointers=new Map()
let moving=false,drag=null
canvas.onpointerdown=e=>{
 if(e.button!==0)return
 const p=at(e)
 pointers.set(e.pointerId,p)
 canvas.setPointerCapture(e.pointerId)
 if(pointers.size===1){moving=false;drag={...p,cx,cy}}
 if(pointers.size>=2)moving=true
}
canvas.onpointermove=e=>{
 const p=at(e)
 $('#coord').textContent=coords(wx(p.x),wy(p.y))
 if(!pointers.has(e.pointerId))return
 const old=pointers.get(e.pointerId)
 pointers.set(e.pointerId,p)
 if(pointers.size===2){
  const q=[...pointers.values()].find(v=>v!==p)
  zoom(k*distance(p,q)/Math.max(1,distance(old,q)),(q.x+p.x)/2,(q.y+p.y)/2)
 }else if(drag){
  if(Math.hypot(p.x-drag.x,p.y-drag.y)>4)moving=true
  if(moving){cx=drag.cx-(p.x-drag.x)/k;cy=drag.cy-(p.y-drag.y)/k;redraw()}
 }
}
canvas.onpointerup=canvas.onpointercancel=e=>{
 pointers.delete(e.pointerId)
 if(!pointers.size&&!moving&&drag&&e.type==='pointerup'){
  const p=at(e);pick({x:wx(p.x),y:wy(p.y)})
 }
 drag=null
}
canvas.addEventListener('wheel',e=>{e.preventDefault();const p=at(e);zoom(k*(e.deltaY<0?1.22:1/1.22),p.x,p.y)},{passive:false})
canvas.onkeydown=e=>{
 if(e.key==='+'||e.key==='=')zoom(k*1.3)
 if(e.key==='-')zoom(k/1.3)
 if(e.key==='Enter')pick({x:cx,y:cy})
 if(e.key.startsWith('Arrow')){
  e.preventDefault()
  cx+=(Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft'))*55/k
  cy+=(Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp'))*55/k
  redraw()
 }
}
const button=(act,name,cls='secondary',i='')=>'<button type="button" class="'+cls+'" data-act="'+act+'">'+(i?icon(i,16):'')+name+'</button>'
function stop(){
 mode='';pts=[];focus=null;feature=null;$('#analysis').hidden=true;$('#hint').hidden=true
 map.classList.remove('working');$$('#tools button').forEach(b=>b.classList.remove('chosen'))
 $('#matches').hidden=true;redraw()
}
function hint(){
 const min=mode==='distance'?2:3
 const text=mode==='pin'?'点击地图，放置标记':mode==='analysis'?'点击地图，选择分析中心':pts.length<min?'在地图上选择至少 '+min+' 个点':metric()
 $('#hint').hidden=false
 $('#hint').innerHTML='<b>'+text+'</b>'+(pts.length?button('undo','撤销',''):'')+(pts.length>=min?button('finish','完成','primary'):'')+button('stop','取消','')
 redraw()
}
function start(t){
 const same=mode===t
 stop()
 if(same)return
 mode=t
 map.classList.add('working')
 $('[data-act="'+t+'"]').classList.add('chosen')
 hint()
}
function pick(p){
 if(["pin","analysis"].includes(mode)&&(p.x< -80||p.x>1280||p.y< -70||p.y>910)){notify("选点超出模拟范围，请回到市区");return}
 if(mode==='pin'){stop();edit(p)}
 else if(mode==='analysis'){analyse(p)}
 else if(mode==='area'||mode==='distance'){
  if(pts.length&&distance(pts.at(-1),p)<1)return
  pts.push(p);hint()
 }else if(feature){feature=null;redraw()}
}
function dialog(title,body,wide=false){
 $('#matches').hidden=true;$('#tooltip').hidden=true
 pop.className=wide?'wide':''
 pop.innerHTML='<div class="row headrow"><h2 id="dialogTitle">'+esc(title)+'</h2><button class="square" title="关闭" aria-label="关闭" data-act="close">'+icon('close')+'</button></div>'+body
 if(!pop.open)pop.showModal()
 else pop.querySelector('button').focus()
}
let activePoint=null,returnTo='',catalogQ='',catalogT='all'
function detail(p,from=''){
 activePoint=p;returnTo=from
 const personal=p.t===9
 dialog(p.name,'<div class="meta">'+symbol(p.t)+layers[p.t][0]+'</div><div class="line"><span>经纬度</span><strong>'+coords(p.x,p.y)+'</strong></div><div class="line"><span>'+(personal?'备注':'地址')+'</span><strong>'+esc(p.desc||'无')+'</strong></div><div class="actions">'+(personal?button('delete','删除','danger')+button('edit','编辑'):'')+button('near','周边分析')+button('locate','地图定位','primary')+'</div>'+(from?'<div class="actions">'+button('back','返回列表','')+'</div>':''))
}
function edit(p){
 activePoint=p
 dialog(p.id?'编辑标记':'新增标记','<p class="bodycopy">'+coords(p.x,p.y)+'</p><form id="edit"><label class="field">标记名称<input name="name" required maxlength="36" placeholder="填写名称" pattern=".*\\S.*" value="'+esc(p.name||'')+'"></label><label class="field">备注<textarea rows="3" name="desc" maxlength="200" placeholder="选填">'+esc(p.desc||'')+'</textarea></label><div class="actions">'+button('close','取消')+'<button class="primary">保存标记</button></div></form>')
 $('#edit input').focus()
 $('#edit').onsubmit=e=>{
  e.preventDefault()
  const form=new FormData(e.target)
  const next={t:9,id:p.id||'u'+Date.now(),x:p.x,y:p.y,name:form.get('name').trim(),desc:form.get('desc').trim()}
  if(p.id)notes=notes.map(o=>o.id===p.id?next:o)
  else notes.push(next)
  visible[9]=true;pop.close();save();tree();markers();nearRows();redraw()
  if(!memory)notify('标记已保存在此浏览器')
 }
}
function catalog(only=false,back=false){
 if(!back){catalogQ='';catalogT='all'}
 const filter=only?'':'<select aria-label="按图层筛选" id="kind"><option value="all">全部图层</option>'+[0,1,2,3,9].map(i=>'<option value="'+i+'">'+layers[i][0]+'</option>').join('')+'</select>'
 dialog(only?'我的标绘':'数据目录','<div class="row"><span class="muted" id="total"></span>'+button(only?'pin':'data',only?'新增标记':'导出 GeoJSON','primary',only?'plus':'download')+'</div><div class="controls"><input id="term" type="search" aria-label="搜索记录" placeholder="输入名称或地址">'+filter+'</div><div class="entries"></div>',true)
 $('#term').value=catalogQ
 if(!only)$('#kind').value=catalogT
 function refresh(){
  catalogQ=$('#term').value
  catalogT=only?'9':$('#kind').value
  const rows=all().filter(p=>(catalogT==='all'||p.t===Number(catalogT))&&matches(p,catalogQ))
  $('#total').textContent='共 '+rows.length+' 条记录'
  $('.entries').innerHTML=rows.map(p=>'<button class="entry" data-source="'+(only?'notes':'catalog')+'" data-id="'+p.id+'">'+symbol(p.t)+'<strong>'+esc(p.name)+'</strong><small>'+layers[p.t][0]+'</small><small class="xy">'+coords(p.x,p.y)+'</small>'+icon('right',15)+'</button>').join('')||'<div class="empty">'+(only&&!notes.length?'还没有标记，点击「新增标记」在地图上选点。':'未找到记录'+button('clearCatalog','清除条件',''))+'</div>'
  if(!only){
   const b=pop.querySelector('[data-act=data]');b.disabled=!rows.length
   b.onclick=()=>geo(rows)
  }
 }
 $('#term').oninput=refresh
 if(!only)$('#kind').onchange=refresh
 refresh()
}
const matches=(p,q)=>(p.name+p.desc+layers[p.t][0]).toLowerCase().includes(q.toLowerCase().trim())
function locate(p){
 if(pop.open)pop.close()
 stop()
 if(p.t!==undefined){visible[p.t]=true;tree();markers()}
 feature=p;cx=p.x;cy=p.y;k=Math.max(1.45,k);redraw()
 notify(p.name||'已定位到指定坐标')
}
function search(){
 const q=$('#keyword').value.trim()
 const menu=$('#matches')
 menu.hidden=false
 let list=all().filter(p=>matches(p,q))
 const pair=q.split(/[,，\s]+/).map(Number)
 if(pair.length===2&&pair.every(Number.isFinite)){
  const x=(pair[0]-120)*12000+600,y=(30-pair[1])*111000/8+420
  if(x>=-80&&x<=1280&&y>=-70&&y<=910){
   menu.innerHTML=button('coord','定位到 '+pair.join(', '),'','aim')
   menu.querySelector('button').onclick=()=>locate({x,y})
  }else menu.innerHTML='<div class="empty">坐标超出模拟范围<br>试试 120.01, 30.01'+button('clearSearch','清除搜索','')+'</div>'
  return
 }
 menu.innerHTML=list.map(p=>'<button data-go="'+p.id+'">'+symbol(p.t)+'<span>'+esc(p.name)+'</span><small>'+layers[p.t][0]+'</small></button>').join('')||'<div class="empty">未找到地点'+button('clearSearch','清除搜索','')+'</div>'
}
$('#keyword').oninput=search
$('#keyword').onfocus=search
$('#query').onsubmit=e=>{e.preventDefault();search();$('#matches [data-go],#matches [data-act=coord]')?.click()}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#lookup'))$('#matches').hidden=true})


function analyse(p){
 if(pop.open)pop.close()
 stop();focus=p
 $('#analysis').hidden=false
 $('#analysis').innerHTML='<div class="row"><h3>周边分析</h3><div>'+button('foldNear','收起','')+button('stop','关闭','')+'</div></div><div id="panelBody"><p class="bodycopy">'+esc(p.name||coords(p.x,p.y))+'</p><div class="row controls"><span>查询半径</span><b id="radius"></b></div><input type="range" min="500" max="5000" step="250" value="'+radius+'" aria-label="周边半径"><div class="row controls"><span class="muted" id="hits"></span>'+button('repick','重新选点','secondary')+'</div><div id="near"></div></div>'
 const slider=$('#analysis input')
 function update(){
  radius=Number(slider.value)
  $('#radius').textContent=radius+' 米'
  const space=W>810?W-345:W
  k=clamp(Math.min(space,H-138)*.39*8/radius,.48,2.3)
  cx=p.x-(W>810?145:0)/k;cy=p.y
  nearRows();redraw()
 }
 slider.oninput=update;update()
}
function nearRows(){
 if(!focus)return
 const result=all().filter(p=>visible[p.t]&&p.id!==focus.id&&distance(p,focus)<=radius).sort((a,b)=>distance(a,focus)-distance(b,focus))
 $('#hits').textContent='可见图层内 '+result.length+' 个周边点位'
 $('#near').innerHTML=result.map(p=>'<button class="result" data-id="'+p.id+'">'+symbol(p.t)+'<span>'+esc(p.name)+'</span><small>'+Math.round(distance(p,focus))+' m</small></button>').join('')||'<p class="bodycopy">当前范围没有其他点位，可增大半径或开启更多图层。</p>'
}
function download(blob,file){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob);a.download=file;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function geo(data){
 const features=data.map(p=>({type:'Feature',geometry:{type:'Point',coordinates:[+lon(p.x).toFixed(7),+lat(p.y).toFixed(7)]},properties:{name:p.name,category:layers[p.t][0],description:p.desc,simulated:true}}))
 download(new Blob([JSON.stringify({type:'FeatureCollection',features},null,2)],{type:'application/geo+json'}),'江州市-模拟点位.geojson')
}
function snapshot(){
 draw()
 const out=document.createElement('canvas')
 out.width=canvas.width;out.height=canvas.height
 const g=out.getContext('2d');g.drawImage(canvas,0,0);g.scale(dpr,dpr)
 for(const p of all().filter(p=>visible[p.t])){
  g.save();g.translate(sx(p.x)-16,sy(p.y)-39)
  g.fillStyle=layers[p.t][2];g.strokeStyle='white';g.lineWidth=2.3
  const pin=new Path2D('M17 40C14 35 2 26 2 17a15 15 0 1 1 30 0c0 9-12 18-15 23Z')
  g.fill(pin);g.stroke(pin);g.translate(8,7.5);g.scale(.75,.75);g.stroke(new Path2D(paths[layers[p.t][1]]));g.restore()
 }
 g.fillStyle='#fffffff0';g.fillRect(0,H-34,W,34)
 g.fillStyle='#1d3452';g.font='12px sans-serif';g.fillText('云图  /  江州市模拟地图 · 仅供演示',12,H-13)
 const l=parseFloat($('#scale').style.width)
 g.fillRect(W-l-18,H-10,l,2);g.textAlign='center';g.fillText($('#scale').textContent,W-l/2-18,H-15)
 out.toBlob(blob=>{if(blob)download(blob,'江州市-模拟地图.png');else notify('图片生成失败，请缩小窗口重试')})
}
function actions(act){
 if(act==='side'){document.body.classList.toggle('collapsed');return}
 if(act==='close'){pop.close();return}
 if(act==='clearFilter'){$('#filter').value='';folded.clear();tree();return}
 if(act==='clearSearch'){$('#keyword').value='';$('#keyword').focus();search();return}
 if(act==='clearCatalog'){$('#term').value='';if($('#kind'))$('#kind').value='all';$('#term').oninput();return}
 if(act==='home'){home();$('#keyword').value='';return}
 if(act==='plus'||act==='minus'){zoom(k*(act==='plus'?1.3:1/1.3));return}
 if(act==='full'){
  if(document.fullscreenElement)document.exitFullscreen()
  else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>notify('当前浏览器不支持全屏显示'))
  else notify('当前浏览器不支持全屏显示')
  return
 }
 if(act==='help')dialog('使用帮助','<p class="bodycopy">拖动平移，滚轮或双指缩放。用搜索框查找地点，或输入经度、纬度，例如 120.01, 30.01。点击点位查看属性。<br><br>选择测距或测面后依次单击地图，测面请沿边界顺序选点，避免交叉。点击完成保留结果，按 Esc 退出。<br><br>空间分析统计已开启图层中的周边点位。标绘存储在本浏览器，建议导出备份。<br><br>城市、设施和坐标均为模拟数据。采用局部平面估算，1 个地图单位代表 8 米，结果仅用于交互演示。</p>')
 if(act==='catalog'||act==='notes')catalog(act==='notes')
 if(act==='back')catalog(returnTo==='notes',true)
 if(act==='stop')stop()
 if(['distance','area','pin','analysis','repick'].includes(act)){
  if(pop.open)pop.close()
  start(act==='repick'?'analysis':act)
 }
 if(act==='undo'){pts.pop();hint()}
 if(act==='finish'){
  const amount=metric()
  mode+='Done';map.classList.remove('working')
  $('#hint').innerHTML='<b>'+(mode==='areaDone'?'面积 ':'距离 ')+amount+'</b>'+button('repeat','重新测量','')+button('stop','清除','primary')
  redraw()
 }
 if(act==='repeat')start(mode.replace('Done',''))
 if(act==='near')analyse(activePoint)
 if(act==='foldNear'){
  const el=$('#panelBody');el.hidden=!el.hidden
  $('[data-act=foldNear]').textContent=el.hidden?'展开':'收起'
 }
 if(act==='locate')locate(activePoint)
 if(act==='edit')edit(activePoint)
 if(act==='delete')dialog('删除标记？','<p class="bodycopy">将移除「'+esc(activePoint.name)+'」，删除后无法恢复。</p><div class="actions">'+button('cancelDelete','取消')+button('confirmDelete','确认删除','primary')+'</div>')
 if(act==='cancelDelete')detail(activePoint,returnTo)
 if(act==='confirmDelete'){
  notes=notes.filter(o=>o.id!==activePoint.id)
  pop.close();save();stop();markers();tree();if(!memory)notify('标记已删除')
 }
 if(act==='export'){
  const n=all().filter(p=>visible[p.t]).length
  dialog('导出地图数据','<button class="export" data-act="png">'+icon('image',24)+'<span>地图快照 · PNG<small>当前视野、图层、标记与量测图形</small></span></button><button class="export" data-act="geo" '+(!n?'disabled':'')+'>'+icon('database',24)+'<span>点位数据 · GeoJSON<small>已开启图层中的全部 '+n+' 个点位，含视野外点位</small></span></button><p class="bodycopy" style="margin-top:16px">仅含本地模拟数据，请勿用于实际测绘。</p>')
 }
 if(act==='geo'){geo(all().filter(p=>visible[p.t]));pop.close()}
 if(act==='png'){pop.close();snapshot()}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,[data-layer],#shade')
 if(!b)return
 if(b.closest("header")&&mq.matches)document.body.classList.add("collapsed")
 const d=b.dataset
 const layer=b.closest('[data-layer]')
 if(layer){
  const i=Number(layer.dataset.layer)
  visible[i]=!visible[i];tree();markers();nearRows();redraw()
  $('[data-layer="'+i+'"] button').focus({preventScroll:true});return
 }
 if(d.group!==undefined){
  const g=Number(d.group)
  if(folded.has(g))folded.delete(g);else folded.add(g)
  tree();$('[data-group="'+g+'"]').focus({preventScroll:true})
 }
 if(d.base!==undefined){
  base=Number(d.base);$$('[data-base]').forEach((el,i)=>el.setAttribute('aria-pressed',i===base));redraw()
 }
 if(d.id)detail(find(d.id),d.source)
 if(d.go){const p=find(d.go);$('#keyword').value=p.name;locate(p)}
 if(d.act)actions(d.act)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!pop.open){
  if(!$('#matches').hidden)$('#matches').hidden=true
  else if(innerWidth<=1000&&!document.body.classList.contains('collapsed'))document.body.classList.add('collapsed')
  else stop()
 }
})
document.addEventListener('fullscreenchange',()=>{
 const full=!!document.fullscreenElement
 const b=$('[data-act=full]')
 b.title=full?'退出全屏':'全屏地图';b.setAttribute('aria-label',b.title)
})
const mq=matchMedia('(max-width:1000px)')
const adapt=()=>document.body.classList.toggle('collapsed',mq.matches)
mq.addEventListener('change',adapt)
adapt();tree();markers();thumbnails();resize()
new ResizeObserver(resize).observe(canvas)

