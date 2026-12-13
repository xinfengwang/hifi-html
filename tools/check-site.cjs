const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const {resolve}=require('node:path')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 for(const width of [1440,390,320]){
  const p=await browser.newPage({viewport:{width,height:width>700?970:844},offline:true})
  p.setDefaultTimeout(5500)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
  await p.goto(pathToFileURL(resolve(__dirname,'../start.html')).href)
  assert(await p.evaluate(()=>document.body.scrollWidth===innerWidth&&[...document.images].every(i=>i.naturalWidth)))
  assert.equal(await p.locator('#examples .tile').count(),5)
  assert.equal(await p.locator('.hero .btn:last-child').getAttribute('href'),'#install')
  assert((await p.locator('#prompt').innerText()).startsWith('$hifi-html '))
  await p.click('#copy')
  await p.waitForFunction(()=>document.getElementById('status').textContent.length>0)
  await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
  if(process.env.HIFI_CAPTURE)await p.screenshot({path:process.env.HIFI_CAPTURE+'/'+width+'.png'})
  for(const key of ['minimal','linear','enterprise','screen','geo','research','material','bento']){
   await p.click('[data-key="'+key+'"]')
   await p.frameLocator('#stage').locator('html[data-theme="'+key+'"] .route').first().waitFor()
   assert((await p.getAttribute('#open','href')).endsWith('theme='+key))
  }
  if(process.env.HIFI_CAPTURE){await p.locator('#styles').scrollIntoViewIfNeeded();await p.screenshot({path:process.env.HIFI_CAPTURE+'/styles'+width+'.png'})}
  assert.deepEqual(errors,[])
  await p.close()
  console.log('Site passed',width)
 }
 }finally{await browser.close()}
})()
