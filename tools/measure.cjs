// Compare JavaScript heap only. Browser process, GPU, DOM and raster memory are outside this figure.
const {chromium}=require('playwright')
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const {execFileSync}=require('node:child_process')
const root=path.resolve(__dirname,'..')
const work=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'hifi-test-'))
const cases=[]
for(const libs of ['','icons','map','charts','tiny','tiny charts map icons']){
 const name=libs||'native',file=path.join(work,name+'.html')
 const marker=libs?'<!-- hifi:libs '+libs+' -->':''
 fs.writeFileSync(path.join(work,'index.html'),'<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1">'+marker+'<!-- hifi:styles --></head><body><p>Demo</p><!-- hifi:script --></body></html>')
 for(const n of ['style.css','app.js'])fs.writeFileSync(path.join(work,n),'')
 execFileSync(process.execPath,[path.join(root,'skills/hifi-html/scripts/pack.mjs'),work,file])
 cases.push([name,file])
}
cases.push(['console',path.join(root,'examples/console.html')])
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  console.log('Chrome',browser.version())
  for(const [name,file] of cases){
   const values=[]
   for(let i=0;i<3;i++){
    const p=await browser.newPage({offline:true,viewport:{width:1440,height:900}})
    const errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    const session=await p.context().newCDPSession(p)
    await p.goto(pathToFileURL(file).href)
    if(name==='console')await p.waitForSelector('#trend canvas')
    await p.waitForTimeout(name==='console'?800:120)
    if(errors.length)throw Error(errors.join())
    await session.send('HeapProfiler.collectGarbage')
    const r=await session.send('Runtime.getHeapUsage')
    values.push(Math.round(r.usedSize/1024))
    await p.close()
   }
   console.log(name,fs.statSync(file).size,'bytes',values.sort((a,b)=>a-b),'KiB JS heap')
  }
 }finally{await browser.close();for(const name of [...cases.slice(0,6).map(a=>a[1]),...['style.css','index.html','app.js'].map(n=>path.join(work,n))])fs.unlinkSync(name);fs.rmdirSync(work)}
})()
