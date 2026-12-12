const $=s=>document.querySelector(s)
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
const ui=['minimal','linear','enterprise','screen','geo','research','bento','material']
const titles=['极简产品','协作空间','企业中台','数据大屏','空间工作台','学术研究','模块展陈','移动应用']
const theme=$('#theme')
theme.innerHTML=ui.map((k,i)=>'<option value="'+k+'">'+titles[i]+'</option>').join('')
const url=new URL(location.href)
theme.value=ui.includes(url.searchParams.get('theme'))?url.searchParams.get('theme'):'bento'
document.documentElement.dataset.theme=theme.value
theme.onchange=()=>{
 document.documentElement.dataset.theme=theme.value
 const u=new URL(location.href);u.searchParams.set('theme',theme.value)
 try{history.replaceState(null,'',u)}catch{}
}
const routes=[
 ['雾屿湖畔','山野',2,680,'穿过云杉林，在湖岸等一场日落。',['沿北岸步道穿越杉林，傍晚到达木屋。','清晨乘船过湖，从观景台返回。']],
 ['赤岩日落','戈壁',2,820,'在赤色的岩壁之间读懂风的方向。',['穿过砂岩峡谷，听向导讲地貌。','在山脊等日出，午后原路返回。']],
 ['潮汐灯塔','海岸',1,360,'沿白色灯塔拾级而上，看海鸟掠过礁石。',['上午走海边步道，午后参观灯塔与渔村。']],
 ['暮色群峰','山野',3,1280,'在紫色的山影里安营，抬头遇见星河。',['集合并学习营地搭建。','翻越冷杉山口，在营地观星。','山谷徒步，午后返程。']],
 ['南湾群岛','海岸',2,790,'沿着近海的小岛巡游，寻找安静的沙滩。',['乘船前往小岛，探访沿岸村落。','学习海岸生态知识并返航。']],
 ['白沙月谷','戈壁',1,420,'在月亮升起前翻过最后一道沙丘。',['下午从驿站出发，沿沙丘行走至日落。']]
].map(([name,type,days,price,desc,plan],id)=>({id,name,type,days,price,desc,plan}))
const colors=[
 ['#789f9a','#f6e6b9','#ffeab6','#91b3a3','#538980','#336d67','#184c48','#082f32','#81c9b4'],
 ['#ed8050','#ffd78a','#ffe587','#e38a50','#cb5933','#a83723','#74251d','#481c23','#ec9953'],
 ['#488fbb','#f5ddbb','#ffdf99','#85b6bb','#48899e','#265973','#174559','#092c43','#5bb0be'],
 ['#7d84ba','#f2b59a','#ffdfc9','#b291b0','#837eaa','#535889','#36355e','#191c40','#9084ad'],
 ['#4a9caa','#f2e7c3','#fff0bd','#86bebe','#4d9299','#32737a','#24545e','#102e36','#65ccbb'],
 ['#f0bf85','#fff2c6','#fffbdd','#d9b38c','#c2916a','#ad7551','#7c4636','#4d312c','#e5ac76']
]
let serial=0
function art(id){
 const [sky,haze,sun,far,mid,mtn,near,dark,water]=colors[id]
 let seed=id*483+12
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const n=++serial
 const sea=id===2||id===4,desert=id===1||id===5
 const path=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
 const many=(num,fn)=>Array.from({length:num},(_,i)=>fn(i)).join('')
 function ridge(y,amp,phase,c){
  const curve=x=>y+amp*(.57*Math.sin(x/99+phase)+.26*Math.sin(x/50+phase)+.15*Math.sin(x/17+phase))
  const p=many(101,i=>'L'+i*10+' '+Math.round(curve(i*10)+rnd()*amp*.13))
  return path('M0 610'+p+' L1000 610Z',c)
 }
 function pines(left){
  return many(47,i=>{
   const dx=i*6,x=left?dx:1000-dx,base=368+dx*.57+Math.sin(i*.25)*12,h=25+rnd()*Math.max(15,130-dx*.43)
   return '<path transform="translate('+x+' '+base+') scale('+(h/100)+')" d="M0 -100 -10 -62 -5 -64 -16 -35 -10 -37 -21 0 -3 -4 -3 9 3 9 3 -4 21 0 10 -37 16 -35 5 -64 10 -62Z" fill="'+dark+'"/>'
  })
 }
 const x=[655,656,319,366,630,612][id],y=[162,190,163,124,175,166][id]
 const landmarks=id===5?path('M0 284Q142 365 488 283T1000 302V600H0Z',mid)+path('M0 368Q190 243 494 391T1000 312V600H0Z',mtn)+path('M0 500Q267 481 505 375T1000 492V600H0Z',near)+path('M0 460Q210 377 519 475T1000 421V600H0Z',dark):id===4?path('M0 442Q160 283 311 452L0 501ZM532 403Q715 300 854 392L933 421Z',near)+path('M0 500Q360 543 648 428L716 332L770 366L809 269L881 234L940 136L1000 130V600H0Z',dark):desert?path('M-60 350 84 290 104 201 135 185 152 91 215 82 245 139 280 145 303 248 389 360 550 409 740 371 857 254 873 209 917 188 957 167 972 105 1040 36V600H0Z',mtn)+path('M215 82 245 139 280 145 303 248 389 360 248 299 231 198 201 218Z',mid)+path('M0 480Q178 343 396 420T1010 375V600H0Z',near)+path('M0 452Q99 410 361 464Q566 515 840 389Q919 352 1000 371V600H0Z',mid)+path('M0 472Q448 619 1000 381V600H0Z',dark):
 sea?path('M524 465L612 369 724 332 816 341 874 284 978 268 1000 235V600H520Z',near)+
 '<g transform="translate(780 336)"><path fill="#fff4da" d="M-30 0 -16 -151H16L30 0Z"/><path fill="#d86142" d="M-20 -112H20L22 -88H-22ZM-25 -63H25L27 -39H-27Z"/><path fill="'+dark+'" d="M-28 -144H28V-152H22V-187L0 -206 -22 -187V-152H-28ZM-6 -1V-26H6V-1Z"/><path fill="'+sun+'" d="M-13 -181H13V-158H-13Z"/></g>'+path('M-40 425Q231 383 443 546T1050 308V600H0Z',dark):
 path('M0 338Q132 399 347 562L770 565Q866 407 1000 363V600H0Z',dark)+pines(true)+pines(false)
 const skyDetail=id===3?many(54,()=>'<circle cx="'+rnd()*1000+'" cy="'+rnd()*200+'" r="'+(1+rnd()*2)+'" fill="#fffae5"/>'):many(14,()=>'<ellipse cx="'+rnd()*1000+'" cy="'+(70+rnd()*161)+'" rx="'+(25+rnd()*123)+'" ry="'+(1+rnd()*4)+'" fill="white" opacity=".15"/>')
 const svg='<svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+
 '<defs><linearGradient id="sky'+n+'" x2="0" y2="1"><stop stop-color="'+sky+'"/><stop offset=".53" stop-color="'+haze+'"/></linearGradient><linearGradient id="lake'+n+'" x2="0" y2="1"><stop stop-color="'+water+'"/><stop offset="1" stop-color="'+mtn+'"/></linearGradient></defs>'+
 '<rect width="1000" height="600" fill="url(#sky'+n+')"/>'+skyDetail+'<circle cx="'+x+'" cy="'+y+'" r="'+(desert?94:66)+'" fill="'+sun+'"/>'+
 ridge(245,sea?34:108,id+3,far)+ridge(296,sea?43:103,id+7,mid)+ridge(351,83,id+5,mtn)+
 (desert?'':'<rect y="349" width="1000" height="251" fill="url(#lake'+n+')"/>'+many(85,()=>'<rect x="'+rnd()*1000+'" y="'+(350+rnd()*192)+'" width="'+(12+rnd()*105)+'" height="'+(1+rnd()*2)+'" fill="'+haze+'" opacity=".29"/>')+
 path('M0 267Q174 261 254 320T528 359L0 373ZM1000 242Q844 295 817 338T616 377L1000 394Z',near)+
 '<g transform="translate('+(sea?361:624)+' 391)"><path fill="'+dark+'" d="M-41 0H42L28 10H-26ZM-3 0V-89H0V0Z"/><path fill="#fff0ca" d="M4 -83V-6H37ZM-9 -60 -38 -6H-9Z"/></g>')+landmarks+
 '<g fill="none" stroke="'+dark+'" stroke-width="3.5" stroke-linecap="round"><path d="M392 130q12 -3 20 9 6 -12 17 -13M452 111q8 -4 14 4 6 -9 14 -10M421 162q8 -2 12 5 5 -8 13 -10"/></g></svg>'
 return '<div class="scene">'+svg+'</div>'
}
const heart='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21 3 12C-3 5 6 0 12 6 18 0 27 5 21 12Z"/></svg>'
const arrow='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 19 18 6M7 6h11v11"/></svg>'
const key='hifi-roam-v3',main=$('main'),dialog=$('dialog')
let state={saved:[],orders:[]},filter='全部',query='',draft=null,pending=null,timer,submitting=false
const local=()=>$('#local').textContent='存储不可用，本次变更仅在当前页有效'
function loadState(){
 try{
  const s=JSON.parse(localStorage.getItem(key))
  if(s&&Array.isArray(s.saved)&&Array.isArray(s.orders)&&s.orders.every(o=>o&&/^R\d+$/.test(o.id)&&Number.isInteger(o.trip)&&routes[o.trip]&&Number.isInteger(o.qty)&&o.qty>0&&o.qty<=6&&Number.isFinite(o.price)&&/^\d{4}-\d\d-\d\d$/.test(o.date)))state=s
 }catch{local()}
}
loadState()
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{local()}}
function notify(s){$('#toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',1900)}
const price=n=>'¥'+n.toLocaleString('zh-CN')
function dates(){
 const d=new Date()
 d.setDate(d.getDate()+((6-d.getDay()+7)%7||7))
 return [0,1,2].map(i=>{
  if(i)d.setDate(d.getDate()+7)
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
 })
}
function available(trip,date){
 const capacities=[6,3,0]
 const known=state.orders.find(o=>o.trip===trip&&o.date===date&&[3,6].includes(o.capacity))
 const capacity=known?.capacity??capacities[dates().indexOf(date)]
 const booked=state.orders.filter(o=>!o.cancelled&&o.trip===trip&&o.date===date).reduce((s,o)=>s+o.qty,0)
 return Math.max(0,(capacity||0)-booked)
}
const link=(to,t)=>'<a class="back" href="#'+to+'">← '+t+'</a>'
const like=r=>'<button class="heart" data-like="'+r.id+'" aria-label="收藏'+r.name+'" aria-pressed="'+state.saved.includes(r.id)+'">'+heart+'</button>'
const empty=(text,to='discover',action='探索路线')=>'<div class="empty"><h2>'+text+'</h2><a class="btn primary" href="#'+to+'">'+action+'</a></div>'
function gallery(saved){
 const list=routes.filter(r=>saved?state.saved.includes(r.id):(filter==='全部'||filter===r.type)&&(r.name+r.type+r.desc).includes(query.trim()))
 if(!list.length)return saved?empty('还没有收藏的路线'):'<div class="empty"><h2>没有找到合适的路线</h2><button data-action="reset">清除筛选</button></div>'
 return '<div class="gallery '+(list.length>2?'many':'')+'">'+list.map(r=>`<article class="route"><a href="#trip/${r.id}" aria-label="查看${r.name}">${art(r.id)}<span class="number">NO. 0${r.id+1}</span><div class="copy"><h2>${r.name}</h2><p class="description">${r.desc}</p><div class="meta">${r.type}<span>·</span>${r.days} 日行程<strong>${price(r.price)} / 人</strong></div><span class="cta">查看路线 ${arrow}</span></div></a>${like(r)}</article>`).join('')+'</div>'
}
function browse(saved){
 main.innerHTML='<div class="heading"><div><p class="eyebrow">'+(saved?'SAVED TRIPS':'WEEKEND ESCAPES')+'</p><h1>'+(saved?'我的收藏':'周末，去山野。')+'</h1></div>'+(saved?'':'<div class="tools"><div class="pills">'+['全部','山野','海岸','戈壁'].map(type=>'<button aria-pressed="'+(filter===type)+'" data-filter="'+type+'">'+type+'</button>').join('')+'</div><label class="search"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" aria-label="搜索路线" placeholder="搜索路线" value="'+esc(query)+'"></label></div>')+'</div><section id="results">'+gallery(saved)+'</section>'
 if(!saved)$('input').oninput=e=>{query=e.target.value;$('#results').innerHTML=gallery(false)}
}
function detail(r){
 if(!draft||draft.trip!==r.id)draft={trip:r.id,date:dates().find(d=>available(r.id,d)>0)||'',qty:1,alias:''}
 main.innerHTML=link('discover','探索路线')+`<div class="detail"><article class="sheet">${art(r.id)}<div class="row"><h1>${r.name}</h1>${like(r)}</div><p>${r.desc}</p><h3>行程安排 · ${r.days} 天</h3><ol>${r.plan.map(s=>'<li>'+s+'</li>').join('')}</ol></article><section class="sheet"><div class="row"><h2>选择出发日期</h2><strong>${price(r.price)} / 人</strong></div><div id="options"></div></section></div>`
 options()
}
function options(){
 const {trip,date}=draft
 const left=available(trip,date)
 draft.qty=Math.min(draft.qty,left||1)
 $('#options').innerHTML='<div class="dates">'+dates().map(d=>{
  const count=available(trip,d)
  return '<button data-date="'+d+'" aria-pressed="'+(date===d)+'" '+(count?'':'disabled')+'>'+d.slice(5).replace('-','/')+'<small>'+(count?'余 '+count+' 位':'已满')+'</small></button>'
 }).join('')+'</div><div class="amount">出行人数<div class="pair"><button data-add="-1" aria-label="减少人数" '+(draft.qty<=1?'disabled':'')+'>−</button><b>'+draft.qty+'</b><button data-add="1" aria-label="增加人数" '+(draft.qty>=left?'disabled':'')+'>+</button></div></div><div class="row total">预订合计<strong id="amount">'+price(routes[trip].price*draft.qty)+'</strong></div><button class="primary wide" data-action="book" '+(!left?'disabled':'')+'>'+(left?'下一步，确认行程':'当前日期已满')+'</button><p class="muted">费用含行程内交通及向导服务。模拟订单可随时取消。</p>'
}
function summary(r,o){
 return art(r.id)+'<h2>'+r.name+'</h2><div class="row">出发日期<strong>'+o.date+'</strong></div><div class="row">出行人数<strong>'+o.qty+' 人</strong></div><div class="row total">合计<strong>'+price(o.qty*o.price)+'</strong></div>'
}
function book(r){
 if(!draft||draft.trip!==r.id)return main.innerHTML=empty('请先选择出发日期','trip/'+r.id,'返回路线')
 const d=draft
 main.innerHTML=link('trip/'+r.id,'修改日期或人数')+'<form class="sheet receipt"><h1>确认行程</h1><br>'+summary(r,{...d,price:r.price})+'<label class="field">旅客昵称<input name="alias" required maxlength="20" placeholder="请使用虚构昵称" value="'+esc(d.alias)+'"></label><p role="alert"></p><button class="primary wide">提交模拟预订</button></form>'
 $('.field input').oninput=e=>d.alias=e.target.value
 $('main form').onsubmit=e=>{
  e.preventDefault()
  if(submitting)return
  const msg=$('[role=alert]')
  if(!d.alias.trim()){msg.textContent='请填写旅客昵称';$('.field input').focus();return}
  loadState()
  if(!dates().includes(d.date)||d.qty>available(d.trip,d.date)){msg.textContent='该日期余位不足，请返回路线重新选择。';return}
  submitting=true
  const id='R'+Date.now()
  const capacity=state.orders.find(o=>o.trip===d.trip&&o.date===d.date)?.capacity||[6,3][dates().indexOf(d.date)]
  state.orders.unshift({...d,id,capacity,price:r.price,cancelled:false})
  save();draft=null;location.hash='ticket/'+id
 }
}
function orders(){
 main.innerHTML='<div class="heading"><div><p class="eyebrow">MY TRIPS</p><h1>我的行程</h1></div></div>'+(state.orders.length?'<section class="orders">'+state.orders.map(o=>{
  const r=routes[o.trip]
  return '<article class="sheet">'+art(r.id)+'<div><small>'+(o.cancelled?'已取消':'已预订')+'</small><h2>'+r.name+'</h2><p>'+o.date+' · '+o.qty+' 人 · '+price(o.qty*o.price)+'</p></div><a class="btn" href="#ticket/'+o.id+'">查看详情</a></article>'
 }).join('')+'</section>':empty('还没有预订的行程'))
}
function ticket(id){
 const o=state.orders.find(o=>o.id===id)
 if(!o)return main.innerHTML=empty('未找到这份订单','orders','查看我的行程')
 const r=routes[o.trip]
 main.innerHTML=link('orders','我的行程')+'<article class="sheet receipt"><div class="row"><h1>'+(o.cancelled?'已取消':'预订成功')+'</h1><span class="tag">模拟订单</span></div>'+summary(r,o)+'<div class="row">旅客昵称<b style="overflow-wrap:anywhere">'+esc(o.alias)+'</b></div><div class="row">订单编号<small>'+o.id+'</small></div><div class="buttons">'+(!o.cancelled?'<button data-cancel="'+id+'">取消预订</button>':'')+'<a class="btn primary" href="#trip/'+r.id+'">查看路线</a></div></article>'
}
const parse=()=>location.hash.slice(1).split('/')
function render(){
 clearTimeout(timer);$("#toast").textContent=""
 submitting=false
 if(dialog.open)dialog.close('back')
 const [view,id]=parse(),r=/^[0-5]$/.test(id)?routes[+id]:null
 const active=['orders','ticket'].includes(view)?'orders':view==='saved'?'saved':'discover'
 for(const a of document.querySelectorAll('nav a'))a.hash==='#'+active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')
 if(view==='trip'&&r)detail(r)
 else if(view==='book'&&r)book(r)
 else if(view==='orders')orders()
 else if(view==='ticket')ticket(id)
 else if(!view||['saved','discover'].includes(view))browse(view==='saved')
 else main.innerHTML=empty('这条路线暂时无法打开')
 document.title=($('h1')||$('h2')).textContent+' · 山行 Roam'
 main.focus({preventScroll:true});scrollTo(0,0)
}
main.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.filter||d.action==='reset'){
  filter=d.filter||'全部';if(!d.filter)query=''
  browse(false);$('[data-filter="'+filter+'"]').focus({preventScroll:true})
 }
 if(d.like!==undefined){
  const id=Number(d.like),liked=state.saved.includes(id)
  state.saved=liked?state.saved.filter(i=>i!==id):[...state.saved,id]
  save();notify(liked?'已取消收藏':'已加入我的收藏')
  if(parse()[0]==='saved'){browse(true);($('.heart')||$('.empty a'))?.focus({preventScroll:true})}
  else b.setAttribute('aria-pressed',String(!liked))
 }
 if(d.date||d.add){
  if(d.date)draft.date=d.date
  else draft.qty+=Number(d.add)
  options()
  const next=d.date?$('[data-date="'+d.date+'"]'):$('[data-add="'+d.add+'"]')
  if(!next.disabled)next.focus({preventScroll:true})
 }
 if(d.action==='book')location.hash='book/'+draft.trip
 if(d.cancel){
  pending=d.cancel;dialog.returnValue='back'
  $('#cancelInfo').textContent='取消后将释放出行名额，订单会保留在我的行程中。'
  dialog.showModal()
 }
}
dialog.onclose=()=>{
 const o=state.orders.find(o=>o.id===pending)
 pending=null
 if(dialog.returnValue==='yes'&&o&&!o.cancelled){o.cancelled=true;draft=null;save();render();notify('已取消，名额已释放')}
}
window.onhashchange=render
window.addEventListener('storage',e=>{if(e.key===key){loadState();if(parse()[0]!=='book')render()}})
render()
