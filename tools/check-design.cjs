// Run from the repository or offline kit with Playwright available.
const {chromium}=require('playwright')
const {execFileSync}=require('node:child_process')
const {pathToFileURL}=require('node:url')
const path=require('node:path'), fs=require('node:fs'), assert=require('node:assert/strict')
process.chdir(path.join(__dirname,'..'))
const skill='skills/hifi-html/scripts/'
function plan(...args){return JSON.parse(execFileSync(process.execPath,[skill+'plan.mjs',...args]))}
const cases=[
 ['旅行预订','purchase','roam'],['旅行平台退款审核','queue','custom'],
 ['旅行品牌官网','gallery','custom'],['杂志校样审校','proof','proof'],
 ['GIS 地图标绘','canvas','gis'],['科研论文阅读','reading','custom'],
 ['warehouse order management','queue','custom'],['travel analytics dashboard','report'],
 ['团队协作看板','workspace','studio'],['服务监控','report','console']
]
for(const [brief,surface,starter] of cases){
 const result=plan(brief)
 assert.equal(result.surface,surface,brief)
 if(starter)assert.equal(result.starter,starter,brief)
}
assert.equal(plan('旅行平台退款审核','--theme','material').theme,'material')
const tmp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'hifi-design-'))
const fixture=path.join(tmp,'repeat.html')
fs.writeFileSync(fixture,'<!doctype html><meta name="viewport" content="width=device-width"><style>section,article{background:#eee;border-radius:16px;padding:10px;width:270px;height:90px}section{width:300px;height:auto}</style><section>'+ '<article>Record</article>'.repeat(4)+'</section>')
execFileSync(process.execPath,[skill+'review.cjs',fixture,'--size','900x700','--out',tmp])
const check=JSON.parse(fs.readFileSync(path.join(tmp,'report.json'))).first[0]
assert.deepEqual(check.issues,[])
assert.deepEqual(check.visualNotes.map(n=>n.code).sort(),['equal-panels','nested-panels'])
console.log('Planner and non-blocking visual checks passed')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  for(const width of [1440,1161,1024,768,651,390,320]){
   const p=await b.newPage({viewport:{width,height:width>900?900:844},offline:true})
   p.setDefaultTimeout(3900)
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
   await p.goto(pathToFileURL(path.resolve('examples/proof.html')).href)
   const click=s=>p.locator(s).first().click()
   const drawer=async()=>{if(width<=900&&!(await p.isVisible('#notes')))await click('#comments')}
   const close=async()=>{if(await p.isVisible('#shade'))await p.keyboard.press('Escape')}
   if(width===1440)await p.screenshot({path:'examples/proof.png'})
   const layout=async()=>assert(await p.evaluate(()=>{
    const rect=s=>document.querySelector(s).getBoundingClientRect()
    return document.documentElement.scrollWidth<=innerWidth&&rect('article p:last-of-type').bottom<rect('article .folio').top&&rect('article').right<=innerWidth+1
   }),String(width))
   await layout()
   await click('.mark')
   assert.equal(await p.locator('.entry.active').count(),1)
   await click('.quote')
   assert(await p.isVisible('article .selected'))
   await drawer()
   await click('.toggle')
   assert.match(await p.innerText('#open'),/1/)
   await p.reload()
   await drawer()
   assert.match(await p.innerText('#open'),/1/)
   await click('#all')
   await click('.toggle')
   assert.match(await p.innerText('#open'),/2/)
   await p.fill('textarea','<img> 确认第二段的树种')
   await click('form button')
   assert.equal(await p.locator('.entry img').count(),0)
   assert.match(await p.innerText('#all'),/4/)
   await close()
   await click('#plus');assert.equal(await p.innerText('#fit'),'125%')
   await click('#fit')
   for(let i=0;i<4;i++){
    if(width<=1160)await click('#list')
    await p.locator('nav button').nth(i).click()
    await layout()
   }
   await click('#prev');await click('#prev')
   await drawer();assert.match(await p.innerText('#open'),/3/)
   await close()
   const download=p.waitForEvent('download')
   await click('#export')
   assert.match(fs.readFileSync(await (await download).path(),'utf8'),/确认第二段的树种/)
   assert.deepEqual(errors,[])
   console.log('Proof passed',width)
   await p.close()
  }
 }finally{await b.close()}
})()
