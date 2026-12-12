const {createApp,ref,computed,onMounted,watch,h}=Vue
const Glyph={props:{name:String,size:{default:16}},render(){
 const paths=lucide[this.name]||lucide.Circle
 return h('svg',{width:this.size,height:this.size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':1.9,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':true},paths.map(([tag,attrs])=>h(tag,attrs)))
}}
const types=['WMTS','WMS','WFS','REST'],symbols=['Layers','Map','Route','Globe']
const states=['正常','高延迟','已暂停'],colors=['#059875','#df7815','#79869d']
const nodes=[['江北',148,262],['临江',183,440],['湖西',295,135],['东城',303,610],['中城',284,350],['南港',415,485],['云山',155,653],['西园',400,238],['东湖',405,708],['学府',196,93],['高新',260,784],['新洲',395,92]]
const zones=nodes.map(n=>n[0])
const names=['基础地形瓦片','土地利用现状','城市道路网络','地名地址检索','遥感影像底图','水系分布数据','公园绿地查询','建筑轮廓服务','公交站点查询','公共文化设施','行政区划边界','步行路线规划']
const init=names.map((name,i)=>({id:i+1,name,zone:zones[i],type:types[i%4],ms:[38,64,326,55,0,112,231,87,78,65,45,0][i],enabled:![4,11].includes(i)}))
const record=({name,id,type,ms,zone,enabled,history})=>({name,id,type,ms,zone,enabled,history})
const key='yuntu-service-demo-v1'
const fmt=n=>n.toLocaleString('zh-CN')
const status=row=>!row.enabled?2:row.ms>200?1:0
const traffic=[32,48,42,55,42,33,48,63,47,54,39,45,64,58,42,40,55,72,56,47,52,67,77,58,65,88,63,71,86,93]
function dayKey(offset){
 const d=new Date()
 return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()+offset)/86400000
}
// Historical observations are separate from the current switch. New services have no samples.
function restore(raw){
 const row=record(raw)
 const original=init.find(s=>s.id===row.id)
 if(Array.isArray(row.history))row.history=row.history.filter(s=>s&&Number.isInteger(s.day)&&Number.isSafeInteger(s.calls)&&s.calls>=0).slice(-30)
 else row.history=original?.enabled?traffic.map((n,i)=>({day:dayKey(i-29),calls:Math.round((n+8*Math.sin(i+row.id))*((row.id*29)%48+18))})):[]
 if(!row.history.length)row.ms=0
 return row
}
function volumes(row,days){
 const history=new Map(row.history.map(s=>[s.day,s.calls]))
 return Array.from({length:days},(_,i)=>history.get(dayKey(i+1-days))||0)
}
function makeMap(){
 const map=L.map('mini',{crs:L.CRS.Simple,zoomControl:false,zoomSnap:0.1,minZoom:-1.7,maxZoom:1.5,scrollWheelZoom:false,maxBounds:[[-160,-200],[720,1100]],attributionControl:false})
 L.control.zoom({zoomInTitle:'放大',zoomOutTitle:'缩小',position:'bottomright'}).addTo(map)
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="620" viewBox="0 0 1000 620">
 <defs><pattern id="a" width="56" height="47" patternTransform="rotate(19)" patternUnits="userSpaceOnUse"><path d="M0 0V47H56V0Z M23 0V47M23 19H56" stroke="#fff" stroke-width="3" fill="#e8eef5"/></pattern>
 <pattern id="b" width="70" height="44" patternTransform="rotate(-23)" patternUnits="userSpaceOnUse"><path d="M0 0V44H70V0Z M33 0V44" stroke="#fff" stroke-width="4" fill="#e3ebf2"/></pattern></defs>
 <path d="M0 0H1000V620H0Z" fill="url(#a)"/><path d="M820 0 405 280 0 403V620H1000V0Z" fill="url(#b)"/>
 <path fill="#c6e5ce" d="M0 49L213 0 154 136 92 151 82 228 0 240ZM933 60L753 28 711 113 757 151 905 194 1000 156ZM0 520L177 465 285 565 284 620H0ZM580 374L640 342 693 410 631 455Z"/>
 <path fill="#a6d5fa" d="M568 501Q722 439 716 535T850 596H633Z M140 98Q201 168 97 172T140 98"/>
 <g fill="none"><path stroke="#a3d1fa" stroke-width="58" d="M-14 206C200 217 82 425 280 394S457 184 622 242S742 501 1014 328"/><path stroke="#a3d1fa" stroke-width="22" d="M288 392Q465 370 407 620M906 396Q806 326 974 58"/>
 <path stroke="white" stroke-width="13" d="M0 582L755 0M310 0L720 620M0 94L1000 436M-20 290L960 522M0 377L1020 142M337 620L707 0M327 40C727 -25 1004 419 530 505S14 91 327 40Z"/>
 <path stroke="#f1cf8b" stroke-width="4" d="M0 582L755 0M310 0L720 620M0 94L1000 436M0 377L1020 142"/></g><g fill="#536781" stroke="white" stroke-width="5" paint-order="stroke" font-family="sans-serif" font-size="25" text-anchor="middle"><text x="337" y="234">西城区</text><text x="673" y="180">江北区</text><text x="445" y="346">中城区</text><text x="711" y="380">东湖区</text></g></svg>`
 L.imageOverlay('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),[[-40,-50],[580,950]]).addTo(map)
 return map
}
const app=createApp({
 components:{Glyph},
 setup(){
  const services=ref(init.map(restore)),memory=ref(false),term=ref(''),filter=ref('全部状态'),days=ref(14),page=ref(1)
  const open=ref(false),draft=ref({}),error=ref(''),notice=ref(''),small=ref(innerWidth<980)
  let map,chart,markers,timer
  try{
   const last=JSON.parse(localStorage.getItem(key))
   if(Array.isArray(last)&&last.length&&last.every(r=>r&&typeof r.name==='string'&&zones.includes(r.zone)&&types.includes(r.type)&&Number.isFinite(r.ms)&&Number.isSafeInteger(r.id)))services.value=last.map(restore)
   if(!Array.isArray(last)||services.value.some(r=>!last.some(s=>s&&s.id===r.id&&Array.isArray(s.history))))localStorage.setItem(key,JSON.stringify(services.value))
  }catch{memory.value=true}
  const filtered=computed(()=>services.value.filter(r=>(filter.value==='全部状态'||states[status(r)]===filter.value)&&(r.name+r.zone+r.type).toLowerCase().includes(term.value.trim().toLowerCase())))
  const running=computed(()=>filtered.value.filter(r=>r.enabled))
  const rows=computed(()=>filtered.value.slice((page.value-1)*5,page.value*5).map(record))
  const latency=computed(()=>{
   const measured=running.value.filter(r=>r.ms>0)
   return measured.length?Math.round(measured.reduce((v,r)=>v+r.ms,0)/measured.length):'—'
  })
  const sum=r=>volumes(r,days.value).reduce((a,b)=>a+b,0)
  const total=computed(()=>filtered.value.reduce((v,r)=>v+sum(r),0))
  const change=n=>{page.value=Number(n)||1}
  function clear(){term.value='';filter.value='全部状态';page.value=1}
  function edit(row){
   draft.value=row?record(row):{name:'',type:types[0],zone:zones[0],ms:0,enabled:true,history:[]}
   error.value='';open.value=true
  }
  function save(){
   if(!open.value)return
   const r={...draft.value,name:draft.value.name.trim()}
   if(!r.name||r.name.length>30){error.value='请填写 1 至 30 个字符的服务名称';return}
   if(services.value.some(s=>s.id!==r.id&&s.name===r.name)){error.value='服务名称已存在，请换一个名称';return}
   if(!types.includes(r.type)||!zones.includes(r.zone)){error.value='请选择服务协议和节点';return}
   if(r.id)services.value=services.value.map(s=>s.id===r.id?r:s)
   else{r.id=Date.now();services.value=[r,...services.value];clear()}
   try{localStorage.setItem(key,JSON.stringify(services.value))}catch{memory.value=true}
   open.value=false
   notice.value=memory.value?'当前页面已更新，浏览器禁止存储':'服务配置已保存'
   clearTimeout(timer);timer=setTimeout(()=>notice.value='',2400)
  }
  function fit(){map?.invalidateSize();map?.fitBounds([[76,40],[463,840]],{animate:false})}
  function updateMap(){
   if(!map)return
   markers.clearLayers()
   for(const [zone,y,x] of nodes){
    const list=filtered.value.filter(s=>s.zone===zone)
    list.forEach((r,i)=>{
     const color=colors[status(r)],delta=Math.floor((i+1)/2)*(i%2?1:-1)*34
     const marker=L.circleMarker([y+delta,x],{radius:7.5,color:'white',weight:2.5,fillColor:color,fillOpacity:1})
     const tip=document.createElement('span')
     tip.textContent=zone+' · '+r.name+' · '+states[status(r)]
     marker.bindTooltip(tip).on('click',()=>edit(r)).addTo(markers)
    })
   }
  }
  function plot(){
   if(!chart)return
   const ticks=Array.from({length:days.value},(_,i)=>{
    const d=new Date();d.setDate(d.getDate()-days.value+1+i)
    return (d.getMonth()+1)+'/'+d.getDate()
   })
   const data=filtered.value.reduce((a,r)=>volumes(r,days.value).map((n,i)=>n+a[i]),ticks.map(()=>0))
   chart.setOption({animationDuration:320,tooltip:{trigger:'axis',confine:true,renderMode:'richText'},
    grid:{left:43,right:17,top:14,bottom:29},xAxis:{type:'category',data:ticks,boundaryGap:false,axisTick:{show:false},axisLine:{show:false},axisLabel:{color:'#79889f',hideOverlap:true}},
    yAxis:{type:'value',splitNumber:4,axisLabel:{color:'#79889f',formatter:n=>n>=1000?(n/1000)+'k':n},splitLine:{lineStyle:{type:'dashed',color:'#e3e9f2'}}},
    series:[{name:'调用次数',type:'line',smooth:.26,symbolSize:7,showSymbol:false,data,lineStyle:{width:3},color:'#2969f4',areaStyle:{color:new echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:'#8fb8ff'},{offset:1,color:'#f5faff'}])}}]})
  }
  function download(){
   const cell=v=>'"'+String(v).replace(/^[\s]*[=+@-]/,m=>"'"+m).replaceAll('"','""')+'"'
   const csv=[['服务名称','协议','节点','状态','近'+days.value+'天调用次数','平均响应时间(ms)'],...filtered.value.map(r=>[r.name,r.type,r.zone,states[status(r)],sum(r),r.enabled&&r.ms?r.ms:''])].map(a=>a.map(cell).join(',')).join('\r\n')
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));a.download='空间服务-模拟明细.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
  }
  watch([term,filter],()=>page.value=1)
  watch(filtered,()=>{page.value=Math.min(page.value,Math.max(1,Math.ceil(filtered.value.length/5)));plot();updateMap()})
  watch(days,plot)
  onMounted(async()=>{
   await Vue.nextTick()
   map=makeMap();markers=L.layerGroup().addTo(map);fit();updateMap()
   chart=echarts.init(document.querySelector('#trend'));plot()
   window.addEventListener('resize',()=>{small.value=innerWidth<980;chart.resize();map.invalidateSize();fit()})
  })
  return {states,types,symbols,colors,days,term,filter,filtered,running,rows,latency,total,page,zones,open,draft,error,notice,memory,small,fmt,status,sum,edit,save,fit,download,clear,change}
 }
})
app.use(TinyVue).mount('#app')
