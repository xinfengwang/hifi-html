// Rebuild the bundled offline assets with npm ci --ignore-scripts, then node build.mjs.
import {build} from 'esbuild'
import {readFileSync,writeFileSync,mkdirSync,readdirSync,existsSync} from 'node:fs'
import {dirname,resolve,join} from 'node:path'
import {fileURLToPath} from 'node:url'
process.chdir(dirname(fileURLToPath(import.meta.url)))
const out=resolve('../../skills/hifi-html/assets/vendor')
mkdirSync(out,{recursive:true})
const read=p=>readFileSync(p,'utf8')
const modules='Button Input Numeric Select Option Checkbox CheckboxGroup Radio RadioGroup RadioButton Switch DatePicker TimePicker Form FormItem Grid GridColumn Pager Tree Tabs TabItem Tag Badge Progress Alert DialogBox Drawer Popover Tooltip Popconfirm Collapse CollapseItem Breadcrumb BreadcrumbItem Steps TimeLine Dropdown DropdownMenu DropdownItem Slider Rate Skeleton Search Link UserHead Transfer Carousel CarouselItem Card'.split(' ')
const name=s=>'@opentiny/vue-'+s.replace(/[A-Z]/g,x=>'-'+x.toLowerCase()).slice(1)
const imports=modules.map(x=>'import '+x+' from "'+name(x)+'";').join('\n')
const boot=`import * as Vue from "vue";
import "@opentiny/vue-theme/base/index.css";
${imports}
const components={${modules.join(',')}};
window.Vue=Vue;
window.TinyVue={...components,install(app){
 for(const [name,component] of Object.entries(components))app.component('Tiny'+name,component)
}};
`
const built=await build({
 stdin:{contents:boot,resolveDir:process.cwd()},bundle:true,platform:'browser',format:'iife',
 target:'es2020',minify:true,legalComments:'inline',metafile:true,write:false,outfile:'tiny.js',
 alias:{vue:resolve('node_modules/vue/dist/vue.esm-bundler.js')},
 define:{'process.env.NODE_ENV':'"production"',__VUE_OPTIONS_API__:'true',__VUE_PROD_DEVTOOLS__:'false',__VUE_PROD_HYDRATION_MISMATCH_DETAILS__:'false'},
 loader:{'.woff':'dataurl','.woff2':'dataurl','.ttf':'dataurl','.png':'dataurl','.svg':'dataurl','.gif':'dataurl'}
})
function write(file,s){
 s=s.replace(/\/\/[#] sourceMappingURL=[^\r\n]*/g,'')
 writeFileSync(join(out,file),s)
 console.log(file,s.length)
}
for(const f of built.outputFiles)write(f.path.endsWith('.css')?'tiny.css':'tiny.js',f.text)
for(const [file,path] of Object.entries({'charts.js':'echarts/dist/echarts.min.js','icons.js':'lucide/dist/umd/lucide.min.js','map.js':'leaflet/dist/leaflet.js'}))write(file,read('node_modules/'+path))
const css=read('node_modules/leaflet/dist/leaflet.css')
write('map.css',css.replace(/url\(["']?images\/([\w-]+\.png)["']?\)/g,(_,image)=>'url(data:image/png;base64,'+readFileSync('node_modules/leaflet/dist/images/'+image).toString('base64')+')'))
const roots=new Set(['echarts','zrender','leaflet','lucide','vue','@opentiny/vue'].map(s=>'node_modules/'+s))
for(const record of Object.values(built.metafile.outputs)){
 for(const [path,attr] of Object.entries(record.inputs)){
  if(!attr.bytesInOutput||!path.includes('node_modules/'))continue
  let root=dirname(path)
  while(!existsSync(join(root,'package.json'))&&dirname(root)!==root)root=dirname(root)
  if(root!==dirname(root))roots.add(root)
 }
}
const notices=new Map()
for(const root of [...roots].sort()){
 const pkg=JSON.parse(read(join(root,'package.json')))
 const files=readdirSync(root).filter(f=>/^(licen[sc]e|notice|copyright)(\.\w+)?$/i.test(f))
 if(root==='node_modules/echarts')files.push('licenses/LICENSE-d3')
 if(!files.length)console.warn('Missing notice',root,pkg.license)
 const txt=files.map(f=>read(join(root,f)).trim()).join('\n\n')
 notices.set(txt,[...notices.get(txt)||[],pkg.name+'@'+pkg.version])
}
write('NOTICES.txt','Offline browser distributions. TinyVue and Vue were bundled and minified with esbuild. Leaflet images are embedded.\n\n'+[...notices.entries()].map(([license,names])=>names.join(', ')+'\n'+license).join('\n\n------------------------------\n\n'))
console.log(modules.length+' components')

