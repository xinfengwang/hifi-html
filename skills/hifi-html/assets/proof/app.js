const $=id=>document.getElementById(id)
const stage=$('stage'),article=document.querySelector('article'),nav=document.querySelector('nav')
const papers=[
 ['潮汐之间','THE TIDELINE','海岸','退潮以后，石滩上\n还有另一片海。','高其',
 '水退得很慢。沿着堤岸往北，礁石的顶端先露出水面，缝里停着一排小小的沙蟹。潮水留下的白色泡沫，没过多久就被风吹散了。',
 '向导把鞋留在石头上。她俯下身，示意我看一只螺沿着岩壁爬过的痕迹。在浅浅的水洼里，几尾小鱼正绕着一丛褐藻打转。',
 '我们在这儿蹲到第一艘渔船靠岸。回去时脚下已经干了，只有鞋底带走一点海盐。','沙蟹','第一艘渔船','核一下物种，图里这只是招潮蟹吗？','保留靠岸这个时间点。'],
 ['雾入松林','INTO THE PINES','林野','穿过林线，山谷里的雾\n才刚刚醒来。','许青',
 '清晨五点半，我们从山脚的茶场出发。昨夜刚落过一场雨，石阶上还留着细碎的松针。转过第一个弯，屋顶和田埂就都看不见了。',
 '沿着山脊往上走，风从两侧的冷杉间穿过。向导停下来，指着对面一片浅灰色的树冠说，等一等，就能看见雾怎样沿坡面往上长。',
 '我们把背包放在路边。不到一刻钟，整座山谷都安静下来，只剩枝梢的水滴，一颗一颗落在苔藓上。','清晨五点半','冷杉','手记里写的是五点四十出发，和作者确认一下时间。','上文写的是松林。这里已经进入冷杉林了吗？建议补一句海拔变化。'],
 ['沿河而居','DOWN THE RIVER','河谷','一条旧渡船，\n还在两岸之间往返。','沈禾',
 '渡口没有站牌。老榆树下摆着两张长凳，船在对岸的时候，等船的人就坐下来，聊今年第一场雨落在什么时候。',
 '老周说他从十六岁起就跟着父亲开船。新桥通车以后，来往的大多是赶早市的邻居，去时提一篮菜，回来时带几张报纸。',
 '河心的水比岸边深了一层颜色。船头转过去，一排白墙从柳树背后露出来。老周收起缆绳，朝着岸上的人招手。','老榆树','十六岁','照片里的长凳在树下，图说可以呼应这句。','采访记录里是虚岁，请核对。'],
 ['雪线以北','ABOVE THE SNOW','高地','雪停的那天，\n脚印比路先出现。','梁白',
 '天刚亮，木屋的门就被一阵风推开。我们踩着门前没过脚踝的新雪，沿着昨天留下的旗杆往垭口走。',
 '风把雪面梳成极细的纹路。巡山员在一排足迹旁蹲下，拿出一支铅笔，和最清楚的一枚并排放在一起，让我拍了张照片。',
 '回来的路上，远处屋顶升起一缕炊烟。早上还清楚的足迹已经看不见了，旗子依然在风里轻轻地响。','垭口','巡山员','地名第一次出现，可补当地叫法。','职务和图注保持一致。']
]
const colors=[
 ['#f5e7c8','#7aaba6','#0d4353','#cf552c'],
 ['#f3ead1','#8ca19a','#0b3431','#ce4826'],
 ['#f3e5d0','#c09168','#452e26','#bd4128'],
 ['#e4e7e8','#889eb4','#1d3247','#a53f32']
]
// Seeded ink, paper grain and individual tree silhouettes. No external textures.
function print(canvas,k){
 const c=canvas.getContext('2d'),[paper,mist,ink,sun]=colors[k]
 let seed=5947+k
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 const w=canvas.width,h=canvas.height
 c.save();c.scale(w/440,h/640)
 c.fillStyle=paper;c.fillRect(0,0,440,640)
 c.fillStyle=sun;c.beginPath();c.arc([295,316,110,335][k],k===2?273:242,k===3?33:47,0,7);c.fill()
 function tree(x,y,t){
  c.fillRect(x-t*.012,y-t,t*.024,t+1)
  for(let j=1;j<20;j++){
   const f=j/20,yy=y-t+f*t*.9,dx=t*f*(.06+rnd()*.16)
   c.beginPath();c.moveTo(x,yy-t*.09);c.lineTo(x+dx,yy+t*.06);c.lineTo(x,yy);c.lineTo(x-dx*(.6+rnd()*.65),yy+t*.07);c.fill()
  }
 }
 for(let l=0;l<8;l++){
  const line=[]
  let v=0
  for(let x=-1;x<=441;x++){
   v=v*.93+rnd()*3.8-1.9
   const slope=(l%2?1:-1)*(x-220)
   const base= k===0?298+l*34+Math.sin(x/56+l*5)*15+v*.26:
    263+42*l+Math.sin(x/81+4*l+k)*29+Math.cos(x/24+l)*7+v+slope*(.19+.058*(l%3))
   line.push(base)
  }
  c.fillStyle=l<3?mist:ink;c.globalAlpha=[.31,.44,.72,.36,.5,.62,.77,1][l]
  c.beginPath();c.moveTo(-1,640);line.forEach((v,x)=>c.lineTo(x-1,v));c.lineTo(441,640);c.fill()
  if(l>=3&&k!==0&&k!==3){
   for(let x=0;x<442;x+=1+Math.floor(rnd()*3))tree(x-1,line[x]+2,2+rnd()*(l-2)**2*1.8)
  }
  if(k===0||k===2){
   c.fillStyle=paper
   for(let x=0;x<135;x++)c.fillRect(rnd()*440,310+36*l+rnd()*32,rnd()*32,.35)
  }
  if(k===3){
   c.fillStyle=paper
   for(let x=0;x<440;x++)c.fillRect(x-1,line[x],1.5,rnd()*25+8*Math.cos(x/9))
  }
 }
 c.globalAlpha=1;c.fillStyle=ink
 if(k===1){for(const [x,t] of [[21,123],[78,177],[123,96],[400,121],[369,85]])tree(x,623,t)}
 c.strokeStyle=ink;c.lineWidth=1.15
 for(let j=0;j<5;j++){
  const x=150+rnd()*90,y=184+rnd()*35
  c.beginPath();c.moveTo(x-6,y-2);c.quadraticCurveTo(x-2,y-2,x,y+1);c.quadraticCurveTo(x+1,y-3,x+5,y-4);c.stroke()
 }
 c.restore()
 const pixels=c.getImageData(0,0,w,h),d=pixels.data
 for(let i=0;i<d.length;i+=4){
  const grain=(rnd()+rnd()-1)*26
  for(let j=0;j<3;j++)d[i+j]+=grain
 }
 c.putImageData(pixels,0,0)
}
const key='paper-notes-18-v1'
let notes=papers.map(p=>[
 {who:'陈岚',when:'09:42',text:p[10],done:false},
 {who:'陆远',when:'10:16',text:p[11],done:false},
 {who:'许青',when:'昨天',text:'页码和目录已核对。',done:true}
])
let index=1,all=false,selected=-1,zoom=1,lastFocus,timer
const drafts=papers.map(()=>'')
const mobile=matchMedia('(max-width:650px)')
function memory(){ $('storage').textContent='仅本次打开有效' }
try{
 const saved=JSON.parse(localStorage.getItem(key))
 if(Array.isArray(saved)&&saved.length===papers.length&&saved.every(a=>Array.isArray(a)&&a.length>=3&&a.every(o=>o&&typeof o.done==='boolean'&&['who','when','text'].every(k=>typeof o[k]==='string'))))notes=saved
 const i=Number(sessionStorage.getItem(key)??1)
 if(Number.isInteger(i)&&papers[i])index=i
}catch{memory()}
function save(){
 try{localStorage.setItem(key,JSON.stringify(notes))}catch{memory()}
}
function toast(text){clearTimeout(timer);$('status').textContent=text;timer=setTimeout(()=>$('status').textContent='',2600)}
function fmt(n){return String(n).padStart(2,'0')}
function pages(i){return fmt(8+2*i)+' – '+fmt(9+2*i)}
function item(tag,text,cls){
 const el=document.createElement(tag);el.textContent=text
 if(cls)el.className=cls
 return el
}
papers.forEach((p,i)=>{
 const btn=item('button',''),thumb=item('span','','thumb'),small=document.createElement('canvas')
 small.width=220;small.height=320;print(small,i)
 const a=small.getContext('2d')
 a.fillStyle='#242921';a.font='bold 25px SimSun,serif';a.fillText(p[0],19,71)
 a.font='6px Georgia';a.fillText(p[1],20,85)
 const mini=document.createElement('canvas')
 mini.width=220;mini.height=320
 const c=mini.getContext('2d')
 c.fillStyle='#292c25';c.fillRect(20,26,180,1)
 c.font='bold 13px SimSun,serif'
 p[3].split('\n').forEach((line,n)=>c.fillText(line,20,60+20*n))
 c.font='7px SimSun,serif';c.fillText('文　'+p[4]+'　 /　绘　林原',20,99)
 let y=127
 for(const para of p.slice(5,8)){
  for(let j=0;j<para.length;j+=25){c.fillText(para.slice(j,j+25),20,y);y+=14}
  y+=6
 }
 c.fillText(fmt(9+2*i),190,299);thumb.append(small,mini)
 const name=item('span',p[0]);name.append(item('em',pages(i)))
 btn.append(thumb,name);btn.onclick=()=>{hide();go(i)}
 nav.append(btn)
})
function size(){
 const base=mobile.matches?(stage.clientWidth-28)*2:Math.min(stage.clientWidth-48,(stage.clientHeight-48)*1.375,1180)
 $('spread').style.setProperty('--w',Math.max(460,Math.floor(base*zoom))+'px')
 $('fit').textContent=zoom===1?'适应':Math.round(zoom*100)+'%'
 $('minus').disabled=zoom<=1;$('plus').disabled=zoom>=2
}
function go(i){
 if(i<0||i>=papers.length)return
 index=i;selected=-1;zoom=1
 try{sessionStorage.setItem(key,String(index))}catch{}
 const p=papers[i],a=8+i*2
 document.querySelector('textarea').value=drafts[i];draft()
 ;[...nav.children].forEach((e,j)=>e.setAttribute('aria-current',j===i))
 $('number').textContent=pages(i)
 $('prev').disabled=!i;$('next').disabled=i===papers.length-1
 $('caption').textContent='山野志　 /　'+p[2]+'　·　'+p[0]
 print(document.querySelector('#plate canvas'),i)
 $('cover').innerHTML='<b>山 野 志 <span>VOL. 18</span></b><h3>'+p[0]+'</h3><p>'+p[1]+'</p><div class="folio">'+fmt(a)+'<span>FIELD NOTES　 /　0'+(i+1)+'</span></div>'
 article.innerHTML='<div class="running">'+p[2]+'　 /　 随笔<span>FIELD NOTES</span></div><h3>'+p[3].replace('\n','<br>')+'</h3><div class="author">文　'+p[4]+'　　<span class="foil">/</span>　　绘　林原</div>'+
 p.slice(5,8).map((t,j)=>'<p>'+(j<2?t.replace(p[8+j],'<button class="mark" data-id="'+j+'">'+p[8+j]+'</button>'):t)+'</p>').join('')+'<div class="folio">山野志　 /　 18<span>'+fmt(a+1)+'</span></div>'
 render();size();stage.scrollTo(0,0)
}
const area=document.querySelector('textarea'),submit=document.querySelector('form button')
function draft(){drafts[index]=area.value;submit.disabled=!area.value.trim()}
area.oninput=draft
function hide(){
 if($('shade').hidden)return
 document.querySelectorAll('.show').forEach(e=>e.classList.remove('show'))
 $('shade').hidden=true
 for(const el of document.querySelectorAll('[inert]'))el.inert=false
 lastFocus?.focus({preventScroll:true})
}
function show(id){
 if(getComputedStyle($(id)).display!=='none')return
 lastFocus=document.activeElement
 $(id).classList.add('show');$('shade').hidden=false
 for(const el of document.querySelectorAll('header, main > :not(#shade)'))if(el!==$(id))el.inert=true
 $(id).querySelector('.close').focus()
}
$('shade').onclick=hide;document.querySelectorAll('.close').forEach(b=>b.onclick=hide)
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
for(const mq of [matchMedia('(max-width:1160px)'),matchMedia('(max-width:900px)')])mq.addEventListener('change',hide)
$('list').onclick=()=>show('sheets');$('comments').onclick=()=>show('notes')
$('prev').onclick=()=>go(index-1);$('next').onclick=()=>go(index+1)
$('plus').onclick=()=>{zoom=Math.min(2,zoom+.25);size()}
$('minus').onclick=()=>{zoom=Math.max(1,zoom-.25);size()}
$('fit').onclick=()=>{zoom=1;size();stage.scrollTo(0,0)}
$('open').onclick=()=>{all=false;selected=-1;render()}
$('all').onclick=()=>{all=true;selected=-1;render()}
function render(){
 const list=notes[index],count=list.filter(n=>!n.done).length
 $('comments').querySelector('span').textContent=count
 $('total').textContent=pages(index)+' 页'
 $('open').textContent='待处理 '+count;$('all').textContent='全部 '+list.length
 $('open').setAttribute('aria-pressed',!all);$('all').setAttribute('aria-pressed',all)
 article.querySelectorAll('.mark').forEach((el,j)=>{
  el.classList.toggle('selected',j===selected)
  el.classList.toggle('resolved',list[j].done)
  el.onclick=()=>{
   selected=j;if(list[j].done)all=true
   render();show('notes')
   document.querySelector('.active')?.scrollIntoView({block:'nearest'})
  }
 })
 const box=$('threads')
 box.replaceChildren()
 list.forEach((n,j)=>{
  if(!all&&n.done)return
  const row=item('div','','entry'+(j===selected?' active':''))
  const by=item('div','','by')
  by.append(item('span',n.who[0]),item('b',n.who),item('time',n.when));row.append(by)
  if(j<2){
   const quote=item('button',papers[index][8+j],'quote')
   quote.onclick=()=>{
    hide();selected=j;render()
    const mark=article.querySelectorAll('.mark')[j]
    mark.focus({preventScroll:true});mark.scrollIntoView({block:'center',inline:'center'})
   }
   row.append(quote)
  }
  row.append(item('p',n.text))
  const action=item('button',n.done?'重新打开':'标为已解决','toggle')
  if(!n.done)action.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>')
  action.onclick=()=>{
   n.done=!n.done;selected=-1;save();render()
   const next=box.querySelector('.toggle')||$('all')
   next.focus({preventScroll:true})
   toast(n.done?'意见已解决':'已重新打开')
  }
  row.append(action);box.append(row)
 })
 if(!box.children.length)box.append(item('div','本跨页没有待处理意见','empty'))
}
document.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 const text=area.value.trim()
 if(!text)return
 const d=new Date(),when=fmt(d.getHours())+':'+fmt(d.getMinutes())
 selected=notes[index].push({who:'我',when,text,done:false})-1
 save();area.value='';draft();render()
 $('threads').scrollTop=$('threads').scrollHeight;area.focus()
}
$('export').onclick=()=>{
 const text=papers.map((p,i)=>pages(i)+'　'+p[0]+'\n'+notes[i].map((n,j)=>
  (n.done?'[已解决] ':'[待处理] ')+n.who+'　'+(j<2?'「'+p[8+j]+'」':'')+n.text).join('\n')).join('\n\n')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\uFEFF山野志 · 第 18 期　三校意见（模拟校样）\n\n',text],{type:'text/plain;charset=utf-8'}))
 a.download='山野志-18期-三校意见.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
go(index)
new ResizeObserver(size).observe(stage)
