#!/usr/bin/env node
import {readFile,access} from 'node:fs/promises'
import {themes} from './theme.mjs'
const args=process.argv.slice(2)
const scenes=JSON.parse(await readFile(new URL('../assets/scenes.json',import.meta.url),'utf8'))
function flag(name){
 const i=args.indexOf(name)
 if(i<0)return
 if(!args[i+1]||args[i+1].startsWith('--'))throw Error('Missing value for '+name)
 return args.splice(i,2)[1]
}
const chosen=flag('--theme'),specific=flag('--scene')
if(args.includes('--list')){
 console.log('Scenes:',scenes.map(s=>s.id).join(' '),'\nThemes:',Object.keys(themes).join(' '));process.exit()
}
const text=args.join(' ').trim().toLowerCase()
if(!text||args.some(a=>a.startsWith('--'))||chosen&&!Object.hasOwn(themes,chosen)||specific&&!scenes.some(s=>s.id===specific)){
 console.error('Usage: node plan.mjs "brief" [--theme KEY] [--scene KEY] | --list')
 process.exit(2)
}
function score(rule){
 return rule.match.split('|').reduce((n,w)=>{
  const key=w.toLowerCase()
  const yes=/^[a-z]+$/.test(key)?new RegExp('\\b'+key+'\\b').test(text):text.includes(key)
  return yes?n+Math.min(6,key.length):n
 },0)
}
const matches=scenes.filter(s=>score(s)>0).sort((a,b)=>score(b)-score(a))
const scene=scenes.find(s=>s.id===specific)||matches[0]||{id:'general',name:'通用',theme:'minimal',starter:'custom',flow:'从用户主任务推导页面和结果',check:'验证主流程、取消、空结果与恢复'}
// The task determines the working surface. A domain keyword alone cannot do that.
const surfaces={
 queue:['队列与明细','先给筛选、带上下文的记录和当前可执行动作。数值对齐，异常写原因，处理后保留选中位置。','enterprise'],
 proof:['稿件审校','把稿件放在中心，意见定位到原文。切换稿件保留处理状态，小屏按需打开意见。','minimal'],
 canvas:['画布与工具','让原图或地图成为连续主区。工具靠近选中对象，属性区能收起，保留当前视野。','geo'],
 report:['分析与核对','让需要回答的问题、时间范围和主图相邻。标出具体异常，明细与趋势同口径。','enterprise'],
 reading:['阅读与查证','标题、署名、正文和证据自然衔接，图注贴近图。控制行长，表格保留列对齐。','research'],
 purchase:['选择与确认','先展示可选对象、差异、可用量和费用。修改条件时就地更新，确认前保留返回入口。','material'],
 gallery:['作品或品牌展示','从一件具体作品或产品细节起笔，标题配合素材裁切。给出实际案例和下一步。','minimal'],
 workspace:['协作与进度','以当前工作和负责人为主线，保留分组与最近一次变更。允许直接处理或撤销。','linear'],
 custom:['按任务定制','先呈现用户正在处理的对象，让主操作和结果相邻。用真实内容决定密度和留白。','minimal']
}
const defaults={geo:'canvas',operations:'report',travel:'purchase',commerce:'purchase',health:'purchase',
 workflow:'queue',logistics:'queue',research:'reading',team:'workspace',showcase:'gallery'}
const tasks=[
 ['proof',/校样|审校|校对稿件|proofread|proofing/],
 ['queue',/工单|审批|退款审核|退款处理|订单管理|对账|待办列表|排班管理|库存管理|批量处理|reconciliation|review queue|order management|refund requests?/],
 ['gallery',/品牌官网|作品集|宣传页|落地页|landing page|portfolio/],
 ['report',/监控|数据大屏|驾驶舱|数据看板|仪表盘|dashboard|monitoring|analytics/],
 ['canvas',/标绘|标注工具|地图编辑|测距|空间查询|图层|map editor|annotation tool/],
 ['purchase',/预订|订票|挂号|点单|结算页|订购|checkout|booking/],
 ['reading',/论文阅读|文章详情|阅读器|期刊阅读|article reader/]
]
const task=tasks.find(([,pattern])=>pattern.test(text))?.[0]
const surface=task||defaults[scene.id]||'custom'
const [purpose,composition,preferred]=surfaces[surface]
const different=task&&task!==defaults[scene.id]
const named=Object.keys(themes).find(k=>text.includes(themes[k].name.toLowerCase())||new RegExp('\\b'+k+'\\b').test(text))
const suggest=Object.keys(themes).sort((a,b)=>score(themes[b])-score(themes[a]))[0]
const brand=/苹果风|apple 风/.test(text)?'minimal':/科技大屏|数据大屏|驾驶舱/.test(text)?'screen':undefined
const style=chosen||brand||named||(different?preferred:score(themes[suggest])?suggest:scene.theme)
let starter=surface==='proof'?'proof':different?'custom':scene.starter
if(starter!=='custom')try{await access(new URL('../assets/'+starter+'/index.html',import.meta.url))}catch{starter='custom'}
const pages=/多页|跨页|订单详情|路由|multi.?page|routing|列表.{0,5}详情/.test(text)||starter==='roam'
const checks={
 proof:['定位原文 → 校对 → 标为解决 → 重新打开','切换页码后意见和锚点一致，撤销后待办数恢复。'],
 queue:['筛选 → 打开记录 → 处理 → 核对状态','筛选、计数与明细一致，防止重复处理。'],
 gallery:['浏览代表作 → 查看细节 → 下一步','返回时保留浏览位置，外部操作标明模拟。'],
 report:['选范围 → 查异常 → 对照明细','图表单位、时间窗口和明细一致。'],
 canvas:['定位 → 选中 → 操作 → 返回','保留视野，选中项与属性一致。'],
 purchase:['选规格 → 核对 → 确认','重新计算价格和可用量，防止重复提交。'],
 reading:['打开 → 定位 → 查证 → 返回','标题、版本和图文引用对应。']
}
const [flow,acceptance]=different?checks[surface]:[scene.flow,scene.check]
console.log(JSON.stringify({scene:scene.id,label:scene.name,alternatives:matches.filter(s=>s!==scene).slice(0,2).map(s=>s.id),
 surface,purpose,composition,theme:style,layout:composition,themeHint:different?'主题只提供视觉变量，构图按当前任务处理。':themes[style].layout,
 slot:'<!-- hifi:theme '+style+' -->',starter,
 navigation:pages?'hash routes + shared state':'single view + local transitions',flow,acceptance},null,2))
