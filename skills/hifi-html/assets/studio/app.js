const $ = s => document.querySelector(s)
const icons = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2"/>',
  star:'<path d="m12 2 3 6.45 7 1-5.1 5 .99 7.05L12 18.1l-6 3.4 1-7.05-5-5 7-1Z"/>',
  check:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m7 12 3.4 3.3L17 9"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  plus:'<path d="M5 12h14M12 5v14"/>', close:'<path d="m6 6 12 12M6 18 18 6"/>',
  search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  sort:'<path d="M8 4v16l-4-4m12 4V4l4 4"/>', down:'<path d="m6 9 6 6 6-6"/>'
}
const icon = (key,size=18) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
const palette = ['#d5d0ff','#ff5928','#ece6cc','#8abafa','#ffb5ca','#202123']
const themes = ['轨道紫','动感橙','松林绿','晴空蓝','花瓣粉','荧光黑']
function poster(type,id){
  const paint = `url(#g${id})`
  const label = (x,y,s,value,attrs='') => `<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${s}" ${attrs}>${value}</text>`
  const linear = colors => `<defs><linearGradient id="g${id}" x2=".8" y2=".7">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs>`
  const designs = [
    ()=>linear(['#4c31c9','#9980fc','#f1edff','#957cf7','#5131c8','#23107d']) +
      repeat(104,i=>{
        const t=i/103*5.78-2.03
        const x=492+132*Math.cos(t),y=155+112*Math.sin(t)-62*Math.cos(t)
        return `<ellipse cx="${x}" cy="${y}" rx="108" ry="52" transform="rotate(${t*57.3+9} ${x} ${y})" fill="${paint}" stroke="#2c177d" stroke-width="1"/>`
      })+label(36,159,91,'Orbit','font-weight="bold" letter-spacing="-6"')+label(232,110,22,'®')+label(43,191,13,'DESIGN SYSTEM   /   2.0','letter-spacing="2"'),
    ()=>linear(['#ffb145','#ff5f24','#f53d09'])+`<path fill="${paint}" d="M0 0h660v320H0z"/>`+
      repeat(21,i=>`<path d="M${-160+i*23} 350C${360+i*12} ${205+i*3} ${282+i*16} ${39+i*6} ${622+i*15} -65" fill="none" stroke="#201611" stroke-width="${4+i*.55}"/>`)+
      label(32,103,88,'Offset','font-style="italic" font-weight="900" fill="white" letter-spacing="-6"')+label(44,134,14,'MOTION FESTIVAL','fill="white" letter-spacing="4"'),
    ()=>`<circle cx="463" cy="118" r="59" fill="#ef6a39"/>`+
      ['#acb6a0','#7e9985','#547564','#2b5246','#133c32'].map((c,j)=>{
        const y=i=>Math.round(150+32*j+38*Math.sin(i*.012+j*2)+15*Math.cos(i*.031+j)+4*Math.sin(i*.19+j)+2*Math.cos(i*.71))
        return `<path fill="${c}" d="M0 330 ${repeat(331,i=>'L'+i*2+' '+y(i*2))} L660 330Z"/>`
      }).join('')+label(42,93,51,'野 屿','fill="#18392b" font-weight="600"')+label(46,121,13,'Y E Y U   ·   2 0 2 6','fill="#18392b"'),
    ()=>linear(['#e2f6ff','#fff','#87b3fa','#1148de','#00279e'])+
      repeat(10,i=>`<path d="M${140+i*40} 390v-215l181-112v215Z" transform="translate(0 ${53*Math.cos(i*.64)})" fill="${paint}" stroke="#fff" stroke-width="1.3"/>`)+
      label(33,76,61,'Modulo','letter-spacing="-3" font-weight="600" fill="#102557"'),
    ()=>linear(['#fc405d','#f71144','#ab0035'])+
      repeat(10,i=>`<ellipse cx="480" cy="61" rx="54" ry="115" fill="${paint}" transform="rotate(${36*i} 480 164)"/>`)+
      '<circle cx="480" cy="164" r="38" fill="#ffce36"/>'+label(32,185,96,'Petal','font-family="Georgia" font-style="italic" letter-spacing="-6" fill="#840b36"'),
    ()=>repeat(20,i=>`<ellipse cx="446" cy="164" rx="${230-i*5}" ry="${113-i*4}" transform="rotate(${-42+i*5} 446 164)" fill="none" stroke="#cdff4e" stroke-width="3"/>`)+
      label(34,100,70,'Signal','fill="#cdff4e" letter-spacing="-4" font-weight="bold"')+label(38,130,13,'SOUND LAB','letter-spacing="5" fill="white"')
  ]
  return `<div class="art" aria-hidden="true"><svg viewBox="0 0 660 320" preserveAspectRatio="xMidYMid slice" style="background:${palette[type]}">${designs[type]()}</svg></div>`
}
const members=['林夏','陈一','周宁','许栩','白露']
const states=['进行中','待审核','已完成']
const key='forma.studio.local-v1'
const panel=$('#panel')
function dateIn(n=0){
  const d=new Date()
  d.setDate(d.getDate()+n)
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
let projects=[
  ['Orbit 设计系统',0,1,[0,1,2],3,['整理设计变量','更新组件文档','同步暗色主题','校对移动端间距','发布新版组件库']],
  ['Offset 动效节主视觉',1,0,[3,0],3,['确定海报构图','制作动态标志','输出社媒尺寸']],
  ['野屿 · 品牌视觉',2,1,[1,4,0],2,['提取自然色谱','确定中文字体','设计包装','整理品牌手册']],
  ['Modulo 官网改版',3,0,[3,2],1,['梳理站点结构','制作首页原型','适配手机端','无障碍检查']],
  ['Petal 包装设计',4,0,[4,0,1],3,['选定纸张','确认刀模','验收印刷样品']],
  ['Signal 声音实验室',5,0,[0,2],2,['确认视觉方向','设计专辑封面','合成声音波形']]
].map(([name,art,star,team,done,labels],i)=>({id:i+1,name,art,star:!!star,team,due:dateIn([8,3,12,16,-3,6][i]),approved:i===4,tasks:labels.map((name,j)=>({name,done:j<done}))}))
function fallback(){ $('#storage').textContent='仅在本次页面中保留' }
try{
  const saved=JSON.parse(localStorage.getItem(key))
  if(Array.isArray(saved)&&saved.length)projects=saved
}catch{fallback()}
let view='all',filter=0,layout='grid',timer
const total=p=>p.tasks.filter(t=>t.done).length
const state=p=>p.tasks.length&&total(p)===p.tasks.length?(p.approved?2:1):0
const names={all:'项目空间',stars:'我的收藏',tasks:'我的任务'}
function save(){
  try{localStorage.setItem(key,JSON.stringify(projects))}catch{fallback()}
}
function notify(message){
  clearTimeout(timer)
  $('#notice').textContent=message
  timer=setTimeout(()=>$('#notice').textContent='',2300)
}
function badge(p){return `<span class="badge s${state(p)}">${states[state(p)]}</span>`}
function taskItem(p,t,i){
  return `<label class="task"><input type="checkbox" data-project="${p.id}" data-index="${i}" ${t.done?'checked':''}><span>${esc(t.name)}</span></label>`
}
function card(p){
  return `<article class="card">${poster(p.art,p.id)}
  <div class="copy"><div class="line"><h3><button class="open" data-open="${p.id}">${esc(p.name)}</button></h3>${badge(p)}</div>
  <div class="info"><div class="people">${p.team.map(n=>`<span class="avatar a${n}" title="${members[n]}">${members[n][0]}</span>`).join('')}</div>
  <span class="meta" title="截止日期 ${p.due}">${icon('calendar',16)}${p.due.slice(5).replace('-','/') }</span>
  <span class="meta" title="已完成任务">${icon('check',16)}${total(p)}/${p.tasks.length}</span></div></div>
  <button class="star" data-star="${p.id}" aria-label="收藏 ${esc(p.name)}" aria-pressed="${p.star}">${icon('star',17)}</button></article>`
}
function render(){
  const mine=view==='tasks'
  const q=$('#search').value.trim().toLowerCase()
  for(const btn of document.querySelectorAll('[data-view]')){
    if(btn.dataset.view===view)btn.setAttribute('aria-current','page')
    else btn.removeAttribute('aria-current')
  }
  $('#title').textContent=names[view]
  $('#search').placeholder=mine?'搜索任务或项目':'搜索项目'
  $('#layouts').hidden=mine
  for(const b of document.querySelectorAll('[data-layout]'))b.setAttribute('aria-pressed',b.dataset.layout===layout)
  $('#filters').innerHTML=(mine?['全部','未完成','已完成']:['全部',...states]).map((s,i)=>`<button data-filter="${i}" aria-pressed="${i===filter}">${s}</button>`).join('')
  const rows=projects.filter(p=>mine?p.team.includes(0):(view!=='stars'||p.star)&&(!filter||state(p)===filter-1)&&p.name.toLowerCase().includes(q))
  const sort=$('#sort').value
  if(sort!=='order')rows.sort((a,b)=>a[sort].localeCompare(b[sort],'zh-CN'))
  const results=$('#results')
  results.className=mine?'tasks':layout
  let count=0
  results.innerHTML=rows.map(p=>{
    if(!mine){count++;return card(p)}
    const list=p.tasks.map((t,i)=>{
      if(filter&&Number(t.done)!==filter-1||!(p.name+' '+t.name).toLowerCase().includes(q))return ''
      count++
      return taskItem(p,t,i)
    }).join('')
    return list?`<article class="taskGroup"><h3>${esc(p.name)}</h3>${list}</article>`:''
  }).join('')
  $('#count').textContent=count
  if(!count){
    const clear=q||filter
    results.innerHTML=`<div class="empty"><h2>${clear?'没有匹配的结果':mine?'暂无任务':'还没有收藏'}</h2><p>${clear?'试试更短的关键词或其他状态':mine?'在项目详情中添加任务':'点击项目封面的星标，收藏常用项目'}</p><button data-reset class="secondary">${clear?'清除筛选':'查看全部项目'}</button></div>`
  }
}
function switchView(next){
  view=next
  filter=0
  $('#search').value=''
  render()
}
const closeButton=`<button class="close" aria-label="关闭" type="button" data-close>${icon('close')}</button>`
function showCreate(){
  panel.innerHTML=`<form id="newProject"><div class="line"><h2 id="panelTitle">新建项目</h2>${closeButton}</div>
    <label class="field">项目名称<input name="title" required autofocus maxlength="36" pattern=".*\\S.*" placeholder="例如，春季新品视觉"></label>
    <label class="field">截止日期<input name="due" type="date" required value="${dateIn(14)}"></label>
    <fieldset><legend>封面主题</legend><div class="options">${palette.map((c,i)=>`<label title="${themes[i]}"><input type="radio" name="art" aria-label="${themes[i]}" value="${i}" ${i===0?'checked':''}><span style="background:${c}"></span></label>`).join('')}</div></fieldset>
    <div class="actions"><button type="button" data-close class="secondary">取消</button><button class="primary">创建项目</button></div></form>`
  panel.showModal()
  $('#newProject').onsubmit=e=>{
    e.preventDefault()
    const data=new FormData(e.target)
    const p={id:Date.now(),name:data.get('title').trim(),due:data.get('due'),art:Number(data.get('art')),star:false,approved:false,team:[0],tasks:[]}
    projects.unshift(p)
    save()
    panel.close()
    $('#sort').value='order'
    switchView('all')
    showProject(p)
    $('#addTask input').focus()
  }
}
function showProject(p){
  panel.innerHTML=`<div class="line"><h2 id="panelTitle">${esc(p.name)}</h2>${closeButton}</div>
    <div id="progress"></div>
    <div id="items"></div>
    <form class="add" id="addTask"><input aria-label="新任务" placeholder="添加任务" maxlength="56" required pattern=".*\\S.*"><button class="primary">添加</button></form>
    <div class="actions"><button type="button" class="secondary" data-close>关闭详情</button></div>`
  function update(){
    $('#progress').innerHTML=`<div class="dialogMeta">${badge(p)}<span>${p.due} 截止</span><span>${total(p)}/${p.tasks.length} 已完成</span></div>
      <progress aria-label="项目进度" value="${total(p)}" max="${p.tasks.length||1}"></progress>`
    if(state(p)===1){
      $('#progress').insertAdjacentHTML('beforeend','<div class="actions"><button id="approve" class="secondary">审核通过</button></div>')
      $('#approve').onclick=()=>{p.approved=true;save();update();render();$('.close').focus()}
    }
  }
  function items(){
    $('#items').innerHTML=p.tasks.map((t,i)=>taskItem(p,t,i)).join('')
    update()
  }
  items()
  panel.showModal()
  $('#items').onchange=e=>{changeTask(e.target);update()}
  $('#addTask').onsubmit=e=>{
    e.preventDefault()
    const input=$('#addTask input')
    p.tasks.push({name:input.value.trim(),done:false})
    p.approved=false
    save()
    input.value=''
    items()
    render()
    input.focus()
  }
}
function changeTask(el){
  const p=projects.find(p=>p.id===Number(el.dataset.project))
  p.tasks[Number(el.dataset.index)].done=el.checked
  p.approved=false
  save()
  render()
}
function refocus(selector){
  const button=$(selector)||$('#results button')||$('#filters button')
  button.focus({preventScroll:true})
}
$('#results').onchange=e=>{
  changeTask(e.target)
  refocus(`#results [data-project="${e.target.dataset.project}"][data-index="${e.target.dataset.index}"]`)
}
let opener=''
panel.onclose=()=>{if(!panel.open)refocus(opener||'#create')}
document.addEventListener('click',e=>{
  const btn=e.target.closest('button')
  if(!btn)return
  const d=btn.dataset
  if('close' in d)panel.close()
  if(d.view)switchView(d.view)
  if(d.layout){layout=d.layout;render()}
  if(d.filter!==undefined){filter=Number(d.filter);render();refocus(`[data-filter="${filter}"]`)}
  if('reset' in d){switchView(filter||$('#search').value.trim()?view:'all');$('#search').focus()}
  if(d.star){
    const p=projects.find(p=>p.id===Number(d.star))
    p.star=!p.star
    save()
    render()
    refocus(`[data-star="${p.id}"]`)
    notify(p.star?'已添加到我的收藏':'已取消收藏')
  }
  if(d.open){
    opener=`[data-open="${d.open}"]`
    showProject(projects.find(p=>p.id===Number(d.open)))
  }
  if(btn.id==='create'){opener='#create';showCreate()}
})
document.addEventListener('keydown',e=>{
  if(!panel.open&&e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.matches('input,select')){
    e.preventDefault()
    $('#search').focus()
  }
})
$('#sort').onchange=render
$('#search').oninput=render
for(const [sel,key] of [['.search','search'],['.sort','sort'],['#create','plus'],['[data-view="all"]','grid'],['[data-view="stars"]','star'],['[data-view="tasks"]','check'],['[data-layout="grid"]','grid'],['[data-layout="list"]','list']]){
  $(sel).insertAdjacentHTML('afterbegin',icon(key))
}
$('.sort').insertAdjacentHTML('beforeend',icon('down',14))
render()
