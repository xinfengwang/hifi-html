#!/usr/bin/env node
// Optional offline QA for locally generated pages. Only run on trusted files.
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const args=process.argv.slice(2)
function arg(key,defaultValue){
 const i=args.indexOf(key)
 if(i<0)return defaultValue
 if(!args[i+1]||args[i+1].startsWith('--'))throw Error('Value required for '+key)
 return args.splice(i,2)[1]
}
const out=path.resolve(arg('--out','hifi-review'))
const flow=arg('--flow'), reference=arg('--reference'), size=arg('--size','1440x900,390x844')
const fix=args.includes('--fix')
if(fix)args.splice(args.indexOf('--fix'),1)
if(args.length!==1||!/.+\.html?$/i.test(args[0])||!/^\d+x\d+(,\d+x\d+)*$/.test(size)){
 console.error('Usage: node review.cjs FILE.html [--out DIR] [--size 1440x900,390x844] [--flow STEPS.json] [--reference IMAGE.png] [--fix]')
 process.exit(2)
}
const input=path.resolve(args[0])
const steps=flow?JSON.parse(fs.readFileSync(flow,'utf8')):[]
if(!Array.isArray(steps))throw Error('Expected a JSON array of steps')
const sizes=size.split(',').map(s=>s.split('x').map(Number))
if(sizes.some(pair=>pair.some(v=>v<200||v>4096)))throw Error('Viewport dimensions must be 200–4096')
let chromium
try{({chromium}=require(require.resolve('playwright',{paths:[process.cwd(),__dirname]})))}
catch{console.error('Optional browser check needs Playwright in the working project. Use the agent browser if unavailable.');process.exit(2)}

async function step(p,item){
 const loc=item.selector?p.locator(item.selector):null
 switch(item.action){
  case 'click':return loc.click()
  case 'fill':return loc.fill(String(item.value))
  case 'select':return loc.selectOption(String(item.value))
  case 'key':return loc?loc.press(item.value):p.keyboard.press(item.value)
  case 'back':return p.goBack()
  case 'reload':return p.reload()
  case 'visible':return loc.waitFor({state:'visible'})
  case 'hidden':return loc.waitFor({state:'hidden'})
  case 'text':return loc.filter({hasText:String(item.value)}).first().waitFor({state:'visible'})
  case 'count':{
   const n=await loc.count()
   if(n!==item.value)throw Error(item.selector+' expected '+item.value+', found '+n)
   return
  }
  default:throw Error('Unsupported action: '+item.action)
 }
}
async function compare(p,screen,ref){
 const data='data:image/png;base64,'
 return p.evaluate(async ([src,expected])=>{
  async function pixels(url){
   const im=new Image();im.src=url;await im.decode()
   const c=document.createElement('canvas'),g=c.getContext('2d')
   c.width=im.naturalWidth;c.height=im.naturalHeight
   g.drawImage(im,0,0)
   return [c.width,c.height,g.getImageData(0,0,c.width,c.height).data]
  }
  const [w,h,a]=await pixels(src),[x,y,b]=await pixels(expected)
  if(x!==w||y!==h)return {skipped:'Use same-size PNG',reference:[x,y],viewport:[w,h]}
  let changed=0
  const c=document.createElement('canvas');c.width=w;c.height=h
  const g=c.getContext('2d'),pixelsOut=g.createImageData(w,h)
  for(let i=0;i<a.length;i+=4){
   const diff=Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]))>25
   if(diff)changed++
   pixelsOut.data.set(diff?[246,70,79,255]:[a[i],a[i+1],a[i+2],55],i)
  }
  g.putImageData(pixelsOut,0,0)
  return {changedRatio:changed/(w*h),png:c.toDataURL().split(',')[1]}
 },[data+screen.toString('base64'),data+fs.readFileSync(ref).toString('base64')])
}
// Evidence for a human design pass. Never gate a build on a styling preference.
function visualReview(){
 const notes=[]
 const rect=el=>el.getBoundingClientRect()
 const visible=el=>{
  const r=rect(el)
  return r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth&&
   (el.checkVisibility?el.checkVisibility({opacityProperty:true,visibilityProperty:true}):getComputedStyle(el).visibility==='visible')
 }
 const boxes=[...document.querySelectorAll('div,article,section,aside,li,fieldset,header,figure,nav,main,form')].filter(visible)
 const panels=boxes.filter(el=>{
  const r=rect(el)
  if(r.width<118||r.height<66)return false
  const css=getComputedStyle(el)
  return parseFloat(css.borderTopLeftRadius)>=10&&(css.boxShadow!=='none'||parseFloat(css.borderTopWidth)>0||
    css.backgroundImage!=='none'||!['transparent','rgba(0, 0, 0, 0)'].includes(css.backgroundColor))
 })
 const nested=panels.filter(el=>panels.some(parent=>parent!==el&&parent.contains(el))).length
 if(nested>=3)notes.push({code:'nested-panels',count:nested,review:'圆角容器多层嵌套，检查内层能否用间距或分隔线替代。'})
 const groups=new Map()
 for(const el of panels){
  const siblings=groups.get(el.parentElement)||[]
  siblings.push(el)
  groups.set(el.parentElement,siblings)
 }
 for(const group of groups.values()){
  const similar=group.filter(el=>Math.abs(rect(el).width-rect(group[0]).width)<5&&Math.abs(rect(el).height-rect(group[0]).height)<10)
  if(similar.length>=4){
   notes.push({code:'equal-panels',count:similar.length,review:'同尺寸容器集中出现。适合商品或作品比较，工作台需确认主任务是否突出。'})
   break
  }
 }
 const gradients=boxes.filter(el=>/gradient\(/.test(getComputedStyle(el).backgroundImage)).length
 if(gradients>=4)notes.push({code:'gradients',count:gradients,review:'检查渐变是否区分了信息，保留插图和品牌所需的效果。'})
 const copy=[...document.querySelectorAll('h1,h2,h3,p,button,small,span')].filter(visible)
 const stock=copy.filter(el=>/赋能未来|开启.{0,6}新纪元|一站式解决方案|重新定义.{0,8}体验|unlock your potential|revolutionize your/i.test(el.innerText))
 if(stock.length)notes.push({code:'generic-copy',review:'主张能否用具体的作品、对象、时间或动作说明？'})
 const small=copy.filter(el=>el.innerText.trim().length>=18&&parseFloat(getComputedStyle(el).fontSize)<11)
 if(small.length>=2)notes.push({code:'small-text',count:small.length,review:'检查长段落的可读性，缩略图或缩放画布可例外。'})
 return notes
}
async function review(browser,file,phase){
 const results=[]
 for(const [width,height] of sizes){
  const ctx=await browser.newContext({viewport:{width,height},offline:true,serviceWorkers:'block'})
  const p=await ctx.newPage()
  const issues=[],shot=phase+'-'+width+'x'+height
  const log=(code,detail)=>issues.push({code,detail:String(detail).slice(0,400)})
  p.setDefaultTimeout(4500)
  const start=pathToFileURL(file).href
  p.on('pageerror',e=>log('script',e.message))
  p.on('console',e=>{if(e.type()==='error')log('console',e.text())})
  p.on('request',r=>{if(r.url().split('#')[0]!==start&&!/^(data|blob):/.test(r.url()))log('external',r.url().split('?')[0])})
  await ctx.route(/^https?:/,route=>route.abort())
  async function inspect(stage){
   const findings=await p.evaluate(()=>{
    const issues=[]
    if(!document.querySelector('meta[name="viewport"]'))issues.push(['viewport','missing'])
    const w=document.documentElement.clientWidth
    if(document.documentElement.scrollWidth>w+1)issues.push(['overflow',document.documentElement.scrollWidth+'px > '+w+'px'])
    if(!document.body.innerText.trim()&&!document.querySelector('canvas,img,svg'))issues.push(['empty','No visible content'])
    const ids=new Set()
    for(const el of document.querySelectorAll('[id]')){
     if(el.id&&ids.has(el.id))issues.push(['duplicate-id',el.id])
     ids.add(el.id)
    }
    for(const el of document.querySelectorAll('img,button,a[href],input,textarea,select')){
     const r=el.getBoundingClientRect()
     if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden')continue
     const label=el.getAttribute('aria-label')||el.title||el.getAttribute('aria-labelledby')||el.innerText?.trim()||el.querySelector('img[alt]')?.alt
     const id=el.tagName+'#'+el.id+'.'+String(el.className).slice(0,60)
     if(el.matches('button,a')&&!label)issues.push(['name',id])
     if(el.matches('a[href="#"],a[href=""]')&&!el.hasAttribute('role'))issues.push(['placeholder-link',id])
     if(el.matches('img')&&el.complete&&!el.naturalWidth)issues.push(['image',id])
    }
    return issues
   })
   for(const [code,value] of findings)log(code,stage+' '+value)
  }
  try{
   await p.goto(start,{waitUntil:'load',timeout:15000})
   await p.evaluate(()=>document.fonts.ready)
   await p.waitForTimeout(480)
   await inspect('first')
   const visualNotes=await p.evaluate(visualReview)
   const screen=await p.screenshot({path:path.join(out,shot+'.png')})
   let comparison
   if(reference&&width===sizes[0][0]&&height===sizes[0][1]){
    comparison=await compare(p,screen,reference)
    if(comparison.png){
     fs.writeFileSync(path.join(out,shot+'-diff.png'),Buffer.from(comparison.png,'base64'))
     delete comparison.png
    }
   }
   let completed=0
   for(const item of steps){
    try {await step(p,item);await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r())));completed++;await inspect('step '+completed)}
    catch(e){log('flow','Step '+(completed+1)+' '+e.message);break}
   }
   if(steps.length)await p.screenshot({path:path.join(out,shot+'-end.png')})
   results.push({width,height,completed,comparison,visualNotes,issues})
  }catch(e){log('load',e.message);results.push({width,height,issues})}
  finally{await ctx.close()}
 }
 return results
}
async function main(){
 fs.mkdirSync(out,{recursive:true})
 const browser=await chromium.launch(process.env.HIFI_BROWSER==='chromium'?{}:{channel:process.env.HIFI_BROWSER||'chrome'}).catch(()=>chromium.launch())
 try{
  const report={file:path.basename(input),first:await review(browser,input,'first')}
  let results=report.first
  const codes=new Set(results.flatMap(r=>r.issues.map(i=>i.code)))
  if(fix&&(codes.has('viewport')||codes.has('overflow'))){
   const file=path.join(out,'repaired.html')
   if(input===file||fs.existsSync(file))throw Error('Choose a fresh output directory. Existing file protected.')
   let s=fs.readFileSync(input,'utf8')
   const patches=[]
   if(codes.has('viewport'))patches.push('<meta name="viewport" content="width=device-width,initial-scale=1">')
   if(codes.has('overflow'))patches.push('<style data-hifi-repair>img,video,canvas{max-inline-size:100%}main,article,section,aside,form,fieldset{min-inline-size:0;max-inline-size:100%;box-sizing:border-box}p,h1,h2,h3,li{overflow-wrap:anywhere}pre{max-width:100%;overflow:auto}</style>')
   if(!/<\/head\s*>/i.test(s))throw Error('No head. Edit the source first.')
   s=s.replace(/<\/head\s*>/i,()=>patches.join('\n')+'</head>')
   fs.writeFileSync(file,s,{flag:'wx'})
   report.candidate='repaired.html'
   report.second=results=await review(browser,file,'retest')
  }
  fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2))
  const n=results.reduce((s,r)=>s+r.issues.length,0)
  console.log(path.basename(input),results.map(r=>r.width+'px '+(r.completed||0)+' steps').join(', '),n+' findings',path.join(out,'report.json'))
  const tips=results.reduce((sum,r)=>sum+(r.visualNotes?.length||0),0)
  if(tips)console.log(tips+' design notes in report.json (advisory)')
  if(n)process.exitCode=1
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e.message);process.exitCode=2})
